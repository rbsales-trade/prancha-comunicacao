// Conteúdo do guia para os adultos
const PH=[
 {w:'Semanas 1 a 4',t:'Pedir o essencial',pct:25,
  p:'Cartões: Casa de banho, Comer, Beber, Ajuda, Parar, Sim, Não, Mãe e Pai, mais dois ou três favoritos (uma comida, um animal, uma atividade).',
  h:'O adulto mostra: toca no cartão enquanto fala, 10 a 20 vezes por dia, nas rotinas reais. Não pede nada em troca. Qualquer toque recebe resposta imediata.',
  g:'Meta: pelo menos um pedido por dia feito sozinho com a prancha.'},
 {w:'Semanas 5 a 10',t:'Escolher e chamar pessoas',pct:50,
  p:'Fotos reais da família no separador Pessoas. Escolhas entre dois cartões ("Leite ou sumo?"). Animais e atividades preferidas.',
  h:'Ofereça escolhas várias vezes ao dia. Quando toca numa pessoa, essa pessoa vem logo. Assim aprende que a prancha tem poder.',
  g:'Meta: escolhe entre dois cartões e chama uma pessoa pela prancha.'},
 {w:'Semanas 11 a 20',t:'Juntar duas palavras',pct:75,
  p:'Frases como Eu quero + comer, Mais + bolacha, Mãe + ajuda, Eu sinto + triste.',
  h:'O adulto expande: se toca em Comer, responde tocando em Eu quero + Comer e diz "Eu quero comer". Use a barra da frase e o botão Falar.',
  g:'Meta: frases de dois cartões em várias rotinas do dia.'},
 {w:'Da semana 20 em diante',t:'Conversar',pct:100,
  p:'Sentimentos, comentários (Gosto, Não gosto), perguntas (Onde?, Quem?) e contar o dia aos pais à noite.',
  h:'Faça perguntas abertas com a prancha ao lado. Com a terapeuta da fala, passe para uma app de comunicação completa com mais vocabulário.',
  g:'Meta: inicia conversas e fala de sentimentos, não só de pedidos.'}
];
$('phases').innerHTML=PH.map(f=>`<article class="phase"><span class="w">${f.w}</span><div class="bar"><span style="width:${f.pct}%"></span></div><h3>${f.t}</h3><p>${f.p}</p><p>${f.h}</p><p class="goal">${f.g}</p></article>`).join('');
const RT=[
 ['Acordar','Olá, Mãe, Pai, Casa de banho','"Olá! Vamos à casa de banho?"'],
 ['Pequeno-almoço','Comer, Beber, Leite, Pão, Mais, Acabou','"Queres mais pão? Acabou?"'],
 ['Sair de casa','Carro, Escola, Adeus','"Vamos de carro para a escola. Adeus, mãe!"'],
 ['Lanche','Eu quero, Bolacha, Fruta, Sumo','"Eu quero fruta."'],
 ['Tempo livre','Brincar, Música, Tablet, Cão, Gosto','"Gosto de música!"'],
 ['Banho e jantar','Banho, Sopa, Frio, Calor, Dói','"A água está fria ou quente?"'],
 ['Deitar','Cansado, Dormir, Feliz, Triste, Abraço','"Hoje estás feliz? Um abraço."']
];
$('routine').innerHTML=RT.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');
