document.addEventListener('DOMContentLoaded', function() {
  // Animasi navbar saat scroll
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      document.querySelector('.navbar').classList.add('scrolled');
    } else {
      document.querySelector('.navbar').classList.remove('scrolled');
    }
  });

  // Fungsi utama: Tangani klik "Profil Jurusan"
  const profilJurusanLink = document.querySelector('.profiljurusan-main-link');

  if (profilJurusanLink) {
    profilJurusanLink.addEventListener('click', function(e) {
      // Jika di desktop (≥992px) → redirect ke profiljurusan.html
      if (window.innerWidth >= 992) {
        e.preventDefault(); // Cegah default
        window.location.href = 'profiljurusan.html'; // Redirect
      }
      // Jika di mobile → biarkan dropdown bekerja (tidak redirect)
      // Tidak perlu action apapun, karena href="#", dan Bootstrap handle dropdown
    });
  }

  // Fungsi untuk "Beranda" (jika ada)
  const berandaLink = document.querySelector('.beranda-main-link');
  if (berandaLink) {
    berandaLink.addEventListener('click', function(e) {
      if (window.innerWidth >= 992) {
        e.preventDefault();
        window.location.href = 'index.html';
      }
    });
  }

  // Animasi elemen saat scroll
  const animateOnScrollElements = document.querySelectorAll('.animate-on-scroll');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.getAttribute('data-delay')) || 0;
        setTimeout(() => {
          entry.target.classList.add('animated');
        }, delay);
      }
    });
  }, { threshold: 0.1 });

  animateOnScrollElements.forEach(el => observer.observe(el));

  // Pastikan dropdown tetap bisa dibuka di mobile
  document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', function(e) {
      // Jika ini adalah link profil jurusan di mobile, jangan redirect
      if (this.classList.contains('profiljurusan-main-link') && window.innerWidth < 992) {
        e.preventDefault();
        // Biarkan Bootstrap handle dropdown
      }
    });
  });
});