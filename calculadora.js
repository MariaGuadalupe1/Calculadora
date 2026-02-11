function sumar() {
    let n1 = document.getElementById("primerNumero").value;
    let n2 = document.getElementById("segundoNumero").value;

    let alerta = document.getElementById("alertaResultado");

    if (n1 === "" || n2 === "") {
        alerta.classList.add("d-none");
        alerta.innerText = "";
    } else {
       
        let suma = Number(n1) + Number(n2);

    
        alerta.innerText = "Resultado: " + suma;
        alerta.classList.remove("d-none");
    }
}