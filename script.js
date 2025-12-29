let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let editIndex = -1;

const nameEl = document.getElementById("name");
const amountEl = document.getElementById("amount");
const categoryEl = document.getElementById("category");
const dateEl = document.getElementById("date");
const list = document.getElementById("list");
const totalEl = document.getElementById("total");
const searchEl = document.getElementById("search");
const categoryTotalsEl = document.getElementById("categoryTotals");

document.getElementById("addBtn").onclick = addOrUpdate;

function addOrUpdate() {
  const exp = {
    name: nameEl.value.trim(),
    amount: Number(amountEl.value),
    category: categoryEl.value.trim(),
    date: dateEl.value
  };

  if (!exp.name || !exp.category || exp.amount <= 0) {
    alert("Please enter valid expense details");
    return;
  }

  if (editIndex === -1) {
    expenses.push(exp);
  } else {
    expenses[editIndex] = exp;
    editIndex = -1;
    document.getElementById("addBtn").textContent = "Add / Update";
  }

  save();
  clearInputs();
}

function render() {
  list.innerHTML = "";
  let total = 0;
  let categoryMap = {};

  expenses
    .filter(e => e.name.toLowerCase().includes(searchEl.value.toLowerCase()))
    .forEach((e, i) => {
      total += e.amount;
      categoryMap[e.category] = (categoryMap[e.category] || 0) + e.amount;

      const li = document.createElement("li");
      li.innerHTML = `
        ${e.name} - ₹${e.amount} (${e.category})
        <span>
          <button onclick="edit(${i})">✏</button>
          <button onclick="del(${i})">❌</button>
        </span>
      `;
      list.appendChild(li);
    });

  totalEl.textContent = total.toFixed(2);

  categoryTotalsEl.innerHTML =
    "<b>Category Totals:</b><br>" +
    Object.entries(categoryMap)
      .map(function(entry) {
        return entry[0] +" : Rs" + entry[1];
      })
      .join("<br>");
}

function edit(i) {
  const e = expenses[i];
  nameEl.value = e.name;
  amountEl.value = e.amount;
  categoryEl.value = e.category;
  dateEl.value = e.date;
  editIndex = i;
  document.getElementById("addBtn").textContent = "Update Expense";
}

function del(i) {
  expenses.splice(i, 1);
  save();
}

function save() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
  render();
}

function clearInputs() {
  nameEl.value = "";
  amountEl.value = "";
  categoryEl.value = "";
  dateEl.value = "";
}

searchEl.oninput = render;

render();