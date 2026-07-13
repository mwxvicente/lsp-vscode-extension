# 📥 Como Baixar e Usar a Extensão LSP

## 📦 Arquivos para Baixar

Todos os arquivos estão na pasta **`lsp-extension`**. Baixe estes arquivos:

### Arquivos Principais:
- ✅ `README.md` - Leia primeiro!
- ✅ `INSTALL.md` - Instalação rápida
- ✅ `SETUP.md` - Montar estrutura de pastas
- ✅ `Parte-1_package.json` - Configuração principal
- ✅ `language-configuration.json` - Configuração de idioma
- ✅ `extension.ts` - Cliente VS Code
- ✅ `server.ts` - Servidor LSP
- ✅ `syntaxes_lsp.tmLanguage.json` - Syntax highlighting
- ✅ `snippets_lsp.json` - Code snippets
- ✅ `exemplo.lsp` - Exemplo de código

## 🚀 Passo 1: Criar Pasta

Crie uma pasta no seu computador:
```
meu-projeto/
└── lsp-extension/
```

## 📥 Passo 2: Baixar Arquivos

Baixe todos os arquivos e coloque dentro de `lsp-extension/`.

## 📐 Passo 3: Montar Estrutura

Siga o arquivo **`SETUP.md`** para criar a estrutura de pastas corretamente.

### Resumo Rápido:

```bash
# Crie estas pastas
mkdir -p lsp-extension/{syntaxes,snippets,client/src,server/src,examples}

# Copie os arquivos:
# Parte-1_package.json → lsp-extension/package.json
# language-configuration.json → lsp-extension/
# syntaxes_lsp.tmLanguage.json → lsp-extension/syntaxes/lsp.tmLanguage.json
# snippets_lsp.json → lsp-extension/snippets/lsp.json
# extension.ts → lsp-extension/client/src/extension.ts
# server.ts → lsp-extension/server/src/server.ts
# exemplo.lsp → lsp-extension/examples/exemplo.lsp
```

## ⚙️ Passo 4: Instalar Dependências

Abra terminal na pasta `lsp-extension` e execute:

```bash
# Instale npm packages
npm install
cd client && npm install && cd ../server && npm install && cd ..

# Compile TypeScript
npm run compile
```

## 📦 Passo 5: Empacotar

```bash
# Instale vsce (se não tiver)
npm install -g vsce

# Crie arquivo .vsix
vsce package

# Instale no VS Code
code --install-extension lsp-language-support-*.vsix
```

## ✅ Passo 6: Reiniciar VS Code

- Feche VS Code completamente
- Abra novamente
- Extensão está ativa!

## 🧪 Teste

1. Crie arquivo: `teste.lsp`
2. Digite: `def-alfa`
3. Pressione: `Tab`
4. Veja o snippet em ação!

## 📖 Próximos Passos

1. Leia `README.md` para overview
2. Leia `INSTALL.md` para instalação
3. Leia `SETUP.md` para montar estrutura
4. Abra `exemplo.lsp` para ver exemplo

## 🆘 Se Tiver Problemas

### npm install falha
```bash
rm -rf node_modules
npm cache clean --force
npm install
```

### npm run compile falha
- Instale TypeScript globalmente:
  ```bash
  npm install -g typescript
  ```
- Tente novamente

### vsce package falha
- Instale vsce globalmente:
  ```bash
  npm install -g vsce
  ```
- Tente novamente

### Extensão não aparece
- Reinicie VS Code
- Abra arquivo `.lsp`
- Canto direito deve mostrar "LSP"
- Se não, clique e selecione manualmente

## 📝 Estrutura Final

Após seguir tudo, você terá:

```
lsp-extension/
├── README.md
├── INSTALL.md
├── SETUP.md
├── package.json
├── language-configuration.json
├── syntaxes/
│   └── lsp.tmLanguage.json
├── snippets/
│   └── lsp.json
├── examples/
│   └── exemplo.lsp
├── client/
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       └── extension.ts
├── server/
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       └── server.ts
└── lsp-language-support-1.0.0.vsix (após compilar)
```

## ✨ Pronto!

Sua extensão LSP está instalada e pronta para usar.

---

**Desenvolvido para LSP - Linguagem Senior de Programação**

Versão: 1.0.0  
Última atualização: 2024
