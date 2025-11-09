interface HasId {
  id: number;
}

interface Product extends HasId {
  name: string;
  price: number;
}

interface User extends HasId {
  name: string;
  age: number;
  isActive: boolean;
}

class DataStore<T extends HasId> {
  constructor() { };

  private data: T[] = [];

  add(item: Omit<T, 'id'>): void {
    const newId = this.data.length > 0
      ? Math.max(...this.data.map(d => d.id)) + 1
      : 1;
    this.data.push({ ...item, id: newId } as T);
  }

  getItem(id: number): T | undefined {
    return this.data.find(item => item.id === id);
  }

  update(id: number, item: Partial<T>): void {
    const index = this.data.findIndex(d => d.id === id);
    if (index !== -1) {
      this.data[index] = { ...this.data[index], ...item } as T;
    }
  }
}

const userStore = new DataStore<User>();
const productStore = new DataStore<Product>();

userStore.add({ name: 'Tato', age: 22, isActive: true });
userStore.add({ name: 'Nika', age: 25, isActive: true });

userStore.update(1, { isActive: false, age: 28 })

productStore.add({ name: 'Laptop', price: 4999.99 });

// productStore.update(1, { age: 31 }) -- Compile Error

function renderUserTable(): void {
  const tbody = document.getElementById('userTableBody') as HTMLTableSectionElement;
  if (!tbody) return;

  tbody.innerHTML = '';
  const users = (userStore as any).data as User[];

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

function renderProductTable(): void {
  const tbody = document.getElementById('productTableBody') as HTMLTableSectionElement;
  if (!tbody) return;

  tbody.innerHTML = '';
  const products = (productStore as any).data as Product[];

  products.forEach(product => {
    const row = tbody.insertRow();
    row.innerHTML = `
      <td>${product.id}</td>
      <td>${product.name}</td>
      <td>$${product.price.toFixed(2)}</td>
    `;
  });
}

document.getElementById('addUserForm')?.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = (document.getElementById('addUserName') as HTMLInputElement).value;
  const age = parseInt((document.getElementById('addUserAge') as HTMLInputElement).value);
  const isActive = (document.getElementById('addUserActive') as HTMLInputElement).checked;

  userStore.add({ name, age, isActive });
  renderUserTable();

  (e.target as HTMLFormElement).reset();
});

document.getElementById('updateUserForm')?.addEventListener('submit', (e) => {
  e.preventDefault();

  const id = parseInt((document.getElementById('updateUserId') as HTMLInputElement).value);
  const name = (document.getElementById('updateUserName') as HTMLInputElement).value;
  const ageStr = (document.getElementById('updateUserAge') as HTMLInputElement).value;
  const isActive = (document.getElementById('updateUserActive') as HTMLInputElement).checked;

  const updates: Partial<User> = {};
  if (name) updates.name = name;
  if (ageStr) updates.age = parseInt(ageStr);
  updates.isActive = isActive;

  userStore.update(id, updates);
  renderUserTable();

  (e.target as HTMLFormElement).reset();
});

document.getElementById('getUserForm')?.addEventListener('submit', (e) => {
  e.preventDefault();

  const id = parseInt((document.getElementById('getUserId') as HTMLInputElement).value);
  const user = userStore.getItem(id);

  const resultDiv = document.getElementById('userResult');
  if (resultDiv) {
    if (user) {
      resultDiv.textContent = JSON.stringify(user, null, 2);
    } else {
      resultDiv.textContent = `User with ID ${id} not found.`;
    }
  }
});

document.getElementById('addProductForm')?.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = (document.getElementById('addProductName') as HTMLInputElement).value;
  const price = parseFloat((document.getElementById('addProductPrice') as HTMLInputElement).value);

  productStore.add({ name, price });
  renderProductTable();

  (e.target as HTMLFormElement).reset();
});

document.getElementById('updateProductForm')?.addEventListener('submit', (e) => {
  e.preventDefault();

  const id = parseInt((document.getElementById('updateProductId') as HTMLInputElement).value);
  const name = (document.getElementById('updateProductName') as HTMLInputElement).value;
  const priceStr = (document.getElementById('updateProductPrice') as HTMLInputElement).value;

  const updates: Partial<Product> = {};
  if (name) updates.name = name;
  if (priceStr) updates.price = parseFloat(priceStr);

  productStore.update(id, updates);
  renderProductTable();

  (e.target as HTMLFormElement).reset();
});

document.getElementById('getProductForm')?.addEventListener('submit', (e) => {
  e.preventDefault();

  const id = parseInt((document.getElementById('getProductId') as HTMLInputElement).value);
  const product = productStore.getItem(id);

  const resultDiv = document.getElementById('productResult');
  if (resultDiv) {
    if (product) {
      resultDiv.textContent = JSON.stringify(product, null, 2);
    } else {
      resultDiv.textContent = `Product with ID ${id} not found.`;
    }
  }
});

renderUserTable();
renderProductTable();

console.log('User Store:', userStore);
console.log('Product Store:', productStore);