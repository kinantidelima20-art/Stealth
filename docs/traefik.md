# Traefik untuk Platform Hosting Stealth

> **Status:** Keputusan arsitektur — disetujui untuk dipakai
> **Tanggal:** 12 Desember 2026

## Konteks

Stealth adalah platform hosting dalam satu VPS, mirip Vercel/Railway:

- User meng-upload aplikasi (contoh utama: Next.js).
- Setiap aplikasi user berjalan di **container sendiri** di VPS yang sama.
- Setiap aplikasi bisa diakses lewat:
  - subdomain dari Stealth, misalnya `nama-app.stealth.com`, atau
  - domain custom milik user, misalnya `toko-user.com`.
- Panel Stealth (Laravel for Go) adalah control plane: mengelola user, build aplikasi, menjalankan container, dan mendaftarkan routing-nya.

## Keputusan

**Stealth menggunakan Traefik Proxy** sebagai reverse proxy dan router di depan semua container.

Alasan:

1. **Routing dinamis mengikuti container.** Traefik membaca label Docker dan mengaktifkan routing untuk container baru secara otomatis, tanpa reload manual. Ini kebutuhan inti platform container-per-aplikasi.
2. **HTTPS otomatis**, termasuk sertifikat wildcard untuk `*.stealth.com` (DNS-01) dan sertifikat per domain custom user.
3. **Gratis dan open source** (lisensi MIT) tanpa batas jumlah container, domain, atau routing. Hanya VPS dan domain yang berbayar.
4. **Middleware bawaan** per routing: redirect HTTP→HTTPS, header keamanan, rate limit, dan auth bila diperlukan.

### Alternatif yang tidak dipilih

| Alternatif | Alasan tidak dipilih untuk Stealth                                                                                                                                                                                                                            |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Caddy      | Sangat mudah dipakai untuk satu situs dan unggul di on-demand TLS, tetapi tidak auto-discovery container. Routing harus di-generate sendiri lewat Admin API. Tetap jadi alternatif yang masuk akal bila Stealth kelak membuat semua config routing sendiri.   |
| Nginx      | Paling matang untuk hosting konvensional (file statis/PHP per folder), tetapi routing per container dan penerbitan sertifikat per domain custom harus dikelola manual (generate config + reload + Certbot). Berlawanan dengan kebutuhan platform dinamis ini. |

## Arsitektur

```text
Internet ──DNS──▶ Traefik (:80 / :443, HTTPS otomatis)
                    │
                    ├─ Host(stealth.com)              ──▶ Panel Stealth (Laravel for Go)
                    ├─ Host(nama-app.stealth.com)     ──▶ Container Next.js user A
                    ├─ Host(www.toko-user-a.com)      ──▶ Container Next.js user B
                    └─ Host(blog-user-c.com)          ──▶ Container Next.js user C
```

Komponen:

| Komponen                      | Peran                                                                                                                                          |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Traefik                       | Satu-satunya yang membuka port 80/443 ke publik. Membaca label Docker, mengarahkan request per `Host()`, menerbitkan & memperbarui sertifikat. |
| Panel Stealth                 | Control plane: build image aplikasi user, menjalankan container dengan label hasil generate sistem, mengelola subdomain & domain custom.       |
| Container aplikasi user       | Satu container per aplikasi (Next.js, dll). Tidak membuka port apa pun ke publik.                                                              |
| Docker network `stealth-edge` | Jaringan internal bersama antara Traefik dan container aplikasi. Container tidak punya port publik.                                            |
| Let's Encrypt                 | Penerbit sertifikat: wildcard `*.stealth.com` via DNS-01, domain custom per-host.                                                              |

## Prasyarat

- VPS dengan port **80 dan 443** terbuka.
- Domain utama Stealth, dengan record berikut:
  - `stealth.com` → A/AAAA ke IP VPS
  - `*.stealth.com` → A/AAAA ke IP VPS
- Akun DNS provider yang mendukung API, agar Traefik bisa membuat record TXT untuk tantangan DNS-01 (sertifikat wildcard tidak bisa lewat HTTP-01).
- Docker Engine di VPS.

Domain custom user diarahkan oleh user sendiri (CNAME/A) setelah diverifikasi kepemilikannya (lihat alur di bawah).

## Contoh konfigurasi Traefik

File `docker-compose.yml` untuk service Traefik. Ganti nilai placeholder sesuai deployment, dan pin versi image Traefik saat implementasi.

```yaml
services:
  traefik:
    image: traefik:v3
    command:
      - --providers.docker=true
      - --providers.docker.exposedbydefault=false
      - --entrypoints.web.address=:80
      - --entrypoints.websecure.address=:443
      - --entrypoints.web.http.redirections.entrypoint.to=websecure
      - --entrypoints.web.http.redirections.entrypoint.scheme=https
      - --certificatesresolvers.lecert.acme.email=${ACME_EMAIL}
      - --certificatesresolvers.lecert.acme.storage=/letsencrypt/acme.json
      - --certificatesresolvers.lecert.acme.dnsChallenge.provider=${DNS_PROVIDER}
      - --log.level=INFO
      # Dashboard tidak diaktifkan ke publik. Aktifkan hanya bila ditempatkan
      # di jaringan internal dengan autentikasi.
    ports:
      - '80:80'
      - '443:443'
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro
      - traefik-certs:/letsencrypt
    networks:
      - stealth-edge

volumes:
  traefik-certs:

networks:
  stealth-edge:
    external: true
```

Catatan:

- `--providers.docker.exposedbydefault=false` wajib: container **hanya** terekspos bila punya label `traefik.enable=true` yang dibuat Stealth.
- `acme.json` berisi kunci privat sertifikat — volume ini harus persisten dan tidak boleh terekspos.
- Sesuaikan `--certificatesresolvers.lecert.acme.dnsChallenge.provider` dengan provider DNS yang dipakai.

## Label container aplikasi (hasil generate Stealth)

Label dibuat oleh panel Stealth saat menjalankan container aplikasi — **bukan** dari input user. Untuk setiap aplikasi, Stealth membuat dua router:

1. **Router subdomain Stealth** — memakai sertifikat wildcard `*.stealth.com`.
2. **Router domain custom** — hanya dibuat setelah domain user terverifikasi, dengan sertifikat khusus domain tersebut.

Contoh untuk aplikasi dengan slug `app123`, port Next.js `3000`:

```yaml
labels:
  # Subdomain Stealth
  - 'traefik.enable=true'
  - 'traefik.http.routers.app123-stealth.rule=Host(`app123.stealth.com`)'
  - 'traefik.http.routers.app123-stealth.entrypoints=websecure'
  - 'traefik.http.routers.app123-stealth.tls=true'
  - 'traefik.http.routers.app123-stealth.tls.certresolver=lecert'
  - 'traefik.http.routers.app123-stealth.tls.domains[0].main=*.stealth.com'
  - 'traefik.http.services.app123-stealth.loadbalancer.server.port=3000'

  # Domain custom user (ditambahkan setelah verifikasi)
  - 'traefik.http.routers.app123-custom.rule=Host(`toko-user.com`) || Host(`www.toko-user.com`)'
  - 'traefik.http.routers.app123-custom.entrypoints=websecure'
  - 'traefik.http.routers.app123-custom.tls=true'
  - 'traefik.http.routers.app123-custom.tls.certresolver=lecert'
  - 'traefik.http.services.app123-custom.loadbalancer.server.port=3000'
```

Kedua router menunjuk ke service dengan port yang sama; yang berbeda hanya aturan host dan sertifikatnya.

## Alur deploy aplikasi user

1. User meng-upload project (mis. Next.js) lewat panel Stealth.
2. Stealth me-build image aplikasi. Untuk Next.js disarankan `output: 'standalone'` agar image lebih kecil.
3. Stealth menjalankan container aplikasi di network `stealth-edge` tanpa published port, lengkap dengan label routing hasil generate.
4. Stealth menunggu container sehat (health check), lalu Traefik otomatis mendeteksi label dan routing langsung aktif.
5. Aplikasi langsung bisa diakses di `nama-app.stealth.com`.

Tidak ada langkah reload atau edit config manual pada setiap deploy.

## Alur domain custom user

1. User memasukkan domain custom di panel.
2. Stealth menerbitkan token verifikasi; user memasangnya sebagai record DNS TXT pada domain tersebut.
3. Stealth memeriksa record tersebut. Domain berstatus **belum terverifikasi** tidak pernah dibuatkan router.
4. Setelah terverifikasi, Stealth menambahkan router domain custom ke container aplikasi.
5. Traefik menerbitkan sertifikat untuk domain itu secara otomatis.

Verifikasi kepemilikan wajib dilakukan agar pengguna tidak bisa mengklaim domain milik orang lain.

## Model data yang diusulkan (di Laravel for Go)

| Tabel         | Kolom utama                                                                                                                  |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `apps`        | `id`, `user_id`, nama aplikasi, `slug` (unik, dipakai sebagai subdomain)                                                     |
| `deployments` | `id`, `app_id`, image hasil build, `container_id`, `port`, status, `created_at`                                              |
| `domains`     | `id`, `deployment_id`/`app_id`, `type` (`subdomain`/`custom`), `host`, `verification_token`, `status` (`pending`/`verified`) |

Implementasi migration mengikuti pola `database/migrations` yang sudah ada di proyek.

Slug yang sudah dipakai panel tidak boleh bisa diklaim aplikasi user. Daftar slug terlarang minimal: `www`, `api`, `admin`, `app`, `mail`, `dashboard`, `stealth`.

## Keamanan

- [ ] Docker socket hanya di-mount ke Traefik, read-only (`:ro`). Panel Stealth tidak membukanya ke container user.
- [ ] Label routing selalu dibuat panel. User tidak pernah bisa memasok `docker-compose`/label bebas, mode privileged, atau mount sembarangan.
- [ ] Container aplikasi tidak membuka port publik; hanya Traefik yang terhubung ke mereka lewat `stealth-edge`.
- [ ] Setiap container dibatasi resource-nya (CPU, memori, jumlah proses) — satu VPS berarti container yang boros dapat mengganggu container lain.
- [ ] Container aplikasi berjalan sebagai user non-root dengan hak istimewa seminimal mungkin.
- [ ] Dashboard Traefik tidak terekspos ke internet.
- [ ] Domain custom wajib terverifikasi sebelum routing dibuat.
- [ ] Pertimbangkan network terpisah per aplikasi pada tahap lanjut agar isolasi antar aplikasi lebih kuat.

## Batasan yang perlu diperhatikan

- **Satu VPS = satu titik kegagalan dan sumber daya bersama.** Batas resource per container adalah mekanisme perlindungan utamanya.
- **Rate limit Let's Encrypt** adalah 50 sertifikat per minggu per registered domain untuk domain custom. Subdomain Stealth tidak terpengaruh karena memakai satu sertifikat wildcard.
- Sertifikat wildcard mengharuskan **DNS-01**, jadi API DNS provider harus selalu tersedia saat perpanjangan sertifikat.

## Biaya

| Komponen             | Biaya                     |
| -------------------- | ------------------------- |
| Traefik Proxy (MIT)  | Gratis, tanpa batas       |
| Let's Encrypt        | Gratis                    |
| Docker Engine        | Gratis                    |
| VPS + domain Stealth | Berbayar, sesuai provider |

## Tahap implementasi

- [ ] 1. Jalankan Traefik via Docker Compose dengan DNS-01, uji sertifikat wildcard `*.stealth.com`.
- [ ] 2. Daftarkan routing panel Stealth sendiri (`stealth.com`) lewat label.
- [ ] 3. Buat model data `apps`, `deployments`, `domains` beserta migration-nya.
- [ ] 4. Panel me-build image Next.js contoh, menjalankan container dengan label hasil generate, dan memastikan routing subdomain langsung aktif.
- [ ] 5. Tambahkan alur verifikasi domain custom + pembuatan router custom.
- [ ] 6. Hardening: limit resource per container, daftar slug terlarang, health check, dan pengaktifan dashboard hanya di jaringan internal.

## Status deploy

**12 Desember 2026 — tahap awal deployed di VPS `nazxf` via Docker Compose** (`docker-compose.yml` di root repo):

- Service jalan: `app` (Laravel for Go), `postgres`, `redis`, `traefik` — semua `restart: unless-stopped`.
- Terverifikasi dari server: `GET /` dan `GET /up` mengembalikan 200 lewat Traefik dengan `Host: nazxf.my.id`, dan 3 migration sudah dijalankan.
- Publik `https://nazxf.my.id` sudah bisa diakses dari internet (200, terverifikasi). Jalurnya: DNS apex `nazxf.my.id` adalah CNAME ke Cloudflare Tunnel lokal `9router` di VPS ini (sebelumnya menunjuk tunnel `app-stealth-prod` yang down dan membalas 530), dengan ingress `nazxf.my.id → http://127.0.0.1:80` (Traefik) di `~/.cloudflared/config.yml`. TLS publik ditangani Cloudflare di edge, jadi untuk apex ini Traefik tidak perlu resolver ACME. `APP_URL=https://nazxf.my.id` sudah disetel. Router Traefik tetap entrypoint `web` (HTTP) karena trafik publik masuk lewat tunnel. Backup DNS lama ada di `deploy/cloudflare-backup.json` (di server, tidak masuk repo). Resolver ACME DNS-01 via API Cloudflare tetap opsi untuk skenario tanpa tunnel (mis. subdomain/wildcard per aplikasi kelak); token API disimpan terpisah di `deploy/traefik.env` (mode 0600) khusus untuk itu dan tidak disuntikkan ke container aplikasi.
- Pelajaran operasional: container aplikasi yang menempel di lebih dari satu Docker network **wajib** diberi label `traefik.docker.network=<network-edge>`, dan nilai label harus sama persis dengan nama network aslinya. Di `docker-compose.yml` repo ini nama network dikunci eksplisit (`name: stealth-edge` / `name: stealth-internal`) supaya tidak terkena prefix nama project Compose (`stealth_...`) — kesalahan inilah yang sempat membuat Traefik memilih network yang salah dan membalas 504 setelah container dibuat ulang. Sudah diverifikasi stabil (200) setelah container app dibuat ulang.
- Kredensial production (APP_KEY baru + password Postgres) ada di `deploy/.env` di server (mode 0600, ter-ignore git) dan tidak pernah masuk ke image maupun repo.
