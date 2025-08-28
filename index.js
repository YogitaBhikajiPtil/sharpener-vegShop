const apiUrl = "https://crudcrud.com/api/f79f4c221e0d41ce8ecbece2bc7d91c6/lists"
const form = document.getElementById("form");
window.addEventListener("DOMContentLoaded",()=>{
    axios.get(apiUrl)
        .then((res)=>{
            res.data.forEach(item=>showList(item))
        })
        .catch((err)=>console.log(err));
})
form.addEventListener("submit",(event)=>{
    event.preventDefault();
    const name= document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const quantity = document.getElementById("quantity").value;
   
    const list = {
        name,
        price,
        quantity
    }
        axios.post(apiUrl,list)
        .then((res)=>{
            showList(res.data)
        })
        .catch((err)=>console.log(err));
   
})
function showList(item){
   const ul=document.getElementById("ul");
    const li = document.createElement("li");
    li.textContent = `${item.name} -Rs:${item.price} - ${item.quantity}KG `;
    const buyBtn = document.createElement("button");
    buyBtn.textContent="Buy";
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent="Delete";

    deleteBtn.addEventListener("click",()=>{
        axios.delete(`${apiUrl}/${item._id}`)
        .then(()=>{
            li.remove()
        })
        .catch((err)=>console.log(err));
    })
    li.appendChild(buyBtn);
    li.appendChild(deleteBtn);
    
    ul.appendChild(li);
}