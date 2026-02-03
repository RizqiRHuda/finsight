# 📊 FinSight — Personal Finance Tracker with ML Expense Prediction

**FinSight** adalah aplikasi _personal finance_ berbasis web yang membantu pengguna mengelola keuangan pribadi melalui pencatatan pemasukan dan pengeluaran, pengaturan anggaran bulanan, visualisasi data keuangan, hingga **prediksi pengeluaran bulan berikutnya menggunakan Machine Learning**.

Project ini dibangun menggunakan **MERN Stack (MongoDB, Express.js, React, Node.js)** untuk sisi aplikasi utama dan **Python (FastAPI) + Machine Learning** sebagai layanan prediksi terpisah (microservice). Arsitektur ini dirancang agar _scalable_, mudah dikembangkan, dan siap untuk kebutuhan production.

---

## 🚀 Tujuan Project

FinSight dirancang untuk:

- Memberikan solusi _realistic_ dan _practical_ dalam pengelolaan keuangan personal
- Menunjukkan kemampuan **full‑stack modern** serta **integrasi Machine Learning**
- Menjadi aplikasi portfolio yang **lebih dari sekadar CRUD**
- Menjadi pondasi pengembangan fitur lanjutan seperti akun premium, analitik lanjutan, atau integrasi bank / e‑wallet

---

## ✨ Fitur Utama

| Fitur                           | Deskripsi                                                                     |
| ------------------------------- | ----------------------------------------------------------------------------- |
| **User Authentication (JWT)**   | Register, login, refresh token, dan role‑based access (`user`, `admin`)       |
| **Transaction Record**          | Pencatatan pemasukan & pengeluaran dengan kategori, tanggal, dan catatan      |
| **Dashboard**                   | Visualisasi data keuangan (pie chart per kategori, line chart harian/bulanan) |
| **Budgeting**                   | Penentuan batas pengeluaran bulanan dan notifikasi jika melewati batas        |
| **Machine Learning Prediction** | Prediksi total pengeluaran bulan berikutnya berdasarkan histori user          |
| **Data Export**                 | Export transaksi ke format CSV (PDF planned)                                  |
| **Admin Panel (opsional)**      | Monitoring user, status server, dan statistik transaksi sistem                |
| **Responsive Web UI**           | Antarmuka responsif berbasis React dan charting library                       |

---

## 🧠 Machine Learning

FinSight memanfaatkan histori pengeluaran setiap user untuk memprediksi estimasi total pengeluaran pada bulan berikutnya.

### Pendekatan Model

- **Time Series Regression**
- Algoritma yang dapat digunakan:
  - Linear Regression
  - XGBoost Regressor
  - Facebook Prophet _(opsional — pengembangan lanjutan)_

Model dilatih secara **offline** dan digunakan hanya untuk **inference** melalui API ML Service.

---

## 🔄 Alur Prediksi

1. User membuka **Dashboard** di aplikasi
2. Frontend (React) mengirim request prediksi ke backend
3. Backend (Express) melakukan:
   - Validasi JWT
   - Pengambilan histori transaksi user dari MongoDB
   - Agregasi data per bulan
4. Backend mengirim data time‑series ke **ML Service (FastAPI)**
5. ML Service melakukan preprocessing dan prediksi
6. Hasil prediksi dikembalikan ke backend
7. Backend mengirim response ke frontend
8. Frontend menampilkan hasil prediksi dalam bentuk **angka dan grafik**

---

## 🏗️ Arsitektur Sistem

```
React (Frontend)
      │
      │ HTTP (REST API)
      ▼
Express.js (Backend / API Gateway)
      │
      │ HTTP (Internal Service Call)
      ▼
FastAPI (ML Service)
      │
      ▼
MongoDB (Database)
```

**Catatan penting:**

- ML Service **tidak diakses langsung oleh frontend**
- Semua request melewati backend sebagai API Gateway
- ML Service fokus hanya pada prediksi (single responsibility)

---

## 📁 Struktur Folder

```
projek_app/
├── server/          # Express.js backend
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   └── app.js
│
├── client/          # React frontend
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   └── services/
│
└── ml_service/      # Python ML microservice
    ├── model/
    ├── train.py
    ├── predict.py
    └── app.py
```

---

## 🔐 Security & Best Practice

- Autentikasi menggunakan **JWT**
- Role‑based access control
- ML Service tidak diekspos ke publik
- Input validation pada backend
- Error handling dan logging terpusat
- Siap di‑containerize menggunakan Docker

---

## 🚀 Pengembangan Lanjutan (Planned)

- Scheduled model retraining
- Model versioning
- Confidence interval pada hasil prediksi
- Export PDF laporan keuangan
- Integrasi bank / e‑wallet
- Deployment menggunakan Docker & CI/CD

---

## 📷 Dokumentasi

<p align="center">
  <img src="assets/web_dashboard.png" width="800" />
</p>

## 🧾 Lisensi

Project ini dibuat untuk keperluan pembelajaran dan portfolio.
Lisensi akan ditentukan sesuai kebutuhan pengembangan selanjutnya.

---

## 👨‍💻 Author

**Rizqi Rohmatul Huda**  
Full‑Stack Developer | MERN Stack | Machine Learning Integration
