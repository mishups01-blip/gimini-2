# Gemini Production Handoff (EKALAL)

Give Gemini this file, `complete_storyboard.md`, `audio_timing.md`, the reference sheets, the four storyboard sheets, the clean frames and the MP3.

## Instruction to Gemini
You are executing an approved storyboard inside EKALAL. Do not redesign, reorder, add or remove scenes. Do not change the narration.

1. **Timing:** use 5.mp3 as the master clock (70.27 s). Each scene starts and ends at the listed times with no gaps.
2. **Look:** match `character_reference.png` and `prop_reference.png`: flat clean 2D cartoon, dark plum outline (#2b2033), one layer of cel shade, soft glows.
3. **Layout:** follow `frames_clean/Sxx.png` for position, pose and framing. Pink arrows on the sheets are directions only.
4. **Motion:** follow each scene's numbered actions, `key_poses.png` and the camera table. Every main action gets anticipation, action, follow-through and settle.
5. **Layers (back to front):** background → distant props → Replay Bubble/string → characters → foreground furniture or railing → handheld props → effects → text. Where a frame shows a different overlap, follow the frame.
6. **Rig:** separate head, eyes, brows, mouth, hair back, hair front, torso, upper arm, forearm, hand, thigh/shin and shoes, so poses can change without redrawing.
7. **Memory screen:** build the café once and reuse it, scaled and masked, inside every bubble.
8. **Lip sync:** Mika does not speak the narration. It is voice-over, so keep mouth shapes emotional only.
9. **On-screen text:** only what appears in the clean frames. S06 chat text and S13/S18/S19 labels are part of the art.
10. **If EKALAL cannot do something** (mask, wipe, card flip, blur), say which scene and use the simplest substitute (cut or cross-fade). Do not silently skip it.

## Build order
Character rigs → café → other environments → Bubble and string → S01–S22 → transitions → sync check against `audio_timing.md`.
