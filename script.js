let editor;

require.config({
  paths: {
    vs: "https://unpkg.com/monaco-editor@latest/min/vs"
  }
});

require(["vs/editor/editor.main"], function () {
  editor = monaco.editor.create(document.getElementById("editor"), {
    value: `// Arduino Web IDE
// Start coding 👇

void setup() {

}

void loop() {

}
`,
    language: "cpp",
    theme: "vs-dark",
    fontSize: 14,
    automaticLayout: true
  });
});

function newFile() {
  editor.setValue(`// New Arduino Sketch

void setup() {

}

void loop() {

}
`);
}

function copyCode() {
  navigator.clipboard.writeText(editor.getValue());
  alert("Copied to clipboard 😎");
}

function downloadCode() {
  const code = editor.getValue();
  const blob = new Blob([code], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "sketch.ino";
  link.click();
}
