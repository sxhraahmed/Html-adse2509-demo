// JS file to demonstrate a simple calculator using switch-case
 
function calculate() {
    const num1 = parseFloat(document.getElementById('txtFirstNum').value);
    const num2 = parseFloat(document.getElementById('txtSecondNum').value);
    const operation = document.getElementById('txtsltOperation').value;
 
    // Handle empty inputs
    if (isNaN(num1) || isNaN(num2)) {
        alert("Please enter valid numbers in both fields.");
        return;
    }
 
    if (operation === "") {
        alert("Please select an operation.");
        return;
    }
 
    let result = "";
 
    switch (operation) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num2 !== 0 ? num1 / num2 : "Cannot divide by 0";
            break;
        case "%":
            result = num1 % num2;
            break;
        case "^":
            result = num1 ** num2;
            break;
        default:
            result = "Invalid operation";
            break;
    }
 
    document.getElementById('txtAnswer').value = result;
}
 
 