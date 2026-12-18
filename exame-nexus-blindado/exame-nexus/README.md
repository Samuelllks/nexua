# EXAME NEXUS — avaliação técnica multidisciplinar (nível técnico e avançado)

35 questões de múltipla escolha (5 alternativas, 1 correta), com figuras, tabelas, fluxogramas e trechos de código.

| Nível | Qtde | % |
|---|---|---|
| Intermediária | 7 | 20 % |
| Difícil | 18 | 51 % |
| Muito difícil | 10 | 29 % |

Disciplinas: Matemática (6), Eletrônica (6), Linguagem Ada (4), JavaScript (5), HTML (3), C++ (5), Robótica (6).

## Como usar
- Abra `index.html` direto no navegador (usa `data/questoes.js` como cópia embutida do banco), **ou**
- sirva a pasta: `python3 -m http.server 8000` e acesse http://localhost:8000 (lê `data/questoes.json`).

Administração (botão no topo): PIN inicial `admin` (troque na primeira vez).
- **Configuração**: tempo, número de questões, embaralhamento e **o que o candidato vê após a prova** (nota, alternativa correta, alternativa escolhida, resolução detalhada, fórmulas, explicação técnica, referências) e se a correção é imediata ou liberada manualmente. Nada é revelado durante a prova.
- **Resultados**: lista, liberar/bloquear correção, ver gabarito completo, exportar CSV/JSON.
- **Banco de questões**: distribuição por nível, consulta, **importação de novas questões em JSON** (validadas) e exportação.

## Banco expansível
`data/questoes.json` — cada questão tem: `id`, `disciplina`, `assunto`, `nivel`, `enunciado`, `imagem` (opcional), `codigo`/`formula` (opcionais), `alternativas` (5), `correta`, `resolucao`, `formulas`, `explicacao`, `referencias`, `origem`.
Novas questões podem ser importadas pelo painel (formato igual; imagem via `imagem.svg` embutido ou `imagem.arquivo`).

## Regenerar o banco (opcional)
`src/*.js` contém as questões e **as verificações** (cálculos conferidos em código; JS, C++ e HTML executados de verdade em Node, g++ e Chromium). `node src/build.js` valida (35 questões, 7/18/10, alternativas distintas) e gera `data/` e `img/`.

## Observações
- Questões “estilo ITA/IME” são **autorais**, identificadas como tal; nenhuma é reprodução oficial.
- Aplicação 100 % no navegador: o PIN e o gabarito não são proteção contra quem inspeciona o código. Para seleção real, hospede a correção em servidor.
