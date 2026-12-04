// Data awal aplikasi Sweet Scoop POS (tersimpan di localStorage)
const dataUserAwal = [
  { id: 1, nama: 'Ayesha Lutfun Nisa', username: 'admin', password: 'admin123', role: 'Admin', status: 'Aktif' },
  { id: 2, nama: 'Kasir Sweet Scoop', username: 'kasir', password: 'kasir123', role: 'Kasir', status: 'Aktif' },
  { id: 3, nama: 'Owner Sweet Scoop', username: 'pemilik', password: 'pemilik123', role: 'Pemilik', status: 'Aktif' },
  { id: 4, nama: 'Dinda Putri Sabrina', username: 'dinda_kasir', password: 'kasir123', role: 'Kasir', status: 'Menunggu' }
];

const dataProdukAwal = [
  { id: 1, kode: 'ICE-001', nama: 'Vanilla Classic Cup', kategori: 'Cup', harga: 15000, stok: 25, icon: '🍨' },
  { id: 2, kode: 'ICE-002', nama: 'Strawberry Pink Cup', kategori: 'Cup', harga: 16000, stok: 20, icon: '🍓' },
  { id: 3, kode: 'ICE-003', nama: 'Belgian Chocolate Cone', kategori: 'Cone', harga: 18000, stok: 18, icon: '🍦' },
  { id: 4, kode: 'ICE-004', nama: 'Matcha Delight Cone', kategori: 'Cone', harga: 19000, stok: 14, icon: '🍵' },
  { id: 5, kode: 'ICE-005', nama: 'Caramel Brownie Sundae', kategori: 'Sundae', harga: 24000, stok: 12, icon: '🍨' },
  { id: 6, kode: 'ICE-006', nama: 'Triple Scoop Berry Blast', kategori: 'Sundae', harga: 28000, stok: 4, icon: '🍧' },
  { id: 7, kode: 'ICE-007', nama: 'Pink Lemonade Ice Float', kategori: 'Float & Drink', harga: 17000, stok: 15, icon: '🥤' },
  { id: 8, kode: 'ICE-008', nama: 'Extra Boba & Choco Chips', kategori: 'Topping', harga: 5000, stok: 5, icon: '🍫' }
];

const dataTransaksiAwal = [
  {
    invoice: 'INV-20261204-001',
    tanggal: '2026-12-04 09:30',
    pelanggan: 'Lana Banyuaji',
    kasir: 'Kasir Sweet Scoop',
    metode: 'Cash',
    items: [
      { id: 2, nama: 'Strawberry Pink Cup', harga: 16000, qty: 2, subtotal: 32000 },
      { id: 5, nama: 'Caramel Brownie Sundae', harga: 24000, qty: 1, subtotal: 24000 }
    ],
    subtotal: 56000,
    diskon: 0,
    total: 56000,
    bayar: 60000,
    kembali: 4000,
    status: 'Selesai'
  },
  {
    invoice: 'INV-20261204-002',
    tanggal: '2026-12-04 10:15',
    pelanggan: 'Pelanggan Umum',
    kasir: 'Kasir Sweet Scoop',
    metode: 'QRIS',
    items: [
      { id: 3, nama: 'Belgian Chocolate Cone', harga: 18000, qty: 2, subtotal: 36000 }
    ],
    subtotal: 36000,
    diskon: 0,
    total: 36000,
    bayar: 36000,
    kembali: 0,
    status: 'Selesai'
  }
];

const dataRefundAwal = [
  {
    id: 'RFD-20261204-01',
    tanggal: '2026-12-04 10:45',
    invoice: 'INV-20261204-001',
    productId: 2,
    namaProduk: 'Strawberry Pink Cup',
    qty: 1,
    nominal: 16000,
    alasan: 'Salah varian rasa pesanan pelanggan',
    kasir: 'Kasir Sweet Scoop',
    status: 'Menunggu'
  }
];

function inisialisasiData() {
  if (!localStorage.getItem('ss_users')) localStorage.setItem('ss_users', JSON.stringify(dataUserAwal));
  if (!localStorage.getItem('ss_products')) localStorage.setItem('ss_products', JSON.stringify(dataProdukAwal));
  if (!localStorage.getItem('ss_sales')) localStorage.setItem('ss_sales', JSON.stringify(dataTransaksiAwal));
  if (!localStorage.getItem('ss_refunds')) localStorage.setItem('ss_refunds', JSON.stringify(dataRefundAwal));
}

function ambilData(kunci) {
  return JSON.parse(localStorage.getItem(kunci) || '[]');
}

function simpanData(kunci, isi) {
  localStorage.setItem(kunci, JSON.stringify(isi));
}

function formatRupiah(angka) {
  return 'Rp ' + Number(angka || 0).toLocaleString('id-ID');
}

let userAktif = null;
let keranjang = [];

// Fungsi Login & Daftar Akun
function gantiFormAuth(mode) {
  document.getElementById('login-alert').classList.add('hidden');
  document.getElementById('register-alert').classList.add('hidden');
  if (mode === 'register') {
    document.getElementById('login-box').classList.add('hidden');
    document.getElementById('register-box').classList.remove('hidden');
  } else {
    document.getElementById('register-box').classList.add('hidden');
    document.getElementById('login-box').classList.remove('hidden');
  }
}

function tampilkanPesan(idElemen, teks, tipe) {
  const el = document.getElementById(idElemen);
  el.textContent = teks;
  el.className = 'alert alert-' + (tipe || 'error');
  el.classList.remove('hidden');
}

function loginCepat(u, p) {
  document.getElementById('login-username').value = u;
  document.getElementById('login-password').value = p;
  document.getElementById('login-form').dispatchEvent(new Event('submit'));
}

document.getElementById('login-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  const daftarUser = ambilData('ss_users');
  const cocok = daftarUser.find(u => u.username === username && u.password === password);

  if (!cocok) {
    tampilkanPesan('login-alert', 'Username atau password salah!', 'error');
    return;
  }
  if (cocok.status !== 'Aktif') {
    tampilkanPesan('login-alert', 'Akun Anda masih berstatus MENUNGGU validasi Admin.', 'error');
    return;
  }

  sessionStorage.setItem('ss_session', JSON.stringify(cocok));
  masukAplikasi(cocok);
});

document.getElementById('register-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const nama = document.getElementById('reg-nama').value.trim();
  const username = document.getElementById('reg-username').value.trim();
  const role = document.getElementById('reg-role').value;
  const password = document.getElementById('reg-password').value;
  const password2 = document.getElementById('reg-password2').value;

  if (username.length < 4) return tampilkanPesan('register-alert', 'Username minimal 4 karakter.');
  if (password.length < 6) return tampilkanPesan('register-alert', 'Password minimal 6 karakter.');
  if (password !== password2) return tampilkanPesan('register-alert', 'Konfirmasi password tidak cocok.');

  const daftarUser = ambilData('ss_users');
  if (daftarUser.some(u => u.username.toLowerCase() === username.toLowerCase())) {
    return tampilkanPesan('register-alert', 'Username sudah terdaftar, gunakan username lain.');
  }

  daftarUser.push({
    id: Date.now(),
    nama: nama,
    username: username,
    password: password,
    role: role,
    status: 'Menunggu'
  });
  simpanData('ss_users', daftarUser);
  this.reset();
  tampilkanPesan('register-alert', 'Registrasi berhasil! Silakan tunggu Admin memvalidasi akun Anda.', 'success');
});

// Pengaturan Menu per Role
const menuPeran = {
  Admin: [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-house' },
    { id: 'produk', label: 'Data Menu & Stok', icon: 'fa-ice-cream' },
    { id: 'pengguna', label: 'Data Pengguna', icon: 'fa-users-gear' },
    { id: 'penjualan', label: 'Data Penjualan', icon: 'fa-file-invoice-dollar' },
    { id: 'data-refund', label: 'Data Refund', icon: 'fa-clipboard-check' }
  ],
  Kasir: [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-house' },
    { id: 'produk', label: 'Katalog Menu', icon: 'fa-ice-cream' },
    { id: 'transaksi', label: 'Transaksi POS', icon: 'fa-cash-register' },
    { id: 'pengajuan-refund', label: 'Pengajuan Refund', icon: 'fa-rotate-left' }
  ],
  Pemilik: [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-house' },
    { id: 'laporan', label: 'Laporan Usaha', icon: 'fa-chart-line' }
  ]
};

function masukAplikasi(user) {
  userAktif = user;
  document.getElementById('auth-wrapper').classList.add('hidden');
  document.getElementById('app-wrapper').classList.remove('hidden');

  document.getElementById('topbar-name').textContent = user.nama;
  document.getElementById('topbar-role').textContent = user.role;
  document.getElementById('welcome-user').textContent = user.nama;
  document.getElementById('today-date').textContent = new Date().toLocaleDateString('id-ID', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  const wadahMenu = document.getElementById('sidebar-menu');
  wadahMenu.innerHTML = '';
  menuPeran[user.role].forEach((m, idx) => {
    const tombol = document.createElement('button');
    tombol.className = 'menu-item' + (idx === 0 ? ' active' : '');
    tombol.dataset.page = m.id;
    tombol.innerHTML = `<i class="fa-solid ${m.icon}"></i> <span>${m.label}</span>`;
    tombol.onclick = () => bukaHalaman(m.id, m.label);
    wadahMenu.appendChild(tombol);
  });

  bukaHalaman('dashboard', 'Dashboard');
}

function bukaHalaman(idHalaman, judul) {
  document.querySelectorAll('.menu-item').forEach(b => {
    b.classList.toggle('active', b.dataset.page === idHalaman);
  });
  document.querySelectorAll('.page-section').forEach(sec => sec.classList.add('hidden'));
  document.getElementById('page-' + idHalaman).classList.remove('hidden');
  document.getElementById('page-title').textContent = judul;
  document.getElementById('breadcrumb').textContent = 'Dashboard / ' + judul;

  if (idHalaman === 'dashboard') tampilkanDashboard();
  if (idHalaman === 'produk') { buatKodeProdukBaru(); tampilkanProduk(); }
  if (idHalaman === 'pengguna') tampilkanPengguna();
  if (idHalaman === 'transaksi') { tampilkanKatalogPos(); hitungRingkasanBayar(); }
  if (idHalaman === 'pengajuan-refund') tampilkanRiwayatRefundKasir();
  if (idHalaman === 'data-refund') tampilkanTabelRefundAdmin();
  if (idHalaman === 'penjualan') tampilkanPenjualanAdmin();
  if (idHalaman === 'laporan') tampilkanLaporan();
}

// Halaman Dashboard
function tampilkanDashboard() {
  const produk = ambilData('ss_products');
  const penjualan = ambilData('ss_sales');
  const refund = ambilData('ss_refunds');

  const totalOmzet = penjualan.reduce((sum, s) => sum + s.total, 0);
  const totalStok = produk.reduce((sum, p) => sum + p.stok, 0);
  const refundMenunggu = refund.filter(r => r.status === 'Menunggu').length;

  document.getElementById('dashboard-stats').innerHTML = `
    <div class="stat-card">
      <div class="stat-icon"><i class="fa-solid fa-sack-dollar"></i></div>
      <div class="stat-info"><span>Total Penjualan</span><h3>${formatRupiah(totalOmzet)}</h3></div>
    </div>
    <div class="stat-card">
      <div class="stat-icon"><i class="fa-solid fa-receipt"></i></div>
      <div class="stat-info"><span>Jumlah Transaksi</span><h3>${penjualan.length} Transaksi</h3></div>
    </div>
    <div class="stat-card">
      <div class="stat-icon"><i class="fa-solid fa-ice-cream"></i></div>
      <div class="stat-info"><span>Total Stok Es Krim</span><h3>${totalStok} Porsi</h3></div>
    </div>
    <div class="stat-card">
      <div class="stat-icon"><i class="fa-solid fa-rotate-left"></i></div>
      <div class="stat-info"><span>Refund Menunggu</span><h3>${refundMenunggu} Pengajuan</h3></div>
    </div>
  `;

  document.getElementById('dash-recent-tx').innerHTML = penjualan.slice().reverse().slice(0, 5).map(s => `
    <tr>
      <td><strong>${s.invoice}</strong></td>
      <td>${s.pelanggan}</td>
      <td>${s.metode}</td>
      <td>${formatRupiah(s.total)}</td>
      <td><span class="badge badge-success">${s.status}</span></td>
    </tr>
  `).join('');

  const stokMenipis = produk.filter(p => p.stok <= 10);
  document.getElementById('dash-low-stock').innerHTML = stokMenipis.length
    ? stokMenipis.map(p => `
      <tr>
        <td>${p.kode}</td>
        <td>${p.nama}</td>
        <td>${p.kategori}</td>
        <td><span class="badge badge-warning">${p.stok} tersisa</span></td>
      </tr>`).join('')
    : '<tr><td colspan="4">Semua stok menu dalam kondisi aman.</td></tr>';
}

// CRUD Data Menu & Stok
function buatKodeProdukBaru() {
  const produk = ambilData('ss_products');
  const nomor = produk.length + 1;
  document.getElementById('prod-kode').value = 'ICE-' + String(nomor).padStart(3, '0');
}

document.getElementById('product-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const editId = document.getElementById('prod-edit-id').value;
  const kode = document.getElementById('prod-kode').value;
  const nama = document.getElementById('prod-nama').value.trim();
  const kategori = document.getElementById('prod-kategori').value;
  const harga = Number(document.getElementById('prod-harga').value);
  const stok = Number(document.getElementById('prod-stok').value);

  const daftarProduk = ambilData('ss_products');
  if (editId) {
    const idx = daftarProduk.findIndex(p => p.id == editId);
    if (idx > -1) {
      daftarProduk[idx] = { ...daftarProduk[idx], nama, kategori, harga, stok };
    }
  } else {
    daftarProduk.push({ id: Date.now(), kode, nama, kategori, harga, stok, icon: '🍨' });
  }
  simpanData('ss_products', daftarProduk);
  resetFormProduk();
  tampilkanProduk();
});

function ubahProduk(id) {
  const p = ambilData('ss_products').find(item => item.id === id);
  if (!p) return;
  document.getElementById('prod-edit-id').value = p.id;
  document.getElementById('prod-kode').value = p.kode;
  document.getElementById('prod-nama').value = p.nama;
  document.getElementById('prod-kategori').value = p.kategori;
  document.getElementById('prod-harga').value = p.harga;
  document.getElementById('prod-stok').value = p.stok;
  document.getElementById('product-form-title').textContent = 'Ubah Data Menu Ice Cream';
  document.getElementById('prod-cancel-btn').classList.remove('hidden');
}

function hapusProduk(id) {
  if (!confirm('Hapus menu ice cream ini?')) return;
  simpanData('ss_products', ambilData('ss_products').filter(p => p.id !== id));
  tampilkanProduk();
}

function resetFormProduk() {
  document.getElementById('product-form').reset();
  document.getElementById('prod-edit-id').value = '';
  document.getElementById('product-form-title').textContent = 'Tambah Menu Ice Cream';
  document.getElementById('prod-cancel-btn').classList.add('hidden');
  buatKodeProdukBaru();
}

function tampilkanProduk() {
  const adalahAdmin = userAktif.role === 'Admin';
  document.getElementById('admin-product-form-card').classList.toggle('hidden', !adalahAdmin);
  document.getElementById('prod-action-col').classList.toggle('hidden', !adalahAdmin);

  const kataKunci = document.getElementById('search-product').value.toLowerCase();
  const filterKat = document.getElementById('filter-category').value;

  const hasilFilter = ambilData('ss_products').filter(p =>
    (p.nama.toLowerCase().includes(kataKunci) || p.kode.toLowerCase().includes(kataKunci)) &&
    (!filterKat || p.kategori === filterKat)
  );

  document.getElementById('product-table-body').innerHTML = hasilFilter.map((p, i) => `
    <tr>
      <td>${i + 1}</td>
      <td><strong>${p.kode}</strong></td>
      <td>${p.icon || '🍨'} ${p.nama}</td>
      <td>${p.kategori}</td>
      <td>${formatRupiah(p.harga)}</td>
      <td>${p.stok}</td>
      <td>${p.stok <= 10 ? '<span class="badge badge-warning">Menipis</span>' : '<span class="badge badge-success">Aman</span>'}</td>
      ${adalahAdmin ? `<td>
        <button class="btn btn-secondary btn-sm" onclick="ubahProduk(${p.id})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="hapusProduk(${p.id})">Hapus</button>
      </td>` : ''}
    </tr>
  `).join('');
}

// Kelola Pengguna & Validasi Akun
document.getElementById('user-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const nama = document.getElementById('usr-nama').value.trim();
  const username = document.getElementById('usr-username').value.trim();
  const password = document.getElementById('usr-password').value;
  const role = document.getElementById('usr-role').value;

  const daftarUser = ambilData('ss_users');
  if (daftarUser.some(u => u.username === username)) return alert('Username sudah digunakan!');
  daftarUser.push({ id: Date.now(), nama, username, password, role, status: 'Aktif' });
  simpanData('ss_users', daftarUser);
  this.reset();
  tampilkanPengguna();
});

function ubahStatusUser(id, status) {
  const daftarUser = ambilData('ss_users').map(u => u.id === id ? { ...u, status } : u);
  simpanData('ss_users', daftarUser);
  tampilkanPengguna();
}

function hapusUser(id) {
  if (!confirm('Hapus pengguna ini?')) return;
  simpanData('ss_users', ambilData('ss_users').filter(u => u.id !== id));
  tampilkanPengguna();
}

function tampilkanPengguna() {
  document.getElementById('user-table-body').innerHTML = ambilData('ss_users').map((u, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${u.nama}</td>
      <td><code>${u.username}</code></td>
      <td>${u.role}</td>
      <td><span class="badge ${u.status === 'Aktif' ? 'badge-success' : 'badge-warning'}">${u.status}</span></td>
      <td>
        ${u.status === 'Menunggu' ? `<button class="btn btn-success btn-sm" onclick="ubahStatusUser(${u.id}, 'Aktif')">Setujui</button>` : ''}
        ${u.username !== 'admin' ? `<button class="btn btn-danger btn-sm" onclick="hapusUser(${u.id})">Hapus</button>` : '<small>Akun Utama</small>'}
      </td>
    </tr>
  `).join('');
}

// Transaksi POS Kasir
function tampilkanKatalogPos() {
  const cari = document.getElementById('pos-search').value.toLowerCase();
  const produk = ambilData('ss_products').filter(p => p.nama.toLowerCase().includes(cari));
  document.getElementById('pos-catalog').innerHTML = produk.map(p => `
    <div class="ice-card" onclick="tambahKeKeranjang(${p.id})">
      <div class="ice-emoji">${p.icon || '🍨'}</div>
      <h5>${p.nama}</h5>
      <div class="price">${formatRupiah(p.harga)}</div>
      <div class="stock">Stok: ${p.stok}</div>
    </div>
  `).join('');
}

function tambahKeKeranjang(idProduk) {
  const produk = ambilData('ss_products').find(p => p.id === idProduk);
  if (!produk || produk.stok <= 0) return alert('Stok produk habis!');

  const sudahAda = keranjang.find(c => c.id === idProduk);
  if (sudahAda) {
    if (sudahAda.qty + 1 > produk.stok) return alert('Jumlah melebihi stok tersedia!');
    sudahAda.qty++;
    sudahAda.subtotal = sudahAda.qty * sudahAda.harga;
  } else {
    keranjang.push({ id: produk.id, nama: produk.nama, harga: produk.harga, qty: 1, subtotal: produk.harga });
  }
  tampilkanKeranjang();
}

function ubahQtyKeranjang(idProduk, selisih) {
  const produk = ambilData('ss_products').find(p => p.id === idProduk);
  const item = keranjang.find(c => c.id === idProduk);
  if (!item) return;

  if (item.qty + selisih > produk.stok) return alert('Stok tidak mencukupi!');
  item.qty += selisih;
  if (item.qty <= 0) {
    keranjang = keranjang.filter(c => c.id !== idProduk);
  } else {
    item.subtotal = item.qty * item.harga;
  }
  tampilkanKeranjang();
}

function kosongkanKeranjang() {
  keranjang = [];
  document.getElementById('pos-discount').value = 0;
  document.getElementById('pos-paid').value = '';
  tampilkanKeranjang();
}

function tampilkanKeranjang() {
  const list = document.getElementById('pos-cart-list');
  if (!keranjang.length) {
    list.innerHTML = '<p class="empty-msg">Belum ada menu dipilih.</p>';
  } else {
    list.innerHTML = keranjang.map(c => `
      <div class="cart-item">
        <div>
          <strong>${c.nama}</strong><br>
          <small>${formatRupiah(c.harga)} x ${c.qty}</small>
        </div>
        <div class="qty-ctrl">
          <button class="qty-btn" onclick="ubahQtyKeranjang(${c.id}, -1)">-</button>
          <span>${c.qty}</span>
          <button class="qty-btn" onclick="ubahQtyKeranjang(${c.id}, 1)">+</button>
          <strong style="margin-left:6px">${formatRupiah(c.subtotal)}</strong>
        </div>
      </div>
    `).join('');
  }
  hitungRingkasanBayar();
}

function ubahMetodeBayar() {
  const metode = document.getElementById('pos-method').value;
  document.getElementById('cash-input-group').classList.toggle('hidden', metode === 'QRIS');
  hitungRingkasanBayar();
}

function hitungRingkasanBayar() {
  const totalItem = keranjang.reduce((s, c) => s + c.qty, 0);
  const subtotal = keranjang.reduce((s, c) => s + c.subtotal, 0);
  const diskon = Number(document.getElementById('pos-discount').value || 0);
  const totalAkhir = Math.max(0, subtotal - diskon);
  const metode = document.getElementById('pos-method').value;
  const bayar = metode === 'QRIS' ? totalAkhir : Number(document.getElementById('pos-paid').value || 0);
  const kembali = Math.max(0, bayar - totalAkhir);

  document.getElementById('pos-total-items').textContent = totalItem;
  document.getElementById('pos-subtotal').textContent = formatRupiah(subtotal);
  document.getElementById('pos-grand-total').textContent = formatRupiah(totalAkhir);
  document.getElementById('pos-change').textContent = formatRupiah(kembali);
}

function prosesTransaksi() {
  if (!keranjang.length) return alert('Keranjang masih kosong!');
  const subtotal = keranjang.reduce((s, c) => s + c.subtotal, 0);
  const diskon = Number(document.getElementById('pos-discount').value || 0);
  const total = Math.max(0, subtotal - diskon);
  const metode = document.getElementById('pos-method').value;
  const bayar = metode === 'QRIS' ? total : Number(document.getElementById('pos-paid').value || 0);

  if (metode === 'Cash' && bayar < total) {
    return alert('Nominal uang bayar kurang dari total belanja!');
  }

  // Update pengurangan stok produk
  const daftarProduk = ambilData('ss_products').map(p => {
    const diKeranjang = keranjang.find(c => c.id === p.id);
    return diKeranjang ? { ...p, stok: p.stok - diKeranjang.qty } : p;
  });
  simpanData('ss_products', daftarProduk);

  const daftarPenjualan = ambilData('ss_sales');
  const nomorInv = 'INV-20261204-' + String(daftarPenjualan.length + 1).padStart(3, '0');
  const waktuSekarang = new Date().toISOString().slice(0, 16).replace('T', ' ');

  const transaksiBaru = {
    invoice: nomorInv,
    tanggal: waktuSekarang,
    pelanggan: document.getElementById('pos-customer').value.trim() || 'Pelanggan Umum',
    kasir: userAktif.nama,
    metode: metode,
    items: [...keranjang],
    subtotal: subtotal,
    diskon: diskon,
    total: total,
    bayar: bayar,
    kembali: bayar - total,
    status: 'Selesai'
  };

  daftarPenjualan.push(transaksiBaru);
  simpanData('ss_sales', daftarPenjualan);
  kosongkanKeranjang();
  tampilkanKatalogPos();
  bukaModalStruk(transaksiBaru);
}

function bukaModalStruk(tx) {
  document.getElementById('receipt-meta').innerHTML = `
    <div class="r-row"><span>No. Inv</span><span>${tx.invoice}</span></div>
    <div class="r-row"><span>Tanggal</span><span>${tx.tanggal}</span></div>
    <div class="r-row"><span>Kasir</span><span>${tx.kasir}</span></div>
    <div class="r-row"><span>Pelanggan</span><span>${tx.pelanggan}</span></div>
    <div class="r-row"><span>Metode</span><span>${tx.metode}</span></div>
  `;
  document.getElementById('receipt-items').innerHTML = tx.items.map(i => `
    <div class="r-row"><span>${i.nama} (${i.qty}x)</span><span>${formatRupiah(i.subtotal)}</span></div>
  `).join('');
  document.getElementById('receipt-totals').innerHTML = `
    <div class="r-row"><span>Subtotal</span><span>${formatRupiah(tx.subtotal)}</span></div>
    <div class="r-row"><span>Diskon</span><span>${formatRupiah(tx.diskon)}</span></div>
    <div class="r-row"><strong>TOTAL</strong><strong>${formatRupiah(tx.total)}</strong></div>
    <div class="r-row"><span>Bayar</span><span>${formatRupiah(tx.bayar)}</span></div>
    <div class="r-row"><span>Kembali</span><span>${formatRupiah(tx.kembali)}</span></div>
  `;
  document.getElementById('receipt-modal').classList.remove('hidden');
}

function tutupModalStruk() {
  document.getElementById('receipt-modal').classList.add('hidden');
}

// Modul Pengajuan & Persetujuan Refund
function cariTransaksiRefund() {
  const noInv = document.getElementById('refund-search-inv').value.trim();
  const tx = ambilData('ss_sales').find(s => s.invoice.toLowerCase() === noInv.toLowerCase());
  const kotak = document.getElementById('refund-tx-detail');

  if (!tx) {
    kotak.classList.remove('hidden');
    kotak.innerHTML = '<div class="alert alert-error">Nomor Invoice tidak ditemukan!</div>';
    return;
  }

  const refundTerkait = ambilData('ss_refunds').filter(r => r.invoice === tx.invoice && r.status !== 'Ditolak');

  kotak.classList.remove('hidden');
  kotak.innerHTML = `
    <div style="background:#fff5f7; padding:16px; border-radius:12px; border:1px solid #ffcad4;">
      <p><strong>Invoice:</strong> ${tx.invoice} | <strong>Tanggal:</strong> ${tx.tanggal} | <strong>Pelanggan:</strong> ${tx.pelanggan}</p>
      <div class="form-grid mt-10">
        <div class="form-group">
          <label>Pilih Item Ice Cream</label>
          <select id="rfd-item-select">
            ${tx.items.map(it => {
              const sudahDirefund = refundTerkait.filter(r => r.productId === it.id).reduce((s, r) => s + r.qty, 0);
              const sisa = it.qty - sudahDirefund;
              return `<option value="${it.id}" data-sisa="${sisa}" data-harga="${it.harga}" data-nama="${it.nama}">
                ${it.nama} (Beli: ${it.qty}, Sisa bisa refund: ${sisa})
              </option>`;
            }).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>Jumlah Refund</label>
          <input type="number" id="rfd-qty" min="1" value="1" />
        </div>
        <div class="form-group">
          <label>Alasan Refund / Pembatalan</label>
          <input type="text" id="rfd-reason" placeholder="Contoh: Pesanan tertukar / produk meleleh" required />
        </div>
        <div class="form-group form-actions-end">
          <button type="button" class="btn btn-primary" onclick="kirimPengajuanRefund('${tx.invoice}')">Ajukan Refund</button>
        </div>
      </div>
    </div>
  `;
}

function kirimPengajuanRefund(invoice) {
  const sel = document.getElementById('rfd-item-select');
  const opt = sel.options[sel.selectedIndex];
  const productId = Number(sel.value);
  const sisa = Number(opt.dataset.sisa);
  const harga = Number(opt.dataset.harga);
  const namaProduk = opt.dataset.nama;
  const qty = Number(document.getElementById('rfd-qty').value);
  const alasan = document.getElementById('rfd-reason').value.trim();

  if (!alasan) return alert('Alasan refund wajib diisi!');
  if (qty <= 0 || qty > sisa) return alert('Jumlah refund tidak valid! Maksimal sisa item yang bisa direfund: ' + sisa);

  const daftarRefund = ambilData('ss_refunds');
  daftarRefund.push({
    id: 'RFD-20261204-' + String(daftarRefund.length + 1).padStart(2, '0'),
    tanggal: new Date().toISOString().slice(0, 16).replace('T', ' '),
    invoice: invoice,
    productId: productId,
    namaProduk: namaProduk,
    qty: qty,
    nominal: qty * harga,
    alasan: alasan,
    kasir: userAktif.nama,
    status: 'Menunggu'
  });
  simpanData('ss_refunds', daftarRefund);
  alert('Pengajuan refund berhasil dikirim dan menunggu persetujuan Admin.');
  cariTransaksiRefund();
  tampilkanRiwayatRefundKasir();
}

function tampilkanRiwayatRefundKasir() {
  document.getElementById('kasir-refund-history').innerHTML = ambilData('ss_refunds').map(r => `
    <tr>
      <td><strong>${r.id}</strong></td>
      <td>${r.tanggal}</td>
      <td>${r.invoice}</td>
      <td>${r.namaProduk} (${r.qty}x)</td>
      <td>${formatRupiah(r.nominal)}</td>
      <td>${r.alasan}</td>
      <td><span class="badge ${r.status === 'Disetujui' ? 'badge-success' : r.status === 'Ditolak' ? 'badge-danger' : 'badge-warning'}">${r.status}</span></td>
    </tr>
  `).join('');
}

function prosesPersetujuanRefund(idRefund, keputusan) {
  const daftarRefund = ambilData('ss_refunds');
  const target = daftarRefund.find(r => r.id === idRefund);
  if (!target || target.status !== 'Menunggu') return;

  target.status = keputusan;
  simpanData('ss_refunds', daftarRefund);

  if (keputusan === 'Disetujui') {
    const daftarProduk = ambilData('ss_products').map(p =>
      p.id === target.productId ? { ...p, stok: p.stok + target.qty } : p
    );
    simpanData('ss_products', daftarProduk);
  }
  tampilkanTabelRefundAdmin();
}

function tampilkanTabelRefundAdmin() {
  document.getElementById('admin-refund-table').innerHTML = ambilData('ss_refunds').map(r => `
    <tr>
      <td><strong>${r.id}</strong></td>
      <td>${r.tanggal}</td>
      <td>${r.invoice}</td>
      <td>${r.namaProduk}</td>
      <td>${r.qty}</td>
      <td>${formatRupiah(r.nominal)}</td>
      <td>${r.alasan}</td>
      <td><span class="badge ${r.status === 'Disetujui' ? 'badge-success' : r.status === 'Ditolak' ? 'badge-danger' : 'badge-warning'}">${r.status}</span></td>
      <td>
        ${r.status === 'Menunggu' ? `
          <button class="btn btn-success btn-sm" onclick="prosesPersetujuanRefund('${r.id}', 'Disetujui')">Setujui</button>
          <button class="btn btn-danger btn-sm" onclick="prosesPersetujuanRefund('${r.id}', 'Ditolak')">Tolak</button>
        ` : '<small>Selesai</small>'}
      </td>
    </tr>
  `).join('');
}

// Data Penjualan Admin
function tampilkanPenjualanAdmin() {
  const dari = document.getElementById('sales-date-from').value;
  const sampai = document.getElementById('sales-date-to').value;
  let penjualan = ambilData('ss_sales');

  if (dari) penjualan = penjualan.filter(s => s.tanggal.slice(0, 10) >= dari);
  if (sampai) penjualan = penjualan.filter(s => s.tanggal.slice(0, 10) <= sampai);

  document.getElementById('admin-sales-table').innerHTML = penjualan.map((s, i) => `
    <tr>
      <td>${i + 1}</td>
      <td><strong>${s.invoice}</strong></td>
      <td>${s.tanggal}</td>
      <td>${s.pelanggan}</td>
      <td>${s.metode}</td>
      <td>${formatRupiah(s.total)}</td>
      <td>${s.kasir}</td>
      <td>
        <button class="btn btn-secondary btn-sm" onclick='bukaModalStruk(${JSON.stringify(s)})'>Struk</button>
        <button class="btn btn-danger btn-sm" onclick="hapusPenjualan('${s.invoice}')">Hapus</button>
      </td>
    </tr>
  `).join('');
}

function resetFilterPenjualan() {
  document.getElementById('sales-date-from').value = '';
  document.getElementById('sales-date-to').value = '';
  tampilkanPenjualanAdmin();
}

function hapusPenjualan(inv) {
  if (!confirm('Hapus data transaksi ini?')) return;
  simpanData('ss_sales', ambilData('ss_sales').filter(s => s.invoice !== inv));
  tampilkanPenjualanAdmin();
}

// Laporan Pemilik
function tampilkanLaporan() {
  const jenis = document.getElementById('report-type').value;
  const penjualan = ambilData('ss_sales');
  const produk = ambilData('ss_products');
  const refund = ambilData('ss_refunds');

  const totalOmzet = penjualan.reduce((s, x) => s + x.total, 0);
  const totalRefund = refund.filter(r => r.status === 'Disetujui').reduce((s, r) => s + r.nominal, 0);

  document.getElementById('report-summary-cards').innerHTML = `
    <div class="stat-card"><div class="stat-icon"><i class="fa-solid fa-coins"></i></div><div class="stat-info"><span>Total Omzet Penjualan</span><h3>${formatRupiah(totalOmzet)}</h3></div></div>
    <div class="stat-card"><div class="stat-icon"><i class="fa-solid fa-bag-shopping"></i></div><div class="stat-info"><span>Total Transaksi</span><h3>${penjualan.length} Nota</h3></div></div>
    <div class="stat-card"><div class="stat-icon"><i class="fa-solid fa-boxes-stacked"></i></div><div class="stat-info"><span>Varian Menu Aktif</span><h3>${produk.length} Menu</h3></div></div>
    <div class="stat-card"><div class="stat-icon"><i class="fa-solid fa-rotate-left"></i></div><div class="stat-info"><span>Total Refund Disetujui</span><h3>${formatRupiah(totalRefund)}</h3></div></div>
  `;

  const wadah = document.getElementById('report-table-container');
  if (jenis === 'penjualan') {
    wadah.innerHTML = `
      <table class="table">
        <thead><tr><th>No</th><th>No. Invoice</th><th>Tanggal</th><th>Pelanggan</th><th>Metode</th><th>Total</th><th>Kasir</th></tr></thead>
        <tbody>${penjualan.map((s, i) => `<tr><td>${i+1}</td><td>${s.invoice}</td><td>${s.tanggal}</td><td>${s.pelanggan}</td><td>${s.metode}</td><td>${formatRupiah(s.total)}</td><td>${s.kasir}</td></tr>`).join('')}</tbody>
      </table>`;
  } else if (jenis === 'stok') {
    wadah.innerHTML = `
      <table class="table">
        <thead><tr><th>No</th><th>Kode</th><th>Nama Menu</th><th>Kategori</th><th>Harga</th><th>Stok</th><th>Nilai Aset Stok</th></tr></thead>
        <tbody>${produk.map((p, i) => `<tr><td>${i+1}</td><td>${p.kode}</td><td>${p.nama}</td><td>${p.kategori}</td><td>${formatRupiah(p.harga)}</td><td>${p.stok}</td><td>${formatRupiah(p.harga * p.stok)}</td></tr>`).join('')}</tbody>
      </table>`;
  } else {
    wadah.innerHTML = `
      <table class="table">
        <thead><tr><th>No</th><th>No. Refund</th><th>Tanggal</th><th>No. Invoice</th><th>Produk</th><th>Qty</th><th>Nominal</th><th>Status</th></tr></thead>
        <tbody>${refund.map((r, i) => `<tr><td>${i+1}</td><td>${r.id}</td><td>${r.tanggal}</td><td>${r.invoice}</td><td>${r.namaProduk}</td><td>${r.qty}</td><td>${formatRupiah(r.nominal)}</td><td>${r.status}</td></tr>`).join('')}</tbody>
      </table>`;
  }
}

function unduhLaporanCsv() {
  const penjualan = ambilData('ss_sales');
  let csv = 'No Invoice,Tanggal,Pelanggan,Metode,Total,Kasir\n';
  penjualan.forEach(s => {
    csv += `${s.invoice},${s.tanggal},"${s.pelanggan}",${s.metode},${s.total},"${s.kasir}"\n`;
  });
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'Laporan_Penjualan_Sweet_Scoop.csv';
  link.click();
}

// Modal Logout
function bukaModalLogout() {
  document.getElementById('logout-modal').classList.remove('hidden');
}
function tutupModalLogout() {
  document.getElementById('logout-modal').classList.add('hidden');
}
function prosesLogout() {
  sessionStorage.removeItem('ss_session');
  tutupModalLogout();
  document.getElementById('app-wrapper').classList.add('hidden');
  document.getElementById('auth-wrapper').classList.remove('hidden');
}

// Jalankan saat halaman dimuat
inisialisasiData();
const sesiTersimpan = sessionStorage.getItem('ss_session');
if (sesiTersimpan) {
  masukAplikasi(JSON.parse(sesiTersimpan));
}
