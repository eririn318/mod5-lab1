const productNameInput = document.getElementById("product-name");
const productPriceInput = document.getElementById("product-price");
const addProductButton = document.getElementById("add-product");
const cart = document.getElementById("cart");
const totalPriceSpan = document.getElementById("total-price");

let totalPrice = 0;
addProductButton.addEventListener("click", function () {
  //get the text from the input
  //user type
  //console.log('button was clicked')
  const inputText = productNameInput.value;
  //console.dir(todoInput)
  //console.log(inputText)

  //create the new li
  //get what user type
  const newLi = document.createElement("li");
  newLi.textContent = inputText;
  newLi.classList.add("item");
  newLi.dataset.price=productPriceInput.value
  console.dir(newLi);

  let taskText = inputText;
  


  if (taskText === "") {
    alert("Please enter a task name!");
    return;
  }

  //creat the remove button
  //remove inside button
  const removeBtn = document.createElement("button"); //create empty button
  removeBtn.textContent = "Remove"; //set the text of the button-text inside the button
  removeBtn.classList.add("remove"); //add a class name to the button in javascript-you can check in element(inspect)

  //button is inside li->button is child of li
  //console.log(newLi)
  newLi.appendChild(removeBtn);
  cart.append(newLi);
  console.log(cart);
  //update the todos count
  console.log(productPriceInput.value);
  updateTotalPrice(Number(productPriceInput.value));

  
});

// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}


// Function to remove an item
function removeItem(event) {
  const item = event.target.closest("li");
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
}

cart.addEventListener("click", function (event) {
  //console.dir(event)
  //if the usesr clients on the remove button
  if (event.target.classList.contains("remove")) {
    // event.target.closest("li").remove();
    removeItem(event)

  }
  //if the user click on li
  if (event.target.classList.contains("item")) {
    event.target.classList.toggle("completed");
  }
});

