# Part 3 — the technical route behind one expense answer

The world: the same Blinkit receipt from Parts 1 and 2 becomes a saved record and passes through an authenticated tool-call workbench. One question is carried all the way to its answer. The technical details explain the route rather than becoming an unrelated list of technologies.

Props: question capsule, React/FastAPI/Supabase stage, Gemini email parser, FastMCP tool gate, OAuth authorization pass, token verifier, user-ID filter, search_transactions call token and structured result receipt.

Wow: the user filter physically hides other-account slots while the current account's Blinkit row becomes the returned result. The return arrow carries that actual record into the Claude answer and the dashboard branch.

Hook: HOW DOES CLAUDE KNOW WHERE MY MONEY WENT? Spoken as a natural question, no excitement tag. From the next sentence, the question immediately follows the MCP tools into the real architecture.

Voice direction: conversational Harshad at native and post speed one. No excited, slow, whispered or non-verbal cues. Only two deliberate pauses: at the remote tool/auth layer and the closing invitation. This carries the user's corrected delivery preference forward, overriding a generic tag-count quota.

Sections, to be cut into exact word-cued shot cards after voice alignment:

1. Question -> tool bridge. Same expense/receipt and Claude endpoint as Part 2; full hook visible for the one-second silent opening hold.
2. React app -> FastAPI backend -> Supabase saved transactions. Name each layer as that stage becomes the focus. Keep the receipt on stage.
3. Gemini parses and categorizes the bank email before the record enters storage. This is source-accurate pipeline order.
4. FastMCP exposes the tools; OAuth authorizes the remote connection. Show the /mcp route and tool interface, then the approval pass.
5. Verify the token, recover account context, filter the database query by user_id. Show the exact source expression .eq("user_id", uid), with illustrative account labels only; no real tokens or user identifiers.
6. Show an illustrative search_transactions call for Blinkit. It reaches the current account's saved receipt and returns results/count/total_amount. Label the diagram as an illustration; do not fabricate an authenticated client recording.
7. Return the result to Claude and show the same data also feeding the dashboard. This closes the opening question out loud.
8. End with the existing invitation to message @aiwithharshit about an everyday problem. No Part 4 promise or comment-keyword asset.

Sources checked locally: https://github.com/goyalharshit79/Kharch-AI; client/package.json, server/main.py (/mcp mount), server/services/pipeline.py (extract/category/save order), server/mcp_server.py (FastMCP, McpTokenVerifier, _get_uid, search_transactions), server/routers/oauth.py (authorization/token issuance), server/core/database.py, server/ai/vertex.py. The Blinkit / Groceries / 320-rupee record comes from the user's supplied ledger screenshot. Remote OAuth authorization is distinct from Gmail read permission. This reel illustrates the hosted MCP path, not every possible local/stdio connection.

## Timed shot cards

All times use the active-story clock. The exported silent hold adds one second. The account, request, response, and app-view drawings are illustrations.

shot 01 · "How does Claude know where my money went?" · w 0–7 · 0.00–2.22s
  on stage: Full question capsule, same Blinkit receipt, MCP connector, complete money hook at frame zero
  on the beat: Claude → capsule nod; money → receipt pulse; went → route opens
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: thinking → lean; focus question then receipt
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: question capsule / tool connection
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace

shot 02 · "It calls Kharch AI's tools through MCP." · w 8–14 · 2.22–5.84s
  on stage: Question hands into the saved-expense / MCP / Claude route
  on the beat: calls → request arrow; tools → connector; MCP → bridge focus
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: lean; focus connector
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: MCP bridge with traveling data
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace

shot 03 · "React shows the app," · w 15–18 · 5.84–7.28s
  on stage: Receipt stays while the three-layer stack appears
  on the beat: React → top layer highlights; app → actual landing inset
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: nod; focus React row
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: React / FastAPI / Supabase stack
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace

shot 04 · "FastAPI runs the backend," · w 19–22 · 7.28–8.88s
  on stage: Same stack retained; active row moves to backend
  on the beat: FastAPI → middle row; backend → receipt docks at server
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: thinking; focus backend
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: backend relay / receipt
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace

shot 05 · "and Supabase stores the expenses." · w 23–27 · 8.88–10.78s
  on stage: Same stack retained; record moves to saved storage
  on the beat: Supabase → lower row; stores → drawer; expenses → check
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: nod; focus stored record
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: saved transaction drawer
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace

shot 06 · "Gemini extracts and" · w 28–30 · 10.78–12.06s
  on stage: Bank email enters Gemini field extractor
  on the beat: Gemini → parser; extracts → amount/merchant fields
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: thinking; focus extracted fields
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: Gemini email parser
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace

shot 07 · "categorizes the bank-email transactions." · w 31–34 · 12.06–15.32s
  on stage: Same fields stay; category completes the saved record
  on the beat: categorizes → GROCERIES; bank-email → input proof; transactions → saved receipt
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: lean → nod; focus category
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: category field and completed receipt
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace

shot 08 · "FastMCP exposes the tools;" · w 35–38 · 15.32–17.58s
  on stage: Saved-record route opens hosted FastMCP interface
  on the beat: FastMCP → socket; exposes → three tool rows; tools → search tool
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: lean; focus tool interface
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: hosted /mcp tool socket
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace

shot 09 · "OAuth authorizes the remote connection." · w 39–43 · 17.58–20.46s
  on stage: OAuth pass appears beside same MCP connection
  on the beat: OAuth → approval pass; authorizes → scope; connection → token strip
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: nod; focus authorization
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: OAuth pass and illustrative token
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace

shot 10 · "The server verifies your token," · w 44–48 · 20.46–22.36s
  on stage: Token passes verifier and resolves account context
  on the beat: server → verifier; verifies → checks; token → valid pass
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: thinking → nod; focus token verifier
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: token validation machine
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace

shot 11 · "then filters expenses by your user ID." · w 49–55 · 22.36–25.48s
  on stage: Verified account context carries into database query
  on the beat: filters → shutters hide other-account rows; user → ID filter; ID → your Blinkit row remains
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: lean; focus surviving account row
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: per-user query shutters
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace

shot 12 · "So a question becomes a search transactions call," · w 56–63 · 25.48–28.08s
  on stage: Same expense question folds into a named request
  on the beat: question → question capsule; search → search_transactions; call → Blinkit query parameter
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: thinking → lean; focus request
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: illustrative tool request
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace

shot 13 · "and the result goes back to Claude." · w 64–70 · 28.08–30.24s
  on stage: Request resolves into structured result and returns to Claude
  on the beat: result → results/count/total; back → return arrow; Claude → answer
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: nod; focus returned record
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: structured result and Claude answer
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace

shot 14 · "That's how the same saved expenses power the" · w 71–78 · 30.24–32.38s
  on stage: Same Blinkit record fans out to two views
  on the beat: same → saved receipt; saved → data drawer; power → outgoing branches
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: nod; focus single saved record
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: shared-data fan-out
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace

shot 15 · "dashboard and your AI chat." · w 79–83 · 32.38–34.62s
  on stage: Dashboard and AI-chat branches fill from that record
  on the beat: dashboard → chart; AI → chat; chat → amount appears
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: lean; focus chart then chat
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: dashboard and chat views
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace

shot 16 · "Need something like this?" · w 84–87 · 34.62–36.60s
  on stage: Receipt becomes an everyday-problem slip
  on the beat: Need → spending problem; something → your problem; this → question
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: shrug → lean; focus problem slip
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: problem invitation
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace

shot 17 · "Message me your problem." · w 88–91 · 36.60–38.38s
  on stage: Problem slip becomes message to @aiwithharshit
  on the beat: Message → composer; me → handle; problem → send arrow
  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway
  host: lean → thumbs; focus message
  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut
  new props: direct-message paper
  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace
