# Content research and Reel Kit workspace

This workspace takes a research idea through editorial review, local production, and post review. It keeps the research tools and editorial workflow in Git, with the licensed studio and reel projects on the machine that makes the videos.

| Path | Purpose |
| --- | --- |
| `research/` | Python CLI and MCP tools for collection, enrichment, scoring, briefs, and handoffs |
| `content-management/` | Weekly queue template, review workflow, and the pinned Instagram Agent Skill source |
| `studio/` | Local Rahuxai Reel Kit for voice, timing, animation, review, and export |
| `reels/` | Local working projects, narration, previews, and finished exports |
| `to_delete/` | Reviewable archive of superseded material and packaging leftovers |

## Get started

Clone this repository with `git clone --recurse-submodules <repository-url>`. If already cloned, run `git submodule update --init` to fetch the pinned skill source. The submodule is a reference checkout. Installing or registering the Claude plugin is a separate choice.

From the workspace root, use Python 3.10 or newer for research:

```powershell
python -m venv research/.venv
.\research\.venv\Scripts\python.exe -m pip install -r research/requirements.txt
Copy-Item research/.env.example research/.env  # First setup only
.\research\.venv\Scripts\python.exe research/check_setup.py
```

See [the research setup](research/README.md) for optional backends and credentials. Keep API keys and sessions in the local paths it describes. The Apify method is opt-in and requires its own token.

For production on a fresh machine, place your own licensed `studio/` directory at the workspace root and follow its setup guide. Keep the local studio's license with it. Configure Gnani in the root `.env`, separate from `research/.env`. Create `reels/` for local projects. Run the studio check from the workspace root:

```powershell
node studio/tools/checkup.mjs
```

## Run the workflow

1. Collect evidence and build a research brief. Record source links, count type, and missing data.
2. Put candidates in the [weekly queue](content-management/README.md). Approve the idea and the editorial brief before production.
3. Use the research handoff to attach the selected idea and evidence to a local reel project. Record distinct visual actions in the storyboard before rendering.
4. Use the local studio for Gnani narration, word timing, scene design, motion and visual review, and export. Move a queue item to ready after review.
5. Publish or schedule the approved video separately. Record the link and performance data in the queue for the next planning cycle.

## Version control boundary

Git tracks the research source, templates, workflow documentation, and upstream skill revision. The bundled studio license restricts uploading the kit and its materials. `studio/`, `reels/`, vendor documentation, local credentials, research captures, dependency environments, and `to_delete/` stay local. Back up local production projects and finished media separately.

Research tests:

```powershell
Set-Location research
.\.venv\Scripts\python.exe -m unittest discover -s tests -q
```
