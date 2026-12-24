function calculate(operator) {
    const firstValue = document.getElementById("first").value;
    const secondValue = document.getElementById("second").value;
    const resultElement = document.getElementById("result");

    if (firstValue === "" || secondValue === "") {
        resultElement.textContent = "Please enter both numbers.";
        return;
    }

    const a = Number(firstValue);
    const b = Number(secondValue);
    let answer;

    if (operator === "+") {
        answer = a + b;
    } else if (operator === "-") {
        answer = a - b;
    } else if (operator === "*") {
        answer = a * b;
    } else if (operator === "/") {
        if (b === 0) {
            resultElement.textContent = "Cannot divide by zero.";
            return;
        }
        answer = a / b;
    }

    resultElement.textContent = "Result: " + answer;
}
