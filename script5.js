document.addEventListener('DOMContentLoaded', () => {
    // Finds the button element on the page by its unique ID
    const nextButton = document.getElementById('next-page-button');

    // Sets a timer for 2 seconds (2000 milliseconds)
    setTimeout(() => {
        // After the timer finishes, this code runs.
        // It adds the 'visible' class to the button.
        // The style.css file uses this class to make the button fade in.
        nextButton.classList.add('visible');
    }, 2000); // 2000ms = 2 seconds
});

