const nomes = ["Gustavo", "Nicolas", "Bruna", "Rafael", "Isabela", "Paolla", "Leonardo", "Caio"];

usuariosTotal = nomes.length; // Pega a quantidade de nomes da lista.

// Retorna uma mensagem pro admin informando usuários totais.
console.log(`Olá, admin. Você tem ${usuariosTotal} usuários no seu sistema. \n `);

/* function boasVindas(nome, index, array) {
    console.log(`Olá, ${nome}. Seja bem-vindo(a)!`);
}
nomes.forEach(boasVindas);
*/

// Para cada nome na lista nomes[], digite "Olá, seja bem vindo!"
nomes.forEach((nome) => {
    console.log(`Olá, ${nome}. Seja bem-vindo(a)!`);
});