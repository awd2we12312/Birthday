// Shows the button on Page 3 after 5 seconds
document.addEventListener('DOMContentLoaded', () => {
    const nextButton = document.getElementById('next-page-button');
    setTimeout(() => {
        nextButton.classList.add('visible');
    }, 5000); // 5 seconds
});