function buscarRegioes() {
    try {
        const regioes = document.querySelector("#regioes");
        fetch("https://servicodados.ibge.gov.br/api/v1/localidades/regioes?orderBy=nome")
            .then(resposta => resposta.json())
            .then(jsonRegioes => {
                jsonRegioes.map(regiao => {
                    regioes.innerHTML += `<option value="${regiao.id}">${regiao.nome}</option>`;
                })
            })
    } catch (error) {
        console.log(error.message);
    }
}

buscarRegioes();

function buscarEstados(idDaRegiao) {
    try {
        const estados = document.querySelector("#estados");
        fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/regioes/${idDaRegiao}/estados?orderBy=nome`)
            .then(resposta => resposta.json())
            .then(jsonEstados => {
                estados.innerHTML = "";
                jsonEstados.map(estado => {
                    estados.innerHTML += `<option value="${estado.id}">${estado.sigla}</option>`;
                })
            })
    } catch (error) {
        console.log(error.message);
    }
}

function buscarCidades(idDoEstado) {
    try {
        const cidades = document.querySelector("#cidades");
        fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${idDoEstado}/municipios`)
            .then(resposta => resposta.json())
            .then(jsonCidades => {
                cidades.innerHTML = "";
                jsonCidades.map(cidade => {
                    cidades.innerHTML += `<option value="${cidade.id}">${cidade.nome}</option>`;
                })
            })
    } catch (error) {
        console.log(error.message);
    }
}