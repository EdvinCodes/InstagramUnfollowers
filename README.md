# 👁️ Instagram Unfollowers PRO 2026 - Safe & Modern Tool

[![Maintenance](https://img.shields.io/badge/Maintained%3F-yes-green.svg)](https://github.com/edvincodes/InstagramUnfollowers)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Built with](https://img.shields.io/badge/Built%20with-Preact%20%26%20TypeScript-blueviolet)](https://preactjs.com/)
[![Works with](https://img.shields.io/badge/Instagram-Compatible-E1306C.svg)](https://www.instagram.com/)
[![Version](https://img.shields.io/badge/version-9.1.1-brightgreen.svg)](https://github.com/edvincodes/InstagramUnfollowers/releases)

[🇺🇸 English](#-english-version) | [🇪🇸 Español](#-versión-en-español) | [🇹🇷 Türkçe](#-türkçe-sürüm)

---

<div id="english"></div>

## 🇺🇸 English Version

**The safest, most advanced Instagram Unfollowers tracker.** See who doesn't follow you back, detect ghost accounts with a 0-100 Ghost Score, export PDF health reports, and grow your audience — **100% locally in your browser**, no password required.

> **🚀 v9.1.1:** A pending cancel counts only when Instagram confirms the request is gone. Profile ids are used only when they belong to that username.

> **🚀 v9.1.0:** Instagram's Oct/Nov 2026 client headers are wired end-to-end. Soft-blocks retry, long follower lists can resume, and unfollow uses destroy with GraphQL fallback — without publishing incomplete scans.

> **🚀 v9.0.3:** Unfollow and cancelling a pending request use Instagram's own Unfollow button mutation, then check that the relationship is gone.

> **🚀 v9.0.2:** Unfollow uses Instagram's current friendship API. A 200 response is not treated as success unless the account is actually unfollowed.

> **🚀 v9.0.1:** Cancelling pending requests no longer stops on one missing account. That user is skipped and the queue continues.

> **🚀 v9.0.0:** An interrupted scan no longer lists everyone as a non-follower. The silent monitor only alerts when both lists actually finish, and protecting an account removes it from the unfollow selection.

> **🚀 v8.8.10:** The silent monitor follows your page size. PRO stays open while payments are migrating, and a blocked scan no longer paints everyone as a non-follower.

> **🚀 v8.8.9:** Live results show up once both lists are cross-referenced. Smart Select, a sticky unfollow bar, and a summary that matches the tabs.

> **🚀 v8.8.1:** Time Machine that survives a mass cleanup, plus Ghost/CSV/scan bugfixes. The landing now lists the full suite.

> ⚠️ **Note on live scans:** accounts won't appear right away. The tool downloads your whole following list, then your whole followers list, and only cross-references them once both are fully in — that's what makes "follows you back" accurate instead of a guess. Watch the on-screen progress bar; on large accounts this can take a few minutes. Want an instant read instead? Use the offline **Meta scan** (Analyze → Meta import) with your `following.html` + `followers_1.html` export.

### ✨ What's New in v8.8.1

- **⏳ Time Machine:** Letter avatars when Meta has no photo. Cancelled requests collapse into a daily summary so they never wipe unfollowers or detections. Filters: all / detected / unfollowed / cancelled.
- **🐛 Scan & Ghost fixes:** Live NEW badge now means “they stopped following you”. Incomplete scans no longer overwrite the snapshot. Ghost Score, CSV and PDF show real labels again.

### ✨ What's New in v8.8.0

- **🏠 Home hub:** Four modules instead of a stack of buttons: live/Meta scan, pending + other lists, Growth, and History.
- **🧹 Clean lists:** Import recently unfollowed, blocked, and recent follow requests from a Meta export (read-only).
- **↔️ Community diff:** A second following/followers export shows who left, who you followed, and new mutuals.

### ✨ What's New in v8.7.0

- **📂 Offline Meta scan:** Upload `following.html` + `followers_1.html` (and more follower files if you have them). See non-followers and mutuals instantly. Nothing is sent to Instagram. Unfollow still needs a live scan (the export has no user IDs).

### ✨ What's New in v8.6.0

- **🧹 Pending requests cleanup:** Import `pending_follow_requests.html` (or JSON/usernames), select accounts, and cancel requests you sent that were never accepted. Progress is saved locally so you can continue another day.

### ✨ What's New in v8.5.0

- **📎 Lightweight bookmarklet:** Copy a ~300-byte loader (not 1MB of JS). Fits mobile bookmarks; loads the full app on demand.
- **🧭 Landing UX:** “3 Ways to Run”, drag-to-bookmarks, comparison table, install anchors, Guides section.
- **📰 SEO guides:** [Ghost Score explained](https://edvincodes.github.io/InstagramUnfollowers/ghost-score.html) · [Detect Instagram bots 2026](https://edvincodes.github.io/InstagramUnfollowers/detect-instagram-bots.html).
- **🚀 Growth Engine (Beta):** Still included from v8.4 — niche commenter follows with anti-ban delays (manual QA pending).
- **🎁 PRO Unlocked:** All premium features free while we migrate away from Lemon Squeezy.

### ✨ Core Features (v8.x)

- **🏠 Suite home:** Analyze, Clean, Grow, History.
- **📂 Meta export tools:** Offline scan, pending cancel, clean lists, community diff.
- **⏳ Time Machine:** Local history that stays readable after a big cleanup.
- **🔔 Real-Time Unfollower Alerts:** Background engine detects unfollowers while you browse Instagram.
- **🧠 Ghost Score (0-100):** Deep bot/inactive account analysis with localized explanations.
- **📊 PDF & CSV Exports:** Professional health reports with advanced error handling.
- **👥 Multi-Account Support:** Data isolated per Instagram account.
- **🛡️ Soft Block:** Remove followers without fully blocking them.
- **☁️ Cloud Sync Infrastructure:** Ready for PRO cloud backup.

### ⚖️ Free vs. PRO Tier (v8.5 — PRO temporarily FREE)

| Feature                       |  Free Tier   | **PRO (FREE during beta)** 👑 |
| :---------------------------- | :----------: | :---------------------------: |
| **Unlimited Scans**           |      ✅      |              ✅               |
| **Bookmarklet & Extension**   |      ✅      |              ✅               |
| **Whitelist & Backup**        |      ✅      |              ✅               |
| **16-Language UI**            |      ✅      |              ✅               |
| **Real-Time Monitoring**      |      🔒      |          **✅ ACTIVE**          |
| **Ghost Score & Filters**     |      🔒      |          **✅ ACTIVE**          |
| **PDF Health Reports**        |      🔒      |          **✅ ACTIVE**          |
| **Mass Auto-Unfollow**        |      🔒      |          **✅ ACTIVE**          |
| **Growth Engine (Beta)**      |      🔒      |          **✅ ACTIVE**          |
| **History Time Machine**      | Last 30 Days |         **Unlimited**         |

> **🎁 Beta promo:** Lemon Squeezy declined this product category. All PRO features remain **unlocked for free** until a new payment provider is integrated.

### 🚀 How to Use (Desktop)

**Option A: Chrome / Edge / Brave Extension (Recommended)**

1.  Download the latest `dist.zip` from the [Releases tab](https://github.com/edvincodes/InstagramUnfollowers/releases).
2.  Unzip the folder.
3.  Open your browser and go to `chrome://extensions/`.
4.  Enable **Developer Mode** (top right corner).
5.  Click **Load unpacked** and select the unzipped `dist` folder.
6.  Go to [instagram.com](https://www.instagram.com) and click the new floating blue logo\!

**Option B: Mozilla Firefox Extension**

1.  Download and unzip the latest `dist.zip`.
2.  Open Firefox and type `about:debugging#/runtime/this-firefox` in the address bar.
3.  Click **Load Temporary Add-on** and select the `manifest.json` file inside the folder.

**Option C: Console Script (No Installation — ~300 byte loader)**

1.  Go to the [Official Tool Page](https://edvincodes.github.io/InstagramUnfollowers/).
2.  Click **Copy Script** (copies a tiny loader, not the full 1 MB bundle).
3.  Open [Instagram](https://www.instagram.com) and press `F12` → Console.
4.  Paste and hit Enter — the app loads automatically from GitHub Pages.

### 📱 How to Use (Mobile - iOS/Android)

**Option A: Bookmarklet (easiest on phone)**

1.  On the [Tool Page](https://edvincodes.github.io/InstagramUnfollowers/), tap **Copy Script**.
2.  Create a browser bookmark named "IG Unfollowers PRO".
3.  Edit the bookmark and paste the copied code as the **URL**.
4.  Open instagram.com, then tap the bookmark.

**Option B: Drag bookmarklet (desktop → sync bookmarks)**

1.  Drag the **Mobile Bookmarklet** button to your bookmarks bar.
2.  Sync bookmarks to your phone (Chrome/Firefox/Safari).
3.  Open instagram.com and tap the bookmark.

---

<div id="spanish"></div>

## 🇪🇸 Versión en Español

**El rastreador de Instagram Unfollowers más seguro y avanzado.** Descubre quién no te sigue de vuelta, detecta cuentas fantasma con una Ghost Score de 0-100, exporta reportes PDF y haz crecer tu audiencia — **100% en local en tu navegador**, sin contraseña.

> **🚀 v9.1.1:** Una cancelación pendiente solo cuenta cuando Instagram confirma que la solicitud ya no existe. Los ids del perfil se usan solo si pertenecen a ese usuario.

> **🚀 v9.1.0:** Cabeceras del cliente Oct/Nov 2026 de punta a punta. Soft-blocks con reintento, listas largas reanudables, y unfollow con destroy + GraphQL de respaldo — sin publicar escaneos incompletos.

> **🚀 v9.0.3:** Dejar de seguir y cancelar una solicitud usan la misma mutación que el botón de Instagram, y solo cuentan si la relación desaparece.

> **🚀 v9.0.2:** Dejar de seguir usa la API actual de Instagram. Un 200 ya no cuenta como éxito si la cuenta sigue en seguidos.

> **🚀 v9.0.1:** Cancelar solicitudes pendientes ya no se para por una cuenta que no existe. Ese usuario se omite y la cola sigue.

> **🚀 v9.0.0:** Un scan interrumpido ya no lista a todo el mundo como no seguidor. El monitor silencioso solo avisa cuando las dos listas terminan de verdad, y proteger una cuenta la saca de la selección de unfollow.

> **🚀 v8.8.10:** El monitor silencioso usa el mismo tamaño de página. PRO sigue abierto mientras migramos el pago, y un scan bloqueado ya no marca a todo el mundo como no seguidor.

> **🚀 v8.8.9:** Los resultados del scan en vivo aparecen cuando las dos listas ya están cruzadas. Selección inteligente, barra de unfollow fija y un resumen que coincide con las pestañas.

> **🚀 v8.8.1:** Time Machine que aguanta una limpieza masiva, más arreglos de Ghost/CSV/scan. La landing ya lista la suite completa.

> ⚠️ **Nota sobre el escaneo en vivo:** las cuentas no aparecen al instante. La herramienta descarga toda tu lista de seguidos y luego toda la de seguidores, y solo las cruza cuando ambas están completas — así es como "te sigue de vuelta" sale exacto y no a medias. Sigue la barra de progreso; en cuentas grandes puede tardar varios minutos. ¿Prefieres algo instantáneo? Usa el **scan offline de Meta** (Analizar → Importar Meta) con tu export `following.html` + `followers_1.html`.

### ✨ Novedades de la v8.8.1

- **⏳ Time Machine:** Letra si Meta no trae foto. Las canceladas se resumen por día para no borrar unfollowers ni detecciones. Filtros: todo / detectados / unfollows / canceladas.
- **🐛 Scan y Ghost:** El badge NEW del scan en vivo es “dejó de seguirte”. Un scan a medias ya no pisa el snapshot. Ghost Score, CSV y PDF vuelven a mostrar textos reales.

### ✨ Novedades de la v8.8.0

- **🏠 Hub de home:** Cuatro módulos en vez de una pila de botones: scan en vivo/Meta, pendientes + otras listas, Growth e Historial.
- **🧹 Listas de limpieza:** Importa recently unfollowed, bloqueados y recent follow requests del export (solo lectura).
- **↔️ Diff de comunidad:** Un segundo export de following/followers muestra quién se fue, a quién seguiste y nuevos mutuals.

### ✨ Novedades de la v8.7.0

- **📂 Scan offline de Meta:** Sube `following.html` + `followers_1.html` (y más archivos de followers si los hay). Ves no-followers y mutuals al instante. No se envía nada a Instagram. Para dejar de seguir hace falta el escaneo en vivo (el export no trae IDs).

### ✨ Novedades de la v8.6.0

- **🧹 Limpieza de solicitudes pendientes:** Importa `pending_follow_requests.html` (o JSON/usuarios), selecciona cuentas y cancela las solicitudes que enviaste y nadie aceptó. El progreso se guarda en local para continuar otro día.

### ✨ Novedades de la v8.5.0

- **📎 Bookmarklet ligero:** Copia un loader de ~300 bytes (no 1MB de JS). Cabe en marcadores móviles; carga la app bajo demanda.
- **🧭 Landing UX:** “3 Ways to Run”, arrastrar a marcadores, tabla comparativa, anclas de instalación, sección Guides.
- **📰 Guías SEO:** [Ghost Score explicado](https://edvincodes.github.io/InstagramUnfollowers/ghost-score.html) · [Detectar bots 2026](https://edvincodes.github.io/InstagramUnfollowers/detect-instagram-bots.html).
- **🚀 Growth Engine (Beta):** Incluido desde v8.4 — follows a comentaristas del nicho con anti-baneo (QA manual pendiente).
- **🎁 PRO Desbloqueado:** Todas las funciones premium gratis mientras migramos de Lemon Squeezy.

### ✨ Funciones principales (v8.x)

- **🏠 Hub de suite:** Analizar, Limpiar, Crecer, Historial.
- **📂 Herramientas Meta:** Scan offline, cancelar pendientes, listas de limpieza, diff de comunidad.
- **⏳ Time Machine:** Historial local que se entiende después de una limpieza grande.
- **🔔 Alertas de Unfollow en Tiempo Real:** El motor en segundo plano detecta traidores mientras navegas por Instagram.
- **🧠 Ghost Score (0-100):** Análisis profundo de bots/cuentas inactivas con explicaciones localizadas.
- **📊 Exportaciones PDF y CSV:** Reportes de salud profesionales con manejo de errores avanzado.
- **👥 Soporte Multi-Cuenta:** Datos aislados por cuenta de Instagram.
- **🛡️ Soft Block:** Elimina seguidores sin bloquearlos por completo.
- **☁️ Infraestructura CloudSync:** Lista para respaldo en la nube PRO.

### ⚖️ Gratis vs. PRO (v8.5 — PRO temporalmente GRATIS)

| Función                       |  Versión Gratis  | **PRO (GRATIS en beta)** 👑 |
| :----------------------------- | :---------------: | :---------------------------: |
| **Escaneos Ilimitados**        |         ✅         |               ✅               |
| **Bookmarklet y Extensión**    |         ✅         |               ✅               |
| **Lista Blanca y Backup**      |         ✅         |               ✅               |
| **Interfaz en 16 Idiomas**     |         ✅         |               ✅               |
| **Monitoreo en Tiempo Real**   |         🔒         |          **✅ ACTIVO**          |
| **Ghost Score y Filtros**      |         🔒         |          **✅ ACTIVO**          |
| **Reportes PDF de Salud**      |         🔒         |          **✅ ACTIVO**          |
| **Auto-Unfollow Masivo**       |         🔒         |          **✅ ACTIVO**          |
| **Growth Engine (Beta)**       |         🔒         |          **✅ ACTIVO**          |
| **Historial (Time Machine)**   |  Últimos 30 Días  |          **Ilimitado**         |

> **🎁 Oferta beta:** Lemon Squeezy rechazó esta categoría de producto. Todas las funciones PRO permanecen **desbloqueadas gratis** hasta integrar una nueva pasarela de pago.

### 🚀 Cómo Instalar (PC)

**Opción A: Extensión de Chrome / Edge / Brave (Recomendado)**

1.  Descarga el `dist.zip` desde [Releases](https://github.com/edvincodes/InstagramUnfollowers/releases).
2.  Descomprime la carpeta en tu ordenador.
3.  Ve a `chrome://extensions/` y activa el **Modo de desarrollador**.
4.  Haz clic en **Cargar descomprimida** y selecciona la carpeta `dist`.
5.  Abre [Instagram](https://www.instagram.com) y haz clic en el botón flotante azul.

**Opción B: Extensión de Mozilla Firefox**

1.  Descarga y descomprime el `dist.zip`.
2.  Ve a `about:debugging#/runtime/this-firefox` en Firefox.
3.  Haz clic en **Cargar complemento temporal** y selecciona el `manifest.json`.

**Opción C: Script por Consola (Sin Instalación — loader de ~300 bytes)**

1.  Ve a la [Página Oficial](https://edvincodes.github.io/InstagramUnfollowers/).
2.  Haz clic en **Copy Script** (copia un loader pequeño, no los ~1MB completos).
3.  Abre [Instagram](https://www.instagram.com), pulsa `F12` → Consola.
4.  Pega y pulsa Enter — la app se carga sola desde GitHub Pages.

### 📱 Cómo usar (Móvil - iOS/Android)

**Opción A: Bookmarklet (lo más fácil en el móvil)**

1.  En la [Página Oficial](https://edvincodes.github.io/InstagramUnfollowers/), toca **Copy Script**.
2.  Crea un marcador llamado "IG Unfollowers PRO".
3.  Edita el marcador y pega el código copiado como **URL**.
4.  Abre instagram.com y toca el marcador.

**Opción B: Arrastrar el bookmarklet (PC → sincronizar marcadores)**

1.  Arrastra el botón **Mobile Bookmarklet** a tu barra de marcadores.
2.  Sincroniza marcadores con tu móvil (Chrome/Firefox/Safari).
3.  Abre instagram.com y toca el marcador.

---
<div id="turkish"></div>

## 🇹🇷 Türkçe Sürüm

Turkish Translation/Türkçe Çeviri: mmd2626

_Note: this community translation covers v8.0.0. Some v8.5 features (Growth Engine, 16-language UI, bookmarklet loader, SEO guides) are documented in the English section above. PRs updating this section are welcome!_

**Instagram topluluğunu yönetmek için en güvenli ve gelişmiş araç.**
Şifreni çalan veya bulut sunucuları kullanan diğer araçların aksine, bu araç maksimum güvenlik ve gizlilik için **Shadow DOM** kullanarak **%100 tarayıcında yerel olarak** çalışır.

> **🚀 v8.0.0 "Stratejik Yol Haritasının Tamamlanması":** Bu sürüm, tam "TOP Ürün" vizyonunun teslimini işaret eder. **Gerçek Zamanlı İzleme**, **7 Dil Desteği** ve **Güçlendirilmiş Profesyonel Dışa Aktarımlar** içerir.

### ✨ v8.0.0'daki Yenilikler

- **🔔 Gerçek Zamanlı Takipten Çıkma Uyarıları:** Arka plan motoru, Instagram'ı gezerken takipten çıkanları anında tespit eder ve yerel Push bildirimleriyle seni uyarır.
- **🌐 Yerel Çok Dilli Motor:** Tüm uygulama genelinde **İngilizce, İspanyolca, Portekizce, Fransızca, İtalyanca, Almanca ve Türkçe** için profesyonel çeviriler.
- **🧠 Gelişmiş Hayalet Skoru (0-100):** Profil kalitesinin derinlemesine analizi (Fotoğrafsız, klavye ezme, bot kalıpları) yerelleştirilmiş açıklamalarla.
- **📊 Güvenli Profesyonel Dışa Aktarımlar:** Eksik kullanıcı meta verilerindeki çökmeleri önlemek için yeniden tasarlanmış CSV ve PDF motorları.
- **👥 Çoklu Hesap Desteği:** Birden fazla profili güvenle yönet. Veritabanı, geçmiş karışıklığını önlemek için Kullanıcı ID'sine göre ayrılır.
- **🛡️ "Yumuşak Engel" (Takipçiyi Kaldır):** Yeni özel eylem ile takipçilerini tamamen engellemeden listenden temizle.
- **🎨 Temalar & Arayüz:** Profesyonel bir görünümle tamamen özelleştirilebilir Karanlık/Aydınlık modlar.
- **☁️ CloudSync Altyapısı:** Geçmiş ve beyaz listelerin bulut senkronizasyonu için hazırlanmış dahili mimari.

### ⚖️ Ücretsiz vs. PRO (v8.0.0 Özel Durumu)

| Özellik                        | Ücretsiz Sürüm | **PRO Sürüm (Şu an ÜCRETSİZ\!)** 👑 |
| :----------------------------- | :------------: | :-----------------------------------: |
| **Sınırsız Tarama**            |       ✅       |                  ✅                   |
| **Gerçek Zamanlı İzleme**      |       🔒       |            **✅ AKTİF**               |
| **Hayalet Kalite Filtreleri**  |       🔒       |            **✅ AKTİF**               |
| **PDF Sağlık Raporları**       |       🔒       |            **✅ AKTİF**               |
| **Kesin Hayalet Skoru (0-100)**|       🔒       |            **✅ AKTİF**               |
| **Toplu Otomatik Takip Bırak** |       🔒       |            **✅ AKTİF**               |
| **Geçmiş Zaman Makinesi**      |  Son 30 Gün   |            **Sınırsız**               |

> **🎁 KAMPANYA:** Mevcut ödeme altyapısı güncellemeleri nedeniyle bu sürümde **tüm PRO özellikler ÜCRETSİZ\!**

### 🚀 Nasıl Kullanılır (Masaüstü)

**Seçenek A: Chrome / Edge / Brave Uzantısı (Önerilen & En Güvenli)**

1. [Releases sekmesinden](https://github.com/edvincodes/InstagramUnfollowers/releases) en son `dist.zip`'i indir.
2. Klasörü çıkart.
3. Tarayıcında `chrome://extensions/` adresine git.
4. **Geliştirici Modu**'nu etkinleştir (sağ üst köşe).
5. **Paketlenmemiş öğe yükle**'ye tıkla ve çıkarttığın `dist` klasörünü seç.
6. [instagram.com](https://www.instagram.com)'a git ve yeni mavi yüzen logoya tıkla!

**Seçenek B: Mozilla Firefox Uzantısı**

1. En son `dist.zip`'i indirip çıkart.
2. Firefox'u aç ve adres çubuğuna `about:debugging#/runtime/this-firefox` yaz.
3. **Geçici Eklenti Yükle**'ye tıkla ve klasördeki `manifest.json` dosyasını seç.

**Seçenek C: Konsol Scripti (Kurulum Gerektirmez)**

1. [Resmi Araç Sayfası](https://edvincodes.github.io/InstagramUnfollowers/)'na git.
2. "Scripti Kopyala"ya tıkla.
3. [Instagram](https://www.instagram.com)'ı aç ve `F12`'ye bas.
4. Kodu Konsola yapıştır ve Enter'a bas.

### 📱 Nasıl Kullanılır (Mobil - iOS/Android)

1. [Araç Sayfası](https://edvincodes.github.io/InstagramUnfollowers/)'ndan kodu kopyala.
2. "IG Scan" adında yeni bir Tarayıcı Yer İmi oluştur.
3. Yer imini düzenle ve kodu URL alanına yapıştır.
4. Instagram'ı aç, adres çubuğuna "IG Scan" yaz ve yer imine dokun.

---

## 📸 Screenshots / Capturas

<p align="center">
  <img src="assets/desktop/03-results-list.png" width="100%" alt="Instagram Unfollowers Results List" style="border-radius: 10px; box-shadow: 0 4px 8px 0 rgba(0,0,0,0.2);">
</p>

<details>
  <summary><b>👀 Click to see Features / Haz clic para ver funciones</b></summary>
  
  <br>

### 🕰️ History & Stats / Historial y Estadísticas

_See exactly when users unfollowed you._

  <p align="center">
    <img src="assets/desktop/history-view.png" width="80%" alt="History Dashboard">
  </p>

### 📱 Mobile Experience / Experiencia Móvil

_Fully responsive interface with drawer menu._

  <p align="center">
    <img src="assets/mobile/03-results-mobile.png" width="45%" alt="Mobile Results">
    <img src="assets/mobile/04-filters-actions-mobile.png" width="45%" alt="Mobile Actions Menu">
  </p>
</details>

---

## ⚙️ Configuration & Safety / Seguridad

To prevent Instagram from flagging your account ("Action Blocked"), v8.0.0 includes:

- **Scan/Unfollow Intervals:** Configurable delays to mimic human behavior.
- **Emergency Stop:** Automatically pauses if Instagram returns an Error 429 (Rate Limit).
- **Shadow DOM:** Your password and data never leave your browser.

> **⚠️ WARNING:** Use the default "Safe Mode" timings to protect your account.

## ⚖️ Disclaimer & Legal

**English:**
This tool is an independent project and is not affiliated, associated, authorized, endorsed by, or officially connected with Instagram or Meta Platforms, Inc.

- **Use at your own risk.** The author is not responsible for any account restrictions resulting from the misuse of this tool.
- This tool does not collect any personal data. Everything runs locally on your machine.

**Español:**
Esta herramienta es un proyecto independiente y no está afiliada, asociada, autorizada ni conectada oficialmente con Instagram o Meta Platforms, Inc.

- **Úsala bajo tu propia responsabilidad.** El autor no se hace responsable de restricciones en la cuenta derivadas del mal uso de esta herramienta.
- Esta herramienta no recolecta datos personales. Todo se ejecuta localmente en tu equipo.

---

## ❤️ Credits

Developed with ❤️ by **Edvin**. **v9.1.1 — A pending cancel counts only when Instagram confirms it.**

Licensed under the [MIT License](https://www.google.com/search?q=LICENSE).
