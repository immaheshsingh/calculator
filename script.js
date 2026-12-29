let firstNumber = 0;
let operator;
let secondNumber;
let shouldResetDisplay = false;
let secondNumberEntered = false;

function add(a,b){
    return a+b;
}

function subtract(a,b){
    return a-b;
}

function multiply(a,b){
    return a*b;
}

function divide(a,b){
    if(b==0){
        return "error: cannot divide by zero";
        
    }
    return a/b;
}


function operate(operator,a,b){
    switch(operator){
        case "+":
        return add(a,b)
        
        case "-":
            return subtract(a,b);

            case "*":
                return multiply(a,b);

                case "/":
                    return divide(a,b);

                     default:
                        return "unsupported operator";
    }
}


const display = document.querySelector("#display");
const numberButtons = document.querySelectorAll("[data-value]");
numberButtons.forEach(function(button){
    button.addEventListener("click",function(){
        const buttonValue = button.dataset.value;
        if (operator) {
            secondNumberEntered = true;
        }
        if(shouldResetDisplay) {
            display.textContent = buttonValue;
            shouldResetDisplay = false;
            return;
        }
        if (display.textContent === "0") {
            display.textContent = buttonValue;
        } else {
            display.textContent += buttonValue;
        }
        
    });
});


const operatorButtons = document.querySelectorAll("[data-operator]");
operatorButtons.forEach(function(operatorButton){
operatorButton.addEventListener("click",function(){
    const operatorValue = operatorButton.dataset.operator;
    firstNumber = Number(display.textContent);
    operator = operatorValue;
    display.textContent = "0"
});
})


const equalButton = document.querySelector("#equals");
equalButton.addEventListener("click",function() {
    if (!secondNumberEntered) {
        return;
    }
    if (!operator) {
        return;
    }
    secondNumber = Number(display.textContent);
    let result = operate(operator,firstNumber,secondNumber)
    display.textContent = result;
    operator = "";
    shouldResetDisplay = true;
   
});

const clearButton = document.querySelector("#clear");
clearButton.addEventListener("click",function(){
    display.textContent = "0";
    firstNumber = "";
    secondNumber = "";
    operator = "";
    shouldResetDisplay = false;
    secondNumberEntered = false;
})

const backspaceButton = document.querySelector("#backspace");
backspaceButton.addEventListener("click",function(){
    display.textContent = display.textContent.slice(0,-1);

    if (display.textContent == "" || display.textContent === "-") {
        display.textContent = "0";
    }

    shouldResetDisplay = false;
})