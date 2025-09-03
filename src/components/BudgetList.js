import { DateTime } from 'luxon';


export const BudgetList = (budgets = [], container) => {
    container.innerHTML = ``;

    container.innerHTML = budgets.map(budget => {
        const { name, amount, months, saved, id } = budget;
        const savePerMonth = (amount / months).toFixed(2);
        const percentage = ((saved / amount) * 100).toFixed(2);

        const finalDate = DateTime.now().plus({ months }).toLocaleString(DateTime.DATE_MED);


        return `
            <div class="bg-white p-4 rounded border border-green-700 flex flex-col gap-2">
                <h2 class="text-lg font-bold">${name}</h2>
                <div class="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div class="h-2 bg-green-500 rounded-full" style="width: ${percentage}%"></div>
                </div>
                <p>Target: ${amount} | Months: ${months} | Save/month: ${savePerMonth}</p>
                <p>Final Date: ${finalDate}</p>
                <p>Saved: ${saved} (${percentage}%)</p>

                <button type="button" data-action="add-savings" data-id=${id} class="bg-green-700 text-white p-2 w-full rounded cursor-pointer hover:bg-green-800 active:bg-green-900 focus:outline-green-800">+ Add Savings</button>
            </div>
        `
    }).join('');
}