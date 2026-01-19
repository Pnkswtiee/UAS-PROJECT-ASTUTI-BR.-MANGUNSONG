
function enterSite() {
    document.getElementById('welcomeOverlay').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('welcomeOverlay').style.display = 'none';
    }, 500);
}


const modal = document.getElementById('msgModal');
const modalBody = document.getElementById('modalBody');

function openModal(html) {
    modalBody.innerHTML = html;
    modal.style.display = 'flex';
}

function closePop() {
    modal.style.display = 'none';
}


function setFavorite(btn) {

const buttons = document.querySelectorAll('.btn-fav');

      buttons.forEach(b => {
        b.classList.remove('active');
        const icon = b.querySelector('i');
        const text = b.querySelector('span');
        if (icon) icon.className = 'far fa-heart';
        if (text) text.innerText = 'Tambah ke Favorit';
    });

    // Aktifkan yang diklik
      btn.classList.add('active');

    const icon = btn.querySelector('i');
    const text = btn.querySelector('span');
    if (icon) icon.className = 'fas fa-heart';
    if (text) text.innerText = 'Favorit Kamu';

    // Blur background
    document.body.classList.add('blur-active');

    // Popup lucu & elegan
    openModal(`
        <h2 class="font-fancy">Yay 💕</h2>
        <p>Kamu punya selera bagus ✨<br>Karya ini sekarang favoritmu.</p>
    `);
}

// Fungsi Biodata & Kirim
function showProfile() {
    openModal("<h2 class='title-artistic-small'>Profil Pengirim</h2><p>Data profil Anda sedang diproses secara estetik.</p>");
}

function sendMsg() {
    const fields = ['name', 'nick', 'emoji', 'msg'];
    let valid = true;
    fields.forEach(id => { if(!document.getElementById(id).value.trim()) valid = false; });

    if(!valid) {
        openModal("<h2 class='text-danger'>GAGAL</h2><p>Lengkapi biodata dan pesan Anda.</p>");
    } else {
        openModal("<h1 class='font-fancy'>Terkirim! 🚀</h1><p>Terima kasih sudah menghubungi kami.</p>");
    }
}

// Dark Mode
document.getElementById('modeSwitch').addEventListener('click', () => {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-bs-theme') === 'dark';
    html.setAttribute('data-bs-theme', isDark ? 'light' : 'dark');
});