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

let myName = 'Gianluca Ciliberti'
console.log(myName.includes('B')); //se b nella stringa è scritta in minuscolo, restituisce false.

console.log(myName.indexOf('Cil'));//restituisce solo la prima posizione
console.log(myName.slice(6, 10)); //restituisce da valore 6 a 9

const myNameArray = myName.split(' '); // se lo split è ' ', separa le singole parole, se '' separa ogni lettera.
console.log(myNameArray);

let myNameJoined = myNameArray.join().replaceAll(',' , ' ');
console.log(myNameJoined);

const today = new Date();
console.log(today);
console.log(today.getDate());

const myBirthDay = new Date(2001, 0, 27); //i mesi sono 0 based, gennaio è 0, fabbraio 1 e cosi via.
console.log(myBirthDay);

//MATH
console.log(Math.max(3,7,1,15))

// Math.floor arrotonda per difetto, Math.ceil arrotonda per eccesso
//Math.round arrotonda correttamente all'intero più vicino

//Math.random() ritorna un numero decimale casuale fra 0 e 1
let myCasualNumber = Math.floor(Math.random() * 11); //calcola da 0 e 10
// let myCasualNumber = math.floor(math.random()*10)+1; calcola da 1 a 10
console.log(myCasualNumber);