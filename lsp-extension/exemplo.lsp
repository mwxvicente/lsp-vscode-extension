/*
 * exemplo.lsp
 * Exemplo simples de uso de LSP
 */

// Variáveis
Definir Alfa nome;
Definir Numero idade;
Definir Logico ativo;

// Função
Publico Funcao Saudacao(Alfa nomeUsuario)
Inicio
    Retorna "Olá, " + nomeUsuario;
Fim;

// Condicional
Se (idade >= 18)
Inicio
    ativo = Verdadeiro;
Fim;
Senao
Inicio
    ativo = Falso;
Fim;

// Loop
Definir Numero contador;
contador = 0;

Enquanto (contador < 10)
Inicio
    contador = contador + 1;
Fim;

// Try/Catch
Tente
Inicio
    nome = Saudacao("João");
Fim;
Pegue (Excecao erro)
Inicio
    nome = "Erro: " + erro;
Fim;
