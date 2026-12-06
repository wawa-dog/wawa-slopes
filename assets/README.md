# Using free models
1. Download glTF/GLB models (CC0 is easiest: Kenney, Quaternius, Poly Haven; Poly Pizza is CC0 or CC-BY per model).
2. Put them in this folder, then edit `manifest.js` (names: `tree`, `chalet`).
3. Record each model in `/CREDITS.md` (CC-BY needs the author credited; skip non-commercial/no-licence models).
4. Local .glb files do NOT load when you double-click index.html (browser security). Run a tiny server instead:
   `python3 -m http.server 8000` inside the game folder, then open http://localhost:8000
   (or host on GitHub Pages / Netlify). Without a server the game just uses its built-in shapes.
