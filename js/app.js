// Main JavaScript file for the simple expense tracker.

var transactions = loadTransactions();

// Create a simple unique id.
function createId() {
    return Date.now() + Math.floor(Math.random() * 1000);
}

// Find one transaction position in the array.
function findTransactionIndex(id) {
    var i;

    for (i = 0; i < transactions.length; i++) {
        if (String(transactions[i].id) === String(id)) {
            return i;
        }
    }

    return -1;
}

// Save data and refresh summary and transaction list.
function refreshPage() {
    saveTransactions(transactions);
    updateSummary(transactions);
    showTransactions(transactions);
}

// Set today's date in the form.
function setTodayDate() {
    var today = new Date();
    var month = String(today.getMonth() + 1).padStart(2, "0");
    var date = String(today.getDate()).padStart(2, "0");
    document.getElementById("transactionDate").value = today.getFullYear() + "-" + month + "-" + date;
}

// Clear the form after add, edit or cancel.
function clearForm() {
    document.getElementById("transactionForm").reset();
    document.getElementById("transactionId").value = "";
    document.getElementById("transactionFormTitle").textContent = "Add Transaction";
    document.getElementById("transactionSubmitButton").textContent = "Add Transaction";
    document.getElementById("cancelEditButton").hidden = true;
    setTodayDate();
}

// Add a new transaction or update an old transaction.
function saveTransaction(event) {
    event.preventDefault();

    var id = document.getElementById("transactionId").value;
    var transaction = {
        id: id === "" ? createId() : Number(id),
        title: document.getElementById("transactionTitle").value.trim(),
        amount: Number(document.getElementById("transactionAmount").value),
        type: document.getElementById("transactionType").value,
        category: document.getElementById("transactionCategory").value,
        date: document.getElementById("transactionDate").value
    };

    if (transaction.title === "" || transaction.amount <= 0 || transaction.date === "") {
        alert("Please enter a valid title, amount and date.");
        return;
    }

    if (id === "") {
        transactions.push(transaction);
    } else {
        var index = findTransactionIndex(id);
        if (index !== -1) {
            transactions[index] = transaction;
        }
    }

    clearForm();
    refreshPage();
}

// Put one transaction into the form for editing.
function editTransaction(id) {
    var index = findTransactionIndex(id);
    if (index === -1) return;

    var transaction = transactions[index];
    document.getElementById("transactionId").value = transaction.id;
    document.getElementById("transactionTitle").value = transaction.title;
    document.getElementById("transactionAmount").value = transaction.amount;
    document.getElementById("transactionType").value = transaction.type;
    document.getElementById("transactionCategory").value = transaction.category;
    document.getElementById("transactionDate").value = transaction.date;
    document.getElementById("transactionFormTitle").textContent = "Edit Transaction";
    document.getElementById("transactionSubmitButton").textContent = "Update Transaction";
    document.getElementById("cancelEditButton").hidden = false;
    document.getElementById("transactionForm").scrollIntoView({ behavior: "smooth" });
}

// Delete one transaction after confirmation.
function deleteTransaction(id) {
    var index = findTransactionIndex(id);
    if (index === -1) return;

    var answer = confirm("Delete transaction: " + transactions[index].title + "?");
    if (answer === false) return;

    transactions.splice(index, 1);
    clearForm();
    refreshPage();
}

// Handle Edit and Delete buttons.
function handleTransactionButton(event) {
    var action = event.target.getAttribute("data-action");
    var id = event.target.getAttribute("data-id");

    if (action === "edit") editTransaction(id);
    if (action === "delete") deleteTransaction(id);
}

// Make a date in the current month for demo data.
function makeDemoDate(day) {
    var today = new Date();
    var month = String(today.getMonth() + 1).padStart(2, "0");
    var date = String(day).padStart(2, "0");
    return today.getFullYear() + "-" + month + "-" + date;
}

// Load simple demo transactions.
function loadDemoData() {
    if (transactions.length > 0) {
        var answer = confirm("Demo data will replace your current transactions. Continue?");
        if (answer === false) return;
    }

    transactions = [
        { id: 1, title: "Monthly Salary", amount: 45000, type: "income", category: "Salary", date: makeDemoDate(1) },
        { id: 2, title: "Groceries", amount: 6500, type: "expense", category: "Food", date: makeDemoDate(3) },
        { id: 3, title: "Bus Travel", amount: 1800, type: "expense", category: "Travel", date: makeDemoDate(5) },
        { id: 4, title: "Electricity Bill", amount: 2200, type: "expense", category: "Bills", date: makeDemoDate(7) },
        { id: 5, title: "College Fees", amount: 8000, type: "expense", category: "Education", date: makeDemoDate(10) }
    ];

    clearForm();
    refreshPage();
    alert("Demo data loaded successfully.");
}

// Remove all transactions after confirmation.
function resetData() {
    var answer = confirm("Delete all transactions?");
    if (answer === false) return;

    transactions = [];
    clearTransactions();
    clearForm();
    refreshPage();
}

// Connect buttons and form with JavaScript functions.
document.getElementById("transactionForm").addEventListener("submit", saveTransaction);
document.getElementById("cancelEditButton").addEventListener("click", clearForm);
document.getElementById("transactionList").addEventListener("click", handleTransactionButton);
document.getElementById("loadDemoButton").addEventListener("click", loadDemoData);
document.getElementById("resetDataButton").addEventListener("click", resetData);
document.getElementById("searchTransactions").addEventListener("input", function () {
    showTransactions(transactions);
});
document.getElementById("filterTransactionType").addEventListener("change", function () {
    showTransactions(transactions);
});

// Show saved data when page opens.
clearForm();
refreshPage();
