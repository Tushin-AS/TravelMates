function search(form) {
    const destination = form.destination.value;
    const maxBudget = form.max_budget.value;

    const error1 = document.createElement("span");
    const error2 = document.createElement("span");

    let flag = true;

    if (destination === "") {
        error1.textContent = "Destination is required.";
        form.destination.parentNode.appendChild(error1);
        flag = false;
    }

    if (maxBudget === "") {
        error2.textContent = "Max Budget is required.";
        form.max_budget.parentNode.appendChild(error2);
        flag = false;
    }

    return flag;
}