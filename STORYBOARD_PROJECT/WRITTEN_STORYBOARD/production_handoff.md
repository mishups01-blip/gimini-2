# Production handoff for Gemini (EKALAL)

## Task
Animate the attached narration (4.mp3) following this storyboard. Do not edit, trim or re-time the audio. This package contains no ESN; produce it only in your own stage.

## Order of authority
1. 4.mp3 for timing.
2. complete_storyboard.md for actions, times and props.
3. Storyboard sheets for layout, poses and framing.
4. Reference sheets for design.
If two disagree, report it instead of guessing.

## Output
1080×1920 (9:16, the series format, used in place of 16:9), true 60 fps, 4,672 frames, H.264 + AAC.

## Design lock
- IKAW: #FFFFFF / #EEEEF3 / #A7A7B6. KAIBIGAN MO: #FFF0B8 / #FFCB47 / #B97D12. Face #14141A.
- Head r 137, body about 340×320, legs 56 thick, arms 40, hand r 38. Feet always drawn unless hidden by a real foreground object.
- Soft gradient shading from upper left, thin soft edge line, contact shadows. No redesigns, pixel art or 3D models.
- One spotlight per character (white, gold). Black set, floor horizon at y 1500.
- Captions: Anton 86 px, uppercase, white with gold words, max width 920 px, 3 lines or fewer, top area, word-by-word fade and rise.
- **Cyan arrows and tags are instructions. Never render them.**

## Stage coordinates
Origin top left, y down. Floor y 1500. Home x: IKAW 300, KAIBIGAN about 660–940. Desk x 500–860, top y 1270. Camera formula is in motion_camera_plan.md. Exact positions of every panel are in SOURCE/scenes.js (drawing code, not ESN), with shapes in SOURCE/lib.js. Hand positions there are relative to the character’s feet.

## Expression keys → karakter-preset-library
| Key here | Preset or recipe |
|---|---|
| neutral | Seryoso, brows level |
| ngiti, nalilito, dismayado, malungkot, gulat | Same-named preset |
| kaba | Kinakabahan |
| isip | Nag-iisip |
| alanganin | dot eyes, inner brows raised, small mouth |
| determinado | dot eyes, brows angled in, smile |
| nagsasalita | dot eyes, brows up, open mouth |
| hinga | closed happy eyes, smile |

## Rules
- Hands must touch what they move. Objects never float or jump between hands.
- Every action: anticipation, action, follow-through, settle. Use the spring table.
- Do not show a Reddit logo, username or invented quote in S13.
- Sound effects, if any: lid open, lid close, block landing, typing, timer pop. Keep them quiet under the voice.

## Check before delivering
Render stills at 1.5, 7.2, 23.0, 29.8, 48.0, 59.2, 62.0, 74.0 and 77.8 s; motion tests of rows A–E; then the loop, twice through.

## Open questions for the owner
1. Floor: the series specification asks for a perspective grid; the approved sample frames show a thin horizon. These panels use the horizon.
2. SECOND.MP4 and Ekalal_Source_Project.zip (engine.js) were not supplied. The rig in these panels is a redraw from the specification and preset library.
3. Side and back views are new reference drawings; check them against engine.js.
4. Proofread the transcript in audio_timing.md.
