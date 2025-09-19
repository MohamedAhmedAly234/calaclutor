const display = document.getElementById("display");
let currentInput = "0";
let resetNext = false;
let memory = 0; // memory register

function updateDisplay() {
  display.textContent = currentInput;
}

function clearAll() {
  currentInput = "0";
  updateDisplay();
}

function clearEntry() {
  currentInput = currentInput.slice(0, -1) || "0";
  updateDisplay();
}

function appendNumber(num) {
  if (resetNext) {
    currentInput = "";
    resetNext = false;
  }
  if (currentInput === "0" && num !== ".") {
    currentInput = num;
  } else {
    currentInput += num;
  }
  updateDisplay();
}

function appendOperator(op) {
  currentInput += op;
  resetNext = false;
  updateDisplay();
}

function appendDecimal() {
  const parts = currentInput.split(/[\+\-\*\/]/);
  if (parts[parts.length - 1].includes(".")) return;
  currentInput += ".";
  updateDisplay();
}

function calculate() {
  try {
    const result = eval(currentInput);
    if (!isFinite(result)) {
      currentInput = "Error";
    } else {
      currentInput = parseFloat(result.toFixed(10)).toString();
    }
  } catch {
    currentInput = "Error";
  }
  resetNext = true;
  updateDisplay();
}

/* ===== Memory Functions ===== */
function memoryClear() {
  memory = 0;
}

function memoryRecall() {
  currentInput = memory.toString();
  resetNext = true;
  updateDisplay();
}

function memoryAdd() {
  try {
    memory += parseFloat(eval(currentInput));
  } catch {}
  resetNext = true;
}

function memorySubtract() {
  try {
    memory -= parseFloat(eval(currentInput));
  } catch {}
  resetNext = true;
}

/* ===== Button Clicks ===== */
document.querySelectorAll(".btn").forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;

    if (!isNaN(action)) {
      appendNumber(action);
    } else if (action === ".") {
      appendDecimal();
    } else if (["+", "-", "*", "/"].includes(action)) {
      appendOperator(action);
    } else if (action === "clear") {
      clearAll();
    } else if (action === "clear-entry") {
      clearEntry();
    } else if (action === "=") {
      calculate();
    } else if (action === "MC") {
      memoryClear();
    } else if (action === "MR") {
      memoryRecall();
    } else if (action === "M+") {
      memoryAdd();
    } else if (action === "M-") {
      memorySubtract();
    }
  });
});

updateDisplay();
