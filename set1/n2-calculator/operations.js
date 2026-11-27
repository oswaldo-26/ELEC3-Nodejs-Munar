// addition
function add(a, b) {
    return a + b;
}

// subtraction
function subtract(a, b) {
    return a - b;
}

// multiplication
function multiply(a, b) {
    return a * b;
}

// division
function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero.");
    }

    return a / b;
}

// average
function average(numbers) {
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }

    return total / numbers.length;
}

// export the functions
module.exports = {
    add,
    subtract,
    multiply,
    divide,
    average
};