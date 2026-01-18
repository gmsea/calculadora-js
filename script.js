function insert(num) {

    var resultado = document.getElementById('resultado');

    // Se tiver escrito "ERRO" ou "0", limpa antes
    if (resultado.innerHTML === "ERRO" || resultado.innerHTML === "0") {
        resultado.innerHTML = "";
    }
    resultado.innerHTML += num;

}

function clean() {

    document.getElementById('resultado').innerHTML = "0";
}

function back() {

    var resultado = document.getElementById('resultado').innerHTML;

    if (resultado === "ERRO") {
        document.getElementById('resultado').innerHTML = "0";

    } else {
        document.getElementById('resultado').innerHTML = resultado.substring(0, resultado.length - 1);
    }
}
function calcular() {
    var resultado = document.getElementById('resultado').innerHTML;

    if (resultado === "") {
        document.getElementById('resultado').innerHTML = "ERRO";
        return;
    }

    try {
        document.getElementById('resultado').innerHTML = eval(resultado);
    } catch {

        document.getElementById('resultado').innerHTML = "ERRO";

    }
}