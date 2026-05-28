const display = document.getElementById('display');
const hint = document.getElementById('hint');

// Flag to track first calculation
let isFirstCalculation = true;

// Append numbers to display
function appendNumber(number) {
    display.value += number;
}

// Append operators to display
function appendOperator(operator) {
    display.value += operator;
}

// Clear the entire display
function clearDisplay() {
    display.value = '';
}

// Delete the last character
function deleteLast() {
    display.value = display.value.toString().slice(0, -1);
}

// Calculate the result
function calculate() {
    const expression = display.value;
    
    // Check if it's the first time calculating
    if (isFirstCalculation) {
        // Show special message for ANY expression
        display.value = 'MISS YOU :(';
        
        // Mark as not first anymore
        isFirstCalculation = false;
        
        // Hide hint
        hint.style.display = 'none';
    } else {
        // Normal calculation (after first use)
        try {
            // Evaluate the mathematical expression
            const result = eval(expression);
            
            // Handle division by zero or errors
            if (result === Infinity || isNaN(result)) {
                display.value = 'Error';
            } else {
                display.value = result;
            }
        } catch (error) {
            display.value = 'Error';
        }
    }
}