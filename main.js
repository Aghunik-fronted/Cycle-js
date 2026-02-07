let start = +prompt('Введите начальное число:');
let end = +prompt('Введите конечное число:');
let total = 0;

let actualStart = Math.min(start, end);
let actualEnd = Math.max(start, end);

for (let i = actualStart; i <= actualEnd; i++) {
  total += i;
}
alert('Сумма: ' + total);


let a = +prompt('Введите первое число:');
let b = +prompt('Введите второе число:');

while (b !== 0) {
    let c = b;
    b = a % b; 
    a = c;
}
alert('Общий делитель: ' + a);


let number = +prompt('Введите целое число для поиска делителей:');
let result = 'Делители числа ' + number + ':\n';

let i = 1;

do {
    if (number % i === 0) {
        result += i + ' '; 
    }
    i++;
} while (i <= number);
alert(result);


let input = prompt('Введите число:');
let count = 0;

for (let i = 0; i < input.length; i++) {
    if (input[i] >= '0' && input[i] <= '9') {
        count++;
    }
}
alert('Количество цифр: ' + count + '.');