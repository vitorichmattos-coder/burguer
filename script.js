const menu = document.getElementById("menu");
const cardBtn = document.getElementById("card-btn");
const cartCount = document.getElementById("cartModal");
const cardItensContainer = document.getElementById("card-itens");
const cardTotal = document.getElementById("cart-total");
const addNum = document.getElementById("cart-count");
const closeModalBtn = document.getElementById("close-modal-btn");
const checkoutBtn = document.getElementById("checkout-btn");
const campoAddress = document.getElementById("address");
const addAlerta = document.getElementById("addAlerta");
 

let cart = [];

// abrir o modal
cardBtn.addEventListener("click", function () {
  updateCartModal();
  cartCount.style.display = "flex";
});
// fechar o modal

cartCount.addEventListener("click", function (event) {
  if (event.target === cartCount) {
    cartCount.style.display = "none";
  }
});

closeModalBtn.addEventListener("click", function () {
  cartCount.style.display = "none";
});

//add itens no carrinho(modal)

menu.addEventListener("click", function (event) {
  let parentButton = event.target.closest(".add-to-cart-btn");

  addNum.innerHTML = parseInt(addNum.innerHTML) + 1;

  if (parentButton) {
    const name = parentButton.getAttribute("data-name");
    const price = parseFloat(parentButton.getAttribute("data-price"));
    addCart(name, price);
  }
});
// função para adicionar itens no carrinho(modal)
function addCart(name, price) {
  const existingItem = cart.find((item) => item.name === name);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }

  updateCartModal();
}

// Atualiar ocarrinho (modal)
function updateCartModal() {
  cardItensContainer.innerHTML = "";
  let = total = 0;

  cart.forEach((item) => {
    const cartItemElement = document.createElement("div");
    cartItemElement.classList.add(
      "flex",
      "justify-between",
      "mb-4",
      "flex-col",
    );
    cartItemElement.innerHTML = `

<div style=" border: 1px solid black; padding: 5px "  class=" flex  intems-center justify-between">

<div >
<p class="font-bold">${item.name}</p>
<p> Qtd: ${item.quantity}</p>
<p class="font-medium mt-2">R$ ${item.price.toFixed(2)}</p>
</div>


<button class="remuve-item-btn" data-name="${item.name}">
remover
</button>


</div>


`;

    total += item.price * item.quantity;

    cardItensContainer.appendChild(cartItemElement);
  });
  cardTotal.textContent = total.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
//função para remover um item do carrinho(modal)

cardItensContainer.addEventListener("click", function (event) {
  if (event.target.classList.contains("remuve-item-btn")) {
    const name = event.target.getAttribute("data-name");

    removeItensCart(name);
  }
});

function removeItensCart(name) {
  const index = cart.findIndex((item) => item.name === name);

  if (index !== -1) {
    const item = cart[index];

    if (item.quantity > 1) {
      item.quantity -= 1;
      updateCartModal();
      return;
    }

    cart.splice(index, 1);
    updateCartModal();
  }
}

campoAddress.addEventListener("input", function (event) {
  let imputValue = event.target.value;
  if (imputValue !== "") {
    addAlerta.classList.add("hidden");
    campoAddress.style.border = "1px solid black";
  }
});


//finalizar pedido
checkoutBtn.addEventListener("click", function () {

const isOpen = checkRestaurantopen();
if(!isOpen){
Toastify({
  text: "Ops o restaurante está fechado no momento !",
  duration: 3000,
  close: true,
  gravity: "top", // `top` or `bottom`
  position: "right", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "red",
  },
}).showToast();
}


  if (cart.length === 0) return;
  if (campoAddress.value === "") {
    addAlerta.classList.remove("hidden");
    campoAddress.style.border = "2px solid red";
    return;
  }

  //enviar pedido pra o whats

  const cartIntems = cart.map((item) => {
    return (
`  ${item.name} Quantidade: ${item.quantity} Preço: R$ ${item.price.toFixed(2)} |`
)
  }).join("");
console.log(cartIntems)

const message = encodeURIComponent(cartIntems + `\nTotal: ${cardTotal.textContent} \nEndereço: ${campoAddress.value}`)
const phoneNumber = "11981057725";

window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");

cart.length = 0;

})

//verificar a hora e manipular o card horario

function checkRestaurantopen() {
  const data = new Date();
  const hora = data.getHours();
  return hora >= 19 && hora < 22;
}

const spanItem = document.getElementById("date-span");
const isOpen = checkRestaurantopen();

if (isOpen) {
  spanItem.style.backgroundColor = "green";
} else {
  spanItem.style.backgroundColor = "red";
}

//add numero no carrinho (footer)


