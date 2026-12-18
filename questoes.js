window.NEXUS_BANCO_EMBUTIDO = {
 "versao": 1,
 "titulo": "EXAME NEXUS — banco de questões",
 "questoes": [
  {
   "id": "MAT-01",
   "disciplina": "Matemática",
   "assunto": "Números complexos — forma trigonométrica e fórmula de De Moivre",
   "nivel": "intermediaria",
   "origem": "autoral",
   "enunciado": "Os números complexos z₁ e z₂ estão representados no plano de Argand da figura; as únicas informações sobre eles são o módulo e o argumento indicados. Considere w = z₁ / z₂. Utilizando a fórmula de De Moivre, o valor de w¹² é:",
   "imagem": {
    "arquivo": "img/MAT-01.svg",
    "alt": "Plano de Argand com os vetores z1 e z2, com módulos e argumentos indicados",
    "legenda": "Figura — z₁ e z₂ no plano de Argand (módulo e argumento indicados)."
   },
   "codigo": null,
   "formula": "zⁿ = |z|ⁿ · [cos(nθ) + i·sen(nθ)]     z₁/z₂ = (|z₁|/|z₂|) · [cos(θ₁ − θ₂) + i·sen(θ₁ − θ₂)]",
   "alternativas": [
    {
     "id": "A",
     "texto": "−64i"
    },
    {
     "id": "B",
     "texto": "−64"
    },
    {
     "id": "C",
     "texto": "64i"
    },
    {
     "id": "D",
     "texto": "64"
    },
    {
     "id": "E",
     "texto": "−4096"
    }
   ],
   "correta": "B",
   "resolucao": [
    "Lendo a figura: z₁ = 2·(cos 60° + i·sen 60°) e z₂ = √2·(cos(−45°) + i·sen(−45°)).",
    "Quociente: |w| = 2/√2 = √2 e arg(w) = 60° − (−45°) = 105°.",
    "De Moivre: w¹² tem módulo (√2)¹² = 2⁶ = 64 e argumento 12·105° = 1260°.",
    "Redução à 1ª volta: 1260° − 3·360° = 180°.",
    "w¹² = 64·(cos 180° + i·sen 180°) = −64."
   ],
   "formulas": [
    "zⁿ = rⁿ·[cos(nθ) + i·sen(nθ)]",
    "z₁/z₂ = (r₁/r₂)·cis(θ₁ − θ₂)"
   ],
   "explicacao": "Na forma trigonométrica, a divisão de complexos divide os módulos e subtrai os argumentos; a potenciação eleva o módulo à n-ésima potência e multiplica o argumento por n. O resultado é real e negativo porque o argumento final, reduzido ao intervalo [0°, 360°), é 180°. Erro típico: subtrair os módulos ou usar |w| = 2 (esquecendo de dividir por √2), o que leva a 4096.",
   "referencias": [
    "IEZZI, G. et al. Fundamentos de Matemática Elementar. São Paulo: Atual. (vol. 6 — Complexos, Polinômios e Equações)."
   ]
  },
  {
   "id": "MAT-02",
   "disciplina": "Matemática",
   "assunto": "Álgebra linear — potência de matriz (Cayley–Hamilton / diagonalização)",
   "nivel": "dificil",
   "origem": "autoral (estilo ITA/IME)",
   "enunciado": "Seja A a matriz real 2×2 dada abaixo. Calcule o elemento da primeira linha e primeira coluna da matriz A⁶, isto é, a₁₁ de A⁶.",
   "imagem": null,
   "codigo": null,
   "formula": "A = [ 4  −2 ]\n    [ 1   1 ]",
   "alternativas": [
    {
     "id": "A",
     "texto": "793"
    },
    {
     "id": "B",
     "texto": "1330"
    },
    {
     "id": "C",
     "texto": "1394"
    },
    {
     "id": "D",
     "texto": "4096"
    },
    {
     "id": "E",
     "texto": "665"
    }
   ],
   "correta": "C",
   "resolucao": [
    "Polinômio característico: λ² − tr(A)·λ + det(A) = λ² − 5λ + 6, com autovalores 2 e 3.",
    "Cayley–Hamilton: como A² = 5A − 6I, vale Aⁿ = pₙ·A + qₙ·I, onde pₙ e qₙ são determinados por λⁿ = pₙ·λ + qₙ para λ = 2 e λ = 3.",
    "Resolvendo: pₙ = 3ⁿ − 2ⁿ e qₙ = 3·2ⁿ − 2·3ⁿ.",
    "Para n = 6: p = 729 − 64 = 665 e q = 192 − 1458 = −1266.",
    "a₁₁ = 665·4 + (−1266) = 2660 − 1266 = 1394.",
    "Conferência: A⁶ = [[1394, −1330], [665, −601]]; traço = 793 = 3⁶ + 2⁶."
   ],
   "formulas": [
    "p(λ) = det(A − λI)",
    "Aⁿ = pₙ·A + qₙ·I (pelo Teorema de Cayley–Hamilton)",
    "tr(Aⁿ) = λ₁ⁿ + λ₂ⁿ"
   ],
   "explicacao": "Elevar a matriz elemento a elemento (4⁶ = 4096) é um erro conceitual: a potência de matriz é produto matricial repetido. O valor 793 é o traço de A⁶ (soma das potências dos autovalores), não o elemento a₁₁. Já 665 é o elemento a₂₁ e 1330 é o módulo de a₁₂.",
   "referencias": [
    "LAY, D. C. Álgebra Linear e suas Aplicações. Rio de Janeiro: LTC.",
    "BOLDRINI, J. L. et al. Álgebra Linear. São Paulo: Harbra."
   ]
  },
  {
   "id": "MAT-03",
   "disciplina": "Matemática",
   "assunto": "Cálculo integral — volume de sólido de revolução (método das arruelas)",
   "nivel": "dificil",
   "origem": "autoral",
   "enunciado": "A figura mostra a região R, limitada por uma parábola de vértice na origem e eixo vertical e por uma reta; ambas passam pelos pontos assinalados. A região R gira uma volta completa em torno do eixo x. O volume do sólido gerado é:",
   "imagem": {
    "arquivo": "img/MAT-03.svg",
    "alt": "Região R entre a parábola e a reta, com pontos (-1,1), (2,4) e vértice na origem",
    "legenda": "Figura — região R (sombreada). As equações das curvas devem ser obtidas a partir dos pontos indicados."
   },
   "codigo": null,
   "formula": "V = π ∫ₐᵇ [ R(x)² − r(x)² ] dx",
   "alternativas": [
    {
     "id": "A",
     "texto": "21π"
    },
    {
     "id": "B",
     "texto": "72π/5"
    },
    {
     "id": "C",
     "texto": "81π/10"
    },
    {
     "id": "D",
     "texto": "33π/5"
    },
    {
     "id": "E",
     "texto": "9π/2"
    }
   ],
   "correta": "B",
   "resolucao": [
    "Parábola com vértice na origem e eixo vertical: y = k·x². Passando por (2, 4): k = 1, logo y = x².",
    "Reta por (−1, 1) e (2, 4): coeficiente angular 1, logo y = x + 2.",
    "Em [−1, 2] tem-se x + 2 ≥ x² ≥ 0, então a reta é o raio externo e a parábola o raio interno.",
    "V = π ∫₋₁² [(x + 2)² − x⁴] dx = π [ (x + 2)³/3 − x⁵/5 ]₋₁².",
    "Em x = 2: 64/3 − 32/5. Em x = −1: 1/3 + 1/5. Diferença: 21 − 33/5 = 72/5.",
    "V = 72π/5 ≈ 45,24 unidades de volume."
   ],
   "formulas": [
    "V = π ∫ [R² − r²] dx (arruelas)",
    "∫ (x + 2)² dx = (x + 2)³/3",
    "∫ x⁴ dx = x⁵/5"
   ],
   "explicacao": "O erro mais comum é calcular π ∫ (R − r)² dx (quadrado da diferença) em vez da diferença dos quadrados, o que fornece 81π/10. O valor 9π/2 é π·(área da região), confundindo área com volume; 21π ignora a cavidade deixada pela parábola (só o raio externo); 33π/5 é o volume gerado apenas pela parábola. Como a região está inteiramente acima do eixo de rotação, o método das arruelas se aplica diretamente.",
   "referencias": [
    "STEWART, J. Cálculo. São Paulo: Cengage Learning. (aplicações da integral: volumes)."
   ]
  },
  {
   "id": "MAT-04",
   "disciplina": "Matemática",
   "assunto": "Limites — séries de Maclaurin / indeterminação 0/0",
   "nivel": "dificil",
   "origem": "autoral (estilo ITA/IME)",
   "enunciado": "Calcule o limite abaixo.",
   "imagem": null,
   "codigo": null,
   "formula": "            e^(x²) − cos(√2·x) − 2x²\nL = lim  ─────────────────────────────\n    x→0              x⁴",
   "alternativas": [
    {
     "id": "A",
     "texto": "1/6"
    },
    {
     "id": "B",
     "texto": "1/2"
    },
    {
     "id": "C",
     "texto": "2/3"
    },
    {
     "id": "D",
     "texto": "0"
    },
    {
     "id": "E",
     "texto": "1/3"
    }
   ],
   "correta": "E",
   "resolucao": [
    "Numerador e denominador tendem a 0; usa-se a série de Maclaurin até a ordem x⁴.",
    "e^(x²) = 1 + x² + x⁴/2 + O(x⁶).",
    "cos(√2·x) = 1 − (√2·x)²/2 + (√2·x)⁴/24 − … = 1 − x² + x⁴/6 + O(x⁶).",
    "Numerador: (1 + x² + x⁴/2) − (1 − x² + x⁴/6) − 2x² = x⁴·(1/2 − 1/6) + O(x⁶) = x⁴/3 + O(x⁶).",
    "Logo L = lim (x⁴/3 + O(x⁶)) / x⁴ = 1/3."
   ],
   "formulas": [
    "eᵘ = 1 + u + u²/2! + …",
    "cos u = 1 − u²/2! + u⁴/4! − …"
   ],
   "explicacao": "Os termos de ordem 0 e 2 se cancelam por construção; o limite depende apenas dos coeficientes de x⁴. Considerar só o termo de e^(x²) daria 1/2; considerar só o do cosseno (com sinal trocado) daria valores como 1/6. A aplicação direta de L’Hôpital exige quatro derivações sucessivas e conduz ao mesmo resultado.",
   "referencias": [
    "STEWART, J. Cálculo. São Paulo: Cengage Learning. (séries de Taylor e Maclaurin; formas indeterminadas)."
   ]
  },
  {
   "id": "MAT-05",
   "disciplina": "Matemática",
   "assunto": "Geometria analítica e derivadas — tangente à elipse e otimização",
   "nivel": "muito_dificil",
   "origem": "autoral (estilo ITA/IME)",
   "enunciado": "A elipse da figura é centrada na origem e tem os vértices indicados. Uma reta tangente à elipse em um ponto P do primeiro quadrante intercepta os eixos coordenados em A (sobre o eixo x) e B (sobre o eixo y), formando o triângulo OAB. O ponto P pode ser qualquer ponto do arco do primeiro quadrante; a reta desenhada é apenas um exemplo. A menor área possível do triângulo OAB é:",
   "imagem": {
    "arquivo": "img/MAT-05.svg",
    "alt": "Elipse de semieixos 3 e 2 com reta tangente no primeiro quadrante e triângulo OAB sombreado",
    "legenda": "Figura — elipse, tangente em P e triângulo OAB (a posição de P é ilustrativa)."
   },
   "codigo": null,
   "formula": "x²/a² + y²/b² = 1     tangente em (x₀, y₀):  x·x₀/a² + y·y₀/b² = 1",
   "alternativas": [
    {
     "id": "A",
     "texto": "6√2"
    },
    {
     "id": "B",
     "texto": "3√3"
    },
    {
     "id": "C",
     "texto": "4√3"
    },
    {
     "id": "D",
     "texto": "6"
    },
    {
     "id": "E",
     "texto": "9"
    }
   ],
   "correta": "D",
   "resolucao": [
    "Pelos vértices: a = 3 e b = 2, logo x²/9 + y²/4 = 1.",
    "Parametrização do primeiro quadrante: P = (3·cos θ, 2·sen θ), 0 < θ < π/2.",
    "Reta tangente em P: x·cos θ/3 + y·sen θ/2 = 1.",
    "Interceptos: A = (3/cos θ, 0) e B = (0, 2/sen θ).",
    "Área: S(θ) = ½·(3/cos θ)·(2/sen θ) = 3/(sen θ·cos θ) = 6/sen 2θ.",
    "Como sen 2θ ≤ 1, S(θ) ≥ 6, com igualdade em θ = 45°. A menor área é 6.",
    "Verificação por derivada: S′(θ) = −12·cos 2θ/sen² 2θ se anula em θ = π/4 e S″ > 0 ali (mínimo)."
   ],
   "formulas": [
    "Tangente: x·x₀/a² + y·y₀/b² = 1",
    "S = ½·|OA|·|OB|",
    "sen 2θ = 2·sen θ·cos θ"
   ],
   "explicacao": "A área mínima da tangente a uma elipse com os eixos coordenados é a·b, resultado independente das duas medidas separadamente. O valor 4√3 é a área da reta mostrada (θ = 30°), que não é a mínima; 3√3 é menor que a·b, portanto impossível; 6√2 e 9 resultam de erros de parametrização ou de interceptos.",
   "referencias": [
    "STEINBRUCH, A.; WINTERLE, P. Geometria Analítica. São Paulo: Pearson.",
    "STEWART, J. Cálculo. São Paulo: Cengage Learning. (otimização; derivadas)."
   ]
  },
  {
   "id": "MAT-06",
   "disciplina": "Matemática",
   "assunto": "Probabilidade — cadeia de Markov absorvente (ruína do jogador)",
   "nivel": "muito_dificil",
   "origem": "autoral",
   "enunciado": "Um robô de armazém se move entre seis posições numeradas de 0 a 5 de uma esteira, segundo o diagrama de transições da figura. Nas posições 1, 2, 3 e 4, a cada passo ele avança uma posição com probabilidade 0,6 ou recua uma com probabilidade 0,4, independentemente do passado. As posições 0 e 5 são absorventes (o robô para ao atingi-las). Sabendo que ele parte da posição 2, a probabilidade de que seja absorvido na posição 5 é:",
   "imagem": {
    "arquivo": "img/MAT-06.svg",
    "alt": "Diagrama de estados 0 a 5 com setas 0,6 para a direita e 0,4 para a esquerda",
    "legenda": "Figura — diagrama de transições; estados 0 e 5 absorventes."
   },
   "codigo": null,
   "formula": "hᵢ = 0,6·hᵢ₊₁ + 0,4·hᵢ₋₁   (i = 1,…,4),   h₀ = 0,  h₅ = 1",
   "alternativas": [
    {
     "id": "A",
     "texto": "3/5 = 0,600"
    },
    {
     "id": "B",
     "texto": "2/5 = 0,400"
    },
    {
     "id": "C",
     "texto": "135/211 ≈ 0,640"
    },
    {
     "id": "D",
     "texto": "27/125 = 0,216"
    },
    {
     "id": "E",
     "texto": "9/13 ≈ 0,692"
    }
   ],
   "correta": "C",
   "resolucao": [
    "Seja hᵢ a probabilidade de absorção em 5 partindo de i. Condição de contorno: h₀ = 0 e h₅ = 1.",
    "Para 1 ≤ i ≤ 4: hᵢ = 0,6·hᵢ₊₁ + 0,4·hᵢ₋₁, uma recorrência linear homogênea.",
    "Equação característica: 0,6·r² − r + 0,4 = 0, com raízes r = 1 e r = 2/3. Logo hᵢ = A + B·(2/3)ⁱ.",
    "h₀ = 0 ⇒ A = −B. h₅ = 1 ⇒ A·[1 − (2/3)⁵] = 1 ⇒ A = 1/(1 − 32/243) = 243/211.",
    "h₂ = A·[1 − (2/3)²] = (243/211)·(5/9) = 135/211 ≈ 0,640.",
    "Conferência numérica: o sistema linear completo e a iteração de valores fornecem o mesmo número."
   ],
   "formulas": [
    "hᵢ = (1 − rⁱ)/(1 − rᴺ), com r = q/p = 2/3 e N = 5",
    "Recorrência: p·hᵢ₊₁ − hᵢ + q·hᵢ₋₁ = 0"
   ],
   "explicacao": "O problema é o clássico da ruína do jogador com passeio viesado. Se o passeio fosse simétrico (p = q) a resposta seria i/N = 2/5, que é o distrator mais intuitivo. Usar 0,6 diretamente ignora o risco de absorção em 0; 0,6³ = 0,216 considera apenas a trajetória que avança três vezes seguidas, desprezando todas as demais que também terminam em 5.",
   "referencias": [
    "GRINSTEAD, C. M.; SNELL, J. L. Introduction to Probability (cap. sobre cadeias de Markov absorventes). American Mathematical Society.",
    "ROSS, S. A First Course in Probability. Pearson."
   ]
  },
  {
   "id": "ELE-01",
   "disciplina": "Eletrônica",
   "assunto": "Placas PCB — resistência de trilhas (série/paralelo) e queda de tensão",
   "nivel": "intermediaria",
   "origem": "autoral",
   "enunciado": "A figura mostra o trecho de alimentação de uma placa de circuito impresso entre o conector J1 e o circuito integrado U1. A trilha de 50 mm se divide em dois ramos paralelos de 30 mm cada, com larguras diferentes, que se unem novamente antes de U1. Dados: cobre com espessura de 35 µm e resistividade ρ = 1,72 × 10⁻⁸ Ω·m; corrente total de 3,0 A de J1 para U1. Desprezando as resistências dos pontos de junção e dos pads, a queda de tensão entre J1 e U1 é, aproximadamente:",
   "imagem": {
    "arquivo": "img/ELE-01.svg",
    "alt": "PCB com trilha de 50 mm de 0,50 mm de largura e dois ramos paralelos de 30 mm com larguras 0,50 mm e 0,25 mm",
    "legenda": "Figura — trilhas de cobre entre J1 e U1 (comprimentos e larguras indicados)."
   },
   "codigo": null,
   "formula": "R = ρ·ℓ / (w·t)     R_paralelo = R_a·R_b / (R_a + R_b)",
   "alternativas": [
    {
     "id": "A",
     "texto": "236 mV"
    },
    {
     "id": "B",
     "texto": "413 mV"
    },
    {
     "id": "C",
     "texto": "192 mV"
    },
    {
     "id": "D",
     "texto": "59 mV"
    },
    {
     "id": "E",
     "texto": "206 mV"
    }
   ],
   "correta": "E",
   "resolucao": [
    "Seção transversal = largura × espessura. Trilha de 50 mm: A = 0,50 mm × 35 µm = 1,75 × 10⁻⁸ m².",
    "R₅₀ = ρ·ℓ/A = 1,72 × 10⁻⁸ · 0,050 / 1,75 × 10⁻⁸ ≈ 0,0491 Ω.",
    "Ramo largo (0,50 mm, 30 mm): R_a ≈ 0,0295 Ω. Ramo estreito (0,25 mm, 30 mm): R_b = 2·R_a ≈ 0,0590 Ω.",
    "Paralelo: R_p = R_a·R_b/(R_a + R_b) = (2/3)·R_a ≈ 0,0197 Ω.",
    "Resistência total ≈ 0,0688 Ω.",
    "ΔV = I·R_total = 3,0 × 0,0688 ≈ 0,206 V = 206 mV."
   ],
   "formulas": [
    "R = ρ·ℓ/(w·t)",
    "R_paralelo = R_a·R_b/(R_a + R_b)",
    "ΔV = I·R"
   ],
   "explicacao": "A resistência de uma trilha é inversamente proporcional à sua seção reta. O ramo estreito tem o dobro da resistência do largo e, portanto, conduz um terço da corrente (1 A contra 2 A). Erros típicos: somar todos os trechos em série (413 mV), ignorar o ramo estreito (236 mV), tratá-lo como igual ao largo (192 mV) ou esquecer a trilha de 50 mm (59 mV).",
   "referencias": [
    "IPC-2221 — Generic Standard on Printed Board Design (dimensionamento de trilhas).",
    "ALEXANDER, C. K.; SADIKU, M. N. O. Fundamentos de Circuitos Elétricos. Porto Alegre: AMGH. (associação de resistores)."
   ]
  },
  {
   "id": "ELE-02",
   "disciplina": "Eletrônica",
   "assunto": "Equivalente de Thévenin e transitório de circuito RC",
   "nivel": "dificil",
   "origem": "autoral",
   "enunciado": "No circuito da figura, a chave é fechada em t = 0, com o capacitor inicialmente descarregado. Após quanto tempo a tensão no capacitor atinge 6 V?",
   "imagem": {
    "arquivo": "img/ELE-02.svg",
    "alt": "Fonte de 12 V, chave, R1 de 10 kΩ, R2 de 20 kΩ em paralelo com C de 100 µF",
    "legenda": "Figura — divisor resistivo alimentando um capacitor."
   },
   "codigo": null,
   "formula": "v_C(t) = V_th·[1 − e^(−t/τ)]     τ = R_th·C",
   "alternativas": [
    {
     "id": "A",
     "texto": "4,16 s"
    },
    {
     "id": "B",
     "texto": "1,39 s"
    },
    {
     "id": "C",
     "texto": "0,92 s"
    },
    {
     "id": "D",
     "texto": "2,77 s"
    },
    {
     "id": "E",
     "texto": "0,46 s"
    }
   ],
   "correta": "C",
   "resolucao": [
    "Vista pelo capacitor, a rede resistiva é substituída pelo equivalente de Thévenin.",
    "V_th = 12·R₂/(R₁ + R₂) = 12·20k/30k = 8 V.",
    "R_th = R₁ // R₂ = 10k·20k/30k ≈ 6,667 kΩ.",
    "τ = R_th·C = 6,667 kΩ · 100 µF ≈ 0,6667 s.",
    "v_C = V_th·(1 − e^(−t/τ)) = 6 V ⇒ e^(−t/τ) = 1 − 6/8 = 1/4 ⇒ t = τ·ln 4.",
    "t = 0,6667 · 1,3863 ≈ 0,924 s."
   ],
   "formulas": [
    "V_th = V_s·R₂/(R₁ + R₂)",
    "R_th = R₁·R₂/(R₁ + R₂)",
    "τ = R_th·C",
    "t = τ·ln[V_th/(V_th − v_C)]"
   ],
   "explicacao": "O capacitor não \"enxerga\" 12 V, e sim a tensão de Thévenin de 8 V; por isso o valor final de v_C é 8 V (e não 12 V) e a constante de tempo usa R₁//R₂. Resultados alternativos vêm de usar só R₁ (1,39 s), de usar 12 V como valor final (0,46 s), de usar só R₂ (2,77 s) ou de somar R₁ + R₂ (4,16 s).",
   "referencias": [
    "ALEXANDER, C. K.; SADIKU, M. N. O. Fundamentos de Circuitos Elétricos. Porto Alegre: AMGH. (circuitos RC de primeira ordem; teorema de Thévenin).",
    "NILSSON, J. W.; RIEDEL, S. A. Circuitos Elétricos. Rio de Janeiro: LTC."
   ]
  },
  {
   "id": "ELE-03",
   "disciplina": "Eletrônica",
   "assunto": "Diodos — regulador Zener e potência dissipada",
   "nivel": "dificil",
   "origem": "autoral",
   "enunciado": "No regulador da figura, o diodo Zener (modelo ideal, V_Z = 9,1 V) está polarizado reversamente. Determine a potência dissipada no Zener, após verificar se ele realmente está em condução reversa.",
   "imagem": {
    "arquivo": "img/ELE-03.svg",
    "alt": "Fonte de 15 V, Rs de 330 Ω, Zener de 9,1 V e RL de 1 kΩ em paralelo",
    "legenda": "Figura — regulador Zener com carga."
   },
   "codigo": null,
   "formula": "I_Rs = (V_in − V_Z)/R_s     I_L = V_Z/R_L     I_Z = I_Rs − I_L     P_Z = V_Z·I_Z",
   "alternativas": [
    {
     "id": "A",
     "texto": "82,8 mW"
    },
    {
     "id": "B",
     "texto": "0 mW"
    },
    {
     "id": "C",
     "texto": "162,7 mW"
    },
    {
     "id": "D",
     "texto": "79,9 mW"
    },
    {
     "id": "E",
     "texto": "12,5 mW"
    }
   ],
   "correta": "D",
   "resolucao": [
    "Teste de condução: sem o Zener, a tensão na carga seria V_in·R_L/(R_s + R_L) = 15·1000/1330 ≈ 11,28 V > 9,1 V; logo o Zener conduz e fixa 9,1 V.",
    "Corrente em R_s: (15 − 9,1)/330 ≈ 17,88 mA.",
    "Corrente na carga: 9,1/1000 = 9,10 mA.",
    "Corrente no Zener (lei dos nós): I_Z = 17,88 − 9,10 ≈ 8,78 mA.",
    "P_Z = V_Z·I_Z = 9,1 × 8,78 mA ≈ 79,9 mW."
   ],
   "formulas": [
    "I_Rs = (V_in − V_Z)/R_s",
    "I_L = V_Z/R_L",
    "I_Z = I_Rs − I_L",
    "P_Z = V_Z·I_Z"
   ],
   "explicacao": "O Zener absorve apenas a diferença entre a corrente de entrada e a da carga. 162,7 mW seria a potência se toda a corrente de R_s passasse pelo Zener (carga desconectada); 82,8 mW é V_Z·I_L, a potência da carga. A hipótese de \"Zener cortado\" (0 mW) é falsa porque a tensão de circuito aberto no ponto de ligação excede V_Z.",
   "referencias": [
    "BOYLESTAD, R. L.; NASHELSKY, L. Dispositivos Eletrônicos e Teoria de Circuitos. São Paulo: Pearson. (diodos Zener).",
    "SEDRA, A. S.; SMITH, K. C. Microeletrônica. São Paulo: Pearson."
   ]
  },
  {
   "id": "ELE-04",
   "disciplina": "Eletrônica",
   "assunto": "Transistores BJT — polarização por divisor de tensão (ponto de operação)",
   "nivel": "dificil",
   "origem": "autoral",
   "enunciado": "O transistor NPN do circuito da figura opera na região ativa direta, com β = 100 e V_BE = 0,7 V. Sem desprezar a corrente de base, determine a tensão coletor-emissor V_CE no ponto de operação.",
   "imagem": {
    "arquivo": "img/ELE-04.svg",
    "alt": "Circuito de polarização por divisor de tensão com BJT NPN, VCC 12 V",
    "legenda": "Figura — polarização por divisor de tensão."
   },
   "codigo": null,
   "formula": "V_TH = V_CC·R₂/(R₁+R₂)   R_TH = R₁//R₂   I_B = (V_TH − V_BE)/[R_TH + (β+1)·R_E]",
   "alternativas": [
    {
     "id": "A",
     "texto": "5,26 V"
    },
    {
     "id": "B",
     "texto": "7,87 V"
    },
    {
     "id": "C",
     "texto": "9,17 V"
    },
    {
     "id": "D",
     "texto": "0,2 V"
    },
    {
     "id": "E",
     "texto": "7,50 V"
    }
   ],
   "correta": "B",
   "resolucao": [
    "Thévenin da base: V_TH = 12·10k/57k ≈ 2,105 V e R_TH = 47k // 10k ≈ 8,246 kΩ.",
    "Malha base-emissor: V_TH = I_B·R_TH + V_BE + (β+1)·I_B·R_E ⇒ I_B = (2,105 − 0,7)/(8,246k + 101·1k) ≈ 12,86 µA.",
    "I_C = β·I_B ≈ 1,286 mA e I_E = (β+1)·I_B ≈ 1,299 mA.",
    "Malha coletor-emissor: V_CE = V_CC − I_C·R_C − I_E·R_E = 12 − 2,830 − 1,299 ≈ 7,87 V.",
    "V_CE > 0,2 V confirma a hipótese de região ativa."
   ],
   "formulas": [
    "V_TH = V_CC·R₂/(R₁ + R₂)",
    "R_TH = R₁·R₂/(R₁ + R₂)",
    "I_B = (V_TH − V_BE)/[R_TH + (β+1)·R_E]",
    "V_CE = V_CC − I_C·R_C − I_E·R_E"
   ],
   "explicacao": "Desprezar I_B (divisor \"rígido\") dá V_CE ≈ 7,50 V, aproximação razoável mas diferente do valor exato pedido. Outros erros: esquecer a queda em R_E (9,17 V) ou esquecer V_BE (5,26 V). A resistência R_TH = 8,2 kΩ não é desprezível frente a (β+1)·R_E ≈ 101 kΩ, o que justifica o cálculo completo.",
   "referencias": [
    "SEDRA, A. S.; SMITH, K. C. Microeletrônica. São Paulo: Pearson. (polarização de TBJ).",
    "BOYLESTAD, R. L.; NASHELSKY, L. Dispositivos Eletrônicos e Teoria de Circuitos. São Paulo: Pearson."
   ]
  },
  {
   "id": "ELE-05",
   "disciplina": "Eletrônica",
   "assunto": "Circuitos CA — potências e correção de fator de potência",
   "nivel": "muito_dificil",
   "origem": "autoral",
   "enunciado": "Uma carga composta por um resistor de 30 Ω em série com um indutor de reatância 40 Ω (a 60 Hz) é alimentada por uma fonte senoidal de 220 V (valor eficaz). Para corrigir o fator de potência do conjunto para 0,95 indutivo, liga-se um capacitor em paralelo com a carga, como na figura. O valor mais próximo da capacitância necessária é:",
   "imagem": {
    "arquivo": "img/ELE-05.svg",
    "alt": "Fonte CA de 220 V e 60 Hz com carga RL em série (30 Ω e 40 Ω) e capacitor C em paralelo",
    "legenda": "Figura — correção de fator de potência com capacitor em paralelo."
   },
   "codigo": null,
   "formula": "P = V²·R/|Z|²   Q = V²·X/|Z|²   Q_C = P·(tg φ₁ − tg φ₂)   C = Q_C / (ω·V²)",
   "alternativas": [
    {
     "id": "A",
     "texto": "21,2 µF"
    },
    {
     "id": "B",
     "texto": "201 µF"
    },
    {
     "id": "C",
     "texto": "32,0 µF"
    },
    {
     "id": "D",
     "texto": "42,4 µF"
    },
    {
     "id": "E",
     "texto": "16,0 µF"
    }
   ],
   "correta": "C",
   "resolucao": [
    "|Z| = √(30² + 40²) = 50 Ω, fator de potência original cos φ₁ = 30/50 = 0,6 (indutivo).",
    "P = V²·R/|Z|² = 220²·30/2500 = 580,8 W.  Q_L = V²·X/|Z|² = 774,4 var.",
    "Para cos φ₂ = 0,95: tg φ₂ = tg(arccos 0,95) ≈ 0,3287, logo Q_final = P·tg φ₂ ≈ 190,9 var.",
    "Reativo a compensar: Q_C = Q_L − Q_final ≈ 583,5 var.",
    "ω = 2π·60 ≈ 376,99 rad/s. Como Q_C = ω·C·V²: C = 583,5/(376,99·48400) ≈ 32,0 µF."
   ],
   "formulas": [
    "|Z|² = R² + X²",
    "P = V²·R/|Z|²",
    "Q = V²·X/|Z|²",
    "Q_C = P·(tg φ₁ − tg φ₂)",
    "C = Q_C/(2π·f·V²)"
   ],
   "explicacao": "O capacitor em paralelo não altera a potência ativa (a tensão e a carga são as mesmas); apenas reduz a potência reativa líquida. Compensar todo o reativo (fator 1,0) exigiria 42,4 µF. Usar o valor de pico de 220 V (311 V) divide C por 2 (16,0 µF), e usar ω = 60 rad/s em vez de 2π·60 multiplica C por ≈ 6,3 (201 µF).",
   "referencias": [
    "NILSSON, J. W.; RIEDEL, S. A. Circuitos Elétricos. Rio de Janeiro: LTC. (potência em regime senoidal).",
    "ALEXANDER, C. K.; SADIKU, M. N. O. Fundamentos de Circuitos Elétricos. Porto Alegre: AMGH."
   ]
  },
  {
   "id": "ELE-06",
   "disciplina": "Eletrônica",
   "assunto": "Circuitos mistos — ponte desequilibrada (Thévenin / análise nodal)",
   "nivel": "muito_dificil",
   "origem": "autoral",
   "enunciado": "A ponte da figura é alimentada por uma fonte ideal de 10 V. O resistor R_g = 50 Ω representa o detector ligado entre os nós C e D. Todos os resistores são ideais. O módulo da corrente I_g que circula em R_g é, aproximadamente:",
   "imagem": {
    "arquivo": "img/ELE-06.svg",
    "alt": "Ponte com quatro resistores e detector Rg entre C e D",
    "legenda": "Figura — ponte de Wheatstone desequilibrada."
   },
   "codigo": null,
   "formula": "I_g = V_th / (R_th + R_g)    V_th = V_C − V_D (circuito aberto)    R_th = (R₁//R₂) + (R₃//R₄)",
   "alternativas": [
    {
     "id": "A",
     "texto": "14,1 mA"
    },
    {
     "id": "B",
     "texto": "66,7 mA"
    },
    {
     "id": "C",
     "texto": "20,0 mA"
    },
    {
     "id": "D",
     "texto": "15,4 mA"
    },
    {
     "id": "E",
     "texto": "0 mA"
    }
   ],
   "correta": "D",
   "resolucao": [
    "O circuito não é redutível a associações simples em série/paralelo (R_g liga dois nós internos); usa-se Thévenin nos terminais C–D.",
    "Tensões em aberto (B como referência): V_C = 10·200/300 ≈ 6,667 V e V_D = 10·150/450 ≈ 3,333 V.",
    "V_th = V_C − V_D ≈ 3,333 V.",
    "Resistência de Thévenin (fonte em curto, A = B): R_th = (100//200) + (300//150) ≈ 66,67 + 100,00 = 166,67 Ω.",
    "I_g = V_th/(R_th + R_g) = 3,333/(166,67 + 50) ≈ 15,38 mA, de C para D.",
    "Conferência por análise nodal (2 equações, nós C e D): mesma corrente."
   ],
   "formulas": [
    "V_th = V_C − V_D",
    "R_th = (R₁·R₂)/(R₁ + R₂) + (R₃·R₄)/(R₃ + R₄)",
    "I_g = V_th/(R_th + R_g)"
   ],
   "explicacao": "A ponte não está equilibrada (R₁/R₂ = 0,5 ≠ R₃/R₄ = 2), logo I_g ≠ 0. Ignorar R_g em R_th resultaria em 20,0 mA; ignorar R_th em 66,7 mA. O valor 14,1 mA vem de associar (R₁+R₃) com (R₂+R₄), arranjo que só valeria se C e D fossem ligados às extremidades erradas.",
   "referencias": [
    "ALEXANDER, C. K.; SADIKU, M. N. O. Fundamentos de Circuitos Elétricos. Porto Alegre: AMGH. (teoremas de rede; análise nodal).",
    "NILSSON, J. W.; RIEDEL, S. A. Circuitos Elétricos. Rio de Janeiro: LTC.",
    "HOROWITZ, P.; HILL, W. The Art of Electronics. Cambridge University Press."
   ]
  },
  {
   "id": "ADA-01",
   "disciplina": "Linguagem Ada",
   "assunto": "Operadores mod, rem e “/” com operandos negativos",
   "nivel": "intermediaria",
   "origem": "autoral",
   "enunciado": "Considere o programa Ada abaixo. Ignorando o espaço que Integer'Image coloca antes de valores não negativos, os quatro valores impressos, nesta ordem, são:",
   "imagem": null,
   "codigo": {
    "linguagem": "ada",
    "texto": "with Ada.Text_IO; use Ada.Text_IO;\n\nprocedure Aritmetica is\n   A : constant Integer := -17;\n   B : constant Integer := 5;\nbegin\n   Put_Line (Integer'Image (A mod B));\n   Put_Line (Integer'Image (A mod (-B)));\n   Put_Line (Integer'Image (A rem (-B)));\n   Put_Line (Integer'Image (A / (-B)));\nend Aritmetica;"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "3, −2, 3 e 3"
    },
    {
     "id": "B",
     "texto": "−2, 3, −2 e −3"
    },
    {
     "id": "C",
     "texto": "−2, −2, −2 e 3"
    },
    {
     "id": "D",
     "texto": "3, −2, −2 e 3"
    },
    {
     "id": "E",
     "texto": "3, 3, −2 e 3"
    }
   ],
   "correta": "D",
   "resolucao": [
    "Em Ada, X mod Y tem o sinal de Y e satisfaz X = Y·N + (X mod Y) para algum inteiro N.",
    "−17 mod 5: −17 = 5·(−4) + 3 ⇒ resultado 3.",
    "−17 mod (−5): o resto deve ter o sinal do divisor (negativo) e módulo menor que 5. A decomposição −17 = (−5)·4 + 3 não serve (resto positivo); −17 = (−5)·3 + (−2) serve ⇒ resultado −2.",
    "X rem Y tem o sinal de X e satisfaz X = (X/Y)·Y + (X rem Y) com “/” truncando em direção a zero: −17 rem (−5) = −17 − 3·(−5) = −2.",
    "A / (−B) = −17 / −5 = 3,4 truncado para zero = 3.",
    "Saída: 3, −2, −2, 3."
   ],
   "formulas": [
    "X = (X / Y)·Y + (X rem Y), com X / Y truncado em direção a zero",
    "X mod Y: sinal de Y e |X mod Y| < |Y|"
   ],
   "explicacao": "Em Ada, “/” trunca para zero (como em C), rem acompanha o sinal do dividendo e mod acompanha o sinal do divisor (como o operador % de Python/“floor modulo”). Por isso mod e rem coincidem quando os operandos têm o mesmo sinal ou quando o resto é zero. A primeira alternativa errada aplica a semântica de % da linguagem C a todos os casos.",
   "referencias": [
    "BARNES, J. Programming in Ada 2012. Cambridge University Press. (expressões e operadores).",
    "Ada Reference Manual (ISO/IEC 8652:2012) — seções 4.5 (operadores), 3.5.4 (tipos modulares), 9.5 (tarefas e objetos protegidos), 9.7 (select)."
   ]
  },
  {
   "id": "ADA-02",
   "disciplina": "Linguagem Ada",
   "assunto": "Tarefas — rendezvous, guardas (when) e select com terminate",
   "nivel": "dificil",
   "origem": "autoral",
   "enunciado": "No programa Ada abaixo, a tarefa Buffer guarda um único valor por vez e a tarefa Produtor envia os quadrados de 1 a 3. O programa principal consome os valores e imprime a soma acumulada. Qual é o comportamento do programa?",
   "imagem": null,
   "codigo": {
    "linguagem": "ada",
    "texto": "with Ada.Text_IO; use Ada.Text_IO;\n\nprocedure Pipeline is\n\n   task Buffer is\n      entry Put (X : in Integer);\n      entry Get (X : out Integer);\n   end Buffer;\n\n   task body Buffer is\n      Dado  : Integer := 0;\n      Cheio : Boolean := False;\n   begin\n      loop\n         select\n            when not Cheio =>\n               accept Put (X : in Integer) do\n                  Dado := X;\n               end Put;\n               Cheio := True;\n         or\n            when Cheio =>\n               accept Get (X : out Integer) do\n                  X := Dado;\n               end Get;\n               Cheio := False;\n         or\n            terminate;\n         end select;\n      end loop;\n   end Buffer;\n\n   task Produtor;\n\n   task body Produtor is\n   begin\n      for I in 1 .. 3 loop\n         Buffer.Put (I * I);\n      end loop;\n   end Produtor;\n\n   V, Soma : Integer := 0;\n\nbegin\n   for K in 1 .. 3 loop\n      Buffer.Get (V);\n      Soma := Soma + V;\n      Put_Line (Integer'Image (Soma));\n   end loop;\nend Pipeline;"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "Imprime 1, 5 e 14 (uma linha cada) e o programa termina normalmente"
    },
    {
     "id": "B",
     "texto": "Imprime 1, 4 e 9 (uma linha cada) e o programa termina normalmente"
    },
    {
     "id": "C",
     "texto": "Entra em deadlock: a guarda “when Cheio” nunca é verdadeira porque Cheio começa em False"
    },
    {
     "id": "D",
     "texto": "Imprime 14 três vezes, pois o produtor conclui antes de o consumidor começar a ler"
    },
    {
     "id": "E",
     "texto": "Lança Constraint_Error na segunda chamada a Put, pois o buffer só comporta um valor"
    }
   ],
   "correta": "A",
   "resolucao": [
    "As guardas são avaliadas a cada volta do loop do select. Inicialmente Cheio = False: só Put está aberto; Get está fechado.",
    "Produtor chama Put(1): rendezvous aceito, Dado := 1, Cheio := True. Agora só Get está aberto.",
    "A segunda chamada Put(4) do Produtor fica bloqueada na fila de entrada até que Get libere o buffer; não há perda nem exceção.",
    "O programa principal chama Get: recebe 1, imprime a soma 1. Cheio := False reabre Put, que aceita o 4; o próximo Get devolve 4 e a soma passa a 5.",
    "O mesmo ocorre com o 9: soma 14. A ordem de entrega preserva a ordem de envio (um único produtor, um único consumidor).",
    "Ao final, Produtor terminou e o programa principal concluiu; Buffer está suspensa no select com a alternativa terminate aberta, de modo que termina e o programa encerra."
   ],
   "formulas": [
    "Rendezvous: o chamador e o aceitador ficam sincronizados durante o corpo do accept",
    "select com guardas: só alternativas com condição verdadeira podem ser aceitas"
   ],
   "explicacao": "O desenho é um buffer de capacidade 1 com exclusão mútua garantida pelo próprio rendezvous: a tarefa servidora executa um accept por vez. As guardas alternam Put e Get. A alternativa “terminate” permite que a tarefa servidora seja encerrada automaticamente quando o programa principal e todas as tarefas dependentes que podem chamá-la já concluíram. Não há condição de corrida porque só o programa principal imprime.",
   "referencias": [
    "BURNS, A.; WELLINGS, A. Concurrent and Real-Time Programming in Ada. Cambridge University Press. (tarefas, entradas e select).",
    "BARNES, J. Programming in Ada 2012. Cambridge University Press. (capítulo sobre tarefas).",
    "Ada Reference Manual (ISO/IEC 8652:2012) — seções 4.5 (operadores), 3.5.4 (tipos modulares), 9.5 (tarefas e objetos protegidos), 9.7 (select)."
   ]
  },
  {
   "id": "ADA-03",
   "disciplina": "Linguagem Ada",
   "assunto": "Tipos modulares — aritmética cíclica e operadores lógicos bit a bit",
   "nivel": "dificil",
   "origem": "autoral",
   "enunciado": "Analise o programa Ada. Os valores impressos nas quatro linhas (ignorando o espaço inicial de Image) são, nesta ordem:",
   "imagem": null,
   "codigo": {
    "linguagem": "ada",
    "texto": "with Ada.Text_IO; use Ada.Text_IO;\n\nprocedure Modular is\n   type Byte is mod 256;\n   A : Byte := 200;\n   B : Byte := 100;\n   C : Byte := A + B;\n   D : Integer := Integer (A) + Integer (B);\nbegin\n   Put_Line (Byte'Image (C));\n   Put_Line (Integer'Image (D));\n   Put_Line (Byte'Image (not A));\n   Put_Line (Byte'Image (A xor B));\nend Modular;"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "300, 300, 55 e 172"
    },
    {
     "id": "B",
     "texto": "44, 300, −201 e 172"
    },
    {
     "id": "C",
     "texto": "Constraint_Error na elaboração da declaração de C, pois 300 excede Byte'Last"
    },
    {
     "id": "D",
     "texto": "44, 300, 55 e 300"
    },
    {
     "id": "E",
     "texto": "44, 300, 55 e 172"
    }
   ],
   "correta": "E",
   "resolucao": [
    "Em um tipo modular, + − * são calculados módulo 256 e nunca geram Constraint_Error por estouro: C = (200 + 100) mod 256 = 300 − 256 = 44.",
    "D usa conversões explícitas para Integer antes da soma, portanto D = 300.",
    "Para tipos modulares, not A é o complemento bit a bit dentro de 8 bits: 255 − 200 = 55 (11001000 → 00110111).",
    "A xor B: 200 = 11001000₂ e 100 = 01100100₂ ⇒ 10101100₂ = 172.",
    "Saída: 44, 300, 55, 172."
   ],
   "formulas": [
    "X + Y (mod M) = (X + Y) mod M",
    "not X = M − 1 − X (tipo mod M, M potência de 2)",
    "xor bit a bit"
   ],
   "explicacao": "Tipos modulares de Ada são sem sinal e cíclicos; os operadores and, or, xor e not são definidos bit a bit sobre eles (para M potência de 2). A confusão típica é esperar uma exceção de overflow (como em tipos de faixa, “range”) ou tratar not como negação aritmética com sinal (−201).",
   "referencias": [
    "Ada Reference Manual (ISO/IEC 8652:2012) — seções 4.5 (operadores), 3.5.4 (tipos modulares), 9.5 (tarefas e objetos protegidos), 9.7 (select).",
    "BARNES, J. Programming in Ada 2012. Cambridge University Press. (tipos inteiros e modulares)."
   ]
  },
  {
   "id": "ADA-04",
   "disciplina": "Linguagem Ada",
   "assunto": "Concorrência — objetos protegidos, barreiras de entrada e não determinismo",
   "nivel": "muito_dificil",
   "origem": "autoral",
   "enunciado": "No programa abaixo, quatro tarefas chamam o procedimento protegido Chegar, enquanto o programa principal espera na entrada Esperar, cuja barreira exige N ≥ 3. Depois de liberado, o programa principal imprime o valor de N. Assinale a afirmação correta sobre a execução.",
   "imagem": null,
   "codigo": {
    "linguagem": "ada",
    "texto": "with Ada.Text_IO; use Ada.Text_IO;\n\nprocedure Barreira_Demo is\n\n   protected Barreira is\n      procedure Chegar;\n      entry Esperar;\n      function Valor return Natural;\n   private\n      N : Natural := 0;\n   end Barreira;\n\n   protected body Barreira is\n      procedure Chegar is\n      begin\n         N := N + 1;\n      end Chegar;\n\n      entry Esperar when N >= 3 is\n      begin\n         null;\n      end Esperar;\n\n      function Valor return Natural is\n      begin\n         return N;\n      end Valor;\n   end Barreira;\n\n   task type Trabalhador;\n\n   task body Trabalhador is\n   begin\n      Barreira.Chegar;\n   end Trabalhador;\n\n   Equipe : array (1 .. 4) of Trabalhador;\n\nbegin\n   Barreira.Esperar;\n   Put_Line (Natural'Image (Barreira.Valor));\nend Barreira_Demo;"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "O programa sempre termina e imprime 3 ou 4; o resultado depende de quantas tarefas já executaram Chegar quando Valor é lida"
    },
    {
     "id": "B",
     "texto": "Program_Error é levantada, pois um procedimento protegido não pode ser chamado simultaneamente por várias tarefas"
    },
    {
     "id": "C",
     "texto": "O programa sempre imprime 4, porque as tarefas são ativadas e concluídas antes de o corpo do procedimento principal iniciar"
    },
    {
     "id": "D",
     "texto": "O programa sempre imprime 3, porque Esperar libera exatamente quando N chega a 3 e nenhuma outra chamada pode ocorrer depois"
    },
    {
     "id": "E",
     "texto": "O programa entra em deadlock, porque a barreira de Esperar só abre quando N é exatamente 3"
    }
   ],
   "correta": "A",
   "resolucao": [
    "As quatro tarefas da matriz Equipe são ativadas ao fim da parte declarativa, mas executam concorrentemente com o corpo do principal; nada garante que concluam antes dele.",
    "Chegar é um procedimento protegido: as chamadas são serializadas (exclusão mútua), logo N nunca perde incrementos e termina em 4. Chamadas simultâneas são permitidas — apenas esperam a sua vez.",
    "A barreira de Esperar é reavaliada quando um procedimento protegido termina. Ela fica verdadeira para N ≥ 3 (não “= 3”), de modo que o principal é liberado assim que a terceira tarefa registra a chegada.",
    "Função protegida Valor lê N depois da liberação. Nesse momento a quarta tarefa pode ainda não ter chamado Chegar (resultado 3) ou já ter chamado (resultado 4).",
    "Como a quarta chamada é inevitável e só incrementa, o programa termina e imprime 3 ou 4. Nenhum valor menor que 3 é possível."
   ],
   "formulas": [
    "Barreira de entrada: condição booleana reavaliada ao fim de cada ação protegida",
    "Exclusão mútua em procedimentos/entradas protegidos; leituras concorrentes em funções"
   ],
   "explicacao": "Objetos protegidos eliminam a condição de corrida sobre N, mas não ordenam o escalonamento entre o principal e as tarefas: o resultado é intrinsecamente não determinístico, o que torna a afirmação “sempre 3” ou “sempre 4” incorreta. Deadlock exigiria que a barreira jamais pudesse se tornar verdadeira (por exemplo, com apenas duas tarefas e limite 3). Program_Error não ocorre aqui: ela estaria associada, por exemplo, a chamadas bloqueantes proibidas dentro de ações protegidas.",
   "referencias": [
    "BURNS, A.; WELLINGS, A. Concurrent and Real-Time Programming in Ada. Cambridge University Press. (objetos protegidos).",
    "BARNES, J. Programming in Ada 2012. Cambridge University Press. (capítulo sobre tarefas e objetos protegidos).",
    "Ada Reference Manual (ISO/IEC 8652:2012) — seções 4.5 (operadores), 3.5.4 (tipos modulares), 9.5 (tarefas e objetos protegidos), 9.7 (select)."
   ]
  },
  {
   "id": "JS-01",
   "disciplina": "JavaScript",
   "assunto": "Closures — escopo léxico e estado privado",
   "nivel": "intermediaria",
   "origem": "autoral",
   "enunciado": "Observe o código JavaScript abaixo. O que é impresso no console?",
   "imagem": null,
   "codigo": {
    "linguagem": "javascript",
    "texto": "function criarContador() {\n  let c = 0;\n  return {\n    inc: () => ++c,\n    get: () => c,\n  };\n}\n\nconst a = criarContador();\nconst b = criarContador();\na.inc();\na.inc();\nb.inc();\n\nconst f = a.inc;\nf();\n\nconsole.log(a.get(), b.get());"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "4 1"
    },
    {
     "id": "B",
     "texto": "undefined 1"
    },
    {
     "id": "C",
     "texto": "3 3"
    },
    {
     "id": "D",
     "texto": "2 1"
    },
    {
     "id": "E",
     "texto": "3 1"
    }
   ],
   "correta": "E",
   "resolucao": [
    "Cada chamada de criarContador() cria um novo ambiente léxico com sua própria variável c; a e b têm contadores independentes.",
    "a.inc() duas vezes: c de a vale 2. b.inc(): c de b vale 1.",
    "const f = a.inc copia apenas a referência da arrow function. Como inc não usa this — usa a variável c capturada pela closure — o contexto de chamada é irrelevante.",
    "f() incrementa o mesmo c de a: passa a valer 3.",
    "a.get() = 3 e b.get() = 1, portanto a saída é “3 1”."
   ],
   "formulas": [
    "Closure = função + ambiente léxico em que foi criada"
   ],
   "explicacao": "A alternativa “2 1” ignora a chamada f(); “3 3” supõe que a e b compartilham c; “undefined 1” supõe que, ao extrair o método, ele perde o contexto (isso aconteceria se inc dependesse de this, mas aqui o estado vem da closure).",
   "referencias": [
    "MDN Web Docs — JavaScript Guide: Closures; Using Promises; Event loop. developer.mozilla.org.",
    "FLANAGAN, D. JavaScript: The Definitive Guide. O'Reilly Media. (cap. Funções)."
   ]
  },
  {
   "id": "JS-02",
   "disciplina": "JavaScript",
   "assunto": "Event Loop — pilha, fila de microtarefas e macrotarefas",
   "nivel": "dificil",
   "origem": "autoral",
   "enunciado": "Assuma a execução do script abaixo em Node.js ou em um navegador moderno. A ordem exata em que as letras aparecem no console é:",
   "imagem": null,
   "codigo": {
    "linguagem": "javascript",
    "texto": "console.log('A');\n\nsetTimeout(() => console.log('B'), 0);\n\nPromise.resolve()\n  .then(() => console.log('C'))\n  .then(() => console.log('D'));\n\nqueueMicrotask(() => console.log('E'));\n\n(async () => {\n  console.log('F');\n  await null;\n  console.log('G');\n})();\n\nconsole.log('H');"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "A F C E G H D B"
    },
    {
     "id": "B",
     "texto": "A F H C D E G B"
    },
    {
     "id": "C",
     "texto": "A F H B C D E G"
    },
    {
     "id": "D",
     "texto": "A B C D E F G H"
    },
    {
     "id": "E",
     "texto": "A F H C E G D B"
    }
   ],
   "correta": "E",
   "resolucao": [
    "Fase síncrona (pilha de chamadas): imprime A; agenda o timeout (macrotarefa); registra .then de C (microtarefa); registra E (microtarefa); entra na async: imprime F e, ao encontrar await null, agenda a continuação G (microtarefa); imprime H.",
    "Até aqui: A F H. Fila de microtarefas, em ordem de enfileiramento: [C, E, G].",
    "Com a pilha vazia, o loop esvazia todas as microtarefas antes de qualquer macrotarefa: executa C (que enfileira D no final da fila), depois E, depois G, depois D.",
    "Só então a fila de macrotarefas é processada: B.",
    "Ordem final: A F H C E G D B."
   ],
   "formulas": [
    "Ordem: código síncrono → todas as microtarefas (inclusive as novas) → próxima macrotarefa"
   ],
   "explicacao": "O ponto-chave é que D, encadeado por um segundo .then, só é enfileirado depois que C termina; por isso entra depois de E e G (que já estavam na fila), mas ainda antes de B. Quem coloca B antes das microtarefas confunde setTimeout(…, 0) com execução imediata.",
   "referencias": [
    "MDN Web Docs — JavaScript Guide: Closures; Using Promises; Event loop. developer.mozilla.org.",
    "ECMA-262 — ECMAScript Language Specification (Job Queue, PromiseCapability, Promise.any/allSettled)."
   ]
  },
  {
   "id": "JS-03",
   "disciplina": "JavaScript",
   "assunto": "Promises e async/await — allSettled, race e any",
   "nivel": "dificil",
   "origem": "autoral",
   "enunciado": "O que o código abaixo imprime, linha a linha?",
   "imagem": null,
   "codigo": {
    "linguagem": "javascript",
    "texto": "const esperar = (ms, valor, falha = false) =>\n  new Promise((ok, erro) =>\n    setTimeout(() => (falha ? erro(new Error(valor)) : ok(valor)), ms));\n\nasync function main() {\n  const r = await Promise.allSettled([\n    esperar(30, 'a'),\n    esperar(10, 'b', true),\n    esperar(20, 'c'),\n  ]);\n  console.log(r.map(x => x.status === 'fulfilled' ? x.value : 'X').join(''));\n\n  try {\n    console.log(await Promise.race([esperar(30, 'x'), esperar(10, 'y', true)]));\n  } catch (e) {\n    console.log('E:' + e.message);\n  }\n\n  console.log(await Promise.any([esperar(10, 'p', true), esperar(20, 'q')]));\n}\nmain();"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "aXc / E:y / p"
    },
    {
     "id": "B",
     "texto": "abc / y / p"
    },
    {
     "id": "C",
     "texto": "Erro não tratado (UnhandledPromiseRejection) antes de qualquer impressão"
    },
    {
     "id": "D",
     "texto": "aXc / E:y / q"
    },
    {
     "id": "E",
     "texto": "aXc / y / q"
    }
   ],
   "correta": "D",
   "resolucao": [
    "Promise.allSettled nunca rejeita: espera todas as promessas e devolve, na ORDEM DO ARRAY (não na ordem de conclusão), os resultados: a (fulfilled), b (rejected), c (fulfilled). O map produz “a”, “X”, “c” → linha 1: aXc.",
    "Promise.race assume o estado da primeira promessa a se resolver OU rejeitar. A de 10 ms (y) rejeita antes da de 30 ms, portanto a race rejeita com Error(\"y\"); o try/catch imprime “E:y”.",
    "Promise.any assume a primeira promessa CUMPRIDA, ignorando rejeições (só rejeitaria com AggregateError se todas falhassem). A de 10 ms rejeita e é ignorada; a de 20 ms cumpre com “q”.",
    "Saída: aXc, E:y, q."
   ],
   "formulas": [
    "all: rejeita na 1ª rejeição",
    "allSettled: nunca rejeita",
    "race: 1ª a concluir (qualquer estado)",
    "any: 1ª a cumprir"
   ],
   "explicacao": "As alternativas erradas trocam a semântica dos combinadores: tratar race como any (“y” sem erro, ou “p”), esquecer que allSettled mantém a ordem do array, ou supor que a rejeição é “não tratada” — ela é capturada pelo await dentro do try/catch ou absorvida por allSettled/any.",
   "referencias": [
    "MDN Web Docs — JavaScript Guide: Closures; Using Promises; Event loop. developer.mozilla.org.",
    "ECMA-262 — ECMAScript Language Specification (Job Queue, PromiseCapability, Promise.any/allSettled)."
   ]
  },
  {
   "id": "JS-04",
   "disciplina": "JavaScript",
   "assunto": "Recursividade e estruturas de dados — percurso em árvore binária",
   "nivel": "dificil",
   "origem": "autoral",
   "enunciado": "A estrutura criada pelo código é a árvore da figura. Qual valor a função recursiva g imprime?",
   "imagem": {
    "arquivo": "img/JS-04.svg",
    "alt": "Árvore binária: 8 → (3 → (1, 6 → (4, 7)), 10 → (nulo, 14 → (13, nulo)))",
    "legenda": "Figura — árvore binária construída por no(…). Nós verdes não têm filhos."
   },
   "codigo": {
    "linguagem": "javascript",
    "texto": "const no = (v, esq = null, dir = null) => ({ v, esq, dir });\n\nconst raiz = no(8,\n  no(3, no(1), no(6, no(4), no(7))),\n  no(10, null, no(14, no(13), null))\n);\n\nfunction g(n, d = 0) {\n  if (!n) return 0;\n  if (!n.esq && !n.dir) return n.v * d;\n  return g(n.esq, d + 1) + g(n.dir, d + 1);\n}\n\nconsole.log(g(raiz));"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "74"
    },
    {
     "id": "B",
     "texto": "45"
    },
    {
     "id": "C",
     "texto": "99"
    },
    {
     "id": "D",
     "texto": "25"
    },
    {
     "id": "E",
     "texto": "TypeError, por acessar propriedade de null"
    }
   ],
   "correta": "A",
   "resolucao": [
    "g devolve 0 para null e, para um nó sem filhos (folha), devolve v × profundidade d; nos demais nós soma os resultados dos filhos, com d + 1.",
    "Somente as folhas contribuem: 1 (nível 2), 4 (nível 3), 7 (nível 3) e 13 (nível 3).",
    "1·2 = 2; 4·3 = 12; 7·3 = 21; 13·3 = 39.",
    "Total: 2 + 12 + 21 + 39 = 74.",
    "O nó 10 tem esq = null, mas isso não gera erro: g(null) retorna 0 antes de qualquer acesso a propriedades. O nó 10 não é folha (tem dir), portanto não contribui diretamente."
   ],
   "formulas": [
    "g(folha) = v · profundidade",
    "g(nó) = g(esq) + g(dir)"
   ],
   "explicacao": "Alternativas típicas de erro: 99 = iniciar a profundidade em 1; 45 = tratar como folha qualquer nó com ao menos um filho ausente (somando 10·1 do nó 10); 25 = somar apenas os valores das folhas (1+4+7+13), ignorando a profundidade. TypeError não ocorre porque a verificação !n vem primeiro.",
   "referencias": [
    "CORMEN, T. H. et al. Algoritmos: Teoria e Prática. Rio de Janeiro: Elsevier (árvores binárias e recursão).",
    "FLANAGAN, D. JavaScript: The Definitive Guide. O'Reilly Media."
   ]
  },
  {
   "id": "JS-05",
   "disciplina": "JavaScript",
   "assunto": "DOM — captura, propagação (bubbling), stopPropagation e delegação de eventos",
   "nivel": "muito_dificil",
   "origem": "autoral",
   "enunciado": "O fragmento abaixo é executado em um documento HTML cujo <body> contém apenas esse trecho. Considerando o fluxo de eventos do DOM, o que será impresso no console?",
   "imagem": null,
   "codigo": {
    "linguagem": "html",
    "texto": "<ul id=\"lista\">\n  <li><button data-n=\"1\">A</button></li>\n  <li><button data-n=\"2\">B</button></li>\n</ul>\n<script>\nconst log = [];\nconst ul = document.getElementById('lista');\n\nul.addEventListener('click', () => log.push('ul-captura'), true);\nul.addEventListener('click', e => {\n  const b = e.target.closest('button');\n  if (b) log.push('ul-' + b.dataset.n);\n});\n\ndocument.querySelectorAll('button').forEach(b => {\n  b.addEventListener('click', e => {\n    log.push('btn-' + b.dataset.n);\n    if (b.dataset.n === '2') e.stopPropagation();\n  });\n});\n\ndocument.body.addEventListener('click', () => log.push('body'));\n\nconst [b1, b2] = ul.querySelectorAll('button');\nb1.click();\nb2.click();\n\nconst li = document.createElement('li');\nli.innerHTML = '<button data-n=\"3\">C</button>';\nul.appendChild(li);\nli.firstChild.click();\n\nconsole.log(log.join(' '));\n</script>"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "ul-captura btn-1 ul-1 body ul-captura btn-2 ul-captura btn-3 ul-3 body"
    },
    {
     "id": "B",
     "texto": "ul-captura btn-1 ul-1 body ul-captura btn-2 ul-2 ul-captura ul-3 body"
    },
    {
     "id": "C",
     "texto": "ul-captura btn-1 ul-1 body ul-captura btn-2 ul-2 body ul-captura btn-3 ul-3 body"
    },
    {
     "id": "D",
     "texto": "btn-1 ul-1 body btn-2 ul-3 body"
    },
    {
     "id": "E",
     "texto": "ul-captura btn-1 ul-1 body ul-captura btn-2 ul-captura ul-3 body"
    }
   ],
   "correta": "E",
   "resolucao": [
    "O fluxo de um clique tem três fases: captura (de window até o pai do alvo), alvo e propagação ascendente (bubbling). Listeners registrados com a opção true na fase de captura rodam primeiro; os demais, no alvo e na subida.",
    "b1.click(): captura em ul → “ul-captura”; alvo: listener do botão 1 → “btn-1”; bubbling: listener delegado do ul → “ul-1”; depois o listener do body → “body”.",
    "b2.click(): “ul-captura” e “btn-2”. Esse listener chama e.stopPropagation(), que impede a propagação ascendente: nem “ul-2” nem “body” ocorrem.",
    "O botão 3 foi criado depois de o forEach registrar listeners, portanto não possui listener próprio (não aparece “btn-3”). Porém, o listener delegado do ul (que usa e.target.closest) atende botões criados dinamicamente: “ul-captura”, “ul-3” e depois “body”.",
    "Saída: ul-captura btn-1 ul-1 body ul-captura btn-2 ul-captura ul-3 body."
   ],
   "formulas": [
    "Ordem do fluxo: captura → alvo → bubbling",
    "stopPropagation interrompe a propagação para os ancestrais"
   ],
   "explicacao": "A questão combina três conceitos: (1) o listener com true roda na captura, antes de qualquer outro; (2) stopPropagation chamado no alvo impede apenas os listeners dos ancestrais na fase de bubbling — a captura já ocorreu; (3) delegação de eventos funciona para elementos inseridos depois, ao contrário de listeners ligados diretamente com forEach.",
   "referencias": [
    "WHATWG DOM Standard — Event dispatch (capture, target, bubble). dom.spec.whatwg.org.",
    "MDN Web Docs — JavaScript Guide: Closures; Using Promises; Event loop. developer.mozilla.org."
   ]
  },
  {
   "id": "HTML-01",
   "disciplina": "HTML",
   "assunto": "Semântica, acessibilidade e organização do documento",
   "nivel": "intermediaria",
   "origem": "autoral",
   "enunciado": "Um revisor de acessibilidade analisou o documento abaixo e listou problemas reais de semântica/acessibilidade. Assinale a alternativa que contém SOMENTE problemas que de fato existem no código e que reúne TODOS os quatro problemas presentes.",
   "imagem": null,
   "codigo": {
    "linguagem": "html",
    "texto": "<!DOCTYPE html>\n<html>\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Loja NEXUS</title>\n</head>\n<body>\n  <header>\n    <h1>Loja NEXUS</h1>\n    <nav aria-label=\"Principal\">\n      <ul>\n        <li><a href=\"/\">Início</a></li>\n        <li><a href=\"/produtos\">Produtos</a></li>\n      </ul>\n    </nav>\n  </header>\n\n  <main>\n    <h3>Destaques da semana</h3>\n    <img src=\"robo.jpg\">\n    <p>Kit de robótica com <strong>20% de desconto</strong>.</p>\n    <div class=\"botao\" onclick=\"comprar()\">Comprar</div>\n  </main>\n\n  <footer><p>© 2026 NEXUS</p></footer>\n</body>\n</html>"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "Ausência do atributo lang em <html>; falta do elemento <title>; <img> sem alternativa textual (alt); <div> com onclick usado como botão"
    },
    {
     "id": "B",
     "texto": "Ausência do atributo lang em <html>; salto de <h1> para <h3>; <div> com onclick usado como botão; uso de <strong> em vez de <b> para destacar o desconto"
    },
    {
     "id": "C",
     "texto": "Ausência do atributo lang em <html>; salto de <h1> para <h3>; <img> sem alternativa textual (alt); ausência de <meta charset>"
    },
    {
     "id": "D",
     "texto": "Ausência do atributo lang em <html>; salto de <h1> para <h3>; <img> sem alternativa textual (alt); <div> com onclick usado como botão"
    },
    {
     "id": "E",
     "texto": "Salto de <h1> para <h3>; <img> sem alternativa textual (alt); <div> com onclick usado como botão; <nav> não pode ser filho de <header>"
    }
   ],
   "correta": "D",
   "resolucao": [
    "lang: <html> não declara o idioma. Leitores de tela dependem desse atributo para escolher a pronúncia (WCAG 3.1.1). Correção: <html lang=\"pt-BR\">.",
    "Hierarquia de títulos: o documento vai de <h1> direto a <h3>, quebrando a estrutura de navegação por títulos (WCAG 1.3.1). Correção: usar <h2>.",
    "Imagem: <img src=\"robo.jpg\"> não tem alt; sem ele, o leitor de tela costuma ler o nome do arquivo (WCAG 1.1.1). Correção: alt descritivo (ou alt=\"\" se for decorativa).",
    "Botão: um <div> com onclick não recebe foco por teclado (tabIndex = −1 no teste), não é anunciado como botão e não responde a Enter/Espaço (WCAG 2.1.1 e 4.1.2). Correção: <button type=\"button\">.",
    "Itens que NÃO são problemas: <title> existe (“Loja NEXUS”); <meta charset=\"utf-8\"> existe; <nav> dentro de <header> é perfeitamente válido; <strong> é o elemento adequado para ênfase de importância."
   ],
   "formulas": [],
   "explicacao": "Cada alternativa errada substitui um problema real por uma afirmação falsa: o título e o charset estão presentes, nav pode ser descendente de header e strong é recomendado para ênfase semântica (b é apenas estilístico). O teste no navegador confirmou lang vazio, alt ausente, títulos H1→H3 e div fora da ordem de tabulação.",
   "referencias": [
    "W3C. Web Content Accessibility Guidelines (WCAG) 2.2 — critérios 1.1.1, 1.3.1, 2.1.1, 3.1.1, 4.1.2.",
    "WHATWG HTML Living Standard. html.spec.whatwg.org.",
    "MDN Web Docs — HTML: elementos, formulários e acessibilidade. developer.mozilla.org."
   ]
  },
  {
   "id": "HTML-02",
   "disciplina": "HTML",
   "assunto": "Formulários — associação de rótulos, grupos de opções e validação nativa",
   "nivel": "intermediaria",
   "origem": "autoral",
   "enunciado": "Analise o formulário abaixo. Qual das afirmações sobre o seu comportamento em um navegador moderno é VERDADEIRA?",
   "imagem": null,
   "codigo": {
    "linguagem": "html",
    "texto": "<form action=\"/cadastro\" method=\"post\">\n  <label for=\"email\">E-mail</label>\n  <input type=\"email\" id=\"e-mail\" name=\"email\" required>\n\n  <p>Nível de acesso</p>\n  <input type=\"radio\" name=\"nivel\" id=\"n1\" value=\"1\">\n  <label for=\"n1\">Básico</label>\n  <input type=\"radio\" name=\"nivel\" id=\"n2\" value=\"2\">\n  <label for=\"n2\">Avançado</label>\n\n  <button>Enviar</button>\n</form>"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "O rótulo “E-mail” fica corretamente associado ao campo porque o atributo name do input é \"email\""
    },
    {
     "id": "B",
     "texto": "O rótulo “E-mail” não fica associado ao campo, pois for=\"email\" não coincide com id=\"e-mail\"; clicar no texto não leva o foco ao campo e o leitor de tela não anuncia o rótulo"
    },
    {
     "id": "C",
     "texto": "Os dois botões de rádio não formam um grupo exclusivo, pois possuem ids diferentes"
    },
    {
     "id": "D",
     "texto": "O atributo required só tem efeito se houver validação em JavaScript, e type=\"email\" aceita qualquer texto"
    },
    {
     "id": "E",
     "texto": "O botão “Enviar” não envia o formulário, pois não declara type=\"submit\""
    }
   ],
   "correta": "B",
   "resolucao": [
    "A associação explícita label–controle usa o atributo for do <label>, que deve ser IGUAL ao id do controle. Aqui for=\"email\", mas o input tem id=\"e-mail\". Não existe controle com id “email”, então o rótulo fica órfão (no teste, input.labels.length = 0).",
    "O atributo name serve ao envio de dados e ao agrupamento de rádios; não participa da associação de rótulos.",
    "Os rádios formam grupo exclusivo pelo MESMO name (“nivel”), independentemente dos ids (no teste, o grupo tem 2 elementos).",
    "<button> sem type dentro de um formulário assume o tipo padrão submit.",
    "required e type=\"email\" são validações nativas: campo vazio ou formato inválido (“abc”) tornam checkValidity() falso, sem JavaScript."
   ],
   "formulas": [],
   "explicacao": "Cada afirmação errada contraria uma regra padronizada do HTML: grupo de rádios por name, tipo padrão submit do botão e validação nativa de required/email. Observação de boas práticas (não pedida): o grupo de rádios deveria estar em <fieldset> com <legend> em vez de <p>, para anunciar “Nível de acesso” aos usuários de leitor de tela.",
   "referencias": [
    "WHATWG HTML Living Standard. html.spec.whatwg.org. (seção de formulários).",
    "MDN Web Docs — HTML: elementos, formulários e acessibilidade. developer.mozilla.org.",
    "W3C. Web Content Accessibility Guidelines (WCAG) 2.2 — critérios 1.1.1, 1.3.1, 2.1.1, 3.1.1, 4.1.2."
   ]
  },
  {
   "id": "HTML-03",
   "disciplina": "HTML",
   "assunto": "Acessibilidade — regiões (landmarks) expostas pela árvore de acessibilidade",
   "nivel": "dificil",
   "origem": "autoral",
   "enunciado": "Um usuário de leitor de tela lista as regiões de referência (landmarks) da página abaixo. Considerando o mapeamento padrão de HTML para papéis ARIA (HTML-AAM), quantas regiões DISTINTAS o leitor apresentará?",
   "imagem": null,
   "codigo": {
    "linguagem": "html",
    "texto": "<body>\n  <header>\n    <h1>Portal NEXUS</h1>\n  </header>\n\n  <nav aria-label=\"Principal\"><a href=\"/\">Início</a></nav>\n\n  <div role=\"search\">\n    <input type=\"search\" aria-label=\"Buscar no portal\">\n  </div>\n\n  <main>\n    <article>\n      <header><h2>Sensores ultrassônicos</h2></header>\n      <section><p>Introdução.</p></section>\n      <section aria-labelledby=\"t-res\">\n        <h3 id=\"t-res\">Resultados</h3>\n        <p>…</p>\n      </section>\n    </article>\n  </main>\n\n  <aside><h2>Links úteis</h2></aside>\n\n  <form action=\"/news\">\n    <label>E-mail <input type=\"email\"></label>\n  </form>\n\n  <footer><p>© 2026 NEXUS</p></footer>\n</body>"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "9 (as sete anteriores, mais o <header> dentro do <article> e o <section> sem nome)"
    },
    {
     "id": "B",
     "texto": "7 (banner, navigation, search, main, region, complementary e contentinfo)"
    },
    {
     "id": "C",
     "texto": "6 (as sete anteriores, exceto region, pois nenhum <section> é landmark)"
    },
    {
     "id": "D",
     "texto": "5 (apenas banner, navigation, main, complementary e contentinfo)"
    },
    {
     "id": "E",
     "texto": "8 (as sete anteriores, mais o <form> sem nome acessível)"
    }
   ],
   "correta": "B",
   "resolucao": [
    "<header> filho direto de <body> → banner. <nav> → navigation (aqui nomeado “Principal”). role=\"search\" → search. <main> → main. <aside> → complementary. <footer> filho direto de <body> → contentinfo.",
    "<section> só se torna região (role region) quando possui nome acessível. O primeiro <section> não tem nome → não é landmark. O segundo usa aria-labelledby apontando para “Resultados” → region.",
    "<header> dentro de <article> NÃO é banner (banner exige escopo de body); <article> tem papel article, que não é landmark.",
    "<form> só vira landmark (role form) se tiver nome acessível; sem aria-label/aria-labelledby/title, não conta. O <label> interno nomeia o campo de e-mail, não o formulário.",
    "Total: banner, navigation, search, main, region, complementary, contentinfo = 7. A árvore de acessibilidade do Chromium confirma essa lista."
   ],
   "formulas": [],
   "explicacao": "O erro comum é contar todo elemento “estrutural”. Na prática, header/footer só são landmarks no escopo do body, section e form exigem nome acessível, e article não é landmark. Fornecer nomes únicos para landmarks do mesmo tipo (por exemplo, dois <nav>) melhora a navegação.",
   "referencias": [
    "W3C. WAI-ARIA 1.2 e HTML-AAM — mapeamento de elementos HTML para papéis (landmarks).",
    "WHATWG HTML Living Standard. html.spec.whatwg.org.",
    "W3C. Web Content Accessibility Guidelines (WCAG) 2.2 — critérios 1.1.1, 1.3.1, 2.1.1, 3.1.1, 4.1.2."
   ]
  },
  {
   "id": "CPP-01",
   "disciplina": "C++",
   "assunto": "Ponteiros e referências — religação versus atribuição",
   "nivel": "intermediaria",
   "origem": "autoral",
   "enunciado": "Qual é a saída do programa C++ abaixo?",
   "imagem": null,
   "codigo": {
    "linguagem": "cpp",
    "texto": "#include <iostream>\n\nint main() {\n    int a = 10, b = 20;\n    int* p = &a;\n    int& r = a;\n\n    p = &b;\n    r = b;\n    *p += 5;\n    r++;\n\n    std::cout << a << ' ' << b << ' ' << *p << '\\n';\n}"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "20 25 25"
    },
    {
     "id": "B",
     "texto": "26 20 26"
    },
    {
     "id": "C",
     "texto": "21 20 20"
    },
    {
     "id": "D",
     "texto": "21 25 25"
    },
    {
     "id": "E",
     "texto": "10 26 26"
    }
   ],
   "correta": "D",
   "resolucao": [
    "int& r = a faz de r um apelido permanente de a: uma referência não pode ser religada a outro objeto.",
    "p = &b religa o PONTEIRO: agora p aponta para b (ponteiros podem ser reatribuídos).",
    "r = b NÃO religa a referência; é uma atribuição ao objeto referenciado: a recebe 20.",
    "*p += 5 altera b (para onde p aponta): b = 25.",
    "r++ incrementa a: a = 21.",
    "Impressão: a = 21, b = 25, *p = b = 25 → “21 25 25”."
   ],
   "formulas": [],
   "explicacao": "“10 26 26” supõe que r = b religa r a b; “26 20 26” ignora que p foi redirecionado para b; “20 25 25” esquece r++; “21 20 20” esquece *p += 5. O programa foi compilado e executado com g++ para conferência.",
   "referencias": [
    "STROUSTRUP, B. A Linguagem de Programação C++. Porto Alegre: Bookman. (ponteiros e referências)."
   ]
  },
  {
   "id": "CPP-02",
   "disciplina": "C++",
   "assunto": "Polimorfismo — despacho virtual, argumentos padrão e fatiamento (object slicing)",
   "nivel": "dificil",
   "origem": "autoral",
   "enunciado": "Qual é a saída do programa abaixo?",
   "imagem": null,
   "codigo": {
    "linguagem": "cpp",
    "texto": "#include <iostream>\n\nstruct Base {\n    virtual void f(int x = 1) { std::cout << \"B\" << x << ' '; }\n    virtual ~Base() = default;\n};\n\nstruct Der : Base {\n    void f(int x = 2) override { std::cout << \"D\" << x << ' '; }\n};\n\nvoid g(Base b) { b.f(); }\n\nint main() {\n    Der d;\n    Base* p = &d;\n    Base& r = d;\n\n    p->f();\n    r.f();\n    g(d);\n    d.f();\n    std::cout << '\\n';\n}"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "D1 D1 D1 D2"
    },
    {
     "id": "B",
     "texto": "B1 B1 B1 D2"
    },
    {
     "id": "C",
     "texto": "D2 D2 D2 D2"
    },
    {
     "id": "D",
     "texto": "D2 D2 B1 D2"
    },
    {
     "id": "E",
     "texto": "D1 D1 B1 D2"
    }
   ],
   "correta": "E",
   "resolucao": [
    "A função chamada em f() virtual é escolhida em TEMPO DE EXECUÇÃO pelo tipo dinâmico do objeto; já o argumento padrão é resolvido em TEMPO DE COMPILAÇÃO pelo tipo estático da expressão.",
    "p->f(): tipo dinâmico Der → executa Der::f; tipo estático Base* → argumento padrão 1. Resultado: D1.",
    "r.f(): mesmo caso, via Base& → D1.",
    "g(d): o parâmetro é Base por valor; d é copiado como Base (object slicing) e o objeto local é de fato um Base. b.f() chama Base::f com x = 1 → B1.",
    "d.f(): tipo estático Der → argumento padrão 2 e Der::f → D2.",
    "Saída: D1 D1 B1 D2."
   ],
   "formulas": [],
   "explicacao": "Quem espera “D2” nas chamadas virtuais ignora que argumentos padrão não participam do despacho dinâmico (por isso redefinir argumentos padrão em funções virtuais é desaconselhado). Quem espera “D” na chamada g(d) esquece o fatiamento causado pela passagem por valor. O código foi compilado e executado com g++.",
   "referencias": [
    "STROUSTRUP, B. A Linguagem de Programação C++. Porto Alegre: Bookman. (classes derivadas, funções virtuais).",
    "MEYERS, S. Effective Modern C++. O'Reilly Media (itens sobre move semantics e noexcept).",
    "cppreference.com — std::accumulate, std::vector::push_back, std::move_if_noexcept, default arguments."
   ]
  },
  {
   "id": "CPP-03",
   "disciplina": "C++",
   "assunto": "Templates e STL — std::accumulate (tipo do valor inicial) e std::map::operator[]",
   "nivel": "dificil",
   "origem": "autoral",
   "enunciado": "Qual é a saída completa (duas linhas) do programa abaixo?",
   "imagem": null,
   "codigo": {
    "linguagem": "cpp",
    "texto": "#include <iostream>\n#include <map>\n#include <numeric>\n#include <string>\n#include <vector>\n\ntemplate <typename T>\nT soma(const std::vector<T>& v) {\n    return std::accumulate(v.begin(), v.end(), T{});\n}\n\nint main() {\n    std::vector<double> d = {0.5, 1.5, 2.0};\n    std::vector<int> i = {1, 2, 3};\n\n    std::cout << std::accumulate(d.begin(), d.end(), 0) << ' '\n              << soma(d) << ' ' << soma(i) << '\\n';\n\n    std::map<std::string, int> m;\n    m[\"a\"]++;\n    m[\"b\"] += 2;\n    if (m[\"c\"] == 0) m[\"a\"] += 10;\n    auto it = m.find(\"d\");\n\n    std::cout << m.size() << ' ' << m[\"a\"] << ' ' << (it == m.end()) << '\\n';\n}"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "3 4 6 / 2 11 1"
    },
    {
     "id": "B",
     "texto": "3 4 6 / 3 11 1"
    },
    {
     "id": "C",
     "texto": "3 4 6 / 3 1 0"
    },
    {
     "id": "D",
     "texto": "4 4 6 / 2 1 1"
    },
    {
     "id": "E",
     "texto": "4 4 6 / 3 11 1"
    }
   ],
   "correta": "B",
   "resolucao": [
    "std::accumulate deduz o tipo do acumulador a partir do VALOR INICIAL. Com 0 (int), cada soma é convertida de volta para int: 0 + 0,5 = 0,5 → 0; 0 + 1,5 = 1,5 → 1; 1 + 2,0 = 3. Resultado: 3 (e não 4).",
    "Em soma(d), T = double e T{} = 0,0: 0,5 + 1,5 + 2,0 = 4 → imprime 4. Em soma(i), T = int: 6.",
    "Primeira linha: “3 4 6”.",
    "std::map::operator[] INSERE a chave se ela não existe (com valor 0). m[\"a\"]++ → a=1; m[\"b\"] += 2 → b=2; m[\"c\"] insere c=0, o teste é verdadeiro, então a += 10 → a = 11.",
    "m.find(\"d\") não insere: devolve end(); (it == m.end()) é true → imprime 1. Tamanho do mapa: a, b, c = 3.",
    "Segunda linha: “3 11 1”."
   ],
   "formulas": [],
   "explicacao": "Duas armadilhas clássicas: (1) o tipo do acumulador em std::accumulate é o do valor inicial; (2) operator[] em std::map modifica o contêiner ao consultar uma chave ausente, ao contrário de find. A leitura de m[\"c\"] aumenta o tamanho para 3, e não 2.",
   "referencias": [
    "cppreference.com — std::accumulate, std::vector::push_back, std::move_if_noexcept, default arguments.",
    "STROUSTRUP, B. A Linguagem de Programação C++. Porto Alegre: Bookman. (contêineres e algoritmos)."
   ]
  },
  {
   "id": "CPP-04",
   "disciplina": "C++",
   "assunto": "Complexidade algorítmica — análise de código e extrapolação de dados experimentais",
   "nivel": "dificil",
   "origem": "autoral",
   "enunciado": "A função abaixo foi cronometrada em um ESP32 para vetores de tamanhos crescentes, com os resultados do gráfico e da tabela. Usando a análise do código e os dados medidos, o tempo esperado para n = 64.000 é, aproximadamente:",
   "imagem": {
    "arquivo": "img/CPP-04.svg",
    "alt": "Gráfico log-log com cinco pontos e tabela de tempos: 12,3 ms para n=1000 até 3105 ms para n=16000",
    "legenda": "Figura — tempos medidos de contar(v) em função de n (escalas logarítmicas) e tabela de dados."
   },
   "codigo": {
    "linguagem": "cpp",
    "texto": "long long contar(const std::vector<int>& v) {\n    long long c = 0;\n    for (std::size_t i = 0; i < v.size(); ++i)\n        for (std::size_t j = i + 1; j < v.size(); ++j)\n            if (v[i] + v[j] == 0) ++c;\n    return c;\n}"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "≈ 50 s"
    },
    {
     "id": "B",
     "texto": "≈ 199 s"
    },
    {
     "id": "C",
     "texto": "≈ 12 s"
    },
    {
     "id": "D",
     "texto": "≈ 99 s"
    },
    {
     "id": "E",
     "texto": "≈ 14 s"
    }
   ],
   "correta": "A",
   "resolucao": [
    "Análise do código: o laço externo percorre n elementos e o interno, i+1…n−1. Total de comparações = (n−1) + (n−2) + … + 1 = n(n−1)/2, logo T(n) = Θ(n²).",
    "Confirmação pelos dados (razão dobrada): quando n dobra, T deveria multiplicar por 4. 48,9/12,3 ≈ 3,98; 194,6/48,9 ≈ 3,98; 781/194,6 ≈ 4,01; 3105/781 ≈ 3,98.",
    "No gráfico log-log os pontos ficam alinhados com inclinação ≈ 2,00 (a inclinação é o expoente de n).",
    "De 16.000 para 64.000, n é multiplicado por 4, então T é multiplicado por 4² = 16.",
    "T(64.000) ≈ 16 × 3,105 s ≈ 49,7 s ≈ 50 s."
   ],
   "formulas": [
    "T(n) = c·nᵏ ⇒ T(a·n)/T(n) = aᵏ",
    "k = inclinação no gráfico log-log",
    "Σ (n−i) = n(n−1)/2"
   ],
   "explicacao": "Respostas erradas correspondem a modelos inadequados: linear (≈ 12 s, fator 4), n·log n (≈ 14 s), n^2,5 (≈ 99 s, fator 32) e cúbico (≈ 199 s, fator 64). Os dados e a análise estática do código concordam em Θ(n²).",
   "referencias": [
    "CORMEN, T. H. et al. Algoritmos: Teoria e Prática. Rio de Janeiro: Elsevier (análise de algoritmos).",
    "SEDGEWICK, R.; WAYNE, K. Algorithms. Addison-Wesley (hipótese de razão dobrada)."
   ]
  },
  {
   "id": "CPP-05",
   "disciplina": "C++",
   "assunto": "Gerenciamento de memória — semântica de movimento, noexcept e realocação de std::vector",
   "nivel": "muito_dificil",
   "origem": "autoral",
   "enunciado": "A classe Buf conta quantas vezes cada construtor é invocado. Considerando C++17 e uma biblioteca padrão conforme (a reserva de capacidade 1 e a realocação do vector ocorrem como descrito pelo padrão), o programa imprime “ctor cop mov”. Quais são esses três valores?",
   "imagem": null,
   "codigo": {
    "linguagem": "cpp",
    "texto": "#include <iostream>\n#include <utility>\n#include <vector>\n\nstruct Buf {\n    static inline int ctor = 0, cop = 0, mov = 0;\n    int* p;\n    int  n;\n\n    explicit Buf(int n) : p(new int[n]), n(n) { ++ctor; }\n    Buf(const Buf& o)   : p(new int[o.n]), n(o.n) { ++cop; }\n    Buf(Buf&& o)        : p(o.p), n(o.n) { o.p = nullptr; ++mov; }\n    ~Buf() { delete[] p; }\n};\n\nBuf make() { return Buf(3); }\n\nint main() {\n    Buf a = make();\n    Buf b = a;\n    Buf c = std::move(a);\n\n    std::vector<Buf> v;\n    v.reserve(1);\n    v.push_back(std::move(b));\n    v.push_back(Buf(2));\n\n    std::cout << Buf::ctor << ' ' << Buf::cop << ' ' << Buf::mov << '\\n';\n}"
   },
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "3 2 2"
    },
    {
     "id": "B",
     "texto": "2 1 4"
    },
    {
     "id": "C",
     "texto": "3 1 3"
    },
    {
     "id": "D",
     "texto": "2 2 3"
    },
    {
     "id": "E",
     "texto": "2 2 4"
    }
   ],
   "correta": "D",
   "resolucao": [
    "make() devolve um prvalue: a partir do C++17 há elisão garantida de cópia, e a em main é construída diretamente → ctor = 1 (nenhum move).",
    "Buf b = a → construtor de cópia: cop = 1.",
    "Buf c = std::move(a) → construtor de movimento: mov = 1 (a fica com p = nullptr, o que o destrutor tolera).",
    "v.reserve(1): capacidade 1. v.push_back(std::move(b)) constrói o elemento no armazenamento com o construtor de movimento: mov = 2.",
    "v.push_back(Buf(2)): cria o temporário Buf(2) → ctor = 2. Como o vetor está cheio, ocorre REALOCAÇÃO: o novo elemento é movido para o armazenamento novo (mov = 3) e o elemento antigo é transferido com std::move_if_noexcept.",
    "O construtor de movimento de Buf NÃO é noexcept e Buf é copiável; por isso move_if_noexcept escolhe a CÓPIA, para preservar a garantia forte de exceção: cop = 2.",
    "Resultado: ctor = 2, cop = 2, mov = 3. Com “noexcept” no construtor de movimento, a saída seria “2 1 4” (verificado por execução)."
   ],
   "formulas": [
    "std::vector realoca com std::move_if_noexcept: move só se o movimento é noexcept ou se não há cópia disponível"
   ],
   "explicacao": "“2 1 4” é a resposta de quem assume que o movimento sempre é usado na realocação (correta apenas se o construtor de movimento fosse noexcept). Esquecer a elisão garantida eleva ctor para 3; esquecer a cópia imposta pela realocação reduz cop. Regra prática: marque operações de movimento como noexcept sempre que possível.",
   "referencias": [
    "MEYERS, S. Effective Modern C++. O'Reilly Media (itens sobre move semantics e noexcept). (Itens 14 e 23–25).",
    "cppreference.com — std::accumulate, std::vector::push_back, std::move_if_noexcept, default arguments.",
    "STROUSTRUP, B. A Linguagem de Programação C++. Porto Alegre: Bookman."
   ]
  },
  {
   "id": "ROB-01",
   "disciplina": "Robótica",
   "assunto": "Cinemática de robô diferencial — odometria com encoders em quadratura",
   "nivel": "dificil",
   "origem": "autoral",
   "enunciado": "O robô da figura usa encoders no eixo dos motores. Em um intervalo de tempo, as rodas esquerda e direita acumularam as contagens indicadas. Supondo que não haja deslizamento das rodas, qual foi a variação de orientação (heading) do robô nesse intervalo, tomando o sentido anti-horário (vista superior, com y para a esquerda da frente) como positivo?",
   "imagem": {
    "arquivo": "img/ROB-01.svg",
    "alt": "Robô diferencial visto de cima com distância entre rodas de 150 mm e dados do encoder",
    "legenda": "Figura — robô diferencial e dados do encoder (valores já decodificados em ×4)."
   },
   "codigo": null,
   "formula": "N_roda = PPR · 4 · i     d = (N/N_roda)·π·D     Δθ = (d_dir − d_esq)/L",
   "alternativas": [
    {
     "id": "A",
     "texto": "+19,5°"
    },
    {
     "id": "B",
     "texto": "+78,0°"
    },
    {
     "id": "C",
     "texto": "+9,8°"
    },
    {
     "id": "D",
     "texto": "+39,0°"
    },
    {
     "id": "E",
     "texto": "−19,5°"
    }
   ],
   "correta": "A",
   "resolucao": [
    "Contagens por volta da roda: 20 pulsos × 4 (quadratura) × 30 (redução) = 2400.",
    "Perímetro da roda: π·D = π·65 ≈ 204,20 mm.",
    "Distância percorrida pela roda esquerda: 5400/2400 × 204,20 ≈ 459,5 mm. Pela direita: 6000/2400 × 204,20 ≈ 510,5 mm.",
    "Giro: Δθ = (d_dir − d_esq)/L = (510,5 − 459,5)/150 ≈ 0,3403 rad ≈ 19,5°.",
    "A roda direita percorre mais caminho; o robô vira para a esquerda, que é o sentido anti-horário (positivo).",
    "Complemento: o centro avança (d_esq + d_dir)/2 ≈ 485,0 mm."
   ],
   "formulas": [
    "Δs = (d_dir + d_esq)/2",
    "Δθ = (d_dir − d_esq)/L"
   ],
   "explicacao": "Erros previsíveis: usar 600 contagens/volta (sem ×4 e sem considerar os dois canais) multiplica o resultado por 4 (78,0°); dividir por L/2 em vez de L dobra o ângulo (39,0°); usar π·r em vez de π·D divide por 2 (9,8°); e a troca de sinal (−19,5°) inverte o sentido da curva.",
   "referencias": [
    "SIEGWART, R.; NOURBAKHSH, I. R.; SCARAMUZZA, D. Introduction to Autonomous Mobile Robots. MIT Press. (cap. 3, cinemática de robôs móveis).",
    "SICILIANO, B. et al. Robotics: Modelling, Planning and Control. Springer."
   ]
  },
  {
   "id": "ROB-02",
   "disciplina": "Robótica",
   "assunto": "Motores CC — caracterização por ensaios, PWM e ponto de operação",
   "nivel": "dificil",
   "origem": "autoral",
   "enunciado": "Um motor CC de ímã permanente foi ensaiado com 12 V, resultando na tabela da figura. Em seguida, ele é alimentado por uma ponte H ideal com PWM de 50 % de razão cíclica a partir de uma fonte de 12 V, acionando uma carga que exige torque de 0,050 N·m no eixo (além do atrito já representado pela corrente a vazio). Desprezando indutância e queda no driver, a velocidade em regime permanente é, aproximadamente:",
   "imagem": {
    "arquivo": "img/ROB-02.svg",
    "alt": "Forma de onda PWM com duty de 50 por cento e tabela de ensaios do motor",
    "legenda": "Figura — PWM aplicado ao motor e dados dos ensaios (a vazio e rotor bloqueado)."
   },
   "codigo": null,
   "formula": "V = R·I + Ke·ω     τ = Kt·I (Kt = Ke em unidades SI)     V_médio = D·V_bat",
   "alternativas": [
    {
     "id": "A",
     "texto": "≈ 854 rpm"
    },
    {
     "id": "B",
     "texto": "O motor não gira, pois o torque exigido excede o torque de rotor bloqueado disponível com 6 V"
    },
    {
     "id": "C",
     "texto": "≈ 2275 rpm"
    },
    {
     "id": "D",
     "texto": "≈ 696 rpm"
    },
    {
     "id": "E",
     "texto": "≈ 1500 rpm"
    }
   ],
   "correta": "D",
   "resolucao": [
    "Resistência de armadura (rotor bloqueado, ω = 0): R = V/I = 12/6,00 = 2,0 Ω.",
    "Velocidade a vazio: ω₀ = 3000 rpm = 314,16 rad/s. Tensão induzida a vazio: E = V − I₀·R = 12 − 0,30·2 = 11,4 V.",
    "Constante da força contraeletromotriz: Ke = E/ω₀ = 11,4/314,16 ≈ 0,03629 V·s/rad (e Kt = Ke em unidades SI, N·m/A).",
    "Corrente necessária: carga + atrito. I = τ_carga/Kt + I₀ = 0,050/0,03629 + 0,30 ≈ 1,678 A.",
    "Tensão média com 50 %: V = 0,5 × 12 = 6 V.",
    "ω = (V − R·I)/Ke = (6 − 2·1,678)/0,03629 ≈ 72,9 rad/s ≈ 696 rpm.",
    "Verificação: o torque útil de rotor bloqueado com 6 V seria Kt·(6/2 − 0,30) ≈ 0,098 N·m > 0,050 N·m; logo o motor gira."
   ],
   "formulas": [
    "R = V_bloq/I_bloq",
    "Ke = (V − I₀R)/ω₀",
    "I = τ/Kt + I₀",
    "ω = (V − R·I)/Ke"
   ],
   "explicacao": "Esquecer o atrito (I₀) dá ≈ 854 rpm; supor que 50 % de PWM reduz a velocidade a vazio à metade, sem considerar a carga, dá ≈ 1500 rpm; aplicar 12 V em vez da tensão média dá ≈ 2275 rpm. A última alternativa é falsa: o torque de rotor bloqueado com 6 V (≈ 0,098 N·m) supera a carga.",
   "referencias": [
    "CHAPMAN, S. J. Fundamentos de Máquinas Elétricas. Porto Alegre: AMGH (motores CC). (motores CC de ímã permanente).",
    "SICILIANO, B. et al. Robotics: Modelling, Planning and Control. Springer. (atuadores)."
   ]
  },
  {
   "id": "ROB-03",
   "disciplina": "Robótica",
   "assunto": "Controle PID discreto — termos proporcional, integral e derivativo",
   "nivel": "dificil",
   "origem": "autoral",
   "enunciado": "O controlador PID da figura regula a velocidade de uma roda e é implementado em um microcontrolador com a lei discreta u[k] = Kp·e[k] + Ki·I[k] + Kd·D[k], usando as convenções indicadas. O integrador começa zerado em k = 0 e não há saturação nem anti-windup. Qual é o valor da saída de controle u[3]?",
   "imagem": {
    "arquivo": "img/ROB-03.svg",
    "alt": "Diagrama de blocos com somador, PID, planta e encoder em realimentação, e tabela de erros e[0..3] = 0; 1,0; 0,6; 0,2",
    "legenda": "Figura — malha de controle e erros amostrados."
   },
   "codigo": null,
   "formula": "u[k] = Kp·e[k] + Ki·Ts·Σ e[i] + Kd·(e[k] − e[k−1])/Ts",
   "alternativas": [
    {
     "id": "A",
     "texto": "−0,93"
    },
    {
     "id": "B",
     "texto": "1,50"
    },
    {
     "id": "C",
     "texto": "0,51"
    },
    {
     "id": "D",
     "texto": "−1,60"
    },
    {
     "id": "E",
     "texto": "2,27"
    }
   ],
   "correta": "A",
   "resolucao": [
    "Termo proporcional: Kp·e[3] = 2,0 × 0,2 = 0,40.",
    "Termo integral: soma dos erros = 0 + 1,0 + 0,6 + 0,2 = 1,8; I[3] = Ts·soma = 0,1 × 1,8 = 0,18; Ki·I[3] = 1,5 × 0,18 = 0,27.",
    "Termo derivativo: D[3] = (0,2 − 0,6)/0,1 = −4,0; Kd·D[3] = 0,4 × (−4,0) = −1,60.",
    "u[3] = 0,40 + 0,27 − 1,60 = −0,93."
   ],
   "formulas": [
    "P = Kp·e[k]",
    "I[k] = Ts·Σ e[i]",
    "D[k] = (e[k] − e[k−1])/Ts"
   ],
   "explicacao": "Esquecer Ts no integrador dá 1,50; esquecer a divisão por Ts na derivada dá 0,51; trocar o sinal da diferença dá 2,27; considerar só o termo derivativo dá −1,60. Note que o erro decrescente produz um termo derivativo negativo, que reduz a ação de controle (efeito de amortecimento).",
   "referencias": [
    "OGATA, K. Engenharia de Controle Moderno. São Paulo: Pearson. (controladores PID).",
    "ÅSTRÖM, K. J.; HÄGGLUND, T. PID Controllers: Theory, Design, and Tuning. ISA."
   ]
  },
  {
   "id": "ROB-04",
   "disciplina": "Robótica",
   "assunto": "Comunicação serial (UART) e microcontrolador ESP32 — vazão e taxa máxima de telemetria",
   "nivel": "muito_dificil",
   "origem": "autoral",
   "enunciado": "Um robô baseado em ESP32 envia telemetria pela UART2 configurada como na figura. A cada ciclo de controle são enviados os dois pacotes mostrados, um logo após o outro, sem intervalos. Desprezando latências de software, qual é a frequência máxima sustentável de ciclos de telemetria?",
   "imagem": {
    "arquivo": "img/ROB-04.svg",
    "alt": "Quadro UART com 12 bits por byte e dois pacotes de 15 e 9 bytes",
    "legenda": "Figura — formato do quadro UART e dos pacotes de telemetria."
   },
   "codigo": null,
   "formula": "bits por byte = start + dados + paridade + stop     f_máx = baud / (bytes por ciclo × bits por byte)",
   "alternativas": [
    {
     "id": "A",
     "texto": "400 Hz"
    },
    {
     "id": "B",
     "texto": "≈ 533 Hz"
    },
    {
     "id": "C",
     "texto": "≈ 436 Hz"
    },
    {
     "id": "D",
     "texto": "640 Hz"
    },
    {
     "id": "E",
     "texto": "480 Hz"
    }
   ],
   "correta": "A",
   "resolucao": [
    "Quadro por byte: 1 bit de start + 8 bits de dados + 1 bit de paridade + 2 bits de stop = 12 bits.",
    "Bytes por ciclo: pacote IMU = 2 + 6·2 + 1 = 15 bytes; pacote de encoders = 1 + 2·4 = 9 bytes; total = 24 bytes.",
    "Bits por ciclo: 24 × 12 = 288 bits.",
    "Frequência máxima: 115200 / 288 = 400 ciclos por segundo.",
    "A taxa de 115200 baud conta TODOS os bits no fio, inclusive start, paridade e stop; por isso a vazão útil é menor que 115200/8 bytes por segundo."
   ],
   "formulas": [
    "bits/byte = 1 + 8 + 1 + 2 = 12",
    "f_máx = 115200/(24·12) = 400 Hz"
   ],
   "explicacao": "480 Hz corresponde ao formato 8N1 (10 bits/byte); ≈ 436 Hz, a 8E1 com um stop (11 bits); 640 Hz considera apenas o pacote IMU; ≈ 533 Hz esquece os bits de paridade e de stop (9 bits). O formato do quadro, mostrado na figura, é parte essencial da informação.",
   "referencias": [
    "Espressif Systems. ESP32 Technical Reference Manual — UART Controller.",
    "TANENBAUM, A. S.; WETHERALL, D. Redes de Computadores. São Paulo: Pearson (transmissão serial assíncrona)."
   ]
  },
  {
   "id": "ROB-05",
   "disciplina": "Robótica",
   "assunto": "Cinemática inversa — braço planar de dois elos (soluções cotovelo +/−)",
   "nivel": "muito_dificil",
   "origem": "autoral",
   "enunciado": "O braço planar da figura tem dois elos de comprimentos L₁ = 0,30 m e L₂ = 0,20 m e deve posicionar o efetuador no ponto-alvo (0,30; 0,30) m. A figura mostra a configuração com θ₂ > 0 (o elo 2 gira no sentido anti-horário em relação ao prolongamento do elo 1). Quais ângulos de junta produzem essa configuração?",
   "imagem": {
    "arquivo": "img/ROB-05.svg",
    "alt": "Braço de dois elos com ângulos theta1 e theta2 e alvo em (0,30; 0,30) m",
    "legenda": "Figura — braço planar 2R, com θ₁ medido a partir do eixo x e θ₂ relativo ao elo 1."
   },
   "codigo": null,
   "formula": "cos θ₂ = (x² + y² − L₁² − L₂²)/(2·L₁·L₂)     θ₁ = atan2(y, x) − atan2(L₂·sen θ₂, L₁ + L₂·cos θ₂)",
   "alternativas": [
    {
     "id": "A",
     "texto": "θ₁ ≈ 19,6°, θ₂ ≈ 85,0°"
    },
    {
     "id": "B",
     "texto": "θ₁ ≈ 19,6°, θ₂ ≈ 65,4°"
    },
    {
     "id": "C",
     "texto": "θ₁ ≈ 70,4°, θ₂ ≈ −65,4°"
    },
    {
     "id": "D",
     "texto": "θ₁ ≈ 31,7°, θ₂ ≈ 33,6°"
    },
    {
     "id": "E",
     "texto": "θ₁ ≈ 45,0°, θ₂ ≈ 65,4°"
    }
   ],
   "correta": "B",
   "resolucao": [
    "Distância ao alvo: x² + y² = 0,09 + 0,09 = 0,18 m². Alcance: √0,18 ≈ 0,424 m, entre |L₁ − L₂| = 0,10 e L₁ + L₂ = 0,50 → o alvo é alcançável.",
    "Lei dos cossenos para o cotovelo: cos θ₂ = (0,18 − 0,09 − 0,04)/(2·0,30·0,20) = 0,05/0,12 ≈ 0,4167.",
    "Como a figura tem θ₂ > 0: θ₂ = arccos(0,4167) ≈ 65,4°.",
    "Correção angular: atan2(L₂·sen θ₂, L₁ + L₂·cos θ₂) = atan2(0,1818, 0,3833) ≈ 25,4°.",
    "θ₁ = atan2(0,30; 0,30) − 25,4° = 45,0° − 25,4° ≈ 19,6°.",
    "Conferência pela cinemática direta: x = 0,30·cos θ₁ + 0,20·cos(θ₁ + θ₂) = 0,30 e y = 0,30·sen θ₁ + 0,20·sen(θ₁ + θ₂) = 0,30 (verificado numericamente).",
    "A solução espelhada (θ₂ < 0) também atinge o alvo: θ₁ ≈ 70,4°, θ₂ ≈ −65,4°, mas corresponde ao outro cotovelo e não à configuração da figura."
   ],
   "formulas": [
    "cos θ₂ = (r² − L₁² − L₂²)/(2L₁L₂)",
    "θ₁ = atan2(y, x) − atan2(L₂ sen θ₂, L₁ + L₂ cos θ₂)",
    "x = L₁cos θ₁ + L₂cos(θ₁ + θ₂)"
   ],
   "explicacao": "Há duas soluções para o mesmo ponto (cotovelo + e −); o enunciado fixa a primeira pelo sinal de θ₂. Respostas erradas: a solução espelhada; usar a lei dos cossenos sem o fator 2 (θ₁ ≈ 31,7°, θ₂ ≈ 33,6°); confundir θ₂ relativo com o ângulo absoluto do elo 2 (85,0°); e esquecer a correção em θ₁ (45,0°).",
   "referencias": [
    "CRAIG, J. J. Robótica. São Paulo: Pearson. (cinemática inversa).",
    "SICILIANO, B. et al. Robotics: Modelling, Planning and Control. Springer."
   ]
  },
  {
   "id": "ROB-06",
   "disciplina": "Robótica",
   "assunto": "Sistemas autônomos — interpretação de fluxograma e máquina de decisão com estado",
   "nivel": "muito_dificil",
   "origem": "autoral",
   "enunciado": "O robô executa o algoritmo do fluxograma uma vez para cada uma das dez leituras da tabela, em ordem (k = 1 a 10). O estado “perdido” é mantido entre as leituras. Qual é a sequência de ações executadas? (Se o robô executar X, ele para e as leituras seguintes não são processadas.)",
   "imagem": {
    "arquivo": "img/ROB-06.svg",
    "alt": "Fluxograma com testes d<20, C=1, E=1, D=1 e perdido<2, e tabela de dez leituras",
    "legenda": "Figura — fluxograma de decisão e leituras dos sensores (a coluna d em destaque indica obstáculo)."
   },
   "codigo": null,
   "formula": null,
   "alternativas": [
    {
     "id": "A",
     "texto": "F L O S S L R S S X"
    },
    {
     "id": "B",
     "texto": "F L O S S F R S S X"
    },
    {
     "id": "C",
     "texto": "F L O S S F R S S S"
    },
    {
     "id": "D",
     "texto": "F L O S S F R X"
    },
    {
     "id": "E",
     "texto": "F L F S S F R S S X"
    }
   ],
   "correta": "B",
   "resolucao": [
    "k=1: d=50 (sem obstáculo); C=1 → F; perdido = 0.",
    "k=2: C=0, E=1 → L; perdido = 0.",
    "k=3: d=15 < 20 → ação O (o primeiro teste desvia o fluxo; os sensores de linha nem são consultados, apesar de C=1). perdido não muda.",
    "k=4: sem obstáculo e sem linha (E=C=D=0): perdido = 0 < 2 → S, perdido = 1.",
    "k=5: idem: perdido = 1 < 2 → S, perdido = 2.",
    "k=6: E=C=D=1: o teste de C vem primeiro → F; perdido volta a 0.",
    "k=7: C=0, E=0, D=1 → R; perdido = 0.",
    "k=8: sem linha: perdido = 0 < 2 → S (1). k=9: S (2).",
    "k=10: sem linha: perdido = 2, e 2 < 2 é falso → X: o robô para.",
    "Sequência: F L O S S F R S S X (confirmada por simulação do algoritmo)."
   ],
   "formulas": [],
   "explicacao": "Cada alternativa errada corresponde a uma leitura incorreta do fluxograma: ignorar a prioridade do teste de obstáculo (F no lugar de O em k=3), não zerar “perdido” quando a linha é reencontrada (o robô para em k=8), inverter a prioridade entre E e C (L no lugar de F em k=6) ou usar limite 3 em lugar de 2 (S no lugar de X em k=10).",
   "referencias": [
    "SIEGWART, R.; NOURBAKHSH, I. R.; SCARAMUZZA, D. Introduction to Autonomous Mobile Robots. MIT Press. (arquiteturas de controle reativo).",
    "SICILIANO, B. et al. Robotics: Modelling, Planning and Control. Springer."
   ]
  }
 ]
};
