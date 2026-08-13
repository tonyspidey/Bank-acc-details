"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// ================================
// 2. JSON Server URL
// ================================
const JSON_SERVER_ACCOUNTS = "http://localhost:3000/";
// ================================
// 3. LOAD ALL DATA
// ================================
window.addEventListener("DOMContentLoaded", async () => {
    await loadAllFromServer();
});
// Convert JSON from file → Account format
function mapFromJSON(a) {
    return {
        id: a.id,
        accno: a["Account number"],
        holder: a["Account Holder Name"],
        type: a["Account type"],
        date: a["Creation Date"],
        address: a["Address"],
        contact: a["Contact Number"],
        balance: a["Balance"],
        status: a["Status"]
    };
}
// Convert Account → JSON format (when saving)
function mapToJSON(a) {
    return {
        id: a.id,
        "Account number": a.accno,
        "Account Holder Name": a.holder,
        "Account type": a.type,
        "Creation Date": a.date,
        "Address": a.address,
        "Contact Number": a.contact,
        "Balance": a.balance,
        "Status": a.status
    };
}
async function loadAllFromServer() {
    try {
        const res = await fetch(JSON_SERVER_ACCOUNTS);
        const rawData = await res.json();
        const data = rawData.map(mapFromJSON);
        loadTable(data.filter(a => a.status.toLowerCase() === "active"));
    }
    catch (err) {
        console.error("Failed to load accounts:", err);
    }
}
// ================================
// 4. ADD NEW ACCOUNT
// ================================
async function addDetails() {
    const accno = document.getElementById("accno").value.trim();
    const holder = document.getElementById("holder").value.trim();
    const type = document.getElementById("type").value.trim();
    const date = document.getElementById("date").value;
    const address = document.getElementById("address").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const balance = document.getElementById("balance").value.trim();
    const status = document.getElementById("status").value.trim();
    if (!accno || !holder || !type || !date || !address || !contact || !balance || !status) {
        alert("Please fill all fields.");
        return;
    }
    const newAcc = {
        accno,
        holder,
        type,
        date,
        address,
        contact,
        balance,
        status
    };
    const jsonFormatted = mapToJSON(newAcc);
    try {
        await fetch(JSON_SERVER_ACCOUNTS, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(jsonFormatted)
        });
        await loadAllFromServer();
    }
    catch (error) {
        console.error("Error saving to server:", error);
    }
    // Close modal
    const modalEl = document.getElementById("addModal");
    const modal = bootstrap.Modal.getInstance(modalEl);
    if (modal)
        modal.hide();
    document.getElementById("detailsForm").reset();
}
// ================================
// 5. DISPLAY TABLE
// ================================
function loadTable(data) {
    const tbody = document.getElementById("tableBody");
    tbody.innerHTML = "";
    data.forEach((acc, index) => {
        let tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${acc.accno}</td>
            <td>${acc.holder}</td>
            <td>${acc.type}</td>
            <td>${acc.date}</td>
            <td>${acc.address}</td>
            <td>${acc.contact}</td>
            <td>${acc.balance}</td>
            <td>${acc.status}</td>
        `;
        tbody.appendChild(tr);
    });
}
// ================================
// 6. FILTERS
// ================================
async function filterActive() {
    const res = await fetch(JSON_SERVER_ACCOUNTS);
    const raw = await res.json();
    loadTable(raw.map(mapFromJSON).filter(a => a.status.toLowerCase() === "active"));
}
async function filterInactive() {
    const res = await fetch(JSON_SERVER_ACCOUNTS);
    const raw = await res.json();
    loadTable(raw.map(mapFromJSON).filter(a => a.status.toLowerCase() === "inactive"));
}
// expose functions
window.addDetails = addDetails;
window.filterActive = filterActive;
window.filterInactive = filterInactive;
//# sourceMappingURL=crud.js.map