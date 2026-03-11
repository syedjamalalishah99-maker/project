var cartCount = 0;

// Slide a product row left or right (direction: -1 = left, 1 = right)
function slide(rowId, direction) {
  document.getElementById(rowId).scrollLeft += direction * 260;
}

// Fill modal with data from the clicked button when Bootstrap opens it
var cartModal = document.getElementById("cartModal");

cartModal.addEventListener("show.bs.modal", function (event) {
  // event.relatedTarget = the exact button that was clicked (Bootstrap 5 sets this)
  var btn = event.relatedTarget;

  // Guard: if Bootstrap couldn't find the trigger, do nothing
  if (!btn) return;

  document.getElementById("modal-img").src = btn.getAttribute("data-img") || "";
  document.getElementById("modal-badge").textContent =
    btn.getAttribute("data-badge") || "";
  document.getElementById("modal-tag").textContent =
    btn.getAttribute("data-tag") || "";
  document.getElementById("modal-name").textContent =
    btn.getAttribute("data-name") || "";
  document.getElementById("modal-desc").textContent =
    btn.getAttribute("data-desc") || "";
  document.getElementById("modal-old").textContent =
    btn.getAttribute("data-old") || "";
  document.getElementById("modal-new").textContent =
    btn.getAttribute("data-newprice") || "";
  document.getElementById("qty-value").textContent = "1";

  // Reset the cart button
  var addBtn = document.getElementById("modal-add-btn");
  addBtn.textContent = "Add to Cart";
  addBtn.style.background = "";
  addBtn.style.borderColor = "";
});

// Decrease quantity — minimum 1
document.getElementById("qty-minus").addEventListener("click", function () {
  var val = parseInt(document.getElementById("qty-value").textContent);
  if (val > 1) document.getElementById("qty-value").textContent = val - 1;
});

// Increase quantity
document.getElementById("qty-plus").addEventListener("click", function () {
  var val = parseInt(document.getElementById("qty-value").textContent);
  document.getElementById("qty-value").textContent = val + 1;
});

// Add to cart — update counter and show green confirmation
document.getElementById("modal-add-btn").addEventListener("click", function () {
  var qty = parseInt(document.getElementById("qty-value").textContent);
  cartCount += qty;
  document.getElementById("cartBtn").innerText = "🛒 Cart (" + cartCount + ")";

  this.textContent = "✓ Added!";
  this.style.background = "#1a8a3a";
  this.style.borderColor = "#1a8a3a";

  var self = this;
  setTimeout(function () {
    self.textContent = "Add to Cart";
    self.style.background = "";
    self.style.borderColor = "";
  }, 2000);
});

// Newsletter subscribe
function subscribe() {
  var email = document.getElementById("subEmail").value;
  if (email == "" || !email.includes("@")) {
    alert("Please enter a valid email!");
    return;
  }
  alert("Thanks for subscribing!");
  document.getElementById("subEmail").value = "";
}
// reviews

// Reviews fade-in on scroll
var reviewCards = document.querySelectorAll('.review-card');
var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.1 });
reviewCards.forEach(function(card) { observer.observe(card); });


// download

// Download product as PDF
function downloadCard(btn) {
  var { jsPDF } = window.jspdf;
  var pdf = new jsPDF({ unit: 'pt', format: 'a5' });

  var img   = btn.getAttribute('data-img');
  var name  = btn.getAttribute('data-name');
  var desc  = btn.getAttribute('data-desc');
  var old   = btn.getAttribute('data-old');
  var price = btn.getAttribute('data-newprice');

  var pageW = pdf.internal.pageSize.getWidth();

  var image = new Image();
  image.crossOrigin = 'anonymous';
  image.src = img;

  image.onload = function() {
    pdf.addImage(image, 'JPEG', 20, 20, pageW - 40, 200);

    pdf.setDrawColor(201, 39, 24);
    pdf.setLineWidth(2);
    pdf.line(20, 228, pageW - 20, 228);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(16);
    pdf.setTextColor(30, 30, 30);
    pdf.text(name, 20, 248);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    pdf.setTextColor(120, 120, 120);
    var lines = pdf.splitTextToSize(desc, pageW - 40);
    pdf.text(lines, 20, 268);

    pdf.setFontSize(10);
    pdf.setTextColor(180, 180, 180);
    pdf.text(old, 20, 300);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(15);
    pdf.setTextColor(201, 39, 24);
    pdf.text(price, 20, 320);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    pdf.setTextColor(180, 180, 180);
    pdf.text('Universal Stationary — universalstationary.com', 20, pdf.internal.pageSize.getHeight() - 20);

    pdf.save(name + '.pdf');
  };

  image.onerror = function() {
    alert('Could not load product image.');
  };
}