const intelectuais = [
    {
        id: 1,
        nome: "Machado de Assis",
        imagem: "https://ui-avatars.com/api/?name=Machado+de+Assis&background=0a0a0d&color=a78bfa&size=256&bold=true",
        perguntas: [
            "Qual romance de Machado de Assis é narrado por um morto — uma inovação radical para a literatura da época?",
            "Machado de Assis foi o fundador e primeiro presidente de qual instituição literária brasileira?",
            "Em qual romance Machado explora a dúvida sobre uma possível traição da esposa Capitu, um dos maiores mistérios da literatura brasileira?"
        ]
    },
    {
        id: 2,
        nome: "Albert Einstein",
        imagem: "https://ui-avatars.com/api/?name=Albert+Einstein&background=0a0a0d&color=a78bfa&size=256&bold=true",
        perguntas: [
            "Einstein ganhou o Prêmio Nobel de Física em 1921, mas não foi pela Teoria da Relatividade. Por qual descoberta ele foi premiado?",
            "Antes de ficar famoso, Einstein trabalhava num escritório de patentes em qual país?",
            "Em 1952, Einstein recusou o convite para se tornar presidente de qual país?"
        ]
    },
    {
        id: 3,
        nome: "Karl Marx",
        imagem: "https://ui-avatars.com/api/?name=Karl+Marx&background=0a0a0d&color=a78bfa&size=256&bold=true",
        perguntas: [
            "Karl Marx escreveu o Manifesto Comunista (1848) em parceria com qual outro pensador alemão?",
            "Marx viveu boa parte da vida exilado em qual cidade europeia, onde escreveu grande parte de 'O Capital'?",
            "Segundo o materialismo histórico de Marx, o que é o principal motor das transformações na sociedade?"
        ]
    },
    {
        id: 4,
        nome: "Napoleão Bonaparte",
        imagem: "https://ui-avatars.com/api/?name=Napole%C3%A3o+Bonaparte&background=0a0a0d&color=a78bfa&size=256&bold=true",
        perguntas: [
            "Napoleão nasceu em qual ilha, que havia se tornado território francês pouco antes do seu nascimento?",
            "Durante sua coroação como imperador, em 1804, o que Napoleão fez em vez de deixar o Papa coroá-lo?",
            "Napoleão foi derrotado definitivamente em qual batalha, travada em 1815?"
        ]
    },
    {
        id: 5,
        nome: "Nikola Tesla",
        imagem: "https://ui-avatars.com/api/?name=Nikola+Tesla&background=0a0a0d&color=a78bfa&size=256&bold=true",
        perguntas: [
            "Tesla teve uma rivalidade histórica com Thomas Edison, conhecida como 'Guerra das Correntes'. Qual tipo de corrente elétrica Tesla defendia?",
            "Tesla nasceu num território que hoje faz parte de qual país europeu?",
            "Apesar de centenas de patentes registradas, como Tesla passou os últimos anos de vida em termos financeiros?"
        ]
    }
];
const botaoSortear = document.getElementById('botao-sortear');
const areaResultado = document.getElementById('area-resultado');

function sortearIntelectual() {

    const indiceAleatorio = Math.floor(Math.random() * intelectuais.length);
    const personagemSorteado = intelectuais[indiceAleatorio];
    botaoSortear.style.display = 'none';
  
    areaResultado.innerHTML = `
        <div class="resultado__conteudo">
            <img
                src="${personagemSorteado.imagem}"
                alt="Retrato de ${personagemSorteado.nome}"
                class="resultado__foto"
            >
            <h2 class="resultado__nome">${personagemSorteado.nome}</h2>
            <ul class="resultado__perguntas">
                ${personagemSorteado.perguntas.map(pergunta => `<li>${pergunta}</li>`).join('')}
            </ul>
        </div>
    `;
}

botaoSortear.addEventListener('click', sortearIntelectual);
