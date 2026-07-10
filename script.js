const screen = document.querySelector(".expression");
const buttons = document.querySelectorAll(".btn");
const historyButton = document.querySelector(".history");
const historyPanel = document.querySelector(".history-panel");
const historyList = document.querySelector(".history-list");
const closeHistory = document.querySelector(".close-history");

const operators = ["+", "-", "×", "÷"];
let showingResult = false;
const history = [];

// ---------------- Buttons ----------------

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        if (button.classList.contains("control")) {
            handleControl(button);
            return;
        }

        if (button.classList.contains("number")) {
            handleNumber(button);
            return;
        }

        if (button.classList.contains("operator")) {
            handleOperator(button);
            return;
        }

        if (button.classList.contains("decimal")) {
            handleDecimal(button);
            return;
        }

        if (button.classList.contains("modifier")) {
            handleModifier(button);
            return;
        }

    });

    // Double-click only for AC button
    if (button.classList.contains("ac")) {

        button.addEventListener("dblclick", () => {

            screen.textContent = "0";
            showingResult = false;

        });

    }

});

// ---------------- History ----------------

historyButton.addEventListener("click", () => {

    historyPanel.classList.toggle("show");
    printHistory();

});

closeHistory.addEventListener("click", () => {

    historyPanel.classList.remove("show");

});

// ---------------- Control ----------------

function handleControl(button) {

    if (button.textContent === "AC") {

        // If displaying a result, clear everything
        if (showingResult) {

            screen.textContent = "0";
            showingResult = false;
            return;

        }

        // Normal backspace
        if (screen.textContent.length > 1) {

            screen.textContent = screen.textContent.substring(
                0,
                screen.textContent.length - 1
            );

        } else {

            screen.textContent = "0";

        }

        return;

    }

    if (button.textContent === "=") {

        let expression = screen.textContent;
        const originalExpression = expression;

        const lastChar = expression[expression.length - 1];

        if (operators.includes(lastChar)) {
            return;
        }

        expression = expression.replaceAll("×", "*");
        expression = expression.replaceAll("÷", "/");

        const result = eval(expression);

        history.push({

            expression: originalExpression,
            result: result,
            timestamp: Date.now()

        });

        console.log(history);

        screen.textContent = result;
        showingResult = true;

    }

}

// ---------------- Numbers ----------------

function handleNumber(button) {

    if (showingResult) {

        screen.textContent = button.textContent;
        showingResult = false;
        return;

    }

    if (screen.textContent === "0") {

        screen.textContent = button.textContent;

    } else {

        screen.textContent += button.textContent;

    }

}

// ---------------- Operators ----------------

function handleOperator(button) {

    if (showingResult) {
        showingResult = false;
    }

    if (screen.textContent === "0") {
        return;
    }

    const lastChar = screen.textContent[screen.textContent.length - 1];

    if (operators.includes(lastChar)) {

        screen.textContent = screen.textContent.substring(
            0,
            screen.textContent.length - 1
        );

        screen.textContent += button.textContent;
        return;

    }

    screen.textContent += button.textContent;

}

// ---------------- Decimal ----------------

function handleDecimal(button) {

    const expression = screen.textContent;

    const currentNumber = expression.split(/[+\-×÷]/).pop();

    if (currentNumber.includes(".")) {
        return;
    }

    const lastChar = expression[expression.length - 1];

    if (expression === "0") {

        screen.textContent = "0.";
        return;

    }

    if (operators.includes(lastChar)) {

        screen.textContent += "0.";
        return;

    }

    screen.textContent += ".";

}

// ---------------- Modifier ----------------

function handleModifier(button) {

    // TODO:
    // Handle +/-
    // Handle %

}

// ---------------- Print History ----------------

function printHistory() {

    historyList.innerHTML = "";

    history.forEach((item) => {

        const row = document.createElement("div");

        row.classList.add("history-item");

        row.innerHTML = `
            <span>${item.expression}</span>
            <span>= ${item.result}</span>
        `;

        historyList.appendChild(row);

    });

}