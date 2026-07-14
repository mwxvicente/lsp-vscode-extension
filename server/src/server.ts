import {
  createConnection,
  TextDocuments,
  ProposedFeatures,
  InitializeParams,
  TextDocumentSyncKind,
  InitializeResult,
  CompletionItem,
  CompletionItemKind,
  TextDocumentPositionParams,
  Hover,
  MarkupKind,
  SignatureHelp,
  SignatureInformation,
  ParameterInformation,
  Diagnostic,
  DiagnosticSeverity,
} from "vscode-languageserver/node";
import { TextDocument } from "vscode-languageserver-textdocument";
import * as fs from "fs";
import * as path from "path";

// ─── Carregar banco de funções da documentação Senior ──────────────
interface LspParam {
  name: string;
  type: string;
  desc: string;
}
interface LspFunction {
  name: string;
  signature: string | null;
  sigParams: string[];
  description: string | null;
  params: LspParam[];
  example: string | null;
  notes: string | null;
  category: string;
  url: string;
}

let FUNCTIONS: LspFunction[] = [];
try {
  const dbPath = path.join(__dirname, "lsp-functions.json");
  FUNCTIONS = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
} catch (e) {
  // fallback: procura no diretório pai
  try {
    const alt = path.join(__dirname, "..", "lsp-functions.json");
    FUNCTIONS = JSON.parse(fs.readFileSync(alt, "utf-8"));
  } catch {
    FUNCTIONS = [];
  }
}

const FUNCTION_MAP = new Map<string, LspFunction>();
for (const fn of FUNCTIONS) {
  FUNCTION_MAP.set(fn.name.toLowerCase(), fn);
}

// Palavras-chave e tipos da linguagem
const KEYWORDS = [
  "Se", "Senao", "Entao", "Inicio", "Fim", "Enquanto", "Para", "Faca",
  "Retorna", "Retornar", "Definir", "Funcao", "Publico", "Privado",
  "Tente", "Pegue", "Finalmente", "Lanca", "Excecao",
  "Verdadeiro", "Falso", "Nulo", "E", "Ou", "Nao",
];
const TYPES = ["Alfa", "Numero", "Logico", "Data", "Objeto", "Tabela"];

// ─── Setup da conexão ──────────────────────────────────────────────
const connection = createConnection(ProposedFeatures.all);
const documents = new TextDocuments(TextDocument);

connection.onInitialize((_params: InitializeParams): InitializeResult => {
  return {
    capabilities: {
      textDocumentSync: TextDocumentSyncKind.Incremental,
      completionProvider: { resolveProvider: true },
      hoverProvider: true,
      signatureHelpProvider: { triggerCharacters: ["(", ","] },
    },
  };
});

connection.onInitialized(() => {
  connection.console.log(
    `LSP Language Server iniciado com ${FUNCTIONS.length} funções carregadas.`
  );
});

// ─── Helpers de documentação ───────────────────────────────────────
function buildDoc(fn: LspFunction): string {
  const lines: string[] = [];

  // Cabeçalho: nome da função
  lines.push(`### ${fn.name}`);

  // Assinatura
  if (fn.signature) {
    lines.push("```lsp\n" + fn.signature + "\n```");
  }

  // Descrição
  if (fn.description) {
    lines.push(fn.description);
  }

  // Parâmetros como tabela Markdown (renderiza bonito no hover do VS Code)
  if (fn.params.length > 0) {
    lines.push("\n**Parâmetros**\n");
    lines.push("| Nome | Tipo | Descrição |");
    lines.push("| --- | --- | --- |");
    for (const p of fn.params) {
      const desc = (p.desc || "").replace(/\|/g, "\\|");
      const type = (p.type || "").replace(/\|/g, "\\|");
      lines.push(`| \`${p.name}\` | ${type} | ${desc} |`);
    }
  }

  // Exemplo de código
  if (fn.example) {
    lines.push("\n**Exemplo**");
    lines.push("```lsp\n" + fn.example + "\n```");
  }

  // Observações (texto que vinha junto do exemplo, ex.: notas, disponibilidade)
  if (fn.notes) {
    lines.push("\n> " + fn.notes.replace(/\n/g, "\n> "));
  }

  // Rodapé: categoria + link
  const footer: string[] = [];
  if (fn.category) footer.push(`_${fn.category}_`);
  if (fn.url) footer.push(`[📖 Documentação oficial](${fn.url})`);
  if (footer.length) {
    lines.push("\n---");
    lines.push(footer.join(" · "));
  }

  return lines.join("\n");
}

// ─── Autocomplete ──────────────────────────────────────────────────
connection.onCompletion((): CompletionItem[] => {
  const items: CompletionItem[] = [];

  // Funções da documentação
  for (const fn of FUNCTIONS) {
    items.push({
      label: fn.name,
      kind: CompletionItemKind.Function,
      detail: fn.signature || fn.name,
      documentation: {
        kind: MarkupKind.Markdown,
        value: buildDoc(fn),
      },
      data: { type: "function", name: fn.name },
    });
  }

  // Keywords
  for (const kw of KEYWORDS) {
    items.push({ label: kw, kind: CompletionItemKind.Keyword });
  }
  // Tipos
  for (const t of TYPES) {
    items.push({ label: t, kind: CompletionItemKind.TypeParameter });
  }

  return items;
});

connection.onCompletionResolve((item: CompletionItem): CompletionItem => {
  return item;
});

// ─── Hover ─────────────────────────────────────────────────────────
// Detecta a palavra sob o cursor usando a linha (robusto nas bordas).
function getWordAt(
  doc: TextDocument,
  pos: { line: number; character: number }
): string | null {
  const line = doc.getText({
    start: { line: pos.line, character: 0 },
    end: { line: pos.line, character: Number.MAX_SAFE_INTEGER },
  });
  const isWord = (c: string) => /[A-Za-z0-9_]/.test(c);

  let start = pos.character;
  let end = pos.character;

  // Se o cursor está logo após o fim da palavra, recua um caractere.
  if (start > 0 && (start >= line.length || !isWord(line[start]))) {
    if (isWord(line[start - 1])) start--;
  }

  while (start > 0 && isWord(line[start - 1])) start--;
  while (end < line.length && isWord(line[end])) end++;

  if (start >= end) return null;
  return line.slice(start, end);
}

connection.onHover((params: TextDocumentPositionParams): Hover | null => {
  const doc = documents.get(params.textDocument.uri);
  if (!doc) return null;
  const word = getWordAt(doc, params.position);
  if (!word) return null;

  // match exato (case-insensitive)
  let fn = FUNCTION_MAP.get(word.toLowerCase());

  if (!fn) return null;
  return {
    contents: { kind: MarkupKind.Markdown, value: buildDoc(fn) },
  };
});

// ─── Signature Help ────────────────────────────────────────────────
connection.onSignatureHelp((params: TextDocumentPositionParams): SignatureHelp | null => {
  const doc = documents.get(params.textDocument.uri);
  if (!doc) return null;

  const text = doc.getText();
  const offset = doc.offsetAt(params.position);

  // Anda para trás procurando o '(' que abre a chamada atual
  let depth = 0;
  let i = offset - 1;
  let commaCount = 0;
  while (i >= 0) {
    const c = text[i];
    if (c === ")") depth++;
    else if (c === "(") {
      if (depth === 0) break;
      depth--;
    } else if (c === "," && depth === 0) {
      commaCount++;
    }
    i--;
  }
  if (i < 0) return null;

  // Nome da função antes do '('
  let end = i;
  let start = end;
  const isWord = (c: string) => /[A-Za-z0-9_]/.test(c);
  while (start > 0 && isWord(text[start - 1])) start--;
  const name = text.slice(start, end);
  if (!name) return null;

  const fn = FUNCTION_MAP.get(name.toLowerCase());
  if (!fn || !fn.signature) return null;

  const paramInfos: ParameterInformation[] = fn.sigParams.map((p, idx) => {
    const docParam = fn.params[idx];
    return ParameterInformation.create(
      p,
      docParam ? `${docParam.type ? docParam.type + " — " : ""}${docParam.desc}` : undefined
    );
  });

  const sigInfo: SignatureInformation = {
    label: fn.signature,
    documentation: { kind: MarkupKind.Markdown, value: fn.description || "" },
    parameters: paramInfos,
  };

  return {
    signatures: [sigInfo],
    activeSignature: 0,
    activeParameter: Math.min(commaCount, Math.max(0, paramInfos.length - 1)),
  };
});

// ─── Diagnostics básicos ───────────────────────────────────────────
documents.onDidChangeContent((change) => {
  const text = change.document.getText();
  const diagnostics: Diagnostic[] = [];
  const lines = text.split("\n");

  lines.forEach((line, i) => {
    const open = (line.match(/\(/g) || []).length;
    const close = (line.match(/\)/g) || []).length;
    if (open !== close) {
      diagnostics.push({
        severity: DiagnosticSeverity.Warning,
        range: {
          start: { line: i, character: 0 },
          end: { line: i, character: line.length },
        },
        message: "Parênteses possivelmente desbalanceados nesta linha.",
        source: "lsp",
      });
    }
  });

  connection.sendDiagnostics({ uri: change.document.uri, diagnostics });
});

documents.listen(connection);
connection.listen();
