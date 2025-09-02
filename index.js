const apiUrl = "https://crudcrud.com/api/5abf70d146c048d8afaf3f16294bd031/list"

const form = document.getElementById("form");


async function getItems(){
   try{
     const result = await axios.get(apiUrl);
     const ul = document.getElementById("ul");
     ul.innerHTML="";
     result.data.forEach((item)=>{
        showVegList(item);
     })
     const total=document.getElementById("total");
       total.textContent = "Total:"+ result.data.length;
   }
   catch(err){
    console.log(err);
   }
}

window.addEventListener("DOMContentLoaded",getItems)
form.addEventListener("submit",(event)=>{
    event.preventDefault();

    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const quantity = document.getElementById("quantity").value;

    const vegList = {
        name,
        price,
        quantity
    }

    axios.post(apiUrl,vegList)
       .then((res)=>{
        showVegList(res.data);
       })
       
       form.reset();
       getItems();
      
       
})

function showVegList(item){
    const ul = document.getElementById("ul"); 

    const li = document.createElement("li");
    li.innerHTML = `<span>${item.name}  Rs:${item.price}  KG-${item.quantity}</span> `
    
    const inputQuantity = document.createElement("input");
    inputQuantity.type="number";
    inputQuantity.min = "1";
    
    const buyBtn = document.createElement("button");
    buyBtn.textContent="Buy";
    buyBtn.className="buyBtn";

    buyBtn.addEventListener("click",async()=>{
       const qtyToBuy = parseInt(inputQuantity.value);

       if(!isNaN(qtyToBuy)&&qtyToBuy>0&&item.quantity>=qtyToBuy){
        item.quantity-=qtyToBuy;
       }
       try{
       await axios.put(`${apiUrl}/${item._id}`,{
          name:item.name,
          price:item.price,
          quantity:item.quantity
       })
       getItems();
       }
       catch(err){
        console.log(err);
       }
    })

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className="deleteBtn"

    deleteBtn.addEventListener("click",()=>{
        axios.delete(`${apiUrl}/${item._id}`)
        .then(
            getItems
        )
        .catch((err)=>{
            console.log(err)
        })
    })


    li.appendChild(inputQuantity);
    li.appendChild(buyBtn);
    li.appendChild(deleteBtn);
    ul.appendChild(li);
}

    