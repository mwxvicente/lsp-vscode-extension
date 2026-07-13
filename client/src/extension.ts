import * as path from "path";
import { workspace, ExtensionContext, window } from "vscode";
import {
  LanguageClient,
  LanguageClientOptions,
  ServerOptions,
  TransportKind,
} from "vscode-languageclient/node";

let client: LanguageClient;

export async function activate(context: ExtensionContext) {
  const serverModule = context.asAbsolutePath(
    path.join("server", "out", "server.js")
  );

  const serverOptions: ServerOptions = {
    run: { module: serverModule, transport: TransportKind.ipc },
    debug: {
      module: serverModule,
      transport: TransportKind.ipc,
      options: { execArgv: ["--nolazy", "--inspect=6009"] },
    },
  };

  const clientOptions: LanguageClientOptions = {
    documentSelector: [{ scheme: "file", language: "lsp" }],
    synchronize: { fileEvents: workspace.createFileSystemWatcher("**/*.lsp") },
  };

  client = new LanguageClient(
    "lspLanguageServer",
    "LSP Language Server",
    serverOptions,
    clientOptions
  );

  try {
    await client.start();
    window.showInformationMessage("LSP Language Server iniciado!");
  } catch (err) {
    window.showErrorMessage(
      `Falha ao iniciar o LSP Language Server: ${
        err instanceof Error ? err.message : String(err)
      }`
    );
  }
}

export function deactivate(): Thenable<void> | undefined {
  if (!client) return undefined;
  return client.stop();
}
