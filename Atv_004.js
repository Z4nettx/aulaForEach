// Lista de produtos de uma loja de roupas.

const roupas = ['Camisa preta', 'Calça Jeans', 'Camisa do São Paulo', 'Shorts', 'Pijama'];

roupas.forEach((roupa, indice, lista) => {
    console.log(`Nome do produto: "${roupa};\nPosição no pedido ${indice};\nItens em estoque: ${lista}. \n`); // .join(" - ")

});