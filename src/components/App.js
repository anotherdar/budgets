export const App = () => {
    return `
  <div class="bg-white container mx-auto max-w-xl h-full rounded shadow-md p-6 flex flex-col gap-4">
    <h1 class="text-2xl font-bold text-green-700">Budget</h1>

    <form id="add-form" class="flex flex-col gap-2">
      <input id="name" type="text" placeholder="Name (e.g Car Loan)" required class="p-2 w-full rounded border border-green-700 focus:outline-green-800"/>
      <input id="amount" type="number" placeholder="Amount (e.g 5000)" required class="p-2 w-full rounded border border-green-700 focus:outline-green-800"/>
      <input id="months" type="number" placeholder="Months (e.g 12)" required class="p-2 w-full rounded border border-green-700 focus:outline-green-800"/>
      <button type="submit" class="bg-green-700 text-white p-2 w-full rounded cursor-pointer hover:bg-green-800 active:bg-green-900 focus:outline-green-800">Add</button>
    </form>

    <div id="budget-list" class="flex flex-col gap-2"></div>
  </div>
`
}