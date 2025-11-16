
const products = [
  {
    id: 1,
    name: "T-shirt",
    price: 499,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&h=400&q=80"
  },
  {
    id: 2,
    name: "Shoes",
    price: 999,
    image: "shoes.jpg"
  },
  {
    id: 3,
    name: "Watch",
    price: 1499,
    image: "watch.jpg"
  }
];


let cart = [];


function displayProducts(list) {
  const container = document.getElementById("product-list");
  container.innerHTML = "";
  

  list.forEach(product => {
    
    const card = document.createElement("div");
    card.className = "product";

    
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>Price: ₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    
    container.appendChild(card);
  });
}


function addToCart(productId) {
  const selected = products.find(p => p.id === productId);
  cart.push(selected); 
  updateCartCount();   
}


function updateCartCount() {
  document.getElementById("cart-count").textContent = cart.length;
}


document.getElementById("search").addEventListener("input", function () {
  const text = this.value.toLowerCase(); 
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(text)
  );
  displayProducts(filtered); 
});


displayProducts(products);
updateCartCount();
