const tombolCTA = document.querySelector('.cta'); //Ganti menjadi .cta. Karena tidak ada class .cta-salah

tombolCTA.addEventListener('click', function (e) {
  e.preventDefault();
  alert('Terima kasih! Mengarahkan ke halaman pendaftaran...');
});

const cards = document.querySelectorAll('.pricing-card'); //Seharusnya menggunakan .pricing-card. Karena .pricing-cards adalah wrappernya
console.log('Jumlah paket tersedia: ' + cards.length);

cards.forEach((card) => {
  card.addEventListener('click', function () {
    cards.forEach(function (c) {
      document.getElementById('pilihan-info').innerText = "Paket dipilih: " + card.querySelector("h3").innerText //Untuk menampilkan pilihan paket yang sekarang di klik
      c.classList.remove('selected');
    });
    card.classList.add('selected'); //Tidak ada function bernama tambah
  });
});


const faqs = document.querySelectorAll(".faq-item h4")
const faqSearch = document.getElementById("faq-search")

faqs.forEach(function (faq) {
  faq.addEventListener('click', () => {
    faq.nextElementSibling.classList.toggle('visible')
  })
})

faqSearch.addEventListener("input", () => {
  faqs.forEach((faq) => {
    faq.innerText.toLowerCase().includes(faqSearch.value.toLowerCase()) ? 
    faq.style.display = "block" : faq.style.display = "none"
  })
})