

import { elements } from "./elements.js";

export function getExpenseValueFucntion() {
    const getExpenseValueObject = {
        expenseName: elements.expenseName.value,
        expenseAmount: elements.expenseAmount.value,
        expenseCategory: elements.expenseCategory.value,
        expenseDate: elements.expenseDate.value,
    };

    return getExpenseValueObject;
}
