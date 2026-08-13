const API_URL = "http://localhost:3000/accounts";
function generateAccountNumber() {
    let num = "";
    for (let i = 0; i < 16; i++) {
        num += Math.floor(Math.random() * 10);
    }
    return num.replace(/(.{4})/g, "$1 ");
}

function loadData() {
    fetch(API_URL)
        .then(res => res.json())
        .then((data) => {
        renderTable(data.filter(acc => acc.status === "Active"));
    })
        .catch(err => console.error("Load Error:", err));
}

function renderTable(data) {
    const tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";
    data.forEach((item, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.accountNumber}</td>
                <td>${item.accountHolderName}</td>
                <td>${item.accountType}</td>
                <td>${item.creationDate}</td>
                <td>${item.address}</td>
                <td>${item.contactNumber}</td>
                <td>${item.balance}</td>
                <td>${item.status}</td>
                <td><button class="btn btn-warning btn-sm" onclick="openEditModal('${item.id}')">Edit</button></td>
                <td><button class="btn btn-danger btn-sm" onclick="deleteAccount('${item.id}')">Delete</button></td>
            </tr>
        `;
    });
}

function addAccount() {
    const newData = {
        accountNumber: generateAccountNumber(), 
        accountHolderName: document.getElementById("add-accountHolderName").value,
        accountType: document.getElementById("add-accountType").value,
        creationDate: document.getElementById("add-creationDate").value,
        address: document.getElementById("add-address").value,
        contactNumber: document.getElementById("add-contactNumber").value,
        balance: document.getElementById("add-balance").value,
        status: document.getElementById("add-status").value
    };
    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newData)
    }).then(() => {
        document.getElementById("addForm").reset();
        loadData();
    });
}

function openEditModal(id) {
    fetch(`${API_URL}/${id}`)
        .then(res => res.json())
        .then((data) => {
        document.getElementById("edit-id").value = data.id;
        document.getElementById("edit-accountNumber").value = data.accountNumber;
        document.getElementById("edit-accountHolderName").value = data.accountHolderName;
        document.getElementById("edit-accountType").value = data.accountType;
        document.getElementById("edit-creationDate").value = data.creationDate;
        document.getElementById("edit-address").value = data.address;
        document.getElementById("edit-contactNumber").value = data.contactNumber;
        document.getElementById("edit-balance").value = data.balance;
        document.getElementById("edit-status").value = data.status;
        const modal = new window.bootstrap.Modal(document.getElementById("editModal"));
        modal.show();
    });
}

function updateAccount() {
    const id = document.getElementById("edit-id").value;
    const updatedData = {
        accountNumber: document.getElementById("edit-accountNumber").value,
        accountHolderName: document.getElementById("edit-accountHolderName").value,
        accountType: document.getElementById("edit-accountType").value,
        creationDate: document.getElementById("edit-creationDate").value,
        address: document.getElementById("edit-address").value,
        contactNumber: document.getElementById("edit-contactNumber").value,
        balance: document.getElementById("edit-balance").value,
        status: document.getElementById("edit-status").value
    };
    fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData)
    }).then(() => {
        loadData();
    });
}

function deleteAccount(id) {
    if (!confirm("Are you sure you want to delete this account?"))
        return;
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
        .then(() => loadData());
}

function filterActive() {
    fetch(API_URL)
        .then(res => res.json())
        .then((data) => renderTable(data.filter(acc => acc.status === "Active")));
}
function filterInactive() {
    fetch(API_URL)
        .then(res => res.json())
        .then((data) => renderTable(data.filter(acc => acc.status === "Inactive")));
}
window.onload = loadData;
