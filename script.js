document.addEventListener('DOMContentLoaded', () => {
    const faqButtons = document.querySelectorAll('.faq-question');

    faqButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Find the corresponding answer block
            const answer = button.nextElementSibling;
            
            // Check if this specific button is already open
            const isOpen = button.classList.contains('open');

            // 1. Close all active panels first (Netflix only allows one open at a time)
            document.querySelectorAll('.faq-question').forEach(btn => {
                btn.classList.remove('open');
                btn.nextElementSibling.style.maxHeight = '0px';
            });

            // 2. If the clicked panel wasn't open, open it now
            if (!isOpen) {
                button.classList.add('open');
                // Calculate precise height to allow smooth CSS transition
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
});