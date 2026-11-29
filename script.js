// Auth DOM elements
const authSection = document.getElementById("auth-section");
const trackerSection = document.getElementById("tracker-section");
const loginTab = document.getElementById("login-tab");
const signupTab = document.getElementById("signup-tab");
const authForm = document.getElementById("auth-form");
const authEmailInput = document.getElementById("auth-email");
const authPasswordInput = document.getElementById("auth-password");
const authSubmitBtn = document.getElementById("auth-submit-btn");
const authSubtitle = document.getElementById("auth-subtitle");
const authError = document.getElementById("auth-error");
const activeUserLabel = document.getElementById("active-user-label");
const logoutBtn = document.getElementById("logout-btn");

// Opening Balance & Summary DOM elements
const addFundsInput = document.getElementById("add-funds-input");
const addFundsBtn = document.getElementById("add-funds-btn");
const resetFundsBtn = document.getElementById("reset-funds-btn");
const openingBalanceEl = document.getElementById("opening-balance");
const totalInEl = document.getElementById("total-in");
const totalOutEl = document.getElementById("total-out");
const totalSavingsEl = document.getElementById("total-savings");
const remainingBalanceEl = document.getElementById("remaining-balance");

// Total Savings Lock DOM elements
const toggleSavingsLockBtn = document.getElementById("toggle-savings-lock-btn");
const savingsUnlockForm = document.getElementById("savings-unlock-form");
const savingsPasswordInput = document.getElementById("savings-password-input");
const savingsLockError = document.getElementById("savings-lock-error");

// Savings Section DOM elements
const savingsGoalLabel = document.getElementById("savings-goal-label");
const savingsForm = document.getElementById("savings-form");
const savingsNoteInput = document.getElementById("savings-note");
const savingsAmountInput = document.getElementById("savings-amount");
const goalInput = document.getElementById("goal-input");
const setGoalBtn = document.getElementById("set-goal-btn");
const savingsProgressBar = document.getElementById("savings-progress-bar");
const savingsList = document.getElementById("savings-list");

// Transaction DOM elements
const transactionForm = document.getElementById("transaction-form");
const txTypeInput = document.getElementById("tx-type");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const isHiddenCheckbox = document.getElementById("is-hidden-checkbox");
const filterType = document.getElementById("filter-type");
const filterCategory = document.getElementById("filter-category");
const transactionList = document.getElementById("transaction-list");

// Smart Billing DOM elements
const billingItemForm = document.getElementById("billing-item-form");
const billItemNameInput = document.getElementById("bill-item-name");
const billItemQtyInput = document.getElementById("bill-item-qty");
const billItemRateInput = document.getElementById("bill-item-rate");
const billItemsTbody = document.getElementById("bill-items-tbody");
const billItemCountEl = document.getElementById("bill-item-count");
const billGrandTotalEl = document.getElementById("bill-grand-total");
const addBillToExpensesBtn = document.getElementById("add-bill-to-expenses-btn");
const clearBillBtn = document.getElementById("clear-bill-btn");

// Equal Bill Split DOM elements
const splitForm = document.getElementById("split-form");
const splitTitleInput = document.getElementById("split-title");
const splitTotalInput = document.getElementById("split-total");
const splitPayerInput = document.getElementById("split-payer");
const splitCountInput = document.getElementById("split-count");
const splitNamesInput = document.getElementById("split-names");
const splitResultBox = document.getElementById("split-result-box");
const splitResultHeading = document.getElementById("split-result-heading");
const splitResultSubtext = document.getElementById("split-result-subtext");
const splitBreakdownList = document.getElementById("split-breakdown-list");
const addSplitToTxBtn = document.getElementById("add-split-to-tx-btn");
const saveSplitHistoryBtn = document.getElementById("save-split-history-btn");
const savedSplitsWrapper = document.getElementById("saved-splits-wrapper");
const savedSplitsList = document.getElementById("saved-splits-list");

// Hidden Vault DOM elements
const toggleVaultBtn = document.getElementById("toggle-vault-btn");
const vaultUnlockForm = document.getElementById("vault-unlock-form");
const vaultPasswordInput = document.getElementById("vault-password-input");
const vaultError = document.getElementById("vault-error");
const vaultContent = document.getElementById("vault-content");
const hiddenInTotalEl = document.getElementById("hidden-in-total");
const hiddenOutTotalEl = document.getElementById("hidden-out-total");
const hiddenTransactionList = document.getElementById("hidden-transaction-list");

// Edit Modal DOM elements
const editModal = document.getElementById("edit-modal");
const editModalTitle = document.getElementById("edit-modal-title");
const editModalForm = document.getElementById("edit-modal-form");
const editModalFields = document.getElementById("edit-modal-fields");
const closeEditModalBtn = document.getElementById("close-edit-modal-btn");
const cancelEditModalBtn = document.getElementById("cancel-edit-modal-btn");

// App state
let authMode = "login";
let currentUserEmail = localStorage.getItem("currentUserEmail") || null;
let openingBalance = 0;
let savingsGoal = 0;
let savings = [];
let transactions = [];
let savedSplits = [];
let billItems = [];
let activeSplitPreview = null;
let isVaultUnlocked = false;
let isSavingsUnlocked = false;
let editingContext = null;

dateInput.valueAsDate = new Date();

// Modal helpers
function closeEditModal() {
  editModal.classList.add("hidden");
  editModalFields.innerHTML = "";
  editingContext = null;
}

closeEditModalBtn.addEventListener("click", closeEditModal);
cancelEditModalBtn.addEventListener("click", closeEditModal);
editModal.addEventListener("click", (e) => {
  if (e.target === editModal) closeEditModal();
});

function openEditModal(title, fieldsHtml, onSave) {
  editingContext = onSave;
  editModalTitle.textContent = title;
  editModalFields.innerHTML = fieldsHtml;
  editModal.classList.remove("hidden");
  const firstInput = editModalFields.querySelector("input, select");
  if (firstInput) firstInput.focus();
}

editModalForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (typeof editingContext === "function") {
    editingContext();
  }
});

// Storage helpers
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || {};
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function getUserStorageKey(email) {
  return `trackerData_${email}`;
}

function loadUserData(email) {
  const saved = JSON.parse(localStorage.getItem(getUserStorageKey(email))) || {};
  openingBalance = parseFloat(saved.openingBalance ?? saved.budget) || 0;
  savingsGoal = parseFloat(saved.savingsGoal) || 0;
  savings = Array.isArray(saved.savings) ? saved.savings : [];
  savedSplits = Array.isArray(saved.savedSplits) ? saved.savedSplits : [];

  const rawList = Array.isArray(saved.transactions)
    ? saved.transactions
    : Array.isArray(saved.expenses)
    ? saved.expenses
    : [];

  transactions = rawList.map((item) => ({
    ...item,
    type: item.type === "in" ? "in" : "out",
  }));
}

function saveUserData() {
  if (!currentUserEmail) return;
  localStorage.setItem(
    getUserStorageKey(currentUserEmail),
    JSON.stringify({ openingBalance, savingsGoal, savings, transactions, savedSplits })
  );
}

// Auth tabs
function setAuthMode(mode) {
  authMode = mode;
  authError.textContent = "";

  if (mode === "login") {
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
    authSubmitBtn.textContent = "Login";
    authSubtitle.textContent = "Sign in to access your cashflow, billing, split, and savings tracker.";
  } else {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
    authSubmitBtn.textContent = "Create Account";
    authSubtitle.textContent = "Create a new local account with your email and password.";
  }
}

loginTab.addEventListener("click", () => setAuthMode("login"));
signupTab.addEventListener("click", () => setAuthMode("signup"));

// Lock helpers
function lockVault() {
  isVaultUnlocked = false;
  vaultUnlockForm.classList.add("hidden");
  vaultContent.classList.add("hidden");
  vaultPasswordInput.value = "";
  vaultError.textContent = "";
  toggleVaultBtn.textContent = "Unlock Vault";
}

function lockSavingsSummary() {
  isSavingsUnlocked = false;
  savingsUnlockForm.classList.add("hidden");
  savingsPasswordInput.value = "";
  savingsLockError.textContent = "";
  toggleSavingsLockBtn.textContent = "Unlock";
}

function syncView() {
  if (currentUserEmail) {
    authSection.classList.add("hidden");
    trackerSection.classList.remove("hidden");
    activeUserLabel.textContent = `Signed in as ${currentUserEmail}`;
    loadUserData(currentUserEmail);
    filterType.value = "All";
    filterCategory.value = "All";
    activeSplitPreview = null;
    splitResultBox.classList.add("hidden");
    billItems = [];
    renderBillTable();
    lockVault();
    lockSavingsSummary();
    saveAndRender();
  } else {
    trackerSection.classList.add("hidden");
    authSection.classList.remove("hidden");
    authForm.reset();
    authError.textContent = "";
  }
}

// Login / Signup submit
authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  authError.textContent = "";

  const email = authEmailInput.value.trim().toLowerCase();
  const password = authPasswordInput.value;

  if (!email || password.length < 6) {
    authError.textContent = "Enter a valid email and a password of at least 6 characters.";
    return;
  }

  const users = getUsers();

  if (authMode === "signup") {
    if (users[email]) {
      authError.textContent = "An account with this email already exists. Try logging in.";
      return;
    }
    users[email] = { password };
    saveUsers(users);
    currentUserEmail = email;
    localStorage.setItem("currentUserEmail", currentUserEmail);
    saveUserData();
    syncView();
  } else {
    if (!users[email] || users[email].password !== password) {
      authError.textContent = "Invalid email or password.";
      return;
    }
    currentUserEmail = email;
    localStorage.setItem("currentUserEmail", currentUserEmail);
    syncView();
  }
});

// Logout
logoutBtn.addEventListener("click", () => {
  currentUserEmail = null;
  localStorage.removeItem("currentUserEmail");
  openingBalance = 0;
  savingsGoal = 0;
  savings = [];
  transactions = [];
  savedSplits = [];
  billItems = [];
  activeSplitPreview = null;
  lockVault();
  lockSavingsSummary();
  syncView();
});

// Update Summary Cards & Savings Progress
function updateSummary() {
  const publicTransactions = transactions.filter((item) => !item.hidden);

  const totalIn = publicTransactions
    .filter((item) => item.type === "in")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalOut = publicTransactions
    .filter((item) => item.type === "out")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalSaved = savings.reduce((sum, item) => sum + item.amount, 0);

  const visibleSavingsForBalance = isSavingsUnlocked ? totalSaved : 0;
  const remaining = openingBalance + totalIn - totalOut - visibleSavingsForBalance;

  openingBalanceEl.textContent = `₹${openingBalance.toFixed(2)}`;
  totalInEl.textContent = `+₹${totalIn.toFixed(2)}`;
  totalOutEl.textContent = `-₹${totalOut.toFixed(2)}`;

  if (isSavingsUnlocked) {
    totalSavingsEl.textContent = `₹${totalSaved.toFixed(2)}`;
    totalSavingsEl.classList.remove("locked-value");
  } else {
    totalSavingsEl.textContent = "₹••••••";
    totalSavingsEl.classList.add("locked-value");
  }

  remainingBalanceEl.textContent = `₹${remaining.toFixed(2)}`;

  if (remaining < 0) {
    remainingBalanceEl.classList.add("over-budget");
  } else {
    remainingBalanceEl.classList.remove("over-budget");
  }

  savingsGoalLabel.textContent = `Savings Goal: ₹${savingsGoal.toFixed(2)}`;
  if (savingsGoal > 0) {
    const percent = Math.min((totalSaved / savingsGoal) * 100, 100);
    savingsProgressBar.style.width = `${percent}%`;
  } else {
    savingsProgressBar.style.width = "0%";
  }
}

// Render Savings Entries with Edit & Delete
function renderSavings() {
  savingsList.innerHTML = "";
  savings.forEach((entry) => {
    const li = document.createElement("li");
    li.classList.add("mini-item");
    li.innerHTML = `
      <span><strong>${entry.note}:</strong> ₹${entry.amount.toFixed(2)}</span>
      <div class="mini-item-btns">
        <button type="button" class="mini-edit-btn" title="Edit" onclick="editSaving(${entry.id})">Edit</button>
        <button type="button" class="mini-del-btn" title="Remove" onclick="deleteSaving(${entry.id})">&times;</button>
      </div>
    `;
    savingsList.appendChild(li);
  });
}

function editSaving(id) {
  const target = savings.find((item) => item.id === id);
  if (!target) return;

  openEditModal(
    "Edit Savings Entry",
    `
      <div class="modal-field">
        <label for="edit-saving-note">Savings Note</label>
        <input type="text" id="edit-saving-note" value="${target.note.replace(/"/g, "&quot;")}" required />
      </div>
      <div class="modal-field">
        <label for="edit-saving-amount">Amount (₹)</label>
        <input type="number" id="edit-saving-amount" value="${target.amount}" min="0.01" step="0.01" required />
      </div>
    `,
    () => {
      const note = document.getElementById("edit-saving-note").value.trim();
      const amount = parseFloat(document.getElementById("edit-saving-amount").value);
      if (!note || isNaN(amount) || amount <= 0) {
        alert("Sahi savings note aur amount darj karein.");
        return;
      }
      savings = savings.map((item) => (item.id === id ? { ...item, note, amount } : item));
      closeEditModal();
      saveAndRender();
    }
  );
}

// Smart Billing Logic with Edit & Delete
function calculateBillTotal() {
  const grandTotal = billItems.reduce((sum, item) => sum + item.qty * item.rate, 0);
  billItemCountEl.textContent = String(billItems.length);
  billGrandTotalEl.textContent = `₹${grandTotal.toFixed(2)}`;
  return grandTotal;
}

function renderBillTable() {
  billItemsTbody.innerHTML = "";

  if (billItems.length === 0) {
    billItemsTbody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-msg">Koi item add nahi kiya gaya. Upar Aam, Kela, Santra add karein.</td>
      </tr>
    `;
    calculateBillTotal();
    return;
  }

  billItems.forEach((item) => {
    const lineTotal = item.qty * item.rate;
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${item.name}</strong></td>
      <td>${item.qty}</td>
      <td>₹${item.rate.toFixed(2)}</td>
      <td><strong>₹${lineTotal.toFixed(2)}</strong></td>
      <td>
        <div class="row-action-btns">
          <button type="button" class="edit-btn" onclick="editBillItem(${item.id})">Edit</button>
          <button type="button" class="delete-btn" onclick="deleteBillItem(${item.id})">Remove</button>
        </div>
      </td>
    `;
    billItemsTbody.appendChild(tr);
  });

  calculateBillTotal();
}

function editBillItem(id) {
  const target = billItems.find((item) => item.id === id);
  if (!target) return;

  openEditModal(
    "Edit Bill Item",
    `
      <div class="modal-field">
        <label for="edit-bill-name">Item Name</label>
        <input type="text" id="edit-bill-name" value="${target.name.replace(/"/g, "&quot;")}" required />
      </div>
      <div class="modal-field">
        <label for="edit-bill-qty">Quantity</label>
        <input type="number" id="edit-bill-qty" value="${target.qty}" min="0.01" step="0.01" required />
      </div>
      <div class="modal-field">
        <label for="edit-bill-rate">Rate (₹)</label>
        <input type="number" id="edit-bill-rate" value="${target.rate}" min="0" step="0.01" required />
      </div>
    `,
    () => {
      const name = document.getElementById("edit-bill-name").value.trim();
      const qty = parseFloat(document.getElementById("edit-bill-qty").value);
      const rate = parseFloat(document.getElementById("edit-bill-rate").value);
      if (!name || isNaN(qty) || qty <= 0 || isNaN(rate) || rate < 0) {
        alert("Sahi item name, quantity aur rate darj karein.");
        return;
      }
      billItems = billItems.map((item) => (item.id === id ? { ...item, name, qty, rate } : item));
      closeEditModal();
      renderBillTable();
    }
  );
}

billingItemForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = billItemNameInput.value.trim();
  const qty = parseFloat(billItemQtyInput.value);
  const rate = parseFloat(billItemRateInput.value);

  if (!name || isNaN(qty) || qty <= 0 || isNaN(rate) || rate < 0) {
    alert("Sahi item name, quantity aur rate darj karein.");
    return;
  }

  billItems.push({
    id: Date.now() + Math.random(),
    name,
    qty,
    rate,
  });

  billItemNameInput.value = "";
  billItemQtyInput.value = "";
  billItemRateInput.value = "";
  billItemNameInput.focus();
  renderBillTable();
});

function deleteBillItem(id) {
  billItems = billItems.filter((item) => item.id !== id);
  renderBillTable();
}

clearBillBtn.addEventListener("click", () => {
  billItems = [];
  renderBillTable();
});

addBillToExpensesBtn.addEventListener("click", () => {
  if (billItems.length === 0) {
    alert("Pehle kam se kam ek item (jaise Aam, Kela, Santra) bill mein add karein.");
    return;
  }

  const grandTotal = calculateBillTotal();
  if (grandTotal <= 0) {
    alert("Bill total ₹0 se zyada hona chahiye.");
    return;
  }

  const summaryItems = billItems.map((i) => `${i.qty} ${i.name}`).join(", ");
  const newTx = {
    id: Date.now(),
    type: "out",
    title: `Bill (${summaryItems})`,
    amount: parseFloat(grandTotal.toFixed(2)),
    category: "Food",
    date: new Date().toISOString().split("T")[0],
    hidden: false,
  };

  transactions.unshift(newTx);
  saveAndRender();
  alert(`₹${grandTotal.toFixed(2)} ka bill Transaction History mein add ho gaya hai.`);
});

// Equal Bill Split Calculation & Rendering
function buildSplitRecord(title, totalAmount, payer, count, rawNames, id = Date.now(), date = new Date().toISOString().split("T")[0]) {
  const perPersonShare = totalAmount / count;
  const participants = [];

  for (let i = 0; i < count; i++) {
    let personName = rawNames[i];
    if (!personName) {
      personName = i === 0 ? payer : `Ladka ${i + 1}`;
    }
    const isPayer =
      personName.toLowerCase() === payer.toLowerCase() || (rawNames.length === 0 && i === 0);
    participants.push({
      name: personName,
      isPayer,
      share: perPersonShare,
    });
  }

  return {
    id,
    title,
    totalAmount,
    payer,
    count,
    names: rawNames,
    perPersonShare,
    participants,
    date,
  };
}

splitForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = splitTitleInput.value.trim();
  const totalAmount = parseFloat(splitTotalInput.value);
  const payer = splitPayerInput.value.trim();
  const count = parseInt(splitCountInput.value, 10);
  const rawNames = splitNamesInput.value
    .split(",")
    .map((n) => n.trim())
    .filter(Boolean);

  if (!title || !payer || isNaN(totalAmount) || totalAmount <= 0 || isNaN(count) || count < 2) {
    alert("Total amount aur kam se kam 2 ladko ki sankhya darj karein.");
    return;
  }

  activeSplitPreview = buildSplitRecord(title, totalAmount, payer, count, rawNames);
  renderSplitPreview();
});

function renderSplitPreview() {
  if (!activeSplitPreview) return;

  const { title, totalAmount, payer, count, perPersonShare, participants } = activeSplitPreview;
  const toCollect = totalAmount - perPersonShare;

  splitResultBox.classList.remove("hidden");
  splitResultHeading.textContent = `${title} — ₹${perPersonShare.toFixed(2)} per ladka`;
  splitResultSubtext.textContent = `Total ₹${totalAmount.toFixed(2)} paid by ${payer} (${count} ladke). Baaki ${count - 1} ladko se total ₹${toCollect.toFixed(2)} lena hai.`;

  splitBreakdownList.innerHTML = "";
  participants.forEach((p) => {
    const li = document.createElement("li");
    li.classList.add("split-person-card");
    if (p.isPayer) li.classList.add("is-payer");

    li.innerHTML = `
      <div>
        <span class="split-person-name">${p.name}</span>
        <span class="split-person-role">${p.isPayer ? "Paid full bill" : `Pays ${payer}`}</span>
      </div>
      <span class="split-person-share">₹${p.share.toFixed(2)}</span>
    `;
    splitBreakdownList.appendChild(li);
  });
}

// Add personal share directly to main Transaction History
addSplitToTxBtn.addEventListener("click", () => {
  if (!activeSplitPreview) return;

  const newTx = {
    id: Date.now(),
    type: "out",
    title: `${activeSplitPreview.title} (Split share - paid to ${activeSplitPreview.payer})`,
    amount: parseFloat(activeSplitPreview.perPersonShare.toFixed(2)),
    category: "Food",
    date: activeSplitPreview.date,
    hidden: false,
  };

  transactions.unshift(newTx);
  saveAndRender();
  alert(`₹${activeSplitPreview.perPersonShare.toFixed(2)} aapke Transaction History mein add ho gaya hai.`);
});

// Save group split record
saveSplitHistoryBtn.addEventListener("click", () => {
  if (!activeSplitPreview) return;

  const alreadySaved = savedSplits.some((s) => s.id === activeSplitPreview.id);
  if (!alreadySaved) {
    savedSplits.unshift({ ...activeSplitPreview });
    saveAndRender();
  }
});

function editSavedSplit(id) {
  const target = savedSplits.find((item) => item.id === id);
  if (!target) return;

  const existingNames = Array.isArray(target.names)
    ? target.names.join(", ")
    : (target.participants || []).map((p) => p.name).join(", ");

  openEditModal(
    "Edit Saved Group Split",
    `
      <div class="modal-field">
        <label for="edit-split-title">Expense Title</label>
        <input type="text" id="edit-split-title" value="${target.title.replace(/"/g, "&quot;")}" required />
      </div>
      <div class="modal-field">
        <label for="edit-split-total">Total Amount (₹)</label>
        <input type="number" id="edit-split-total" value="${target.totalAmount}" min="1" step="0.01" required />
      </div>
      <div class="modal-field">
        <label for="edit-split-payer">Paid By</label>
        <input type="text" id="edit-split-payer" value="${target.payer.replace(/"/g, "&quot;")}" required />
      </div>
      <div class="modal-field">
        <label for="edit-split-count">Total Ladke</label>
        <input type="number" id="edit-split-count" value="${target.count}" min="2" step="1" required />
      </div>
      <div class="modal-field">
        <label for="edit-split-names">Names (comma separated)</label>
        <input type="text" id="edit-split-names" value="${existingNames.replace(/"/g, "&quot;")}" />
      </div>
    `,
    () => {
      const title = document.getElementById("edit-split-title").value.trim();
      const totalAmount = parseFloat(document.getElementById("edit-split-total").value);
      const payer = document.getElementById("edit-split-payer").value.trim();
      const count = parseInt(document.getElementById("edit-split-count").value, 10);
      const rawNames = document
        .getElementById("edit-split-names")
        .value.split(",")
        .map((n) => n.trim())
        .filter(Boolean);

      if (!title || !payer || isNaN(totalAmount) || totalAmount <= 0 || isNaN(count) || count < 2) {
        alert("Sahi split details aur kam se kam 2 ladke darj karein.");
        return;
      }

      const updated = buildSplitRecord(title, totalAmount, payer, count, rawNames, target.id, target.date);
      savedSplits = savedSplits.map((item) => (item.id === id ? updated : item));
      closeEditModal();
      saveAndRender();
    }
  );
}

function deleteSavedSplit(id) {
  savedSplits = savedSplits.filter((item) => item.id !== id);
  saveAndRender();
}

function renderSavedSplits() {
  if (savedSplits.length === 0) {
    savedSplitsWrapper.classList.add("hidden");
    savedSplitsList.innerHTML = "";
    return;
  }

  savedSplitsWrapper.classList.remove("hidden");
  savedSplitsList.innerHTML = "";

  savedSplits.forEach((split) => {
    const li = document.createElement("li");
    li.classList.add("expense-item", "item-split");
    li.innerHTML = `
      <div class="expense-info">
        <h4>
          ${split.title}
          <span class="type-badge split">${split.count} Ladke</span>
        </h4>
        <small>Paid by ${split.payer} • Total ₹${split.totalAmount.toFixed(2)} • ${split.date}</small>
      </div>
      <div class="expense-actions">
        <span class="expense-amount split">₹${split.perPersonShare.toFixed(2)} / each</span>
        <button type="button" class="edit-btn" onclick="editSavedSplit(${split.id})">Edit</button>
        <button type="button" class="delete-btn" onclick="deleteSavedSplit(${split.id})">Delete</button>
      </div>
    `;
    savedSplitsList.appendChild(li);
  });
}

// Build single transaction HTML with Edit, Hide/Unhide, and Delete
function createTransactionItem(tx, isHiddenView) {
  const isIncoming = tx.type === "in";
  const sign = isIncoming ? "+" : "-";
  const badgeLabel = isIncoming ? "In" : "Out";
  const toggleBtnText = isHiddenView ? "Unhide" : "Hide";

  const li = document.createElement("li");
  li.classList.add("expense-item");
  if (isIncoming) li.classList.add("item-in");

  li.innerHTML = `
    <div class="expense-info">
      <h4>
        ${tx.title}
        <span class="type-badge ${tx.type}">${badgeLabel}</span>
      </h4>
      <small>${tx.category} • ${tx.date}</small>
    </div>
    <div class="expense-actions">
      <span class="expense-amount ${tx.type}">${sign}₹${tx.amount.toFixed(2)}</span>
      <button type="button" class="edit-btn" onclick="editTransaction(${tx.id})">Edit</button>
      <button type="button" class="move-btn" onclick="toggleTransactionVisibility(${tx.id})">${toggleBtnText}</button>
      <button type="button" class="delete-btn" onclick="deleteTransaction(${tx.id})">Delete</button>
    </div>
  `;
  return li;
}

function editTransaction(id) {
  const target = transactions.find((item) => item.id === id);
  if (!target) return;

  const categories = [
    "Food",
    "Travel",
    "Bills",
    "Shopping",
    "Study",
    "Allowance",
    "Freelance",
    "Other",
  ];

  const categoryOptions = categories
    .map(
      (cat) =>
        `<option value="${cat}" ${target.category === cat ? "selected" : ""}>${cat}</option>`
    )
    .join("");

  openEditModal(
    "Edit Transaction",
    `
      <div class="modal-field">
        <label for="edit-tx-type">Type</label>
        <select id="edit-tx-type">
          <option value="out" ${target.type === "out" ? "selected" : ""}>Amount Out (-)</option>
          <option value="in" ${target.type === "in" ? "selected" : ""}>Amount In (+)</option>
        </select>
      </div>
      <div class="modal-field">
        <label for="edit-tx-title">Title</label>
        <input type="text" id="edit-tx-title" value="${target.title.replace(/"/g, "&quot;")}" required />
      </div>
      <div class="modal-field">
        <label for="edit-tx-amount">Amount (₹)</label>
        <input type="number" id="edit-tx-amount" value="${target.amount}" min="0.01" step="0.01" required />
      </div>
      <div class="modal-field">
        <label for="edit-tx-category">Category</label>
        <select id="edit-tx-category">${categoryOptions}</select>
      </div>
      <div class="modal-field">
        <label for="edit-tx-date">Date</label>
        <input type="date" id="edit-tx-date" value="${target.date}" required />
      </div>
    `,
    () => {
      const type = document.getElementById("edit-tx-type").value;
      const title = document.getElementById("edit-tx-title").value.trim();
      const amount = parseFloat(document.getElementById("edit-tx-amount").value);
      const category = document.getElementById("edit-tx-category").value;
      const date = document.getElementById("edit-tx-date").value;

      if (!title || isNaN(amount) || amount <= 0 || !date) {
        alert("Sahi transaction details darj karein.");
        return;
      }

      transactions = transactions.map((item) =>
        item.id === id ? { ...item, type, title, amount, category, date } : item
      );
      closeEditModal();
      saveAndRender();
    }
  );
}

// Render Public Transactions
function renderTransactions() {
  const selectedType = filterType.value;
  const selectedCategory = filterCategory.value;
  transactionList.innerHTML = "";

  const publicTransactions = transactions.filter((item) => !item.hidden);
  const filteredTransactions = publicTransactions.filter((item) => {
    const matchesType = selectedType === "All" || item.type === selectedType;
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchesType && matchesCategory;
  });

  if (filteredTransactions.length === 0) {
    transactionList.innerHTML = `<li class="empty-msg">No transactions found.</li>`;
    return;
  }

  filteredTransactions.forEach((tx) => {
    transactionList.appendChild(createTransactionItem(tx, false));
  });
}

// Render Hidden Transactions inside Vault
function renderHiddenTransactions() {
  const hiddenTransactions = transactions.filter((item) => item.hidden);

  const hiddenIn = hiddenTransactions
    .filter((item) => item.type === "in")
    .reduce((sum, item) => sum + item.amount, 0);

  const hiddenOut = hiddenTransactions
    .filter((item) => item.type === "out")
    .reduce((sum, item) => sum + item.amount, 0);

  hiddenInTotalEl.textContent = `+₹${hiddenIn.toFixed(2)}`;
  hiddenOutTotalEl.textContent = `-₹${hiddenOut.toFixed(2)}`;
  hiddenTransactionList.innerHTML = "";

  if (hiddenTransactions.length === 0) {
    hiddenTransactionList.innerHTML = `<li class="empty-msg">No hidden records saved.</li>`;
    return;
  }

  hiddenTransactions.forEach((tx) => {
    hiddenTransactionList.appendChild(createTransactionItem(tx, true));
  });
}

function saveAndRender() {
  saveUserData();
  updateSummary();
  renderSavings();
  renderSavedSplits();
  renderTransactions();
  if (isVaultUnlocked) {
    renderHiddenTransactions();
  }
}

// Total Savings Card Lock / Unlock
toggleSavingsLockBtn.addEventListener("click", () => {
  if (isSavingsUnlocked) {
    lockSavingsSummary();
    updateSummary();
  } else {
    savingsUnlockForm.classList.toggle("hidden");
    savingsLockError.textContent = "";
    savingsPasswordInput.focus();
  }
});

savingsUnlockForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const users = getUsers();
  const enteredPassword = savingsPasswordInput.value;

  if (users[currentUserEmail] && users[currentUserEmail].password === enteredPassword) {
    isSavingsUnlocked = true;
    savingsUnlockForm.classList.add("hidden");
    savingsPasswordInput.value = "";
    savingsLockError.textContent = "";
    toggleSavingsLockBtn.textContent = "Lock";
    updateSummary();
  } else {
    savingsLockError.textContent = "Wrong password.";
  }
});

// Add Money to Existing Opening Balance
addFundsBtn.addEventListener("click", () => {
  const value = parseFloat(addFundsInput.value);
  if (isNaN(value) || value <= 0) {
    alert("Please enter a valid amount to add.");
    return;
  }
  openingBalance += value;
  addFundsInput.value = "";
  saveAndRender();
});

// Reset Opening Balance to ₹0
resetFundsBtn.addEventListener("click", () => {
  openingBalance = 0;
  addFundsInput.value = "";
  saveAndRender();
});

// Set Savings Goal
setGoalBtn.addEventListener("click", () => {
  const value = parseFloat(goalInput.value);
  if (isNaN(value) || value <= 0) {
    alert("Please enter a valid savings goal.");
    return;
  }
  savingsGoal = value;
  goalInput.value = "";
  saveAndRender();
});

// Add Savings Entry
savingsForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const newSaving = {
    id: Date.now(),
    note: savingsNoteInput.value.trim(),
    amount: parseFloat(savingsAmountInput.value),
  };
  savings.unshift(newSaving);
  savingsForm.reset();
  saveAndRender();
});

function deleteSaving(id) {
  savings = savings.filter((item) => item.id !== id);
  saveAndRender();
}

// Add New Transaction (Amount In or Amount Out)
transactionForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const newTx = {
    id: Date.now(),
    type: txTypeInput.value,
    title: titleInput.value.trim(),
    amount: parseFloat(amountInput.value),
    category: categoryInput.value,
    date: dateInput.value,
    hidden: isHiddenCheckbox.checked,
  };
  transactions.unshift(newTx);
  transactionForm.reset();
  dateInput.valueAsDate = new Date();
  saveAndRender();
});

// Move between Public and Hidden list
function toggleTransactionVisibility(id) {
  transactions = transactions.map((item) =>
    item.id === id ? { ...item, hidden: !item.hidden } : item
  );
  saveAndRender();
}

function deleteTransaction(id) {
  transactions = transactions.filter((item) => item.id !== id);
  saveAndRender();
}

filterType.addEventListener("change", renderTransactions);
filterCategory.addEventListener("change", renderTransactions);

// Unlock / Lock Hidden Vault
toggleVaultBtn.addEventListener("click", () => {
  if (isVaultUnlocked) {
    lockVault();
  } else {
    vaultUnlockForm.classList.toggle("hidden");
    vaultError.textContent = "";
    vaultPasswordInput.focus();
  }
});

vaultUnlockForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const users = getUsers();
  const enteredPassword = vaultPasswordInput.value;

  if (users[currentUserEmail] && users[currentUserEmail].password === enteredPassword) {
    isVaultUnlocked = true;
    vaultUnlockForm.classList.add("hidden");
    vaultContent.classList.remove("hidden");
    vaultPasswordInput.value = "";
    vaultError.textContent = "";
    toggleVaultBtn.textContent = "Lock Vault";
    renderHiddenTransactions();
  } else {
    vaultError.textContent = "Incorrect password. Vault remains locked.";
  }
});

// Initialize on page load
syncView();