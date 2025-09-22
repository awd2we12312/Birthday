document.addEventListener('DOMContentLoaded', () => {
    const nextButton = document.getElementById('next-page-button');

    // Set a timer for 1 second (1000 milliseconds)
    setTimeout(() => {
        // After 1 second, add the 'visible' class to the button
        nextButton.classList.add('visible');
    }, 1000); // 1000ms = 1 second
});