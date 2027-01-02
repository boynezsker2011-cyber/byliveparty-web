'use strict';
// Builds the game pages (every game x Thai/English) into dist/.
// Edit the text here, then run: node tools/build-games.cjs
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');
const release = JSON.parse(fs.readFileSync(path.join(root, 'release.json'), 'utf8'));
const SITE = 'https://byliveparty.com';
const DISCORD = 'https://discord.gg/UpScQevANc';

const ui = {
  th: {
    locale: 'th_TH', home: '/', guide: '/guide/tiktok-live-gifts/', skip: 'ข้ามไปเนื้อหา',
    navLabel: 'เมนูหลัก', games: 'เกมที่รองรับ', how: 'วิธีใช้งาน', download: 'ดาวน์โหลด', langLabel: 'ภาษา',
    crumbLabel: 'เส้นทางหน้าเว็บ', homeName: 'หน้าแรก',
    what: 'คนดูสั่งอะไรได้บ้าง', gifts: 'ตัวอย่างการตั้งของขวัญ',
    giftsIntro: 'ไม่มีของขวัญชิ้นไหนถูกล็อกไว้กับเหตุการณ์ คุณเลือกเองได้ทุกคู่ ตารางนี้เป็นไอเดียเริ่มต้น โดยให้เหตุการณ์เบาใช้ของขวัญชิ้นเล็ก และเหตุการณ์หนักใช้ชิ้นใหญ่',
    th1: 'คนดูทำอะไร', th2: 'เกิดอะไรในเกม', th3: 'เหมาะกับ',
    setup: 'วิธีติดตั้งและตั้งค่า', req: 'ต้องมีอะไรบ้าง', faq: 'คำถามที่พบบ่อย', more: 'เกมอื่นและคู่มือ',
    guideLink: 'คู่มือตั้งของขวัญและไลก์ TikTok LIVE ให้สั่งเกม', allGames: 'ดูเกมที่รองรับทั้งหมด',
    dlTitle: 'ดาวน์โหลด BYLiveParty', dl1: 'สมัครและจัดการสมาชิกได้ในโปรแกรม',
    dl2: 'ถ้ามีโปรแกรมอยู่แล้ว ให้เปิดโปรแกรมเพื่อรับอัปเดตตามปกติ ตัวติดตั้งนี้ยังไม่ได้ลงลายเซ็น Windows จึงอาจมีคำเตือน SmartScreen',
    dlDetails: 'รายละเอียดไฟล์ดาวน์โหลด', dlAvail: 'ตัวติดตั้ง Windows x64',
    caption: 'ภาพจากหน้าร้าน Steam · ต้องมีตัวเกมแยกต่างหาก',
    terms: 'ข้อกำหนดการใช้งาน', privacy: 'นโยบายความเป็นส่วนตัว', termsUrl: '/terms/', privacyUrl: '/privacy/',
    footer: 'BYLiveParty ไม่ได้เป็นส่วนหนึ่งของ TikTok หรือผู้พัฒนาเกม',
    help: `ถ้ายังติดปัญหา แจ้งชื่อเกมและเวอร์ชัน BYLiveParty ใน <a href="${DISCORD}" rel="noopener">Discord ของ BYLiveParty</a>`
  },
  en: {
    locale: 'en_US', home: '/en/', guide: '/en/guide/tiktok-live-gifts/', skip: 'Skip to content',
    navLabel: 'Main navigation', games: 'Supported games', how: 'How it works', download: 'Download', langLabel: 'Language',
    crumbLabel: 'Breadcrumb', homeName: 'Home',
    what: 'What viewers can trigger', gifts: 'Example gift setup',
    giftsIntro: 'No gift is locked to an event: you choose every pairing. Use this table as a starting point, with small gifts for light events and bigger gifts for the ones that hurt.',
    th1: 'Viewer action', th2: 'What happens in the game', th3: 'Good for',
    setup: 'How to set it up', req: 'What you need', faq: 'Frequently asked questions', more: 'More games and guides',
    guideLink: 'TikTok LIVE gift trigger setup guide', allGames: 'See all supported games',
    dlTitle: 'Download BYLiveParty', dl1: 'Sign up and manage your membership in the app.',
    dl2: 'Already installed? Open ByLiveParty to check for updates. This installer is unsigned and may show a Windows SmartScreen warning.',
    dlDetails: 'Download file details', dlAvail: 'Windows x64 installer',
    caption: 'Image from Steam. The game is sold separately.',
    terms: 'Terms of Service', privacy: 'Privacy Policy', termsUrl: '/terms/#en', privacyUrl: '/privacy/#en',
    footer: 'BYLiveParty is not affiliated with TikTok or the game developers.',
    help: `Still stuck? Post the game name and your BYLiveParty version in the <a href="${DISCORD}" rel="noopener">BYLiveParty Discord</a>.`
  }
};

const games = [
  {
    slug: 'home-sweet-home-ep2', name: 'Home Sweet Home EP2', img: '/media/hsh-hero.webp', w: 600, h: 337,
    th: {
      title: 'Home Sweet Home EP2 ให้คนดู TikTok LIVE ส่งผี | BYLiveParty',
      desc: 'ตั้งของขวัญ TikTok LIVE ให้เรียกกระสือ ราตรี หรือเพชฌฆาตใน Home Sweet Home EP2 หรือส่งเณรมาช่วยปราบผี พร้อมวิธีติดตั้งและตัวอย่างการตั้งของขวัญ',
      h1: 'Home Sweet Home EP2: ให้คนดู TikTok LIVE ส่งผีมาหลอก',
      lead: 'BYLiveParty เชื่อมไลฟ์ TikTok กับ Home Sweet Home EP2 บน Windows คนดูส่งของขวัญแล้วผีโผล่ในเกมที่คุณกำลังเล่นจริง ๆ หรือจะเลือกช่วยคุณด้วยเณร สมุนไพร และตะปูก็ได้',
      imgAlt: 'ภาพจากเกม Home Sweet Home EP2',
      what: [
        ['ส่งผีมาหลอก', 'ผีชาวบ้าน ผีนางรำราตรี ราตรี B เพชฌฆาต ผีนักรบ กระสือ หรือสุ่มผี'],
        ['แกล้งผู้เล่น', 'ปิดไฟฉาย แช่แข็งผู้เล่น หรือลดเลือด 25'],
        ['ช่วยผู้เล่น', 'เพิ่มเลือด 25 เพิ่มสมุนไพร เพิ่มตะปู หรือหยุดผีที่เสกไว้ไม่ให้เดิน'],
        ['เณรปราบผี', 'ปราบผีชนิดที่คุณเปิดไว้ใน Monk Thunder เณรที่รออยู่ในคิวไม่หายเมื่อคุณตาย และจะทำงานต่อหลังเกิดใหม่']
      ],
      gifts: [
        ['ของขวัญชิ้นเล็ก เช่น กุหลาบ', 'ผีชาวบ้านโผล่ 1 ตัว', 'ให้คนดูใหม่ลองเล่นได้ง่าย'],
        ['ของขวัญระดับกลาง', 'ราตรีหรือเพชฌฆาตโผล่', 'เพิ่มแรงกดดันช่วงหนีผี'],
        ['ของขวัญชิ้นใหญ่', 'กระสือมาหาผู้เล่น', 'จังหวะไคลแมกซ์ของไลฟ์'],
        ['ของขวัญสายช่วย', 'เณรมาปราบผี', 'คนดูที่อยากช่วยให้รอด'],
        ['ไลก์ครบยอดที่ตั้งไว้', 'ได้สมุนไพรหรือตะปูเพิ่ม', 'ให้คนที่ไม่ส่งของขวัญมีส่วนร่วม']
      ],
      setup: [
        'ดาวน์โหลดและติดตั้ง BYLiveParty แล้วสมัครหรือเข้าสู่ระบบในโปรแกรม',
        'ปิดเกมก่อน จากนั้นเลือก Home Sweet Home EP2 ใน BYLiveParty แล้วติดตั้งม็อดจากหน้าเกม',
        'เลือกของขวัญ ไลก์ การติดตาม หรือการเข้าห้อง แล้วจับคู่กับเหตุการณ์ที่ต้องการ',
        'เปิดเกมเข้าไปถึงฉากที่เดินได้ กดทดสอบ แล้วดูว่าผีโผล่ในเกมจริง',
        'เปิด TikTok LIVE เชื่อมห้องไลฟ์ใน BYLiveParty แล้วเริ่มเล่น'
      ],
      req: ['Windows 64 บิต ที่เปิดเกมได้', 'Home Sweet Home EP2 เวอร์ชัน Steam ที่ติดตั้งในเครื่อง', 'บัญชี BYLiveParty และสิทธิ์ใช้งานที่จัดการในโปรแกรม', 'บัญชี TikTok ที่เปิดไลฟ์ได้'],
      faq: [
        ['ผีที่คนดูส่งมาทำอันตรายผู้เล่นได้จริงไหม?', 'ได้ครับ ผีเกิดในเกมจริง ไม่ใช่ภาพซ้อนบนจอ ควรลองทีละเหตุการณ์ก่อนขึ้นไลฟ์เพื่อเลือกความยากให้พอดี'],
        ['ถ้าผู้เล่นตายตอนมีเณรรออยู่ เณรหายไหม?', 'ไม่หายครับ เณรปราบผีที่รอคิวอยู่จะทำงานต่อหลังเกิดใหม่ ถ้าใช้โปรแกรมรุ่นเก่ามาก่อน ให้อัปเดตโปรแกรมและม็อดของเกมนี้ก่อน'],
        ['ให้คนดูช่วยอย่างเดียว ไม่แกล้งได้ไหม?', 'ได้ครับ ตั้งเฉพาะเณร สมุนไพร ตะปู หรือเพิ่มเลือด แล้วไม่ต้องตั้งเหตุการณ์ส่งผี']
      ]
    },
    en: {
      title: 'Home Sweet Home EP2 TikTok LIVE Gift Mod | BYLiveParty',
      desc: 'Let TikTok LIVE viewers send a Krasue, Ratri or an executioner into Home Sweet Home EP2, or a novice monk to help. Event list, gift ideas and setup steps.',
      h1: 'Home Sweet Home EP2: let TikTok LIVE viewers send the ghosts',
      lead: 'BYLiveParty connects your TikTok LIVE to Home Sweet Home EP2 on Windows. A viewer sends a gift and a ghost appears in the game you are playing. Viewers can also take your side with a novice monk, herbs and nails.',
      imgAlt: 'Home Sweet Home EP2 screenshot',
      what: [
        ['Send ghosts', 'Villager ghost, Ratri the dancer, Ratri B, executioner, warrior ghost, Krasue, or a random ghost.'],
        ['Prank the player', 'Switch off the flashlight, freeze the player, or take away 25 health.'],
        ['Help the player', 'Add 25 health, herbs or nails, or stop summoned ghosts from walking.'],
        ['Novice monk', 'Defeats the ghost types you enable in Monk Thunder. Monks waiting in the queue are kept if you die and carry on after you respawn.']
      ],
      gifts: [
        ['A small gift, such as a Rose', 'One villager ghost appears', 'An easy first try for new viewers'],
        ['A mid-sized gift', 'Ratri or the executioner appears', 'Extra pressure during a chase'],
        ['A big gift', 'A Krasue comes for the player', 'The high point of the stream'],
        ['A “helper” gift', 'A novice monk defeats a ghost', 'Viewers who want you to survive'],
        ['A like goal', 'You get extra herbs or nails', 'Viewers who don’t send gifts']
      ],
      setup: [
        'Download and install BYLiveParty, then sign up or sign in inside the app.',
        'Close the game. Select Home Sweet Home EP2 in BYLiveParty and install the mod from its game page.',
        'Pick a gift, like goal, follow or viewer join, and pair it with an event.',
        'Start the game, load into a scene where you can walk, and run a test. Check that the ghost really appears.',
        'Start your TikTok LIVE, connect the room in BYLiveParty and play.'
      ],
      req: ['A 64-bit Windows PC that runs the game', 'The Steam version of Home Sweet Home EP2, installed on that PC', 'A BYLiveParty account, with access managed inside the app', 'A TikTok account that can go LIVE'],
      faq: [
        ['Can ghosts sent by viewers really hurt the player?', 'Yes. They spawn inside the game and are not an overlay. Test events one at a time before going LIVE so the difficulty feels right.'],
        ['Do waiting monks disappear when the player dies?', 'No. Queued monks continue after you respawn. If you used an older version, update both the app and this game’s mod first.'],
        ['Can I let viewers help without pranks?', 'Yes. Set up only the monk, herbs, nails or health events and leave the ghost events unassigned.']
      ]
    }
  },
  {
    slug: 'grounded-2', name: 'Grounded 2', img: '/media/grounded-hero.webp', w: 600, h: 338,
    th: {
      title: 'Grounded 2 ให้คนดู TikTok LIVE เสกแมลงและแจกของ | BYLiveParty',
      desc: 'ให้คนดู TikTok LIVE ส่งของขวัญเสกแมงมุมใยกลม มด หรือแมลงใน Grounded 2 และใช้ไลก์สุ่มอาหาร อาวุธ หรือยามาช่วย พร้อมวิธีตั้งค่าสำหรับโฮสต์',
      h1: 'Grounded 2: ให้คนดู TikTok LIVE เสกแมงมุมหรือส่งเสบียง',
      lead: 'BYLiveParty เชื่อมไลฟ์ TikTok กับ Grounded 2 บน Windows ของขวัญหนึ่งชิ้นอาจกลายเป็นแมงมุมใยกลมข้างฐาน หรืออาหารที่มาทันเวลาพอดี คุณเป็นคนกำหนดเองทั้งหมด',
      imgAlt: 'ภาพจากเกม Grounded 2',
      what: [
        ['เสกสัตว์และแมลง', 'แมงมุมใยกลม แมงมุมตัวเล็ก มดงานแดง เต่าทอง ด้วงงวง เพลี้ย ริ้น หอยทาก และอื่น ๆ'],
        ['สุ่มสิ่งมีชีวิต', 'สุ่มแบบแยกกลุ่ม เช่น แมงมุม มด แมลงบิน หรือหอยทาก'],
        ['สุ่มของให้ผู้เล่น', 'อาหาร ยา อาวุธ เกราะ หรือเครื่องมือ'],
        ['ช่วยผู้เล่น', 'เติมเลือดเต็ม ซ่อมอาวุธรวมถึงชิ้นที่ถืออยู่ หรือเพิ่มแต้มวิทยาศาสตร์']
      ],
      gifts: [
        ['ของขวัญชิ้นเล็ก เช่น กุหลาบ', 'เพลี้ยหรือมดงานแดงโผล่ 1 ตัว', 'ป่วนเบา ๆ ระหว่างเก็บของ'],
        ['ของขวัญระดับกลาง', 'สุ่มแมงมุม', 'ลุ้นว่าจะเจอตัวเล็กหรือตัวใหญ่'],
        ['ของขวัญชิ้นใหญ่', 'แมงมุมใยกลมบุก', 'ทดสอบฐานและทีม'],
        ['ของขวัญสายช่วย', 'ซ่อมอาวุธหรือเติมเลือดเต็ม', 'ช่วยกลางการต่อสู้'],
        ['ไลก์ครบยอดที่ตั้งไว้', 'สุ่มอาหาร 1 ชิ้น', 'ให้ทั้งห้องช่วยกันได้โดยไม่ต้องส่งของขวัญ']
      ],
      setup: [
        'ดาวน์โหลดและติดตั้ง BYLiveParty แล้วสมัครหรือเข้าสู่ระบบในโปรแกรม',
        'ปิดเกมก่อน จากนั้นเลือก Grounded 2 ใน BYLiveParty แล้วติดตั้งม็อดจากหน้าเกม',
        'เปิดเกมแล้วเข้าโลกในฐานะโฮสต์ เพราะเหตุการณ์จะเกิดจากเครื่องของโฮสต์',
        'จับคู่ของขวัญ ไลก์ การติดตาม หรือการเข้าห้องกับเหตุการณ์ แล้วกดทดสอบทีละรายการ',
        'เปิด TikTok LIVE เชื่อมห้องไลฟ์ใน BYLiveParty แล้วเริ่มเล่น'
      ],
      req: ['Windows 64 บิต ที่เปิดเกมได้', 'Grounded 2 เวอร์ชัน Steam ที่ติดตั้งในเครื่อง', 'ถ้าเล่นกับเพื่อน เครื่องที่ลง BYLiveParty ต้องเป็นโฮสต์ของห้อง', 'บัญชี BYLiveParty และสิทธิ์ใช้งานที่จัดการในโปรแกรม', 'บัญชี TikTok ที่เปิดไลฟ์ได้'],
      faq: [
        ['เล่น Co-op กับเพื่อนแล้วใช้ได้ไหม?', 'ใช้จากเครื่องที่เป็นโฮสต์ครับ ถ้าคุณเข้าห้องของเพื่อน เหตุการณ์จากไลฟ์ของคุณจะสั่งโลกของเพื่อนไม่ได้ ลองทดสอบกับทีมก่อนขึ้นไลฟ์'],
        ['สุ่มสัตว์น้ำแล้วทำไมไม่มีอะไรเกิด?', 'สัตว์น้ำต้องเกิดในน้ำ ให้ตัวละครของโฮสต์อยู่ในน้ำก่อนใช้เหตุการณ์นี้'],
        ['ใช้ยอดไลก์แทนของขวัญได้ไหม?', 'ได้ครับ ตั้งจำนวนไลก์ที่ต้องการ แล้วเลือกเหตุการณ์ เช่น สุ่มอาหารเมื่อครบยอด']
      ]
    },
    en: {
      title: 'Grounded 2 TikTok LIVE Gift Mod for Streamers | BYLiveParty',
      desc: 'TikTok LIVE gifts can spawn orb weavers, ants and other bugs in Grounded 2, while likes award random food, weapons or medicine. Setup guide for hosts.',
      h1: 'Grounded 2: let TikTok LIVE viewers spawn bugs or send supplies',
      lead: 'BYLiveParty connects your TikTok LIVE to Grounded 2 on Windows. One gift might drop an orb weaver next to your base, another might bring food just in time. You decide what each one does.',
      imgAlt: 'Grounded 2 screenshot',
      what: [
        ['Spawn creatures', 'Orb weaver, spiderling, red worker ant, ladybug, weevil, aphid, gnat, snails and more.'],
        ['Random creatures', 'Draw from a group such as spiders, ants, flying creatures or snails.'],
        ['Random items', 'Food, medicine, a weapon, armor or a tool.'],
        ['Help the player', 'Restore full health, repair weapons including the one in hand, or add Raw Science.']
      ],
      gifts: [
        ['A small gift, such as a Rose', 'One aphid or red worker ant appears', 'Light chaos while you gather'],
        ['A mid-sized gift', 'A random spider spawns', 'Suspense: small one or big one?'],
        ['A big gift', 'An orb weaver attacks', 'Testing your base and your team'],
        ['A “helper” gift', 'Weapons are repaired or health is refilled', 'A rescue in the middle of a fight'],
        ['A like goal', 'You receive one random food item', 'The whole room can help without gifts']
      ],
      setup: [
        'Download and install BYLiveParty, then sign up or sign in inside the app.',
        'Close the game. Select Grounded 2 in BYLiveParty and install the mod from its game page.',
        'Start the game and enter your world as the host. Events run from the host’s PC.',
        'Pair gifts, like goals, follows or viewer joins with events, and test them one at a time.',
        'Start your TikTok LIVE, connect the room in BYLiveParty and play.'
      ],
      req: ['A 64-bit Windows PC that runs the game', 'The Steam version of Grounded 2, installed on that PC', 'In co-op, the PC with BYLiveParty must host the session', 'A BYLiveParty account, with access managed inside the app', 'A TikTok account that can go LIVE'],
      faq: [
        ['Does it work in co-op?', 'Yes, from the host’s PC. If you join a friend’s world, your LIVE cannot trigger events there. Run a test with your team before you stream.'],
        ['Why does the random aquatic creature do nothing?', 'Aquatic creatures need water. Make sure the host’s character is in the water before using that event.'],
        ['Can likes be used instead of gifts?', 'Yes. Set a like goal and choose an event, such as random food each time the goal is reached.']
      ]
    }
  },
  {
    slug: 'resident-evil-4', name: 'Resident Evil 4 Remake', img: '/media/re4-hero-600.webp', w: 600, h: 338, srcset: '/media/re4-hero-600.webp 600w, /media/re4-hero.webp 1280w', og: '/media/re4-hero.webp',
    th: {
      title: 'Resident Evil 4 Remake ให้คนดู TikTok LIVE เรียกบอส | BYLiveParty',
      desc: 'ตั้งของขวัญ TikTok LIVE ให้เรียกศัตรูหรือบอสใน Resident Evil 4 Remake ส่ง Luis มาช่วยยิง หรือเติมกระสุนให้ลีออน พร้อมวิธีติดตั้งและคำถามที่พบบ่อย',
      h1: 'Resident Evil 4 Remake: ให้คนดู TikTok LIVE เรียกบอสหรือส่งตัวช่วย',
      lead: 'BYLiveParty เชื่อมไลฟ์ TikTok กับ Resident Evil 4 Remake บน Windows คนดูเรียก El Gigante มาขวางทางลีออนได้ หรือจะส่ง Luis กับกระสุนมาช่วยก็ได้',
      imgAlt: 'ภาพจากเกม Resident Evil 4 Remake',
      what: [
        ['เรียกศัตรู', 'ชาวบ้าน นักบวช ทหาร พี่น้องเลื่อยยนต์ Garrador, Regenerador และอื่น ๆ หรือสุ่มศัตรู'],
        ['เรียกบอส', 'Bitores Mendez, El Gigante, Verdugo, Jack Krauser, Ramon Salazar และ Osmund Saddler หรือสุ่มบอส'],
        ['ตัวช่วยและไอเทม', 'Luis มาช่วยยิง Ashley เดินตาม ฟื้นฟู HP สเปรย์ สมุนไพร กระสุน ระเบิด และเงิน PTAS'],
        ['แกล้งผู้เล่น', 'จอดำ 4 วินาที เกมช้าลง 5 วินาที เป้าหลอก ลดเลือด หักเงิน หรือเรียกฝูงชาวบ้าน 3 คน']
      ],
      gifts: [
        ['ของขวัญชิ้นเล็ก เช่น กุหลาบ', 'ชาวบ้านโผล่ 1 คน', 'ป่วนได้บ่อยโดยไม่หนักเกินไป'],
        ['ของขวัญระดับกลาง', 'จอดำ 4 วินาที หรือฝูงชาวบ้าน 3 คน', 'แกล้งกลางการต่อสู้'],
        ['ของขวัญชิ้นใหญ่', 'สุ่มบอส', 'ช่วงที่ทั้งห้องลุ้นพร้อมกัน'],
        ['ของขวัญสายช่วย', 'Luis มาช่วยยิง หรือได้สเปรย์ 1 กระป๋อง', 'คนดูที่อยากให้ผ่านด่าน'],
        ['ไลก์ครบยอดที่ตั้งไว้', 'กระสุนปืนพก 20 นัด', 'ให้คนที่ไม่ส่งของขวัญช่วยได้']
      ],
      setup: [
        'ดาวน์โหลดและติดตั้ง BYLiveParty แล้วสมัครหรือเข้าสู่ระบบในโปรแกรม',
        'ปิดเกมก่อน จากนั้นเลือก Resident Evil 4 ใน BYLiveParty แล้วติดตั้งม็อดจากหน้าเกม',
        'จับคู่ของขวัญ ไลก์ การติดตาม หรือการเข้าห้องกับเหตุการณ์ในเกม',
        'โหลดเซฟเข้าไปจนควบคุมลีออนได้ กดทดสอบทีละรายการ แล้วดูผลในเกม',
        'เปิด TikTok LIVE เชื่อมห้องไลฟ์ใน BYLiveParty แล้วเริ่มเล่น'
      ],
      req: ['Windows 64 บิต ที่เปิดเกมได้', 'Resident Evil 4 Remake (ปี 2023) เวอร์ชัน Steam ไม่ใช่ภาคดั้งเดิมปี 2005', 'บัญชี BYLiveParty และสิทธิ์ใช้งานที่จัดการในโปรแกรม', 'บัญชี TikTok ที่เปิดไลฟ์ได้'],
      faq: [
        ['ของขวัญที่เข้ามาตอนคัตซีนหายไหม?', 'ไม่หายครับ ระบบจะรอจนคัตซีนจบ แล้วส่งเหตุการณ์ที่ค้างอยู่เข้าเกมต่อกัน'],
        ['บอสที่คนดูเรียกมาจะอยู่นานแค่ไหน?', 'อยู่จนกว่าคุณจะปราบได้ ถ้าลีออนตายแล้วเล่นต่อ บอสจะกลับมาพร้อมเลือดที่เหลืออยู่ แต่ถ้าโหลดเซฟ ตัวที่เรียกไว้จะหายไป'],
        ['ไอเทมจากคนดูทำให้กระเป๋าเต็มไหม?', 'ไอเทมชนิดเดียวกันจะรวมเข้ากองเดิมในกระเป๋า จึงไม่กินช่องเพิ่มทุกครั้งที่มีของขวัญ']
      ]
    },
    en: {
      title: 'Resident Evil 4 Remake TikTok LIVE Gift Mod | BYLiveParty',
      desc: 'Let TikTok LIVE gifts summon enemies and bosses in Resident Evil 4 Remake, bring Luis in to help, or give Leon ammo. Event list, setup steps and FAQ.',
      h1: 'Resident Evil 4 Remake: let TikTok LIVE viewers summon bosses or send help',
      lead: 'BYLiveParty connects your TikTok LIVE to Resident Evil 4 Remake on Windows. Viewers can drop El Gigante in Leon’s path, or send Luis and a box of ammo instead.',
      imgAlt: 'Resident Evil 4 Remake screenshot',
      what: [
        ['Summon enemies', 'Villagers, cultists, soldiers, the chainsaw sisters, Garrador, Regenerador and more, or a random enemy.'],
        ['Summon bosses', 'Bitores Mendez, El Gigante, Verdugo, Jack Krauser, Ramon Salazar and Osmund Saddler, or a random boss.'],
        ['Companions and items', 'Luis fights beside you, Ashley follows, or Leon gets health, sprays, herbs, ammo, grenades and PTAS.'],
        ['Prank the player', 'A 4-second blackout, 5 seconds of slow motion, a decoy crosshair, lost health or money, or a group of three villagers.']
      ],
      gifts: [
        ['A small gift, such as a Rose', 'One villager appears', 'Frequent chaos that stays manageable'],
        ['A mid-sized gift', 'A 4-second blackout or three villagers', 'A prank in the middle of a fight'],
        ['A big gift', 'A random boss appears', 'A moment the whole room waits for'],
        ['A “helper” gift', 'Luis joins the fight, or you get a first aid spray', 'Viewers who want you to clear the chapter'],
        ['A like goal', '20 handgun rounds', 'Viewers who don’t send gifts']
      ],
      setup: [
        'Download and install BYLiveParty, then sign up or sign in inside the app.',
        'Close the game. Select Resident Evil 4 in BYLiveParty and install the mod from its game page.',
        'Pair gifts, like goals, follows or viewer joins with in-game events.',
        'Load a save until you control Leon, then test each event and watch the result in the game.',
        'Start your TikTok LIVE, connect the room in BYLiveParty and play.'
      ],
      req: ['A 64-bit Windows PC that runs the game', 'The Steam version of the 2023 Resident Evil 4 remake, not the 2005 original', 'A BYLiveParty account, with access managed inside the app', 'A TikTok account that can go LIVE'],
      faq: [
        ['Are gifts lost during a cutscene?', 'No. Events wait until the cutscene ends, then enter the game one after another.'],
        ['How long does a summoned boss stay?', 'Until you defeat it. If Leon dies and you continue, the boss returns with the health it had left. Loading a save removes summoned characters.'],
        ['Will gifted items fill up the attaché case?', 'Items of the same kind are added to the stack you already have, so each gift does not take a new slot.']
      ]
    }
  },
  {
    slug: 'hands-over', name: 'HANDS OVER', img: '/media/hands-hero.webp', w: 600, h: 338, og: '/media/hands-wide.webp',
    th: {
      title: 'HANDS OVER ให้คนดู TikTok LIVE แจกการ์ดและป่วนโต๊ะ | BYLiveParty',
      desc: 'ตั้งของขวัญ TikTok LIVE ใน HANDS OVER ให้เพิ่มหรือลบการ์ด เพิ่มปุ่มอันตรายใน JAWS หรือเพิ่มจำนวนคลิกใน BOX พร้อมวิธีตั้งค่าสำหรับเจ้าของห้อง',
      h1: 'HANDS OVER: ให้คนดู TikTok LIVE ป่วนโต๊ะการ์ด',
      lead: 'BYLiveParty เชื่อมไลฟ์ TikTok กับ HANDS OVER บน Windows คนดูแจกการ์ดให้คุณได้ ลบการ์ดทิ้งก็ได้ หรือจะทำให้เครื่องบนโต๊ะอันตรายขึ้นกว่าเดิม',
      imgAlt: 'ภาพจากเกม HANDS OVER',
      what: [
        ['ป่วนการ์ด', 'เติมการ์ดแบบสุ่มหรือเลือกชนิดเอง สุ่มลบการ์ด หรือสุ่มเปลี่ยนการ์ดทั้งมือ ใช้ได้ทั้งโหมด JAWS และ BOX'],
        ['โหมด JAWS (ขากรรไกร)', 'เพิ่มหรือลดจำนวนปุ่มอันตรายบนโต๊ะ'],
        ['โหมด BOX (เครื่องชกมวย)', 'เพิ่มหรือลดจำนวนคลิกที่เหลือ'],
        ['ช่วยผู้เล่น', 'รักษาตัวเองในโหมด BOX หรือเติมการ์ดให้มีทางเลือกมากขึ้น']
      ],
      gifts: [
        ['ของขวัญชิ้นเล็ก เช่น กุหลาบ', 'เติมการ์ดสุ่ม 1 ใบ', 'ลุ้นได้บ่อย ไม่ทำให้เกมพัง'],
        ['ของขวัญระดับกลาง', 'สุ่มเปลี่ยนการ์ดทั้งมือ', 'พลิกแผนกลางรอบ'],
        ['ของขวัญชิ้นใหญ่', 'เพิ่มปุ่มอันตรายใน JAWS หรือเพิ่มคลิกใน BOX', 'ทำให้ทั้งโต๊ะลุ้นพร้อมกัน'],
        ['ของขวัญสายช่วย', 'รักษาตัวเองในโหมด BOX', 'คนดูที่อยากให้คุณอยู่ถึงคนสุดท้าย'],
        ['ไลก์ครบยอดที่ตั้งไว้', 'เติมการ์ดสุ่ม 1 ใบ', 'ให้คนที่ไม่ส่งของขวัญมีส่วนร่วม']
      ],
      setup: [
        'ดาวน์โหลดและติดตั้ง BYLiveParty แล้วสมัครหรือเข้าสู่ระบบในโปรแกรม',
        'ปิดเกมก่อน จากนั้นเลือก HANDS OVER ใน BYLiveParty แล้วติดตั้งม็อดจากหน้าเกม',
        'ตั้งของขวัญแยกกันสำหรับโหมด JAWS และ BOX เพราะเหตุการณ์บางอย่างมีเฉพาะโหมดเดียว',
        'เปิดเกม สร้างห้องส่วนตัวกับเพื่อนที่ตกลงกันแล้ว เข้าโต๊ะ แล้วกดทดสอบทีละรายการ',
        'เปิด TikTok LIVE เชื่อมห้องไลฟ์ใน BYLiveParty แล้วเริ่มเล่น'
      ],
      req: ['Windows 64 บิต ที่เปิดเกมได้', 'HANDS OVER เวอร์ชัน Steam ที่ติดตั้งในเครื่อง', 'ห้องส่วนตัวที่ผู้เล่นทุกคนยอมให้ใช้ม็อด', 'เครื่องที่ลง BYLiveParty ควรเป็นเจ้าของห้อง เพราะเหตุการณ์หลายอย่างต้องใช้สิทธิ์นี้', 'บัญชี BYLiveParty และบัญชี TikTok ที่เปิดไลฟ์ได้'],
      faq: [
        ['ใช้ในห้องสาธารณะได้ไหม?', 'ไม่ควรใช้ครับ ม็อดนี้ทำมาสำหรับห้องส่วนตัวที่ทุกคนรู้และตกลงกันแล้วเท่านั้น'],
        ['ทำไมต้องเป็นเจ้าของห้อง?', 'การเปลี่ยนการ์ดของเพื่อน ปุ่มอันตราย และจำนวนคลิก ต้องใช้สิทธิ์ของเจ้าของห้อง ถ้าคุณเข้าห้องคนอื่น จะเหลือเฉพาะเหตุการณ์ที่ทำกับการ์ดของตัวเอง'],
        ['ของขวัญเข้ามาตอนยังไม่เข้าโต๊ะจะเป็นยังไง?', 'เหตุการณ์ต้องมีรอบที่กำลังเล่นอยู่ถึงจะเกิดผล แนะนำให้เข้าโต๊ะและกดทดสอบให้เห็นผลก่อน แล้วค่อยเชิญคนดูส่งของขวัญ']
      ]
    },
    en: {
      title: 'HANDS OVER TikTok LIVE Gift Mod: Cards and Chaos | BYLiveParty',
      desc: 'Let TikTok LIVE gifts add or remove cards in HANDS OVER, add dangerous buttons in JAWS or change the clicks left in BOX. Setup guide for room hosts.',
      h1: 'HANDS OVER: let TikTok LIVE viewers mess with the table',
      lead: 'BYLiveParty connects your TikTok LIVE to HANDS OVER on Windows. Viewers can deal you extra cards, take some away, or make the machine on the table more dangerous.',
      imgAlt: 'HANDS OVER screenshot',
      what: [
        ['Change the cards', 'Add random cards or a card you choose, remove random cards, or swap your whole hand. Works in both JAWS and BOX.'],
        ['JAWS mode', 'Add or remove dangerous buttons on the table.'],
        ['BOX mode', 'Raise or lower the number of clicks left on the boxing machine.'],
        ['Help the player', 'Heal yourself in BOX, or get more cards so you have more options.']
      ],
      gifts: [
        ['A small gift, such as a Rose', 'You get one random card', 'Frequent surprises that don’t break the round'],
        ['A mid-sized gift', 'Your whole hand is swapped at random', 'A change of plan in the middle of a round'],
        ['A big gift', 'More dangerous buttons in JAWS, or more clicks in BOX', 'Tension for everyone at the table'],
        ['A “helper” gift', 'You are healed in BOX', 'Viewers who want you to be the last one standing'],
        ['A like goal', 'You get one random card', 'Viewers who don’t send gifts']
      ],
      setup: [
        'Download and install BYLiveParty, then sign up or sign in inside the app.',
        'Close the game. Select HANDS OVER in BYLiveParty and install the mod from its game page.',
        'Set up gifts for JAWS and BOX separately, because some events exist in only one mode.',
        'Start the game, open a private room with friends who have agreed, sit down at the table and test each event.',
        'Start your TikTok LIVE, connect the room in BYLiveParty and play.'
      ],
      req: ['A 64-bit Windows PC that runs the game', 'The Steam version of HANDS OVER, installed on that PC', 'A private room where every player agrees to the mod', 'The PC with BYLiveParty should host the room, because many events need host rights', 'A BYLiveParty account and a TikTok account that can go LIVE'],
      faq: [
        ['Can I use it in public rooms?', 'Please don’t. The mod is made for private rooms where every player knows about it and has agreed.'],
        ['Why do I need to host the room?', 'Changing a friend’s cards, the dangerous buttons or the clicks left needs host rights. In someone else’s room, only events that affect your own cards are available.'],
        ['What if a gift arrives before I sit down?', 'Events need a round in progress. Sit down at the table and see a test work first, then invite viewers to send gifts.']
      ]
    }
  },
  {
    slug: 'pc-store-together', name: 'PC Store Together', img: '/media/pc-hero.webp', w: 600, h: 338, og: '/media/pc-wide.webp',
    th: {
      title: 'PC Store Together ให้คนดู TikTok LIVE ส่งลูกค้าเข้าร้าน | BYLiveParty',
      desc: 'ตั้งของขวัญ TikTok LIVE ใน PC Store Together ให้เรียกลูกค้า เพิ่มหรือลดเงิน ส่งโจรมาขโมยของ หรือเปิดคิดเงินอัตโนมัติ พร้อมวิธีติดตั้งทีละขั้น',
      h1: 'PC Store Together: ให้คนดู TikTok LIVE เป็นลูกค้าในร้าน',
      lead: 'BYLiveParty เชื่อมไลฟ์ TikTok กับ PC Store Together บน Windows คนดูส่งของขวัญแล้วมีลูกค้าเดินเข้าร้านคอมของคุณ จะช่วยเพิ่มเงินหรือส่งโจรมาป่วนก็ได้',
      imgAlt: 'ภาพจากเกม PC Store Together',
      what: [
        ['เรียกลูกค้า', 'ลูกค้าทั่วไป ลูกค้าสายเปย์ ลูกค้าที่เอาคอมมาซ่อม สั่งประกอบคอม หรือเอาคอมเก่ามาขาย'],
        ['ช่วยร้าน', 'เพิ่มเงิน เพิ่มเลเวลร้าน เปิดคิดเงินอัตโนมัติ เติมสินค้าบนชั้น หรือซ่อมคอมลูกค้า'],
        ['แกล้งเจ้าของร้าน', 'โจรขโมยสินค้า ลดเงิน ลดเลเวลร้าน ปิดคิดเงินอัตโนมัติ หรือทำให้คอมลูกค้าเสีย'],
        ['ป่วนหน้าร้าน', 'ลูกค้าเต้น ลูกค้าปาของ หรือคนมาประท้วงหน้าร้าน']
      ],
      gifts: [
        ['ของขวัญชิ้นเล็ก เช่น กุหลาบ', 'ลูกค้าเดินเข้าร้าน 1 คน', 'คนดูใหม่เห็นผลทันที'],
        ['ของขวัญระดับกลาง', 'โจรมาขโมยสินค้า', 'ป่วนตอนร้านกำลังยุ่ง'],
        ['ของขวัญชิ้นใหญ่', 'ลดเลเวลร้าน 1 เลเวล', 'แกล้งหนัก ให้ทั้งห้องลุ้น'],
        ['ของขวัญสายช่วย', 'เพิ่มเงินเข้าร้าน', 'คนดูที่อยากให้ร้านโต'],
        ['ไลก์ครบยอดที่ตั้งไว้', 'เปิดคิดเงินอัตโนมัติ', 'ทั้งห้องช่วยกันได้โดยไม่ต้องส่งของขวัญ']
      ],
      setup: [
        'ดาวน์โหลดและติดตั้ง BYLiveParty แล้วสมัครหรือเข้าสู่ระบบในโปรแกรม',
        'ปิดเกมก่อน จากนั้นเลือก PC Store Together ใน BYLiveParty แล้วติดตั้งม็อดจากหน้าเกม',
        'จับคู่ของขวัญ ไลก์ การติดตาม หรือการเข้าห้องกับเหตุการณ์ เริ่มจากการเรียกลูกค้า 1 คน',
        'โหลดเซฟเข้าไปในร้าน กดทดสอบทีละรายการ แล้วดูผลในเกม',
        'เปิด TikTok LIVE เชื่อมห้องไลฟ์ใน BYLiveParty แล้วเริ่มเล่น'
      ],
      req: ['Windows 64 บิต ที่เปิดเกมได้', 'PC Store Together เวอร์ชัน Steam ที่ติดตั้งในเครื่อง', 'บัญชี BYLiveParty และสิทธิ์ใช้งานที่จัดการในโปรแกรม', 'บัญชี TikTok ที่เปิดไลฟ์ได้'],
      faq: [
        ['เครื่องหมาย * หลังชื่อเหตุการณ์คืออะไร?', 'เป็นเหตุการณ์ที่ยังอยู่ในช่วงทดลอง เช่น โจรขโมยสินค้าหรือลูกค้าเต้น ให้กดทดสอบกับเซฟของคุณก่อนเอาไปใช้ในไลฟ์'],
        ['เงินและเลเวลที่เปลี่ยน มีผลกับเซฟจริงไหม?', 'มีครับ เหตุการณ์เปลี่ยนร้านที่คุณเล่นอยู่จริง ถ้าไม่อยากเสี่ยงกับเซฟหลัก ให้เปิดเซฟใหม่ไว้สำหรับไลฟ์'],
        ['เล่น Co-op กับเพื่อนแล้วใช้ได้ไหม?', 'ลองกับเพื่อนก่อนขึ้นไลฟ์ครับ แนะนำให้คนที่ไลฟ์และลง BYLiveParty เป็นคนเปิดร้าน แล้วทดสอบเหตุการณ์ที่จะใช้ให้ครบ']
      ]
    },
    en: {
      title: 'PC Store Together TikTok LIVE Gift Mod for Streamers | BYLiveParty',
      desc: 'TikTok LIVE gifts can call customers, add or remove cash, send a shoplifter or switch on auto checkout in PC Store Together. Event list and setup steps.',
      h1: 'PC Store Together: turn TikTok LIVE viewers into customers',
      lead: 'BYLiveParty connects your TikTok LIVE to PC Store Together on Windows. A viewer sends a gift and a customer walks into your computer shop. Viewers can also add cash, or send a shoplifter instead.',
      imgAlt: 'PC Store Together screenshot',
      what: [
        ['Call customers', 'Regular customers, a big spender, or people who want a repair, a custom build or to sell you an old PC.'],
        ['Help the shop', 'Add cash, raise the shop level, switch on auto checkout, refill a shelf or repair customers’ PCs.'],
        ['Prank the owner', 'Send a shoplifter, take cash, lower the shop level, switch off auto checkout or break a customer’s PC.'],
        ['Trouble at the door', 'A dancing customer, a customer who throws things, or a protester outside the shop.']
      ],
      gifts: [
        ['A small gift, such as a Rose', 'One customer walks in', 'New viewers see the result right away'],
        ['A mid-sized gift', 'A shoplifter steals stock', 'Trouble while the shop is busy'],
        ['A big gift', 'The shop loses one level', 'A heavy prank the whole room waits for'],
        ['A “helper” gift', 'Cash is added to the shop', 'Viewers who want the shop to grow'],
        ['A like goal', 'Auto checkout is switched on', 'The whole room can help without gifts']
      ],
      setup: [
        'Download and install BYLiveParty, then sign up or sign in inside the app.',
        'Close the game. Select PC Store Together in BYLiveParty and install the mod from its game page.',
        'Pair gifts, like goals, follows or viewer joins with events. Start with one gift that calls one customer.',
        'Load a save until you are inside the shop, then test each event and watch the result in the game.',
        'Start your TikTok LIVE, connect the room in BYLiveParty and play.'
      ],
      req: ['A 64-bit Windows PC that runs the game', 'The Steam version of PC Store Together, installed on that PC', 'A BYLiveParty account, with access managed inside the app', 'A TikTok account that can go LIVE'],
      faq: [
        ['What does the * after an event name mean?', 'The event is still experimental, for example the shoplifter or the dancing customer. Test it with your own save before you use it on a stream.'],
        ['Do cash and level changes affect my real save?', 'Yes. Events change the shop you are playing. If you don’t want to risk your main save, start a separate one for streaming.'],
        ['Does it work in co-op?', 'Try it with your friends before you stream. We suggest that the streamer, with BYLiveParty installed, opens the shop and tests every event you plan to use.']
      ]
    }
  },
  {
    slug: 'super-jaidee', mini: true, name: 'ซูเปอร์ใจดี', nameEn: 'Super Jai Dee', img: '/media/mini/super-cover.webp', w: 600, h: 900,
    th: {
      title: 'ซูเปอร์ใจดี มินิเกมไลฟ์ TikTok ให้คนดูแกล้งคุณ | BYLiveParty',
      desc: 'มินิเกมไลฟ์ TikTok ที่คุณต้องถูร้านให้สะอาด ส่วนคนดูส่งของขวัญมาเทขยะ ปล่อยแมลงสาบ หรือส่งหุ่นมาช่วย อยู่ในโปรแกรม BYLiveParty ไม่ต้องซื้อเกมเพิ่ม',
      h1: 'ซูเปอร์ใจดี: คนดูแกล้ง เราก็ต้องถู!',
      lead: 'ขับเครื่องขัดพื้นล้างซูเปอร์มาร์เก็ตให้สะอาด ระหว่างที่คนดู TikTok LIVE ส่งของขวัญมาทำร้านเลอะ หรือส่งตัวช่วยมาให้',
      imgAlt: 'ภาพปกมินิเกมซูเปอร์ใจดี',
      what: [
        ['แกล้งผู้เล่น', 'เทขยะ หมาเลอะโคลน น้ำแดงหก เปลือกกล้วย ฝูงแมลงสาบ หนูขโมยขนม หรือไฟดับ'],
        ['แกล้งหนัก', 'ฝนขยะทั้งร้าน แผ่นดินไหว รถดูดส้วม หรือขยะจากอวกาศ'],
        ['ช่วยผู้เล่น', 'หุ่นช่วยล้าง พนักงานช่วยถู รถกวาดอัตโนมัติ สึนามิฟอง หรือหลุมดำดูดขยะ'],
        ['ลุ้น', 'กงล้อสุ่ม และสุ่มบวกหรือลบวิน']
      ],
      gifts: [
        ['ของขวัญชิ้นเล็ก เช่น กุหลาบ', 'มีขยะเพิ่มนิดหน่อย', 'แกล้งได้บ่อย คนดูใหม่กล้าลอง'],
        ['ของขวัญระดับกลาง', 'หมาเลอะโคลนวิ่งเข้าร้าน', 'ป่วนตอนพื้นใกล้สะอาด'],
        ['ของขวัญชิ้นใหญ่', 'ฝนขยะทั้งร้าน', 'ช่วงที่ทั้งห้องลุ้นพร้อมกัน'],
        ['ของขวัญสายช่วย', 'หุ่นช่วยล้างหรือสึนามิฟอง', 'คนดูที่อยากให้คุณชนะ'],
        ['ไลก์ครบยอดที่ตั้งไว้', 'กงล้อสุ่ม', 'ให้คนที่ไม่ส่งของขวัญมีส่วนร่วม']
      ],
      faq: [['บังคับเกมยังไง?', 'กด W A S D หรือปุ่มลูกศรเพื่อขับ หรือกดเมาส์ค้างแล้วลาก ถ้าอยากคุยกับคนดู มีโหมดออโต้ให้เครื่องขับเอง']]
    },
    en: {
      title: 'Super Jai Dee: TikTok LIVE Mini Game for PC | BYLiveParty',
      desc: 'A TikTok LIVE mini game: you clean a supermarket while viewers send gifts to dump trash, release cockroaches or send a helper robot. Included in the app.',
      h1: 'Super Jai Dee: viewers make the mess, you clean it up',
      lead: 'Drive a floor scrubber through a supermarket and get it clean, while TikTok LIVE viewers send gifts that dirty the shop or send you help.',
      imgAlt: 'Super Jai Dee mini game cover',
      what: [
        ['Prank the player', 'Dump trash, send a muddy dog, spill red soda, drop banana peels, release cockroaches or a snack-stealing rat, or cut the lights.'],
        ['Bigger pranks', 'Trash rain over the whole shop, an earthquake, a sewage truck or trash from space.'],
        ['Help the player', 'A cleaning robot, staff who mop, an automatic sweeper, a foam tsunami or a black hole that swallows trash.'],
        ['Luck', 'A random wheel, and events that add or take away a win.']
      ],
      gifts: [
        ['A small gift, such as a Rose', 'A little more trash', 'Frequent pranks that new viewers dare to try'],
        ['A mid-sized gift', 'A muddy dog runs in', 'Trouble when the floor is nearly clean'],
        ['A big gift', 'Trash rains over the whole shop', 'A moment the whole room waits for'],
        ['A “helper” gift', 'A cleaning robot or a foam tsunami', 'Viewers who want you to win'],
        ['A like goal', 'The random wheel spins', 'Viewers who don’t send gifts']
      ],
      faq: [['How do I control it?', 'Use W A S D or the arrow keys, or hold the mouse button and drag. There is also an auto mode, so you can talk to viewers.']]
    }
  },
  {
    slug: 'mooping-jaidee', mini: true, name: 'หมูปิ้งใจดี', nameEn: 'Moo Ping Jai Dee', img: '/media/mini/moo-cover.webp', w: 600, h: 900,
    th: {
      title: 'หมูปิ้งใจดี มินิเกมไลฟ์ TikTok ให้คนดูสั่งหมูปิ้ง | BYLiveParty',
      desc: 'มินิเกมไลฟ์ TikTok เปิดร้านหมูปิ้ง คนดูส่งของขวัญมาสั่งหมู ช่วยปิ้ง หรือส่งหมาคาบหมู UFO และหมูยักษ์มาป่วน อยู่ในโปรแกรม BYLiveParty',
      h1: 'หมูปิ้งใจดี: คนดูสั่ง เราก็ต้องปิ้ง!',
      lead: 'เปิดร้านหมูปิ้งกลางไลฟ์ คนดู TikTok ส่งของขวัญมาสั่งหมูได้จริง คุณต้องปิ้ง พลิก และเสิร์ฟให้ทัน ก่อนที่คนดูอีกกลุ่มจะส่งอะไรมาป่วนเตา',
      imgAlt: 'ภาพปกมินิเกมหมูปิ้งใจดี',
      what: [
        ['สั่งของ', 'สั่งหมูปิ้ง 10 หรือ 100 ไม้ ข้าวเหนียว ชุดหมูกับข้าว หรือเหมาหมดเตา'],
        ['แกล้งร้าน', 'ฝนตก ไฟอ่อน หมาคาบหมู หมูดิบวิ่งหนี หนูขโมยข้าวเหนียว หรือลูกค้าจ่ายแบงก์ปลอม'],
        ['ป่วนระดับใหญ่', 'ลิงบุกตลาด ลูกค้า 30 คนบุก เตาระเบิด UFO ดูดหมู หรือหมูยักษ์มาทวงหมูคืน'],
        ['ช่วยร้าน', 'ลูกมือมาช่วยปิ้ง เตาเสริม เตาทองคำ มือยักษ์พลิกทั้งเตา หรือหมูสุกทั้งเตา']
      ],
      gifts: [
        ['ของขวัญชิ้นเล็ก เช่น กุหลาบ', 'สั่งหมูปิ้ง 10 ไม้', 'คนดูเห็นออเดอร์ของตัวเองทันที'],
        ['ของขวัญระดับกลาง', 'หมาคาบหมู', 'ป่วนตอนออเดอร์กำลังแน่น'],
        ['ของขวัญชิ้นใหญ่', 'หมูยักษ์มาทวงหมูคืน', 'ช่วงไคลแมกซ์ของไลฟ์'],
        ['ของขวัญสายช่วย', 'หมูสุกทั้งเตา', 'คนดูที่อยากให้ขายทัน'],
        ['ไลก์ครบยอดที่ตั้งไว้', 'สั่งหมูปิ้งเพิ่ม', 'ให้คนที่ไม่ส่งของขวัญได้สั่งด้วย']
      ],
      faq: [['ต้องคอยพลิกหมูเองตลอดไหม?', 'ไม่ต้องครับ มีปุ่มออโต้ให้เกมปิ้งเองตอนคุยกับคนดู ถ้าเล่นเอง แค่เลื่อนเมาส์ผ่านไม้ก็พลิกได้']]
    },
    en: {
      title: 'Moo Ping Jai Dee: TikTok LIVE Pork Stall Mini Game | BYLiveParty',
      desc: 'Run a Thai grilled pork stall on TikTok LIVE. Viewers send gifts to order skewers, help you grill, or send a hungry dog, a UFO or a giant pig.',
      h1: 'Moo Ping Jai Dee: viewers order, you grill',
      lead: 'Open a Thai grilled pork stall in the middle of your LIVE. TikTok viewers order skewers with gifts, and you grill, flip and serve them while other viewers cause trouble.',
      imgAlt: 'Moo Ping Jai Dee mini game cover',
      what: [
        ['Place an order', '10 or 100 pork skewers, sticky rice, a pork and rice set, or everything on the grill.'],
        ['Prank the stall', 'Rain, a weak fire, a dog that steals pork, raw pork that runs away, a rice-stealing rat or a customer with fake money.'],
        ['Bigger trouble', 'A monkey raid, 30 customers at once, an exploding grill, a UFO that sucks up the pork, or a giant pig that wants it back.'],
        ['Help the stall', 'A helper at the grill, an extra or golden grill, a giant hand that flips everything, or a whole grill cooked at once.']
      ],
      gifts: [
        ['A small gift, such as a Rose', 'An order for 10 skewers', 'Viewers see their own order right away'],
        ['A mid-sized gift', 'A dog steals pork', 'Trouble when orders pile up'],
        ['A big gift', 'A giant pig wants its pork back', 'The high point of the stream'],
        ['A “helper” gift', 'Everything on the grill is cooked', 'Viewers who want you to keep up'],
        ['A like goal', 'More skewers are ordered', 'Viewers who don’t send gifts can order too']
      ],
      faq: [['Do I have to flip every skewer myself?', 'No. An auto button grills for you while you talk to viewers. If you play yourself, just move the mouse over a skewer to flip it.']]
    }
  },
  {
    slug: 'rice-jaidee', mini: true, isNew: true, name: 'ทำนาใจดี', nameEn: 'Tham Na Jai Dee', img: '/media/mini/rice-cover.webp', w: 600, h: 900,
    th: {
      title: 'ทำนาใจดี มินิเกมไลฟ์ TikTok ปลูกข้าวให้ครบ 300 กอ | BYLiveParty',
      desc: 'มินิเกมไลฟ์ TikTok ดำนาให้ครบ 300 กอ คนดูส่งของขวัญมาช่วยปลูก หรือปล่อยเป็ด ฝูงควาย และ UFO มาป่วนนา อยู่ในโปรแกรม BYLiveParty',
      h1: 'ทำนาใจดี: คนดูแกล้ง เราก็ต้องปลูก!',
      lead: 'ดำนาให้ครบ 300 กอ แล้วรักษานาไว้จนนับถอยหลังจบถึงจะได้ 1 วิน คนดู TikTok LIVE ส่งของขวัญมาช่วยปลูกก็ได้ หรือจะส่งฝูงควายมาถล่มนาก็ได้',
      imgAlt: 'ภาพปกมินิเกมทำนาใจดี',
      what: [
        ['แกล้งชาวนา', 'เป็ดถอนกล้า ควายหลุด โคลนดูด หรือลื่นล้ม'],
        ['ป่วนระดับใหญ่', 'ฝูงควายถล่ม พายุหมุน ตั๊กแตนบุก เครื่องบินรบยิงจรวด UFO ดูดข้าว หรืออุกกาบาตตกใส่นา'],
        ['ช่วยชาวนา', 'คนดูมาช่วยดำ รถไถมาปลูก กล้าทองคำ หมาเฝ้านา หรือทัพชาวนา 8 คน'],
        ['ลุ้น', 'วงล้อชาวนา บั้งไฟเสี่ยงทาย และเซียมซี']
      ],
      gifts: [
        ['ของขวัญชิ้นเล็ก เช่น กุหลาบ', 'ช่วยดำข้าวให้', 'คนดูใหม่ช่วยได้ทันที'],
        ['ของขวัญระดับกลาง', 'ควายหลุดเข้านา', 'ป่วนตอนใกล้ครบ 300 กอ'],
        ['ของขวัญชิ้นใหญ่', 'อุกกาบาตตกใส่นา', 'ช่วงที่ทั้งห้องลุ้นพร้อมกัน'],
        ['ของขวัญสายช่วย', 'ทัพชาวนาวิ่งมาช่วย 8 คน', 'คนดูที่อยากให้คุณได้วิน'],
        ['ไลก์ครบยอดที่ตั้งไว้', 'วงล้อชาวนา', 'ให้คนที่ไม่ส่งของขวัญมีส่วนร่วม']
      ],
      faq: [['เปิดโปรแกรมแล้วไม่เจอเกมนี้?', 'เกมนี้มาใน BYLiveParty 0.7.2 ตัวติดตั้งบนเว็บยังเป็นรุ่นก่อนหน้า ให้เปิดโปรแกรมแล้วกดอัปเดตก่อน เกมจะขึ้นในหมวดมินิเกม'], ['เล่นเองตลอดไหวไหม?', 'มีโหมดปลูกออโต้ (ปุ่ม F) และโหมดเล่นเองทั้งหมด (ปุ่ม B) ให้เกมปลูกไปตอนคุยกับคนดู']]
    },
    en: {
      title: 'Tham Na Jai Dee: TikTok LIVE Rice Farming Mini Game | BYLiveParty',
      desc: 'Plant 300 clumps of rice on TikTok LIVE while viewers send gifts to help, or send ducks, a buffalo herd and a UFO into your field. Included in the app.',
      h1: 'Tham Na Jai Dee: plant the rice, survive the viewers',
      lead: 'Plant 300 clumps of rice, then protect the field until the countdown ends to score a win. TikTok LIVE viewers can send gifts to help you plant, or send a buffalo herd through your work.',
      imgAlt: 'Tham Na Jai Dee mini game cover',
      what: [
        ['Prank the farmer', 'Ducks that pull up seedlings, a runaway buffalo, sticky mud or a slip in the field.'],
        ['Bigger trouble', 'A buffalo herd, a whirlwind, locusts, a fighter jet with rockets, a UFO that sucks up rice, or a meteor.'],
        ['Help the farmer', 'Viewers who plant with you, a planting tractor, golden seedlings, a guard dog or a team of 8 farmers.'],
        ['Luck', 'A farmer’s wheel, a fortune rocket and fortune sticks.']
      ],
      gifts: [
        ['A small gift, such as a Rose', 'Some rice is planted for you', 'New viewers can help right away'],
        ['A mid-sized gift', 'A buffalo gets loose', 'Trouble when you are close to 300'],
        ['A big gift', 'A meteor hits the field', 'A moment the whole room waits for'],
        ['A “helper” gift', 'A team of 8 farmers runs in', 'Viewers who want you to win'],
        ['A like goal', 'The farmer’s wheel spins', 'Viewers who don’t send gifts']
      ],
      faq: [['I can’t find this game in the app', 'It arrived in BYLiveParty 0.7.2. The installer on this website is still the version before that, so open the app and update it first. The game then appears under mini games.'], ['Do I have to plant everything myself?', 'No. Press F for auto planting, or B to let the game play by itself while you talk to viewers.']]
    }
  },
  {
    "slug": "dead-by-daylight",
    "name": "Dead by Daylight",
    "img": "/media/dbd-hero.jpg",
    "w": 1102,
    "h": 620,
    "th": {
      "title": "Dead by Daylight ให้คนดู TikTok LIVE สั่งย่อ สุ่ม Perk | BYLiveParty",
      "desc": "ให้คนดู TikTok LIVE ส่งของขวัญสั่งย่อ หมุนวงล้อ สุ่ม Perk หรือล็อกปุ่มเดินใน Dead by Daylight โดยไม่ต้องลงม็อด พร้อมวิธีใส่จอใน TikTok LIVE Studio",
      "h1": "Dead by Daylight: ให้คนดู TikTok LIVE สั่งย่อและสุ่ม Perk",
      "lead": "BYLiveParty เปลี่ยนของขวัญจากไลฟ์ TikTok เป็นภารกิจระหว่างเล่น Dead by Daylight คนดูส่งของขวัญแล้วคำสั่งขึ้นบนจอไลฟ์ คุณต้องทำตาม โดยไม่ต้องลงม็อดหรือแก้ไฟล์เกม",
      "imgAlt": "ภาพจากเกม Dead by Daylight",
      "th2": "เกิดอะไรบนไลฟ์",
      "what": [
        [
          "สั่งย่อ",
          "ของขวัญเพิ่มจำนวนครั้งที่ต้องกดย่อเข้าคิว โปรแกรมนับการกดปุ่มย่อให้เอง และมีอันดับคนส่ง"
        ],
        [
          "วงล้อ",
          "หมุนวงล้อสุ่มจำนวนย่อ ตั้งช่องและโอกาสออกเองได้"
        ],
        [
          "สุ่ม Perk",
          "สุ่ม Perk 4 ช่องจากรายการที่คุณเลือกไว้ แล้วคุณเอาไปใส่เล่นเกมถัดไป กดชื่อเพื่อคัดลอกไปค้นในเกม"
        ],
        [
          "ล็อกปุ่มเดิน",
          "ล็อก W A S D ตามจำนวนวินาที หรือเลือกแค่โชว์นับถอยหลังโดยไม่ล็อกจริง และปลดล็อกได้ทันที"
        ]
      ],
      "gifts": [
        [
          "ของขวัญชิ้นเล็ก เช่น กุหลาบ",
          "เพิ่มย่อเข้าคิว",
          "คนดูใหม่เห็นผลทันที"
        ],
        [
          "ของขวัญระดับกลาง",
          "หมุนวงล้อ",
          "ลุ้นว่าจะโดนกี่ครั้ง"
        ],
        [
          "ของขวัญชิ้นใหญ่",
          "สุ่ม Perk 4 ช่อง",
          "เปลี่ยนวิธีเล่นทั้งเกมถัดไป"
        ],
        [
          "ของขวัญสายช่วย",
          "ลดคิวย่อ",
          "คนดูที่อยากช่วยคุณ"
        ]
      ],
      "setup": [
        "ดาวน์โหลดและติดตั้ง BYLiveParty เปิดโปรแกรมแล้วกดอัปเดตให้เป็นรุ่นล่าสุด",
        "เลือก Dead by Daylight ในคลังเกม ไม่ต้องติดตั้งม็อด แล้วตั้งของขวัญ",
        "กดคัดลอกลิงก์จอไลฟ์ แล้ววางใน TikTok LIVE Studio แบบแหล่งลิงก์ ตั้ง W 1840 × H 1035",
        "กดหมุนขวา 90° หนึ่งครั้ง ขยายให้เต็มจอ แล้วกดทดสอบขึ้นจอ",
        "เปิด TikTok LIVE เชื่อมห้องไลฟ์ใน BYLiveParty แล้วเริ่มเล่น"
      ],
      "req": [
        "Windows 64 บิต",
        "เกม Dead by Daylight ในเครื่อง",
        "TikTok LIVE Studio สำหรับใส่จอขึ้นไลฟ์",
        "บัญชี BYLiveParty และสิทธิ์ใช้งานที่จัดการในโปรแกรม",
        "บัญชี TikTok ที่เปิดไลฟ์ได้"
      ],
      "faq": [
        [
          "ต้องลงม็อดไหม จะโดนแบนไหม?",
          "ไม่ต้องลงม็อดและไม่แก้ไฟล์เกม แต่ถ้าเปิดการล็อกปุ่มเดินจริง โปรแกรมจะกั้นปุ่มก่อนถึงเกม จึงรับรองไม่ได้ว่าระบบกันโกงของเกมจะไม่ว่าอะไร ถ้ากังวลให้เลือกแค่โชว์นับถอยหลัง"
        ],
        [
          "คนดูจะเห็นอะไรบนไลฟ์?",
          "คิวย่อ วงล้อ การ์ด Perk อันดับคนส่ง และเมนูของขวัญ คุณจัดตำแหน่ง ขนาด และธีมเองได้ ทั้งแนวตั้งและแนวนอน"
        ],
        [
          "เปิดโปรแกรมแล้วไม่เจอเกมนี้?",
          "ตัวติดตั้งบนเว็บยังเป็นรุ่นก่อนหน้า ให้เปิดโปรแกรมแล้วกดอัปเดตก่อน เกมจะขึ้นในคลังเกม"
        ]
      ]
    },
    "en": {
      "title": "Dead by Daylight TikTok LIVE Gift Challenges | BYLiveParty",
      "desc": "TikTok LIVE gifts queue crouches, spin a wheel, draw random perks or lock your movement keys in Dead by Daylight. No mod to install.",
      "h1": "Dead by Daylight: let TikTok LIVE viewers set the challenges",
      "lead": "BYLiveParty turns TikTok LIVE gifts into challenges while you play Dead by Daylight. A viewer sends a gift, the task appears on your stream and you do it. No mod to install and no game files changed.",
      "imgAlt": "Dead by Daylight screenshot",
      "th2": "What happens on the stream",
      "what": [
        [
          "Crouch queue",
          "Gifts add crouches you have to perform. The app counts your crouch key and ranks the senders."
        ],
        [
          "Wheel",
          "Spin for a number of crouches. You set the slices and how often each one comes up."
        ],
        [
          "Random perks",
          "Draw four perk slots from the perks you allow, then equip them in your next match. Click a name to copy it."
        ],
        [
          "Movement lock",
          "Lock W A S D for a few seconds, or only show a countdown. You can unlock at once."
        ]
      ],
      "gifts": [
        [
          "A small gift, such as a Rose",
          "Crouches are added to the queue",
          "New viewers see the result right away"
        ],
        [
          "A mid-sized gift",
          "The wheel spins",
          "Suspense over how many you get"
        ],
        [
          "A big gift",
          "Four random perk slots",
          "Changes how you play the next match"
        ],
        [
          "A “helper” gift",
          "The crouch queue gets shorter",
          "Viewers who want to help you"
        ]
      ],
      "setup": [
        "Download and install BYLiveParty, open it and update to the latest version.",
        "Choose Dead by Daylight in the library. There is no mod to install. Set up your gifts.",
        "Copy the LIVE screen link and add it in TikTok LIVE Studio as a link source, W 1840 × H 1035.",
        "Rotate it 90° to the right once, stretch it to fill the screen and run a test.",
        "Start your TikTok LIVE, connect the room in BYLiveParty and play."
      ],
      "req": [
        "A 64-bit Windows PC",
        "Dead by Daylight installed on that PC",
        "TikTok LIVE Studio to put the screen on your stream",
        "A BYLiveParty account, with access managed inside the app",
        "A TikTok account that can go LIVE"
      ],
      "faq": [
        [
          "Do I need a mod? Can I get banned?",
          "There is no mod and no game file is changed. If you turn on the real movement lock, the app blocks the keys before they reach the game, so we cannot promise the game’s anti-cheat will accept it. If in doubt, show the countdown only."
        ],
        [
          "What do viewers see?",
          "The crouch queue, wheel, perk cards, sender ranking and a gift menu. You choose position, size and theme, in portrait or landscape."
        ],
        [
          "I can’t find this game in the app",
          "The installer on this website is an earlier version. Open the app and update it first, and the game appears in the library."
        ]
      ]
    }
  },
  {
    "slug": "repo",
    "name": "R.E.P.O.",
    "img": "/media/repo-hero.jpg",
    "w": 1102,
    "h": 620,
    "th": {
      "title": "R.E.P.O. ให้คนดู TikTok LIVE เรียกมอนสเตอร์แกล้งคุณ | BYLiveParty",
      "desc": "ต่อ TikTok LIVE กับเกม R.E.P.O. ให้คนดูส่งของขวัญเรียกมอนสเตอร์ เสกของ สุ่มวงล้อ หรือส่งหุ่นมาช่วยและป่วน พร้อมวิธีติดตั้งม็อดในโปรแกรม",
      "h1": "R.E.P.O.: ให้คนดู TikTok LIVE ส่งของขวัญแกล้งคุณ",
      "lead": "BYLiveParty เชื่อมไลฟ์ TikTok กับ R.E.P.O. บน Windows คนดูเรียกมอนสเตอร์ที่มีชื่อและรูปของตัวเองอยู่เหนือหัว เสกของ หรือส่งหุ่นมาช่วยและป่วนได้",
      "imgAlt": "ภาพจากเกม R.E.P.O.",
      "what": [
        [
          "เรียกมอนสเตอร์",
          "เลือกตัวเองหรือสุ่มตามระดับ 3 ระดับ มีชื่อ รูปคนส่ง และหลอดเลือดเหนือหัว"
        ],
        [
          "แกล้งผู้เล่น",
          "ล้มกลิ้ง ลมพัดปลิว ไฟดับ เดินช้าเหมือนเต่า ฝนเป็ดยาง วาร์ปไปที่สุ่ม ของในมือพัง หรือระเบิดหล่นข้างตัว"
        ],
        [
          "ช่วยผู้เล่น",
          "เติมเลือด วิ่งไม่เหนื่อย ของไม่แตก ผีหยุดนิ่ง วาร์ปกลับรถ หรืออมตะ 15 วินาที"
        ],
        [
          "หุ่นจากคนดู",
          "หุ่นขโมยของ กอดไม่ปล่อย ถือระเบิด บอดี้การ์ด ปากมาก ขนของ หมอ และหุ่นสองหน้า"
        ],
        [
          "เสกของ",
          "ไอเทมและของมีค่าในเกม เลือกเองหรือสุ่มด้วยวงล้อและการ์ด"
        ]
      ],
      "gifts": [
        [
          "ของขวัญชิ้นเล็ก เช่น กุหลาบ",
          "ฝนเป็ดยาง หรือสุ่มของขายราคาถูก",
          "ป่วนได้บ่อยโดยไม่หนักเกินไป"
        ],
        [
          "ของขวัญระดับกลาง",
          "หุ่นขโมยของมาป่วน",
          "ต้องวิ่งไล่เอาของคืน"
        ],
        [
          "ของขวัญชิ้นใหญ่",
          "สุ่มมอนสเตอร์ระดับ 3",
          "ช่วงที่ทั้งห้องลุ้นพร้อมกัน"
        ],
        [
          "ของขวัญสายช่วย",
          "หุ่นบอดี้การ์ดหรือหุ่นหมอ",
          "คนดูที่อยากให้รอด"
        ],
        [
          "ไลก์ครบยอดที่ตั้งไว้",
          "สุ่มไอเทม",
          "ให้คนที่ไม่ส่งของขวัญมีส่วนร่วม"
        ]
      ],
      "setup": [
        "ดาวน์โหลดและติดตั้ง BYLiveParty เปิดโปรแกรมแล้วกดอัปเดตให้เป็นรุ่นล่าสุด",
        "ปิดเกมก่อน เลือก R.E.P.O. ในคลังเกม แล้วกดติดตั้งม็อด ไฟล์อยู่ในโปรแกรมครบแล้ว",
        "จับคู่ของขวัญ ไลก์ การติดตาม หรือการเข้าห้องกับเหตุการณ์",
        "เปิดเกม เล่นคนเดียวหรือสร้างห้อง เข้าด่าน แล้วกดทดสอบทีละรายการ",
        "เปิด TikTok LIVE เชื่อมห้องไลฟ์ใน BYLiveParty แล้วเริ่มเล่น"
      ],
      "req": [
        "Windows 64 บิต ที่เปิดเกมได้",
        "R.E.P.O. เวอร์ชัน Steam ที่ติดตั้งในเครื่อง",
        "ถ้าเล่นกับเพื่อน เครื่องที่ลง BYLiveParty ต้องเป็นเจ้าของห้อง",
        "บัญชี BYLiveParty และสิทธิ์ใช้งานที่จัดการในโปรแกรม",
        "บัญชี TikTok ที่เปิดไลฟ์ได้"
      ],
      "faq": [
        [
          "มีภาพบนจอไลฟ์ให้คนดูไหม?",
          "มีครับ แจ้งเตือนว่าใครส่งอะไร และตารางบอกว่าของขวัญไหนทำอะไร คัดลอกลิงก์ไปวางใน TikTok LIVE Studio"
        ],
        [
          "ม็อดลบเซฟหรือม็อดอื่นไหม?",
          "ไม่ครับ การติดตั้งและถอนแตะเฉพาะไฟล์ของ BYLiveParty ถ้าเกมมีตัวโหลดม็อดของโปรแกรมอื่นอยู่ ระบบจะไม่เขียนทับ"
        ],
        [
          "เปิดโปรแกรมแล้วไม่เจอเกมนี้?",
          "ตัวติดตั้งบนเว็บยังเป็นรุ่นก่อนหน้า ให้เปิดโปรแกรมแล้วกดอัปเดตก่อน เกมจะขึ้นในคลังเกม"
        ]
      ]
    },
    "en": {
      "title": "R.E.P.O. TikTok LIVE Gifts: Spawn Monsters | BYLiveParty",
      "desc": "Connect TikTok LIVE to R.E.P.O. so viewers’ gifts spawn monsters, drop items, spin a wheel or send robots to help or cause trouble. Setup steps and FAQ.",
      "h1": "R.E.P.O.: let TikTok LIVE viewers prank you with gifts",
      "lead": "BYLiveParty connects your TikTok LIVE to R.E.P.O. on Windows. Viewers summon monsters that carry their name and picture, drop items, or send robots to help you or cause trouble.",
      "imgAlt": "R.E.P.O. screenshot",
      "what": [
        [
          "Summon monsters",
          "Pick one or draw by three levels, with the sender’s name, picture and a health bar above it."
        ],
        [
          "Prank the player",
          "Trip, get blown away, lights out, turtle speed, rubber duck rain, a random warp, a broken item or a bomb at your feet."
        ],
        [
          "Help the player",
          "Health, endless sprint, unbreakable loot, frozen monsters, a warp back to the truck or 15 seconds of invincibility."
        ],
        [
          "Viewer robots",
          "A thief, a hugger, a bomber, a bodyguard, a chatterbox, a porter, a doctor and a two-faced robot."
        ],
        [
          "Spawn things",
          "Items and valuables from the game, chosen or drawn with a wheel or cards."
        ]
      ],
      "gifts": [
        [
          "A small gift, such as a Rose",
          "Rubber duck rain or a cheap random valuable",
          "Frequent chaos that stays manageable"
        ],
        [
          "A mid-sized gift",
          "The thief robot shows up",
          "You have to chase it for your loot"
        ],
        [
          "A big gift",
          "A random level 3 monster",
          "A moment the whole room waits for"
        ],
        [
          "A “helper” gift",
          "The bodyguard or doctor robot",
          "Viewers who want you to survive"
        ],
        [
          "A like goal",
          "A random item",
          "Viewers who don’t send gifts"
        ]
      ],
      "setup": [
        "Download and install BYLiveParty, open it and update to the latest version.",
        "Close the game. Choose R.E.P.O. in the library and install the mod. The files are already in the app.",
        "Pair gifts, like goals, follows or viewer joins with events.",
        "Start the game, play solo or host a room, enter a level and test each event.",
        "Start your TikTok LIVE, connect the room in BYLiveParty and play."
      ],
      "req": [
        "A 64-bit Windows PC that runs the game",
        "The Steam version of R.E.P.O., installed on that PC",
        "In co-op, the PC with BYLiveParty must host the room",
        "A BYLiveParty account, with access managed inside the app",
        "A TikTok account that can go LIVE"
      ],
      "faq": [
        [
          "Is there anything on screen for viewers?",
          "Yes. Gift notices showing who sent what, and a table of what each gift does. Copy the link into TikTok LIVE Studio."
        ],
        [
          "Does the mod touch my saves or other mods?",
          "No. Install and remove only change BYLiveParty files. If another program’s mod loader is already there, it is not overwritten."
        ],
        [
          "I can’t find this game in the app",
          "The installer on this website is an earlier version. Open the app and update it first, and the game appears in the library."
        ]
      ]
    }
  },
  {
    "slug": "rubber-jaidee",
    "mini": true,
    
    "name": "กรีดยาง",
    "nameEn": "Rubber Tapping",
    "img": "/media/mini/rubber-cover.jpg",
    "w": 600,
    "h": 900,
    "th": {
      "title": "กรีดยาง มินิเกมไลฟ์ TikTok สวนยางกลางคืน | BYLiveParty",
      "desc": "มินิเกมไลฟ์ TikTok กรีดยางกลางคืน คนดูส่งของขวัญมาช่วยกรีด หรือปล่อยหมูป่า ยางรถยักษ์ และอุกกาบาตมาป่วน เล่นได้แล้วใน BYLiveParty",
      "h1": "กรีดยาง: คนดูแกล้ง เราก็ต้องกรีด!",
      "lead": "ถือมีดกรีดยางเข้าสวนตอนกลางคืน กรีดครบ 30 ต้นได้ 1 วิน คนดู TikTok LIVE ส่งของขวัญมาช่วยหรือมาป่วนได้ เล่นได้แล้วในโปรแกรม BYLiveParty รุ่น 0.7.9 ขึ้นไป",
      "imgAlt": "ภาพจากมินิเกมกรีดยาง",
      "what": [
        [
          "แกล้งคนกรีด",
          "โจรขโมยน้ำยาง หมูป่า งู ลิงปาถ้วย ฝูงแตน หรือยางรถยักษ์กลิ้งมา"
        ],
        [
          "ป่วนระดับใหญ่",
          "ช้างป่า พายุ ฟ้าผ่า ทอร์นาโด ยักษ์น้ำยาง หรือฝนอุกกาบาต"
        ],
        [
          "ช่วยคนกรีด",
          "ลูกมือช่วยกรีด มีดคม หมาเฝ้าสวน ต้นยางทองคำ หรือทีมช่วย 8 คน"
        ],
        [
          "ลุ้น",
          "วงล้อเสี่ยงดวง"
        ]
      ],
      "gifts": [
        [
          "ของขวัญชิ้นเล็ก เช่น กุหลาบ",
          "ปลูกต้นยางเพิ่มให้ต้องกรีด",
          "คนดูเห็นชื่อตัวเองบนต้น"
        ],
        [
          "ของขวัญระดับกลาง",
          "หมูป่าบุกสวน",
          "ป่วนตอนใกล้ครบ"
        ],
        [
          "ของขวัญชิ้นใหญ่",
          "ฝนอุกกาบาต",
          "ช่วงที่ทั้งห้องลุ้นพร้อมกัน"
        ],
        [
          "ของขวัญสายช่วย",
          "มีดยักษ์ฟันทีละหลายต้น",
          "คนดูที่อยากให้คุณได้วิน"
        ]
      ],
      "faq": [
        [
          "ไม่เห็นเกมนี้ในโปรแกรม?",
          "อัปเดตโปรแกรมเป็นรุ่น 0.7.9 ขึ้นไป แล้วเปิดหมวดมินิเกม"
        ],
        [
          "บังคับเกมยังไง?",
          "เดินด้วย W A S D กดเมาส์ค้างเพื่อกรีด และกด Space ใช้มีดยักษ์"
        ]
      ]
    },
    "en": {
      "title": "Rubber Tapping: TikTok LIVE Mini Game | BYLiveParty",
      "desc": "A TikTok LIVE mini game set in a Thai rubber plantation at night. Viewers send gifts to help you tap or to send boars, giant tyres and meteors. Play it in BYLiveParty.",
      "h1": "Rubber Tapping: viewers prank, you tap",
      "lead": "Walk into a Thai rubber plantation at night. Tap 30 trees to score a win while TikTok LIVE viewers send gifts to help or cause trouble. It is in the BYLiveParty app from version 0.7.9.",
      "imgAlt": "Rubber tapping mini game screenshot",
      "what": [
        [
          "Prank the tapper",
          "A latex thief, a wild boar, a snake, a cup-throwing monkey, hornets or a giant rolling tyre."
        ],
        [
          "Bigger trouble",
          "A wild elephant, a storm, lightning, a tornado, a latex giant or a meteor shower."
        ],
        [
          "Help the tapper",
          "A helper, a sharp knife, a guard dog, golden trees or a team of eight."
        ],
        [
          "Luck",
          "A wheel of fortune."
        ]
      ],
      "gifts": [
        [
          "A small gift, such as a Rose",
          "More trees are planted for you to tap",
          "Viewers see their name on the tree"
        ],
        [
          "A mid-sized gift",
          "A wild boar charges in",
          "Trouble when you are nearly done"
        ],
        [
          "A big gift",
          "A meteor shower",
          "A moment the whole room waits for"
        ],
        [
          "A “helper” gift",
          "A giant knife cuts several trees at once",
          "Viewers who want you to win"
        ]
      ],
      "faq": [
        [
          "I cannot find this game in the app.",
          "Update the app to version 0.7.9 or later, then open the mini games."
        ],
        [
          "How do I control it?",
          "Walk with W A S D, hold the mouse button to tap and press Space for the giant knife."
        ]
      ]
    }
  },
  {
    "slug": "beachhead",
    "name": "BeachHead",
    "img": "/media/beachhead-hero.jpg",
    "clip": { "src": "/media/video/beachhead-720.mp4", "poster": "/media/mini/beachhead-poster.jpg" },
    "w": 1102,
    "h": 620,
    "th": {
      "title": "BeachHead ให้คนดู TikTok LIVE ส่งกองทัพบุกหาด | BYLiveParty",
      "desc": "ต่อ TikTok LIVE กับเกม BeachHead ให้คนดูส่งของขวัญเรียกทหาร รถถัง เครื่องบิน B-52 หรือส่งมิสไซล์และกองหนุนมาช่วยยิง พร้อมวิธีติดตั้งม็อด",
      "h1": "BeachHead: ให้คนดู TikTok LIVE ส่งกองทัพบุกฐานคุณ",
      "lead": "BYLiveParty เชื่อมไลฟ์ TikTok กับ BeachHead บน Windows คุณประจำป้อมปืนป้องกันฐาน ส่วนคนดูส่งของขวัญเรียกศัตรูบุกหาด หรือส่งกองหนุนมาช่วยคุณยิง",
      "imgAlt": "ภาพจากเกม BeachHead",
      "what": [
        [
          "ส่งกองทัพบุก",
          "ทหารราบ พลร่ม หัวหน้าทหาร รถถัง M48 รถเกราะ เรือยกพลขึ้นบก เฮลิคอปเตอร์ เครื่องบินรบ B-52 และกองทัพใหญ่"
        ],
        [
          "แกล้งคนยิง",
          "กระสุนหาย เหลือแค่ปืนพก หมอกหนา หรือกล่องหลอก"
        ],
        [
          "ช่วยยิง",
          "เติมกระสุน ซ่อมฐาน ปืนใหญ่ เครื่องบินทิ้งระเบิด เกราะ กระสุนไม่หมด ปืนกลหมุน แช่แข็งศัตรู หรือล้างหาด"
        ],
        [
          "กองหนุนจากคนดู",
          "ทหาร พลร่ม ทหารยิงจรวด รถถัง เฮลิคอปเตอร์ รถไฟหุ้มเกราะ และมิสไซล์ที่มีชื่อกับรูปคนส่งติดไปด้วย"
        ]
      ],
      "gifts": [
        [
          "ของขวัญชิ้นเล็ก เช่น กุหลาบ",
          "ทหารโผล่จากน้ำ",
          "คนดูใหม่เห็นผลทันที"
        ],
        [
          "ของขวัญระดับกลาง",
          "รถถัง M48 บุก",
          "กดดันช่วงกระสุนใกล้หมด"
        ],
        [
          "ของขวัญชิ้นใหญ่",
          "เครื่องบินทิ้งระเบิด B-52",
          "ช่วงที่ทั้งห้องลุ้นพร้อมกัน"
        ],
        [
          "ของขวัญสายช่วย",
          "รถไฟหุ้มเกราะหรือมิสไซล์จากคนดู",
          "คนดูที่อยากให้ฐานรอด"
        ],
        [
          "ไลก์ครบยอดที่ตั้งไว้",
          "เติมกระสุน",
          "ให้คนที่ไม่ส่งของขวัญมีส่วนร่วม"
        ]
      ],
      "setup": [
        "ดาวน์โหลดและติดตั้ง BYLiveParty เปิดโปรแกรมแล้วกดอัปเดตให้เป็นรุ่นล่าสุด",
        "ปิดเกมก่อน เลือก BeachHead ในคลังเกม แล้วกดติดตั้งม็อด",
        "จับคู่ของขวัญ ไลก์ การติดตาม หรือการเข้าห้องกับเหตุการณ์ และตั้งความยากให้พอดีมือ",
        "เปิดเกม เข้าด่าน แล้วกดทดสอบทีละรายการ",
        "เปิด TikTok LIVE เชื่อมห้องไลฟ์ใน BYLiveParty แล้วเริ่มเล่น"
      ],
      "req": [
        "Windows 64 บิต ที่เปิดเกมได้",
        "BeachHead เวอร์ชัน Steam ที่ติดตั้งในเครื่อง",
        "บัญชี BYLiveParty และสิทธิ์ใช้งานที่จัดการในโปรแกรม",
        "บัญชี TikTok ที่เปิดไลฟ์ได้"
      ],
      "faq": [
        [
          "ของขวัญเยอะจนเล่นไม่ไหว ปรับได้ไหม?",
          "ได้ครับ ในหน้าความยากตั้งจำนวนชีวิต ความแรงที่คุณโดน และเลือดของกองหนุนได้"
        ],
        [
          "ระหว่างใช้ม็อด คะแนนขึ้นออนไลน์ไหม?",
          "ม็อดปิดการส่งคะแนน สถิติ และความคืบหน้าขึ้นออนไลน์ ใช้สำหรับเล่นในไลฟ์"
        ],
        [
          "ใช้ได้ทุกโหมดไหม?",
          "บางเหตุการณ์เกี่ยวกับกระสุนใช้ในโหมด Survival ไม่ได้ เพราะโหมดนั้นกระสุนไม่หมดอยู่แล้ว แนะนำโหมด Arcade"
        ],
        [
          "เปิดโปรแกรมแล้วไม่เจอเกมนี้?",
          "เกมนี้อยู่ใน BYLiveParty 0.8.1 ขึ้นไป ตัวติดตั้งบนเว็บยังเป็นรุ่นก่อนหน้า ให้เปิดโปรแกรมแล้วกดอัปเดตก่อน"
        ]
      ]
    },
    "en": {
      "title": "BeachHead TikTok LIVE Gifts: Send in the Army | BYLiveParty",
      "desc": "Connect TikTok LIVE to BeachHead so viewers’ gifts send soldiers, tanks and B-52 bombers at your base, or missiles and backup to help you. Setup guide.",
      "h1": "BeachHead: let TikTok LIVE viewers storm your base",
      "lead": "BYLiveParty connects your TikTok LIVE to BeachHead on Windows. You man the gun that defends the base while viewers send gifts that land enemies on the beach, or send backup to shoot beside you.",
      "imgAlt": "BeachHead screenshot",
      "what": [
        [
          "Send the army",
          "Infantry, paratroopers, a commander, M48 tanks, armored carriers, landing craft, helicopters, jets, B-52 bombers and a whole army."
        ],
        [
          "Prank the gunner",
          "Lose ammo, fall back to the pistol, thick fog or a fake crate."
        ],
        [
          "Help the gunner",
          "Ammo, base repair, artillery, bombers, a shield, endless ammo, a rotary gun, frozen enemies or a cleared beach."
        ],
        [
          "Backup from viewers",
          "Soldiers, paratroopers, a rocket soldier, a tank, a helicopter, an armored train, and missiles that carry the sender’s name and picture."
        ]
      ],
      "gifts": [
        [
          "A small gift, such as a Rose",
          "Soldiers rise out of the water",
          "New viewers see the result right away"
        ],
        [
          "A mid-sized gift",
          "An M48 tank attacks",
          "Pressure when ammo runs low"
        ],
        [
          "A big gift",
          "A B-52 bombing run",
          "A moment the whole room waits for"
        ],
        [
          "A “helper” gift",
          "An armored train or a viewer’s missile",
          "Viewers who want the base to survive"
        ],
        [
          "A like goal",
          "Your ammo is refilled",
          "Viewers who don’t send gifts"
        ]
      ],
      "setup": [
        "Download and install BYLiveParty, open it and update to the latest version.",
        "Close the game. Choose BeachHead in the library and install the mod.",
        "Pair gifts, like goals, follows or viewer joins with events, and set a difficulty that suits you.",
        "Start the game, enter a level and test each event.",
        "Start your TikTok LIVE, connect the room in BYLiveParty and play."
      ],
      "req": [
        "A 64-bit Windows PC that runs the game",
        "The Steam version of BeachHead, installed on that PC",
        "A BYLiveParty account, with access managed inside the app",
        "A TikTok account that can go LIVE"
      ],
      "faq": [
        [
          "Too many gifts to survive. Can I adjust it?",
          "Yes. The difficulty page sets your number of lives, how much damage you take and the health of your backup."
        ],
        [
          "Are my scores sent online while the mod is on?",
          "No. The mod blocks online scores, statistics and progress. It is meant for playing on stream."
        ],
        [
          "Does every mode work?",
          "Some ammo events do nothing in Survival, which already has endless ammo. Arcade is the best fit."
        ],
        [
          "I can’t find this game in the app",
          "You need BYLiveParty 0.8.1 or later. The installer on this website is an earlier version, so open the app and update it first."
        ]
      ]
    }
  },
  {
    "slug": "shieldwall",
    "name": "Shieldwall",
    "img": "/media/shieldwall-hero.jpg",
    "w": 1102,
    "h": 620,
    "th": {
      "title": "Shieldwall ให้คนดู TikTok LIVE ส่งทหารเข้าสนามรบ | BYLiveParty",
      "desc": "ต่อ TikTok LIVE กับเกม Shieldwall ให้คนดูส่งของขวัญเรียกทหารและแม่ทัพดัง มีชื่อกับรูปเหนือหัว เลือกทีมจากแชตได้ พร้อมวิธีติดตั้งม็อด",
      "h1": "Shieldwall: ให้คนดู TikTok LIVE ส่งทหารเข้าสนามรบ",
      "lead": "BYLiveParty เชื่อมไลฟ์ TikTok กับ Shieldwall บน Windows คนดูส่งของขวัญแล้วมีทหารที่ติดชื่อและรูปของเขาเดินลงสนาม จะมาช่วยคุณรบหรือยกพวกมาตีก็ได้",
      "imgAlt": "ภาพจากเกม Shieldwall",
      "what": [
        [
          "ส่งศัตรูบุก",
          "ทหารโรมัน กอล กรีก อียิปต์ เปอร์เซีย ทหารตัวเก่ง หรือมาล้อมรอบตัว"
        ],
        [
          "เรียกคนดัง",
          "จูเลียส ซีซาร์ สปาร์ตาคัส ลีโอไนดัส อเล็กซานเดอร์ คลีโอพัตรา และคนอื่น ๆ เลือกให้บุกหรือมาช่วยก็ได้"
        ],
        [
          "แกล้งผู้เล่น",
          "ลดเลือด ทหารหยุดเดินหรือวิ่งบุกเอง ทองหาย หรือย้ายไปกลางวงศัตรู"
        ],
        [
          "ช่วยผู้เล่น",
          "ทหารมาช่วย คนถือธง เติมเลือด ได้ทอง อมตะ หรือล้มศัตรูใกล้ตัว"
        ],
        [
          "ศึกแบ่งทีม",
          "คนดูพิมพ์คำในแชตเพื่อเลือกทีมศัตรู แล้วส่งทหาร ทอง หรือทหารเฝ้าหัวหน้าให้ทีมตัวเอง"
        ]
      ],
      "gifts": [
        [
          "ของขวัญชิ้นเล็ก เช่น กุหลาบ",
          "ทหารเข้าสนาม 1 คน",
          "คนดูเห็นชื่อตัวเองเหนือหัวทหาร"
        ],
        [
          "ของขวัญระดับกลาง",
          "ทหารตัวเก่งบุกมาหา",
          "ป่วนกลางการปะทะ"
        ],
        [
          "ของขวัญชิ้นใหญ่",
          "จูเลียส ซีซาร์บุก",
          "ช่วงที่ทั้งห้องลุ้นพร้อมกัน"
        ],
        [
          "ของขวัญสายช่วย",
          "สปาร์ตาคัสมาช่วย หรือเติมเลือดเต็ม",
          "คนดูที่อยากให้คุณชนะ"
        ],
        [
          "ไลก์ครบยอดที่ตั้งไว้",
          "เติมเลือดทหารทุกคน",
          "ให้คนที่ไม่ส่งของขวัญมีส่วนร่วม"
        ]
      ],
      "setup": [
        "ดาวน์โหลดและติดตั้ง BYLiveParty เปิดโปรแกรมแล้วกดอัปเดตให้เป็นรุ่นล่าสุด",
        "ปิดเกมก่อน เลือก Shieldwall ในคลังเกม แล้วกดติดตั้งม็อด",
        "จับคู่ของขวัญกับเหตุการณ์ และตั้งคำที่คนดูพิมพ์เพื่อเลือกทีม",
        "เปิดเกมโหมดเล่นคนเดียว เข้าสนามรบ แล้วกดทดสอบทีละรายการ",
        "เปิด TikTok LIVE เชื่อมห้องไลฟ์ใน BYLiveParty แล้วเริ่มเล่น"
      ],
      "req": [
        "Windows 64 บิต ที่เปิดเกมได้",
        "Shieldwall เวอร์ชัน Steam ที่ติดตั้งในเครื่อง",
        "บัญชี BYLiveParty และสิทธิ์ใช้งานที่จัดการในโปรแกรม",
        "บัญชี TikTok ที่เปิดไลฟ์ได้"
      ],
      "faq": [
        [
          "ใช้ในห้องออนไลน์ได้ไหม?",
          "ไม่ได้ครับ ม็อดนี้ทำมาสำหรับเล่นคนเดียวเท่านั้น อย่าใช้ในห้องออนไลน์"
        ],
        [
          "ตายแล้วต้องรอจนจบศึกไหม?",
          "ดูคนอื่นรบต่อได้ด้วยกล้องอิสระ (กด F) และถ้าคนดูส่งทหารมาให้ คุณจะกลับมายืนได้อีกครั้ง"
        ],
        [
          "คนดูที่ไม่พิมพ์เลือกทีมจะอยู่ทีมไหน?",
          "ระบบสุ่มทีมให้ครั้งแรก แล้วอยู่ทีมนั้นต่อ"
        ],
        [
          "เปิดโปรแกรมแล้วไม่เจอเกมนี้?",
          "เกมนี้อยู่ใน BYLiveParty 0.8.1 ขึ้นไป ตัวติดตั้งบนเว็บยังเป็นรุ่นก่อนหน้า ให้เปิดโปรแกรมแล้วกดอัปเดตก่อน"
        ]
      ]
    },
    "en": {
      "title": "Shieldwall TikTok LIVE Gifts: Send Soldiers | BYLiveParty",
      "desc": "Connect TikTok LIVE to Shieldwall so viewers’ gifts send soldiers and famous commanders wearing their name and picture, with team battles picked in chat.",
      "h1": "Shieldwall: let TikTok LIVE viewers join the battle",
      "lead": "BYLiveParty connects your TikTok LIVE to Shieldwall on Windows. A viewer sends a gift and a soldier wearing their name and picture walks onto the field, to fight for you or against you.",
      "imgAlt": "Shieldwall screenshot",
      "what": [
        [
          "Send enemies",
          "Romans, Gauls, Greeks, Egyptians, Persians, elite soldiers, or enemies around you."
        ],
        [
          "Call famous names",
          "Julius Caesar, Spartacus, Leonidas, Alexander, Cleopatra and more, as enemies or allies."
        ],
        [
          "Prank the player",
          "Lose health, troops that stop or charge on their own, lost gold, or a jump into the middle of the enemy."
        ],
        [
          "Help the player",
          "Allies, a flag bearer, health, gold, invincibility or nearby enemies knocked down."
        ],
        [
          "Team battle",
          "Viewers type a word in chat to pick an enemy team, then send it soldiers, gold or bodyguards for its leader."
        ]
      ],
      "gifts": [
        [
          "A small gift, such as a Rose",
          "One soldier joins",
          "Viewers see their name above a soldier"
        ],
        [
          "A mid-sized gift",
          "An elite enemy comes for you",
          "Trouble in the middle of a clash"
        ],
        [
          "A big gift",
          "Julius Caesar attacks",
          "A moment the whole room waits for"
        ],
        [
          "A “helper” gift",
          "Spartacus joins you, or full health",
          "Viewers who want you to win"
        ],
        [
          "A like goal",
          "All your soldiers are healed",
          "Viewers who don’t send gifts"
        ]
      ],
      "setup": [
        "Download and install BYLiveParty, open it and update to the latest version.",
        "Close the game. Choose Shieldwall in the library and install the mod.",
        "Pair gifts with events and set the words viewers type to pick a team.",
        "Start a single player battle and test each event.",
        "Start your TikTok LIVE, connect the room in BYLiveParty and play."
      ],
      "req": [
        "A 64-bit Windows PC that runs the game",
        "The Steam version of Shieldwall, installed on that PC",
        "A BYLiveParty account, with access managed inside the app",
        "A TikTok account that can go LIVE"
      ],
      "faq": [
        [
          "Can I use it in online matches?",
          "No. The mod is made for single player only."
        ],
        [
          "If I die, do I wait until the battle ends?",
          "You can watch with a free camera (press F), and if viewers send soldiers for you, you stand up again."
        ],
        [
          "Which team is a viewer on if they type nothing?",
          "They get a random team the first time and stay on it."
        ],
        [
          "I can’t find this game in the app",
          "You need BYLiveParty 0.8.1 or later. The installer on this website is an earlier version, so open the app and update it first."
        ]
      ]
    }
  },
  {
    "slug": "fish-jaidee",
    "mini": true,
    "isNew": true,
    "name": "สับปลาใจดี",
    "nameEn": "Fish Chop Jai Dee",
    "img": "/media/mini/fish-cover.jpg",
    "w": 600,
    "h": 900,
    "th": {
      "title": "สับปลาใจดี มินิเกมไลฟ์ TikTok คนดูส่งปลามาให้สับ | BYLiveParty",
      "desc": "มินิเกมไลฟ์ TikTok สับปลาจอมหลบบนเขียง คนดูส่งของขวัญเรียกปลา กุ้ง ปู หมึกมา ยิ่งแพงยิ่งหลบเก่ง อยู่ในโปรแกรม BYLiveParty ไม่ต้องซื้อเกมเพิ่ม",
      "h1": "สับปลาใจดี: คนดูส่งปลา เราก็ต้องสับ!",
      "lead": "ถือมีดอยู่หน้าเขียง คนดู TikTok LIVE ส่งของขวัญหนึ่งชิ้น ปลามาหนึ่งตัว ของขวัญยิ่งแพง ปลายิ่งหลบเก่ง บางตัวบล็อกมีด พ่นหมึก หรือลุกมาเต้นเยาะเย้ย",
      "imgAlt": "ภาพปกมินิเกมสับปลาใจดี",
      "what": [
        [
          "ส่งสัตว์ลงเขียง",
          "ปลาดุก ปลาหมึก ปลาปักเป้า กุ้ง ปู ปลาไหล และหมึกยักษ์"
        ],
        [
          "ความเก่ง 5 ระดับ",
          "ตั้งได้ว่าของขวัญชิ้นไหนส่งตัวอะไร กี่ดาว กี่ตัว"
        ],
        [
          "ลูกเล่นของปลา",
          "พ่นหมึกใส่จอ เด้งมีด หนีบมีด ขดตัวหลบ และโชว์ท่าเต้นเมื่อหลบได้หลายครั้ง"
        ],
        [
          "ครัวของเรา",
          "มีดให้เลือก 5 เล่ม สับซ้ำเป็นชิ้น ๆ แล้วโยนลงหม้อได้"
        ]
      ],
      "gifts": [
        [
          "ของขวัญชิ้นเล็ก เช่น กุหลาบ",
          "ปลา 1 ดาว 1 ตัว",
          "คนดูใหม่ลองได้ทันที"
        ],
        [
          "ของขวัญระดับกลาง",
          "หมึกพ่นใส่จอ",
          "ป่วนตอนปลาเต็มเขียง"
        ],
        [
          "ของขวัญชิ้นใหญ่",
          "หมึกยักษ์ 5 ดาว",
          "ช่วงที่ทั้งห้องลุ้นพร้อมกัน"
        ],
        [
          "ส่งรัวหลายชิ้น",
          "ปลาล้นเขียง",
          "ให้ทั้งห้องช่วยกันป่วน"
        ]
      ],
      "faq": [
        [
          "บังคับเกมยังไง?",
          "เลื่อนเมาส์เล็งมีด คลิกซ้ายสับ คลิกขวาโยนชิ้นปลาลงหม้อ กด K เปลี่ยนมีด และกด Esc เพื่อพักหรือตั้งค่า"
        ],
        [
          "เปิดโปรแกรมแล้วไม่เจอเกมนี้?",
          "เกมนี้อยู่ใน BYLiveParty 0.8.1 ขึ้นไป ตัวติดตั้งบนเว็บยังเป็นรุ่นก่อนหน้า ให้เปิดโปรแกรมแล้วกดอัปเดตก่อน"
        ]
      ]
    },
    "en": {
      "title": "Fish Chop Jai Dee: TikTok LIVE Mini Game | BYLiveParty",
      "desc": "A TikTok LIVE mini game: chop dodging fish on the board while viewers’ gifts send catfish, squid, crabs and an octopus. Bigger gifts dodge better.",
      "h1": "Fish Chop Jai Dee: viewers send fish, you chop",
      "lead": "You hold the cleaver at the chopping board. Each gift from TikTok LIVE brings one more creature, and the pricier the gift, the better it dodges. Some block the knife, squirt ink or get up and dance.",
      "imgAlt": "Fish Chop Jai Dee mini game cover",
      "what": [
        [
          "Send creatures",
          "Catfish, squid, puffer fish, lobster, crab, eel and a big octopus."
        ],
        [
          "Five skill levels",
          "Choose which gift sends which creature, how many stars and how many of them."
        ],
        [
          "Their tricks",
          "Ink on the screen, a bouncing puffer, claws that grab the knife, curling away and a show dance after enough dodges."
        ],
        [
          "Your kitchen",
          "Five knives to choose from. Keep chopping into small pieces and toss them in the pot."
        ]
      ],
      "gifts": [
        [
          "A small gift, such as a Rose",
          "One 1-star fish",
          "An easy first try for new viewers"
        ],
        [
          "A mid-sized gift",
          "A squid inks the screen",
          "Trouble when the board is crowded"
        ],
        [
          "A big gift",
          "A 5-star octopus",
          "A moment the whole room waits for"
        ],
        [
          "Many gifts in a row",
          "The board fills up with fish",
          "The whole room piles on"
        ]
      ],
      "faq": [
        [
          "How do I control it?",
          "Move the mouse to aim, left click to chop, right click to toss pieces in the pot, K to change knives and Esc to pause or change settings."
        ],
        [
          "I can’t find this game in the app",
          "You need BYLiveParty 0.8.1 or later. The installer on this website is an earlier version, so open the app and update it first."
        ]
      ]
    }
  }
];

const SOON = {
  "th": {
    "caption": "ภาพจากเกมระหว่างพัฒนา ของจริงอาจต่างจากนี้",
    "setup": "จะเล่นได้ยังไง",
    "steps": [
      "รอประกาศอัปเดตใน Discord ของ BYLiveParty",
      "เมื่อเกมออกแล้ว เปิดโปรแกรมแล้วกดอัปเดต เกมจะขึ้นในหมวดมินิเกม"
    ],
    "back": "ดูมินิเกมที่เล่นได้แล้ว"
  },
  "en": {
    "caption": "Picture from the game in development. The released game may differ.",
    "setup": "When can I play?",
    "steps": [
      "Watch for the update announcement in the BYLiveParty Discord.",
      "Once it is out, open the app and update it. The game appears under mini games."
    ],
    "back": "See the mini games you can play now"
  }
};

// Text shared by every mini game page. Mini games are part of the app, so there is no Steam game to install.
const MINI = {
  th: {
    caption: 'ภาพปกเกม · มินิเกมอยู่ในโปรแกรม BYLiveParty แล้ว',
    setup: ['ดาวน์โหลดและติดตั้ง BYLiveParty แล้วสมัครหรือเข้าสู่ระบบในโปรแกรม', 'เปิดหมวดมินิเกม เลือกเกมนี้ แล้วเริ่มเกม', 'เลือกจอแนวตั้ง 9:16 หรือแนวนอน 16:9 ให้เข้ากับไลฟ์ของคุณ', 'ตั้งว่าของขวัญ ไลก์ หรือการติดตามจะทำอะไรในเกม แล้วกดทดสอบ', 'เปิด TikTok LIVE ด้วยโปรแกรมไลฟ์ที่ใช้อยู่ แล้วเพิ่มหน้าต่างเกมเข้าไปในฉาก'],
    req: ['Windows 64 บิต', 'บัญชี BYLiveParty', 'บัญชี TikTok ที่เปิดไลฟ์ได้', 'ไม่ต้องซื้อเกมเพิ่ม และไม่ต้องลงม็อด'],
    faq: [['เล่นฟรีได้ไหม?', 'ได้ครับ บัญชีฟรีตั้งของขวัญในมินิเกมได้ 5 แถว ส่วน VIP ตั้งได้ไม่จำกัด <a href="/pricing/">ดูราคา</a>']]
  },
  en: {
    caption: 'Game cover. Mini games are included in BYLiveParty.',
    setup: ['Download and install BYLiveParty, then sign up or sign in inside the app.', 'Open the mini games, choose this game and start it.', 'Pick a 9:16 portrait or 16:9 landscape screen to match your stream.', 'Choose what gifts, likes or follows do in the game, then run a test.', 'Start your TikTok LIVE with your usual streaming app and add the game window to your scene.'],
    req: ['A 64-bit Windows PC', 'A BYLiveParty account', 'A TikTok account that can go LIVE', 'No extra game to buy and no mod to install'],
    faq: [['Can I play for free?', 'Yes. A free account can set up 5 gift rows in a mini game. VIP has no limit. <a href="/en/pricing/">See pricing</a>'], ['Is the game in English?', 'The mini games are in Thai for now.']]
  }
};

const json = o => JSON.stringify(o).replace(/</g, '\\u003c');
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

function page(g, lang) {
  const en = lang === 'en', u = g.mini ? { ...ui[lang], caption: MINI[lang].caption } : ui[lang], name = x => en && x.nameEn || x.name;
  const soon = g.soon && SOON[lang];
  const t = soon ? { ...g[lang], setup: soon.steps, req: MINI[lang].req } : g.mini ? { ...g[lang], setup: MINI[lang].setup, req: MINI[lang].req, faq: [...g[lang].faq, ...MINI[lang].faq] } : g[lang];
  if (soon) u.caption = soon.caption;
  const pth = `/games/${g.slug}/`, pen = `/en${pth}`, self = en ? pen : pth, url = SITE + self;
  const og = SITE + (g.mini ? `/media/share-${lang}.jpg` : g.og || g.img);
  const app = {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'BYLiveParty', url,
    description: t.desc, applicationCategory: 'GameApplication', operatingSystem: 'Windows',
    softwareVersion: release.version, downloadUrl: release.url, fileSize: release.fileSize,
    image: `${SITE}/media/byliveparty-logo.webp`, inLanguage: lang,
    publisher: { '@type': 'Organization', name: 'BYLiveParty', url: `${SITE}/` }
  };
  const crumbs = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: u.homeName, item: SITE + u.home },
      { '@type': 'ListItem', position: 2, name: name(g), item: url }]
  };
  const others = games.filter(x => x !== g).map(x => `<li><a href="${en ? '/en' : ''}/games/${x.slug}/">${name(x)}</a></li>`).join('');
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">${lang === 'en' ? '<script src="/lang.js?v=1"></script>' : ''}
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t.title}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="th" href="${SITE}${pth}">
<link rel="alternate" hreflang="en" href="${SITE}${pen}">
<link rel="alternate" hreflang="x-default" href="${SITE}${pth}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${u.locale}">
<meta property="og:site_name" content="BYLiveParty">
<meta property="og:title" content="${esc(t.h1)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:alt" content="${esc(t.imgAlt)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/media/byliveparty-logo-96.webp">
<link rel="stylesheet" href="/style.css">
<link rel="stylesheet" href="/cinematic.css?v=39">
<link rel="stylesheet" href="/game-page.css?v=5">
${soon ? '' : `<script type="application/ld+json">${json(app)}</script>
`}<script type="application/ld+json">${json(crumbs)}</script>
<link rel="preload" href="/fonts/kanit-${en ? 'latin' : 'thai'}-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/kanit-${en ? 'latin' : 'thai'}-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/theme.css?v=4">
</head>
<body${en ? ' class="en-page"' : ''}>
<a class="skip" href="#main">${u.skip}</a>
<header class="site-header"><div class="shell nav"><a class="brand" href="${u.home}"><img src="/media/byliveparty-logo-48.webp" srcset="/media/byliveparty-logo-96.webp 2x, /media/byliveparty-logo-144.webp 3x" width="48" height="48" alt=""><span class="brand-name">BY<span>LiveParty</span></span></a><nav aria-label="${u.navLabel}"><a href="${en ? '/en' : ''}/games/">${u.games}</a><a href="${en ? '/en' : ''}/gifts/">${en ? 'Gifts' : 'ของขวัญ'}</a><a class="nav-price" href="${en ? '/en' : ''}/pricing/">${en ? 'Pricing' : 'ราคา'}</a><a href="${u.guide}">${u.how}</a><a href="${soon ? u.home : '#download'}">${u.download}</a></nav><div class="language-switch" aria-label="${u.langLabel}"><a href="${pth}" lang="th" hreflang="th" aria-label="ภาษาไทย"${en ? '' : ' aria-current="page"'}>TH</a><span aria-hidden="true">/</span><a href="${pen}" lang="en" hreflang="en" aria-label="English"${en ? ' aria-current="page"' : ''}>EN</a></div></div></header>
<main id="main" class="shell game-page">
<nav class="game-crumbs" aria-label="${u.crumbLabel}"><a href="${u.home}">${u.homeName}</a> <span aria-hidden="true">›</span> <span aria-current="page">${name(g)}</span></nav>
<header class="game-intro${g.mini ? ' game-intro-mini' : ''}"><div><div class="overline">${g.mini ? 'BYLIVEPARTY MINI GAME' : `TIKTOK LIVE × ${g.name.toUpperCase()}`}</div><h1>${t.h1}</h1><p>${t.lead}</p><a class="btn solid" href="${soon ? u.home + '#mini-games' : '#download'}">${soon ? soon.back : u.dlTitle}</a></div>
<figure><img src="${g.img}"${g.srcset ? ` srcset="${g.srcset}" sizes="(max-width: 800px) 100vw, 560px"` : ''} width="${g.w}" height="${g.h}" alt="${esc(t.imgAlt)}" fetchpriority="high"><figcaption class="caption">${u.caption}</figcaption></figure></header>
${g.clip ? `<section class="game-clip"><h2>${en ? 'Watch it in action' : 'ดูคลิปตัวอย่าง'}</h2>${en ? '<p>The voice and captions in this clip are in Thai.</p>' : ''}<video controls playsinline preload="none" poster="${g.clip.poster}" width="720" height="1280"><source src="${g.clip.src}" type="video/mp4"></video></section>
` : ''}<section><h2>${u.what}</h2><dl class="game-events">
${t.what.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('\n')}
</dl></section>
<section><h2>${u.gifts}</h2><p>${u.giftsIntro}</p>
<div class="game-table" role="region" aria-label="${u.gifts}" tabindex="0"><table><thead><tr><th scope="col">${u.th1}</th><th scope="col">${t.th2 || u.th2}</th><th scope="col">${u.th3}</th></tr></thead><tbody>
${t.gifts.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('\n')}
</tbody></table></div></section>
<section><h2>${soon ? soon.setup : u.setup}</h2><ol>
${t.setup.map(x => `<li>${x}</li>`).join('\n')}
</ol>${soon ? '' : `<p>${u.help}</p>`}</section>
<section><h2>${u.req}</h2><ul>
${t.req.map(x => `<li>${x}</li>`).join('\n')}
</ul></section>
${soon ? '' : `<section id="download"><div class="download"><div><div class="overline">BYLiveParty FOR WINDOWS</div><h2>${u.dlTitle}</h2><p>${u.dl1}</p><p>${u.dl2}</p><details class="download-details"><summary>${u.dlDetails}</summary><p>SHA-256: <code style="overflow-wrap:anywhere">${release.sha256}</code></p></details></div><div><a class="btn solid" id="download-button" href="${release.url}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4"/></svg>${u.download}</a><div class="availability"><i></i> ${u.dlAvail}</div></div></div></section>`}
<section class="faq"><h2>${u.faq}</h2>
${t.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
</section>
<section><h2>${u.more}</h2><ul>${others}<li><a href="${u.guide}">${u.guideLink}</a></li><li><a href="${en ? '/en' : ''}/guide/stream-pc-games-tiktok/">${en ? 'How to stream PC games on TikTok LIVE' : 'วิธีไลฟ์เกมในคอมลง TikTok'}</a></li><li><a href="${en ? '/en' : ''}/guide/tiktok-gift-price/">${en ? 'TikTok gift prices and coin calculator' : 'ราคาของขวัญ TikTok เป็นบาท'}</a></li><li><a href="${en ? '/en' : ''}/games/">${u.allGames}</a></li></ul></section>
</main>
<footer class="site-footer"><div class="shell footer-inner"><a class="brand" href="${u.home}"><img src="/media/byliveparty-logo-48.webp" srcset="/media/byliveparty-logo-96.webp 2x, /media/byliveparty-logo-144.webp 3x" width="39" height="39" alt="" loading="lazy"><span class="brand-name">BY<span>LiveParty</span></span></a><p>${u.footer}</p></div><div class="shell" style="padding-block:.5rem"><a style="color:inherit;text-decoration:underline" href="${en ? '/en' : ''}/pricing/">${en ? 'Pricing' : 'ราคา'}</a> · <a style="color:inherit;text-decoration:underline" href="${u.termsUrl}">${u.terms}</a> · <a style="color:inherit;text-decoration:underline" href="${u.privacyUrl}">${u.privacy}</a></div></footer>
${soon ? '' : '<script src="/install-help.js?v=1" defer></script>\n'}</body>
</html>
`;
}

// The /games/ page: every game in one place.
function indexPage(lang) {
  const en = lang === 'en', u = ui[lang], pre = en ? '/en' : '', self = `${pre}/games/`, url = SITE + self;
  const title = en ? 'All games viewers can control with TikTok LIVE gifts | BYLiveParty' : 'เกมทั้งหมดที่คนดู TikTok LIVE สั่งได้ | BYLiveParty';
  const desc = en ? 'Every PC game and built-in mini game supported by BYLiveParty. Pick a game to see what viewers can trigger with TikTok LIVE gifts and how to set it up.' : 'รวมเกมคอมและมินิเกมทั้งหมดที่ BYLiveParty รองรับ เลือกเกมเพื่อดูว่าคนดูส่งของขวัญ TikTok LIVE สั่งอะไรได้บ้าง และตั้งค่าอย่างไร';
  const h1 = en ? 'All supported games' : 'เกมทั้งหมดที่คนดูสั่งได้';
  const name = g => en && g.nameEn || g.name;
  const card = g => {
    const line = g[lang].h1.includes(': ') ? g[lang].h1.split(': ').slice(1).join(': ') : g[lang].h1;
    return `<li><a href="${pre}/games/${g.slug}/"><img src="${g.img}" width="${g.w}" height="${g.h}" alt="" loading="lazy"><strong>${name(g)}</strong><span>${line[0].toUpperCase() + line.slice(1)}</span>${g.clip ? `<em>${en ? 'With video' : 'มีคลิป'}</em>` : ''}</a></li>`;
  };
  const group = (heading, note, list) => `<section><h2>${heading}</h2><p>${note}</p><ul class="game-cards">\n${list.map(card).join('\n')}\n</ul></section>`;
  const list = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: games.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: name(g), url: `${SITE}${pre}/games/${g.slug}/` })) };
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: u.homeName, item: SITE + u.home },
    { '@type': 'ListItem', position: 2, name: h1, item: url }] };
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">${en ? '<script src="/lang.js?v=1"></script>' : ''}
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="th" href="${SITE}/games/">
<link rel="alternate" hreflang="en" href="${SITE}/en/games/">
<link rel="alternate" hreflang="x-default" href="${SITE}/games/">
<meta property="og:type" content="website">
<meta property="og:locale" content="${u.locale}">
<meta property="og:site_name" content="BYLiveParty">
<meta property="og:title" content="${esc(h1)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/media/share-${lang}.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/media/byliveparty-logo-96.webp">
<link rel="stylesheet" href="/style.css">
<link rel="stylesheet" href="/cinematic.css?v=39">
<link rel="stylesheet" href="/game-page.css?v=5">
<script type="application/ld+json">${json(list)}</script>
<script type="application/ld+json">${json(crumbs)}</script>
<link rel="preload" href="/fonts/kanit-${en ? 'latin' : 'thai'}-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/kanit-${en ? 'latin' : 'thai'}-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/theme.css?v=4">
</head>
<body${en ? ' class="en-page"' : ''}>
<a class="skip" href="#main">${u.skip}</a>
<header class="site-header"><div class="shell nav"><a class="brand" href="${u.home}"><img src="/media/byliveparty-logo-48.webp" srcset="/media/byliveparty-logo-96.webp 2x, /media/byliveparty-logo-144.webp 3x" width="48" height="48" alt=""><span class="brand-name">BY<span>LiveParty</span></span></a><nav aria-label="${u.navLabel}"><a href="${self}" aria-current="page">${u.games}</a><a href="${pre}/gifts/">${en ? 'Gifts' : 'ของขวัญ'}</a><a class="nav-price" href="${pre}/pricing/">${en ? 'Pricing' : 'ราคา'}</a><a href="${u.guide}">${u.how}</a><a href="${u.home}#download">${u.download}</a></nav><div class="language-switch" aria-label="${u.langLabel}"><a href="/games/" lang="th" hreflang="th" aria-label="ภาษาไทย"${en ? '' : ' aria-current="page"'}>TH</a><span aria-hidden="true">/</span><a href="/en/games/" lang="en" hreflang="en" aria-label="English"${en ? ' aria-current="page"' : ''}>EN</a></div></div></header>
<main id="main" class="shell game-page">
<nav class="game-crumbs" aria-label="${u.crumbLabel}"><a href="${u.home}">${u.homeName}</a> <span aria-hidden="true">›</span> <span aria-current="page">${h1}</span></nav>
<h1>${h1}</h1>
<p>${en ? 'Pick a game to see what viewers can trigger and how to set it up.' : 'เลือกเกมเพื่อดูว่าคนดูสั่งอะไรได้ และตั้งค่าอย่างไร'}</p>
${group(en ? 'PC games' : 'เกมคอมที่รองรับ', en ? 'You need to own the game.' : 'ต้องมีตัวเกมเอง', games.filter(g => !g.mini))}
${group(en ? 'Mini games' : 'มินิเกมในโปรแกรม', en ? 'Built into BYLiveParty, no extra game to buy.' : 'มากับ BYLiveParty ไม่ต้องซื้อเกมเพิ่ม', games.filter(g => g.mini))}
<p class="caption">${en ? 'PC game images are from Steam.' : 'ภาพเกมคอมจากหน้าร้าน Steam'}</p>
</main>
<footer class="site-footer"><div class="shell footer-inner"><a class="brand" href="${u.home}"><img src="/media/byliveparty-logo-48.webp" srcset="/media/byliveparty-logo-96.webp 2x, /media/byliveparty-logo-144.webp 3x" width="39" height="39" alt="" loading="lazy"><span class="brand-name">BY<span>LiveParty</span></span></a><p>${u.footer}</p></div><div class="shell" style="padding-block:.5rem"><a style="color:inherit;text-decoration:underline" href="${pre}/pricing/">${en ? 'Pricing' : 'ราคา'}</a> · <a style="color:inherit;text-decoration:underline" href="${u.termsUrl}">${u.terms}</a> · <a style="color:inherit;text-decoration:underline" href="${u.privacyUrl}">${u.privacy}</a></div></footer>
</body>
</html>
`;
}

for (const lang of ['th', 'en']) {
  const dir = path.join(dist, lang === 'en' ? 'en' : '', 'games');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), indexPage(lang));
  console.log('built', path.relative(dist, dir));
}

for (const g of games) for (const lang of ['th', 'en']) {
  const dir = path.join(dist, lang === 'en' ? 'en' : '', 'games', g.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(g, lang));
  console.log('built', path.relative(dist, dir));
}
