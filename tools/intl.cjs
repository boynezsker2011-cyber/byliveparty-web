'use strict';
// Extra languages for two page families only: /gifts/ and /guide/tiktok-gift-price/.
// Used by build-gifts.cjs and build-guides.cjs. Gift names stay in English (gifts.json has Thai and English only).
// Everything else on the site is Thai/English, so these pages link to the English versions.
const SITE = 'https://byliveparty.com';

// code is also the folder name; the order is the order of the language list.
const LANGS = [
  { code: 'th', tag: 'th', pre: '', name: 'ไทย' },
  { code: 'en', tag: 'en', pre: '/en', name: 'English' },
  { code: 'de', tag: 'de', pre: '/de', name: 'Deutsch' },
  { code: 'es', tag: 'es', pre: '/es', name: 'Español' },
  { code: 'id', tag: 'id', pre: '/id', name: 'Bahasa Indonesia' },
  { code: 'zh', tag: 'zh-Hant', pre: '/zh', name: '繁體中文' }
];
const alternates = pth => LANGS.map(l => `<link rel="alternate" hreflang="${l.tag}" href="${SITE}${l.pre}${pth}">`).join('\n') +
  `\n<link rel="alternate" hreflang="x-default" href="${SITE}/en${pth}">`;
const langList = (pth, code) => `<nav class="shell" aria-label="Languages" style="padding-block:.5rem">${LANGS.map(l => l.code === code
  ? `<span aria-current="page">${l.name}</span>`
  : `<a style="color:inherit;text-decoration:underline" href="${l.pre}${pth}" lang="${l.tag}" hreflang="${l.tag}">${l.name}</a>`).join(' · ')}</nav>`;
// The header keeps TH / EN and adds only the current language, so that it still fits a phone.
const switcher = (pth, code, label) => {
  const show = LANGS.filter(l => l.code === 'th' || l.code === 'en' || l.code === code);
  return `<div class="language-switch" aria-label="${label}">${show.map(l => `<a href="${l.pre}${pth}" lang="${l.tag}" hreflang="${l.tag}" aria-label="${l.name}"${l.code === code ? ' aria-current="page"' : ''}>${l.code.toUpperCase()}</a>`).join('<span aria-hidden="true">/</span>')}</div>`;
};
// Kanit has no Chinese characters.
const fontFix = code => code === 'zh' ? '\n<style>:root{--font-head:Kanit,"Microsoft JhengHei","PingFang TC","Noto Sans TC",sans-serif;--font-body:Kanit,"Microsoft JhengHei","PingFang TC","Noto Sans TC",sans-serif}</style>' : '';

const gifts = {
  de: {
    locale: 'de_DE', skip: 'Zum Inhalt', navLabel: 'Hauptmenü', games: 'Spiele (EN)', gifts: 'Geschenke', price: 'Preise (EN)', how: 'Anleitung (EN)', download: 'Download', langLabel: 'Sprache', crumbLabel: 'Pfad', homeName: 'Startseite (EN)',
    title: n => `${n} TikTok-LIVE-Geschenke: Bilder und Münzen | BYLiveParty`,
    desc: n => `Alle ${n} TikTok-LIVE-Geschenke mit Bild, Name und Anzahl der Münzen. Suchen, sortieren und als PNG herunterladen.`,
    h1: 'TikTok-LIVE-Geschenke: Bilder und Münzwerte', lead: n => `${n} Geschenke mit Bild und Münzwert. Die Namen sind auf Englisch.`,
    search: 'Geschenk suchen', ph: 'Zum Beispiel: Rose', range: 'Münzen', size: 'Bildgröße', sizes: ['Groß', 'Mittel', 'Klein'], all: 'Alle', sort: 'Sortieren', low: 'Münzen aufsteigend', high: 'Münzen absteigend', name: 'Name',
    coins: 'Münzen', coin: 'Münze', found: '{n} Geschenke gefunden', none: 'Kein Geschenk gefunden. Kürzeren Namen eingeben oder alle Münzwerte wählen.', more: 'Mehr anzeigen', hint: 'Rechtsklick auf ein Bild (am Handy lange drücken) oder die Kopiertaste, um es einzufügen. Der Pfeil lädt es herunter. Mehrere antippen, um sie zusammen zu laden.', one: 'Bild herunterladen:', copy: 'Bild kopieren:', copied: '{n} kopiert. Mit Strg+V einfügen.', nocopy: 'Kopieren hat nicht geklappt. Bitte Rechtsklick auf das Bild.', pick: 'Auswählen', picked: '{n} ausgewählt', get: 'Auswahl herunterladen', clear: 'Leeren', busy: 'Lade {a}/{n}', fail: '{n} konnten nicht geladen werden. Noch einmal versuchen.',
    use: 'Geschenke können auch dein Spiel steuern', useText: 'Mit BYLiveParty legst du fest, was jedes Geschenk im Spiel auslöst. Das Programm läuft unter Windows.', useLink: 'So richtest du Geschenk-Auslöser ein (Englisch)', priceLink: 'Was sind TikTok-Münzen wert?', dlApp: 'BYLiveParty herunterladen',
    note: d => `Bilder und Namen der Geschenke gehören TikTok. BYLiveParty ist nicht mit TikTok verbunden. Geschenke und Münzwerte unterscheiden sich je nach Land und können sich ändern. Stand der Liste: ${d}.`,
    terms: 'Nutzungsbedingungen (EN)', privacy: 'Datenschutz (EN)', footer: 'BYLiveParty ist nicht mit TikTok oder den Spieleentwicklern verbunden.'
  },
  es: {
    locale: 'es_ES', skip: 'Saltar al contenido', navLabel: 'Menú principal', games: 'Juegos (EN)', gifts: 'Regalos', price: 'Precios (EN)', how: 'Guía (EN)', download: 'Descargar', langLabel: 'Idioma', crumbLabel: 'Ruta', homeName: 'Inicio (EN)',
    title: n => `${n} regalos de TikTok LIVE: imágenes y monedas | BYLiveParty`,
    desc: n => `Busca ${n} regalos de TikTok LIVE, mira cuántas monedas cuesta cada uno y descarga sus imágenes PNG, una o varias a la vez.`,
    h1: 'Regalos de TikTok LIVE: imágenes y monedas', lead: n => `${n} regalos con imagen y precio en monedas. Los nombres están en inglés.`,
    search: 'Buscar regalos', ph: 'Por ejemplo: Rose', range: 'Monedas', size: 'Tamaño', sizes: ['Grande', 'Mediano', 'Pequeño'], all: 'Todos', sort: 'Ordenar', low: 'Monedas: de menos a más', high: 'Monedas: de más a menos', name: 'Nombre',
    coins: 'monedas', coin: 'moneda', found: '{n} regalos', none: 'No hay regalos con ese nombre. Prueba uno más corto o elige todos los precios.', more: 'Ver más', hint: 'Haz clic derecho en una imagen (mantén pulsado en el móvil) o usa el botón de copiar para pegarla. La flecha la descarga. Toca varias para descargarlas juntas.', one: 'Descargar imagen:', copy: 'Copiar imagen:', copied: '{n} copiado. Pulsa Ctrl+V para pegar.', nocopy: 'No se pudo copiar. Haz clic derecho en la imagen.', pick: 'Seleccionar', picked: '{n} seleccionados', get: 'Descargar selección', clear: 'Borrar', busy: 'Descargando {a}/{n}', fail: 'No se pudieron descargar {n}. Inténtalo otra vez.',
    use: 'Los regalos también pueden controlar tu juego', useText: 'Con BYLiveParty decides qué hace cada regalo dentro del juego. El programa funciona en Windows.', useLink: 'Cómo activar el juego con regalos (en inglés)', priceLink: '¿Cuánto valen las monedas de TikTok?', dlApp: 'Descargar BYLiveParty',
    note: d => `Las imágenes y los nombres de los regalos son de TikTok. BYLiveParty no está afiliado a TikTok. Los regalos y sus precios cambian según el país. Lista del ${d}.`,
    terms: 'Términos (EN)', privacy: 'Privacidad (EN)', footer: 'BYLiveParty no está afiliado a TikTok ni a los desarrolladores de los juegos.'
  },
  id: {
    locale: 'id_ID', skip: 'Lewati ke konten', navLabel: 'Menu utama', games: 'Game (EN)', gifts: 'Gift', price: 'Harga (EN)', how: 'Panduan (EN)', download: 'Unduh', langLabel: 'Bahasa', crumbLabel: 'Jalur halaman', homeName: 'Beranda (EN)',
    title: n => `${n} Gambar Gift TikTok LIVE dan Jumlah Koin | BYLiveParty`,
    desc: n => `Cari ${n} gift TikTok LIVE, lihat berapa koin harga tiap gift, dan unduh gambar PNG-nya satu per satu atau sekaligus.`,
    h1: 'Gambar gift TikTok LIVE dan jumlah koinnya', lead: n => `${n} gift lengkap dengan gambar dan jumlah koin. Nama gift dalam bahasa Inggris.`,
    search: 'Cari gift', ph: 'Contoh: Rose', range: 'Koin', size: 'Ukuran gambar', sizes: ['Besar', 'Sedang', 'Kecil'], all: 'Semua', sort: 'Urutkan', low: 'Koin: kecil ke besar', high: 'Koin: besar ke kecil', name: 'Nama',
    coins: 'koin', coin: 'koin', found: '{n} gift ditemukan', none: 'Gift tidak ditemukan. Coba nama yang lebih pendek atau pilih semua koin.', more: 'Tampilkan lagi', hint: 'Klik kanan gambar (di HP tekan lama) atau pakai tombol salin untuk menempelnya. Tombol panah untuk mengunduh. Ketuk beberapa gift untuk mengunduh sekaligus.', one: 'Unduh gambar:', copy: 'Salin gambar:', copied: '{n} disalin. Tekan Ctrl+V untuk menempel.', nocopy: 'Gagal menyalin. Klik kanan gambarnya saja.', pick: 'Pilih', picked: '{n} dipilih', get: 'Unduh pilihan', clear: 'Hapus', busy: 'Mengunduh {a}/{n}', fail: '{n} gagal diunduh. Coba lagi.',
    use: 'Gift juga bisa mengendalikan game', useText: 'Dengan BYLiveParty, kamu menentukan apa yang dilakukan tiap gift di dalam game. Programnya berjalan di Windows.', useLink: 'Cara memasang pemicu gift (bahasa Inggris)', priceLink: 'Berapa nilai koin TikTok?', dlApp: 'Unduh BYLiveParty',
    note: d => `Gambar dan nama gift milik TikTok. BYLiveParty tidak berafiliasi dengan TikTok. Gift dan jumlah koin bisa berbeda tiap negara dan bisa berubah. Data per ${d}.`,
    terms: 'Ketentuan (EN)', privacy: 'Privasi (EN)', footer: 'BYLiveParty tidak berafiliasi dengan TikTok atau pengembang game.'
  },
  zh: {
    locale: 'zh_TW', skip: '跳到內容', navLabel: '主選單', games: '支援遊戲（英文）', gifts: '禮物', price: '價格（英文）', how: '使用教學（英文）', download: '下載', langLabel: '語言', crumbLabel: '頁面路徑', homeName: '首頁（英文）',
    title: n => `TikTok 直播禮物圖片大全：${n} 款禮物與金幣數 | BYLiveParty`,
    desc: n => `搜尋 ${n} 款 TikTok 直播禮物，查看每款需要多少金幣，可下載單張或多張 PNG 圖片。`,
    h1: 'TikTok 直播禮物圖片與金幣數', lead: n => `共 ${n} 款禮物，附圖片與金幣數。禮物名稱為英文。`,
    search: '搜尋禮物', ph: '例如：Rose', range: '金幣數', size: '圖片大小', sizes: ['大', '中', '小'], all: '全部', sort: '排序', low: '金幣由少到多', high: '金幣由多到少', name: '名稱',
    coins: '金幣', coin: '金幣', found: '找到 {n} 款禮物', none: '找不到禮物。請輸入較短的名稱，或選擇全部金幣數。', more: '顯示更多', hint: '在圖片上按右鍵（手機請長按）或按複製按鈕即可貼上。箭頭按鈕可下載。點選多款禮物可一次下載。', one: '下載圖片：', copy: '複製圖片：', copied: '已複製 {n}，按 Ctrl+V 貼上。', nocopy: '複製失敗，請改用右鍵複製圖片。', pick: '選取', picked: '已選 {n} 款', get: '下載所選', clear: '清除', busy: '下載中 {a}/{n}', fail: '有 {n} 款下載失敗，請再試一次。',
    use: '禮物也能控制你的遊戲', useText: '使用 BYLiveParty，你可以設定每款禮物在遊戲中觸發什麼事件。程式在 Windows 上執行。', useLink: '如何設定禮物觸發（英文）', priceLink: 'TikTok 金幣值多少錢？', dlApp: '下載 BYLiveParty',
    note: d => `禮物圖片與名稱屬於 TikTok。BYLiveParty 與 TikTok 無任何關係。禮物與金幣數因地區而異，且可能變動。資料日期：${d}。`,
    terms: '使用條款（英文）', privacy: '隱私權政策（英文）', footer: 'BYLiveParty 與 TikTok 及遊戲開發商無任何關係。'
  }
};

// In-app coin pack prices listed on each country's Apple App Store page for TikTok, read on STORE_DATE.
// Read them again before changing that date. [65, 130, 139, 330 coins]
const STORE_DATE = '2026-12-31', PACK_COINS = [65, 130, 139, 330];
const STORE = {
  us: { cur: 'USD', prices: [0.99, 1.99, 1.99, 4.99] },
  gb: { cur: 'GBP', prices: [0.89, 1.69, 1.90, 4.29] },
  my: { cur: 'MYR', prices: [4.50, 8.50, 8.88, 21.50] },
  de: { cur: 'EUR', prices: [0.99, 1.89, 2.19, 4.79] },
  es: { cur: 'EUR', prices: [1.09, 1.95, 2.29, 4.95] },
  id: { cur: 'IDR', prices: [17500, 34500, 40000, 88000] },
  tw: { cur: 'TWD', prices: [33, 65, 69, 155] }
};
const COUNTRY = { de: 'de', es: 'es', id: 'id', zh: 'tw' };

// Coin price guide. {baht} = one coin in baht from the Thai web packs, the only price that was checked.
const price = {
  de: {
    title: 'TikTok-Geschenke: Wert in Münzen und Euro | BYLiveParty', short: 'Wert der TikTok-Geschenke',
    desc: 'Rose, Lion oder TikTok Universe: So viele Münzen kosten TikTok-Geschenke. Mit Rechner für deine Währung und Infos, was Creator bekommen.',
    h1: 'TikTok-Geschenke: Wie viel sind Münzen und Geschenke wert?',
    lead: 'Eine Rose kostet <strong>1 Münze</strong>, eine Galaxy 1.000 und ein Löwe (Lion) 29.999. Was eine Münze kostet, hängt vom Land und vom Paket ab. Unten findest du die Preise aus der App in Deutschland und einen Rechner.',
    calcTitle: 'Münzen in deine Währung umrechnen', calcText: 'Öffne die Münzseite von TikTok, wähle ein Paket und gib Preis und Münzzahl ein.',
    f: ['Preis deines Münzpakets', 'Münzen im Paket', 'Münzen, die du umrechnen willst'], about: ' Münzen = ungefähr ', ask: 'Gib Preis und Münzzahl ein',
    giftTitle: 'Geschenke und ihre Münzwerte', head: ['Geschenk', 'Münzen', 'Etwa (Euro)'], packTitle: 'Was kosten TikTok-Münzen in Euro?', packHead: ['Münzen', 'Preis in der App'], packText: 'Preise der Münzpakete, die auf der Seite von TikTok im deutschen App Store von Apple stehen (31.12.2026). Auf der Website oder unter Android kann der Preis anders sein.',
    amountTitle: '100, 199, 1.000 Münzen in Euro', amountText: 'Schätzung auf Basis des 330-Münzen-Pakets für 4,79 € in der App in Deutschland.', amountHead: ['Münzen', 'Etwa (Euro)'],
    creatorTitle: 'Wie viel bekommt der Creator?', creator: 'Geschenke werden auf dem Konto des Creators zu Diamanten. TikTok legt den Umrechnungskurs selbst fest, kann ihn ändern und nennt keine feste Zahl. Andere Seiten schätzen oft rund die Hälfte, das ist aber keine offizielle Angabe.',
    faqTitle: 'Häufige Fragen', faq: [['Wie viele Münzen kostet eine Rose?', 'Eine Münze. 100 Rosen sind also 100 Münzen.'], ['Wie alt muss man sein, um Geschenke zu senden oder zu erhalten?', 'Mindestens 18, in Südkorea 19.'], ['Kann man ein Geschenk wieder in Münzen umtauschen?', 'Nein. Laut den Regeln von TikTok lassen sich Geschenke nicht in Münzen oder Geld zurücktauschen.']],
    more: 'Weiterlesen', all: 'Alle Geschenkbilder mit Münzwerten', program: 'Hinweis: Die Oberfläche von BYLiveParty ist auf Thai und bezahlt wird mit PromptPay, einem thailändischen Zahlungssystem.'
  },
  es: {
    title: 'Regalos de TikTok: cuántas monedas y cuánto valen | BYLiveParty', short: 'Valor de los regalos de TikTok',
    desc: 'Cuántas monedas cuestan Rose, Lion o TikTok Universe, una calculadora para tu moneda y qué recibe realmente el creador.',
    h1: 'Regalos de TikTok: ¿cuánto valen las monedas y los regalos?',
    lead: 'Una Rose (rosa) cuesta <strong>1 moneda</strong>, una Galaxy 1.000 y un Lion (león) 29.999. El precio de una moneda depende de tu país y del paquete. Abajo tienes los precios de la app en España y una calculadora.',
    calcTitle: 'Convierte monedas a tu moneda local', calcText: 'Abre la página de monedas de TikTok, elige un paquete y escribe su precio y su número de monedas.',
    f: ['Precio de tu paquete', 'Monedas del paquete', 'Monedas que quieres convertir'], about: ' monedas = aprox. ', ask: 'Escribe el precio y el número de monedas',
    giftTitle: 'Regalos y su precio en monedas', head: ['Regalo', 'Monedas', 'Aprox. (euros, España)'], packTitle: '¿Cuánto cuestan las monedas de TikTok en euros?', packHead: ['Monedas', 'Precio en la app'], packText: 'Precios de los paquetes que aparecen en la página de TikTok en la App Store de Apple de España (31/12/2026). En la web, en Android o en otros países el precio puede ser distinto.',
    amountTitle: '100, 199, 1.000 monedas en euros', amountText: 'Estimación a partir del paquete de 330 monedas por 4,95 € en la app en España.', amountHead: ['Monedas', 'Aprox. (euros)'],
    creatorTitle: '¿Cuánto recibe el creador?', creator: 'Los regalos se convierten en diamantes en la cuenta del creador. TikTok fija la tasa, puede cambiarla y no publica una cifra fija. Otras webs suelen calcular que es cerca de la mitad, pero no es un dato oficial.',
    faqTitle: 'Preguntas frecuentes', faq: [['¿Cuántas monedas cuesta una Rose?', 'Una. Por lo tanto, 100 rosas son 100 monedas.'], ['¿Qué edad hay que tener para enviar o recibir regalos?', 'Al menos 18 años, o 19 en Corea del Sur.'], ['¿Se puede devolver un regalo y recuperar las monedas?', 'No. Según las normas de TikTok, los regalos no se pueden cambiar por monedas ni por dinero.']],
    more: 'Seguir leyendo', all: 'Todas las imágenes de regalos y sus monedas', program: 'Aviso: la aplicación BYLiveParty está en tailandés y se paga con PromptPay, un sistema de pago de Tailandia.'
  },
  id: {
    title: 'Harga Gift TikTok: Berapa Koin dan Berapa Rupiah? | BYLiveParty', short: 'Harga gift TikTok',
    desc: 'Berapa koin harga Rose, Lion, sampai TikTok Universe, kalkulator koin ke rupiah, dan berapa yang diterima kreator.',
    h1: 'Harga gift TikTok: berapa nilai koin dan gift?',
    lead: 'Satu Rose (mawar) seharga <strong>1 koin</strong>, Galaxy 1.000 koin, dan Lion (singa) 29.999 koin. Harga koin tergantung paket yang dibeli. Di bawah ini ada harga di aplikasi di Indonesia dan kalkulator.',
    calcTitle: 'Hitung koin TikTok ke rupiah', calcText: 'Buka halaman koin TikTok, pilih satu paket, lalu masukkan harga dan jumlah koinnya.',
    f: ['Harga paket koin', 'Jumlah koin dalam paket', 'Koin yang ingin dihitung'], about: ' koin = kira-kira ', ask: 'Masukkan harga dan jumlah koin dulu',
    giftTitle: 'Daftar gift dan jumlah koinnya', head: ['Gift', 'Koin', 'Kira-kira (rupiah)'], packTitle: 'Berapa harga koin TikTok dalam rupiah?', packHead: ['Koin', 'Harga di aplikasi'], packText: 'Harga paket koin yang tercantum di halaman TikTok di App Store Apple Indonesia (31 Desember 2026). Harga di situs web atau Android bisa berbeda.',
    amountTitle: '100, 199, 1.000 koin berapa rupiah?', amountText: 'Perkiraan dari paket 330 koin seharga Rp 88.000 di aplikasi di Indonesia.', amountHead: ['Koin', 'Kira-kira (rupiah)'],
    creatorTitle: 'Berapa yang diterima kreator?', creator: 'Gift berubah menjadi Diamond di akun kreator. TikTok yang menentukan nilai tukarnya, bisa mengubahnya, dan tidak menyebutkan angka tetap. Situs lain sering memperkirakan sekitar setengahnya, tetapi itu bukan data resmi.',
    faqTitle: 'Pertanyaan yang sering muncul', faq: [['Berapa koin harga 1 Rose?', 'Satu koin. Jadi 100 Rose sama dengan 100 koin.'], ['Umur berapa boleh mengirim atau menerima gift?', 'Minimal 18 tahun, atau 19 tahun di Korea Selatan.'], ['Bisakah gift dikembalikan menjadi koin?', 'Tidak. Menurut aturan TikTok, gift tidak bisa ditukar kembali menjadi koin atau uang.']],
    more: 'Baca juga', all: 'Semua gambar gift beserta jumlah koin', program: 'Catatan: aplikasi BYLiveParty berbahasa Thai dan pembayarannya memakai PromptPay, sistem pembayaran Thailand.'
  },
  zh: {
    title: 'TikTok 禮物價格表：金幣數與換算台幣 | BYLiveParty', short: 'TikTok 禮物價格',
    desc: 'Rose、Lion、TikTok Universe 各要多少金幣？附金幣換算台幣等貨幣的計算器，以及創作者實際拿到什麼。',
    h1: 'TikTok 禮物價格：金幣和禮物值多少錢？',
    lead: '一朵 Rose（玫瑰）是 <strong>1 金幣</strong>，Galaxy 是 1,000 金幣，Lion（獅子）是 29,999 金幣。金幣價格依地區與購買方案而不同。下方有台灣 App 內價格與換算計算器。',
    calcTitle: '金幣換算成你的貨幣', calcText: '打開 TikTok 的金幣儲值頁面，選一個方案，輸入它的價格與金幣數。',
    f: ['金幣方案的價格', '方案內的金幣數', '想換算的金幣數'], about: ' 金幣 ≈ ', ask: '請輸入價格與金幣數',
    giftTitle: '禮物與金幣數', head: ['禮物', '金幣', '約（新台幣）'], packTitle: 'TikTok 金幣要多少台幣？', packHead: ['金幣', 'App 內價格'], packText: '台灣 Apple App Store 的 TikTok 頁面上列出的金幣方案價格（2026 年 12 月 31 日）。網頁版、Android 或其他地區價格可能不同。',
    amountTitle: '100、199、1,000 金幣約多少台幣', amountText: '以台灣 App 內 330 金幣 NT$155 的方案估算。', amountHead: ['金幣', '約（新台幣）'],
    creatorTitle: '創作者能拿到多少？', creator: '禮物會在創作者帳號中變成鑽石。兌換比例由 TikTok 決定並可調整，官方沒有公布固定數字。其他網站常估計約一半，但這不是官方資料。',
    faqTitle: '常見問題', faq: [['一朵 Rose 要多少金幣？', '1 金幣，所以 100 朵就是 100 金幣。'], ['幾歲才能送出或收到禮物？', '至少 18 歲，南韓為 19 歲。'], ['送出的禮物可以換回金幣嗎？', '不行。依 TikTok 的規定，禮物不能換回金幣或現金。']],
    more: '延伸閱讀', all: '所有禮物圖片與金幣數', program: '提醒：BYLiveParty 程式介面為泰文，付款方式為泰國的 PromptPay。'
  }
};

module.exports = { STORE, STORE_DATE, PACK_COINS, COUNTRY, SITE, LANGS, alternates, langList, switcher, fontFix, gifts, price };
