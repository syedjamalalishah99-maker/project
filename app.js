//  modal 
  document.querySelectorAll('.button[data-bs-target="#cartModal"]').forEach(button => {
    button.addEventListener('click', () => {
      document.getElementById('modal-img').src              = button.dataset.img;
      document.getElementById('modal-badge').textContent    = button.dataset.badge  || 'New';
      document.getElementById('modal-tag').textContent      = button.dataset.tag;
      document.getElementById('modal-name').textContent     = button.dataset.name;
      document.getElementById('modal-desc').textContent     = button.dataset.desc;
      document.getElementById('modal-old').textContent      = button.dataset.old;
      document.getElementById('modal-new').textContent      = button.dataset.newprice;
      document.getElementById('qty-value').textContent      = '1';
      document.getElementById('modal-add-btn').textContent  = 'Add to Cart';
      document.getElementById('modal-add-btn').style.background   = '';
      document.getElementById('modal-add-btn').style.borderColor  = '';
    });
  });

  // Quantity buttons
  document.getElementById('qty-minus').addEventListener('click', () => {
    let v = parseInt(document.getElementById('qty-value').textContent);
    if (v > 1) document.getElementById('qty-value').textContent = v - 1;
  });

  document.getElementById('qty-plus').addEventListener('click', () => {
    let v = parseInt(document.getElementById('qty-value').textContent);
    document.getElementById('qty-value').textContent = v + 1;
  });

  // Add to cart 
  document.getElementById('modal-add-btn').addEventListener('click', () => {
    let btn = document.getElementById('modal-add-btn');
    let qty = document.getElementById('qty-value').textContent;
    btn.textContent = `✓ ${qty} Added!`;
    btn.style.background   = '#1a8a3a';
    btn.style.borderColor  = '#1a8a3a';
    setTimeout(() => {
      btn.textContent = 'Add to Cart';
      btn.style.background  = '';
      btn.style.borderColor = '';
    }, 2000);
  });

   let count = 0;

  function addToCart() {
    count++;
    document.getElementById('cartBtn').innerText = '🛒 Cart (' + count + ')';
  }




  // reviews
  let cards = document.querySelectorAll('.review-card');

  cards.forEach(function(card, i) {
    setTimeout(function() {
      card.classList.add('show');
    }, i * 150);
  });


  // footer
  function subscribe() {
  let email = document.getElementById('emailInput').value;
    if (email == '' || !email.includes('@')) {
      alert('Please enter a valid email!');
      return;
    }
    document.getElementById('successMsg').style.display = 'block';
    document.getElementById('emailInput').value = '';
    setTimeout(function() {
      document.getElementById('successMsg').style.display = 'none';
    }, 3000);
  }