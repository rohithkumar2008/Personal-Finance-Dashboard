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
