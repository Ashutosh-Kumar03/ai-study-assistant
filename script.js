function generateSummary() {
  const notes = document.getElementById("notesInput").value.trim();
  const summaryText = document.getElementById("summaryText");

  if (!notes) {
    summaryText.textContent = "Please paste some notes first.";
    return;
  }

  const sentences = notes
    .split(/[.!?]/)
    .map(s => s.trim())
    .filter(s => s.length > 20);

  if (sentences.length === 0) {
    summaryText.textContent = "Please enter longer notes for summary.";
    return;
  }

  const keywords = [
    "important", "because", "therefore", "main", "key", "result",
    "process", "function", "advantage", "disadvantage", "causes",
    "effects", "types", "uses", "definition", "example"
  ];

  const scored = sentences.map(sentence => {
    let score = 0;
    const lower = sentence.toLowerCase();

    keywords.forEach(word => {
      if (lower.includes(word)) score += 2;
    });

    if (sentence.length > 60 && sentence.length < 180) score += 1;

    return { sentence, score };
  });

  const topSentences = scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(item => "• " + item.sentence);

  summaryText.innerHTML = topSentences.join("<br>");
}