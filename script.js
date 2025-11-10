// Get the display element
const display = document.getElementById('display');

// Variables to store calculator state
let currentInput = '0';
let previousInput = '';
let operator = '';
let shouldResetDisplay = false;

// Initialize display
updateDisplay();

// Function to update the display
function updateDisplay() {
    display.value = currentInput;
}

// Function to append a number to the display
function appendNumber(number) {
    // If display should be reset (after equals), start fresh
    if (shouldResetDisplay) {
        currentInput = number;
        shouldResetDisplay = false;
    } else {
        // If current input is '0', replace it, otherwise append
        if (currentInput === '0') {
            currentInput = number;
        } else {
            currentInput += number;
        }
    }
    updateDisplay();
}

// Function to append a decimal point
function appendDecimal() {
    if (shouldResetDisplay) {
        currentInput = '0.';
        shouldResetDisplay = false;
    } else if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    updateDisplay();
}

// Function to append an operator
function appendOperator(op) {
    // If there's a previous calculation, calculate it first
    if (previousInput && operator && !shouldResetDisplay) {
        calculate();
    }
    
    // Store the current input and operator
    previousInput = currentInput;
    operator = op;
    shouldResetDisplay = true;
}

// Function to perform calculation
function calculate() {
    if (!previousInput || !operator) {
        return;
    }
    
    // Convert inputs to numbers
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    let result = 0;
    
    // Perform the operation based on operator
    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '−':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            if (current === 0) {
                alert('Cannot divide by zero!');
                clearDisplay();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    
    // Format result to avoid floating point errors
    result = Math.round(result * 100000000) / 100000000;
    
    // Update display with result
    currentInput = result.toString();
    previousInput = '';
    operator = '';
    shouldResetDisplay = true;
    updateDisplay();
}

// Function to clear everything
function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operator = '';
    shouldResetDisplay = false;
    updateDisplay();
}

// Function to clear entry (current input only)
function clearEntry() {
    currentInput = '0';
    updateDisplay();
}

// Function to delete last character
function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Number keys (0-9)
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    }
    // Decimal point
    else if (key === '.' || key === ',') {
        appendDecimal();
    }
    // Operators
    else if (key === '+') {
        appendOperator('+');
    }
    else if (key === '-') {
        appendOperator('−');
    }
    else if (key === '*') {
        appendOperator('×');
    }
    else if (key === '/') {
        event.preventDefault(); // Prevent browser search
        appendOperator('÷');
    }
    // Equals or Enter
    else if (key === '=' || key === 'Enter') {
        event.preventDefault();
        calculate();
    }
    // Clear (Escape or Delete)
    else if (key === 'Escape' || key === 'Delete') {
        clearDisplay();
    }
    // Backspace
    else if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    }
});

