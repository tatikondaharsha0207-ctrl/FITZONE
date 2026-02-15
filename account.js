// ================= PAGE LOAD =================
window.onload = function () {
    loadProfile();
    loadGoals();
    loadReminders();
    loadPayments();
    updateMembership();
};

// ================= PROFILE =================
function saveProfile() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!name || !email) {
        alert("Please fill all profile fields.");
        return;
    }

    // Email validation regex
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {
        alert("Please enter a valid email address!");
        return;
    }

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);

    alert("Profile Saved Successfully!");
}


// ================= MEMBERSHIP =================
function updateMembership() {
    const endDate = new Date("2026-03-01");
    const today = new Date();

    const diff = endDate - today;
    let days = Math.ceil(diff / (1000 * 60 * 60 * 24));

    if (days < 0) days = 0;

    const daysElement = document.getElementById("daysLeft");
    if (daysElement) daysElement.textContent = days;

    // Assume 30-day cycle
    const totalDays = 30;
    let progress = ((totalDays - days) / totalDays) * 100;
    if (progress < 0) progress = 0;
    if (progress > 100) progress = 100;

    const progressBar = document.getElementById("progressFill");
    if (progressBar) progressBar.style.width = progress + "%";
}

// ================= GOALS =================
function addGoal() {
    const goalInput = document.getElementById("newGoal");
    const value = goalInput.value.trim();

    if (!value) return;

    let goals = JSON.parse(localStorage.getItem("goals")) || [];
    goals.push(value);

    localStorage.setItem("goals", JSON.stringify(goals));
    goalInput.value = "";
    loadGoals();
}

function loadGoals() {
    const goalList = document.getElementById("goalList");
    goalList.innerHTML = "";

    const goals = JSON.parse(localStorage.getItem("goals")) || [];

    goals.forEach((goal, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${goal}
            <button class="delete-btn" onclick="deleteGoal(${index})">✖</button>
        `;
        goalList.appendChild(li);
    });
}

function deleteGoal(index) {
    let goals = JSON.parse(localStorage.getItem("goals")) || [];
    goals.splice(index, 1);
    localStorage.setItem("goals", JSON.stringify(goals));
    loadGoals();
}

// ================= REMINDERS =================
function addReminder() {
    const reminderInput = document.getElementById("newReminder");
    const value = reminderInput.value.trim();

    if (!value) return;

    let reminders = JSON.parse(localStorage.getItem("reminders")) || [];
    reminders.push(value);

    localStorage.setItem("reminders", JSON.stringify(reminders));
    reminderInput.value = "";
    loadReminders();
}

function loadReminders() {
    const reminderList = document.getElementById("reminderList");
    reminderList.innerHTML = "";

    const reminders = JSON.parse(localStorage.getItem("reminders")) || [];

    reminders.forEach(reminder => {
        const li = document.createElement("li");
        li.textContent = reminder;
        reminderList.appendChild(li);
    });
}

// ================= PAYMENTS =================
function addPayment() {
    const amountInput = document.getElementById("paymentAmount");
    const amount = amountInput.value.trim();

    if (!amount || amount <= 0) {
        alert("Enter valid payment amount");
        return;
    }

    let payments = JSON.parse(localStorage.getItem("payments")) || [];

    payments.push({
        amount: amount,
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem("payments", JSON.stringify(payments));
    amountInput.value = "";
    loadPayments();
}

function loadPayments() {
    const table = document.getElementById("paymentTable");

    table.innerHTML = `
        <tr>
            <th>Amount</th>
            <th>Date</th>
        </tr>
    `;

    const payments = JSON.parse(localStorage.getItem("payments")) || [];

    payments.forEach(payment => {
        const row = table.insertRow();
        row.insertCell(0).innerText = "₹" + payment.amount;
        row.insertCell(1).innerText = payment.date;
    });
}
