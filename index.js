
const express = require('express');
const path = require('path');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const port = process.env.PORT || 3000;

// serve frontend
app.use(express.static(path.join(__dirname, 'public')));

// Dynamic proxy endpoint: /proxy?url=https://example.com
// For security, this is permissive; when deploying, consider adding origin checks or auth
app.use('/proxy', (req, res, next) => {
  const target = req.query.url;
  if (!target) {
    return res.status(400).send('Missing ?url= parameter');
  }
  // create a proxy middleware instance for this request
  const proxy = createProxyMiddleware({
    target: target,
    changeOrigin: true,
    selfHandleResponse: false,
    xfwd: true,
    secure: false,
    logLevel: 'silent',
    onProxyReq: (proxyReq, req, res) => {
      // remove x-frame-options from responses where possible is not doable here,
      // but proxy will pass the response—if the remote site sets X-Frame-Options: DENY, browser still forbids framing
    }
  });
  return proxy(req, res, next);
});

app.listen(port, () => {
  console.log(`Multi-proxy server listening on port ${port}`);
});
