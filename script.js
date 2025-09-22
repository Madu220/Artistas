// JSON com 5 cantores
var cantores = [
    {
        "id": 1,
        "nome": "Olivia",
        "sobrenome": "Rodrigo",
        "cidade": "Pop rock, Teen pop",
        "pais": "EUA",
        "imagem": "<img src='img/olivia.jpg' width='300px'>",
        "link": "https://store.oliviarodrigo.com"
    },
    {
        "id": 2,
        "nome": "Frank",
        "sobrenome": "Ocean",
        "cidade": "R&B alternativo, Hip hop, Soul",
        "pais": "EUA",
        "imagem": "<img src='img/frank.jpg' width='300px'>",
        "link": "https://blonded.co"
    },
    {
        "id": 3,
        "nome": "Billie",
        "sobrenome": "Eilish",
        "cidade": "Electropop, Indie pop",
        "pais": "EUA",
        "imagem": "<img src='img/billie.jpg' width='300px'>",
        "link": "https://store.billieeilish.com"
    },
    {
        "id": 4,
        "nome": "The",
        "sobrenome": "Weeknd",
        "cidade": "R&B, Pop, Synthwave",
        "pais": "Canadá",
        "imagem": "<img src='img/weeknd.jpg' width='300px'>",
        "link": "https://www.theweeknd.com"
    },
    {
        "id": 5,
        "nome": "Lana",
        "sobrenome": "Del Rey",
        "cidade": "Indie pop, Dream pop",
        "pais": "EUA",
        "imagem": "<img src='img/lana.jpg' width='300px'>",
        "link": "https://shoplanadelrey.com"
    }
]

// Função que exibe o cantor escolhido
function mostrar(id) {
    var cantor = cantores.find(c => c.id === id)

    document.getElementById('imagem').innerHTML = cantor.imagem
    document.getElementById('nome').innerHTML = "<b>Nome:</b> " + cantor.nome
    document.getElementById('sobrenome').innerHTML = "<b>Sobrenome:</b> " + cantor.sobrenome
    document.getElementById('cidade').innerHTML = "<b>Gênero:</b> " + cantor.cidade
    document.getElementById('pais').innerHTML = "<b>Origem:</b> " + cantor.pais
    document.getElementById('link').innerHTML = `<a href="${cantor.link}" target="_blank">Visite a loja/site</a>`
}
cosole.log(cantores)
