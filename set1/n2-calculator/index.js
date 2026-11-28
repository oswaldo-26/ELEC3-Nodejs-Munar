// import the built-in os module
const os = require("os");

// import the custom calculator modules
const operations = require("./operations");
const formatResult = require("./formatter");

// get the operation and numbers from the command line
const operation = process.argv[2];
const numbers = process.argv.slice(3).map(Number);

// check if the user entered numbers
if (numbers.length === 0 || numbers.some(isNaN)) {
    console.log("Error: Please enter valid numbers.");
    process.exit(1);
}

// check if the selected operation is valid
if (!["add", "subtract", "multiply", "divide", "average"].includes(operation)) {
    console.log("Error: Unknown operation.");
    process.exit(1);
}

// perform the selected calculator operation
let result;

try {
    if (operation === "add") {
        result = operations.add(numbers[0], numbers[1]);

    } else if (operation === "subtract") {
        result = operations.subtract(numbers[0], numbers[1]);

    } else if (operation === "multiply") {
        result = operations.multiply(numbers[0], numbers[1]);

    } else if (operation === "divide") {
        result = operations.divide(numbers[0], numbers[1]);

    } else if (operation === "average") {
        result = operations.average(numbers);
    }

    // display the formatted result
    console.log(formatResult(operation, numbers, result));

    // display the operating system
    console.log("Operating system:", os.platform());

} catch (error) {
    // display an error message if the calculation fails
    console.log("Error:", error.message);
}