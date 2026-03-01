const loadCategories=()=>{
    fetch("https://openapi.programming-hero.com/api/categories")
    .then((res)=> res.json())
    .then((data)=>displayCategories(data.categories));
}
const displayCategories=(categories)=>{
    const catCategories=document.getElementById("categories-container");
    catCategories.innerHTML="";
    

    for (let cat of categories){
        console.log(cat);
        const categoryCard=document.createElement("div");
        categoryCard.innerHTML=`
            <div class="category-item p-4 cursor-pointer hover:bg-green-600 rounded-lg transition" onclick="loadTrees(${cat.id})">
                <h4 class="font-bold text-base mb-1">${cat.category_name}</h4>
            </div>
        `;
        catCategories.append(categoryCard);
    }

}
loadCategories();

const loadTrees=(id)=>{

    document.getElementById("plants-container").classList.add("hidden");
    document.getElementById("loading-spinner").classList.remove("hidden");
    const url= id
        ?`https://openapi.programming-hero.com/api/category/${id}`
        :`https://openapi.programming-hero.com/api/plants`

    fetch(url)
        .then((res)=>res.json())
        .then((data)=>{
            displayTrees(data.plants);
    })
}
const displayTrees=(plants)=>{
    const plantContainer=document.getElementById("plants-container");
    plantContainer.innerHTML="";

    if (!plants || plants.length === 0) {
        plantContainer.innerHTML = '<p class="text-gray-500 col-span-full text-center py-8">No plants found in this category</p>';
        return;
    }

    for(let plant of plants){
        const plantCard = document.createElement("div");
        plantCard.innerHTML = `
            <div onClick="loadPlantDeatils(${plant.id})" class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition border border-gray-200">
                
                <div class="p-5">
                <img class=" plant-image w-full h-48 object-cover" src="${plant.image}" alt="${plant.name}" >
                    <h3 class=" plant-title text-xl font-bold text-gray-800 mb-2 cursor-pointer hover:text-green-600" onclick="showPlantDetails(${plant.id})">
                        ${plant.name}
                    </h3>
                    <p class="text-gray-600 text-sm mb-3">${plant.description.substring(0, 100)}...</p>
                    <div class="mb-3 flex justify-between items-center">
                        <span class="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                            ${plant.category}
                        </span>
                        <span class="plant-price text-2xl font-bold text-green-600 ml-10">${plant.price}</span>
                    </div>
                    <div class="flex items-center justify-between">
                        
                        <button onclick="addtocart(this)"
                            class=" bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl font-semibold transition text-sm w-full">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;

        plantContainer.append(plantCard);

    };
    document.getElementById("plants-container").classList.remove("hidden");
    document.getElementById("loading-spinner").classList.add("hidden");

}
loadTrees();
const loadPlantDeatils=(id)=>{
    const url=`https://openapi.programming-hero.com/api/plant/${id}`;


    fetch(url)
        .then((res)=>res.json())
        .then((data)=>{
            displayDetails(data.plants);
    })
}



const displayDetails=(plants)=>{
    const detailsContainer = document.getElementById("details-container");
    detailsContainer.innerHTML=`
       <div class=" flex items-center justify-center">
        <img class="w-40 h-40 object-cover  rounded-lg" src="${plants.image}" alt="">
       </div>
       <div class="">
        <h1 class=" text-3xl font bold">${plants.name}</h1>
        <p class=" text-gray-600">${plants.description}</p>
       </div>
       
    `;
    document.getElementById("my_modal_3").showModal();
}
loadPlantDeatils();
let cart=[];
let total=0;
const addtocart =(btn,evet)=>{
    
    const card=btn.parentNode.parentNode.parentNode;
    const plantTitle=card.querySelector(".plant-title").innerText;
    const plantImage=card.querySelector(".plant-image").src;
    const plantPrice = card.querySelector(".plant-price").innerText;
    const plantPriceNum = Number(plantPrice);
    console.log(plantTitle,plantImage,plantPriceNum);

    const selectedItem={
        id: cart.length + 1,
        quantity: 1,
        plantTitle: plantTitle,
        plantPrice: plantPrice
    };
    cart.push(selectedItem);
    total=total+plantPriceNum;
    displayCart(cart);
    displayTotal(total);
    updateCartCount();
};

const displayTotal=(val)=>{
    document.getElementById("cart-total").innerHTML=val;
};
const updateCartCount = () => {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cart-count").innerHTML = totalCount;
};

const displayCart=(cart)=>{
   const cartContainer = document.getElementById("cart-container");
   cartContainer.innerHTML = "";
    for (let item of cart) {
        const newItem = document.createElement("div");
        newItem.innerHTML = `
            <div class="cart-item p-2 bg-gray-50 rounded-lg relative border border-gray-200">
                        <span class="hidden cart-id">${item.id}</span>
                        <div class="pr-6">
                            <h1 class="text-sm font-semibold plant-title text-gray-800">${item.plantTitle}</h1>
                            <h2 class="text-green-600 font-bold text-xs mt-1">
                                ${item.quantity} x ৳<span class="item-price">${item.plantPrice}</span>
                            </h2>
                        </div>
                        <div onclick="removeCart(this)" 
                        class="w-6 h-6 flex justify-center items-center bg-red-600 rounded-full absolute -top-1 -right-1  cursor-pointer">
                            <i class="fa-solid fa-xmark text-white text-sm"></i>
                        </div>
                    </div>
        `;

        cartContainer.append(newItem);
    }

};

const removeCart=(btn)=>{
    const item = btn.parentNode;
    const plantTitle= item.querySelector(".plant-title").innerText;
    const plantPrice= Number(item.querySelector(".item-price").innerText);
    cart= cart.filter( item => item.plantTitle != plantTitle);
    total=0;
    cart.forEach(item =>(total += Number(item.plantPrice)));
    displayCart(cart);
    displayTotal(total);
    updateCartCount();
}









