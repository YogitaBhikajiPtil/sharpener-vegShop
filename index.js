const apiUrl = "https://crudcrud.com/api/bd199be592514d4aa0d4bcb7f9016f90/lists";
    const form = document.getElementById("form");
    const totalDiv = document.getElementById("total");

    // Load items from server
    function loadItems() {
      const ul = document.getElementById("ul");
      ul.innerHTML = ""; // clear old list
      axios.get(apiUrl)
        .then(res => {
          res.data.forEach(item => showList(item));
          updateTotal();
        })
        .catch(err => console.log(err));
    }

    // Initial load
   window.addEventListener("DOMContentLoaded", loadItems);

    // Add new item
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("name").value;
      const price = parseFloat(document.getElementById("price").value);
      const quantity = parseInt(document.getElementById("quantity").value, 10);

      const list = { name, price, quantity };

      axios.post(apiUrl, list)
        .then(() => {
          form.reset();
          loadItems(); // reload after add
        })
        .catch(err => console.log(err));
    });

    // Show one list item
    function showList(item) {
      const ul = document.getElementById("ul");
      const li = document.createElement("li");
      li.innerHTML = `<span>${item.name} - Rs:${item.price} - ${item.quantity} KG</span>`;

      const btnGroup = document.createElement("div");
      btnGroup.classList.add("btn-group");

      // Buy button
      const buyBtn = document.createElement("button");
      buyBtn.textContent = "Buy 1KG";
      buyBtn.className = "buyBtn";
      buyBtn.addEventListener("click", () => {
        if (item.quantity > 0) {
          item.quantity -= 1;
          axios.put(`${apiUrl}/${item._id}`, {
            name: item.name,
            price: item.price,
            quantity: item.quantity
          })
            .then(loadItems)
            .catch(err => console.log(err));
        }
      });

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.className = "deleteBtn";
      deleteBtn.addEventListener("click", () => {
        axios.delete(`${apiUrl}/${item._id}`)
          .then(loadItems)
          .catch(err => console.log(err));
      });

      btnGroup.appendChild(buyBtn);
      btnGroup.appendChild(deleteBtn);
      li.appendChild(btnGroup);
      ul.appendChild(li);
    }

    // Update total bill
    function updateTotal() {
      axios.get(apiUrl)
        .then((res) => {
          let total = 0;
          res.data.forEach(item => {
            total += item.price * item.quantity;
          });
          totalDiv.textContent = `Total Bill: Rs. ${total}`;
        })
        .catch(err => console.log(err));
    }