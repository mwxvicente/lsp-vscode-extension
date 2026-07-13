import {
  createConnection,
  TextDocuments,
  Diagnostic,
  DiagnosticSeverity,
  ProposedFeatures,
} from "vscode-languageserver/node";
import { TextDocument } from "vscode-languageserver-textdocument";

const connection = createConnection(ProposedFeatures.all);
const documents = new TextDocuments(TextDocument);

connection.onInitialize(() => ({
  capabilities: {
    textDocumentSync: 1,
    completionProvider: { resolveProvider: true },
    hoverProvider: true,
    definitionProvider: true,
  },
}));

// Validação básica
documents.onDidChangeContent((change) => {
  const text = change.document.getText();
  const diagnostics: Diagnostic[] = [];
  const lines = text.split("\n");

  lines.forEach((line, i) => {
    const openParen = (line.match(/\(/g) || []).length;
    const closeParen = (line.match(/\)/g) || []).length;
    
    if (openParen !== closeParen) {
      diagnostics.push({
        severity: DiagnosticSeverity.Error,
        range: {
          start: { line: i, character: 0 },
          end: { line: i, character: line.length },
        },
        message: "Parênteses desbalanceados",
        source: "lsp",
      });
    }
  });

  connection.sendDiagnostics({
    uri: change.document.uri,
    diagnostics,
  });
});

// IntelliSense básico
connection.onCompletion(() => [
  { label: "Definir", kind: 1, detail: "Keyword" },
  { label: "Se", kind: 1, detail: "Keyword" },
  { label: "Enquanto", kind: 1, detail: "Keyword" },
  { label: "Para", kind: 1, detail: "Keyword" },
  { label: "Alfa", kind: 22, detail: "Type" },
  { label: "Numero", kind: 22, detail: "Type" },
  { label: "Logico", kind: 22, detail: "Type" },
  { label: "ADBuscaEntidade", kind: 12, detail: "Function" },
  { label: "ADAlteraEntidade", kind: 12, detail: "Function" },
  { label: "ADCriaUsuario", kind: 12, detail: "Function" },
]);

documents.listen(connection);
connection.listen();
