# TapeCut Rewind v19

Deploy these extracted files as a static GitHub Pages project. Place index.html at the repository root on main. Keep the scnet folder, .nojekyll, licenses, icons, JavaScript, ONNX and WASM files intact. Publish from main at /(root). No build step or backend is needed.

Test the project URL over HTTPS. Import a local clip, play it, export MP3 and try Split 10 seconds. Confirm the model and WASM load from the project directory. Media and saved exports stay in browser storage. Download any existing exports from the old site before switching domains.

Append ?safe=1 to the site URL for Recovery Mode. Keep both ONNX models in scnet/.
