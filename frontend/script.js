
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

let firstNumber = "";
let operator = "";
let waitingForSecondNumber = false;

buttons.forEach(function(button) {
    button.addEventListener("click", async function() {
        const value = button.textContent;

        if (value === "C") {
            display.value = "";
            firstNumber = "";
            operator = "";
            waitingForSecondNumber = false;
        }
        else if (["+", "-", "×", "÷"].includes(value)) {
            firstNumber = display.value;
            operator = value === "×" ? "*" : value === "÷" ? "/" : value;
            waitingForSecondNumber = true;
        }
        else if (value === "=") {
            if (firstNumber === "" || operator === "" || display.value === "") {
                return;
            }

            const secondNumber = display.value;

            try {
                const url = `http://localhost:18080/calculate?a=${encodeURIComponent(firstNumber)}&b=${encodeURIComponent(secondNumber)}&op=${encodeURIComponent(operator)}`;

                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error(await response.text());
                }

                display.value = await response.text();

                firstNumber = "";
                operator = "";
                waitingForSecondNumber = false;
            }
            catch (error) {
                display.value = "Error: " + error.message;
            }
        }
        else {
            if (waitingForSecondNumber) {
                display.value = "";
                waitingForSecondNumber = false;
            }

            display.value += value;
        }
    });
});
