const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const transactionList = document.getElementById("transaction-list");

// Get transactions from Local Storage
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Save transactions to Local Storage
function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Update balance, income, and expenses
function updateSummary() {
    let income = 0;
    let expenses = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expenses += transaction.amount;
        }
    });

    const balance = income - expenses;

    balanceEl.textContent = `$${balance.toFixed(2)}`;
    incomeEl.textContent = `$${income.toFixed(2)}`;
    expenseEl.textContent = `$${expenses.toFixed(2)}`;
}

// Render transactions
function renderTransactions() {
    transactionList.innerHTML = "";

    transactions.forEach(transaction => {
        const li = document.createElement("li");
        li.className = transaction.type;

        li.innerHTML = `
            <div class="transaction-info">
                <span>${transaction.description}</span>
                <span>${transaction.type}</span>
            </div>

            <div class="transaction-actions">
                <strong>
                    ${transaction.type === "income" ? "+" : "-"}$${transaction.amount.toFixed(2)}
                </strong>

                <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">
                    ✕
                </button>
            </div>
        `;

        transactionList.appendChild(li);
    });

    updateSummary();
    saveTransactions();
}

// Add transaction
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const type = typeInput.value;

    if (!description || isNaN(amount) || amount <= 0 || !type) {
        alert("Please fill all fields correctly.");
        return;
    }

    const transaction = {
        id: Date.now(),
        description,
        amount,
        type
    };

    transactions.push(transaction);

    renderTransactions();

    form.reset();
});

// Delete transaction
function deleteTransaction(id) {
    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    renderTransactions();
}

// Initial render
renderTransactions();