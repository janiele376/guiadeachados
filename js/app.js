const AFF = "https://www.amazon.com.br/dp/B07LHC55HY/ref=cm_sw_r_as_gl_apa_gl_i_dl_495YDMQKDFTWRSS3CY50?linkCode=ml1&tag=guiadeachad00-20&linkId=7841995272820289ad5a37f02a3fe807";
const DISCLOSURE = "Como Associado da Amazon, eu ganho com compras qualificadas.";
const CATS = {
  casa:{n:"Casa",ic:"🏠",d:"Eletroportáteis, organização e conforto para o lar.",bg:"#f6e0b8"},
  tech:{n:"Tech",ic:"🎧",d:"Áudio, energia e acessórios para o dia a dia digital.",bg:"#f0d9c6"},
  cuidados:{n:"Cuidados Pessoais",ic:"🧴",d:"Rotina de higiene, beleza e bem-estar.",bg:"#f6d5c8"},
  dia:{n:"Dia a Dia",ic:"🎒",d:"Praticidade para trabalho, estudo e lazer.",bg:"#dfe8d3"}
};

const firebaseConfig = {
  apiKey: "AIzaSyDCQwji0BM5dk2lIgky9jtDZYZWin73s-g",
  authDomain: "guia-de-achados-1f2f9.firebaseapp.com",
  projectId: "guia-de-achados-1f2f9",
  storageBucket: "guia-de-achados-1f2f9.firebasestorage.app",
  messagingSenderId: "702032570281",
  appId: "1:702032570281:web:06853278af7ad5cd5906b8",
  measurementId: "G-CKCQMD7MM4"
};

let auth = null;
let db = null;
try{
  if(window.firebase){
    const fbApp = firebase.apps.length ? firebase.app() : firebase.initializeApp(firebaseConfig);
    auth = fbApp.auth();
    db = fbApp.firestore();
  }
}catch(e){
  console.warn("Firebase indisponível no momento:", e);
}

const POSTS = [
{
 slug:"caiu-perdeu-pais-e-filhos-como-escolher", cat:"dia", icon:"🪵", img:"img/caiu-perdeu.jpg", date:"2026-12-15", read:4,
 title:"Caiu Perdeu (Pais & Filhos): como funciona o jogo de blocos em madeira e para quem vale a pena",
 excerpt:"Veja como é a dinâmica da torre de 54 blocos em MDF, o que observar antes de comprar e dicas para jogar em grupo ou em família.",
 intro:"Jogos de equilíbrio e estratégia em blocos de madeira são clássicos fáceis de entender e costumam animar encontros em família, partidas entre amigos e momentos de lazer em casa. O Caiu Perdeu, da Pais & Filhos, segue essa proposta com 54 peças em MDF para um ou mais participantes.",
 who:"Quem procura um jogo simples de montar, sem regras longas, para brincar em família, com crianças a partir de 6 anos ou em reuniões descontraídas.",
 sections:[
  ["Como funciona a partida","Os blocos são empilhados formando uma torre. Na sua vez, você retira com cuidado uma peça de um dos níveis abaixo do topo e a posiciona no alto da torre, sem derrubar a estrutura. Quem fizer a torre cair perde a rodada."],
  ["Material, quantidade de peças e faixa etária","O conjunto conta com 54 blocos em madeira (MDF) e indicação para maiores de 6 anos, podendo ser jogado individualmente (como desafio de precisão) ou em grupo."],
  ["O que conferir antes de comprar","Observe o espaço disponível na mesa ou superfície plana onde o jogo será montado, a necessidade de supervisão com crianças menores e o cuidado para guardar todas as peças após o uso."]
 ],
 pros:["Regras diretas e fáceis de explicar","Serve para jogar sozinho ou em grupo","Estimula atenção, coordenação e calma","Ocupa pouco espaço guardado na caixa"],
 cons:["Peças podem se perder se não forem guardadas com cuidado","Exige superfície firme e plana para não tombar à toa","Por ser em MDF, evite umidade e quedas fortes"],
 tips:["Monte a torre sobre uma mesa firme e nivelada.","Empurre a peça devagar antes de puxar de vez para testar o atrito.","Guarde todos os 54 blocos na caixa logo após terminar.","Combine regras extras de diversão quando jogar com a turma."],
 picks:[["Jogo Caiu Perdeu 54 Blocos (Pais & Filhos)","Opção com 54 peças em MDF, indicada para 1 ou mais jogadores a partir de 6 anos.","Ver oferta na Amazon","https://www.amazon.com.br/dp/B07LHC55HY/ref=cm_sw_r_as_gl_apa_gl_i_dl_495YDMQKDFTWRSS3CY50?linkCode=ml1&tag=guiadeachad00-20&linkId=7841995272820289ad5a37f02a3fe807"]]
},
{
 slug:"como-escolher-air-fryer", cat:"casa", icon:"🍟", date:"2026-12-10", read:7,
 title:"Como escolher uma air fryer: capacidade, tipo de cesto e o que realmente importa",
 excerpt:"Cesto ou forno? 3 litros ou 6? Veja os critérios que fazem diferença na hora de comprar e os erros mais comuns.",
 intro:"A air fryer virou item de cozinha em muitas casas, mas os modelos variam bastante em tamanho, facilidade de limpeza e versatilidade. Este guia reúne os critérios de escolha para você comparar com calma, sem se prender só ao marketing.",
 who:"Quem quer praticidade para refeições rápidas, reduzir o uso de óleo no preparo e ter uma alternativa ao forno comum em porções pequenas e médias.",
 sections:[
  ["Capacidade: quanto você realmente precisa","Como regra geral, modelos de 2 a 4 litros atendem uma ou duas pessoas. Para três ou quatro pessoas, procure algo na faixa de 5 a 7 litros. Capacidade grande demais ocupa espaço na bancada e esquenta mais devagar; pequena demais obriga a cozinhar em etapas."],
  ["Cesto ou tipo forno","O modelo com cesto é compacto e bom para batatas, empanados e legumes. O tipo forno tem prateleiras e porta, e comporta pizzas, assados e mais itens ao mesmo tempo, mas costuma ser maior e mais pesado. Pense no que você cozinha com mais frequência."],
  ["Itens de conforto que ajudam no uso","Painel digital com predefinições, controle de temperatura preciso, cesto com revestimento antiaderente e peças que podem ir à máquina de lavar louças facilitam a rotina. Verifique também o comprimento do cabo e se há aviso sonoro ao final do preparo."]
 ],
 pros:["Preparo rápido e prático","Pouco ou nenhum óleo necessário","Esquenta rápido, sem pré-aquecimento longo","Boa para porções pequenas"],
 cons:["Ocupa espaço na bancada","Pode ressecar alguns alimentos se mal ajustada","Revestimento antiaderente exige cuidado na limpeza","Capacidade limitada em modelos pequenos"],
 tips:["Não sobrecarregue o cesto: o ar precisa circular.","Chacoalhe ou vire os alimentos na metade do tempo.","Seque bem os alimentos antes de colocar para obter mais crocância.","Limpe após cada uso para evitar acúmulo de gordura."],
 picks:[["Compacta (2 a 4 litros)","Indicada para solteiros e casais, cozinhas pequenas e uso rápido do dia a dia.","Ver opções na Amazon"],["Família (5 a 7 litros)","Para quem cozinha para mais de duas pessoas e quer menos rodadas de preparo.","Conferir oferta atual"],["Tipo forno","Para quem quer assar, gratinar e usar mais de uma prateleira.","Ver preço na Amazon"]]
},
{
 slug:"aspirador-robo-vale-a-pena", cat:"casa", icon:"🤖", date:"2026-12-07", read:8,
 title:"Aspirador robô vale a pena? Para quem faz sentido e como escolher",
 excerpt:"Navegação, mapeamento, autonomia e manutenção: o que observar antes de entregar a limpeza a um robô.",
 intro:"O aspirador robô promete manter o chão limpo sem esforço diário. Na prática, o resultado depende do tipo de piso, da quantidade de móveis e de quanto você aceita fazer de manutenção. Vamos aos critérios.",
 who:"Pessoas com pouco tempo, casas com pets que soltam pelos, e quem quer manter pisos lisos limpos de forma constante entre as faxinas completas.",
 sections:[
  ["Navegação: aleatória ou mapeada","Modelos básicos percorrem o ambiente de forma aleatória e podem demorar mais ou deixar áreas para trás. Os que mapeiam o ambiente (por sensores ou câmera) fazem trajetos organizados, permitem criar zonas e costumam cobrir melhor a casa."],
  ["Só aspira ou também passa pano","Muitos modelos têm reservatório de água com pano. Eles ajudam a tirar poeira fina de pisos duros, mas não substituem uma limpeza pesada. Atenção: evite usar a função de pano em tapetes e confira a compatibilidade com o seu piso."],
  ["Autonomia, ruído e manutenção","Veja o tempo de bateria em relação ao tamanho da casa, o nível de ruído e a facilidade de esvaziar o depósito. Escovas laterais e principais precisam de limpeza periódica, principalmente com pelos longos."]
 ],
 pros:["Limpeza regular sem esforço diário","Alcança áreas baixas, como embaixo de sofás","Agendamento e controle por aplicativo em muitos modelos","Ajuda bastante em casas com pets"],
 cons:["Pode enroscar em fios, meias e tapetes","Depósito pequeno exige esvaziar com frequência","Não substitui a faxina completa","Pode ter dificuldade com degraus e obstáculos"],
 tips:["Recolha cabos e objetos pequenos antes de iniciar.","Programe para horários em que você não está em casa.","Limpe sensores e escovas com regularidade.","Defina zonas proibidas em áreas com fios ou objetos frágeis."],
 picks:[["Básico, navegação simples","Para apartamentos pequenos, poucos móveis e uso de manutenção.","Ver opções na Amazon"],["Com mapeamento","Para casas maiores, quem quer rotas organizadas e controle por zonas.","Conferir oferta atual"],["Aspira e passa pano","Para pisos lisos e quem quer um acabamento mais completo no dia a dia.","Ver preço na Amazon"]]
},
{
 slug:"fones-bluetooth-como-escolher", cat:"tech", icon:"🎧", date:"2026-12-04", read:7,
 title:"Fones de ouvido Bluetooth: in-ear, over-ear ou esportivo? Guia de escolha",
 excerpt:"Cancelamento de ruído, bateria, microfone e conforto: como decidir o formato certo para o seu uso.",
 intro:"Existem fones para todos os usos, e o melhor é o que combina com a sua rotina. Antes de comparar modelos, vale definir onde e como você vai usar: transporte, trabalho, academia ou lazer em casa.",
 who:"Quem usa o celular para música, podcasts, chamadas e reuniões, e quer liberdade sem fios com conforto por várias horas.",
 sections:[
  ["Formatos: o que muda no uso","Fones intra-auriculares (in-ear) são compactos e bons para quem se desloca. Os over-ear (que cobrem a orelha) tendem a ser mais confortáveis para longas sessões e isolam melhor. Os esportivos têm ganchos ou aletas e resistência a suor."],
  ["Cancelamento de ruído","O cancelamento ativo (ANC) reduz ruídos constantes, como motor de ônibus e ar-condicionado. É útil em transporte e escritórios barulhentos, mas costuma aumentar o consumo de bateria e pode causar sensação de pressão em algumas pessoas."],
  ["Bateria, microfone e conexão","Confira a autonomia por carga e com o estojo, a qualidade do microfone para chamadas e a versão do Bluetooth. Se usa vários aparelhos, veja se há conexão simultânea (multiponto). Para academia, procure certificação de resistência à água e suor."]
 ],
 pros:["Liberdade de movimento sem cabos","Opções para diferentes orçamentos e usos","Cancelamento de ruído disponível em vários modelos","Compatíveis com a maioria dos celulares e computadores"],
 cons:["Dependem de bateria","Pode haver pequeno atraso em jogos e vídeos","Fones pequenos são fáceis de perder","Qualidade de chamada varia muito entre modelos"],
 tips:["Teste os encaixes de silicone e escolha o tamanho certo para vedar bem.","Evite volume alto por longos períodos para proteger a audição.","Mantenha o firmware atualizado pelo aplicativo do fabricante.","Limpe as pontas e o estojo com um pano levemente úmido."],
 picks:[["In-ear para o dia a dia","Compactos, ótimos para transporte e uso casual.","Ver opções na Amazon"],["Over-ear com cancelamento de ruído","Para foco, viagens e longas sessões de escuta.","Conferir oferta atual"],["Esportivo resistente a suor","Para treinos e corridas, com encaixe firme.","Ver preço na Amazon"]]
},
{
 slug:"power-bank-e-carregadores", cat:"tech", icon:"🔋", date:"2026-12-01", read:6,
 title:"Power bank e carregador rápido: capacidade, potência e segurança",
 excerpt:"Como ler mAh, watts e padrões de carregamento sem cair em confusão (e sem comprar acessório que não serve).",
 intro:"Carregadores e baterias portáteis parecem todos iguais, mas a diferença aparece na velocidade, na compatibilidade e na segurança. Entender três números básicos já evita a maioria das compras erradas.",
 who:"Quem passa o dia fora de casa, viaja com frequência ou quer carregar celular, fones e tablet com mais rapidez.",
 sections:[
  ["Capacidade (mAh) na prática","Uma bateria de 10.000 mAh costuma carregar um celular comum de uma a duas vezes, considerando perdas na conversão. Para notebooks e uso prolongado, procure capacidades maiores e saída com potência adequada."],
  ["Potência (W) e padrões","Verifique os watts da saída e o padrão aceito, como USB-C Power Delivery. O aparelho precisa ser compatível para aproveitar a carga rápida. Um carregador potente não acelera um celular que não suporta aquela potência, mas também não o danifica se for de qualidade."],
  ["Cabos e segurança","O cabo importa: cabos finos ou de baixa qualidade limitam a velocidade. Prefira produtos com proteções contra sobrecarga, superaquecimento e curto-circuito, e que informem certificações. Em viagens aéreas, observe o limite de capacidade permitido pela companhia."]
 ],
 pros:["Energia extra fora de casa","Carga rápida economiza tempo","Um mesmo acessório atende vários aparelhos","Portáteis e fáceis de levar na bolsa"],
 cons:["Capacidades maiores pesam mais","Cabos ruins limitam o desempenho","Compatibilidade varia por aparelho","Baterias perdem capacidade com o tempo"],
 tips:["Compre o cabo certo para a potência que você quer usar.","Evite deixar o power bank em locais muito quentes.","Recarregue o power bank antes de viagens.","Pare de usar qualquer acessório que esquente demais ou inche."],
 picks:[["Power bank compacto","Para o dia a dia e emergências com o celular.","Ver opções na Amazon"],["Carregador de parede USB-C","Para carregar celular e fones com mais rapidez em casa.","Conferir oferta atual"],["Power bank de alta capacidade","Para viagens longas e vários aparelhos.","Ver preço na Amazon"]]
},
{
 slug:"barbeador-eletrico-guia", cat:"cuidados", icon:"🪒", date:"2026-11-27", read:6,
 title:"Barbeador elétrico: rotativo ou lâmina? Como escolher para o seu tipo de pele",
 excerpt:"Diferenças entre os sistemas, uso a seco ou molhado e cuidados para evitar irritação.",
 intro:"Escolher um barbeador elétrico depende do seu tipo de barba, da sensibilidade da pele e da rotina. Entenda as diferenças entre os sistemas antes de decidir.",
 who:"Quem busca barbear de forma rápida, sem espuma obrigatória, e tem pele sensível ou pouca paciência para o barbear tradicional.",
 sections:[
  ["Rotativo ou de lâminas (foil)","Os rotativos têm cabeças circulares que acompanham os contornos do rosto e lidam bem com barba de vários dias. Os de lâmina (foil) fazem um corte mais próximo em barbas curtas e tendem a ser indicados para quem faz a barba com frequência."],
  ["Seco, molhado ou ambos","Modelos para uso com água permitem barbear com espuma ou gel e facilitam a limpeza. Para pele sensível, o uso com gel pode ser mais confortável, mas o desempenho depende do modelo e deve seguir as instruções do fabricante."],
  ["Bateria, acabamento e manutenção","Veja o tempo de carga, se funciona conectado à tomada, se há base de limpeza e a disponibilidade de peças de reposição. Lâminas e telas precisam ser trocadas periodicamente para manter o desempenho."]
 ],
 pros:["Barbear rápido e prático","Menos risco de cortes","Bom para pele sensível em muitos casos","Fácil de levar em viagens"],
 cons:["Pode exigir adaptação nas primeiras semanas","Peças de reposição geram custo ao longo do tempo","Corte pode ser menos rente que a lâmina tradicional","Pode irritar se usado sem cuidado"],
 tips:["Faça a barba com a pele limpa e seca (ou conforme o modelo).","Esvazie e limpe o aparelho após cada uso.","Substitua lâminas ou telas conforme orientação do fabricante.","Se houver irritação persistente, procure orientação de um dermatologista."],
 picks:[["Rotativo","Para barbas mais densas e rostos com contornos variados.","Ver opções na Amazon"],["Foil (lâmina)","Para barbear frequente e acabamento mais rente.","Conferir oferta atual"],["Uso a seco e molhado","Para quem quer flexibilidade e limpeza facilitada.","Ver preço na Amazon"]]
},
{
 slug:"garrafa-termica-guia", cat:"dia", icon:"🥤", date:"2026-11-22", read:5,
 title:"Garrafa térmica: aço inox, tampa e capacidade para o dia a dia",
 excerpt:"Quanto tempo mantém a temperatura? Vazamento? Limpeza? Os critérios que valem a pena comparar.",
 intro:"Uma boa garrafa térmica acompanha trabalho, academia e viagens por anos. As diferenças estão no material, no sistema de vedação e na facilidade de limpeza, e são esses pontos que merecem sua atenção.",
 who:"Quem quer manter bebidas geladas ou quentes por várias horas, reduzir o uso de descartáveis e ter hidratação sempre à mão.",
 sections:[
  ["Material e isolamento","O aço inoxidável com parede dupla e isolamento a vácuo é o padrão para manter a temperatura por mais tempo. Verifique se o material é indicado para contato com alimentos e se a tampa também isola bem."],
  ["Tampa, vedação e bocal","Tampas com trava e anel de vedação reduzem vazamentos. Bocal largo facilita colocar gelo e limpar; bico dosador é prático para beber andando. Confira se a tampa é desmontável para higienização."],
  ["Capacidade e formato","Garrafas de 500 ml cabem em porta-copos e bolsas pequenas. As de 1 litro ou mais servem para jornadas longas. Confira o diâmetro se você quer que caiba no porta-copos do carro ou da mochila."]
 ],
 pros:["Mantém a temperatura por muitas horas","Durável e reutilizável","Reduz o uso de descartáveis","Serve para bebidas quentes e frias"],
 cons:["Pode ser mais pesada que garrafas comuns","Amassa se cair de altura","Exige limpeza cuidadosa da tampa","Modelos grandes podem não caber em porta-copos"],
 tips:["Pré-resfrie ou pré-aqueça com água antes de encher.","Evite bebidas gaseificadas em garrafas que não sejam indicadas para isso.","Lave a tampa e a vedação separadamente.","Deixe secar aberta para evitar cheiro."],
 picks:[["Garrafa de 500 ml","Para a bolsa, o escritório e o porta-copos do carro.","Ver opções na Amazon"],["Garrafa de 1 litro","Para treinos, viagens e longas jornadas.","Conferir oferta atual"],["Garrafa com bico dosador","Para quem bebe em movimento e quer praticidade.","Ver preço na Amazon"]]
}
];

let ALL_POSTS = [...POSTS];
const app = document.getElementById("app");
const fmt = d => new Date(d+"T12:00:00").toLocaleDateString("pt-BR",{day:"2-digit",month:"long",year:"numeric"});
const esc = s => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const cta = (t, url) => `<a class="btn" href="${esc(url || AFF)}" target="_blank" rel="nofollow sponsored noopener">${esc(t)}</a>`;
const disc = () => `<p class="disclosure">⚠️ Aviso de afiliado: ${DISCLOSURE}</p>`;

function card(p){
  const c = CATS[p.cat] || CATS.dia;
  const media = p.img
    ? `<img src="${esc(p.img)}" alt="${esc(p.title)}" style="width:100%;height:100%;object-fit:cover">`
    : p.icon;
  return `<div class="card"><div class="thumb" style="background:${c.bg};overflow:hidden">${media}</div>
  <div class="body"><span class="tag">${c.n}</span><h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p>
  <span class="meta">${fmt(p.date)} · ${p.read} min de leitura</span>
  <a class="btn alt" href="#/guia/${p.slug}">Ler guia</a></div></div>`;
}

function home(){
  const latest = [...ALL_POSTS].sort((a,b)=>b.date.localeCompare(a.date));
  app.innerHTML = `
  <section class="hero"><div class="wrap">
    <h1>Achados úteis, escolhidos com critério.</h1>
    <p>Guias de compra e comparativos para casa, tecnologia, cuidados pessoais e dia a dia. Explicamos o que observar antes de comprar, sem enrolação.</p>
    <a class="btn" href="#/guias">Ver todos os guias</a>
  </div></section>
  <section class="blk"><div class="wrap">${disc()}
    <h2 class="sec">Categorias</h2>
    <div class="cats">${Object.entries(CATS).map(([k,c])=>`<a class="cat" href="#/guias?cat=${k}"><div class="ic">${c.ic}</div><h3>${c.n}</h3><p>${c.d}</p></a>`).join("")}</div>
  </div></section>
  <section class="blk"><div class="wrap">
    <h2 class="sec">Destaques</h2>
    <div class="grid">${latest.slice(0,3).map(card).join("")}</div>
  </div></section>
  <section class="blk"><div class="wrap">
    <h2 class="sec">Últimos guias publicados</h2>
    <div class="grid">${latest.map(card).join("")}</div>
  </div></section>`;
}

function guias(params){
  const cat = params.get("cat") || "todas";
  const q = (params.get("q")||"").trim();
  document.getElementById("q").value = q;
  const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  let list = ALL_POSTS.filter(p => cat==="todas" || p.cat===cat);
  if(q){
    const n = norm(q);
    list = list.filter(p => norm([p.title,p.excerpt,p.intro,(p.sections||[]).map(s=>s.join(" ")).join(" ")].join(" ")).includes(n));
  }
  const chip = (k,l) => `<a class="chip ${cat===k?"on":""}" href="#/guias?cat=${k}${q?"&q="+encodeURIComponent(q):""}" style="text-decoration:none">${l}</a>`;
  app.innerHTML = `<section class="blk"><div class="wrap">
    <h2 class="sec">Guias e Reviews</h2>${disc()}
    <div class="filters">${chip("todas","Todas")}${Object.entries(CATS).map(([k,c])=>chip(k,c.n)).join("")}</div>
    ${q?`<p class="meta">Resultados para “${esc(q)}”: ${list.length}</p>`:""}
    ${list.length?`<div class="grid">${list.map(card).join("")}</div>`:`<div class="empty">Nenhum guia encontrado. Tente outra palavra ou categoria.</div>`}
  </div></section>`;
}

function post(slug){
  const p = ALL_POSTS.find(x=>x.slug===slug);
  if(!p){ app.innerHTML=`<div class="wrap"><div class="empty" style="margin-top:30px">Guia não encontrado. <a href="#/guias">Voltar aos guias</a></div></div>`; return; }
  const c = CATS[p.cat] || CATS.dia;
  document.title = p.title + " | Guia de Achados";
  const rel = ALL_POSTS.filter(x=>x.cat===p.cat && x.slug!==p.slug).concat(ALL_POSTS.filter(x=>x.cat!==p.cat && x.slug!==p.slug)).slice(0,2);
  app.innerHTML = `<div class="wrap"><article class="post">
    ${disc()}
    <span class="tag">${c.n}</span>
    <h1>${esc(p.title)}</h1>
    <p class="meta">Publicado em ${fmt(p.date)} · ${p.read} min de leitura</p>
    ${p.img ? `<img src="${esc(p.img)}" alt="${esc(p.title)}" style="width:100%;max-height:380px;object-fit:cover;border-radius:12px;margin:16px 0">` : ""}
    <p class="lead">${esc(p.intro)}</p>
    <h2>Para quem é indicado</h2><p>${esc(p.who)}</p>
    ${(p.sections||[]).map(s=>`<h2>${esc(s[0])}</h2><p>${esc(s[1])}</p>`).join("")}
    <h2>Prós e contras</h2>
    <div class="pc"><div class="pros"><h4>👍 Prós</h4><ul>${(p.pros||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
    <div class="cons"><h4>👎 Contras</h4><ul>${(p.cons||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div></div>
    <h2>Dicas de uso</h2><ul>${(p.tips||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
    <h2>Opções para conferir</h2>
    <p class="note">Valores, ofertas e disponibilidade mudam com frequência. Confira sempre as informações atualizadas na página do produto.</p>
    ${(p.picks||[]).map(k=>`<div class="pick"><h3>${esc(k[0])}</h3><p>${esc(k[1])}</p>${cta(k[2], k[3])}</div>`).join("")}
    <p class="note">${DISCLOSURE} Os links acima são links de afiliado: se você comprar por eles, podemos receber uma comissão, sem custo adicional para você.</p>
  </article>
  <h2 class="sec" style="max-width:820px;margin:0 auto 14px">Continue lendo</h2>
  <div class="grid" style="max-width:820px;margin:0 auto">${rel.map(card).join("")}</div></div>`;
}

function sobre(){
  app.innerHTML = `<div class="wrap"><div class="legal">
  <h1>Sobre Nós</h1>
  <p>O <strong>Guia de Achados</strong> é um portal de curadoria e guias de compra criado por <strong>Janiele Nascimento</strong> para ajudar você a decidir melhor antes de comprar. Nosso foco: achados úteis, tecnologia, casa, cuidados pessoais e itens para o dia a dia.</p>
  <h2>Como funciona a nossa curadoria</h2>
  <p>Cada guia parte de uma pergunta simples: o que a pessoa precisa saber para escolher bem? Pesquisamos especificações, critérios técnicos e pontos de atenção comuns da categoria, e organizamos tudo em linguagem clara, com prós, contras, para quem o produto é indicado e dicas de uso.</p>
  <p>Nossa curadoria é <strong>independente</strong>: nenhuma marca paga para aparecer ou para influenciar o conteúdo editorial. Quando um guia cita um tipo de produto, a escolha segue o critério de utilidade para o leitor.</p>
  <h2>Como ganhamos dinheiro</h2>
  <p>Participamos do Programa de Associados da Amazon. ${DISCLOSURE} Isso significa que, ao comprar por meio de nossos links, podemos receber uma pequena comissão, sem nenhum custo adicional para você. Esse modelo mantém o site no ar, e nossas recomendações não dependem dele.</p>
  <h2>Preços e disponibilidade</h2>
  <p>Não exibimos preços aqui porque eles mudam o tempo todo. Use os botões “Ver preço na Amazon” para conferir valor, frete, estoque e condições atualizados na página do produto.</p>
  <h2>Contato</h2>
  <p>Sugestões, correções ou dúvidas: <strong>janiele.nascimento.2426@gmail.com</strong>. TikTok: <strong>@guiadeachados_4</strong>.</p>
  </div></div>`;
}

function privacidade(){
  app.innerHTML = `<div class="wrap"><div class="legal">
  <h1>Política de Privacidade</h1>
  <p class="meta">Última atualização: dezembro de 2026</p>
  <p>Esta política explica como o Guia de Achados trata dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, LGPD).</p>
  <h2>1. Quem é o controlador</h2>
  <p>Controlador: <strong>Janiele Nascimento</strong>. Contato do encarregado/titular: <strong>janiele.nascimento.2426@gmail.com</strong>.</p>
  <h2>2. Dados que podemos coletar</h2>
  <p>Dados de navegação (endereço IP, tipo de navegador e dispositivo, páginas acessadas, data e hora) e dados que você fornecer voluntariamente, como ao entrar em contato conosco por e-mail.</p>
  <h2>3. Finalidades e bases legais</h2>
  <p>Utilizamos os dados para operar e melhorar o site, medir audiência, garantir a segurança e responder mensagens. As bases legais incluem o legítimo interesse, o consentimento (quando aplicável, como em cookies não essenciais) e o cumprimento de obrigações legais.</p>
  <h2>4. Cookies</h2>
  <p>Cookies são pequenos arquivos armazenados no seu navegador. Podemos usar cookies essenciais (funcionamento do site e lembrar sua escolha sobre este aviso), cookies de desempenho e análise, e cookies de terceiros inseridos por parceiros, como a Amazon, quando você clica em links de afiliados. Você pode bloquear ou apagar cookies nas configurações do navegador, mas algumas funções podem ser afetadas.</p>
  <h2>5. Links de afiliados e Amazon</h2>
  <p>${DISCLOSURE} Ao clicar em um link de afiliado, você é direcionado ao site da Amazon, que possui sua própria política de privacidade e de cookies. A Amazon pode identificar que o acesso partiu do nosso site para fins de atribuição de comissão. Não temos acesso aos seus dados de compra, login ou pagamento na Amazon.</p>
  <h2>6. Compartilhamento</h2>
  <p>Não vendemos seus dados. Podemos compartilhá-los com prestadores de serviço (hospedagem e análise de audiência) e autoridades, quando exigido por lei.</p>
  <h2>7. Armazenamento e segurança</h2>
  <p>Mantemos os dados pelo tempo necessário para as finalidades descritas ou conforme exigido por lei, e adotamos medidas técnicas e administrativas razoáveis para protegê-los.</p>
  <h2>8. Seus direitos (LGPD, art. 18)</h2>
  <p>Você pode solicitar confirmação de tratamento, acesso, correção, anonimização, bloqueio ou eliminação, portabilidade, informação sobre compartilhamento e revogação de consentimento. Para exercer seus direitos, escreva para <strong>janiele.nascimento.2426@gmail.com</strong>. Você também pode contatar a Autoridade Nacional de Proteção de Dados (ANPD).</p>
  <h2>9. Crianças e adolescentes</h2>
  <p>O site não é direcionado a menores de 18 anos e não coleta intencionalmente dados deles.</p>
  <h2>10. Alterações</h2>
  <p>Podemos atualizar esta política. A data da última atualização estará sempre indicada no topo desta página.</p>
  </div></div>`;
}

function termos(){
  app.innerHTML = `<div class="wrap"><div class="legal">
  <h1>Termos de Uso</h1>
  <p class="meta">Última atualização: dezembro de 2026</p>
  <h2>1. Aceitação</h2>
  <p>Ao acessar o Guia de Achados, você concorda com estes Termos de Uso e com a nossa <a href="#/privacidade">Política de Privacidade</a>. Se não concordar, não utilize o site.</p>
  <h2>2. Natureza do conteúdo</h2>
  <p>O site oferece conteúdo informativo e editorial (guias, comparativos e dicas). As informações têm caráter geral e não substituem orientação profissional, especialmente em temas de saúde, pele e segurança. Em caso de dúvida ou irritação, procure um profissional qualificado.</p>
  <h2>3. Links de afiliados e divulgação</h2>
  <p>${DISCLOSURE} O Guia de Achados participa do Programa de Associados da Amazon, um programa de publicidade que permite ganhar comissões ao direcionar usuários ao site da Amazon. Os links de afiliado são identificados e não alteram o valor pago por você.</p>
  <h2>4. Preços, ofertas e disponibilidade</h2>
  <p>Não divulgamos preços. Valores, promoções, frete, estoque e especificações são definidos pela Amazon ou pelos vendedores e podem mudar a qualquer momento. A compra é realizada integralmente no site da Amazon, que é responsável por pagamento, entrega, garantia e atendimento. O Guia de Achados não é parte dessa transação.</p>
  <h2>5. Independência</h2>
  <p>Este site não é operado, patrocinado ou endossado pela Amazon. Amazon e outras marcas citadas pertencem aos seus titulares e são mencionadas apenas para identificação.</p>
  <h2>6. Propriedade intelectual</h2>
  <p>Os textos, a estrutura e o design do site são protegidos por direitos autorais. É proibida a reprodução total ou parcial sem autorização, salvo citações breves com indicação da fonte.</p>
  <h2>7. Limitação de responsabilidade</h2>
  <p>Fazemos o possível para manter o conteúdo correto e atualizado, mas não garantimos ausência de erros. Não nos responsabilizamos por decisões de compra tomadas com base no conteúdo nem por conteúdo e políticas de sites de terceiros.</p>
  <h2>8. Uso adequado</h2>
  <p>Você concorda em não usar o site para fins ilícitos, tentar comprometer sua segurança ou coletar dados de forma automatizada sem autorização.</p>
  <h2>9. Alterações e lei aplicável</h2>
  <p>Podemos alterar estes termos a qualquer momento. Estes termos são regidos pelas leis da República Federativa do Brasil. Contato: <strong>janiele.nascimento.2426@gmail.com</strong>.</p>
  </div></div>`;
}

function admin(){
  if(!auth || !db){
    app.innerHTML = `<div class="wrap"><div class="legal"><h1>Área de Admin</h1><p>Firebase não inicializado. Verifique os scripts no <code>index.html</code>.</p></div></div>`;
    return;
  }
  const user = auth.currentUser;
  if(!user){
    app.innerHTML = `<div class="wrap"><div class="legal">
      <h1>Área de Admin — Guia de Achados</h1>
      <p>Entre com seu e-mail e senha cadastrados no Firebase Authentication para gerenciar reviews e links de afiliado.</p>
      <form id="adm-login" style="display:grid;gap:12px;max-width:420px;margin-top:16px">
        <input id="adm-email" type="email" value="janiele.nascimento.2426@gmail.com" placeholder="Seu e-mail" required style="padding:10px;border-radius:8px;border:1px solid #ccc">
        <input id="adm-pass" type="password" placeholder="Sua senha" required style="padding:10px;border-radius:8px;border:1px solid #ccc">
        <button class="btn" type="submit">Entrar no painel</button>
      </form>
      <p id="adm-err" class="note" style="color:#b91c1c"></p>
    </div></div>`;
    document.getElementById("adm-login").onsubmit = async e => {
      e.preventDefault();
      try{
        await auth.signInWithEmailAndPassword(
          document.getElementById("adm-email").value.trim(),
          document.getElementById("adm-pass").value
        );
        admin();
      }catch(err){
        document.getElementById("adm-err").textContent = "Falha no login: " + err.message;
      }
    };
    return;
  }

  app.innerHTML = `<div class="wrap"><div class="legal">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
      <h1>Painel de Admin</h1>
      <button class="btn alt" id="adm-logout">Sair</button>
    </div>
    <p class="note">Logada como: <strong>${esc(user.email)}</strong>. Evite colocar preços fixos em R$ nos textos.</p>

    <h2>Novo Review</h2>
    <form id="adm-post-form" style="display:grid;gap:12px;margin-top:12px">
      <input id="p-title" placeholder="Título do guia / produto" required style="padding:10px;border-radius:8px;border:1px solid #ccc">
      <input id="p-slug" placeholder="Slug da URL (ex: mini-mixer-portatil)" required style="padding:10px;border-radius:8px;border:1px solid #ccc">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px">
        <select id="p-cat" style="padding:10px;border-radius:8px;border:1px solid #ccc">
          <option value="casa">Casa</option>
          <option value="tech">Tech</option>
          <option value="cuidados">Cuidados Pessoais</option>
          <option value="dia">Dia a Dia</option>
        </select>
        <input id="p-icon" placeholder="Emoji (ex: 🥤)" value="✨" style="padding:10px;border-radius:8px;border:1px solid #ccc">
        <input id="p-read" type="number" min="1" value="5" placeholder="Min. leitura" style="padding:10px;border-radius:8px;border:1px solid #ccc">
      </div>
      <input id="p-img" placeholder="Caminho ou URL da imagem (ex: img/caiu-perdeu.jpg ou https://...)" style="padding:10px;border-radius:8px;border:1px solid #ccc">
      <textarea id="p-excerpt" rows="2" placeholder="Resumo curto para o card" required style="padding:10px;border-radius:8px;border:1px solid #ccc"></textarea>
      <textarea id="p-intro" rows="3" placeholder="Introdução do review" required style="padding:10px;border-radius:8px;border:1px solid #ccc"></textarea>
      <textarea id="p-who" rows="2" placeholder="Para quem é indicado" required style="padding:10px;border-radius:8px;border:1px solid #ccc"></textarea>
      <input id="p-pick-title" placeholder="Nome da opção na Amazon" required style="padding:10px;border-radius:8px;border:1px solid #ccc">
      <input id="p-pick-desc" placeholder="Descrição curta da opção" required style="padding:10px;border-radius:8px;border:1px solid #ccc">
      <input id="p-pick-url" type="url" placeholder="Link de afiliado da Amazon (https://www.amazon.com.br/...)" required style="padding:10px;border-radius:8px;border:1px solid #ccc">
      <button class="btn" type="submit">Publicar guia</button>
    </form>

    <h2 style="margin-top:28px">Guias no Firestore</h2>
    <div id="adm-list" style="display:grid;gap:10px;margin-top:12px"></div>
  </div></div>`;

  document.getElementById("adm-logout").onclick = async () => {
    await auth.signOut();
    admin();
  };

  document.getElementById("adm-post-form").onsubmit = async e => {
    e.preventDefault();
    const data = {
      title: document.getElementById("p-title").value.trim(),
      slug: document.getElementById("p-slug").value.trim(),
      cat: document.getElementById("p-cat").value,
      icon: document.getElementById("p-icon").value.trim() || "✨",
      read: Number(document.getElementById("p-read").value) || 5,
      img: document.getElementById("p-img").value.trim(),
      date: new Date().toISOString().slice(0, 10),
      excerpt: document.getElementById("p-excerpt").value.trim(),
      intro: document.getElementById("p-intro").value.trim(),
      who: document.getElementById("p-who").value.trim(),
      sections: [["O que observar antes de comprar", "Confira especificações, dimensões, avaliações e condições diretamente na página do produto antes de fechar o pedido."]],
      pros: ["Prático para o dia a dia", "Fácil de encontrar na Amazon"],
      cons: ["Disponibilidade e condições variam conforme o vendedor"],
      tips: ["Confira as informações atualizadas antes da compra."],
      picks: [[
        document.getElementById("p-pick-title").value.trim(),
        document.getElementById("p-pick-desc").value.trim(),
        "Ver oferta na Amazon",
        document.getElementById("p-pick-url").value.trim()
      ]]
    };
    await db.collection("posts").add(data);
    await loadPostsFromCloud();
    alert("Guia publicado no Firestore!");
    admin();
  };

  const listEl = document.getElementById("adm-list");
  listEl.innerHTML = ALL_POSTS.map(p => `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px;border:1px solid #e5e7eb;border-radius:10px">
      <div>
        <strong>${esc(p.title)}</strong><br>
        <span class="meta">${esc(p.cat)} · #/guia/${esc(p.slug)}</span>
      </div>
      ${p.id ? `<button class="btn alt" data-del="${p.id}">Excluir</button>` : `<span class="meta">Padrão</span>`}
    </div>
  `).join("");

  listEl.querySelectorAll("[data-del]").forEach(btn => {
    btn.onclick = async () => {
      if(confirm("Excluir este guia do Firestore?")){
        await db.collection("posts").doc(btn.dataset.del).delete();
        await loadPostsFromCloud();
        admin();
      }
    };
  });
}

async function loadPostsFromCloud(){
  if(!db) return;
  try{
    const snap = await db.collection("posts").orderBy("date", "desc").get();
    if(!snap.empty){
      const cloudPosts = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const cloudSlugs = new Set(cloudPosts.map(p => p.slug));
      ALL_POSTS = [...cloudPosts, ...POSTS.filter(p => !cloudSlugs.has(p.slug))];
      route();
    }
  }catch(err){
    console.warn("Mantendo guias locais:", err);
  }
}

function route(){
  document.title = "Guia de Achados | Curadoria de achados úteis, tech e casa";
  const raw = location.hash.replace(/^#/,"") || "/";
  const [path,qs] = raw.split("?");
  const params = new URLSearchParams(qs||"");
  let key = "home";
  if(path==="/guias"){ key="guias"; guias(params); }
  else if(path.startsWith("/guia/")){ key="guias"; post(path.slice(6)); }
  else if(path==="/sobre"){ key="sobre"; sobre(); }
  else if(path==="/privacidade"){ key=""; privacidade(); }
  else if(path==="/termos"){ key=""; termos(); }
  else if(path==="/admin"){ key=""; admin(); }
  else home();
  document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.dataset.r===key));
  window.scrollTo(0,0);
}

window.addEventListener("hashchange",route);
document.getElementById("sform").addEventListener("submit",e=>{
  e.preventDefault();
  const q = document.getElementById("q").value.trim();
  location.hash = "#/guias" + (q?"?q="+encodeURIComponent(q):"");
});
document.getElementById("yr").textContent = new Date().getFullYear();

try{
  if(!localStorage.getItem("ga_cookie_ok")) document.getElementById("cookie").style.display="flex";
}catch(e){ document.getElementById("cookie").style.display="flex"; }
document.getElementById("ck-ok").onclick = ()=>{
  try{localStorage.setItem("ga_cookie_ok","1");}catch(e){}
  document.getElementById("cookie").style.display="none";
};

if(auth){
  auth.onAuthStateChanged(() => {
    if((location.hash || "").startsWith("#/admin")) admin();
  });
}

route();
loadPostsFromCloud();