const inputName = document.querySelector('.input-name');
const tabelaPessoas = document.querySelector('.name-list');
const tabelaResultado = document.querySelector('.result-list');

const nomes = [];


const sortearAmigo = () => {
 const sorteado = nomes[Math.floor(Math.random() * nomes.length)];
 tabelaResultado.textContent = `Nome sorteado foi ${sorteado}`;
}

const adicionarAmigo = ()  => {
    nomes.push(inputName.value);
    tabelaPessoas.textContent = nomes;
}

