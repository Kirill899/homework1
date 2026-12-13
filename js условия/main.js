//Задание 1

const number = 8;

if(number % 2 === 0){
    console.log(number);
}

//Задание 2

const age = 18;

const discount = age < 18 ? 10 : age > 18 && age <=65 ? 20 : age > 65 ? 20 : 30;
console.log(discount);

//Задание 3

const userName = 'admin' ;
const password = '123456';

if ((userName === "admin" || userName === "user" ) && password==="123456" ){
    console.log("Доступ разрешен");
} else { 
    console.log("Доступ запрещен");
}




