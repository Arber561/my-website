document.addEventListener("DOMContentLoaded", function () {
    const button = document.querySelector('.btn');
    const input = document.querySelector('.srch');

    if (button && input) {
        button.addEventListener('click', function (e) {
            e.preventDefault();

            const query = input.value.trim().toLowerCase();

            if (query === 'community') {
                window.location.href = 'polls.html';
            } else if (query === 'events') {
                window.location.href = 'events.html';
            } else if (query === 'discover') {
                window.location.href = 'Discover.html';
            } else {
                alert('Only "communnity", "events", or "Discover" can be searched.');
            }
        });
    }
});
