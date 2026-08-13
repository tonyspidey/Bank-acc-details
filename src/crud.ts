interface Account {
    id?: string;
    accountNumber: string;
    accountHolderName: string;
    accountType: string;
    creationDate: string;
    address: string;
    contactNumber: string;
    balance: string;
    status: string;
}

const API_URL = "http://localhost:3000/accounts";


function generateAccountNumber(): string {
    let num = "";
    for (let i = 0; i < 16; i++) {
        num += Math.floor(Math.random() * 10);
    }
    return num.replace(/(.{4})/g, "$1 ");
}


function loadData(): void {
    fetch(API_URL)
        .then(res => res.json())
        .then((data: Account[]) => {
            renderTable(data.filter(acc => acc.status === "Active"));
        })
        .catch(err => console.error("Load Error:", err));
}

function renderTable(data: Account[]): void {
    const tableBody = document.getElementById("tableBody") as HTMLTableSectionElement;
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

function addAccount(): void {
    const newData: Account = {
        accountNumber: generateAccountNumber(),   
        accountHolderName: (document.getElementById("add-accountHolderName") as HTMLInputElement).value,
        accountType: (document.getElementById("add-accountType") as HTMLInputElement).value,
        creationDate: (document.getElementById("add-creationDate") as HTMLInputElement).value,
        address: (document.getElementById("add-address") as HTMLInputElement).value,
        contactNumber: (document.getElementById("add-contactNumber") as HTMLInputElement).value,
        balance: (document.getElementById("add-balance") as HTMLInputElement).value,
        status: (document.getElementById("add-status") as HTMLSelectElement).value
    };

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newData)
    }).then(() => {
        (document.getElementById("addForm") as HTMLFormElement).reset();
        loadData();
    });
}

function openEditModal(id: string): void {
    fetch(`${API_URL}/${id}`)
        .then(res => res.json())
        .then((data: Account) => {
            (document.getElementById("edit-id") as HTMLInputElement).value = data.id!;
            (document.getElementById("edit-accountNumber") as HTMLInputElement).value = data.accountNumber;
            (document.getElementById("edit-accountHolderName") as HTMLInputElement).value = data.accountHolderName;
            (document.getElementById("edit-accountType") as HTMLInputElement).value = data.accountType;
            (document.getElementById("edit-creationDate") as HTMLInputElement).value = data.creationDate;
            (document.getElementById("edit-address") as HTMLInputElement).value = data.address;
            (document.getElementById("edit-contactNumber") as HTMLInputElement).value = data.contactNumber;
            (document.getElementById("edit-balance") as HTMLInputElement).value = data.balance;
            (document.getElementById("edit-status") as HTMLSelectElement).value = data.status;

            const modal = new (window as any).bootstrap.Modal(document.getElementById("editModal"));
            modal.show();
        });
}

function updateAccount(): void {
    const id = (document.getElementById("edit-id") as HTMLInputElement).value;

    const updatedData: Account = {
        accountNumber: (document.getElementById("edit-accountNumber") as HTMLInputElement).value,
        accountHolderName: (document.getElementById("edit-accountHolderName") as HTMLInputElement).value,
        accountType: (document.getElementById("edit-accountType") as HTMLInputElement).value,
        creationDate: (document.getElementById("edit-creationDate") as HTMLInputElement).value,
        address: (document.getElementById("edit-address") as HTMLInputElement).value,
        contactNumber: (document.getElementById("edit-contactNumber") as HTMLInputElement).value,
        balance: (document.getElementById("edit-balance") as HTMLInputElement).value,
        status: (document.getElementById("edit-status") as HTMLSelectElement).value
    };

    fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData)
    }).then(() => {
        loadData();
    });
}

function deleteAccount(id: string): void {
    if (!confirm("Are you sure you want to delete this account?")) return;

    fetch(`${API_URL}/${id}`, { method: "DELETE" })
        .then(() => loadData());
}

function filterActive(): void {
    fetch(API_URL)
        .then(res => res.json())
        .then((data: Account[]) =>
            renderTable(data.filter(acc => acc.status === "Active"))
        );
}

function filterInactive(): void {
    fetch(API_URL)
        .then(res => res.json())
        .then((data: Account[]) =>
            renderTable(data.filter(acc => acc.status === "Inactive"))
        );
}

window.onload = loadData;
