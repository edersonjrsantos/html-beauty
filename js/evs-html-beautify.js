// ============================
// DOM Elements
// ============================
var inputEl = document.getElementById("inputHtml");
var outputEl = document.getElementById("outputHtml");
var renderArea = document.getElementById("renderArea");
var renderIframe = document.getElementById("renderIframe");
var codeViewBtn = document.getElementById("codeViewBtn");
var renderViewBtn = document.getElementById("renderViewBtn");
var inputBadge = document.getElementById("inputBadge");
var outputBadge = document.getElementById("outputBadge");
var inputLines = document.getElementById("inputLines");
var inputWords = document.getElementById("inputWords");
var inputSize = document.getElementById("inputSize");
var inputType = document.getElementById("inputType");
var outputLines = document.getElementById("outputLines");
var outputWords = document.getElementById("outputWords");
var outputType = document.getElementById("outputType");
var compression = document.getElementById("compression");
var saved = document.getElementById("saved");
var viewModal = document.getElementById("viewModal");
var screenIframe = document.getElementById("screenIframe");
var isRenderView = false;
var hasContentBeenProcessed = false;
var detectedContentType = "html";

// ============================
// Inicializar CodeMirror
// ============================
var inputEditor = CodeMirror.fromTextArea(inputEl, {
  mode: "htmlmixed",
  theme: "dracula",
  lineNumbers: true,
  lineWrapping: true,
  indentUnit: 2,
  tabSize: 2,
  indentWithTabs: false,
  extraKeys: {
    "Ctrl-Enter": function () {
      beautifyHTML();
    },
    "Ctrl-Shift-M": function () {
      minifyHTML();
    },
  },
});

var outputEditor = CodeMirror.fromTextArea(outputEl, {
  mode: "htmlmixed",
  theme: "dracula",
  lineNumbers: true,
  lineWrapping: true,
  readOnly: true,
  indentUnit: 2,
  tabSize: 2,
});

// ============================
// Toast System
// ============================
var toastTimeout;

function showToast(message, type) {
  type = type || "success";
  var toast = document.getElementById("toast");
  var toastMsg = document.getElementById("toastMessage");
  toastMsg.textContent = message;
  toast.className = "toast show " + type;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
}

// ============================
// Format Bytes
// ============================
function formatBytes(bytes) {
  if (bytes === 0) return "0 B";
  var k = 1024;
  var sizes = ["B", "KB", "MB"];
  var i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

// ============================
// Detect Content Type
// ============================
function detectContentType(text) {
  if (!text || !text.trim()) return "unknown";

  var trimmed = text.trim();

  if ((trimmed.startsWith("{") && trimmed.endsWith("}")) || (trimmed.startsWith("[") && trimmed.endsWith("]"))) {
    try {
      JSON.parse(trimmed);
      return "json";
    } catch (e) {}
  }

  if (/<[^>]+>/.test(trimmed)) {
    return "html";
  }

  if (/<!DOCTYPE\s+html/i.test(trimmed)) {
    return "html";
  }

  return "unknown";
}

// ============================
// Set Editor Mode
// ============================
function setEditorMode(editor, type) {
  if (type === "json") {
    editor.setOption("mode", "javascript");
  } else if (type === "html") {
    editor.setOption("mode", "htmlmixed");
  } else {
    editor.setOption("mode", "htmlmixed");
  }
}

// ============================
// Process Content
// ============================
function processContent(text) {
  if (!text || !text.trim()) {
    outputEditor.setValue("");
    hasContentBeenProcessed = false;
    detectedContentType = "unknown";
    showCodeView();
    updateStats();
    return;
  }

  var type = detectContentType(text);
  detectedContentType = type;
  setEditorMode(inputEditor, type);

  if (type === "json") {
    try {
      var parsed = JSON.parse(text.trim());
      var formatted = JSON.stringify(parsed, null, 2);
      outputEditor.setValue(formatted);
      setEditorMode(outputEditor, "json");
      hasContentBeenProcessed = true;
      showCodeView();
      showToast("JSON detectado e formatado automaticamente!", "success");
    } catch (e) {
      outputEditor.setValue(text);
      setEditorMode(outputEditor, "json");
      hasContentBeenProcessed = true;
      showCodeView();
    }
  } else if (type === "html") {
    outputEditor.setValue(text);
    setEditorMode(outputEditor, "html");
    hasContentBeenProcessed = true;
    showRenderView();
  } else {
    outputEditor.setValue(text);
    setEditorMode(outputEditor, "htmlmixed");
    hasContentBeenProcessed = true;
    showCodeView();
  }

  updateStats();
}

// ============================
// Stats Update
// ============================
function updateStats() {
  var inText = inputEditor.getValue();
  var outText = outputEditor.getValue();

  var inLen = inText.length;
  var inWordsCount = inText.trim() ? inText.trim().split(/\s+/).length : 0;
  var inLinesCount = inText.split("\n").length;
  inputBadge.textContent = inLen + " caracteres";
  inputLines.textContent = inLinesCount;
  inputWords.textContent = inWordsCount;
  inputSize.textContent = formatBytes(new Blob([inText]).size);

  var inType = detectContentType(inText);
  inputType.textContent = inType === "html" ? "HTML" : inType === "json" ? "JSON" : "-";

  var outLen = outText.length;
  var outWordsCount = outText.trim() ? outText.trim().split(/\s+/).length : 0;
  var outLinesCount = outText.split("\n").length;
  outputBadge.textContent = outLen + " caracteres";
  outputLines.textContent = outLinesCount;
  outputWords.textContent = outWordsCount;

  var outType = detectContentType(outText);
  outputType.textContent = outType === "html" ? "HTML" : outType === "json" ? "JSON" : "-";

  var inBytes = new Blob([inText]).size;
  var outBytes = new Blob([outText]).size;
  var ratio = inBytes > 0 ? Math.round((1 - outBytes / inBytes) * 100) : 0;
  compression.textContent = ratio + "%";

  var savedBytes = inBytes - outBytes;
  saved.textContent = savedBytes > 0 ? formatBytes(savedBytes) : "0 B";
}

// ============================
// Toggle View: Code / Render
// ============================
function showCodeView() {
  isRenderView = false;
  outputEditor.getWrapperElement().style.display = "block";
  renderArea.classList.remove("active");
  codeViewBtn.classList.add("active");
  renderViewBtn.classList.remove("active");
  outputEditor.refresh();
}

function showRenderView() {
  isRenderView = true;
  outputEditor.getWrapperElement().style.display = "none";
  renderArea.classList.add("active");
  renderViewBtn.classList.add("active");
  codeViewBtn.classList.remove("active");
  renderHTML();
}

// ============================
// Render HTML in place
// ============================
function renderHTML() {
  var html = outputEditor.getValue() || inputEditor.getValue();
  if (!html.trim() || detectedContentType === "json") {
    var iframeDoc = renderIframe.contentDocument || renderIframe.contentWindow.document;
    iframeDoc.open();
    iframeDoc.write("");
    iframeDoc.close();
    return;
  }

  try {
    var iframeDoc = renderIframe.contentDocument || renderIframe.contentWindow.document;
    iframeDoc.open();
    iframeDoc.write(html);
    iframeDoc.close();
  } catch (e) {
    showToast("Erro ao renderizar: " + e.message, "error");
  }
}

// ============================
// View In Place
// ============================
function viewInPlace() {
  var html = outputEditor.getValue() || inputEditor.getValue();
  if (!html.trim()) {
    showToast("Nenhum conteúdo para visualizar", "error");
    return;
  }

  if (detectedContentType === "json") {
    showToast("JSON não pode ser renderizado como HTML", "error");
    return;
  }

  showRenderView();
  showToast("Visualização renderizada na área de saída!", "success");
}

// ============================
// View Screen
// ============================
function viewScreen() {
  var html = outputEditor.getValue() || inputEditor.getValue();
  if (!html.trim()) {
    showToast("Nenhum conteúdo para visualizar", "error");
    return;
  }

  if (detectedContentType === "json") {
    showToast("JSON não pode ser renderizado como HTML", "error");
    return;
  }

  try {
    var iframeDoc = screenIframe.contentDocument || screenIframe.contentWindow.document;
    iframeDoc.open();
    iframeDoc.write(html);
    iframeDoc.close();

    viewModal.classList.add("active");
    showToast("Visualização em tela cheia aberta!", "success");
  } catch (e) {
    showToast("Erro ao visualizar: " + e.message, "error");
  }
}

// ============================
// Close View Screen
// ============================
function closeViewScreen() {
  viewModal.classList.remove("active");
  var iframeDoc = screenIframe.contentDocument || screenIframe.contentWindow.document;
  iframeDoc.open();
  iframeDoc.write("");
  iframeDoc.close();
}

// ============================
// Beautify HTML
// ============================
function beautifyHTML() {
  var html = inputEditor.getValue();
  if (!html.trim()) {
    showToast("Nenhum conteúdo para formatar", "error");
    return;
  }

  var type = detectContentType(html);

  if (type === "json") {
    formatJSON();
    return;
  }

  try {
    var formatted = "";
    var indent = 0;
    var inTag = false;
    var inString = false;
    var stringChar = "";
    var buffer = "";
    var indentSize = 2;
    var i, ch, isClosing, isSelfClosing;

    for (i = 0; i < html.length; i++) {
      ch = html[i];

      if (!inTag && (ch === '"' || ch === "'")) {
        if (!inString) {
          inString = true;
          stringChar = ch;
        } else if (ch === stringChar) {
          inString = false;
        }
      }

      if (!inString && ch === "<") {
        if (buffer.trim()) {
          formatted += " ".repeat(indent * indentSize) + buffer.trim() + "\n";
          buffer = "";
        }
        inTag = true;
        buffer = "<";
      } else if (!inString && ch === ">") {
        buffer += ">";
        inTag = false;

        isClosing = /^<\//.test(buffer);
        isSelfClosing = /\/>$/.test(buffer) || /^(<br|<hr|<img|<input|<meta|<link|<area|<base|<col|<embed|<keygen|<param|<source|<track|<wbr)/i.test(buffer);

        if (isClosing) {
          indent = Math.max(0, indent - 1);
          formatted += " ".repeat(indent * indentSize) + buffer.trim() + "\n";
        } else if (isSelfClosing) {
          formatted += " ".repeat(indent * indentSize) + buffer.trim() + "\n";
        } else {
          formatted += " ".repeat(indent * indentSize) + buffer.trim() + "\n";
          indent++;
        }
        buffer = "";
      } else {
        buffer += ch;
      }
    }

    if (buffer.trim()) {
      formatted += " ".repeat(indent * indentSize) + buffer.trim() + "\n";
    }

    formatted = formatted.replace(/\n\s*\n/g, "\n").trim();

    outputEditor.setValue(formatted);
    setEditorMode(outputEditor, "html");
    hasContentBeenProcessed = true;
    detectedContentType = "html";

    showCodeView();
    updateStats();
    showToast("HTML formatado com sucesso!", "success");
  } catch (e) {
    showToast("Erro ao formatar: " + e.message, "error");
  }
}

// ============================
// Minify HTML
// ============================
function minifyHTML() {
  var html = inputEditor.getValue();
  if (!html.trim()) {
    showToast("Nenhum conteúdo para minificar", "error");
    return;
  }

  var type = detectContentType(html);

  if (type === "json") {
    try {
      var parsed = JSON.parse(html.trim());
      var minified = JSON.stringify(parsed);
      outputEditor.setValue(minified);
      setEditorMode(outputEditor, "json");
      hasContentBeenProcessed = true;
      detectedContentType = "json";
      showCodeView();
      updateStats();
      showToast("JSON minificado com sucesso!", "success");
    } catch (e) {
      showToast("Erro ao minificar JSON: " + e.message, "error");
    }
    return;
  }

  try {
    var minified = html
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/>\s+</g, "><")
      .replace(/\s{2,}/g, " ")
      .replace(/[\n\r\t]+/g, "")
      .trim();

    var scripts = [];
    var styles = [];

    minified = minified.replace(/<script[\s\S]*?<\/script>/gi, function (match) {
      scripts.push(match);
      return "__SCRIPT_" + (scripts.length - 1) + "__";
    });

    minified = minified.replace(/<style[\s\S]*?<\/style>/gi, function (match) {
      styles.push(match);
      return "__STYLE_" + (styles.length - 1) + "__";
    });

    scripts.forEach(function (script, i) {
      minified = minified.replace("__SCRIPT_" + i + "__", script);
    });
    styles.forEach(function (style, i) {
      minified = minified.replace("__STYLE_" + i + "__", style);
    });

    outputEditor.setValue(minified);
    setEditorMode(outputEditor, "html");
    hasContentBeenProcessed = true;
    detectedContentType = "html";

    showCodeView();
    updateStats();
    showToast("HTML minificado com sucesso!", "success");
  } catch (e) {
    showToast("Erro ao minificar: " + e.message, "error");
  }
}

// ============================
// Format JSON
// ============================
function formatJSON() {
  var text = inputEditor.getValue();
  if (!text.trim()) {
    showToast("Nenhum JSON para formatar", "error");
    return;
  }

  try {
    var parsed = JSON.parse(text.trim());
    var formatted = JSON.stringify(parsed, null, 2);
    outputEditor.setValue(formatted);
    setEditorMode(outputEditor, "json");
    hasContentBeenProcessed = true;
    detectedContentType = "json";
    showCodeView();
    updateStats();
    showToast("JSON formatado com sucesso!", "success");
  } catch (e) {
    showToast("Erro ao formatar JSON: " + e.message, "error");
  }
}

// ============================
// Copy
// ============================
function copyOutput() {
  var text = outputEditor.getValue();
  if (!text) {
    showToast("Nada para copiar", "error");
    return;
  }
  if (navigator.clipboard) {
    navigator.clipboard
      .writeText(text)
      .then(function () {
        showToast("Copiado para a área de transferência!", "success");
      })
      .catch(function () {
        outputEditor.focus();
        document.execCommand("selectAll");
        document.execCommand("copy");
        showToast("Copiado!", "success");
      });
  } else {
    outputEditor.focus();
    document.execCommand("selectAll");
    document.execCommand("copy");
    showToast("Copiado!", "success");
  }
}

// ============================
// Download
// ============================
function downloadOutput() {
  var text = outputEditor.getValue();
  if (!text) {
    showToast("Nada para baixar", "error");
    return;
  }

  var extension = detectedContentType === "json" ? "json" : "html";
  var mimeType = detectedContentType === "json" ? "application/json" : "text/html";

  var blob = new Blob([text], { type: mimeType });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = "output." + extension;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Arquivo baixado!", "success");
}

// ============================
// Upload
// ============================
function uploadFile(event) {
  var file = event.target.files[0];
  if (!file) return;

  var reader = new FileReader();
  reader.onload = function (e) {
    var content = e.target.result;
    inputEditor.setValue(content);
    outputEditor.setValue("");
    hasContentBeenProcessed = false;

    var iframeDoc = renderIframe.contentDocument || renderIframe.contentWindow.document;
    iframeDoc.open();
    iframeDoc.write("");
    iframeDoc.close();

    processContent(content);

    showToast('Arquivo "' + file.name + '" carregado!', "success");
  };
  reader.onerror = function () {
    showToast("Erro ao ler o arquivo", "error");
  };
  reader.readAsText(file);
  event.target.value = "";
}

// ============================
// Clear
// ============================
function clearAll() {
  inputEditor.setValue("");
  outputEditor.setValue("");
  hasContentBeenProcessed = false;
  detectedContentType = "unknown";

  var iframeDoc = renderIframe.contentDocument || renderIframe.contentWindow.document;
  iframeDoc.open();
  iframeDoc.write("");
  iframeDoc.close();

  showCodeView();
  updateStats();
  showToast("Campos limpos", "info");
  inputEditor.focus();
}

// ============================
// Auto-update on input
// ============================
inputEditor.on("change", function () {
  var text = inputEditor.getValue();

  if (!text.trim()) {
    outputEditor.setValue("");
    hasContentBeenProcessed = false;
    detectedContentType = "unknown";
    showCodeView();
    updateStats();
    return;
  }

  processContent(text);
});

// ============================
// Keyboard Shortcuts
// ============================
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && viewModal.classList.contains("active")) {
    closeViewScreen();
  }
});

// ============================
// File input handlers
// ============================
document.getElementById("fileInputHeader").addEventListener("change", uploadFile);

// ============================
// Load example
// ============================
var exampleHTML =
  '<!DOCTYPE html>\n <html lang="pt-BR">\n <head>\n            <meta charset="UTF-8">\n            <meta name="viewport" content="width=device-width, initial-scale=1.0">\n            <title>Exemplo de HTML</title>\n            <style>\n                body {\n                    font-family: Arial, sans-serif;\n                    margin: 20px;\n                    background: #f5f5f5;\n                }\n                .container {\n                    max-width: 800px;\n                    margin: 0 auto;\n                    padding: 20px;\n                    background: white;\n                    border-radius: 8px;\n                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);\n                }\n                h1 { color: #2c3e50; }\n                .highlight { background: #f1c40f; padding: 2px 8px; border-radius: 4px; }\n            <\/style>\n        <\/head>\n        <body>\n            <div class="container">\n                <h1>Olá, mundo!<\/h1>\n                <p>Este é um exemplo de HTML para <span class="highlight">beautify<\/span> ou <span class="highlight">minificar<\/span>.<\/p>\n                <ul>\n                    <li>Item 1<\/li>\n                    <li>Item 2<\/li>\n                    <li>Item 3<\/li>\n                <\/ul>\n                <script>\n                    console.log(\'Hello, world!\');\n                    function test() {\n                        return "JavaScript preservado";\n                    }\n                <\/script>\n            <\/div>\n        <\/body>\n        <\/html>';

setTimeout(function () {
  if (!inputEditor.getValue()) {
    inputEditor.setValue(exampleHTML);
    processContent(exampleHTML);
    showToast("Exemplo HTML carregado!", "info");
  }
}, 200);

// Inicializa
updateStats();

// Expor funções globalmente
window.beautifyHTML = beautifyHTML;
window.minifyHTML = minifyHTML;
window.formatJSON = formatJSON;
window.viewInPlace = viewInPlace;
window.viewScreen = viewScreen;
window.closeViewScreen = closeViewScreen;
window.showCodeView = showCodeView;
window.showRenderView = showRenderView;
window.copyOutput = copyOutput;
window.downloadOutput = downloadOutput;
window.uploadFile = uploadFile;
window.clearAll = clearAll;

// Fechar modal clicando fora
viewModal.addEventListener("click", function (e) {
  if (e.target === viewModal) {
    closeViewScreen();
  }
});
