const dados = {
  "publicos": [
    {
      "id": 1,
      "titulo": "Crianças",
      "descricao": "Trilhas lúdicas, oficinas na terra e muito contato com a fauna local.",
      "conteudo": "Uma montanha de escalada para crianças de 8 a 12 anos de idade estimulando a atividade física, além de oficinas de plantio de mudas e trilhas curtas com monitores especializados.",
      "idade_recomendada": "8 a 12 anos", 
      "duracao": "4 horas", 
      "destaque": true,
      "img": "assets/img/criancas.jpg",
      "fotos_vinculadas": [
        { "titulo": "Oficina de Plantio", "imagem": "assets/img/plantio.png" },
        { "titulo": "Parede de Escalada", "imagem": "assets/img/escalada.png" }
      ]
    },
    {
      "id": 2,
      "titulo": "Família",
      "descricao": "Áreas de piquenique, caminhadas guiadas leves e momentos para desconectar.",
      "conteudo": "Espaços amplos e seguros com mesas de piquenique, churrasqueiras e acesso a trilhas de baixa dificuldade. Ideal para passar o dia inteiro conectado com a natureza em Nova Lima e com quem você ama.",
      "idade_recomendada": "Livre",
      "duracao": "Dia todo",
      "destaque": true,
      "img": "assets/img/familia.jpg",
      "fotos_vinculadas": [
        { "titulo": "Área de Piquenique", "imagem": "assets/img/piquenique.png" },
        { "titulo": "Trilha Leve", "imagem": "assets/img/trilha_leve.png" }
      ]
    },
    {
      "id": 3,
      "titulo": "Adultos",
      "descricao": "Trilhas noturnas, percursos de alta intensidade e shows inesquecíveis.",
      "conteudo": "Para os mais aventureiros, oferecemos trilhas de nível avançado com vistas panorâmicas da região. À noite, nosso anfiteatro natural recebe shows acústicos, meditação guiada e eventos gastronômicos.",
      "idade_recomendada": "Maiores de 18 anos",
      "duracao": "Noturno",
      "destaque": false,
      "img": "assets/img/adultos.jpg",
      "fotos_vinculadas": [
        { "titulo": "Trilha Noturna", "imagem": "assets/img/trilha_noturna.png" },
        { "titulo": "Anfiteatro", "imagem": "assets/img/anfiteatro.png" }
      ]
    }
  ]
};

const conteudoCards = document.querySelector(".grid-artigos");
const conteudoSlider = document.querySelector(".slider-container"); 

function carregarPrincipal() {
  if (!conteudoCards) return; 

  let htmlCards = "";
  let htmlSlider = "";

  dados.publicos.forEach(item => {
    htmlCards += `
      <article class="card">
          <img src="${item.img}" alt="${item.titulo}" class="card-img">
          <h3>${item.titulo}</h3>
          <p>${item.descricao}</p>
          <a href="detalhes.html?id=${item.id}" class="btn-detalhes">Ver detalhes</a>
      </article>
    `;

    if (item.destaque) {
      htmlSlider += `
        <div class="slide">
          <img src="${item.img}" alt="${item.titulo}">
          <div class="slide-info">
             <h2>${item.titulo}</h2>
             <p>${item.descricao}</p>
          </div>
        </div>
      `;
    }
  });

  conteudoCards.innerHTML = htmlCards;
  if(conteudoSlider) conteudoSlider.innerHTML = htmlSlider;
}

const containerDetalhes = document.querySelector(".detalhe-container");

function carregarDetalhes() {
  if (!containerDetalhes) return; 

  const parametros = new URLSearchParams(window.location.search);
  const idSelecionado = parametros.get("id");

  const itemEncontrado = dados.publicos.find(item => item.id == idSelecionado);

  if (itemEncontrado) {
    let detalheHTML = `
      <div class="info-principal">
        <img src="${itemEncontrado.img}" alt="${itemEncontrado.titulo}" class="img-detalhe">
        <h2>${itemEncontrado.titulo}</h2>
        <ul class="lista-infos">
           <li><strong>Idade Recomendada:</strong> ${itemEncontrado.idade_recomendada}</li>
           <li><strong>Duração:</strong> ${itemEncontrado.duracao}</li>
        </ul>
        <p>${itemEncontrado.conteudo}</p>
      </div>
    `;

    detalheHTML += `<h3 class="titulo-fotos">Fotos Vinculadas</h3><div class="galeria-fotos">`;
    
    itemEncontrado.fotos_vinculadas.forEach(foto => {
       detalheHTML += `
         <div class="foto-secundaria">
            <img src="${foto.imagem}" alt="${foto.titulo}">
            <p>${foto.titulo}</p>
         </div>
       `;
    });
    
    detalheHTML += `</div>`; 

    containerDetalhes.innerHTML = detalheHTML;
  } else {
    containerDetalhes.innerHTML = "<p>Item não encontrado.</p>";
  }
}

carregarPrincipal();
carregarDetalhes();