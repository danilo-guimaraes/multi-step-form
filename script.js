const txtMensal = document.querySelector('#txt-mensal');
const txtAnual = document.querySelector('#txt-anual');
const planoMensal = document.querySelector('#escolha-mensal');
const planoAnual = document.querySelector('#escolha-anual');

const botaonextM = document.querySelector('#next-mensal');
const botaonextA = document.querySelector('#next-years');

function atualizarPlano(isYearly) {
    if (isYearly) {
        txtMensal.classList.remove('text-blue-600', 'font-bold', 'font-extrabold');
        txtMensal.classList.add('text-gray-400', 'font-normal');
        txtAnual.classList.remove('text-gray-400', 'font-normal');
        txtAnual.classList.add('text-blue-600', 'font-extrabold');

        planoMensal.classList.add('hidden');
        planoMensal.classList.remove('grid');
        planoAnual.classList.remove('hidden');
        planoAnual.classList.add('grid');

        botaonextM.classList.add('hidden');
        botaonextA.classList.remove('hidden');
    } else {
        txtAnual.classList.remove('text-blue-600', 'font-bold', 'font-extrabold');
        txtAnual.classList.add('text-gray-400', 'font-normal');
        txtMensal.classList.remove('text-gray-400', 'font-normal');
        txtMensal.classList.add('text-blue-600', 'font-extrabold');

        planoMensal.classList.remove('hidden');
        planoMensal.classList.add('grid');
        planoAnual.classList.add('hidden');
        planoAnual.classList.remove('grid');

        botaonextM.classList.remove('hidden');
        botaonextA.classList.add('hidden');
    }
}

function selecionarPlano(cardClicado) {
    const todosOsCards = document.querySelectorAll('#escolha-mensal > div');
    todosOsCards.forEach(card => {
        card.classList.remove('border-blue-950');
        card.classList.add('border-gray-200');
    });
    cardClicado.classList.remove('border-gray-200');
    cardClicado.classList.add('border-blue-950');
}

function selecionarPlanoY(cardClicado) {
    const todosOsCards2 = document.querySelectorAll('#escolha-anual > div');
    todosOsCards2.forEach(card => {
        card.classList.remove('border-blue-950');
        card.classList.add('border-gray-200');
    });
    cardClicado.classList.remove('border-gray-200');
    cardClicado.classList.add('border-blue-950');
}
