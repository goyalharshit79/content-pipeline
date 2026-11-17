#!/usr/bin/env python3
"""Telemetry and resource profiler for content-pipeline studio.
Inspects a reel project, calculates token volume, TTS characters, codebase size,
render timings, quality gate performance, and estimated dollar costs.

Usage:
  python studio/tools/telemetry.py reels/<slug>
  python studio/tools/telemetry.py reels/<slug> --update-production
"""
import json
import sys
from pathlib import Path

def profile_reel(reel_dir: Path, update_json: bool = False):
    reel_dir = Path(reel_dir).resolve()
    if not reel_dir.exists() or not (reel_dir / 'reel.json').exists():
        print(f"Error: {reel_dir} is not a valid reel directory (missing reel.json)")
        return

    reel_cfg = json.loads((reel_dir / 'reel.json').read_text(encoding='utf-8'))
    script_file = reel_dir / 'script.txt'
    script_text = script_file.read_text(encoding='utf-8') if script_file.exists() else ''
    
    words_file = reel_dir / 'build/words.json'
    words = json.loads(words_file.read_text(encoding='utf-8')) if words_file.exists() else []
    duration = words[-1]['e'] if words else 0.0

    scenes = list((reel_dir / 'scenes').glob('*.js')) if (reel_dir / 'scenes').exists() else []
    total_js_chars = sum(len(f.read_text(encoding='utf-8', errors='ignore')) for f in scenes)
    total_js_lines = sum(len(f.read_text(encoding='utf-8', errors='ignore').splitlines()) for f in scenes)

    sb_file = reel_dir / 'STORYBOARD.md'
    sb_text = sb_file.read_text(encoding='utf-8', errors='ignore') if sb_file.exists() else ''

    total_ai_chars = len(script_text) + len(sb_text) + total_js_chars
    est_out_tokens = total_ai_chars // 4
    est_in_tokens = est_out_tokens * 3

    # Pricing benchmarks
    cost_flash = (est_out_tokens / 1e6) * 0.30 + (est_in_tokens / 1e6) * 0.075
    cost_sonnet = (est_out_tokens / 1e6) * 15.0 + (est_in_tokens / 1e6) * 3.0

    prod_file = reel_dir / 'production.json'
    prod_data = json.loads(prod_file.read_text(encoding='utf-8')) if prod_file.exists() else {}

    print("=" * 60)
    print(f" 🎬 REEL TELEMETRY: {reel_cfg.get('name', reel_dir.name)}")
    print("=" * 60)
    print(f"• Mode / Style     : {reel_cfg.get('style', 'print')}")
    print(f"• Finished Audio   : {duration:.2f} s ({len(words)} spoken words)")
    print(f"• TTS Script Size  : {len(script_text)} characters")
    print(f"• Bespoke Codebase : {len(scenes)} files | {total_js_lines:,} lines | {total_js_chars:,} chars")
    print("-" * 60)
    print(f"• AI Tokens (Est.) : ~{est_out_tokens:,} completion / ~{est_in_tokens:,} prompt")
    print(f"• Model Cost (Est.):")
    print(f"    - Gemini Flash : ${cost_flash:.5f} (< 1 cent)")
    print(f"    - Claude Sonnet: ${cost_sonnet:.3f}")
    
    if 'gates' in prod_data:
        print("-" * 60)
        print("• Quality Gates    :")
        for gate, res in prod_data['gates'].items():
            print(f"    - {gate.upper()}: {res}")
            
    out_mp4 = reel_dir / 'out' / f"{reel_cfg.get('name', reel_dir.name)}.mp4"
    if out_mp4.exists():
        size_mb = out_mp4.stat().st_size / (1024 * 1024)
        print("-" * 60)
        print(f"• Final Video MP4  : {out_mp4.name} ({size_mb:.1f} MB)")
    print("=" * 60)

    if update_json and prod_file.exists():
        prod_data['telemetry'] = {
            'duration_seconds': round(duration, 2),
            'word_count': len(words),
            'tts_characters': len(script_text),
            'code_lines_js': total_js_lines,
            'code_chars_js': total_js_chars,
            'estimated_tokens': {
                'output': est_out_tokens,
                'input': est_in_tokens,
            },
            'estimated_cost_usd': {
                'gemini_flash': round(cost_flash, 5),
                'claude_sonnet': round(cost_sonnet, 4),
            }
        }
        prod_file.write_text(json.dumps(prod_data, indent=2), encoding='utf-8')
        print("✓ Updated production.json with telemetry section.")

if __name__ == '__main__':
    if len(sys.argv) < 2:
        print("Usage: python telemetry.py <path-to-reel> [--update-production]")
        sys.exit(1)
    target_dir = Path(sys.argv[1])
    update = '--update-production' in sys.argv
    profile_reel(target_dir, update_json=update)
