async function load(){
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  if (!id) return document.getElementById('product').textContent='No product id';
  const res = await fetch('/api/products/'+id);
  if (!res.ok) return document.getElementById('product').textContent='Not found';
  const p = await res.json();
  document.getElementById('product').innerHTML = `<h2>${p.title}</h2><p>${p.description}</p><p>$${p.price}</p><button id="add">Add to cart</button>`;
  document.getElementById('add').addEventListener('click', ()=>{
    const cart = JSON.parse(localStorage.getItem('cart')||'[]');
    const it = cart.find(x=>x.product_id==p.id);
    if (it) it.quantity+=1; else cart.push({product_id:p.id,title:p.title,price:p.price,quantity:1});
    localStorage.setItem('cart',JSON.stringify(cart));
    alert('Added');
  });
}
load();
