function generateSummary() {
  const notes = document.getElementById("notesInput").value.trim();
  const summaryText = document.getElementById("summaryText");

  if (notes === "") {
    summaryText.textContent = "Please paste some notes first.";
    return;
  }

  const sentences = notes.split(/[.!?]/).filter(sentence => sentence.trim() !== "");

  const summary = sentences.slice(0, 3).join(". ") + ".";

  summaryText.textContent = summary;
}