const products=[
 {id:1,brand:"C.VR",name:"منتج C.VR الأول",description:"وصف المنتج سيُضاف لاحقًا.",price:25000,image:"assets/images/product-placeholder.svg"},
 {id:2,brand:"C.VR",name:"منتج C.VR الثاني",description:"وصف المنتج سيُضاف لاحقًا.",price:30000,image:"assets/images/product-placeholder.svg"},
 {id:3,brand:"brand2",name:"منتج براند آخر",description:"وصف المنتج سيُضاف لاحقًا.",price:35000,image:"assets/images/product-placeholder.svg"},
 {id:4,brand:"brand2",name:"منتج تجريبي",description:"وصف المنتج سيُضاف لاحقًا.",price:40000,image:"assets/images/product-placeholder.svg"}
];
let cart=JSON.parse(localStorage.getItem("alhash_cart")||"[]");
const money=n=>new Intl.NumberFormat("ar-IQ").format(n)+" د.ع";
function renderBrands(){document.getElementById("brandGrid").innerHTML=`<div class="brand" data-brand="C.VR">C.VR</div><div class="brand" data-brand="brand2">براند آخر</div>`;document.querySelectorAll(".brand").forEach(x=>x.onclick=()=>{document.querySelector('[href="#products"]').click();filterProducts(x.dataset.brand)})}
function renderProducts(list=products){document.getElementById("productGrid").innerHTML=list.map(p=>`<article class="product"><div class="product-img"><img src="${p.image}" alt="${p.name}"></div><div class="product-info"><div class="product-brand">${p.brand}</div><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add" onclick="addToCart(${p.id})">أضف للسلة</button></div></div></article>`).join("")}
function filterProducts(brand){document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.brand===brand));renderProducts(brand==="all"?products:products.filter(p=>p.brand===brand))}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();openCart()}
function saveCart(){localStorage.setItem("alhash_cart",JSON.stringify(cart));renderCart()}
function renderCart(){document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);const box=document.getElementById("cartItems");if(!cart.length){box.innerHTML="<p>السلة فارغة حاليًا.</p>";document.getElementById("cartTotal").textContent=money(0);return}let total=0;box.innerHTML=cart.map(x=>{const p=products.find(p=>p.id===x.id);total+=p.price*x.qty;return `<div class="cart-row"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button> ${x.qty} <button onclick="changeQty(${p.id},1)">+</button></div></div><strong>${money(p.price*x.qty)}</strong></div>`}).join("");document.getElementById("cartTotal").textContent=money(total)}
function changeQty(id,d){const x=cart.find(x=>x.id===id);x.qty+=d;if(x.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart()}
function openCart(){document.getElementById("drawer").classList.add("open");document.getElementById("drawer").setAttribute("aria-hidden","false")}
function closeCart(){document.getElementById("drawer").classList.remove("open");document.getElementById("drawer").setAttribute("aria-hidden","true")}
document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>filterProducts(b.dataset.brand));
document.getElementById("cartBtn").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;document.getElementById("closeCart2").onclick=closeCart;document.getElementById("year").textContent=new Date().getFullYear();
renderBrands();renderProducts();renderCart();
