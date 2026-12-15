// expense tracker
const form = document.getElementById("expense-form");
const list = document.getElementById("list");
const totalEl = document.getElementById("total");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const filterInput = document.getElementById("filter");
const errorMsg = document.getElementById("error");

filterInput.addEventListener("change", render);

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

  const selected = filterInput.value;
  const shown = expenses.filter(function (exp) {
    return selected === "All" || exp.category === selected;
  });

  if (shown.length === 0) {
    list.innerHTML = '<p class="empty">No expenses yet.</p>';
  }

  shown.forEach(function (exp) {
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

  // total follows the filter so you can see how much went on one category
  let total = 0;
  for (const exp of shown) {
    total += exp.amount;
  }
  totalEl.textContent = formatMoney(total);
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = titleInput.value.trim();
  const amount = parseFloat(amountInput.value);

  // was adding NaN rows before when amount was empty
  if (title === "" || isNaN(amount) || amount <= 0) {
    errorMsg.textContent = "Please enter a name and an amount above 0.";
    return;
  }
  errorMsg.textContent = "";

  const expense = {
    // Date.now() alone can repeat if two get added really fast
    id: Date.now() + Math.random(),
    title: title,
    amount: amount,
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
