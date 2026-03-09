let cart = [];

/* PAGE NAVIGATION */

function hidePages() {
  document.getElementById("homePage").style.display = "none";
  document.getElementById("menuPage").style.display = "none";
  document.getElementById("profilePage").style.display = "none";
}

function showHome() {
  hidePages();
  document.getElementById("homePage").style.display = "block";
}

function showMenu() {
  hidePages();
  document.getElementById("menuPage").style.display = "block";
}

function showProfile() {
  hidePages();
  document.getElementById("profilePage").style.display = "block";
}

/* LOGIN SIGNUP */

function showSignup() {
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("signupPage").style.display = "block";
}

function showLogin() {
  document.getElementById("signupPage").style.display = "none";
  document.getElementById("loginPage").style.display = "block";
}

function signup() {
  let user = document.getElementById("signupUser").value;
  let pass = document.getElementById("signupPass").value;

  if (user == "" || pass == "") {
    alert("Fill all fields");
    return;
  }

  localStorage.setItem("username", user);
  localStorage.setItem("password", pass);

  alert("Registration Successful");

  showLogin();
}

function login() {
  let user = document.getElementById("loginUser").value;
  let pass = document.getElementById("loginPass").value;

  let storedUser = localStorage.getItem("username");
  let storedPass = localStorage.getItem("password");

  if (user === storedUser && pass === storedPass) {
    document.getElementById("loginPage").style.display = "none";

    document.getElementById("navbar").style.display = "flex";

    document.getElementById("homePage").style.display = "block";

    document.getElementById("profileUser").innerText =
      "Username: " + storedUser;
  } else {
    alert("Invalid Credentials");
  }
}

/* LOGOUT */

function logout() {
  document.getElementById("navbar").style.display = "none";

  document.getElementById("homePage").style.display = "none";

  document.getElementById("menuPage").style.display = "none";

  document.getElementById("profilePage").style.display = "none";

  document.getElementById("loginPage").style.display = "block";
}

/* CART */

function addToCart(name, price) {
  let item = cart.find((f) => f.name === name);

  if (item) {
    item.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  updateCart();
}

function updateCart() {
  let cartItems = document.getElementById("cartItems");

  let total = 0;

  cartItems.innerHTML = "";

  cart.forEach((item) => {
    total += item.price * item.qty;

    cartItems.innerHTML +=
      item.name + " x " + item.qty + " - ₹" + item.price * item.qty + "<br>";
  });

  document.getElementById("total").innerText = total;
}

function placeOrder() {
  if (cart.length == 0) {
    alert("Cart is empty");

    return;
  }

  alert("Order Placed Successfully 🎉");

  cart = [];

  updateCart();
}
