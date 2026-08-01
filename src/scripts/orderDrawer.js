export let cart = [];

export function initOrderDrawer() {
  const drawer = document.getElementById('cartDrawer');
  const openBtns = document.querySelectorAll('.open-order-btn');
  const closeBtn = document.getElementById('closeCartBtn');
  const cartBadge = document.querySelectorAll('.cart-badge');
  const cartBody = document.getElementById('cartItemsBody');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const checkoutBtn = document.getElementById('whatsappCheckoutBtn');

  if (!drawer) return;

  const toggleDrawer = (open) => {
    if (open) {
      drawer.classList.add('open');
    } else {
      drawer.classList.remove('open');
    }
  };

  openBtns.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    toggleDrawer(true);
  }));

  if (closeBtn) closeBtn.addEventListener('click', () => toggleDrawer(false));

  window.addToCart = function(id, name, price) {
    const existing = cart.find(item => item.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id, name, price, qty: 1 });
    }
    updateCartUI();
    toggleDrawer(true);
  };

  window.changeQty = function(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
      item.qty += delta;
      if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
      }
    }
    updateCartUI();
  };

  function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    cartBadge.forEach(b => {
      b.textContent = totalCount;
      b.style.display = totalCount > 0 ? 'inline-flex' : 'none';
    });

    if (cartSubtotal) {
      cartSubtotal.textContent = `₹${totalPrice}`;
    }

    if (cartBody) {
      if (cart.length === 0) {
        cartBody.innerHTML = `
          <div style="text-align: center; color: var(--text-muted); margin-top: 3rem;">
            <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">🛒</div>
            <p>Your order bag is empty.</p>
            <p style="font-size: 0.85rem; margin-top: 0.5rem;">Explore our menu and add your favorite dishes!</p>
          </div>
        `;
      } else {
        cartBody.innerHTML = cart.map(item => `
          <div class="cart-item">
            <div>
              <h4 style="font-size: 0.95rem; color: var(--bg-primary); font-weight: 600;">${item.name}</h4>
              <span style="font-size: 0.85rem; color: var(--accent-terracotta); font-weight: 700;">₹${item.price} x ${item.qty}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 0.5rem; background: var(--bg-secondary); border-radius: var(--radius-sm); padding: 0.2rem 0.5rem; border: 1px solid var(--border-light);">
              <button onclick="changeQty(${item.id}, -1)" style="font-weight: 700; color: var(--text-dark); padding: 0 0.3rem;">-</button>
              <span style="font-size: 0.9rem; font-weight: 600;">${item.qty}</span>
              <button onclick="changeQty(${item.id}, 1)" style="font-weight: 700; color: var(--text-dark); padding: 0 0.3rem;">+</button>
            </div>
          </div>
        `).join('');
      }
    }
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        alert('Please add at least one item to your order.');
        return;
      }
      const orderType = document.querySelector('input[name="orderType"]:checked')?.value || 'Takeaway';
      let text = `Hello Cafe Resto! I would like to place a *${orderType}* order:\n\n`;
      cart.forEach(item => {
        text += `• ${item.name} x ${item.qty} = ₹${item.price * item.qty}\n`;
      });
      const total = cart.reduce((s, i) => s + (i.price * i.qty), 0);
      text += `\n*Total Amount:* ₹${total}\n\nPlease confirm availability and prep time!`;

      const whatsappUrl = `https://wa.me/919701895118?text=${encodeURIComponent(text)}`;
      window.open(whatsappUrl, '_blank');
    });
  }
}
