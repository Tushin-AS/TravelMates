function updateStatus(form) {
    const package = form.sel_p.value;
    const status = form.status.value;

    const error1 = document.getElementById("error1");
    const error2 = document.getElementById("error2");
    
    isValid = true;

    if (package === "") {
        error1.textContent = "Please select a package.";
        isValid = false;
    }

    if (status === "") {
        error2.textContent = "Please select a status.";
        isValid = false;
    }

    return isValid;
}