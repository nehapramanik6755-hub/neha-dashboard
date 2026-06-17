let products = [];
let orders = [
  {amount:200}, {amount:450},{amount:300}
];

const productForm = document.getElementById('productForm');
const productTable = document.getElementById('productTable').querySelector('tbody');

function updateSummary(){
  document.getElementById('totalProduct').innerText=products.length;
   document.getElementById('totalOrders').innerText=orders.length;

let revenue = orders.reduce((sum,o)=>sum+orders.amount,0);
document.getElementById('totalRevenue').innerText = `$${revenue}`;
}
 
productForm.addEventListener('submit', e=>{
  e.preventDefault();
  const name = document.getElementById('productName').value;
  const price = parseFloat(document.getElementById('productPrice').value);
  const category = document.getElementById('productCategory').value;
  const image = document.getElementById('productImage').value || 'https://via.placeholder.com/50';

  products.push({name, price, category, image});
  renderProducts();
  productForm.reset();
  updateSummary();
});



function renderProducts(){
    productTable.innerHTML = '';
    products.forEach((p, i)=>{
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${p.image}" alt="${p.name}"></td>
            <td>${p.name}</td>
            <td>$${p.price}</td>
            <td>${p.category}</td>
            <td>
                <button class="edit" onclick="editProduct(${i})">Edit</button>
                <button class="delete" onclick="deleteProduct(${i})">Delete</button>
            </td>
        `;
        productTable.appendChild(row);
    });
}

function deleteProduct(index){
    products.splice(index,1);
    renderProducts();
    updateSummary();
}

function editProduct(index){
    const p = products[index];
    document.getElementById('productName').value = p.name;
    document.getElementById('productPrice').value = p.price;
    document.getElementById('productCategory').value = p.category;
    document.getElementById('productImage').value = p.image;
    deleteProduct(index);
}

// Chart.js
const salesCtx = document.getElementById('salesChart').getContext('2d');
const salesChart = new Chart(salesCtx, {
    type: 'bar',
    data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun'],
        datasets: [{
            label: 'Monthly Sales',
            data: [1200, 1500, 1000, 2000, 1700, 2500],
            backgroundColor: '#3498db'
        }]
    },
    options: { responsive: true }
});

const categoryCtx = document.getElementById('categoryChart').getContext('2d');
const categoryChart = new Chart(categoryCtx, {
    type: 'pie',
    data: {
        labels: ['Electronics','Clothes','Shoes','Books'],
        datasets: [{
            label: 'Products by Category',
            data: [10,15,7,8],
            backgroundColor: ['#3498db','#2ecc71','#e74c3c','#f1c40f']
        }]
    },
    options: { responsive: true }
});

updateSummary();
