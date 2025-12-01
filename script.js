let display = document.getElementById("display");

function appendValue(val) {
    display.value += val;
}

// clear display
function clearDisplay() {
    display.value = "";
}

// delete one character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// calculate result
function calculate() {
    if (display.value) {
        try {
            display.value = eval(display.value);
        } catch {
            display.value = "Error";
        }
    }
}

/* BONUS: Keyboard Support */
document.addEventListener("keydown", (e) => {
    if (!isNaN(e.key) || "+-*/.".includes(e.key)) {
        appendValue(e.key);
    }
    if (e.key === "Enter") calculate();
    if (e.key === "Backspace") deleteLast();
    if (e.key === "Escape") clearDisplay();
});
