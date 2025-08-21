function selectProduct(btn) {
  const card = btn.closest('.prod-card');
  document.getElementById('selProduct').value = card.dataset.product;
  document.getElementById('selPrice').value = "Rp" + Number(card.dataset.price).toLocaleString();
}

document.getElementById('orderForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const product = document.getElementById('selProduct').value;
  const price = parseInt(document.getElementById('selPrice').value.replace(/\D/g,''));
  const userId = document.getElementById('userId').value.trim();

  if (!product || !userId) {
    alert('Lengkapi data dulu ya');
    return;
  }

  const payload = { product, price, userId, timestamp: new Date().toISOString() };

  try {
    const res = await fetch('YOUR_WEBHOOK_URL', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Gagal kirim');
    alert('Pesanan terkirim! Cek WhatsApp/payment'); 
    this.reset();
    document.getElementById('selProduct').value = '';
    document.getElementById('selPrice').value = '';
  } catch(err) {
    console.error(err);
    alert('Gagal mengirim pesanan—cek koneksi');
  }
});
