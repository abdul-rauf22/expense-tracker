export const elements = {
    addExpenseBtn: document.getElementById("addExpenseBtn"),
    addEditOverlay: document.getElementById("addEditOverlay"),
    expenseCancelBtn: document.getElementById("expenseCancelBtn"),
    expenseSaveBtn: document.getElementById("expenseSaveBtn"),
    addEditExpenseForm: document.getElementById("addEditExpenseForm"),

    expenseName: document.getElementById("expense-name"),
    expenseAmount: document.getElementById("expense-amount"),
    expenseCategory: document.getElementById("expense-category"),
    expenseDate: document.getElementById("expense-date"),

    expenseTableBodyData: document.getElementById("expense-table-body-data"),

    deleteModalOverlay: document.getElementById("deleteModalOverlay"),
    deleteModalBtnCancel: document.getElementById("deleteModalBtnCancel"),
    deleteModalConfirmation: document.getElementById("deleteModalConfirmation"),

    deleteExpenseName: document.getElementById("deleteExpenseName"),
    deleteExpenseAmount: document.getElementById("deleteExpenseAmount"),
    deleteExpenseCategory: document.getElementById("deleteExpenseCategory"),
    deleteExpenseDate: document.getElementById("deleteExpenseDate"),

    // alert modal elements
    alertModalOverlay: document.getElementById("alertModalOverlay"),
    alertIcon: document.getElementById("alertIcon"),
    alertModalHeader: document.getElementById("alertModalHeader"),
    alertModalPara: document.getElementById("alertModalPara"),
    alertModalOkBtn: document.getElementById("alertModalOkBtn"),

};

// console.log(elements.alertModalOverlay);
// console.log(elements.alertIcon);
// console.log(elements.alertModalHeader);
// console.log(elements.alertModalPara);
// console.log(elements.alertModalOkBtn);

// elements creating function

export function tableRowsCreation(expense, index) {

    // Create table row
    const tr = document.createElement("tr");
    tr.className = "expense-table-tb";

    // Create table cells
    const srTd = document.createElement("td");
    const nameTd = document.createElement("td");
    const categoryTd = document.createElement("td");
    const dateTd = document.createElement("td");
    const amountTd = document.createElement("td");
    const actionsTd = document.createElement("td");

    // Add data inside table cells
    srTd.textContent = index + 1;
    nameTd.textContent = expense.expenseName;
    categoryTd.textContent = expense.expenseCategory;
    dateTd.textContent = expense.expenseDate;
    amountTd.textContent = `Rs. ${expense.expenseAmount}`;

    // Create Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";
    editBtn.type = "button";
    editBtn.dataset.index = index;

    // Create Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.type = "button";
    deleteBtn.dataset.index = index;


    // Add buttons inside actions cell
    actionsTd.append(editBtn, deleteBtn);

    // Add all cells inside table row
    tr.append(
        srTd,
        nameTd,
        categoryTd,
        dateTd,
        amountTd,
        actionsTd
    );

    // Add row inside tbody
    elements.expenseTableBodyData.appendChild(tr);
}
