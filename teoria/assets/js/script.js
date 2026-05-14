function sum() {
    let a = 2;
    let b = 3;
    return a + b;
}
console.log(sum());

function newSum() {
    let a = 5;
    return a + sum();
}

console.log(newSum());

const moltiplicazione = function (num1, num2) {//PARAMETRI
    return num1 * num2;
}
console.log(moltiplicazione(3, 5));
console.log(moltiplicazione(8, 4));
console.log(moltiplicazione('Pippo', 6));


//Piccolo flusso di programma

const regard = function (name = 'Non so chi salutare') {
    print(name);
}

const checkError = function (name) {
    if (name === 'Non so chi salutare') {
        return false;
    } else {
        return true;
    };
}
const print = function (name) {
    if (checkError(name)) {
        document.getElementById('saluta').textContent += name;
    } else {
        document.getElementById('saluta').textContent = name;
    }
};

regard();

const listElements = document.querySelectorAll('#firstList li');
console.log(listElements);

const colorElements = function () {
    for (let i = 0; i < listElements.length; i++) {
        listElements[i].style.color= 'red';
    }
}
colorElements();

//Closure 
function creaContatore() {
    let count = 0;
    let increment = 1;
    return function () {
        count++;
        increment = increment * 2;
        return `il valore di count è ${count}, il valore di increment è ${increment}`
    }
}

const contatore = creaContatore();
const count = document.querySelector('#count');

for (let i = 0; i < 8; i++) {
    count.innerHTML += `<li> ${contatore()} </li>`;
}

