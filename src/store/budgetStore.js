import { createStore } from "zustand/vanilla"
import { persist } from "zustand/middleware"
import { immer } from "zustand/middleware/immer"

export const budgetStore = createStore(
    persist(
        immer(
            (set) => ({
                budget: [],
                addBudget: (goal) => set(state => {
                    state.budget.push({ ...goal, saved: 0, id: Date.now() });
                }),
                addSavings: (id, amount) => set(state => {
                    const currentBudget = state.budget.find(budget => budget.id === id);

                    if (currentBudget) {
                        currentBudget.saved += amount;
                    }
                }),
                reset: () => set(state => {
                    state.budget = [];
                })
            })
        ),
        {
            name: "budget-store",
        }
    )
);
