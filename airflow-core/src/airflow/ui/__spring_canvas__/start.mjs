import { createServer } from "vite";

const port = Number(process.env.PORT || 5173);
const previewPlugin = {
  name: "spring-preview-template",
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url && req.url.startsWith("/static/")) {
        req.url = req.url.slice("/static".length);
      }
      next();
    });
  },
  transformIndexHtml: {
    order: "pre",
    handler(html) {
      return html
        .replace(/\{%\s*for[\s\S]*?endfor\s*%\}/g, "")
        .replaceAll("{{ backend_server_base_url }}", "/");
    },
  },
};
const server = await createServer({
  root: process.cwd(),
  plugins: [previewPlugin],
  server: { port, strictPort: true, origin: "" },
});
await server.listen();
server.printUrls();
