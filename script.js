// Shows the button on Page 1 after 10 seconds
document.addEventListener('DOMContentLoaded', () => {
    const nextButton = document.getElementById('next-page-button');
    setTimeout(() => {
        nextButton.classList.add('visible');
    }, 5000); // 50 seconds
});