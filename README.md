# Pocket Calculator

A browser-based calculator built with plain HTML, CSS, and JavaScript. Its responsive keypad and seven-segment display support everyday arithmetic, percentages, and signed decimal numbers.

## Live link

Once GitHub Pages is enabled for this repository with its default URL, [open Pocket Calculator](https://patel-vipul.github.io/calculator---/).

## Run locally

Download or clone the repository, then open `index.html` in a browser. The calculator works offline and requires no installation or build step.

## Using the calculator

Click or tap the keypad, or enter a calculation with your keyboard. Use the **+/−** button to change the sign of the current number.

| Try it | Result | Behavior |
| --- | ---: | --- |
| `2 + 3 × 4 =` | 20 | Chained operations run from left to right. |
| `80 − 15 % =` | 68 | Subtracting a percentage applies a discount to the first number. |
| `5 + 2 = =` | 9 | Pressing equals again repeats the last operation. |

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `0`–`9`, `.` | Enter a number or decimal point |
| `+`, `-`, `*` or `x`, `/` | Add, subtract, multiply, or divide |
| `%` | Apply a percentage |
| `Enter` or `=` | Evaluate the calculation |
| `Backspace` | Remove the last digit while entering a number |
| `Esc` or `Delete` | Clear the calculator |

## Project files

- [index.html](./index.html) defines the keypad and accessible result display.
- [style.css](./style.css) styles the layout, keys, and display segments.
- [calculator.js](./calculator.js) handles arithmetic, input, and display updates.
