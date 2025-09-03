import './style.css'
import { App, BudgetList } from './components';
import { budgetStore } from './store';
import { createBudget, updateBudget } from './util';

document.querySelector('#app').innerHTML = App();

const name = document.querySelector('#name');
const amount = document.querySelector('#amount');
const months = document.querySelector('#months');

const budgetList = document.querySelector('#budget-list');
const addForm = document.querySelector('#add-form');

const { addBudget, addSavings } = budgetStore.getState();


const init = () => {
  BudgetList(budgetStore.getState().budget, budgetList);
  
  budgetStore.subscribe(state => {
    BudgetList(state.budget, budgetList);
  });
};

createBudget(addForm, addBudget, name, amount, months);

updateBudget(budgetList, addSavings);


init();
