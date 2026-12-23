"use strict";

console.log("Calculator started");

const symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };
const patterns = {
  "0": "abcdef", "1": "bc", "2": "abdeg", "3": "abcdg", "4": "bcfg",
  "5": "acdfg", "6": "acdefg", "7": "abc", "8": "abcdefg", "9": "abcdfg",
  "-": "g", " ": ""
};
const freshState = () => ({
  entry: "0", left: null, operator: null, waiting: false, finished: false,
  repeatOperator: null, repeatValue: null, expression: ""
});
let state = freshState();

function format(value) {
  return Number.isFinite(value) ? String(Number(value.toPrecision(10))) : "Error";
}

function calculate(left, operator, right) {
  switch (operator) {
    case "+": return left + right;
    case "-": return left - right;
    case "*": return left * right;
    case "/": return right === 0 ? NaN : left / right;
  }
}

function update(key) {
  if (key === "clear") {
    state = freshState();
    return;
  }
  if (/^[0-9.]$/.test(key)) {
    if (state.finished || state.entry === "Error") state = freshState();
    if (state.waiting) state.entry = "0";
    state.waiting = false;
    if (key === ".") {
      if (!state.entry.includes(".")) state.entry += ".";
    } else if (state.entry.replace(/[-.]/g, "").length < 10) {
      state.entry = state.entry.replace(/^(-?)0$/, "$1") + key;
    }
    return;
  }
  if (state.entry === "Error") return;
  const value = Number(state.entry);
  if (Object.hasOwn(symbols, key)) {
    if (state.operator && !state.waiting) {
      state.entry = format(calculate(state.left, state.operator, value));
    }
    if (state.entry === "Error") {
      state.expression = "";
      return;
    }
    state.left = Number(state.entry);
    state.operator = key;
    state.expression = state.entry + " " + symbols[key];
    state.waiting = true;
    state.finished = false;
    return;
  }
  if (key === "=") {
    const operator = state.operator ?? state.repeatOperator;
    if (!operator) {
      state.finished = true;
      return;
    }
    const left = state.operator ? state.left : value;
    const right = state.operator ? value : state.repeatValue;
    state.expression = left + " " + symbols[operator] + " " + right + " =";
    state.entry = format(calculate(left, operator, right));
    state.repeatOperator = operator;
    state.repeatValue = right;
    state.operator = null;
    state.waiting = false;
    state.finished = true;
    return;
  }
  if (key === "delete") {
    if (state.finished) {
      state = freshState();
    } else if (!state.waiting) {
      const shortened = state.entry.slice(0, -1);
      state.entry = shortened && Number.isFinite(Number(shortened)) ? shortened : "0";
    }
    return;
  }
  if (key === "sign" || key === "percent") {
    if (state.finished) state = { ...freshState(), entry: state.entry };
    if (key === "sign") {
      const entry = state.waiting ? "0" : state.entry;
      state.entry = entry.startsWith("-") ? entry.slice(1) : "-" + entry;
    } else {
      const base = ["+", "-"].includes(state.operator) ? state.left : 1;
      state.entry = format(base * (value / 100));
    }
    state.waiting = false;
  }
}

const digits = document.querySelector("#digits");
const result = document.querySelector("#result");
const expression = document.querySelector("#expression");
const buttons = [...document.querySelectorAll("[data-key]")];

function render() {
  expression.textContent = state.expression;
  result.textContent = state.entry;
  const characters = state.entry.replace(".", "");
  if (!/^[-0-9]+$/.test(characters) || characters.length > 10) {
    digits.textContent = state.entry;
    digits.style.fontSize = "clamp(19px, 6vw, 29px)";
    return;
  }
  digits.style.fontSize = "";
  const cells = Array.from(characters.padStart(10), (character, index) => {
    const cell = document.createElement("span");
    cell.className = "digit";
    for (const name of "abcdefg") {
      const segment = document.createElement("i");
      segment.className = "segment " + name + (patterns[character].includes(name) ? " on" : "");
      cell.append(segment);
    }
    if (state.entry.includes(".") && index === 10 - characters.length + state.entry.indexOf(".") - 1) {
      const point = document.createElement("i");
      point.className = "point";
      cell.append(point);
    }
    return cell;
  });
  digits.replaceChildren(...cells);
}

function press(key) {
  update(key);
  render();
}

for (const button of buttons) {
  button.addEventListener("click", () => press(button.dataset.key));
}

const shortcuts = { Enter: "=", Escape: "clear", Delete: "clear", Backspace: "delete", "%": "percent", x: "*", X: "*" };
document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  if (event.key === "Enter" && event.target.matches("button:focus-visible")) return;
  const key = shortcuts[event.key] ?? event.key;
  const button = buttons.find((item) => item.dataset.key === key);
  if (!button && key !== "delete") return;
  event.preventDefault();
  press(key);
  if (button) {
    button.classList.add("pressed");
    setTimeout(() => button.classList.remove("pressed"), 100);
  }
});

render();


console.log("Calculator finished rendering");
