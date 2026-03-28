const button = document.getElementById('bnt');
const list = document.getElementById('list');
const input = document.getElementById('inputText');
const form = document.querySelector('form')

button.onclick = function () {
    const valor = input.value;

    if (valor !== '') {
        const novaLi = document.createElement('li');
        const novaDiv = document.createElement('div');

        novaDiv.classList = "item";

        novaDiv.innerHTML = `
            <label class="checkbox-custom">
            <input type="checkbox" />
            <span class="checkmark"></span>
            <span class="itenName">${valor}</span>
            </label>
            <span class="bin"></span>
        `

        novaLi.appendChild(novaDiv);
        list.appendChild(novaLi);

        input.value = '';
        input.focus();
    }
};

form.onsubmit = (event) => {
    event.preventDefault();
}

// Delegação de eventos para remover itens ao clicar no .bin
list.addEventListener('click', (event) => {
    if (event.target.classList.contains('bin')) {
        const item = event.target.closest('li');
        if (item) item.remove();

        // Mostrar alerta ao remover item com fade-in/fade-out
        const alerta = document.getElementById('alert');
        if (alerta) {
            alerta.classList.add('mostrar');
            setTimeout(() => {
                alerta.classList.remove('mostrar');
            }, 2000); // alerta some após 2 segundos
        }
    }
});



