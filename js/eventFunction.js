

import { elements } from "./elements.js";


export function addExpenseBtnFunction() {
    elements.addEditOverlay.classList.remove('d-none');
}

export function expenseCancelBtnFunction() {
    elements.addEditOverlay.classList.add('d-none');
}

export function editExpenseFunction(expense) {
    elements.expenseName.value = expense.expenseName;
    elements.expenseAmount.value = expense.expenseAmount;
    elements.expenseCategory.value = expense.expenseCategory;
    elements.expenseDate.value = expense.expenseDate;

    elements.addEditOverlay.classList.remove('d-none');
}
export function deleteModalOpenFunction() {
    elements.deleteModalOverlay.classList.remove("d-none");
}

export function deleteModalCloseFunction() {
    elements.deleteModalOverlay.classList.add("d-none");
}

export function deleteExpenseDetailsFunction(expense) {

    elements.deleteExpenseName.value = expense.expenseName;

    elements.deleteExpenseAmount.value = expense.expenseAmount;

    elements.deleteExpenseCategory.value = expense.expenseCategory;

    elements.deleteExpenseDate.value = expense.expenseDate;

    elements.deleteModalOverlay.classList.remove("d-none");
}



export function alertModalOpenFunction() {
    elements.alertModalOverlay.classList.remove("d-none");
}

export function alertModalCloseFunction() {
    elements.alertModalOverlay.classList.add("d-none");
}