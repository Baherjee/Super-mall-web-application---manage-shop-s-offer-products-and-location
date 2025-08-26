// Add a shop
function addShop() {
  let input = document.getElementById("shopInput");
  let shopName = input.value.trim();

  if (shopName !== "") {
    let li = document.createElement("li");
    li.textContent = shopName;
    document.getElementById("shopList").appendChild(li);
    input.value = "";
  } else {
    alert("Please enter a shop name!");
  }
}

// Add a product/offer
function addProduct() {
  let input = document.getElementById("productInput");
  let product = input.value.trim();

  if (product !== "") {
    let li = document.createElement("li");
    li.textContent = product;
    document.getElementById("productList").appendChild(li);
    input.value = "";
  } else {
    alert("Please enter a product/offer!");
  }
}

// Set location link
function addLocation() {
  let input = document.getElementById("locationInput");
  let link = input.value.trim();

  if (link !== "") {
    document.getElementById("locationText").innerHTML = 
      `📍 <a href="${link}" target="_blank">View Mall Location</a>`;
    input.value = "";
  } else {
    alert("Please enter a valid location link!");
  }
}
