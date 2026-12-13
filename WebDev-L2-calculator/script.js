// --- State ---
const state = {
  current: "0",
  previous: null,
  operator: null,
  justEvaluated: false,
  error: false,
  waitingForOperand: false, // true right after an operator was pressed
};

// --- DOM ---
const currentEl = document.getElementById("current");
const historyEl = document.getElementById("history");

function render() {
  currentEl.textContent = state.current;
  currentEl.classList.toggle("error", state.error);
  historyEl.textContent =
    state.previous !== null && state.operator
      ? `${state.previous} ${state.operator}`
      : "";
}

// --- Input handlers ---
function inputDigit(digit) {
  if (state.error) reset();
  if (state.justEvaluated) {
    state.current = "0";
    state.justEvaluated = false;
  }
  if (state.waitingForOperand) {
    state.current = digit;
    state.waitingForOperand = false;
  } else {
    state.current = state.current === "0" ? digit : state.current + digit;
  }
  render();
}

function inputDecimal() {
  if (state.error) reset();
  if (state.justEvaluated) {
    state.current = "0";
    state.justEvaluated = false;
  }
  if (state.waitingForOperand) {
    state.current = "0.";
    state.waitingForOperand = false;
    render();
    return;
  }
  if (!state.current.includes(".")) {
    state.current += ".";
    render();
  }
}

function reset() {
  state.current = "0";
  state.previous = null;
  state.operator = null;
  state.justEvaluated = false;
  state.error = false;
  state.waitingForOperand = false;
  render();
}

function backspace() {
  if (state.error) {
    reset();
    return;
  }
  if (state.justEvaluated) return;
  if (state.current.length <= 1) {
    state.current = "0";
  } else {
    state.current = state.current.slice(0, -1);
  }
  render();
}

// --- Arithmetic ---
const ops = {
  "+": (a, b) => a + b,
  "−": (a, b) => a - b,
  "×": (a, b) => a * b,
  "÷": (a, b) => a / b,
};

function compute(a, b, op) {
  if (op === "÷" && b === 0) {
    state.error = true;
    state.current = "Cannot divide by zero";
    return null;
  }
  const result = ops[op](a, b);
  return Math.round(result * 1e12) / 1e12;
}

function chooseOperator(op) {
  if (state.error) reset();

  const currentNum = parseFloat(state.current);

  // Swap operator if user just pressed one (nothing typed since)
  if (state.operator && state.waitingForOperand) {
    state.operator = op;
    render();
    return;
  }

  if (state.previous === null) {
    state.previous = currentNum;
  } else if (state.operator) {
    const result = compute(state.previous, currentNum, state.operator);
    if (result === null) {
      state.previous = null;
      state.operator = null;
      render();
      return;
    }
    state.previous = result;
    state.current = String(result);
  }

  state.operator = op;
  state.waitingForOperand = true;
  state.justEvaluated = false;
  render();
}

function equals() {
  if (state.error) {
    reset();
    return;
  }
  if (state.operator === null || state.previous === null) return;

  const currentNum = parseFloat(state.current);
  const result = compute(state.previous, currentNum, state.operator);
  if (result === null) {
    state.previous = null;
    state.operator = null;
    render();
    return;
  }

  state.current = String(result);
  state.previous = null;
  state.operator = null;
  state.justEvaluated = true;
  state.waitingForOperand = false;
  render();
}

// --- Event delegation (single listener) ---
document.querySelector(".buttons").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  if (btn.dataset.digit !== undefined) {
    inputDigit(btn.dataset.digit);
  } else if (btn.dataset.operator !== undefined) {
    chooseOperator(btn.dataset.operator);
  } else if (btn.dataset.action === "decimal") {
    inputDecimal();
  } else if (btn.dataset.action === "equals") {
    equals();
  } else if (btn.dataset.action === "clear") {
    reset();
  } else if (btn.dataset.action === "backspace") {
    backspace();
  }
});

render();

// --- Keyboard support ---
window.addEventListener("keydown", (e) => {
  if (document.activeElement && document.activeElement.tagName === "BUTTON") {
    document.activeElement.blur();
  }

  // Prevent default for keys that would scroll or submit
  if (["Enter", "Backspace", "/", "Escape", "Delete"].includes(e.key)) {
    e.preventDefault();
  }

  const key = e.key;

  // Digits 0-9
  if (/^[0-9]$/.test(key)) {
    inputDigit(key);
    flashButton(`[data-digit="${key}"]`);
    return;
  }

  // Decimal point
  if (key === ".") {
    inputDecimal();
    flashButton('[data-action="decimal"]');
    return;
  }

  // Operators
  const operatorMap = {
    "+": "+",
    "-": "−",
    "*": "×",
    "/": "÷",
  };
  if (operatorMap[key]) {
    chooseOperator(operatorMap[key]);
    flashButton(`[data-operator="${operatorMap[key]}"]`);
    return;
  }

  // Equals
  if (key === "Enter" || key === "=") {
    equals();
    flashButton('[data-action="equals"]');
    return;
  }

  // Backspace
  if (key === "Backspace") {
    backspace();
    flashButton('[data-action="backspace"]');
    return;
  }

  // Clear
  if (key === "Escape" || key === "Delete") {
    reset();
    flashButton('[data-action="clear"]');
    return;
  }
});

// --- for keyboard presses ---
function flashButton(selector) {
  const btn = document.querySelector(selector);
  if (!btn) return;

  btn.classList.add("key-active");
  setTimeout(() => btn.classList.remove("key-active"), 100);
}

// --- Toggle Switch Logic ---
const toggleSwitch = document.querySelector(".toggle-switch");
toggleSwitch.addEventListener("click", () => {
  // For now, just toggle the knob position visually
  const knob = document.querySelector(".toggle-knob");
  const label = document.querySelector(".toggle-label");

  if (knob.style.transform === "translateX(24px)") {
    knob.style.transform = "translateX(0)";
    label.style.color = "#a05a5a";
  } else {
    knob.style.transform = "translateX(24px)";
    label.style.color = "#ffa3a3";
  }
});
