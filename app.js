let undoStack = [];
let redoStack = [];
let currentText = "";

const editor = document.getElementById("editor");
const output = document.getElementById("output");

// Save current state before any change
function saveState() {
  undoStack.push(currentText);
  redoStack = []; // clear redo stack on new action
}

// When user types, record the new text
editor.addEventListener("input", () => {
  saveState();
  currentText = editor.value;
});

// Undo action
function undo() {
  if (undoStack.length === 0) {
    alert("Nothing to undo!");
    return;
  }
  redoStack.push(currentText);
  currentText = undoStack.pop();
  editor.value = currentText;
  output.innerText = "Undo performed.";
}

// Redo action
function redo() {
  if (redoStack.length === 0) {
    alert("Nothing to redo!");
    return;
  }
  undoStack.push(currentText);
  currentText = redoStack.pop();
  editor.value = currentText;
  output.innerText = "Redo performed.";
}

// Clear the text area
function clearText() {
  saveState();
  currentText = "";
  editor.value = "";
  output.innerText = "Text cleared.";
}