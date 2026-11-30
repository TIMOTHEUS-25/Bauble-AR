# Christmas Bauble AR

Scan the QR code on the bauble, allow the camera, point at the circle sticker, and a 3D model appears on it.
Built with MindAR (image tracking) + A-Frame. No app needed.

**Live URL (in the QR code, never change it):** https://timotheus-25.github.io/Bauble-AR/  
Repo: https://github.com/TIMOTHEUS-25/Bauble-AR

## Files

| File | What it is |
|---|---|
| `index.html` | The AR page. Settings are at the top of the script. |
| `assets/target.mind` | The compiled sticker image (made with the MindAR compiler). |
| `assets/model.glb` | Your 3D model. Keep it under about 5 MB. |
| `assets/song.mp3` | The music (same length as the dance). |
| `assets/environment.hdr` | The HDRI that lights the model ("Christmas Photo Studio 02", polyhaven.com, CC0). |
| `assets/three-shim.js` | Small helper that lets the HDRI loader work. Don't edit. |
| `qr/qr.png`, `qr/qr.svg` | The QR code for the live URL. |
| `tools/` | Helper scripts (stay on your computer, not published). Remake the QR with: `python3 tools/make_qr.py https://timotheus-25.github.io/Bauble-AR/ qr` (needs `pip install segno pillow opencv-python-headless`). |

## Updating things

**Swap in your real 3D model**
1. Put it in `assets/` and name it exactly `model.glb` (all lowercase).
2. In `index.html`, change `const USE_REAL_MODEL = false;` to `true`.
3. Tweak `MODEL_SCALE`, `MODEL_POSITION`, `MODEL_ROTATION` at the top of the script.

**Resize or move the model (on your phone)**
1. Open https://timotheus-25.github.io/Bauble-AR/?adjust on your phone and point it at the sticker.
2. Use the sliders. Enter your sticker's real width in cm to see the model's real size.
3. Tap **Copy settings** and paste the lines over the matching `MODEL_...` / `HDRI_...` lines in `index.html`, then publish (below).
Only people with `?adjust` on the end see the sliders; the QR code doesn't include it.

**Lighting (HDRI)**: the model is lit by `assets/environment.hdr`. Tweak `HDRI_STRENGTH` (reflections) and `HDRI_EXPOSURE` (brightness) in `index.html`, or use the Reflections/Brightness sliders in `?adjust` mode. To swap the HDRI, download a 1K `.hdr` from polyhaven.com and save it as `assets/environment.hdr`. Set `HDRI_SRC = ""` to turn it off.

**Music and dance**: `assets/song.mp3` plays when the sticker is found and pauses when it's lost. The dance in `model.glb` is kept in step with the song, so keep both the same length. Where the phone allows it (e.g. Android Chrome while the camera is on), the music starts by itself. iPhones/iPads get a **Tap to start** button at the end of loading, which allows the music to play as soon as the sticker is found (change `TAP_TO_START` in `index.html` to "everyone" or "nobody"). If sound is still blocked, "Tap screen to play music" shows at the bottom until the first tap.

**Loading bar**: the page downloads the libraries and all files in `assets/` itself, so the loading screen can show real progress. The library versions are in the `LIBRARIES` list near the top of the script in `index.html`.

**Change the sticker image**: compile a new `.mind` at https://hiukim.github.io/mind-ar-js-doc/tools/compile, replace `assets/target.mind`, and print the new sticker.

**Publish a change**
```
git add -A
git commit -m "Describe your change"
git push
```
The live site updates in about a minute. Phones may cache the old version, so reload (or open in a private tab) when testing.

## Important

- **Never rename the GitHub repo** after printing the QR code. The repo name is part of the live URL and the QR code would stop working.
- File names are case-sensitive online: `model.glb` is not `Model.GLB`.
- Library versions are pinned (A-Frame 1.5.0, MindAR 1.2.5, optional aframe-extras 7.4.0). Don't change them to "latest".

## The rigged character (Blender)

The rigged file lives in `blender/Baubel_Rigged.blend` (not published to GitHub). To export for the AR page:
File > Export > glTF 2.0 (.glb), tick **Selected Objects** (select `Baubel_Rig` and `Mesh_0`), and under Data > Armature tick **Only Deform Bones**,
and under Data > Material set **Images: JPEG** (quality about 80). Save it as `assets/model.glb`, then set `USE_REAL_MODEL = true` in `index.html`.
The round body, collar, cap and loop are locked to the `Body` bone so they never move; only the arms, legs, fingers, head, jaw and face move.
