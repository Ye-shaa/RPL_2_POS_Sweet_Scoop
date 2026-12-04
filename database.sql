-- Skema Database MySQL Sweet Scoop Ice Cream POS
CREATE DATABASE IF NOT EXISTS db_sweet_scoop;
USE db_sweet_scoop;

CREATE TABLE tabel_user (
  id_user INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('Admin', 'Kasir', 'Pemilik') NOT NULL,
  status ENUM('Menunggu', 'Aktif', 'Ditolak') DEFAULT 'Menunggu'
);

CREATE TABLE tabel_kategori (
  id_kategori INT AUTO_INCREMENT PRIMARY KEY,
  nama_kategori VARCHAR(100) NOT NULL,
  deskripsi TEXT
);

CREATE TABLE tabel_produk (
  id_produk INT AUTO_INCREMENT PRIMARY KEY,
  id_kategori INT,
  kode_produk VARCHAR(20) NOT NULL UNIQUE,
  nama_produk VARCHAR(100) NOT NULL,
  harga DECIMAL(12,2) NOT NULL,
  stok INT NOT NULL DEFAULT 0,
  FOREIGN KEY (id_kategori) REFERENCES tabel_kategori(id_kategori)
);

CREATE TABLE tabel_transaksi (
  id_transaksi INT AUTO_INCREMENT PRIMARY KEY,
  no_invoice VARCHAR(30) NOT NULL UNIQUE,
  id_user INT NOT NULL,
  nama_pelanggan VARCHAR(100) DEFAULT 'Pelanggan Umum',
  tanggal DATETIME NOT NULL,
  subtotal DECIMAL(12,2) NOT NULL,
  diskon DECIMAL(12,2) DEFAULT 0,
  total DECIMAL(12,2) NOT NULL,
  metode_bayar ENUM('Cash', 'QRIS') NOT NULL,
  jumlah_bayar DECIMAL(12,2) NOT NULL,
  kembalian DECIMAL(12,2) NOT NULL,
  status ENUM('Selesai', 'Sebagian Refund', 'Dibatalkan') DEFAULT 'Selesai',
  FOREIGN KEY (id_user) REFERENCES tabel_user(id_user)
);

CREATE TABLE tabel_detail_transaksi (
  id_detail INT AUTO_INCREMENT PRIMARY KEY,
  id_transaksi INT NOT NULL,
  id_produk INT NOT NULL,
  harga DECIMAL(12,2) NOT NULL,
  qty INT NOT NULL,
  subtotal DECIMAL(12,2) NOT NULL,
  FOREIGN KEY (id_transaksi) REFERENCES tabel_transaksi(id_transaksi) ON DELETE CASCADE,
  FOREIGN KEY (id_produk) REFERENCES tabel_produk(id_produk)
);

CREATE TABLE tabel_refund (
  id_refund INT AUTO_INCREMENT PRIMARY KEY,
  no_refund VARCHAR(30) NOT NULL UNIQUE,
  id_transaksi INT NOT NULL,
  id_produk INT NOT NULL,
  id_user INT NOT NULL,
  tanggal DATETIME NOT NULL,
  qty_refund INT NOT NULL,
  nominal_refund DECIMAL(12,2) NOT NULL,
  alasan TEXT NOT NULL,
  status ENUM('Menunggu', 'Disetujui', 'Ditolak') DEFAULT 'Menunggu',
  FOREIGN KEY (id_transaksi) REFERENCES tabel_transaksi(id_transaksi),
  FOREIGN KEY (id_produk) REFERENCES tabel_produk(id_produk),
  FOREIGN KEY (id_user) REFERENCES tabel_user(id_user)
);
