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
            ${valor}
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


/*
OBJETO DE ESTUDO
const form = document.querySelector('form')
const input = document.querySelector('input')


form.onsubmit = (event) => {
    event.preventDefault();

}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = input.value

    console.log(value)
})*/
/*
//keydown - quando uma tecla é precionada (captura tudo que foi teclado, incluindo CTRL, SHIFT, e etc).

// input.addEventListener('keydown', (event) => {
//     console.log(event.key)
// })

//keypress - quando uma tecla é precionada, mas captura apenas os caracteres (letras, números, e etc).

// input.addEventListener('keypress', (event) => {
//     console.log(event.key)
// })

input.addEventListener('input', () => {
    const value = input.value

    const regex = /\D+/g

    //Retorna o padrão encontado na string, ou null caso não encontre nada.
    //console.log(value.match(regex))


})*/


