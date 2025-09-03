export const updateBudget = (container, addSavings) => {
    container.addEventListener('click', (e) => {
        if (e.target.dataset.action === 'add-savings') {
            const id = parseInt(e.target.dataset.id, 10);
            const deposit = parseFloat(prompt('Enter the amount to deposit'));

            if (!isNaN(deposit) && deposit > 0) {
                addSavings(id, deposit)
            }
        }
    })
}
