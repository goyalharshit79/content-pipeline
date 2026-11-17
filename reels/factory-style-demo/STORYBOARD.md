# Miniature content factory — 15-second style demo

Script approved by owner: "sure". Narration approved by owner: "good".
Voice check PASS; narration 12.25 s. Active timeline 14 s plus exact silent 1 s opener = 15 s.
This is a scratch style demo, not episode one of the full series.

## Concept
One physical tabletop factory with eight stations and connected copper/glass pipes.
Warm cream enamel, brushed copper, walnut decks, small turquoise instruments, amber capsule.
The capsule represents one content idea. The script press transforms it into a paper strip;
the approval gate remains closed until the owner's approval, then rotates out of the way.
No character, no print graphics, no glass-laboratory or clay art direction.
The same world, machine geometry, and absolute-time camera path cross every section.
Fixed chrome: CONTENT FACTORY top left; station indicator below; 8-node rail at y1330.
Meaningful scene elements above captions and outside right-hand social buttons.

## Shared props and handoff
shots/factory.js owns every object: plinth, platforms, handrails, copper pipe supports,
glass inspection tubes, capsule, station chassis, source cards, brief desk, script press,
rollers, paper strip, voice instrument, design board, animation reels, review conveyor,
feedback telescope, approval spindle, signal lamp, factory window backdrop.
No stock hero objects. The depth room shell supplies the backdrop only.
All state derives from absolute narration time. Every section carries the same master world.
The overview shot is the finished reference scene; render and inspect it before full draft.

## Shot cards
Coordinates below are world metres, camera looks toward negative z. Pixel zones use 1080x1920.

01 HOOK — words 0–6, 0–2.74 s
in: full factory present at frame zero. Capsule crosses intake toward brief platform.
chrome: eight stations shown; current node 01; heading x74 y124.
layout: factory x[-3.6,3.6] y[0,7.5] z[-1.5,1.5]; wide camera [8.6,6.9,19.6].
entries: "idea" lights capsule; intake wheel turns continuously.
holds: establishing composition readable until "That".
alive: brass gears, gauges, capsule, camera orbit, paper strip motion.
camera: slow orbit [8.6,6.9,19.6] -> [7.8,6.7,18.9]; look [0,3.55,0].
out: capsule and script station retained during entry.
done when: all eight stations fit; pipe routing visible; no caption overlaps; warm materials.

02 BEAT — words 7–14, 2.74–6.14 s
in: carry-over; camera follows capsule across pipe into script press.
chrome: node 03 becomes active; station label SCRIPT PRESS.
layout: press centre [-1.65,2.78,0.15], paper z0.73; camera ends [-1.3,3.6,5.5].
entries: "travels" begins transport; "script" settles lens onto the working rollers.
holds: press output readable at least 1 s before next camera adjustment.
alive: rollers rotate; paper moves downward; capsule emission breathes.
camera: eased spline approach using same world; no teleport, no cut kick.
out: paper and gate remain in view.
done when: press visibly same as wide view; capsule follows actual tube; interior readable.

03 REHOOK — words 15–19, 6.14–8.30 s
in: carry-over, nearer three-quarter inspection angle on the press and closed gate.
chrome: node 03, status WAITING FOR APPROVAL.
layout: gate at press+[1.05,.7,.55]; capsule held behind horizontal arm.
entries: "leave" stops capsule at gate; amber status lamp glows.
holds: closed gate visible for more than 1 s.
alive: rollers continue; gauge and capsule pulse; camera drifts laterally.
out: gate stays closed until spoken "approve" in next section.
done when: blocked route visually obvious; gate does not clip capsule; status text safe.

04 PEAK — words 20–24, 8.30–10.30 s
in: carry-over on same gate.
chrome: status becomes APPROVED on "approve".
layout: same press; 90-degree gate rotation upward; green signal on spindle.
entries: "approve" opens gate and permits capsule to pass.
holds: fully open gate and passing capsule remain visible until "Follow".
alive: gate settles with soft spring; paper continues; camera inches outward.
camera: continue prior movement, maintain focused mechanism.
out: outgoing pipe and departing capsule lead next section.
done when: opening occurs on approved word; readable payoff at least 1 s; no obscuring props.

05 ASK — words 25–29, 10.30–14 s
in: carry-over; capsule moves into outgoing pipe, camera eases back to reveal next station.
chrome: node 04 previews voice, FOLLOW THE BUILD appears above caption zone.
layout: press and voice chamber share frame, camera pulls toward [4.5,5.3,13.8].
entries: "Follow" begins pullback; next connection pulses once.
holds: final scene breathes after 12.25 s narration until 14 s.
alive: machines and camera remain in slow motion; no freeze except mandatory opener.
out: end on illuminated continuation, no claim that the series has been rendered.
done when: full CTA visible; voice clean; 14 active seconds plus 1 silent second at export.
