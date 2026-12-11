// Elements
const form = document.getElementById("form");
const descInput = document.getElementById("desc");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const filterInput = document.getElementById("filter");
const list = document.getElementById("list");
const emptyMsg = document.getElementById("empty");
const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");

// Load saved data
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function save() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function formatMoney(num) {
  return "₹" + num.toLocaleString("en-IN");
}

function render() {
  // Apply category filter
  const selected = filterInput.value;
  const visible =
    selected === "All"
      ? transactions
      : transactions.filter((t) => t.category === selected);

  // Build list
  list.innerHTML = "";
  visible.forEach((t) => {
    const li = document.createElement("li");
    li.className = t.type;

    const info = document.createElement("div");
    info.className = "info";
    const title = document.createElement("strong");
    title.textContent = t.desc;
    const meta = document.createElement("small");
    meta.textContent = t.category + " • " + t.date;
    info.append(title, meta);

    const right = document.createElement("div");
    right.className = "right";
    const amt = document.createElement("span");
    amt.textContent = (t.type === "income" ? "+" : "-") + formatMoney(t.amount);
    const del = document.createElement("button");
    del.className = "delete-btn";
    del.textContent = "X";
    del.addEventListener("click", () => deleteTransaction(t.id));
    right.append(amt, del);

    li.append(info, right);
    list.appendChild(li);
  });

  emptyMsg.style.display = visible.length === 0 ? "block" : "none";

  // Totals (calculated on visible transactions)
  const income = visible
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const expense = visible
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  incomeEl.textContent = formatMoney(income);
  expenseEl.textContent = formatMoney(expense);
  balanceEl.textContent = formatMoney(income - expense);
}

function addTransaction(e) {
  e.preventDefault();

  const transaction = {
    id: Date.now(),
    desc: descInput.value.trim(),
    amount: Number(amountInput.value),
    type: typeInput.value,
    category: categoryInput.value,
    date: new Date().toLocaleDateString("en-IN"),
  };

  if (!transaction.desc || transaction.amount <= 0) return;

  transactions.unshift(transaction);
  save();
  render();
  form.reset();
}

function deleteTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);
  save();
  render();
}

form.addEventListener("submit", addTransaction);
filterInput.addEventListener("change", render);

render();