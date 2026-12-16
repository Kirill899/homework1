//Задание 1

for(let i = 1; i<=20; i++){
    if(i % 4 === 1){
        console.log(i);
    }
}

//Задание 2

const number = +prompt("Введите число");

let factorial = 1;

for(let i = 1; i<=number; i++){
   factorial= factorial*i;

}

console.log(factorial);

//Задание 3

let board ="";

for(let i = 0; i<8; i++){
   let row = "";
   for(let j = 0; j<8; j++){
      if((i + j) % 2 === 0) row+="Ч";
      else row +="N";
   }
    board +=row + "\n";
    
}
console.log(board);
