import { capitalize, wordCount } from '/src/strings.js';

const input = document.getElementById('input');
const output = document.getElementById('output');

function render() {
  const value = input.value;
  output.replaceChildren();
  const rows = [
    ['Capitalized', capitalize(value)],
    ['Word count', String(wordCount(value))],
  ];
  for (const [label, result] of rows) {
    const row = document.createElement('p');
    const name = document.createElement('span');
    name.className = 'label';
    name.textContent = label;
    const val = document.createElement('span');
    val.className = 'value';
    val.textContent = result;
    row.append(name, val);
    output.append(row);
  }
}

input.addEventListener('input', render);
render();
