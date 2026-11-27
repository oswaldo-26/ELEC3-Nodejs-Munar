// function for displaying the calculator result
function formatResult(operation, numbers, result) {
    return `${numbers.join(" and ")} ${operation} = ${result}`;
}

// export the function so index.js can use it
module.exports = formatResult;