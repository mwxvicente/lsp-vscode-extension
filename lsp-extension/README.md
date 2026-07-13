# 🚀 LSP Language Support - VS Code Extension

Extensão VS Code profissional para **LSP (Linguagem Senior de Programação)**.

## ✨ Recursos

- ✅ **Syntax Highlighting** - Cores para código LSP
- ✅ **IntelliSense** - Autocompletar com 50+ funções
- ✅ **Code Snippets** - 8 atalhos prontos
- ✅ **Diagnostics** - Validação em tempo real
- ✅ **Exemplos** - Código de exemplo incluído

## 🚀 Instalação Rápida

### 1. Preparar Pasta
Siga o arquivo `SETUP.md` para montar a estrutura de pastas.

### 2. Instalar
```bash
npm install
cd client && npm install && cd ../server && npm install && cd ..
npm run compile
```

### 3. Empacotar
```bash
npm install -g vsce
vsce package
code --install-extension lsp-language-support-*.vsix
```

### 4. Reiniciar VS Code
Pronto! Extensão ativa.

## 💡 Uso

### Criar Arquivo LSP
```bash
# Arquivo > Novo Arquivo > Salve como: teste.lsp
```

### Usar Snippets
Digite atalho + Tab:
- `def-alfa` → Declarar Alfa
- `def-num` → Declarar Numero
- `if-else` → Se/Senao
- `if` → Se
- `while` → Enquanto
- `for` → Para
- `funcao` → Função
- `ad-busca` → AD BuscaEntidade

### IntelliSense
Pressione `Ctrl+Space` para ver sugestões.

## 📝 Exemplo

```lsp
Publico Funcao Teste(Alfa parametro)
Inicio
    Definir Numero resultado;
    
    Se (parametro != "")
    Inicio
        resultado = 1;
    Fim;
    Senao
    Inicio
        resultado = 0;
    Fim;
    
    Retorna resultado;
Fim;
```

## 🎯 Atalhos

- `Ctrl+Space` - IntelliSense
- `F12` - Ir para definição
- `Ctrl+Shift+O` - Símbolos
- `Ctrl+Shift+M` - Erros

## 📖 Documentação

- `INSTALL.md` - Instalação rápida
- `SETUP.md` - Montar estrutura
- `exemplo.lsp` - Código exemplo

## 📦 Estrutura

```
lsp-extension/
├── package.json
├── language-configuration.json
├── syntaxes/
│   └── lsp.tmLanguage.json
├── snippets/
│   └── lsp.json
├── client/
│   ├── src/
│   │   └── extension.ts
│   ├── package.json
│   └── tsconfig.json
├── server/
│   ├── src/
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
└── examples/
    └── exemplo.lsp
```

## 🔧 Configuração

Abra `Settings > LSP` para configurar:
- Trace server
- Max problems
- Lint enable

## 🆘 Troubleshooting

**Extensão não ativa?**
- Verifique extensão do arquivo: `.lsp` ou `.senior`
- Canto direito deve mostrar "LSP"
- Reinicie VS Code

**Sem syntax highlighting?**
- Abra arquivo `.lsp`
- Verifique linguagem (canto direito)
- Deve estar como "LSP"

**IntelliSense não funciona?**
- Pressione `Ctrl+Space`
- Verifique Output > LSP Language Server
- Tente reiniciar VS Code

## 📝 Licença

MIT - Grátis e Open Source

## 🙏 Créditos

Desenvolvido para LSP - Linguagem Senior de Programação

---

**Versão**: 1.0.0  
**Status**: ✅ Pronto para Uso
