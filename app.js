//Robit//

const inputOne = document.querySelector(".input");
const btn = document.querySelector(".btn");

const regExp = /^\d+/g

btn.onclick = () => {
    if (inputOne.value !== "") {
        const numbers = inputOne.value.match(/\d+/g);
        if (numbers) {
            const result = numbers.map(Number);
            console.log(result);
        }
    } else {
        console.log("Заполните поле ввода")
        return;
    }
}

//Robit//

const number = document.querySelector(".numberF");

let numberFib = 0;
let numberFi = 1

const timerOne = setInterval(() => {
    let numberF = numberFib + numberFi;
    numberFib = numberFi;
    numberFi = numberF;
    console.log(numberF);
        
    if (numberF === 144) {
        clearInterval(timerOne);
        let numberF = 0;
    }
}, 1000);

//Robit//

const get = async () => {
    try {
        const response = await fetch("https://fakestoreapi.com/products")
        const data = await response.json();
        console.log(data); 
        data.forEach(element => {
            console.log(element.id, element.title);
        });
            
    } catch (error) {
        console.log(error);
        
    }
}

//Robit//

get();

const buttons = document.querySelectorAll("button")

const red = document.querySelector("#one");
const blue = document.querySelector("#two");
const green = document.querySelector("#three");
const black = document.querySelector("#four");
const white = document.querySelector("#five");

red.onclick = () => {
    document.querySelector("html").style.backgroundColor = "red"
}
blue.onclick = () => {
    document.querySelector("html").style.backgroundColor = "blue"
}
green.onclick = () => {
    document.querySelector("html").style.backgroundColor = "green"
}
black.onclick = () => {
    document.querySelector("html").style.backgroundColor = "black"
}
white.onclick = () => {
    document.querySelector("html").style.backgroundColor = "white"
}


// buttons.forEach = () => {
//     buttons.target.tagName = ("button")
//     console.log(buttons);
    
// }

//ROBIT//

const box = document.querySelector(".box");
const boxBtn = document.querySelector(".btn-box");

function show() {
    box.style.display = "block"
}

function hide() {
    box.style.display = "none"
}

let isRunning = true

boxBtn.addEventListener("click", function work() {
    if (isRunning){
        hide();
    } else {
        show();
    }
        isRunning = !isRunning
    console.log("click1");  

})

let numberMSec = 0;

const time = document.querySelector(".number");

const timerTwo = setInterval(() => {
    numberMSec++
    time.innerHTML = numberMSec;
    if (numberMSec === 100) {
        clearInterval(timerTwo)
        let numberMSec = 0;
    }
}, 1);

const getTwo = async () => {
    const respense = await fetch("../data.json")
    const data = await respense.json()
    console.log(data);
    
}

getTwo()