

import { elements, tableRowsCreation } from "./elements.js";
import { expenseArray } from "./main.js";

export function getExpenseValueFucntion() {
    const getExpenseValueObject = {
        expenseName: elements.expenseName.value,
        expenseAmount: elements.expenseAmount.value,
        expenseCategory: elements.expenseCategory.value,
        expenseDate: elements.expenseDate.value,
    };

    return getExpenseValueObject;
}

export function showAlert(status, heading, massage) {
    elements.alertModalHeader.textContent = heading;
    elements.alertModalPara.textContent = massage;

    elements.alertIcon.classList.remove("successAlert", "failedAlert");
    if (status === "success") {
        elements.alertIcon.classList.add("successAlert");
    } else if (status === "failed") {
        elements.alertIcon.classList.add("failedAlert");
    }

    elements.alertModalOverlay.classList.remove("d-none");
}

export function renderExpenseTable() {
    elements.expenseTableBodyData.innerHTML = "";

    expenseArray.forEach((expense, index) => {
        tableRowsCreation(expense, index);
    });
}

// console.log(expenseArray);

export function calculateTotalExpense(expenseArray) {
    const totalExpenseAmount = expenseArray.reduce((total, expense) => {
        total += Number(expense.expenseAmount);
        return total;
    }, 0);

    // console.log(totalExpenseAmount);
    return totalExpenseAmount;
}

// calculateTotalExpense(expenseArray);