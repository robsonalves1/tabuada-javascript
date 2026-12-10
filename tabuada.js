const form = document.getElementById("number-form");
const numberInput = document.getElementById("number-input");
const operationSelect = document.getElementById("operation-select");
const resultList = document.getElementById("result-list");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const number = numberInput.valueAsNumber;
    const operation = operationSelect.value;
    let start = operation === "/" ? 1 : 0;
    resultList.textContent = "";

    for (let i = start; i <= 10; i++) {
        const li = document.createElement("li");
        let result = 0;

        switch (operation) {
            case "+":
                result = number + i;
                break;
            case "-":
                result = number - i;
                break;
            case "*":
                result = number * i;
                break;
            case "/":
                result = number / i;
                break;
        }

        if (!Number.isInteger(result)) {
            result = result.toFixed(2);
        }

        li.textContent = `${number} ${operation} ${i} = ${result}`;
        resultList.appendChild(li);
    }
});