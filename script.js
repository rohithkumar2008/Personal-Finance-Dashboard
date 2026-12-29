/* Personal Finance Dashboard JavaScript logic */
/* 1. Save, load and clear transactions using localStorage. */
// Save and load transactions using localStorage.

var storageKey = "pf:transactions";

// Save the transaction array.
function saveTransactions(transactions) {
    localStorage.setItem(storageKey, JSON.stringify(transactions));
}

// Load the transaction array.
function loadTransactions() {
    var savedData = localStorage.getItem(storageKey);

    if (savedData === null) {
        return [];
    }

    try {
        var transactions = JSON.parse(savedData);
        if (Array.isArray(transactions)) {
            return transactions;
        }
        return [];
    } catch (error) {
        return [];
    }
}

// Remove saved transactions.
function clearTransactions() {
    localStorage.removeItem(storageKey);
}

/* 2. Show summary cards and transaction list on the page. */
// This file displays summary and transactions.

// Convert a number into Indian rupee format.
function formatMoney(amount) {
    var roundedAmount = Math.round(Number(amount) || 0);
    return "₹" + roundedAmount.toLocaleString("en-IN");
}

// Stop special characters from breaking HTML.
function escapeText(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Calculate this month's income and expenses.
function calculateMonthlyTotals(transactions) {
    var today = new Date();
    var currentMonth = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0");
    var income = 0;
    var expenses = 0;
    var i;

    for (i = 0; i < transactions.length; i++) {
        if (String(transactions[i].date).substring(0, 7) === currentMonth) {
            if (transactions[i].type === "income") {
                income += Number(transactions[i].amount) || 0;
            } else if (transactions[i].type === "expense") {
                expenses += Number(transactions[i].amount) || 0;
            }
        }
    }

    return { income: income, expenses: expenses };
}

// Count a summary number up slowly for animation.
function animateValue(elementId, finalValue, isPercent) {
    var element = document.getElementById(elementId);
    var steps = 24;
    var step = 0;

    var timer = setInterval(function () {
        step++;
        var currentValue = finalValue * step / steps;

        if (isPercent) {
            element.textContent = currentValue.toFixed(1) + "%";
        } else {
            element.textContent = formatMoney(currentValue);
        }

        if (step >= steps) {
            clearInterval(timer);
        }
    }, 25);
}

// Show a small success message for a few seconds.
function showMessage(message) {
    var box = document.getElementById("successMessage");
    box.textContent = message;
    box.hidden = false;

    setTimeout(function () {
        box.hidden = true;
    }, 2600);
}

// Update the four summary cards.
function updateSummary(transactions) {
    var totals = calculateMonthlyTotals(transactions);
    var balance = totals.income - totals.expenses;
    var savingsRate = 0;

    if (totals.income > 0) {
        savingsRate = (balance / totals.income) * 100;
    }

    animateValue("totalIncome", totals.income, false);
    animateValue("totalExpenses", totals.expenses, false);
    animateValue("balance", balance, false);
    animateValue("savingsRate", savingsRate, true);

    var balanceCard = document.querySelector(".balance-card");
    balanceCard.classList.remove("balance-pulse");
    setTimeout(function () {
        balanceCard.classList.add("balance-pulse");
    }, 10);
}

// Show transactions after search and filter.
function showTransactions(transactions, newId) {
    var list = document.getElementById("transactionList");
    var emptyMessage = document.getElementById("transactionEmptyMessage");
    var searchText = document.getElementById("searchTransactions").value.toLowerCase();
    var filterType = document.getElementById("filterTransactionType").value;
    var sortedTransactions = transactions.slice();
    var html = "";
    var shownCount = 0;
    var i;

    // Newest transaction first.
    sortedTransactions.sort(function (a, b) {
        if (a.date < b.date) return 1;
        if (a.date > b.date) return -1;
        return 0;
    });

    for (i = 0; i < sortedTransactions.length; i++) {
        var transaction = sortedTransactions[i];
        var searchData = (transaction.title + " " + transaction.category).toLowerCase();
        var matchesSearch = searchData.indexOf(searchText) !== -1;
        var matchesType = filterType === "all" || transaction.type === filterType;

        if (matchesSearch && matchesType) {
            var sign = transaction.type === "income" ? "+" : "-";

            html += '<div class="transaction-item' + (String(transaction.id) === String(newId) ? ' new-transaction' : '') + '" data-item-id="' + transaction.id + '">';
            html += '<div class="transaction-header">';
            html += '<div><p class="transaction-title">' + escapeText(transaction.title) + '</p>';
            html += '<p class="transaction-meta">' + transaction.date + ' · ' + escapeText(transaction.category) + '</p></div>';
            html += '<p class="transaction-amount ' + transaction.type + '-text">' + sign + formatMoney(transaction.amount) + '</p>';
            html += '</div>';
            html += '<p><span class="badge badge-' + transaction.type + '">' + transaction.type + '</span></p>';
            html += '<div class="transaction-actions">';
            html += '<button type="button" data-action="edit" data-id="' + transaction.id + '">Edit</button>';
            html += '<button type="button" data-action="delete" data-id="' + transaction.id + '">Delete</button>';
            html += '</div></div>';
            shownCount++;
        }
    }

    list.innerHTML = html;
    emptyMessage.textContent = transactions.length === 0 ? "No transactions yet." : "No matching transactions found.";
    emptyMessage.style.display = shownCount === 0 ? "block" : "none";
}

/* 3. Add, edit, delete, search and filter transactions. */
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
function refreshPage(newId) {
    saveTransactions(transactions);
    updateSummary(transactions);
    showTransactions(transactions, newId);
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
    refreshPage(transaction.id);
    showMessage(id === "" ? "Transaction added successfully." : "Transaction updated successfully.");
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
function deleteTransaction(id, button) {
    var index = findTransactionIndex(id);
    if (index === -1) return;

    var answer = confirm("Delete transaction: " + transactions[index].title + "?");
    if (answer === false) return;

    var item = button.closest(".transaction-item");
    if (item) item.classList.add("removing");

    setTimeout(function () {
        transactions.splice(index, 1);
        clearForm();
        refreshPage();
        showMessage("Transaction deleted successfully.");
    }, 300);
}

// Handle Edit and Delete buttons.
function handleTransactionButton(event) {
    var action = event.target.getAttribute("data-action");
    var id = event.target.getAttribute("data-id");

    if (action === "edit") editTransaction(id);
    if (action === "delete") deleteTransaction(id, event.target);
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
    showMessage("Demo data loaded successfully.");
}

// Remove all transactions after confirmation.
function resetData() {
    var answer = confirm("Delete all transactions?");
    if (answer === false) return;

    transactions = [];
    clearTransactions();
    clearForm();
    refreshPage();
    showMessage("All data cleared successfully.");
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
