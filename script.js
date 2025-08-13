const menuItems = [
  { id: 1, name: "Burger", price: 99 },
  { id: 2, name: "Pizza", price: 199 },
  { id: 3, name: "Pasta", price: 149 },
  { id: 4, name: "Coke", price: 49 },
  { id: 5, name: "Fries", price: 89 },
];

let cart = [];

function displayMenu() {
  const menu = document.getElementById("menu");
  menuItems.forEach(item => {
    const div = document.createElement("div");
    div.className = "food-item";
    div.innerHTML = `
      <h3>${item.name}</h3>
      <p>₹${item.price}</p>
      <button onclick="addToCart(${item.id})">Add to Cart</button>
    `;
    menu.appendChild(div);
  });
}

function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  cart.push(item);
  alert(`${item.name} added to cart!`);
}

function showCart() {
  const cartModal = document.getElementById("cartModal");
  const cartItems = document.getElementById("cartItems");
  const totalAmount = document.getElementById("totalAmount");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    cartItems.appendChild(li);
    total += item.price;
  });

  totalAmount.textContent = total;
  cartModal.style.display = "block";
}

function closeCart() {
  document.getElementById("cartModal").style.display = "none";
}

window.onload = displayMenu;
