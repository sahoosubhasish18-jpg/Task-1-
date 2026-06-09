function render(){
  const cart = JSON.parse(localStorage.getItem('cart')||'[]');
  const el = document.getElementById('cart');
  if (!cart.length) { el.innerHTML='<p>Cart empty</p>'; return; }
  el.innerHTML = cart.map((it,i)=>`<div>${it.title} x ${it.quantity} — $${(it.price*it.quantity).toFixed(2)} <button data-i="${i}">Remove</button></div>`).join('');
  el.querySelectorAll('button').forEach(b=>b.addEventListener('click', e=>{ const i=parseInt(b.dataset.i); cart.splice(i,1); localStorage.setItem('cart',JSON.stringify(cart)); render(); }));
  const total = cart.reduce((s,i)=>s+i.price*i.quantity,0);
  document.getElementById('checkout').innerHTML = `<p>Total $${total.toFixed(2)}</p><button id="order">Place order</button>`;
  document.getElementById('order').addEventListener('click', async ()=>{
    const token = localStorage.getItem('token');
    const customer_name = prompt('Your name (optional)');
    const customer_email = prompt('Your email (optional)');
    const res = await fetch('/api/orders',{method:'POST',headers:{'content-type':'application/json', ...(token?{authorization:'Bearer '+token}:{})},body:JSON.stringify({items:cart,customer_name,customer_email})});
    const j = await res.json();
    if (res.ok) { localStorage.removeItem('cart'); alert('Order placed: '+j.orderId); location.href = '/'; } else alert(j.error||'Order failed');
  });
}
render();
