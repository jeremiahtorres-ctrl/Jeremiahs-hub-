
Multi-Proxy Ready (simple version)
---------------------------------

This project is a minimal multi-proxy hub meant for deployment on Railway or similar hosts.
It contains:
 - index.js : Express server with a dynamic /proxy?url= endpoint
 - public/index.html : Frontend hub with games and proxy tiles that load in an iframe

How to run locally:
1) npm install
2) npm start
3) Open http://localhost:3000

Notes and limitations:
 - Some sites block embedding via X-Frame-Options or Content-Security-Policy. If a site refuses to load, it's because that remote site forbids being framed
 - For full "CroxyProxy"-level behavior you need a more sophisticated backend and to host it externally (Railway/Render/etc.)
