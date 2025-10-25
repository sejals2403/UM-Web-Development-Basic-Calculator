let display = document.getElementById('display');
let currentInput = '';

function appendNumber(number) {
  currentInput += number;
  display.value = currentInput;
}

function appendOperator(operator) {
  if (currentInput === '') return;
  const lastChar = currentInput[currentInput.length - 1];
  if (['+', '-', '*', '/'].includes(lastChar)) return; 
  currentInput += operator;
  display.value = currentInput;
}

function appendDot() {
  const lastNumber = currentInput.split(/[\+\-\*\/]/).pop();
  if (lastNumber.includes('.')) return; 
  currentInput += '.';
  display.value = currentInput;
}

function clearDisplay() {
  currentInput = '';
  display.value = '';
}

function deleteLast() {
  currentInput = currentInput.slice(0, -1);
  display.value = currentInput;
}

function calculateResult() {
  try {
    let result = eval(currentInput);
    if (!isFinite(result)) throw new Error("Math Error");
    display.value = result;
    currentInput = result.toString();
  } catch (error) {
    display.value = 'Error';
    currentInput = '';
  }
}

document.addEventListener('keydown', (e) => {
  if (!isNaN(e.key)) appendNumber(e.key);
  else if (['+', '-', '*', '/'].includes(e.key)) appendOperator(e.key);
  else if (e.key === '.') appendDot();
  else if (e.key === 'Enter') calculateResult();
  else if (e.key === 'Backspace') deleteLast();
  else if (e.key === 'Escape') clearDisplay();
});
