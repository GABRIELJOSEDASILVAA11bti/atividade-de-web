function somar(event) {

    event.preventDefault()

    const numero1 = document.querySelector("#numero-1").ValueAsNumber
    const numero2 = document.querySelector("#numero-2").ValueAsNumber

    const soma = numero1 + numero2

    paragrafoResultado = document.querySelector("#resultado")
    paragrafoResultado.innerHTML = 'Soma: ${soma}'
}