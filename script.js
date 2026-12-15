// expense tracker
const form = document.getElementById("expense-form");
const list = document.getElementById("list");
const totalEl = document.getElementById("total");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function save() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function deleteExpense(id) {
  expenses = expenses.filter(function (exp) {
    return exp.id !== id;
  });
  save();
  render();
}

function formatMoney(num) {
  return "₹" + num.toFixed(2);
}

function render() {
  list.innerHTML = "";

  expenses.forEach(function (exp) {
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <span class="name"></span>
        <small>${exp.category} · ${exp.date}</small>
      </div>
      <div class="right">
        <strong>${formatMoney(exp.amount)}</strong>
        <button class="delete" title="Delete">✕</button>
      </div>
    `;
    // use textContent for the title so typed html doesn't break the page
    li.querySelector(".name").textContent = exp.title;
    li.querySelector(".delete").addEventListener("click", function () {
      deleteExpense(exp.id);
    });
    list.appendChild(li);
  });

  let total = 0;
  for (const exp of expenses) {
    total += exp.amount;
  }
  totalEl.textContent = formatMoney(total);
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const expense = {
    id: Date.now(),
    title: titleInput.value,
    amount: parseFloat(amountInput.value),
    category: categoryInput.value,
    date: new Date().toISOString().slice(0, 10)
  };

  expenses.unshift(expense);
  save();
  render();

  titleInput.value = "";
  amountInput.value = "";
  titleInput.focus();
});

render();
