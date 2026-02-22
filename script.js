// Glyph cipher mapping (letter -> shape symbol)
const cipherMap = {
  'a': '➤', // arrow
  'b': '▢', // box
  'c': '●', // circle
  'd': '◆', // diamond
  'e': '✉', // envelope
  'f': '⚑', // flag
  'g': '⚙', // gear
  'h': '♥', // heart
  'i': 'ℹ', // info
  'j': '✈', // jet/airplane
  'k': '🔑', // key
  'l': '◊', // lozenge
  'm': '☾', // moon
  'n': '♪', // note
  'o': '◯', // oval/circle
  'p': '⬟', // pentagon
  'q': '❓', // question
  'r': '®', // registered
  's': '★', // star
  't': '▲', // triangle
  'u': '☂', // umbrella
  'v': '∨', // vee
  'w': '〰', // wave
  'x': '✖', // cross/X
  'y': '☯', // yin-yang
  'z': '⚡', // lightning
  ' ': ' ', '\n': '\n'
};

const reverseMap = Object.fromEntries(Object.entries(cipherMap).map(([k,v]) => [v, k]));


function encrypt() {
  const inputField = document.getElementById('message');
  const outputField = document.getElementById('result');
  const input = inputField.value.toLowerCase();
  let result = '';

  if (!input) {
    outputField.value = 'Please enter some text first.';
    return;
  }

  for (let char of input) {
    if (cipherMap[char]) {
      result += cipherMap[char];
    } else {
      result += char;
    }
  }

  outputField.value = result;
}

function decrypt() {
  const inputField = document.getElementById('message');
  const outputField = document.getElementById('result');
  const input = inputField.value;
  let result = '';

  if (!input) {
    outputField.value = 'Please enter some text first.';
    return;
  }

  for (let char of input) {
    if (reverseMap[char]) {
      result += reverseMap[char];
    } else {
      result += char;
    }
  }

  outputField.value = result;
}

function copyToClipboard() {
  const output = document.getElementById('result');
  const text = output.value;
  if (!text) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  } else {
    output.select();
    try { document.execCommand('copy'); } catch (e) {}
    window.getSelection().removeAllRanges();
  }
}

function clearFields() {
  document.getElementById('message').value = '';
  document.getElementById('result').value = '';
}