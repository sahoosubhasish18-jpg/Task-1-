async function load(){
  const res = await fetch('/api/products');
  const products = await res.json();
  const container = document.getElementById('products');
  container.innerHTML = products.map(p=>`<div class="product"><h3>${p.title}</h3><p>$${p.price}</p><p><a href="/product.html?id=${p.id}">View</a> <button data-id="${p.id}" data-title="${p.title}" data-price="${p.price}">Add</button></p></div>`).join('');
  container.querySelectorAll('button').forEach(b=>b.addEventListener('click',e=>{
    const id = b.dataset.id; const title=b.dataset.title; const price=parseFloat(b.dataset.price);
    const cart = JSON.parse(localStorage.getItem('cart')||'[]');
    const it = cart.find(x=>x.product_id==id);
    if (it) it.quantity+=1; else cart.push({product_id:parseInt(id),title,price,quantity:1});
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added');
  }));
}
load();
