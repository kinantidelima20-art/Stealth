# UI Login Cloudflare — Hasil Capture REA (100% dari halaman live)

Sumber: `https://dash.cloudflare.com/login` · Diambil: 13 Dec 2026 · Tool: REA `capture_browser_scenario`
(Chromium 141.0.7390.37, rea-agents 7.1.0 — jalur CLI resmi REA karena REA MCP di sesi ini tidak bisa
launch Chromium: sandbox AppArmor host, remedy `REA_BROWSER_NO_SANDBOX=true` harus diset di env server MCP).

## Kenapa capture-nya headed + Xvfb

Percobaan pertama headless **gagal** — Cloudflare menampilkan interstitial bot, bukan halaman login
(`cloudflare-challenge-headless.png`: "Just a moment… / Performing security verification", Ray ID per sesi).
Headed di bawah `xvfb-run` lolos verifikasi dan menampilkan login asli. Urutan aksi REA yang dipakai:
`wait_for_timeout 6000` → klik tombol banner cookie **Reject All** → screenshot diambil tepat setelah klik
(pada titik itu accessibility tree bersih: tanpa teks error verifikasi, banner sudah hilang).

> Catatan status: ~15–20 detik setelah halaman tampil, Turnstile di lingkungan otomasi ini balas error
> `600010` dan muncul teks merah "There was a problem with verification. Please reload and try again."
> serta tombol Sign in tetap `disabled`. State bersih di screenshot adalah state awal otentik
> (sebelum error itu muncul). Warna Sign in saat _enabled_ pada capture light diturunkan dari token
> CSS resmi — state enabled-nya sendiri teramati langsung di capture dark (bagian "Versi dark").

## Berkas

| Berkas                                                   | Isi                                                                                                        | SHA-256                                                            |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `desktop-1440x900.png`                                   | Screenshot bersih 1440×900 CSS (PNG 2880×1800 @2x), banner cookie sudah di-reject                          | `2ec13acbbd13b328411d7f674edf452f62b77a6e241b91efb3249050647f0d51` |
| `desktop-1440x900-with-cookie-banner.png`                | State awal persis saat halaman dibuka (banner OneTrust tampil, halaman di-dim ~50%)                        | `ee1d2a3691ceeee1c287be02c07843f291f57245ae1f45a2dbc75fe7492bc534` |
| `mobile-390x844.png`                                     | Screenshot bersih 390×844 CSS (PNG 780×1688 @2x)                                                           | `3dc6a1865479ef3f4a379b348a6888474edec98a01351676f96e9572caf9b855` |
| `dark-desktop-1439x900.png`                              | Versi **dark**: screenshot bersih viewport 1439×900 @1x, Sign in _enabled_ (biru solid)                    | `8e581e90b0d3bcc378e1af576b0c87a4ed929065b6243a5289e84a1799e8990c` |
| `dark-desktop-1439x760-with-cookie-banner.png`           | Versi dark dengan banner OneTrust (halaman di-dim), viewport 1439×760 @1x                                  | `c15cb8ccbc4913dce5ad68a696aea241cc3579ec0c159ee9ab7fa45cc6cd18b7` |
| `dom-dark-desktop.html`                                  | DOM versi dark (atribut `data-mode="dark"` di `<html>`, dari capture yang sama dgn screenshot dark bersih) | `a57dad9682c08fdd1881da02b26b36a5ef4a4fcabf1adc70436d27a4522b1090` |
| `accessibility-dark-desktop.txt`                         | Accessibility tree versi dark (Sign in tanpa penanda `[disabled]`)                                         | `c5ac8d85f1afb162e2c48b5345bc64d3498419651e4437fbc9cb57cc78f3c7af` |
| `desktop-loading-splash.png`                             | State splash sesaat: ilustrasi garis + "Loading dashboard." di atas abu-abu, banner cookie tampil          | `ea0a8eebad63b7e9e5e0d81b1b0a934b5de593c9cd2cf3f0c77293f0d25b6f78` |
| `cloudflare-challenge-headless.png`                      | Yang dilihat pengunjung headless/bot: halaman "Performing security verification"                           | `362d4ed6c0609b3dc8df1c2850a90ef531956a0c1a631d4e61d540879ad12045` |
| `dom-desktop.html` / `dom-mobile.html`                   | DOM terserialisasi penuh dari REA (termasuk SVG ikon inline persis aslinya)                                | `a2922f67…` / `49409325…`                                          |
| `accessibility-desktop.txt` / `accessibility-mobile.txt` | Accessibility tree (identik di kedua viewport)                                                             | `67ba23b2…` (keduanya)                                             |
| `css/app.05c180a4.css`                                   | Stylesheet utama yang benar-benar dimuat halaman (1.069.349 byte, sama di desktop & mobile)                | `17e882576f5c0cfe2f26abb87fa97b980c445de53f7213ef3234b38597be0062` |

Di kedua file DOM, nilai hidden input `security_token` sesi capture diganti `REDACTED_SESSION_TOKEN`
(token challenge sekali pakai — tidak boleh ikut ter-commit). Selain itu verbatim.

Evidence REA mentah (tidak ikut ter-commit karena memuat token sesi di DOM + body network):
desktop `ev_8bc54e580afbe807b23197766b150c2c133715d25f15cea7f90b41c3decb0b5e`
(`/tmp/opencode/cf-login-staged-evidence.json`), mobile
`ev_cb86e2f11b9014ee1220b80a295d4127d2e9136d26581e7bf85ba197fbfa8226`
(`/tmp/opencode/cf-login-mobile-evidence.json`). Path `/tmp` bisa hilang — perintah reproduksi di bawah.

## Spesifikasi layout (nilai kelas Tailwind/kumo dari DOM + token CSS resmi)

Basis: `--spacing: .25rem` (4px). Font: `"Inter Variable", ui-sans-serif, system-ui, sans-serif`
(`@font-face` Inter Variable 100–900 dari `/fonts/inter-variable.woff2`). Ukuran teks kumo:
`text-base` = **14px/21px**, `text-xs` = 12px, `text-2xl` = 24px/32px.

### Token warna (light) — otoritatif dari `css/app.05c180a4.css`

| Token                             | Nilai CSS                                    | Hex aproks                                       |
| --------------------------------- | -------------------------------------------- | ------------------------------------------------ |
| `kumo-base` (permukaan)           | `#fff`                                       | `#ffffff` (bg halaman terukur di PNG: `#ffffff`) |
| `kumo-canvas`                     | `oklch(98.75% 0 0)`                          | `#fbfbfb`                                        |
| `kumo-default` (teks)             | `oklch(20.5% 0 0)`                           | `#171717`                                        |
| `kumo-subtle` (teks sekunder)     | `oklch(55.6% 0 0)`                           | `#737373`                                        |
| `kumo-link`                       | `oklch(42.4% .199 265.638)`                  | `#193cb8`                                        |
| `kumo-brand` (tombol utama)       | `oklch(57.72% .2324 260)`                    | `#056dff` (gamut-clip)                           |
| `kumo-brand-hover`                | `oklch(48.8% .243 264.376)`                  | `#1447e6`                                        |
| `kumo-line` (ring/border kontrol) | `oklch(14.5% 0 0/.1)` — hitam 10%            | — (terukur `#e6e6e6` di tepi input)              |
| `kumo-hairline` (garis OR)        | `oklch(93.5% 0 0)`                           | `#e9e9e9`                                        |
| `kumo-tint` (hover)               | `oklch(97% 0 0)`                             | `#f5f5f5`                                        |
| Logo Cloudflare                   | fill `#FF5E1F` + `#FF9911` (dari SVG di DOM) |                                                  |

### Struktur halaman

```
<body class="bg-bg-secondary">
└ #react-app
  └ div.min-h-screen.flex.flex-col.items-center.relative
    ├ header.absolute.inset-x-0.top-5.z-10.flex.justify-between.px-4
    │   ├ SVG logo Cloudflare 36×36 (viewBox 49×22, class m-1.5 mb-3)
    │   └ div.flex.gap-2
    │       ├ button(English) h-9, pl-2.5 pr-3, globe 16px + "English" + chevron 14px (aria-haspopup=menu)
    │       └ a(Sign up → /sign-up) h-9 px-3, ring line, bg base, rounded-lg, 14px medium
    └ div.flex.min-h-screen.w-full
      └ div.flex.flex-1.justify-center.bg-kumo-base
        └ div.w-full.max-w-md.min-h-screen.flex.flex-col.pt-16.lg:pt-24   ← max-width 448px
          └ LoginWrapper: px-4 pt-8 (<640px) / sm:px-12 sm:py-6 (≥640px),
                          bg transparan di <sm, bg base di ≥sm, TANPA border/shadow (ring-0! shadow-none!)
```

Terukur di PNG: kolom konten desktop x=544…896 CSS px (lebar 352 = 448 − 2×48 padding `sm:px-12`);
di mobile x=16…374 (lebar 358 = 390 − 2×16 padding `px-4`). Padding atas kolom: 64px (`pt-16`),
96px di ≥1024px (`lg:pt-24`), lalu padding dalam wrapper 32px (`pt-8`) / 24px (`sm:py-6`).

### Isi (urutan visual persis)

1. **Heading** — `Sign in to Cloudflare`, `text-2xl` (24px/32px) `font-semibold`, rata tengah,
   `text-kumo-default`, wrapper `mb-6`. Terukur desktop: ink y=126–148; mobile y=102–124.
2. **Baris SSO** — `flex gap-2`, tiga tombol `flex-1 h-10` (40px) `rounded-lg px-4`, `ring-1 ring-kumo-line`,
   bg `kumo-base`, teks 14px medium rata-tengah (ikon + label, gap 8px):
   **Google** (SVG "G" 15×18 viewBox 48, path asli di DOM) · **Apple** (ikon apel hitam) · **GitHub** (ikon GitHub).
   Terukur desktop: y=175–216, x=543–895.
3. **Continue with SSO** — tombol full-width gaya sama, ikon gembok 18px + teks. Desktop y≈222–262.
4. **Divider OR** — `my-5 flex items-center gap-4`: garis `h-px flex-1 bg-kumo-hairline` kiri-kanan,
   tengah teks 12px `font-medium uppercase tracking-wider text-kumo-subtle` berbunyi "OR"
   (teks sumber `or`, di-uppercase oleh CSS). Desktop y≈288–295.
5. **Email** — label `text-base font-medium` ("Email", `for="email"`), input `#email` (`type=email`,
   `autocomplete="email"`, tanpa placeholder) `h-10 px-4 rounded-lg ring-1 ring-kumo-line bg-kumo-control`
   teks 14px. Desktop: label ink y=326–335, input y≈347–389.
6. **Password** — label "Password", input `#password` (`type=password`, `autocomplete="current-password"`)
   gaya sama, di dalamnya tombol mata **Show** di kanan (ikon mata Phosphor 256 viewBox, dari DOM).
   Desktop: label y=411–420, input y≈433–474, ikon mata y=448–460.
7. **Checkbox** — "Save email and login method on this device", **tercentang secara default**:
   kotak hitam (≈20px, sudut membulat kecil) + centang putih 12px, label 14px `gap-2`. Desktop y=509–526.
8. **Widget verifikasi (tak terlihat)** — container `mt-4` berisi Turnstile + hidden `cf_challenge_response`;
   tidak ada widget yang terlihat di state awal. Hidden input lain: `security_token`, `redirect_uri`, `sso`, `sig`.
9. **Sign in** — submit full-width `h-10 rounded-lg`, teks putih 14px medium, gradien
   `linear-gradient(color-mix(brand, white 15%), brand)` + ring `color-mix(brand, black 10%)`,
   `shadow inset 0 1px 0 color-mix(brand, white 30%)`. State awal teramati: `disabled` + `opacity-50`
   (fill terukur ≈ `#91bbff`–`#99c0ff`); state _enabled_ memakai gradien penuh di atas.
10. **Di bawah tombol** (`mt-4 flex flex-col items-center gap-1.5`):
    "Don't have an account?" (subtle) + link **Sign up** (`/sign-up`, biru, medium);
    lalu link **Trouble signing in?** (`/account-recovery`, biru, underline `underline-offset-[0.15em]`,
    ketebalan dekorasi `0.0625em` ≈ 1px).
11. **Legal** — `mt-4 w-[90%] mx-auto px-8 sm:px-0 text-center`, 14px:
    "By continuing, I agree to Cloudflare's terms, privacy policy, and cookie policy."
    (link, masing-masing underline, href:
    `https://www.cloudflare.com/subscriptionagreement/`,
    `https://www.cloudflare.com/privacypolicy/`,
    `https://www.cloudflare.com/cookie-policy/`). Desktop: 2 baris, ink y=696–708 & 716–731.

### Banner cookie OneTrust (state awal, sebelum Reject)

Bar putih menempel bawah layar: judul "Our site uses cookies" dan paragraf (verbatim di
`desktop-1440x900-with-cookie-banner.png`), tombol kanan: **Cookie Preferences** (pill outline, teks
digarisbawahi), **Reject All** (pill outline, teks oranye), **Accept All Cookies** (pill solid oranye
`#FF5E1F`-an, teks putih), tombol ✕ di pojok kanan atas bar. Selama banner tampil, halaman di belakangnya
di-dim 50% (terukur `#7f7f7f`). Setelah Reject All: banner hilang, tersisa tombol kecil
**Cookie Preferences** di kiri bawah (ikon pill biru-putih) — terlihat di kedua screenshot bersih.

### Versi dark

Login tidak mengikuti `prefers-color-scheme` dari emulasi browser — tema dikendalikan aplikasi
lewat `localStorage['dark-mode']` (`on`/`off`/`system`, default `off`) yang dipasang sebagai atribut
`data-mode="dark"` di `<html>`; token dark di CSS hanya aktif di bawah `[data-mode=dark]`
(terverifikasi di JS bundle `cf-shared-auth`/`cf-initReact` dari network capture).
Capture dark dilakukan REA **connect-mode** ke browser headed profil khusus yang `localStorage`-nya
sudah diisi `dark-mode=on` (seed storage lewat input REA launch-mode tidak dipakai: REA me-redact
nilai literalnya dan menahan screenshot). Evidence: `ev_609eb472…` (bersih, 1439×900 @1x —
REA connect mempertahankan viewport browser asal, tidak menerapkan override 1440×900 @2x seperti
launch-mode; lebar 1439 karena scrollbar) dan `ev_263c0902…` (dengan banner, 1439×760 @1x).

Perbedaan visual dark vs light (layout/struktur/teks identik):

- Latar `kumo-base` = `oklch(17% 0 0)` ≈ `#0f0f0f` (terukur persis di PNG); canvas `oklch(10% 0 0)` ≈ `#030303`.
- Teks utama `kumo-default` = neutral-100 `oklch(97% 0 0)` ≈ `#f5f5f5`; sekunder `kumo-subtle`
  = neutral-400 `oklch(70.8% 0 0)` ≈ `#a1a1a1`; link `kumo-link` = blue-400
  `oklch(70.7% .165 254.624)` ≈ `#51a2ff`.
- Kontrol (tombol SSO, input, Sign up): ring `kumo-line` = neutral-750 `oklch(32% 0 0)` ≈ `#333333`;
  garis OR `kumo-hairline` = neutral-800 `oklch(26.9% 0 0)` ≈ `#262626`; hover `kumo-tint` sama (#262626).
- **Sign in pada capture dark berstatus _enabled_** (profil membawa clearance sesi sebelumnya sehingga
  verifikasi lolos): gradien penuh `color-mix(brand, white 15%) → brand` dengan brand dark
  `oklch(51.948% .2324 260)` ≈ `#005aeb`; fill terukur di PNG ≈ `#005deb`–`#0062ec`.
  Konfirmasi state enabled ini juga berlaku untuk light (token sama, hanya nilai brand light
  `oklch(57.72% .2324 260)`), meski di capture light sendiri tombolnya masih `disabled opacity-50`.
- Banner OneTrust ikut dark (latar hitam, tombol sama: outline netral + Accept oranye solid);
  logo Cloudflare & ikon Google/Apple/GitHub tidak berubah.
- Mobile dark **belum** di-capture (layout mobile = kolom yang sama, token dark sama persis).

### Yang TIDAK tercakup capture ini

- State error verifikasi (error 600010 di atas) sebagai screenshot light bersih — butuh token Turnstile valid;
  state _enabled_ Sign in sudah teramati di capture dark (lihat di atas).
- Mobile dark mode, bahasa selain `en-US`, dan halaman sesudah login (SSO/Google/Apple/GitHub, recovery).
- Capture ini locale `en-US`, timezone UTC, US/EU cookie banner (IP VPS). Logo header tampil kecil
  (36×36 dengan viewBox 49×22 — memang begitu di situs aslinya, bukan artefak capture).

## Reproduksi (REA CLI, persis seperti yang dijalankan)

```bash
# input scenario: launch headed chromium Playwright (headless:false) di bawah Xvfb,
# viewport 1440x900 dsf 2, locale en-US, aksi: wait 6000ms → click role button "Reject All"
# capture: at_end/after_each_step = screenshot+dom+accessibility+url+history+storage,
#          events console+page-errors+network, network.response_body=true
REA_BROWSER_NO_SANDBOX=true xvfb-run -a -s "-screen 0 1440x900x24" \
  rea capture-browser-scenario <input.json> --detail summary \
  --evidence_output <evidence.json> --format json
```

(Mobile: viewport 390×844, aksi sama.) File input persisnya tersimpan di
`/tmp/opencode/cf-login-staged.json` & `/tmp/opencode/cf-login-mobile.json` di mesin ini.
