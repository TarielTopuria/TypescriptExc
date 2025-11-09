"use strict";
var _a, _b, _c, _d, _e, _f;
class DataStore {
    constructor() {
        this.data = [];
    }
    ;
    add(item) {
        const newId = this.data.length > 0
            ? Math.max(...this.data.map(d => d.id)) + 1
            : 1;
        this.data.push(Object.assign(Object.assign({}, item), { id: newId }));
    }
    getItem(id) {
        return this.data.find(item => item.id === id);
    }
    update(id, item) {
        const index = this.data.findIndex(d => d.id === id);
        if (index !== -1) {
            this.data[index] = Object.assign(Object.assign({}, this.data[index]), item);
        }
    }
}
const userStore = new DataStore();
const productStore = new DataStore();
userStore.add({ name: 'Tato', age: 22, isActive: true });
userStore.add({ name: 'Nika', age: 25, isActive: false });
userStore.update(1, { isActive: false, age: 28 });
productStore.add({ name: 'Laptop', price: 4999.99 });
// productStore.update(1, { age: 31 }) -- Error
function renderUserTable() {
    const tbody = document.getElementById('userTableBody');
    if (!tbody)
        return;
    tbody.innerHTML = '';
    const users = userStore.data;
    users.forEach(user => {
        const row = tbody.insertRow();
        row.innerHTML = `
      <td>${user.id}</td>
      <td>${user.name}</td>
      <td>${user.age}</td>
      <td>${user.isActive ? '✓' : '✗'}</td>
    `;
    });
}
function renderProductTable() {
    const tbody = document.getElementById('productTableBody');
    if (!tbody)
        return;
    tbody.innerHTML = '';
    const products = productStore.data;
    products.forEach(product => {
        const row = tbody.insertRow();
        row.innerHTML = `
      <td>${product.id}</td>
      <td>${product.name}</td>
      <td>$${product.price.toFixed(2)}</td>
    `;
    });
}
(_a = document.getElementById('addUserForm')) === null || _a === void 0 ? void 0 : _a.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('addUserName').value;
    const age = parseInt(document.getElementById('addUserAge').value);
    const isActive = document.getElementById('addUserActive').checked;
    userStore.add({ name, age, isActive });
    renderUserTable();
    e.target.reset();
});
(_b = document.getElementById('updateUserForm')) === null || _b === void 0 ? void 0 : _b.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = parseInt(document.getElementById('updateUserId').value);
    const name = document.getElementById('updateUserName').value;
    const ageStr = document.getElementById('updateUserAge').value;
    const isActive = document.getElementById('updateUserActive').checked;
    const updates = {};
    if (name)
        updates.name = name;
    if (ageStr)
        updates.age = parseInt(ageStr);
    updates.isActive = isActive;
    userStore.update(id, updates);
    renderUserTable();
    e.target.reset();
});
(_c = document.getElementById('getUserForm')) === null || _c === void 0 ? void 0 : _c.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = parseInt(document.getElementById('getUserId').value);
    const user = userStore.getItem(id);
    const resultDiv = document.getElementById('userResult');
    if (resultDiv) {
        if (user) {
            resultDiv.textContent = JSON.stringify(user, null, 2);
        }
        else {
            resultDiv.textContent = `User with ID ${id} not found.`;
        }
    }
});
(_d = document.getElementById('addProductForm')) === null || _d === void 0 ? void 0 : _d.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('addProductName').value;
    const price = parseFloat(document.getElementById('addProductPrice').value);
    productStore.add({ name, price });
    renderProductTable();
    e.target.reset();
});
(_e = document.getElementById('updateProductForm')) === null || _e === void 0 ? void 0 : _e.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = parseInt(document.getElementById('updateProductId').value);
    const name = document.getElementById('updateProductName').value;
    const priceStr = document.getElementById('updateProductPrice').value;
    const updates = {};
    if (name)
        updates.name = name;
    if (priceStr)
        updates.price = parseFloat(priceStr);
    productStore.update(id, updates);
    renderProductTable();
    e.target.reset();
});
(_f = document.getElementById('getProductForm')) === null || _f === void 0 ? void 0 : _f.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = parseInt(document.getElementById('getProductId').value);
    const product = productStore.getItem(id);
    const resultDiv = document.getElementById('productResult');
    if (resultDiv) {
        if (product) {
            resultDiv.textContent = JSON.stringify(product, null, 2);
        }
        else {
            resultDiv.textContent = `Product with ID ${id} not found.`;
        }
    }
});
renderUserTable();
renderProductTable();
console.log('User Store:', userStore);
console.log('Product Store:', productStore);
//# sourceMappingURL=main.js.map