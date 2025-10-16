let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

document.getElementById("addBtn").addEventListener("click", function () {
  const name = document.getElementById("name").value.trim();
  const amount = parseFloat(document.getElementById("amount").value);
  const category = document.getElementById("category").value;
  const date = document.getElementById("date").value;

  if (!name || isNaN(amount) || !category || !date) {
    alert("Please fill all fields!");
    return;
  }

  const expense = { name, amount, category, date };
  expenses.push(expense);
  localStorage.setItem("expenses", JSON.stringify(expenses));

  renderTable();
  clearForm();
});

function renderTable() {
  const tbody = document.getElementById("expenseBody");
  tbody.innerHTML = "";

  expenses.forEach((exp, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${exp.name}</td>
      <td>₹${exp.amount.toFixed(2)}</td>
      <td>${exp.category}</td>
      <td>${exp.date}</td>
      <td><button class="delete-btn" onclick="deleteExpense(${index})">Delete</button></td>
    `;

    tbody.appendChild(row);
  });
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  renderTable();
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("category").value = "";
  document.getElementById("date").value = "";
}

// Initial load
renderTable();