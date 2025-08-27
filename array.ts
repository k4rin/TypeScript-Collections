// Escreva um programa para criar uma Collection Array de Objetos do tipo string. 
// O programa deverá solicitar ao usuário, que ele digite via teclado 5 cores e 
// deverá adicioná-las individualmente no Array. Em seguida, faça o que se pede:
// Mostre na tela todas as cores adicionadas. 
// Mostre na tela todas as cores adicionadas, ordenadas em ordem crescente.

import leia = require('readline-sync');

let listaCores: Array<string> = new Array<string>();
let cores: string;

for(let i=0 ; i<5; i++){
    cores = leia.question("Digite uma cor: ");
    listaCores.push(cores);
}

console.log("\nCores cadastradas:");

for(let i = 0; i < listaCores.length; i++){
    console.log(listaCores[i]);
}

console.log("\nCores cadastradas em ordem crescente:");

for(let i = 0; i < listaCores.length; i++){
    listaCores.sort();
    console.log(listaCores[i]);
}
