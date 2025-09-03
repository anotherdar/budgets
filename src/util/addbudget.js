export const createBudget = (form, addBudget, name, amount, months) => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const budget = {
            name: name.value,
            amount: parseFloat(amount.value),
            months: parseInt(months.value, 10),
        }

        addBudget(budget);

        form.reset();
    })
}