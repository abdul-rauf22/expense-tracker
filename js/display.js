

import { calculateTotalExpense } from "./helpingFunction.js";
import { elements } from "./elements.js";

export function display(expenseArray) {
    const totalExpAmount = calculateTotalExpense(expenseArray);
    elements.totalExpenseAmount.textContent = `Rs. ${totalExpAmount}`;

    console.log(totalExpAmount);

}

