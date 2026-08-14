document.addEventListener('DOMContentLoaded', () => {
    const lines = [
        { id: 'line-1', delay: 800 },
        { id: 'line-2', delay: 2000 },
        { id: 'line-3', delay: 2000 },
        { id: 'line-4', delay: 2000 },
        { id: 'line-5', delay: 2200 },
        { id: 'line-6', delay: 2800 }
    ];

    const showButtonDelay = 2000;

    // Sequentially reveal each dialogue line
    let currentTimeout = 0;
    lines.forEach((line) => {
        currentTimeout += line.delay;
        setTimeout(() => {
            const element = document.getElementById(line.id);
            if (element) {
                element.classList.add('show');
            }
        }, currentTimeout);
    });

    // Reveal Button & Footer after dialogues
    setTimeout(() => {
        const btn = document.getElementById('come-home-btn');
        const footer = document.querySelector('.footer');
        if (btn) btn.classList.add('show');
        if (footer) footer.classList.add('show');
    }, currentTimeout + showButtonDelay);

    // Button Click Handler
    const button = document.getElementById('come-home-btn');
    const message = document.getElementById('response-message');

    if (button && message) {
        button.addEventListener('click', () => {
            // Fade out the button gently
            button.classList.add('fade-out');
            
            // Wait for fade out animation to finish, then reveal the comforting message
            setTimeout(() => {
                button.style.display = 'none';
                message.classList.add('reveal');
            }, 400); // 400ms matches the fade-out CSS transition
        });
    }
});
