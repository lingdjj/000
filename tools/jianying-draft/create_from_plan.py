#!/usr/bin/env python
"""Create a Jianying draft from a small JSON edit plan."""

from __future__ import annotations

import argparse
import json
import sys
import time
import uuid
from pathlib import Path
from typing import Any

try:
    import pyJianYingDraft as draft
    from pyJianYingDraft import tim, trange
except ImportError as exc:  # pragma: no cover - this is an operator error path.
    raise SystemExit(
        "Missing dependency: pyJianYingDraft. Install with "
        "`py -m pip install pyJianYingDraft` or run via uv."
    ) from exc


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Generate a Jianying draft_content.json from a JSON edit plan."
    )
    parser.add_argument("--draft-root", required=True, help="JianyingPro Drafts folder.")
    parser.add_argument("--plan", required=True, help="Path to the JSON edit plan.")
    parser.add_argument("--draft-name", help="Override plan.draft_name.")
    parser.add_argument(
        "--allow-replace",
        action="store_true",
        help="Replace the draft folder if a draft with the same name already exists.",
    )
    return parser.parse_args()


def read_plan(plan_path: Path) -> dict[str, Any]:
    with plan_path.open("r", encoding="utf-8-sig") as file:
        plan = json.load(file)
    if not isinstance(plan, dict):
        raise ValueError("Plan JSON must be an object.")
    return plan


def resolve_asset_path(raw_path: str, plan_dir: Path) -> str:
    path = Path(raw_path)
    if not path.is_absolute():
        path = plan_dir / path
    path = path.resolve()
    if not path.exists():
        raise FileNotFoundError(f"Asset does not exist: {path}")
    return str(path)


def seconds(us: int) -> str:
    return f"{us / 1_000_000:.3f}s"


def clip_settings(values: dict[str, Any] | None = None) -> draft.ClipSettings:
    values = values or {}
    allowed = {
        "alpha",
        "flip_horizontal",
        "flip_vertical",
        "rotation",
        "scale_x",
        "scale_y",
        "transform_x",
        "transform_y",
    }
    return draft.ClipSettings(**{key: values[key] for key in allowed if key in values})


def text_style(values: dict[str, Any] | None = None) -> draft.TextStyle:
    values = values or {}
    color = values.get("color", [1.0, 1.0, 1.0])
    return draft.TextStyle(
        size=float(values.get("size", 8.0)),
        color=tuple(float(channel) for channel in color),
        align=int(values.get("align", 1)),
        auto_wrapping=bool(values.get("auto_wrapping", True)),
        max_line_width=float(values.get("max_line_width", 0.82)),
    )


def create_draft(plan: dict[str, Any], plan_dir: Path, args: argparse.Namespace) -> Path:
    draft_root = Path(args.draft_root).resolve()
    if not draft_root.exists():
        raise FileNotFoundError(f"Draft root does not exist: {draft_root}")

    draft_name = args.draft_name or plan.get("draft_name")
    if not draft_name:
        raise ValueError("Missing draft name. Set plan.draft_name or pass --draft-name.")

    canvas = plan.get("canvas", {})
    width = int(canvas.get("width", 1080))
    height = int(canvas.get("height", 1920))
    fps = int(canvas.get("fps", 30))

    folder = draft.DraftFolder(str(draft_root))
    script = folder.create_draft(
        draft_name,
        width,
        height,
        fps=fps,
        allow_replace=args.allow_replace,
    )
    script.content["name"] = draft_name

    script.add_track(draft.TrackType.video)
    if plan.get("audio"):
        script.add_track(draft.TrackType.audio)
    script.add_track(draft.TrackType.text)

    caption_defaults = plan.get("caption", {})
    cursor_us = 0

    for index, clip in enumerate(plan.get("clips", []), start=1):
        if "path" not in clip:
            raise ValueError(f"clips[{index}] is missing path.")
        duration = clip.get("duration")
        if not duration:
            raise ValueError(f"clips[{index}] is missing duration.")

        start = clip.get("start", seconds(cursor_us))
        target = trange(start, duration)
        source_timerange = None
        if clip.get("source_start") or clip.get("source_duration"):
            source_timerange = trange(
                clip.get("source_start", "0s"),
                clip.get("source_duration", duration),
            )

        media_path = resolve_asset_path(clip["path"], plan_dir)
        video = draft.VideoSegment(
            media_path,
            target,
            source_timerange=source_timerange,
            speed=clip.get("speed"),
            volume=float(clip.get("volume", 1.0)),
            clip_settings=clip_settings(clip.get("clip_settings")),
        )
        script.add_segment(video)

        caption = clip.get("caption")
        if caption:
            caption_settings = dict(caption_defaults.get("clip_settings", {}))
            caption_settings.update(clip.get("caption_clip_settings", {}))
            caption_segment = draft.TextSegment(
                caption,
                target,
                style=text_style(caption_defaults.get("style")),
                clip_settings=clip_settings(caption_settings or {"transform_y": -0.72}),
            )
            script.add_segment(caption_segment)

        cursor_us = max(cursor_us, tim(start) + tim(duration))

    for index, audio in enumerate(plan.get("audio", []), start=1):
        if "path" not in audio:
            raise ValueError(f"audio[{index}] is missing path.")
        duration = audio.get("duration", seconds(cursor_us))
        target = trange(audio.get("start", "0s"), duration)
        audio_path = resolve_asset_path(audio["path"], plan_dir)
        segment = draft.AudioSegment(
            audio_path,
            target,
            volume=float(audio.get("volume", 0.5)),
        )
        if audio.get("fade_in") or audio.get("fade_out"):
            segment.add_fade(audio.get("fade_in", "0s"), audio.get("fade_out", "0s"))
        script.add_segment(segment)

    script.save()
    draft_path = draft_root / draft_name
    update_meta_info(draft_path, draft_root, draft_name)
    return draft_path


def update_meta_info(draft_path: Path, draft_root: Path, draft_name: str) -> None:
    content_path = draft_path / "draft_content.json"
    meta_path = draft_path / "draft_meta_info.json"
    with content_path.open("r", encoding="utf-8") as file:
        content = json.load(file)
    with meta_path.open("r", encoding="utf-8") as file:
        meta = json.load(file)

    draft_id = str(uuid.uuid4()).upper()
    content["id"] = draft_id
    content["name"] = draft_name
    with content_path.open("w", encoding="utf-8") as file:
        json.dump(content, file, ensure_ascii=False, indent=4)

    now_us = int(time.time() * 1_000_000)
    draft_json_file = str(content_path).replace("\\", "/")
    draft_fold_path = str(draft_path).replace("\\", "/")
    draft_root_path = str(draft_root).replace("\\", "/")

    meta["draft_id"] = draft_id
    meta["draft_name"] = draft_name
    meta["draft_fold_path"] = str(draft_path)
    meta["draft_root_path"] = str(draft_root)
    meta["tm_duration"] = content.get("duration", 0)
    meta["tm_draft_create"] = now_us
    meta["tm_draft_modified"] = now_us

    with meta_path.open("w", encoding="utf-8") as file:
        json.dump(meta, file, ensure_ascii=False, indent=4)

    root_meta_path = draft_root / "root_meta_info.json"
    if not root_meta_path.exists():
        return

    with root_meta_path.open("r", encoding="utf-8-sig") as file:
        root_meta = json.load(file)
    entries = root_meta.setdefault("all_draft_store", [])
    entries[:] = [entry for entry in entries if entry.get("draft_name") != draft_name]
    entries.insert(
        0,
        {
            "cloud_draft_cover": False,
            "cloud_draft_sync": False,
            "draft_cloud_last_action_download": False,
            "draft_cloud_purchase_info": "",
            "draft_cloud_template_id": "",
            "draft_cloud_tutorial_info": "",
            "draft_cloud_videocut_purchase_info": "",
            "draft_cover": "",
            "draft_fold_path": draft_fold_path,
            "draft_id": draft_id,
            "draft_is_ai_shorts": False,
            "draft_is_cloud_temp_draft": False,
            "draft_is_invisible": False,
            "draft_is_web_article_video": False,
            "draft_json_file": draft_json_file,
            "draft_name": draft_name,
            "draft_new_version": "",
            "draft_root_path": draft_root_path,
            "draft_timeline_materials_size": 0,
            "draft_type": "",
            "draft_web_article_video_enter_from": "",
            "streaming_edit_draft_ready": True,
            "tm_draft_cloud_completed": "",
            "tm_draft_cloud_entry_id": -1,
            "tm_draft_cloud_modified": 0,
            "tm_draft_cloud_parent_entry_id": -1,
            "tm_draft_cloud_space_id": -1,
            "tm_draft_cloud_user_id": -1,
            "tm_draft_create": now_us,
            "tm_draft_modified": now_us,
            "tm_draft_removed": 0,
            "tm_duration": content.get("duration", 0),
        },
    )
    root_meta["draft_ids"] = len(entries)
    root_meta["root_path"] = draft_root_path
    with root_meta_path.open("w", encoding="utf-8") as file:
        json.dump(root_meta, file, ensure_ascii=False, separators=(",", ":"))


def main() -> int:
    args = parse_args()
    plan_path = Path(args.plan).resolve()
    plan = read_plan(plan_path)
    draft_path = create_draft(plan, plan_path.parent, args)
    print(f"Created draft: {draft_path}")
    print("Open Jianying/CapCut, refresh the draft list, then review and export manually.")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except Exception as exc:
        print(f"Error: {exc}", file=sys.stderr)
        raise SystemExit(1)
