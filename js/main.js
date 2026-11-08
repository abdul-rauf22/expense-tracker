

import { elements, tableRowsCreation } from "./elements.js";
import {
    addExpenseBtnFunction,
    expenseCancelBtnFunction,
    editExpenseFunction,
    deleteModalOpenFunction,
    deleteModalCloseFunction,
    deleteExpenseDetailsFunction
} from "./eventFunction.js";
import { getExpenseValueFucntion } from "./helpingFunction.js";
// console.log(elements.addExpenseBtn);

export const expenseArray = JSON.parse(localStorage.getItem("expenses")) || [];
let editIndex = null;
let deleteIndex = null;
expenseArray.forEach((expense, index) => {
    tableRowsCreation(expense, index);

});


elements.addExpenseBtn.addEventListener("click", () => {
    editIndex = null;
    elements.addEditExpenseForm.reset();
    addExpenseBtnFunction();
});

elements.expenseCancelBtn.addEventListener("click", () => {
    expenseCancelBtnFunction();
});

elements.expenseTableBodyData.addEventListener("click", (e) => {

    if (e.target.classList.contains("edit-btn")) {

        const index = Number(e.target.dataset.index);
        editIndex = index;
        const selectedExpense = expenseArray[index];

        editExpenseFunction(selectedExpense);
    } else if (e.target.classList.contains("delete-btn")) {

        deleteIndex = Number(e.target.dataset.index);

        const selectedExpense = expenseArray[deleteIndex];

        deleteExpenseDetailsFunction(selectedExpense);
    }

});

elements.addEditExpenseForm.addEventListener("submit", (e) => {
    e.preventDefault();
    // console.log(`Expense Name : ${elements.expenseName.value}`);
    const getExpenseValue = getExpenseValueFucntion();
    if (editIndex === null) {
        expenseArray.push(getExpenseValue);
    } else {
        expenseArray[editIndex] = getExpenseValue;
        editIndex = null;
    }
    localStorage.setItem("expenses", JSON.stringify(expenseArray));

    elements.expenseTableBodyData.innerHTML = "";

    expenseArray.forEach((expense, index) => {
        tableRowsCreation(expense, index);
    });
    console.log(expenseArray);
    elements.addEditExpenseForm.reset();
    expenseCancelBtnFunction();
});

elements.deleteModalBtnCancel.addEventListener("click", () => {
    deleteModalCloseFunction();
    deleteIndex = null;
});

elements.deleteModalConfirmation.addEventListener("click", () => {

    if (deleteIndex !== null) {

        expenseArray.splice(deleteIndex, 1);

        localStorage.setItem("expenses", JSON.stringify(expenseArray));

        elements.expenseTableBodyData.innerHTML = "";

        expenseArray.forEach((expense, index) => {
            tableRowsCreation(expense, index);
        });

        deleteIndex = null;

        deleteModalCloseFunction();
    }

});