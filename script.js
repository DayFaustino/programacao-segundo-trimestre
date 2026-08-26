<!-- --- COMPORTAMENTO JAVASCRIPT --- -->
        // 1. Seleciona todos os elementos com a classe "card-inner"
        const cards = document.querySelectorAll('.card-inner');

        // 2. Passa por cada um dos cards adicionando um detector de clique
        cards.forEach(card => {
            card.addEventListener('click', () => {
                // O "toggle" adiciona a classe se ela não existir, ou remove se já existir
                card.classList.toggle('flipped');
            });
});