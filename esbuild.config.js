const esbuild = require("esbuild");
const fs = require("fs");
const path = require("path");

const common = {
  bundle: true,
  format: "cjs",
  platform: "node",
  target: "node16",
  external: ["vscode"],
  sourcemap: false,
  logLevel: "info",
};

esbuild.buildSync({
  ...common,
  entryPoints: [path.join(__dirname, "client", "src", "extension.ts")],
  outfile: path.join(__dirname, "client", "out", "extension.js"),
});

esbuild.buildSync({
  ...common,
  entryPoints: [path.join(__dirname, "server", "src", "server.ts")],
  outfile: path.join(__dirname, "server", "out", "server.js"),
});

// lsp-functions.json é lido em runtime via fs (não pode ser bundlado):
// precisa ficar como arquivo ao lado do server.js compilado.
fs.mkdirSync(path.join(__dirname, "server", "out"), { recursive: true });
fs.copyFileSync(
  path.join(__dirname, "server", "src", "lsp-functions.json"),
  path.join(__dirname, "server", "out", "lsp-functions.json")
);

console.log("esbuild: client/out/extension.js e server/out/server.js bundlados; lsp-functions.json copiado.");
