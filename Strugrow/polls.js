function submitVote(button) {
    const form = button.parentElement;
    const results = form.nextElementSibling;
    const selected = form.querySelector('input[type="radio"]:checked');

    if (!selected) {
        alert("Please select an option.");
        return;
    }

    const vote = selected.value;
    results.innerHTML = `<strong>You voted for:</strong> ${vote}`;
    results.style.display = 'block';
    form.style.display = 'none';
}
