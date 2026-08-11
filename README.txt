JUTEKNIN - DATABASE + VERIFIKASI LoA
Google Sheets + Google Apps Script + QR Code

ISI DATABASE:
6 artikel JUTEKNIN yang diberikan pengguna sudah dimasukkan.
Nomor LoA, tanggal diterima, edisi, dan status LoA sengaja dikosongkan karena data tersebut tidak diberikan.

FILE:
- JUTEKNIN_LOA_DATABASE.xlsx
- Code.gs
- Index.html
- README.txt

INSTALASI:
1. Upload/import XLSX ke Google Sheets.
2. Extensions > Apps Script.
3. Ganti Code.gs dengan file Code.gs.
4. Tambahkan HTML bernama Index dan tempel Index.html.
5. Deploy > New deployment > Web app.
   Execute as: Me
   Who has access: Anyone.
6. Salin URL /exec ke Config!B2.
7. Isi nomor LoA/tanggal/edisi/status LoA jika datanya sudah tersedia.
8. Jalankan menu JUTEKNIN > Isi URL & QR.
9. QR dibuat berdasarkan Manuscript ID. Untuk LoA final, gunakan QR dari URL verifikasi yang sesuai.

PENTING:
- Spreadsheet tidak perlu dibuat publik.
- Web App harus dapat diakses publik agar QR dapat diverifikasi.
- Sistem ini memverifikasi data yang tercatat, bukan membuat tanda tangan elektronik tersertifikasi.
- QR image menggunakan QuickChart sebagai layanan pembuat gambar QR.
