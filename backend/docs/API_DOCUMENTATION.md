# Dokumentasi API Ride-Hailing

Dokumentasi ini menjelaskan secara rinci daftar API Endpoint yang tersedia, method, kegunaan, format request (Body), dan struktur Response. Semua URL merujuk ke base URL `http://localhost:5000`.

---

## 1. Auth Endpoint
Endpoint untuk autentikasi pengguna dan pengecekan profil.

### a. Register
- **URL:** `/api/auth/register`
- **Method:** `POST`
- **Auth Required:** No
- **Request Body:**
  ```json
  {
    "name": "Budi Santoso",
    "email": "budi@mail.com",
    "password": "rahasia",
    "role": "penumpang",
    "phone": "0812345678"
  }
  ```
  *(Role yang tersedia: `admin`, `penumpang`, `driver`)*
- **Response Success (201):**
  ```json
  {
    "message": "User berhasil didaftarkan"
  }
  ```

### b. Login
- **URL:** `/api/auth/login`
- **Method:** `POST`
- **Auth Required:** No
- **Request Body:**
  ```json
  {
    "email": "budi@mail.com",
    "password": "rahasia"
  }
  ```
- **Response Success (200):**
  ```json
  {
    "token": "eyJhbGciOiJIUzI...",
    "user": {
      "id": 1,
      "name": "Budi Santoso",
      "email": "budi@mail.com",
      "role": "penumpang",
      "balance": "0.00"
    }
  }
  ```

---

## 2. Penumpang API
Endpoint yang hanya bisa diakses oleh role `penumpang`. Pastikan mengirimkan `Authorization: Bearer <TOKEN>` pada header.

### a. Memesan Perjalanan
- **URL:** `/api/penumpang/rides`
- **Method:** `POST`
- **Auth Required:** Yes (Role: `penumpang`)
- **Request Body:**
  ```json
  {
    "pickup_location": "Stasiun Kota",
    "dropoff_location": "Rumah Sakit Bunda",
    "distance": 5.2
  }
  ```
  *(Jarak dalam format angka desimal, `fare` akan dihitung otomatis `distance * 5000`)*
- **Response Success (201):**
  ```json
  {
    "message": "Perjalanan berhasil dipesan",
    "rideId": 12
  }
  ```

### b. Lihat Riwayat Penumpang
- **URL:** `/api/penumpang/history`
- **Method:** `GET`
- **Auth Required:** Yes (Role: `penumpang`)
- **Response Success (200):**
  ```json
  {
    "rides": [
      {
        "id": 12,
        "driver_id": null,
        "pickup_location": "Stasiun Kota",
        "dropoff_location": "Rumah Sakit Bunda",
        "distance": "5.20",
        "fare": "26000.00",
        "status": "requested",
        "created_at": "2026-06-09T00:00:00Z"
      }
    ]
  }
  ```

---

## 3. Driver API
Endpoint yang hanya bisa diakses oleh role `driver`. Pastikan mengirimkan `Authorization: Bearer <TOKEN>` pada header.

### a. Lihat Order Tersedia (Requested)
- **URL:** `/api/driver/rides/available`
- **Method:** `GET`
- **Auth Required:** Yes (Role: `driver`)
- **Response Success (200):** Menampilkan array JSON dari semua perjalanan yang berstatus `requested`.

### b. Terima Order
- **URL:** `/api/driver/rides/:id/accept`
- **Method:** `PUT`
- **Auth Required:** Yes (Role: `driver`)
- **Path Parameter:** `id` (ID Perjalanan)
- **Response Success (200):**
  ```json
  { "message": "Perjalanan diterima, status diubah menjadi accepted" }
  ```

### c. Update Status Perjalanan
- **URL:** `/api/driver/rides/:id/status`
- **Method:** `PUT`
- **Auth Required:** Yes (Role: `driver` / `penumpang`)
- **Request Body:**
  ```json
  { "status": "completed" }
  ```
  *(Status: `on_trip`, `completed`, `cancelled`. Saat `completed`, saldo otomatis diperbarui)*

### d. Lihat Riwayat Driver
- **URL:** `/api/driver/history`
- **Method:** `GET`
- **Auth Required:** Yes (Role: `driver`)
- **Response Success (200):** Menampilkan array JSON perjalanan yang pernah diambil driver.

---

## 4. Admin API
Endpoint yang hanya bisa diakses oleh role `admin`. Pastikan mengirimkan `Authorization: Bearer <TOKEN>` pada header. Berfungsi penuh untuk CRUD Users dan Vehicles.

### a. Manajemen User
- **Lihat Semua User:** `GET /api/admin/users`
- **Lihat Detail User:** `GET /api/admin/users/:id`
- **Buat User Baru:** `POST /api/admin/users` (Sama seperti Register, plus input `balance`)
- **Update User:** `PUT /api/admin/users/:id`
- **Hapus User:** `DELETE /api/admin/users/:id`

### b. Manajemen Kendaraan
- **Lihat Semua Kendaraan:** `GET /api/admin/vehicles`
- **Buat Kendaraan:** `POST /api/admin/vehicles`
  ```json
  { "plate_number": "B 1111 XX", "type": "Mobil", "brand": "Toyota Avanza" }
  ```
- **Update Kendaraan:** `PUT /api/admin/vehicles/:id`
- **Hapus Kendaraan:** `DELETE /api/admin/vehicles/:id`
