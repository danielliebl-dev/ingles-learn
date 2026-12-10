// ======================================
// ENGLISH CARDS - INGLÊS NA PRÁTICA
// ======================================

// Cada tema possui:
// 25 palavras: 9 básicas, 8 intermediárias e 8 avançadas.
// 15 frases: 5 de cada nível.

const temas = {

  agro: {
    nome: "Agronegócio",
    icone: "🌱",

    palavras: `
Farm|Fazenda|Básico;
Farmer|Agricultor|Básico;
Tractor|Trator|Básico;
Cow|Vaca|Básico;
Bull|Touro|Básico;
Calf|Bezerro|Básico;
Field|Campo / lavoura|Básico;
Soil|Solo / terra|Básico;
Seeds|Sementes|Básico;
Corn|Milho|Intermediário;
Wheat|Trigo|Intermediário;
Soybeans|Soja|Intermediário;
Harvest|Colheita|Intermediário;
Planting|Plantio|Intermediário;
Fertilizer|Fertilizante / adubo|Intermediário;
Pasture|Pastagem|Intermediário;
Fence|Cerca|Intermediário;
Livestock|Animais de criação|Avançado;
Crop rotation|Rotação de culturas|Avançado;
Irrigation|Irrigação|Avançado;
Yield|Produtividade|Avançado;
Drought|Estiagem|Avançado;
Pesticide|Pesticida|Avançado;
Poultry|Aves domésticas|Avançado;
Agriculture|Agricultura|Avançado
    `,

    frases: `
I work on a farm.|Eu trabalho em uma fazenda.
The farmer is in the field.|O agricultor está na lavoura.
The cows are in the pasture.|As vacas estão no pasto.
We grow corn and soybeans.|Cultivamos milho e soja.
The soil is very dry.|O solo está muito seco.
We are planting soybeans.|Estamos plantando soja.
The wheat is growing well.|O trigo está crescendo bem.
We need more fertilizer.|Precisamos de mais fertilizante.
The harvest starts next week.|A colheita começa na próxima semana.
The animals need fresh water.|Os animais precisam de água fresca.
Crop rotation improves the soil.|A rotação de culturas melhora o solo.
Irrigation helps during dry periods.|A irrigação ajuda durante os períodos secos.
The yield was higher this year.|A produtividade foi maior este ano.
The farmer is checking the crops.|O agricultor está verificando as plantações.
Agriculture is important for our country.|A agricultura é importante para nosso país.
    `
  },

  maquinas: {
    nome: "Máquinas agrícolas",
    icone: "🚜",

    palavras: `
Tractor|Trator|Básico;
Wheel|Roda|Básico;
Tire|Pneu|Básico;
Engine|Motor|Básico;
Seat|Banco|Básico;
Steering wheel|Volante|Básico;
Cab|Cabine|Básico;
Trailer|Carreta / reboque|Básico;
Fuel|Combustível|Básico;
Harvester|Colheitadeira|Intermediário;
Seeder|Semeadora|Intermediário;
Sprayer|Pulverizador|Intermediário;
Plow|Arado|Intermediário;
Hitch|Engate|Intermediário;
Gear|Marcha / engrenagem|Intermediário;
Brake|Freio|Intermediário;
Hydraulic system|Sistema hidráulico|Intermediário;
Transmission|Transmissão|Avançado;
Clutch|Embreagem|Avançado;
Axle|Eixo|Avançado;
Exhaust|Escapamento|Avançado;
Maintenance|Manutenção|Avançado;
Spare parts|Peças de reposição|Avançado;
Power take-off|Tomada de potência|Avançado;
Horsepower|Cavalos de potência|Avançado
    `,

    frases: `
This is my tractor.|Este é meu trator.
The engine is running.|O motor está funcionando.
The tire is flat.|O pneu está furado.
Where is the trailer?|Onde está a carreta?
I drive the tractor every day.|Eu dirijo o trator todos os dias.
The harvester is in the field.|A colheitadeira está na lavoura.
We need to repair the engine.|Precisamos consertar o motor.
The seeder is ready for planting.|A semeadora está pronta para o plantio.
Check the fuel level.|Verifique o nível de combustível.
The tractor needs new tires.|O trator precisa de pneus novos.
The hydraulic system needs attention.|O sistema hidráulico precisa de atenção.
The transmission is working properly.|A transmissão está funcionando corretamente.
We need spare parts for this machine.|Precisamos de peças de reposição para esta máquina.
Regular maintenance prevents problems.|A manutenção regular evita problemas.
This tractor has eighty horsepower.|Este trator tem oitenta cavalos de potência.
    `
  },

  animais: {
    nome: "Animais da fazenda",
    icone: "🐄",

    palavras: `
Cow|Vaca|Básico;
Bull|Touro|Básico;
Calf|Bezerro|Básico;
Horse|Cavalo|Básico;
Pig|Porco|Básico;
Chicken|Galinha|Básico;
Rooster|Galo|Básico;
Sheep|Ovelha|Básico;
Goat|Cabra|Básico;
Duck|Pato|Intermediário;
Goose|Ganso|Intermediário;
Donkey|Burro|Intermediário;
Rabbit|Coelho|Intermediário;
Puppy|Filhote de cachorro|Intermediário;
Kitten|Filhote de gato|Intermediário;
Hen|Galinha poedeira|Intermediário;
Lamb|Cordeiro|Intermediário;
Herd|Rebanho|Avançado;
Livestock|Animais de criação|Avançado;
Feeding|Alimentação|Avançado;
Milking|Ordenha|Avançado;
Breeding|Reprodução animal|Avançado;
Veterinarian|Veterinário|Avançado;
Shelter|Abrigo|Avançado;
Animal welfare|Bem-estar animal|Avançado
    `,

    frases: `
I have cows on my farm.|Tenho vacas na minha fazenda.
The horse is very calm.|O cavalo é muito tranquilo.
The chickens are outside.|As galinhas estão lá fora.
The pig is eating.|O porco está comendo.
The calf is with its mother.|O bezerro está com sua mãe.
I milk the cows every morning.|Ordenho as vacas todas as manhãs.
The animals need more food.|Os animais precisam de mais comida.
The sheep are in the field.|As ovelhas estão no campo.
We need to clean the barn.|Precisamos limpar o galpão.
The dog is watching the animals.|O cachorro está cuidando dos animais.
The veterinarian is checking the herd.|O veterinário está examinando o rebanho.
Animal welfare is very important.|O bem-estar animal é muito importante.
The calves need proper feeding.|Os bezerros precisam de alimentação adequada.
We are taking care of the livestock.|Estamos cuidando dos animais de criação.
The cows are ready for milking.|As vacas estão prontas para a ordenha.
    `
  },

  oficina: {
    nome: "Oficina mecânica",
    icone: "🔧",

    palavras: `
Tool|Ferramenta|Básico;
Hammer|Martelo|Básico;
Wrench|Chave inglesa|Básico;
Screwdriver|Chave de fenda|Básico;
Bolt|Parafuso|Básico;
Nut|Porca|Básico;
Oil|Óleo|Básico;
Battery|Bateria|Básico;
Filter|Filtro|Básico;
Repair|Conserto|Intermediário;
Mechanic|Mecânico|Intermediário;
Workshop|Oficina|Intermediário;
Spare part|Peça de reposição|Intermediário;
Radiator|Radiador|Intermediário;
Alternator|Alternador|Intermediário;
Spark plug|Vela de ignição|Intermediário;
Leak|Vazamento|Intermediário;
Breakdown|Pane / defeito|Avançado;
Diagnosis|Diagnóstico|Avançado;
Lubrication|Lubrificação|Avançado;
Wear|Desgaste|Avançado;
Pressure|Pressão|Avançado;
Coolant|Líquido de arrefecimento|Avançado;
Overheating|Superaquecimento|Avançado;
Replacement|Substituição|Avançado
    `,

    frases: `
I need a wrench.|Preciso de uma chave inglesa.
Where is the screwdriver?|Onde está a chave de fenda?
The battery is dead.|A bateria descarregou.
The engine needs oil.|O motor precisa de óleo.
The mechanic is at the workshop.|O mecânico está na oficina.
My tractor needs a repair.|Meu trator precisa de um conserto.
Check the radiator.|Verifique o radiador.
We need a new filter.|Precisamos de um filtro novo.
There is an oil leak.|Há um vazamento de óleo.
The machine stopped working.|A máquina parou de funcionar.
We need to diagnose the problem.|Precisamos diagnosticar o problema.
The engine is overheating.|O motor está superaquecendo.
Check the tire pressure.|Verifique a pressão dos pneus.
This part needs replacement.|Esta peça precisa ser substituída.
Regular lubrication reduces wear.|A lubrificação regular reduz o desgaste.
    `
  },

  cotidiano: {
    nome: "Vida cotidiana",
    icone: "🏡",

    palavras: `
House|Casa|Básico;
Family|Família|Básico;
Father|Pai|Básico;
Mother|Mãe|Básico;
Brother|Irmão|Básico;
School|Escola|Básico;
Food|Comida|Básico;
Water|Água|Básico;
Morning|Manhã|Básico;
Breakfast|Café da manhã|Intermediário;
Lunch|Almoço|Intermediário;
Dinner|Jantar|Intermediário;
Clothes|Roupas|Intermediário;
Weather|Clima|Intermediário;
Journey|Viagem / jornada|Intermediário;
Friend|Amigo|Intermediário;
Weekend|Fim de semana|Intermediário;
Appointment|Compromisso / consulta|Avançado;
Neighborhood|Vizinhança|Avançado;
Experience|Experiência|Avançado;
Opportunity|Oportunidade|Avançado;
Schedule|Horário / programação|Avançado;
Conversation|Conversa|Avançado;
Confidence|Confiança|Avançado;
Improvement|Melhoria|Avançado
    `,

    frases: `
Good morning!|Bom dia!
How are you?|Como você está?
I am going to school.|Estou indo para a escola.
I live in Brazil.|Eu moro no Brasil.
I have two brothers.|Eu tenho dois irmãos.
I like learning English.|Eu gosto de aprender inglês.
What time is it?|Que horas são?
I am hungry.|Estou com fome.
Can you help me?|Você pode me ajudar?
I don't understand.|Eu não entendo.
Could you speak more slowly?|Você poderia falar mais devagar?
I would like to improve my English.|Eu gostaria de melhorar meu inglês.
I have an appointment tomorrow.|Tenho um compromisso amanhã.
It is a great opportunity.|É uma ótima oportunidade.
I am enjoying this experience.|Estou aproveitando esta experiência.
    `
  }

};

// ======================================
// TRANSFORMAR OS DADOS EM CARTÕES
// ======================================

let todosCartoes = [];

Object.entries(temas).forEach(([chave, tema]) => {

  const palavras = tema.palavras
    .trim()
    .split(";")
    .map(item => item.trim())
    .filter(Boolean);

  palavras.forEach((item, index) => {
    const [ingles, portugues, nivel] = item.split("|");

    todosCartoes.push({
      id: `${chave}-palavra-${index}`,
      tema: chave,
      temaNome: tema.nome,
      tipo: "palavra",
      nivel,
      ingles: ingles.trim(),
      portugues: portugues.trim()
    });
  });

  const frases = tema.frases
    .trim()
    .split(";")
    .map(item => item.trim())
    .filter(Boolean);

  frases.forEach((item, index) => {
    const [ingles, portugues] = item.split("|");

    const nivel = index < 5
      ? "Básico"
      : index < 10
        ? "Intermediário"
        : "Avançado";

    todosCartoes.push({
      id: `${chave}-frase-${index}`,
      tema: chave,
      temaNome: tema.nome,
      tipo: "frase",
      nivel,
      ingles: ingles.trim(),
      portugues: portugues.trim()
    });
  });

});

// ======================================
// ELEMENTOS DA PÁGINA
// ======================================

const elemento = id => document.getElementById(id);

const seletorTema = elemento("tema");
const seletorNivel = elemento("nivel");
const seletorTipo = elemento("tipo");

let cartoesFiltrados = [];
let indiceAtual = 0;

let progresso = JSON.parse(
  localStorage.getItem("englishCardsProgresso") || "{}"
);

// ======================================
// CARREGAR OS TEMAS
// ======================================

Object.entries(temas).forEach(([chave, tema]) => {
  const option = document.createElement("option");
  option.value = chave;
  option.textContent = `${tema.icone} ${tema.nome}`;
  seletorTema.appendChild(option);
});

// ======================================
// SALVAR PROGRESSO
// ======================================

function salvarProgresso() {
  localStorage.setItem(
    "englishCardsProgresso",
    JSON.stringify(progresso)
  );

  atualizarEstatisticas();
}

// ======================================
// ATUALIZAR CONTADORES
// ======================================

function atualizarEstatisticas() {
  const valores = Object.values(progresso);

  const estudados = valores.filter(
    status => status === "sei" || status === "revisar"
  ).length;

  const acertos = valores.filter(
    status => status === "sei"
  ).length;

  const revisar = valores.filter(
    status => status === "revisar"
  ).length;

  elemento("totalEstudado").textContent = estudados;
  elemento("totalAcertos").textContent = acertos;
  elemento("totalRevisar").textContent = revisar;
}

// ======================================
// FILTRAR CARTÕES
// ======================================

function aplicarFiltros() {

  const temaEscolhido = seletorTema.value;
  const nivelEscolhido = seletorNivel.value;
  const tipoEscolhido = seletorTipo.value;

  cartoesFiltrados = todosCartoes.filter(cartao => {

    const temaOk =
      temaEscolhido === "todos" ||
      cartao.tema === temaEscolhido;

    const nivelOk =
      nivelEscolhido === "todos" ||
      cartao.nivel === nivelEscolhido;

    let tipoOk = true;

    if (tipoEscolhido === "palavra") {
      tipoOk = cartao.tipo === "palavra";
    }

    if (tipoEscolhido === "frase") {
      tipoOk = cartao.tipo === "frase";
    }

    if (tipoEscolhido === "revisar") {
      tipoOk = progresso[cartao.id] === "revisar";
    }

    return temaOk && nivelOk && tipoOk;
  });

  indiceAtual = 0;
  mostrarCartao();
}

// ======================================
// MOSTRAR CARTÃO
// ======================================

function mostrarCartao() {

  const total = cartoesFiltrados.length;

  if (total === 0) {
    elemento("categoria").textContent = "Nenhum cartão";
    elemento("contador").textContent = "0 / 0";
    elemento("ingles").textContent = "Tudo em dia!";
    elemento("instrucao").textContent =
      "Não existem cartões para esses filtros.";
    elemento("traducao").classList.add("escondido");
    elemento("revelar").classList.add("escondido");
    elemento("etiqueta").textContent = "FINALIZADO";
    elemento("barraProgresso").style.width = "100%";
    return;
  }

  indiceAtual = Math.max(0, Math.min(indiceAtual, total - 1));

  const cartao = cartoesFiltrados[indiceAtual];

  elemento("categoria").textContent =
    `${temas[cartao.tema].icone} ${cartao.temaNome}`;

  elemento("contador").textContent =
    `${indiceAtual + 1} / ${total}`;

  elemento("etiqueta").textContent =
    `${cartao.tipo === "palavra" ? "PALAVRA" : "FRASE"} • ${cartao.nivel.toUpperCase()}`;

  elemento("ingles").textContent = cartao.ingles;

  elemento("instrucao").textContent =
    progresso[cartao.id] === "sei"
      ? "Você já marcou este cartão como conhecido."
      : progresso[cartao.id] === "revisar"
        ? "Este cartão está na sua lista de revisão."
        : "Pense na tradução e depois revele.";

  elemento("traducao").textContent = cartao.portugues;
  elemento("traducao").classList.add("escondido");

  elemento("revelar").classList.remove("escondido");
  elemento("revelar").textContent = "Revelar tradução";

  const percentual = ((indiceAtual + 1) / total) * 100;

  elemento("barraProgresso").style.width = `${percentual}%`;

  elemento("mensagem").textContent = "";
}

// ======================================
// REVELAR TRADUÇÃO
// ======================================

elemento("revelar").addEventListener("click", () => {

  elemento("traducao").classList.remove("escondido");
  elemento("revelar").textContent = "Tradução revelada";
  elemento("instrucao").textContent =
    "Confira se você acertou a tradução.";

});

// ======================================
// MARCAR COMO CONHECIDO
// ======================================

elemento("sei").addEventListener("click", () => {

  const cartao = cartoesFiltrados[indiceAtual];

  if (!cartao) return;

  progresso[cartao.id] = "sei";

  salvarProgresso();

  elemento("mensagem").textContent = "Muito bem! Continue assim! ✓";

  proximoCartao();

});

// ======================================
// MARCAR PARA REVISAR
// ======================================

elemento("naoSei").addEventListener("click", () => {

  const cartao = cartoesFiltrados[indiceAtual];

  if (!cartao) return;

  progresso[cartao.id] = "revisar";

  salvarProgresso();

  elemento("mensagem").textContent =
    "Sem problema! Vamos revisar esse cartão depois.";

  proximoCartao();

});

// ======================================
// NAVEGAÇÃO
// ======================================

function proximoCartao() {

  if (indiceAtual < cartoesFiltrados.length - 1) {
    indiceAtual++;
  } else {
    indiceAtual = 0;
    elemento("mensagem").textContent =
      "Você chegou ao final dos cartões! Pode continuar revisando.";
  }

  mostrarCartao();
}

elemento("proximo").addEventListener("click", () => {
  proximoCartao();
});

elemento("anterior").addEventListener("click", () => {

  if (indiceAtual > 0) {
    indiceAtual--;
    mostrarCartao();
  }

});

// ======================================
// EMBARALHAR CARTÕES
// ======================================

elemento("embaralhar").addEventListener("click", () => {

  for (let i = cartoesFiltrados.length - 1; i > 0; i--) {

    const j = Math.floor(Math.random() * (i + 1));

    [cartoesFiltrados[i], cartoesFiltrados[j]] =
      [cartoesFiltrados[j], cartoesFiltrados[i]];
  }

  indiceAtual = 0;
  mostrarCartao();

  elemento("mensagem").textContent = "Cartões embaralhados!";

});

// ======================================
// REINICIAR FILTROS
// ======================================

elemento("reiniciar").addEventListener("click", () => {

  seletorTema.value = "todos";
  seletorNivel.value = "todos";
  seletorTipo.value = "todos";

  aplicarFiltros();

  elemento("mensagem").textContent =
    "Filtros reiniciados. Seu progresso continua salvo.";

});

// ======================================
// EVENTOS DOS FILTROS
// ======================================

seletorTema.addEventListener("change", aplicarFiltros);
seletorNivel.addEventListener("change", aplicarFiltros);
seletorTipo.addEventListener("change", aplicarFiltros);

// ======================================
// INICIAR O JOGO
// ======================================

atualizarEstatisticas();
aplicarFiltros();
