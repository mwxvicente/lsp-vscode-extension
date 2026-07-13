# ⚙️ SETUP - Montar a Estrutura

Siga estes passos para montar a extensão LSP corretamente.

## 1️⃣ Estrutura de Pastas

Crie esta estrutura:

```
lsp-extension/
├── package.json                 (da Parte-1_package.json)
├── language-configuration.json  (do arquivo incluído)
├── INSTALL.md                   (do arquivo incluído)
├── README.md                    (ou copy daqui)
│
├── syntaxes/
│   └── lsp.tmLanguage.json     (do arquivo: syntaxes_lsp.tmLanguage.json)
│
├── snippets/
│   └── lsp.json                (do arquivo: snippets_lsp.json)
│
├── examples/
│   └── exemplo.lsp             (do arquivo incluído)
│
├── client/
│   ├── package.json            (veja passo 3)
│   ├── tsconfig.json           (veja passo 3)
│   └── src/
│       └── extension.ts        (do arquivo incluído)
│
└── server/
    ├── package.json            (veja passo 3)
    ├── tsconfig.json           (veja passo 3)
    └── src/
        └── server.ts           (do arquivo incluído)
```

## 2️⃣ Arquivos Fornecidos

Você tem estes arquivos:
- ✅ `Parte-1_package.json` → Copie como `package.json`
- ✅ `language-configuration.json`
- ✅ `syntaxes_lsp.tmLanguage.json` → Copie como `syntaxes/lsp.tmLanguage.json`
- ✅ `snippets_lsp.json` → Copie como `snippets/lsp.json`
- ✅ `extension.ts` → Copie para `client/src/extension.ts`
- ✅ `server.ts` → Copie para `server/src/server.ts`
- ✅ `exemplo.lsp`
- ✅ `language-configuration.json`

## 3️⃣ Crie os Arquivos package.json

### `client/package.json`
```json
{
  "name": "lsp-language-client",
  "version": "1.0.0",
  "engines": {"node": ">=14.0.0"},
  "main": "out/extension.js",
  "scripts": {
    "compile": "tsc -b",
    "watch": "tsc -b -w"
  },
  "dependencies": {
    "vscode-languageclient": "^8.0.0"
  },
  "devDependencies": {
    "@types/node": "^18.0.0",
    "@types/vscode": "^1.70.0",
    "typescript": "^4.7.0"
  }
}
```

### `server/package.json`
```json
{
  "name": "lsp-language-server",
  "version": "1.0.0",
  "engines": {"node": ">=14.0.0"},
  "main": "out/server.js",
  "scripts": {
    "compile": "tsc -b",
    "watch": "tsc -b -w"
  },
  "dependencies": {
    "vscode-languageserver": "^8.0.0",
    "vscode-languageserver-textdocument": "^1.3.0"
  },
  "devDependencies": {
    "@types/node": "^18.0.0",
    "typescript": "^4.7.0"
  }
}
```

## 4️⃣ Crie os Arquivos tsconfig.json

### `client/tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "../client/out",
    "rootDir": "../client/src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true
  }
}
```

### `server/tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "../server/out",
    "rootDir": "../server/src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true
  }
}
```

## 5️⃣ Instale e Compile

No terminal, na pasta `lsp-extension`:

```bash
# Instale dependências
npm install
cd client && npm install && cd ../server && npm install && cd ..

# Compile
npm run compile

# Empacote
npm install -g vsce
vsce package

# Instale
code --install-extension lsp-language-support-*.vsix
```

## ✅ Pronto!

Se seguiu todos os passos, a extensão está instalada.

### Teste:
1. Abra VS Code
2. Crie arquivo `teste.lsp`
3. Digite `def-alfa` e pressione Tab
4. Veja o snippet em ação!

## 🆘 Problemas?

**Erro em npm install?**
```bash
rm -rf node_modules
npm cache clean --force
npm install
```

**Erro em compile?**
- Verifique se TypeScript está instalado: `npm install -g typescript`
- Tente: `npm run compile`

**Extensão não ativa?**
- Arquivo deve ter extensão `.lsp` ou `.senior`
- Canto direito deve mostrar "LSP"
- Reinicie VS Code

---

**Versão**: 1.0.0  
**Desenvolvido para LSP - Linguagem Senior de Programação**
