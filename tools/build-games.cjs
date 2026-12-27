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
  }
];

const json = o => JSON.stringify(o).replace(/</g, '\\u003c');
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

function page(g, lang) {
  const t = g[lang], u = ui[lang], en = lang === 'en';
  const pth = `/games/${g.slug}/`, pen = `/en${pth}`, self = en ? pen : pth, url = SITE + self;
  const og = SITE + (g.og || g.img);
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
      { '@type': 'ListItem', position: 2, name: g.name, item: url }]
  };
  const others = games.filter(x => x !== g).map(x => `<li><a href="${en ? '/en' : ''}/games/${x.slug}/">${x.name}</a></li>`).join('');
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
<link rel="stylesheet" href="/game-page.css?v=2">
<script type="application/ld+json">${json(app)}</script>
<script type="application/ld+json">${json(crumbs)}</script>
<link rel="preload" href="/fonts/kanit-${en ? 'latin' : 'thai'}-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/kanit-${en ? 'latin' : 'thai'}-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/theme.css?v=4">
</head>
<body${en ? ' class="en-page"' : ''}>
<a class="skip" href="#main">${u.skip}</a>
<header class="site-header"><div class="shell nav"><a class="brand" href="${u.home}"><img src="/media/byliveparty-logo-48.webp" srcset="/media/byliveparty-logo-96.webp 2x, /media/byliveparty-logo-144.webp 3x" width="48" height="48" alt=""><span class="brand-name">BY<span>LiveParty</span></span></a><nav aria-label="${u.navLabel}"><a href="${u.home}#games">${u.games}</a><a href="${en ? '/en' : ''}/gifts/">${en ? 'Gifts' : 'ของขวัญ'}</a><a class="nav-price" href="${en ? '/en' : ''}/pricing/">${en ? 'Pricing' : 'ราคา'}</a><a href="${u.guide}">${u.how}</a><a href="#download">${u.download}</a></nav><div class="language-switch" aria-label="${u.langLabel}"><a href="${pth}" lang="th" hreflang="th" aria-label="ภาษาไทย"${en ? '' : ' aria-current="page"'}>TH</a><span aria-hidden="true">/</span><a href="${pen}" lang="en" hreflang="en" aria-label="English"${en ? ' aria-current="page"' : ''}>EN</a></div></div></header>
<main id="main" class="shell game-page">
<nav class="game-crumbs" aria-label="${u.crumbLabel}"><a href="${u.home}">${u.homeName}</a> <span aria-hidden="true">›</span> <span aria-current="page">${g.name}</span></nav>
<header class="game-intro"><div><div class="overline">TIKTOK LIVE × ${g.name.toUpperCase()}</div><h1>${t.h1}</h1><p>${t.lead}</p><a class="btn solid" href="#download">${u.dlTitle}</a></div>
<figure><img src="${g.img}"${g.srcset ? ` srcset="${g.srcset}" sizes="(max-width: 800px) 100vw, 560px"` : ''} width="${g.w}" height="${g.h}" alt="${esc(t.imgAlt)}" fetchpriority="high"><figcaption class="caption">${u.caption}</figcaption></figure></header>
<section><h2>${u.what}</h2><dl class="game-events">
${t.what.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('\n')}
</dl></section>
<section><h2>${u.gifts}</h2><p>${u.giftsIntro}</p>
<div class="game-table" role="region" aria-label="${u.gifts}" tabindex="0"><table><thead><tr><th scope="col">${u.th1}</th><th scope="col">${u.th2}</th><th scope="col">${u.th3}</th></tr></thead><tbody>
${t.gifts.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('\n')}
</tbody></table></div></section>
<section><h2>${u.setup}</h2><ol>
${t.setup.map(x => `<li>${x}</li>`).join('\n')}
</ol><p>${u.help}</p></section>
<section><h2>${u.req}</h2><ul>
${t.req.map(x => `<li>${x}</li>`).join('\n')}
</ul></section>
<section id="download"><div class="download"><div><div class="overline">BYLiveParty FOR WINDOWS</div><h2>${u.dlTitle}</h2><p>${u.dl1}</p><p>${u.dl2}</p><details class="download-details"><summary>${u.dlDetails}</summary><p>SHA-256: <code style="overflow-wrap:anywhere">${release.sha256}</code></p></details></div><div><a class="btn solid" id="download-button" href="${release.url}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4"/></svg>${u.download}</a><div class="availability"><i></i> ${u.dlAvail}</div></div></div></section>
<section class="faq"><h2>${u.faq}</h2>
${t.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
</section>
<section><h2>${u.more}</h2><ul>${others}<li><a href="${u.guide}">${u.guideLink}</a></li><li><a href="${en ? '/en' : ''}/guide/stream-pc-games-tiktok/">${en ? 'How to stream PC games on TikTok LIVE' : 'วิธีไลฟ์เกมในคอมลง TikTok'}</a></li><li><a href="${en ? '/en' : ''}/guide/tiktok-gift-price/">${en ? 'TikTok gift prices and coin calculator' : 'ราคาของขวัญ TikTok เป็นบาท'}</a></li><li><a href="${u.home}#games">${u.allGames}</a></li></ul></section>
</main>
<footer class="site-footer"><div class="shell footer-inner"><a class="brand" href="${u.home}"><img src="/media/byliveparty-logo-48.webp" srcset="/media/byliveparty-logo-96.webp 2x, /media/byliveparty-logo-144.webp 3x" width="39" height="39" alt="" loading="lazy"><span class="brand-name">BY<span>LiveParty</span></span></a><p>${u.footer}</p></div><div class="shell" style="padding-block:.5rem"><a style="color:inherit;text-decoration:underline" href="${en ? '/en' : ''}/pricing/">${en ? 'Pricing' : 'ราคา'}</a> · <a style="color:inherit;text-decoration:underline" href="${u.termsUrl}">${u.terms}</a> · <a style="color:inherit;text-decoration:underline" href="${u.privacyUrl}">${u.privacy}</a></div></footer>
</body>
</html>
`;
}

for (const g of games) for (const lang of ['th', 'en']) {
  const dir = path.join(dist, lang === 'en' ? 'en' : '', 'games', g.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(g, lang));
  console.log('built', path.relative(dist, dir));
}
