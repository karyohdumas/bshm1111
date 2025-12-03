/* =========================================================
   CHATBOT
========================================================= */
function toggleChatbot() {
  const chat = document.querySelector(".chatbot");
  chat.style.display = chat.style.display === "flex" ? "none" : "flex";
}

function handleChat(event) {
  if (event.key === "Enter") sendMessage();
}

function sendMessage() {
  const input = document.getElementById("chatbotInput");
  const body = document.getElementById("chatbotBody");

  if (input.value.trim() === "") return;

  const userMsg = document.createElement("div");
  userMsg.className = "chatbot-message user";
  userMsg.textContent = input.value;
  body.appendChild(userMsg);

  setTimeout(() => {
    const botMsg = document.createElement("div");
    botMsg.className = "chatbot-message bot";
    botMsg.innerHTML = `
      Thank you for your message! 🙌 <br><br>
      We offer delicious meals and fast service! <br><br>
      🛒 Dine-in · Take-out · Delivery <br>
      🕒 Open 8:00 AM – 6:00 PM <br>
      📍 Tagbina Food Hub, Poblacion, Tagbina <br>
    `;
    body.appendChild(botMsg);
    body.scrollTop = body.scrollHeight;
  }, 700);

  input.value = "";
  body.scrollTop = body.scrollHeight;
}

/* =========================================================
   GLOBAL VARIABLES
========================================================= */
let currentItem = {};

/* =========================================================
   OPEN PURCHASE MODAL
========================================================= */
document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", () => {
    currentItem = {
      name: btn.dataset.name,
      price: parseFloat(btn.dataset.price),
      img: btn.dataset.img
    };

    document.getElementById("modalName").textContent = currentItem.name;
    document.getElementById("modalPrice").textContent = "₱" + currentItem.price;
    document.getElementById("modalImg").src = currentItem.img;
    document.getElementById("modalQty").value = 1;
    document.getElementById("modalTotal").textContent = currentItem.price;

    document.getElementById("purchaseModal").style.display = "flex";
  });
});

/* =========================================================
   UPDATE TOTAL PRICE
========================================================= */
function updateTotal() {
  const qty = document.getElementById("modalQty").value;
  document.getElementById("modalTotal").textContent = currentItem.price * qty;
}

/* =========================================================
   CLOSE PURCHASE MODAL
========================================================= */
function closeModal() {
  document.getElementById("purchaseModal").style.display = "none";
}

/* =========================================================
   SAVE ORDER TO LOCAL STORAGE
========================================================= */
function saveOrderToHistory(order) {
  let history = JSON.parse(localStorage.getItem("orderHistory")) || [];
  history.push(order);
  localStorage.setItem("orderHistory", JSON.stringify(history));
}

/* =========================================================
   PLACE ORDER
========================================================= */
function placeOrder() {
  const qty = parseInt(document.getElementById("modalQty").value);
  const payment = document.getElementById("paymentMethod").value;

  let order = {
    name: currentItem.name,
    qty: qty,
    price: currentItem.price,
    total: currentItem.price * qty,
    payment: payment,
    date: new Date().toLocaleString()
  };

  saveOrderToHistory(order);
  alert("Order placed successfully!");
  closeModal();
}

/* =========================================================
   LOAD ORDER HISTORY
========================================================= */
function loadOrderHistory() {
  let history = JSON.parse(localStorage.getItem("orderHistory")) || [];
  let container = document.getElementById("ordersList");

  if (history.length === 0) {
    container.innerHTML = `<p class="empty-history">No previous orders found.</p>`;
    return;
  }

  container.innerHTML = "";

  history.forEach(order => {
    container.innerHTML += `
      <div class="order-history-card">
        <h4>${order.name} (x${order.qty})</h4>
        <p>Price: ₱${order.price}</p>
        <p>Total: <strong>₱${order.total}</strong></p>
        <p>Payment Method: ${order.payment}</p>
        <small>${order.date}</small>
      </div>
    `;
  });
}

/* =========================================================
   MODAL CONTROLS
========================================================= */
function openOrders() {
  loadOrderHistory();
  document.getElementById("ordersModal").style.display = "flex";
}

function closeOrders() {
  document.getElementById("ordersModal").style.display = "none";
}

window.onclick = function (event) {
  let ordersModal = document.getElementById("ordersModal");
  let purchaseModal = document.getElementById("purchaseModal");

  if (event.target === ordersModal) {
    ordersModal.style.display = "none";
  }
  if (event.target === purchaseModal) {
    purchaseModal.style.display = "none";
  }
};

/* =========================================================
   NAVBAR MENU TOGGLE
========================================================= */
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-3-line");
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-3-line");
});

/* =========================================================
   SCROLL REVEAL EFFECTS
========================================================= */
const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

ScrollReveal().reveal(".header__image .image img", scrollRevealOption);
ScrollReveal().reveal(".header__top", { ...scrollRevealOption, delay: 500 });
ScrollReveal().reveal(".header__content h1", { ...scrollRevealOption, delay: 1000 });
ScrollReveal().reveal(".header__content p", { ...scrollRevealOption, delay: 1500 });
ScrollReveal().reveal(".header__btns", { ...scrollRevealOption, delay: 2000 });
ScrollReveal().reveal(".header__card", { ...scrollRevealOption, delay: 2500, interval: 500 });
ScrollReveal().reveal(".header__image__footer", { ...scrollRevealOption, delay: 4000 });

ScrollReveal().reveal(".menu__card", { ...scrollRevealOption, interval: 500 });
ScrollReveal().reveal(".menu__btn", { ...scrollRevealOption, delay: 1500 });

ScrollReveal().reveal(".service__card", { ...scrollRevealOption, interval: 500 });

ScrollReveal().reveal(".banner__image img", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".banner__content .section__header", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".banner__content p", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".banner__btn", {
  ...scrollRevealOption,
  delay: 1500,
});

ScrollReveal().reveal(".customer__image img", {
  ...scrollRevealOption,
  origin: "left",
});

/* =========================================================
   SWIPER INITIALIZATION
========================================================= */
const swiper = new Swiper(".swiper", {
  loop: true,
  navigation: {
    nextEl: ".swiper-next",
    prevEl: ".swiper-prev",
  },
});
