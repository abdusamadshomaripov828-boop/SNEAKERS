let count = 0

const countText = document.getElementById("count")
const cartIcon = document.getElementById("cartIcon")
const cartBox = document.getElementById("cartBox")
const cartContent = document.getElementById("cartContent")


function plus() {
  count++
  countText.innerText = count
}

function minus() {

  if (count > 0) {
    count--
    countText.innerText = count
  }

}

cartIcon.onclick = () => {

  if (cartBox.style.display === "block") {
    cartBox.style.display = "none"
  } else {
    cartBox.style.display = "block"
  }

}


function changeImage(img) {

  document.getElementById("bigImage").src = img.src

}


function addToCart() {

  if (count === 0) return

  cartContent.innerHTML = `
<div class="cart-item">

<img src="product1.jpg">

<div>
<p>Fall Limited Edition Sneakers</p>
<p>$125 x ${count} <b>$${125 * count}</b></p>
</div>

<img src="delete.png" class="delete" onclick="removeItem()">

</div>
`

}


function removeItem() {

  cartContent.innerHTML = '<p class="empty">Your cart is empty</p>'

  count = 0

  countText.innerText = 0

}