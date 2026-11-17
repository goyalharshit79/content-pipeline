# After the export: what the user gets

A reel isn't finished until the user can post it in one go. Hand over:

- **The file** `reels/<slug>/out/<name>.mp4` (1080×1920, 30 fps, H.264 + AAC). It goes up exactly as it is; on Instagram, "Upload at highest quality" (Settings → Data usage and media quality) should be on first.
- **A caption**, saved next to it as `out/caption.txt`. Open with something the hook didn't already say, give the one-line takeaway, then the ask: "Comment KEYWORD and I'll send you the link." Finish with 3–5 hashtags that name the topic. #ad and the paid-partnership label are for paid work only.
- **The DM reminder.** A comment keyword does nothing by itself: ManyChat, ReplyRush or Instagram's own automations (professional account) send the reply. Ask them to set that exact keyword up before the reel goes live.
- **The cover moment:** a timestamp, usually inside the hook (0.5–1 s), where the frame is clearest and makes people curious.
- **An offer of one revision.** The usual ones: voice faster or slower (`voice.py --speed`, then re-cue), another voice, a shot replaced, a shorter version (cut a beat, re-voice), another keyword.

## Launch kit (required on every reel in this workspace)

Hand these over with every export without being asked. The workspace `CLAUDE.md` names the tools and templates.

1. **The thing "Comment KEYWORD" sends.** Default: a PDF guide (1080×1350 pages, the reel's paper/ink/accent look) that delivers exactly what the reel promised. It uses real scenes from the reel as illustrations, gives step-by-step instructions with exact commands or clicks, has a one-page cheat sheet, and lists sources with the date checked. Label any recreated UI "Recreated example"; never pass it off as a real screenshot. If a different asset fits the promise better (a template, a file, a link list), make that instead. Add:
   - a 2–4 line DM message to send with the share link (plus a one-line short version);
   - the reminder to share the Drive file as "Anyone with the link · Viewer" and paste the link into the ManyChat DM.
2. **Cover thumbnails.** 3–5 options built from the user's real photo (cut out, sticker style, in the reel's look). Keep headline and face inside the centre 3:4 crop (y ≈ 240–1680). Each option uses a different hook: urgency, the number, the secret, a warning, or a before/after. None may reveal the reel's answer. Never change the user's expression in code.
3. **A Gemini prompt, only if needed.** When a cover needs an expression or pose that no existing photo has, give a paste-ready Gemini edit prompt (same person, clothes, framing and plain background; change only the expression/pose). Remove the Gemini watermark from the result before using it. Otherwise say nothing about Gemini.

Posting and uploading are always the user's job, never yours.
