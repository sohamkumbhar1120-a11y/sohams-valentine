document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    const successContainer = document.getElementById('successContainer');
    const questionHeader = document.querySelector('header');
    const buttonsContainer = document.querySelector('.buttons');

    // Function to move the button to a random safe position WITHIN THE CONTAINER
    const moveButton = () => {
        const container = document.querySelector('.container');

        // Get dimensions
        const containerRect = container.getBoundingClientRect();
        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;

        // We need to account for the padding of the container so it doesn't touch the very edge
        // style.css has padding: 40px for .container
        // Let's keep it safe.
        const safeMargin = 10;

        // Calculate the maximum allowable X and Y coordinates within the container
        // positions are relative to the top-left of the .container because it has position: relative
        const maxX = containerRect.width - btnWidth - safeMargin;
        const maxY = containerRect.height - btnHeight - safeMargin;

        // Ensure strictly positive range
        const limitX = Math.max(0, maxX);
        const limitY = Math.max(0, maxY);

        // Generate random position
        const randomX = Math.floor(Math.random() * limitX);
        const randomY = Math.floor(Math.random() * limitY);

        // Apply new style
        noBtn.style.position = 'absolute';
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
        noBtn.style.zIndex = '100'; // Keep it above other text if necessary, or let it interact

        // Optional: ensure it doesn't cover the main question text? 
        // For now, random within the box is what was asked.
    };

    // Runaway "No" button logic - triggers on hover, click, and touch
    noBtn.addEventListener('mouseover', moveButton);
    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        moveButton();
    });
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        moveButton();
    });

    // "Yes" button click logic
    yesBtn.addEventListener('click', () => {
        // Hide the question and buttons
        questionHeader.style.display = 'none';
        buttonsContainer.style.display = 'none';

        // Make sure the No button is also hidden
        noBtn.style.display = 'none';

        // Show the success container
        successContainer.classList.remove('hidden');
    });
});
