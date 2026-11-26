const form = document.querySelector('#form-cep');
const cepInput = document.querySelector('#cep');
const statusText = document.querySelector('#status');
const resultado = document.querySelector('#resultado');
const botao = form.querySelector('button');

async function buscarCep(cep) {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    if (!resposta.ok) {
        throw new Error('Não foi possível consultar o CEP.');
    }

    const dados = await resposta.json();

    if (dados.erro) {
        throw new Error('CEP não encontrado.');
    }

    document.querySelector('#cep-resultado').textContent = dados.cep;
    document.querySelector('#rua').textContent = dados.logradouro || 'Não informado';
    document.querySelector('#bairro').textContent = dados.bairro || 'Não informado';
    document.querySelector('#cidade').textContent = dados.localidade;
    document.querySelector('#estado').textContent = dados.uf;
    document.querySelector('#ddd').textContent = dados.ddd || 'Não informado';

    resultado.hidden = false;
}

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const cep = cepInput.value.trim().replace('-', '');
    resultado.hidden = true;

    if (!/^\d{8}$/.test(cep)) {
        statusText.textContent = 'Digite um CEP com 8 números.';
        return;
    }

    botao.disabled = true;
    statusText.textContent = 'Buscando endereço...';

    try {
        await buscarCep(cep);
        statusText.textContent = '';
    } catch (error) {
        statusText.textContent = error.message;
    } finally {
        botao.disabled = false;
    }
});