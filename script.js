let display = document.getElementById("display");
let history = document.getElementById("history");
let memory = 0;

/* Add value to display */
function append(value) {
    display.value += value;
}

/* Clear display */
function clearDisplay() {
    display.value = "";
}

/* Delete last character */
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

/* Calculate result */
function calculate() {
    try {
        let result = eval(display.value);
        
        if(history){
            history.innerHTML += display.value + " = " + result + "<br>";
        }

        display.value = result;
    } catch {
        display.value = "Error";
    }
}

/* Square root */
function sqrt() {
    try{
        display.value = Math.sqrt(eval(display.value));
    }catch{
        display.value="Error";
    }
}

/* Power (x²) */
function square() {
    try{
        display.value = Math.pow(eval(display.value), 2);
    }catch{
        display.value="Error";
    }
}

/* Memory functions */
function memoryClear() {
    memory = 0;
}

function memoryRecall() {
    display.value += memory;
}

function memoryAdd() {
    memory += eval(display.value || 0);
}

function memorySubtract() {
    memory -= eval(display.value || 0);
}

/* Keyboard Support */

document.addEventListener("keydown", function(event) {

    let key = event.key;

    if(!isNaN(key) || "+-*/.%()".includes(key)){
        display.value += key;
    }

    if(key === "Enter"){
        calculate();
    }

    if(key === "Backspace"){
        deleteLast();
    }

    if(key === "Escape"){
        clearDisplay();
    }

});