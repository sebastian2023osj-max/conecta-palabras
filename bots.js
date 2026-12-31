const ALL_BOTS = {
  // --- BOTS BASE (Aparecen en menú normal y en el Archivo 2026) ---
  facil:      { year: 2026, inMainMenu: true,  desc: "Ideal para calentar motores.", elo: 800,  thinkMin: 3500, thinkMax: 6000, wpm: 25,  maxLen: 6,  failChance: 0.25 },
  medio:      { year: 2026, inMainMenu: true,  desc: "Vocabulario cotidiano equilibrado.", elo: 1100, thinkMin: 2500, thinkMax: 4500, wpm: 45,  maxLen: 8,  failChance: 0.15 },
  dificil:    { year: 2026, inMainMenu: true,  desc: "Rápido y con pocas dudas.", elo: 1400, thinkMin: 1500, thinkMax: 3000, wpm: 70,  maxLen: 11, failChance: 0.08 },
  desafiante: { year: 2026, inMainMenu: true,  desc: "Domina palabras largas sin sudar.", elo: 1700, thinkMin: 900,  thinkMax: 1800, wpm: 100, maxLen: 15, failChance: 0.03 },
  extremo:    { year: 2026, inMainMenu: true,  desc: "Casi infalible a velocidad relámpago.", elo: 2100, thinkMin: 400,  thinkMax: 900,  wpm: 135, maxLen: 30, failChance: 0.01 },
  kitty:      { year: 2026, inMainMenu: true,  desc: "Velocidad felina extrema. Tiene una debilidad secreta...", elo: 2500, thinkMin: 150,  thinkMax: 350,  wpm: 220, maxLen: 99, failChance: 0.00 },

  // --- BOTS DE TEMPORADA 2026 (Exclusivos del Archivo) ---
  huevomorado: { year: 2026, inMainMenu: false, desc: "Misterioso y sorprendentemente rápido al teclear.", elo: 100,  thinkMin: 1000, thinkMax: 3000, wpm: 75,  maxLen: 12, failChance: 0.15 },
  lagartito:   { year: 2026, inMainMenu: false, desc: "Se toma su tiempo para pensar, pero sabe muchísimo.", elo: 1900, thinkMin: 5000, thinkMax: 7500, wpm: 30,  maxLen: 25, failChance: 0.02 },
  proyectadas: { year: 2026, inMainMenu: false, desc: "Misma velocidad y poder descomunal que Kitty.", elo: 2500, thinkMin: 150,  thinkMax: 350,  wpm: 220, maxLen: 99, failChance: 0.00 },
  leocarlsen:  { year: 2026, inMainMenu: false, desc: "Gran Maestro de las palabras. Calcula cada jugada.", elo: 2500, thinkMin: 1000, thinkMax: 1200, wpm: 125, maxLen: 35, failChance: 0.01 },
  abuelo:  {year:2026,inMainMenu: false,desc:"un gran conocedor de términos arcaicos.", elo:2100, thinkMin: 4500, thinkMax: 7000,wpm: 10, maxLen:20, failChance:0.20 },
  jirafales: {year:2026,inMainMenu: false,desc:"profesor del chavo del ocho.",elo:1900, thinkMin: 1800, thinkMax: 3000,wpm: 60, maxLen:15, failChance:0.07 }
};

ALL_BOTS.facil.name = "🤖 Bot Fácil";
ALL_BOTS.medio.name = "🤖 Bot Medio";
ALL_BOTS.dificil.name = "🤖 Bot Difícil";
ALL_BOTS.desafiante.name = "🤖 Bot Desafiante";
ALL_BOTS.extremo.name = "💀 Bot Extremo";
ALL_BOTS.kitty.name = "🐱 Kitty";

ALL_BOTS.huevomorado.name = "🟣 Huevo Morado";
ALL_BOTS.lagartito.name = "🦎 Lagartito Quemado";
ALL_BOTS.proyectadas.name = "🕶️ Mr Proyectadas";
ALL_BOTS.leocarlsen.name = "♟️ Leo Carlsen";
ALL_BOTS.abuelo.name= " 👴 Abuelo patas largas";
ALL_BOTS.jirafales.name= "👨‍🏫profesor jirafales";
ALL_BOTS.facil.avatar = "bots/facil.png";
ALL_BOTS.medio.avatar = "bots/medio.png";
ALL_BOTS.dificil.avatar = "bots/dificil.png";
ALL_BOTS.desafiante.avatar = "bots/desafiante.png";
ALL_BOTS.extremo.avatar = "bots/extremo.png";
ALL_BOTS.kitty.avatar = "bots/kitty.png";

ALL_BOTS.huevomorado.avatar = "🟣";
ALL_BOTS.lagartito.avatar = "🦎";
ALL_BOTS.proyectadas.avatar = "🕶️";
ALL_BOTS.leocarlsen.avatar = "♟️";
ALL_BOTS.abuelo.avatar = "👴";
ALL_BOTS.jirafales.avatar = "👨‍🏫";

