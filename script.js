let allProducts = []

let cart =
JSON.parse(
localStorage.getItem("cartItems")
) || []

fetch("./products.json")

.then(response => response.json())

.then(data => {

  allProducts = data

  displayProducts(data)

  updateCart()

})

function displayProducts(products){

  document.getElementById("products").innerHTML = ""

  products.forEach(item => {

    let card = document.createElement("div")

    card.className = "card"

    let itemtitle = document.createElement("h3")

    itemtitle.className = "itemtitle"

    itemtitle.innerText = item.title

    let itemimage = document.createElement("img")

    itemimage.src = item.image

    itemimage.className = "itemimage"

    let itemprice = document.createElement("p")

    itemprice.className = "price"

    itemprice.innerText = "₹ " + item.price

    let itembtn = document.createElement("button")

    itembtn.className = "itembtn"

    itembtn.innerText = "Add to Cart"

    itembtn.addEventListener("click", () => {

      let existingItem =

      cart.find(product =>
        product.id === item.id
      )

      if(existingItem){

        existingItem.quantity += 1

      }

      else{

        cart.push({
          ...item,
          quantity:1
        })

      }

      updateCart()

    })
    card.addEventListener("click",()=>{

  openModal(item)

})

    card.append(

      itemtitle,

      itemimage,

      itemprice,

      itembtn

    )

    document
    .getElementById("products")
    .appendChild(card)

  })

}

/* SEARCH */

document
.getElementById("searchInput")

.addEventListener("input", function(){

  let searchValue =
  this.value.toLowerCase()

  let filteredProducts =

  allProducts.filter(item =>

    item.title.toLowerCase()
    .includes(searchValue)

  )

  displayProducts(filteredProducts)

})

/* UPDATE CART */

function updateCart(){

  document
  .getElementById("cartCount")
  .innerText = cart.length

  let cartItems =
  document.getElementById("cartItems")

  cartItems.innerHTML = ""

  let total = 0

  cart.forEach((item,index)=>{

    total += item.price * item.quantity

    let div =
    document.createElement("div")

    div.className = "cart-item"

    div.innerHTML = `

      <img src="${item.image}" class="cart-image">

      <div>

        <p>${item.title}</p>

        <p>₹${item.price}</p>

        <p>Qty: ${item.quantity}</p>

        <div class="qty-buttons">

          <button
          onclick="increaseQty(${index})">

          +

          </button>

          <button
          onclick="decreaseQty(${index})">

          -

          </button>

        </div>

        <button
        class="remove-btn"
        onclick="removeItem(${index})">

        Remove

        </button>

      </div>

    `

    cartItems.appendChild(div)

  })

  if(cart.length === 0){

    document
    .getElementById("totalPrice")
    .innerText = "Total: ₹0"

  }

  else{

    document
    .getElementById("totalPrice")
    .innerText =
    "Total: ₹" + total.toFixed(2)

  }

  localStorage.setItem(
    "cartItems",
    JSON.stringify(cart)
  )

}

/* REMOVE ITEM */

function removeItem(index){

  cart.splice(index,1)

  updateCart()

}

/* CLEAR CART */

document
.getElementById("clearCartBtn")

.addEventListener("click",()=>{

  cart = []

  updateCart()

})

/* OPEN CART */

document
.getElementById("openCartBtn")

.addEventListener("click",()=>{

  document
  .getElementById("cartPanel")
  .classList.toggle("cart-open")

})

/* CLOSE CART */

document
.getElementById("closeCartBtn")

.addEventListener("click",()=>{

  document
  .getElementById("cartPanel")
  .classList.remove("cart-open")

})

/* INCREASE QUANTITY */

function increaseQty(index){

  cart[index].quantity++

  updateCart()

}

/* DECREASE QUANTITY */

function decreaseQty(index){

  if(cart[index].quantity > 1){

    cart[index].quantity--

  }

  else{

    cart.splice(index,1)

  }

  updateCart()

}
function openModal(item){

  document
  .getElementById("productModal")
  .style.display = "flex"

  document
  .getElementById("modalImage")
  .src = item.image

  document
  .getElementById("modalTitle")
  .innerText = item.title

  document
  .getElementById("modalPrice")
  .innerText = "₹" + item.price

}

document
.getElementById("closeModal")

.addEventListener("click",()=>{

  document
  .getElementById("productModal")
  .style.display = "none"

})