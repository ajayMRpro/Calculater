let ac = document.getElementById('clear');
let del = document.getElementById('delete');
let equal = document.getElementById('equals');
let input = document.getElementById('result');

let devide = document.getElementById('divide');
let multiply = document.getElementById('multiply');
let minus = document.getElementById('minus');
let plus = document.getElementById('plus');
let reminder = document.getElementById('reminder');

let one = document.getElementById('one');
let two = document.getElementById('two');
let three = document.getElementById('three');
let four = document.getElementById('four');
let five = document.getElementById('five');
let six = document.getElementById('six');
let seven = document.getElementById('seven');
let eight = document.getElementById('eight');
let nine = document.getElementById('nine');
let zero = document.getElementById('zero');
let dot = document.getElementById('decimal');

ac.onclick = () => {
    input.value = '';
}

del.onclick = () => {
    input.value = input.value.slice(0, -1);
}

equal.onclick = () => {
    input.value = eval(input.value);
}

devide.onclick = () => {
    input.value += '/';
}

reminder.onclick = () => {
    input.value += '%';
}

multiply.onclick = () => {
    input.value += '*';
}

minus.onclick = () => {
    input.value += '-';
}

plus.onclick = () => {
    input.value += '+';
}

one.onclick = () => {
    input.value += '1';
}

two.onclick = () => {
    input.value += '2';
}

three.onclick = () => {
    input.value += '3';
}   
four.onclick = () => {
    input.value += '4';
}

five.onclick = () => {
    input.value += '5';
}

six.onclick = () => {
    input.value += '6';
}

seven.onclick = () => {
    input.value += '7';
}

eight.onclick = () => {
    input.value += '8';
}

nine.onclick = () => {
    input.value += '9';
}

zero.onclick = () => {
    input.value += '0';
}   

dot.onclick = () => {
    input.value += '.';
}