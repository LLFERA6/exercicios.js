let aura = 999
  if( aura >= 500){ 
  console.log('voce tem muita aura')
} else {
    console.log('voce nao tem aura')
}


//for = sabe quantas vezes vai reprtir
//while = repete enquanto a condiçao  for verdadeira
//forshearch = percorrer um array (lita)

for(let i = 1; i <= 10; i++){
    console.log(i);
}
for(let i2 = 10; i2 >= 1; i2--) {
    console.log(i2);
}
for( let par = 0; par <=10; par++) {
    if(par % 2 === 0) {
        console.log(par)

    }
        
}
// tabuada do 3
for(tabuada = 1; tabuada <= 10; tabuada++){
    console.log(' 3 x ' + tabuada + ' = ' +  (3 * tabuada) )
}
//somar numeros com o for
for(soma = 1; soma <=15; soma++){
    soma += soma;  
}
console.log(soma);


