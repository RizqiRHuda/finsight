# 📊 FinSight — Personal Finance Tracker with ML Expense Prediction

**FinSight** adalah aplikasi *personal finance* berbasis web yang membantu pengguna mengelola keuangan pribadi melalui pencatatan pemasukan/pengeluaran, pengaturan anggaran bulanan, visualisasi keuangan, hingga **prediksi pengeluaran bulan berikutnya menggunakan Machine Learning**.

Project ini dibangun menggunakan **MERN Stack (MongoDB, Express.js, React, Node.js)** untuk sisi aplikasi dan **Python (FastAPI) + ML model** untuk layanan prediksi, dengan arsitektur microservice sehingga mudah dikembangkan dan di-*scale*.

---

## 🚀 Tujuan Project

FinSight dirancang untuk:
- memberikan solusi *realistic* dan *practical* dalam pengelolaan keuangan personal
- menunjukkan kemampuan fullstack modern + integrasi ML
- menghadirkan aplikasi portfolio yang **lebih dari sekadar CRUD**
- menjadi pondasi untuk pengembangan fitur lanjutan seperti akun premium atau integrasi bank/e-wallet

---

## ✨ Fitur Utama

| Fitur | Deskripsi |
|-------|-----------|
| **User Authentication (JWT)** | Register, login, refresh token, role-based access (`user`, `admin`) |
| **Transaction Record** | Catat pemasukan & pengeluaran dengan kategori, tanggal, catatan |
| **Dashboard** | Visualisasi data keuangan (pie chart kategori, line chart harian/bulanan) |
| **Budgeting** | Tentukan batas pengeluaran bulanan & dapatkan notifikasi jika melewati batas |
| **Machine Learning Prediction** | Prediksi total pengeluaran bulan depan berdasarkan histori user |
| **Data Export** | Download transaksi dalam format CSV (PDF planned) |
| **Admin Panel (opsional)** | Monitoring user, status server, statistik transaksi sistem |
| **Responsive Web UI** | Dibangun menggunakan React + Charting library |

---

## 🧠 Machine Learning

FinSight memanfaatkan data pengeluaran setiap user untuk memprediksi estimasi pengeluaran bulan berikutnya.

### Pendekatan Model
- **Time Series Regression**
- Algoritma yang dapat digunakan:
  - *Linear Regression*
  - *XGBoost Regressor*
  - *Facebook Prophet (opsional — untuk model lanjutan)*

### Alur Prediksi
