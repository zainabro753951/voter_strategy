let textCount = 0;
let textLimit = 200;
const constituencytextArea = document.getElementById("constituencyTextArea");
const constituencyLimitShow = document.getElementById("constituencyShow");

const updateTextCount = () => {
  // Get current text and length
  let currentText = constituencytextArea.value;
  textCount = currentText.length;

  // If text exceeds limit, truncate it
  if (textCount > textLimit) {
    constituencytextArea.value = currentText.substring(0, textLimit);
    textCount = textLimit;
  }

  // Update counter display
  const remainingLimit = textLimit - textCount;
  constituencyLimitShow.textContent = `${textCount}/${remainingLimit}`;
};

// Initialize counter display
constituencyLimitShow.textContent = `${textCount}/${textLimit}`;

// Add event listeners
constituencytextArea.addEventListener("input", updateTextCount);

// Prevent paste of long text
constituencytextArea.addEventListener("paste", (e) => {
  const clipboardData = e.clipboardData || window.clipboardData;
  const pastedText = clipboardData.getData("text");

  if (pastedText.length + constituencytextArea.value.length > textLimit) {
    e.preventDefault();
    // Optionally show alert or truncate automatically
    const remainingSpace = textLimit - constituencytextArea.value.length;
    if (remainingSpace > 0) {
      const truncatedText = pastedText.substring(0, remainingSpace);
      document.execCommand("insertText", false, truncatedText);
    }
  }
});
