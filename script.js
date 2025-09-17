var a = 5
var b = 5
var c = "User"
var d

console.log(a * c);
console.log(typeof (a *c));
console.log(typeof (c));
console.log(d);
console.log(a > b);
console.log(a === b);


const calculator = prompt("введите сумму");

sum = Number(calculator)

if(isNaN(calculator) || calculator < 0) {
    console.log('ошибка: введите коректное число')
} else {
    let discount = 0;

    if (sum >= 1000 && sum <5000) {
        discount = 5;
    }else if (sum < 5000 && sum < 10000) {
        discount = 10;
    } else if (sum > 10000 ) {
        discount = 15;
    }

    let finalsum = sum -(sum * discount / 100);

    finalsum = finalsum.toFixed(2);


    console.log('Сумма покупки:' + sum)
    console.log('Скидка:' + discount)
    console.log('итоговая сумма ' +finalsum)
}
