# 🚀 LSP Language Support para VS Code

## ⚡ Instalação Rápida

### 1️⃣ Baixe os arquivos
- Baixe a pasta: `lsp-extension`
- Todos os arquivos necessários estão aqui

### 2️⃣ Abra terminal
```bash
cd lsp-extension
npm install
cd client && npm install && cd ../server && npm install && cd ..
npm run compile
```

### 3️⃣ Empacote e instale
```bash
npm install -g vsce
vsce package
code --install-extension lsp-language-support-*.vsix
```

### 4️⃣ Reinicie VS Code
- Pronto! A extensão está ativa

## 📝 Exemplo de Código LSP

Crie arquivo `teste.lsp`:

```lsp
Publico Funcao Saudacao(Alfa nome)
Inicio
    Retorna "Olá, " + nome;
Fim;
```

## 💡 Atalhos Úteis

- `def-alfa` + Tab → Declarar variável
- `if-else` + Tab → Estrutura Se/Senao
- `Ctrl+Space` → IntelliSense
- `F12` → Ir para definição

## 🆘 Problemas?

Se der erro em npm install:
```bash
# Limpe e tente novamente
rm -rf node_modules
npm cache clean --force
npm install
```

## 📖 Documentação

Veja os arquivos markdown inclusos para mais informações.

---

**Desenvolvido para LSP - Linguagem Senior de Programação**
