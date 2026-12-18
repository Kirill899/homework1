//Задача 1

const calculateFinalPrice = (basePrice, discountPercent, taxRate) => {
    const result = basePrice-basePrice * discountPercent / 100;
    const finalPrice = result + result * taxRate;
    return finalPrice;
    
}
console.log(calculateFinalPrice(100, 10, 0.2));


//Задача 2

const checkCode = (code, attempt) =>{
    if(code === "7777" || code === "1234" && attempt > 3 ){
        return "Открыто";
    } else {
        return "Закрыто"
    }
}

console.log(checkCode("7777"));

//Задача 3

const getTimeOfDay = (time) =>{
    if(time >= 0 && time <= 5 ){
       return "Ночь";
    } else if (time >= 6 && time <= 11 ){
       return "Утро";
    }else if (time >= 12 && time <= 17 ){
       return "День";
    }else if (time >= 18 && time <= 23 ){
       return "Вечер";
    } else {
        return "Некорректное время"
    }

}

console.log(getTimeOfDay(7));

//Задача 4

function findFirstEven(start, end){
    for(let i = start; i<=end; i++){
        if(i % 2 === 0){
           return i;
        } 
    } 
        return "Четных чисел нет";
    
}
console.log(findFirstEven(11,11));

