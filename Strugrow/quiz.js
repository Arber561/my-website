 function checkAnswer(btn) {
    const correct = btn.textContent === "Lake Ohrid";
    const feedback = document.getElementById("quiz-feedback");
    feedback.textContent = correct ? "✅ Correct!" : "❌ Try again!";
}