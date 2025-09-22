document.addEventListener('DOMContentLoaded', () => {
    const countdownDisplay = document.getElementById('countdown');
    const presentButton = document.getElementById('present-button');
    let count = 3;
    const countdownInterval = setInterval(() => {
        if (count > 0) {
            countdownDisplay.textContent = count;
            count--;
        } else {
            countdownDisplay.textContent = '??';
            // This now correctly reveals the button
            presentButton.classList.add('visible');
            clearInterval(countdownInterval);
        }
    }, 1000);
});