let n1 = Number(prompt("Ingresa el primer número:"));
let n2 = Number(prompt("Ingresa el segundo número:"));
let n3 = Number(prompt("Ingresa el tercer número:"));


if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
    console.log("Error: debes ingresar números");
} else {

    
    if (n1 === n2 && n2 === n3) {
        console.log("Los números son iguales:", n1, n2, n3);
    } else {

        let mayor, medio, menor;

        
        if (n1 >= n2 && n1 >= n3) {
            mayor = n1;
            if (n2 >= n3) {
                medio = n2;
                menor = n3;
            } else {
                medio = n3;
                menor = n2;
            }
        } else if (n2 >= n1 && n2 >= n3) {
            mayor = n2;
            if (n1 >= n3) {
                medio = n1;
                menor = n3;
            } else {
                medio = n3;
                menor = n1;
            }
        } else {
            mayor = n3;
            if (n1 >= n2) {
                medio = n1;
                menor = n2;
            } else {
                medio = n2;
                menor = n1;
            }
        }

        
        console.log("De mayor a menor:", mayor, medio, menor);
        console.log("De menor a mayor:", menor, medio, mayor);
    }
}