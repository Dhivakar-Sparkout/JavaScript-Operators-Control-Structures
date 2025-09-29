const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("Simple Calculator");
console.log("Operations: (+, -, *, /, %, **)");

readline.question("Enter the first number: ", (num1) => {
    if (isNaN(num1) || num1.trim() === "") {
        console.log("Invalid input! Please enter a valid number.");
        readline.close();
        return;

        
    }

    readline.question("Enter the operator: ", (operator) => {

        readline.question("Enter the second number: ", (num2) => {
            if (isNaN(num2) || num2.trim() === "") {
                console.log("Invalid input! Please enter a valid number.");
                readline.close();
                return;
            }

            num1 = parseFloat(num1);
            num2 = parseFloat(num2);
            let result;

            if (operator === '+') result = num1 + num2;
            else if (operator === '-') result = num1 - num2;
            else if (operator === '*') result = num1 * num2;
            else if (operator === '/') {
                result = (num2 === 0) ? "Error: Division by zero is not allowed!" : num1 / num2;
            }
            else if (operator === '%') {
                result = (num2 === 0) ? "Error: Division by zero is not allowed!" : num1 % num2;
            }
            else if (operator === '**') result = num1 ** num2;
            else result = "Invalid operator!";

            console.log("Result:", result);
            readline.close();
        });
    });
});
