import { elements, tableRowsCreation } from "./elements.js";
import {
    addExpenseBtnFunction,
    expenseCancelBtnFunction,
    editExpenseFunction,
    deleteModalCloseFunction,
    deleteExpenseDetailsFunction,
    alertModalCloseFunction,
} from "./eventFunction.js";
import {
    getExpenseValueFucntion,
    showAlert,
    renderExpenseTable,
    calculateTotalExpense,
} from "./helpingFunction.js";

import { display } from "./display.js";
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
    try {
        e.preventDefault();
        // console.log(`Expense Name : ${elements.expenseName.value}`);
        const isEditing = editIndex !== null;
        const getExpenseValue = getExpenseValueFucntion();
        if (editIndex === null) {
            expenseArray.push(getExpenseValue);
        } else {
            expenseArray[editIndex] = getExpenseValue;
            editIndex = null;
        }
        localStorage.setItem("expenses", JSON.stringify(expenseArray));
        if (isEditing) {
            showAlert(
                "success",
                "Expense Updated!",
                "Your expense has been updated successfully.",
            );
        } else {
            showAlert(
                "success",
                "Expense Saved!",
                "Your expense has been saved successfully.",
            );
        }
        renderExpenseTable();
        display(expenseArray);
        console.log(expenseArray);
        elements.addEditExpenseForm.reset();
        expenseCancelBtnFunction();
    } catch (error) {
        console.error(error);
        renderExpenseTable();
        display(expenseArray);
        showAlert("failed", "Save Failed!", "Your expense could not be saved.");
    }
});

elements.deleteModalBtnCancel.addEventListener("click", () => {
    deleteModalCloseFunction();
    deleteIndex = null;
});

elements.deleteModalConfirmation.addEventListener("click", () => {
    const backupExpenses = [...expenseArray];
    try {
        if (deleteIndex !== null) {
            expenseArray.splice(deleteIndex, 1);

            localStorage.setItem("expenses", JSON.stringify(expenseArray));

            renderExpenseTable();
            display(expenseArray);
            deleteIndex = null;

            deleteModalCloseFunction();

            showAlert(
                "success",
                "Expense Deleted!",
                "Your expense has been deleted successfully.",
            );
        }
    } catch (er) {
        expenseArray.splice(0, expenseArray.length, ...backupExpenses);
        renderExpenseTable();
        display(expenseArray);
        localStorage.setItem("expenses", JSON.stringify(expenseArray));
        console.error(er);

        showAlert("failed", "Delete Failed!", "Your expense could not be deleted.");
    }
});

elements.alertModalOkBtn.addEventListener("click", () => {
    alertModalCloseFunction();
});

// showAlert("success", "Expense Saved!", "Your expense has been saved successfully.");
// showAlert("failed", "Save Failed!", "Your expense could not be saved.");


display(expenseArray);