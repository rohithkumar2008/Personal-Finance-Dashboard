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

// Update the four summary cards.
function updateSummary(transactions) {
    var totals = calculateMonthlyTotals(transactions);
    var balance = totals.income - totals.expenses;
    var savingsRate = 0;

    if (totals.income > 0) {
        savingsRate = (balance / totals.income) * 100;
    }

    document.getElementById("totalIncome").textContent = formatMoney(totals.income);
    document.getElementById("totalExpenses").textContent = formatMoney(totals.expenses);
    document.getElementById("balance").textContent = formatMoney(balance);
    document.getElementById("savingsRate").textContent = savingsRate.toFixed(1) + "%";
}

// Show transactions after search and filter.
function showTransactions(transactions) {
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

            html += '<div class="transaction-item">';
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
