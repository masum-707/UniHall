const createApp = require("../src/app");

// Vercel serverless entry.
// We expose API routes at BOTH `/api/*` and `/*` to work with Vercel rewrites.
const app = createApp({ exposeRootApi: true });

module.exports = (req, res) => app(req, res);
