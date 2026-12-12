Real anatomy: NIH Human Reference Atlas, 11th Release (v2.5), Visible Human MALE reference organs.

You do not need to put anything here. The app loads, per piece, in this order:
  1. public/models/<piece>.glb      (your own single combined file; always wins)   piece = skin, skeleton, heart,
                                                                                    lungs, liver, stomach, kidneys, brain, vasculature
  2. public/models/<slug>.glb       (downloaded at build time by scripts/fetch-atlas.mjs, e.g. heart-male.glb)
  3. cdn.humanatlas.io              (streamed in the browser at runtime)
  4. procedural anatomy             (only if all of the above are unavailable)

Source list: src/scene/atlasSources.json. Run `npm run fetch:atlas` to download locally; `npm run build` does it automatically.
Every mesh inside an organ file is bound to that organ id (hover, click, highlight). Mesh names are ignored.
Draco and Meshopt compressed files are supported.
