const perguntas = [
  { q: "Você me ama?", op: ["Sim", "Claro", "Com certeza", "Lógico né bb rs"], certas: [0,1,2,3] },
  { q: "Onde nos conhecemos?", op: ["Pescando", "No podcast", "No ponto de tráfico", "Na escolinha"], certas: [1] },
  { q: "Qual nossa cor favorita?", op: ["Vermelho", "Azul", "Amarelo", "Capivara"], certas: [0] },
  { q: "O que o Samuel mais gosta de fazer?", op: ["Treinar glúteos", "Perturbar a Kauane rs", "Bater em paneleiro", "Ficar com ciúmes"], certas: [1,3] },
  { q: "Qual a série favorita da baixinha fofinha?", op: ["Fuga da casa do Enaldinho", "South Park", "Caçadores de Trolls", "A da nossa vida rs"], certas: [2,3] },
  { q: "Qual estilo predominante da minha lindinha?", op: ["Gótica darkzinha das trevas", "Patzinha gaúcha", "Betinha sem aura", "Ser humano comum"], certas: [0] },
  { q: "Quantos gatos a Kauane tem?", op: ["100", "Sei lá porra", "3 filhotinhos", "4 (3 filhotinhos e o namorado dela)"], certas: [3] },
  { q: "Quem a princesinha mais odeia?", op: ["O Autista da sala dela", "Bolsonaro", "O ex maldito dela", "Minut0s"], certas: [0,1,2,3] },
  { q: "Qual o aniversário da garota mais linda desse universo todinho?", op: ["28 de janeiro", "11 de setembro", "77 de junho", "31 de fevereiro"], certas: [0] },
  { q: "E o aniversário do namorado aurudo resenhudo dela?", op: ["86 de dezembro", "19 de novembro", "6 de março", "1500 A.C."], certas: [1] },
  { q: "Qual o anime favorito da dona encrenca?", op: ["Boku no Pico", "Attack on Titan", "Nanatsu no Taizai", "Pokémon: Em busca dos paneleiros"], certas: [2] },
  { q: "E o anime favorito dele?", op: ["Dragon Ball", "One Piece", "Sailor Moon", "Maconha"], certas: [0,1] },
  { q: "Quem é o ídolo da fofinha?", op: ["Papai Lula", "Bigodinho", "Neymar", "MC Katrina"], certas: [0,1,2] },
  { q: "Quem o Samuel mais se inspira?", op: ["Ganley", "Free Fire", "Gacha Life", "Na mulher dele"], certas: [3] },
  { q: "Qual a religião dos dois?", op: ["Macumba", "Evangélicos", "Católicos", "Ateus"], certas: [1] },
  { q: "O que a Kauane mais odeia?", op: ["Mentira e traição", "Que roubem a comida dela (mentira, ela nem come)", "Que acordem ela enquanto dorme", "Drama"], certas: [0] },
  { q: "Qual dessas melhor define a baixinha fofinha?", op: ["Calma e uma guria tranquila", "Explosiva fofinha malvada bondosa", "Paciente, delicada e neutra", "Mãe dos gatos"], certas: [1] },
  { q: "Qual desses melhor define o Samuel?", op: ["Engraçado, introvertido e betinha", "Extrovertido, engraçado, calmo e resenhudo", "Explosivo, tirano, ditador maléfico", "Totalmente apaixonado pela garota mais linda desse universo todinho"], certas: [1,3] },
  { q: "Qual o sonho da Kauane?", op: ["Lutadora de capoeira", "Jogadora profissional de Free Fire", "Simplesmente a melhor psicóloga infantil", "Casar com o Samuel"], certas: [2,3] },
  { q: "Qual o sonho do Samuel?", op: ["Bater em quem dá em cima da muié dele", "Ser rico milionário", "Dividir a vida toda ao lado da Kauane", "Rodar bolsinha"], certas: [2] }
];

const carta = `Meu amor, eu sei que às vezes eu sou um pouco chatinho de lidar, mas é porque te amo muito, e amo passar meu tempo com você. Fiz isso não só porque quero te perturbar (talvez um pouquinho kkkkk), mas porque eu te amo MUITO, gatinha, e quero passar meu tempo com você, minha vida com você. Amo ouvir suas risadas, seu jeitinho, amo sua voz que me acalma. Você é meu porto seguro e literalmente tudo que eu precisava na minha vida todinha. Eu te amo pedacinho por pedacinho.

E sempre que achar que eu não vou estar aqui, lembre das vezes que eu sempre dei meu melhor, mesmo com a distância, pra te ajudar, pra ficar com você e que lutei por você, porque pra mim você é meu bem mais precioso que já encontrei na vida. Falta muito pouco para nos encontrarmos pessoalmente e finalmente ficarmos juntos, e quando isso acontecer a gente vai olhar pra trás e vai lembrar de tudo que a gente passou com um sorriso no rosto e com os olhos cheios de lágrimas e finalmente ver que vencemos o primeiro desafio, a distância, e que dali em diante não terá mais nada pra separar a gente fisicamente, já que o nosso amor nem o mundo todinho reunido consegue separar. Você literalmente é a pessoa que eu esperei minha vida toda, minha cara metade, a tampa da minha panela, o sorriso nos meus dias de tristeza, as lágrimas nos meus dias de alegria, o brilho que ilumina meus dias escuros, o calor que me esquenta nos dias frios, e poderia passar aqui dizendo 1000 e 1 coisas e não estaria nem perto do 1% do que você é pra mim, meu amorzinho.

Eu nunca precisei te beijar, nunca precisei sequer tocar seu rostinho pra saber que você é a mulher da minha vida. Eu quero dividir minha vida com você, não só os momentos bons, mas os ruins, os péssimos, os ótimos, todos os dias com você, porque pra mim, eu posso ter literalmente tudo, mas se eu não tiver você, eu não teria nada 🥺🫶🤍`;

const $ = (id) => document.getElementById(id);
let atual = 0;
let avaliacao = 0;
let etapaPromessa = 0;

function mostrar(id) {
  document.querySelectorAll(".screen").forEach(t => t.classList.remove("active"));
  $(id).classList.add("active");
}
function renderPergunta() {
  const p = perguntas[atual];
  $("contador").textContent = `Pergunta ${atual + 1} de ${perguntas.length}`;
  $("progresso").style.width = `${((atual + 1) / perguntas.length) * 100}%`;
  $("pergunta").textContent = p.q;
  $("pergunta-fundo").style.backgroundImage =
    `linear-gradient(135deg, rgba(80,17,38,.12), rgba(169,45,85,.08)), url("imagens/Imagem ${atual + 1}.jpg")`;
  $("aviso").textContent = "";
  $("opcoes").innerHTML = "";
  p.op.forEach((op, i) => {
    const b = document.createElement("button");
    b.className = "option";
    b.textContent = op;
    b.addEventListener("click", () => escolher(i));
    $("opcoes").appendChild(b);
  });
}
function escolher(i) {
  const certas = perguntas[atual].certas;
  if (!certas.includes(i)) {
    document.body.classList.add("wrong-flash");
    $("tela-quiz").classList.add("shake");
    $("aviso").textContent = "ERROU! Voltando tudo do começo... 🙃";
    setTimeout(() => {
      document.body.classList.remove("wrong-flash");
      $("tela-quiz").classList.remove("shake");
      atual = 0;
      renderPergunta();
    }, 850);
    return;
  }
  atual++;
  if (atual < perguntas.length) renderPergunta();
  else mostrar("tela-avaliacao");
}
$("iniciar").addEventListener("click", () => {
  const audio = $("musica");
  if (audio.getAttribute("src")) audio.play().catch(() => {});
  atual = 0; renderPergunta(); mostrar("tela-quiz");
});
document.querySelectorAll(".heart").forEach(b => b.addEventListener("click", () => {
  avaliacao = Number(b.dataset.rating);
  document.querySelectorAll(".heart").forEach(h => h.classList.toggle("selected", Number(h.dataset.rating) <= avaliacao));
}));
$("ver-carta").addEventListener("click", () => {
  $("texto-carta").textContent = carta;
  $("pergunta-promessa").classList.remove("hidden");
  $("resposta-promessa").classList.add("hidden");
  $("final-amor").classList.add("hidden");
  $("negativa").classList.add("hidden");
  etapaPromessa = 0;
  mostrar("tela-carta");
});
function resposta(sim) {
  if (!sim) {
    $("pergunta-promessa").classList.add("hidden");
    $("resposta-promessa").classList.add("hidden");
    $("final-amor").classList.add("hidden");
    $("negativa").classList.remove("hidden");
    return;
  }
  if (etapaPromessa === 0) {
    $("pergunta-promessa").classList.add("hidden");
    $("resposta-promessa").classList.remove("hidden");
    $("texto-promessa").textContent = "Promete?";
    etapaPromessa = 1;
  } else if (etapaPromessa === 1) {
    $("texto-promessa").textContent = "Mesmo mesmo, meu amor?";
    etapaPromessa = 2;
  } else {
    $("resposta-promessa").classList.add("hidden");
    $("final-amor").classList.remove("hidden");
  }
}
document.querySelectorAll("[data-answer]").forEach(b => b.addEventListener("click", () => resposta(b.dataset.answer === "yes")));
$("responder-novamente").addEventListener("click", () => {
  $("negativa").classList.add("hidden");
  $("pergunta-promessa").classList.remove("hidden");
  etapaPromessa = 0;
});
