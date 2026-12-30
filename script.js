/**
 * =====================================================
 * NBA HUB 2026 - MAIN JAVASCRIPT, CHRISTMAS THEME,
 * KASHIKOI AI (CHATGPT-STYLE + GEN Z / ALPHA + ANYTHING),
 * reCAPTCHA & FIREBASE
 * =====================================================
 */

/* -----------------------------------------------------
 * 0. SAFE STORAGE & TOAST NOTIFICATIONS
 * ----------------------------------------------------- */
const memoryStorage = new Map();
const safeStorage = {
  getItem(key) {
    try { return window.localStorage.getItem(key); }
    catch { return memoryStorage.has(key) ? memoryStorage.get(key) : null; }
  },
  setItem(key, value) {
    try { window.localStorage.setItem(key, String(value)); }
    catch { memoryStorage.set(key, String(value)); }
  },
  removeItem(key) {
    try { window.localStorage.removeItem(key); }
    catch { memoryStorage.delete(key); }
  },
  keys() {
    try { return Object.keys(window.localStorage); }
    catch { return Array.from(memoryStorage.keys()); }
  }
};

const memorySession = new Map();
const safeSession = {
  getItem(key) {
    try { return window.sessionStorage.getItem(key); }
    catch { return memorySession.has(key) ? memorySession.get(key) : null; }
  },
  setItem(key, value) {
    try { window.sessionStorage.setItem(key, String(value)); }
    catch { memorySession.set(key, String(value)); }
  }
};

let toastTimer = null;
function showToast(message, type = "info") {
  let el = document.getElementById("toastNotification");
  if (!el && document.body) {
    el = document.createElement("div");
    el.id = "toastNotification";
    el.className = "toast-notification";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
  }
  if (!el) return;
  el.textContent = message;
  el.className = `toast-notification visible ${type}`;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.classList.remove("visible"); }, 3800);
}

/* -----------------------------------------------------
 * 1. TRANSLATION & DATA STORE
 * ----------------------------------------------------- */
const translations = {
  en: {
    mainTitle: "NBA Hub",
    factPara: "Current NBA Fact:",
    nbaFact: "The NBA was founded in 1946 as the Basketball Association of America (BAA).",
    timeZoneLabel: "Select Time Zone:",
    languageLabel: "Select Language:",
    todayNewsTitle: "Today's NBA News (2026)",
    todayNews: [
      "Breaking: Lakers star LeBron James announces he will retire after the 2026 season, ending a historic 23-year career.",
      "Trade Alert: Boston Celtics acquire Kevin Durant in a blockbuster multi-team deal.",
      "Injury Update: Stephen Curry expected back on court by All-Star break.",
      "2026 Draft: Top prospect Cooper Flagg projected as #1 pick in upcoming draft.",
      "Record Watch: Giannis Antetokounmpo eyes another 50-point masterpiece tonight.",
      "Free Agency: Miami Heat finalize deal bolstering their perimeter defense.",
      "All-Star 2026: San Francisco Chase Center hosts spectacular NBA All-Star Weekend.",
      "International: Luka Doncic leads Slovenia into FIBA World tournament contention.",
      "Future Stars: Victor Wembanyama records back-to-back 5x5 historic games."
    ],
    playersTitle: "NBA Players & Legends Directory",
    players: [
      "Michael Jordan - Chicago Bulls (1984-1998, 2001-2003) - 6x Champion, 5x MVP",
      "LeBron James - Cleveland Cavaliers, Miami Heat, Los Angeles Lakers (2003-) - 4x Champion, 4x MVP, All-Time Scoring Leader",
      "Kobe Bryant - Los Angeles Lakers (1996-2016) - 5x Champion, 1x MVP, 2x Finals MVP",
      "Stephen Curry - Golden State Warriors (2009-) - 4x Champion, 2x MVP, All-Time 3-Point Leader",
      "Kareem Abdul-Jabbar - Milwaukee Bucks, Los Angeles Lakers (1969-1989) - 6x Champion, 6x MVP",
      "Magic Johnson - Los Angeles Lakers (1979-1991, 1996) - 5x Champion, 3x MVP",
      "Larry Bird - Boston Celtics (1979-1992) - 3x Champion, 3x MVP",
      "Shaquille O'Neal - Orlando Magic, Los Angeles Lakers, Miami Heat (1992-2011) - 4x Champion, 1x MVP",
      "Tim Duncan - San Antonio Spurs (1997-2016) - 5x Champion, 2x MVP",
      "Hakeem Olajuwon - Houston Rockets, Toronto Raptors (1984-2002) - 2x Champion, 1x MVP",
      "Kevin Durant - OKC Thunder, Golden State Warriors, Phoenix Suns (2007-) - 2x Champion, 1x MVP",
      "Giannis Antetokounmpo - Milwaukee Bucks (2013-) - 1x Champion, 2x MVP, DPOY",
      "Nikola Jokic - Denver Nuggets (2015-) - 1x Champion, 3x MVP",
      "Luka Doncic - Dallas Mavericks (2018-) - Multi-time First Team All-NBA",
      "Victor Wembanyama - San Antonio Spurs (2023-) - 2024 Rookie of the Year & Defensive Phenom",
      "Jalen Brunson - New York Knicks (2018-) - 2026 Finals MVP, All-NBA First Team",
      "Anthony Davis - Los Angeles Lakers (2012-) - 1x Champion, 9x All-Star",
      "Kawhi Leonard - San Antonio Spurs, Toronto Raptors, LA Clippers (2011-) - 2x Champion, 2x Finals MVP",
      "Damian Lillard - Portland Trail Blazers, Milwaukee Bucks (2012-) - NBA 75th Anniversary Team",
      "Jimmy Butler - Miami Heat (2011-) - 6x All-Star, Playoff Leader",
      "Kyrie Irving - Dallas Mavericks (2011-) - 1x Champion, 8x All-Star",
      "Russell Westbrook - OKC Thunder, LA Clippers, Denver Nuggets (2008-) - 1x MVP, Triple-Double Record",
      "Joel Embiid - Philadelphia 76ers (2014-) - 1x MVP, 2x Scoring Champion",
      "Devin Booker - Phoenix Suns (2015-) - 4x All-Star, 70-point scorer",
      "Donovan Mitchell - Cleveland Cavaliers (2017-) - 5x All-Star, 71-point scorer",
      "Chet Holmgren - Oklahoma City Thunder (2023-) - All-Rookie First Team, Rising Star",
      "Paolo Banchero - Orlando Magic (2022-) - 2023 Rookie of the Year, All-Star",
      "Tyrese Maxey - Philadelphia 76ers (2020-) - 2024 Most Improved Player",
      "Cade Cunningham - Detroit Pistons (2021-) - Franchise Star",
      "Alperen Sengun - Houston Rockets (2021-) - Rising Star Center",
      "Draymond Green - Golden State Warriors (2012-) - 4x Champion, 1x DPOY",
      "Klay Thompson - Dallas Mavericks (2011-) - 4x Champion, 5x All-Star",
      "Allen Iverson - Philadelphia 76ers (1996-2010) - 1x MVP, 4x Scoring Champion",
      "Dirk Nowitzki - Dallas Mavericks (1998-2019) - 1x Champion, 1x MVP",
      "Dwyane Wade - Miami Heat (2003-2019) - 3x Champion, 1x Finals MVP",
      "Charles Barkley - Philadelphia 76ers, Phoenix Suns (1984-2000) - 1x MVP",
      "Patrick Ewing - New York Knicks (1985-2002) - 11x All-Star",
      "John Stockton - Utah Jazz (1984-2003) - All-Time Assist & Steals Leader",
      "Karl Malone - Utah Jazz (1985-2004) - 2x MVP, 36,928 career points",
      "Scottie Pippen - Chicago Bulls (1987-2004) - 6x Champion, Hall of Fame"
    ],
    newsTitle: "Latest League News & Updates",
    news: [
      "NBA Season 2025-2026 is in full swing with record-breaking viewership across global platforms.",
      "The New York Knicks completed a triumphant campaign, capturing the 2026 NBA Championship.",
      "2026 New York Knicks MVP was awarded to Jalen Brunson following clutch postseason performances.",
      "Injury Report: Teams manage player workloads as the grueling 82-game regular schedule advances.",
      "Historical Milestone: NBA celebrates 80 years of basketball excellence since its 1946 inauguration.",
      "Global Expansion: NBA announces upcoming regular season international fixtures in Paris, Mexico City, and Tokyo."
    ],
    teamsTitle: "NBA Franchise Directory (30 Teams)",
    teams: [
      "Boston Celtics: Founded in 1946, TD Garden. Championships: 18.",
      "Brooklyn Nets: Founded in 1967, Barclays Center. Championships: 0.",
      "New York Knicks: Founded in 1946, Madison Square Garden. Championships: 3.",
      "Philadelphia 76ers: Founded in 1946, Wells Fargo Center. Championships: 3.",
      "Toronto Raptors: Founded in 1995, Scotiabank Arena. Championships: 1.",
      "Chicago Bulls: Founded in 1966, United Center. Championships: 6.",
      "Cleveland Cavaliers: Founded in 1970, Rocket Mortgage FieldHouse. Championships: 1.",
      "Detroit Pistons: Founded in 1941, Little Caesars Arena. Championships: 3.",
      "Indiana Pacers: Founded in 1967, Gainbridge Fieldhouse. Championships: 0.",
      "Milwaukee Bucks: Founded in 1968, Fiserv Forum. Championships: 2.",
      "Atlanta Hawks: Founded in 1946, State Farm Arena. Championships: 1.",
      "Charlotte Hornets: Founded in 1988, Spectrum Center. Championships: 0.",
      "Miami Heat: Founded in 1988, Kaseya Center. Championships: 3.",
      "Orlando Magic: Founded in 1989, Kia Center. Championships: 0.",
      "Washington Wizards: Founded in 1961, Capital One Arena. Championships: 1.",
      "Dallas Mavericks: Founded in 1980, American Airlines Center. Championships: 1.",
      "Houston Rockets: Founded in 1967, Toyota Center. Championships: 2.",
      "Memphis Grizzlies: Founded in 1995, FedExForum. Championships: 0.",
      "New Orleans Pelicans: Founded in 2002, Smoothie King Center. Championships: 0.",
      "San Antonio Spurs: Founded in 1967, Frost Bank Center. Championships: 5.",
      "Denver Nuggets: Founded in 1967, Ball Arena. Championships: 1.",
      "Minnesota Timberwolves: Founded in 1989, Target Center. Championships: 0.",
      "Oklahoma City Thunder: Founded in 1967, Paycom Center. Championships: 1.",
      "Portland Trail Blazers: Founded in 1970, Moda Center. Championships: 1.",
      "Utah Jazz: Founded in 1974, Delta Center. Championships: 0.",
      "Golden State Warriors: Founded in 1946, Chase Center. Championships: 7.",
      "LA Clippers: Founded in 1970, Intuit Dome. Championships: 0.",
      "Los Angeles Lakers: Founded in 1946, Crypto.com Arena. Championships: 17.",
      "Phoenix Suns: Founded in 1968, Footprint Center. Championships: 0.",
      "Sacramento Kings: Founded in 1923, Golden 1 Center. Championships: 1."
    ],
    arenasTitle: "NBA Arenas & Live Directions",
    arenas: [
      { text: "Boston Celtics: TD Garden, 100 Legends Way, Boston, MA 02114", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=TD+Garden+Boston" },
      { text: "Brooklyn Nets: Barclays Center, 620 Atlantic Ave, Brooklyn, NY 11217", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Barclays+Center+Brooklyn" },
      { text: "New York Knicks: Madison Square Garden, 4 Pennsylvania Plaza, New York, NY 10001", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Madison+Square+Garden+New+York" },
      { text: "Philadelphia 76ers: Wells Fargo Center, 3601 S Broad St, Philadelphia, PA 19148", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Wells+Fargo+Center+Philadelphia" },
      { text: "Toronto Raptors: Scotiabank Arena, 40 Bay St, Toronto, ON M5J 2X2, Canada", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Scotiabank+Arena+Toronto" },
      { text: "Chicago Bulls: United Center, 1901 W Madison St, Chicago, IL 60612", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=United+Center+Chicago" },
      { text: "Cleveland Cavaliers: Rocket Mortgage FieldHouse, 1 Center Ct, Cleveland, OH 44115", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Rocket+Mortgage+FieldHouse+Cleveland" },
      { text: "Detroit Pistons: Little Caesars Arena, 2645 Woodward Ave, Detroit, MI 48201", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Little+Caesars+Arena+Detroit" },
      { text: "Indiana Pacers: Gainbridge Fieldhouse, 125 S Pennsylvania St, Indianapolis, IN 46204", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Gainbridge+Fieldhouse+Indianapolis" },
      { text: "Milwaukee Bucks: Fiserv Forum, 1111 Vel R Phillips Ave, Milwaukee, WI 53203", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Fiserv+Forum+Milwaukee" },
      { text: "Atlanta Hawks: State Farm Arena, 1 State Farm Dr, Atlanta, GA 30303", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=State+Farm+Arena+Atlanta" },
      { text: "Charlotte Hornets: Spectrum Center, 330 E Trade St, Charlotte, NC 28202", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Spectrum+Center+Charlotte" },
      { text: "Miami Heat: Kaseya Center, 601 Biscayne Blvd, Miami, FL 33132", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Kaseya+Center+Miami" },
      { text: "Orlando Magic: Kia Center, 400 W Church St, Orlando, FL 32801", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Kia+Center+Orlando" },
      { text: "Washington Wizards: Capital One Arena, 601 F St NW, Washington, DC 20004", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Capital+One+Arena+Washington" },
      { text: "Dallas Mavericks: American Airlines Center, 2500 Victory Ave, Dallas, TX 75219", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=American+Airlines+Center+Dallas" },
      { text: "Houston Rockets: Toyota Center, 1510 Polk St, Houston, TX 77002", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Toyota+Center+Houston" },
      { text: "Memphis Grizzlies: FedExForum, 191 Beale St, Memphis, TN 38103", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=FedExForum+Memphis" },
      { text: "New Orleans Pelicans: Smoothie King Center, 1501 Girod St, New Orleans, LA 70113", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Smoothie+King+Center+New+Orleans" },
      { text: "San Antonio Spurs: Frost Bank Center, 1 AT&T Center Pkwy, San Antonio, TX 78219", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Frost+Bank+Center+San+Antonio" },
      { text: "Denver Nuggets: Ball Arena, 1000 Chopper Cir, Denver, CO 80204", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Ball+Arena+Denver" },
      { text: "Minnesota Timberwolves: Target Center, 600 N 1st Ave, Minneapolis, MN 55403", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Target+Center+Minneapolis" },
      { text: "Oklahoma City Thunder: Paycom Center, 100 W Reno Ave, Oklahoma City, OK 73102", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Paycom+Center+Oklahoma+City" },
      { text: "Portland Trail Blazers: Moda Center, 1 N Center Ct St, Portland, OR 97227", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Moda+Center+Portland" },
      { text: "Utah Jazz: Delta Center, 301 W South Temple, Salt Lake City, UT 84101", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Delta+Center+Salt+Lake+City" },
      { text: "Golden State Warriors: Chase Center, 1 Warriors Way, San Francisco, CA 94158", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Chase+Center+San+Francisco" },
      { text: "LA Clippers: Intuit Dome, 3930 W Century Blvd, Inglewood, CA 90303", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Intuit+Dome+Inglewood" },
      { text: "Los Angeles Lakers: Crypto.com Arena, 1111 S Figueroa St, Los Angeles, CA 90015", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Crypto+Arena+Los+Angeles" },
      { text: "Phoenix Suns: Footprint Center, 201 E Jefferson St, Phoenix, AZ 85004", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Footprint+Center+Phoenix" },
      { text: "Sacramento Kings: Golden 1 Center, 500 David J Stern Walk, Sacramento, CA 95814", link: "Get Directions", url: "https://www.google.com/maps/search/?api=1&query=Golden+1+Center+Sacramento" }
    ],
    storeTitle: "Official NBA Store: Gear & Equipment",
    store: [
      { text: "Wilson NBA Authentic Series Official Game Ball: Size 7 indoor/outdoor genuine composite leather.", link: "Shop Wilson", url: "https://www.wilson.com/en-us/basketball/balls" },
      { text: "Spalding NBA Zi/O Excel Indoor Basketball: Elite grip soft composite channel ball.", link: "Shop Spalding", url: "https://www.spalding.com/basketball" },
      { text: "Nike Air Jordan Retro Series: Engineered court performance with iconic legacy silhouette.", link: "Shop Jordans", url: "https://www.nike.com/jordan" },
      { text: "Spalding Street Graffiti Edition: Deep rubber channels designed for outdoor pavement durability.", link: "Shop Street", url: "https://www.spalding.com" },
      { text: "Nike NBA Authentic City Edition Jerseys: Dri-FIT ADV licensed jerseys from all 30 NBA teams.", link: "Shop Jerseys", url: "https://store.nba.com" }
    ],
    contactsTitle: "NBA Headquarters & Fan Relations Support",
    contacts: [
      "📞 NBA League Pass Live Streaming Support Hotline: 1-844-622-8550 (Daily 9:00 AM - 1:00 AM ET)",
      "🛍️ NBA Store & Merchandising Support: 1-866-746-7622 (Orders, exchanges, billing inquiry)",
      "🏢 NBA Global Headquarters (New York HQ): +1 (212) 407-8000 / Olympic Tower, 645 5th Ave, New York, NY 10022",
      "📧 Fan Relations & Inquiries: fanrelations@nba.com",
      "📧 Streaming Support: leaguepass@nba.com"
    ]
  },
  es: {
    mainTitle: "Centro NBA",
    factPara: "Hecho Actual de la NBA:",
    nbaFact: "La NBA se fundó en 1946 como la Asociación de Baloncesto de América (BAA).",
    timeZoneLabel: "Seleccionar Zona Horaria:",
    languageLabel: "Seleccionar Idioma:",
    todayNewsTitle: "Noticias de Hoy de la NBA",
    newsTitle: "Últimas Noticias y Actualizaciones",
    playersTitle: "Directorio de Jugadores y Leyendas de la NBA",
    teamsTitle: "Franquicias de la NBA (30 Equipos)",
    arenasTitle: "Arenas de la NBA y Direcciones en Vivo",
    storeTitle: "Tienda Oficial de la NBA: Ropa y Balones",
    contactsTitle: "Sede de la NBA y Atención al Aficionado"
  },
  fr: {
    mainTitle: "Centre NBA",
    factPara: "Fait Actuel de la NBA:",
    nbaFact: "La NBA a été fondée en 1946 sous le nom de Basketball Association of America.",
    timeZoneLabel: "Sélectionner Fuseau Horaire:",
    languageLabel: "Sélectionner Langue:",
    todayNewsTitle: "Nouvelles NBA du Jour",
    newsTitle: "Dernières Nouvelles de la Ligue",
    playersTitle: "Répertoire des Joueurs et Légendes NBA",
    teamsTitle: "Franchises NBA (30 Équipes)",
    arenasTitle: "Arènes NBA et Itinéraires",
    storeTitle: "Boutique Officielle NBA",
    contactsTitle: "Siège NBA & Service Fan"
  },
  de: {
    mainTitle: "NBA-Hub",
    factPara: "Aktueller NBA-Fakt:",
    nbaFact: "Die NBA wurde 1946 als Basketball Association of America gegründet.",
    timeZoneLabel: "Zeitzone auswählen:",
    languageLabel: "Sprache auswählen:",
    todayNewsTitle: "Heutige NBA-Nachrichten",
    newsTitle: "Neueste Liga-Nachrichten",
    playersTitle: "NBA-Spieler & Legenden-Verzeichnis",
    teamsTitle: "NBA-Teams (30 Teams)",
    arenasTitle: "NBA-Arenen & Routenführung",
    storeTitle: "Offizieller NBA-Shop",
    contactsTitle: "NBA-Zentrale & Kundenservice"
  },
  pt: {
    mainTitle: "Hub da NBA",
    factPara: "Fato Atual da NBA:",
    nbaFact: "A NBA foi fundada em 1946 como a Basketball Association of America.",
    timeZoneLabel: "Selecionar Fuso Horário:",
    languageLabel: "Selecionar Idioma:",
    todayNewsTitle: "Notícias da NBA de Hoje",
    newsTitle: "Últimas Notícias da Liga",
    playersTitle: "Diretório de Jogadores e Lendas da NBA",
    teamsTitle: "Franquias da NBA (30 Equipes)",
    arenasTitle: "Arenas da NBA e Rotas",
    storeTitle: "Loja Oficial da NBA",
    contactsTitle: "Sede da NBA & Atendimento"
  },
  ja: {
    mainTitle: "NBAハブ",
    factPara: "現在のNBAの事実:",
    nbaFact: "NBAは1946年にアメリカ・バスケットボール協会（BAA）として創設されました。",
    timeZoneLabel: "タイムゾーンを選択:",
    languageLabel: "言語を選択:",
    todayNewsTitle: "本日のNBA最新ニュース",
    newsTitle: "最新のリーグニュースと速報",
    playersTitle: "NBA選手およびレジェンド名鑑",
    teamsTitle: "NBA全30チーム一覧",
    arenasTitle: "NBAアリーナとマップ・ナビゲーション",
    storeTitle: "公式NBAストア：ボール＆ギア",
    contactsTitle: "NBA本部・カスタマーサポート"
  },
  si: {
    mainTitle: "NBA හබ්",
    factPara: "වර්තමාන NBA කරුණ:",
    nbaFact: "NBA ලීගය 1946 දී ඇමරිකානු පැසිපන්දු සංගමය (BAA) ලෙස ආරම්භ විය.",
    timeZoneLabel: "කාල කලාපය තෝරන්න:",
    languageLabel: "භාෂාව තෝරන්න:",
    todayNewsTitle: "අද NBA පුවත්",
    newsTitle: "නවතම NBA ලීග් පුවත්",
    playersTitle: "NBA ක්‍රීඩකයන් සහ විශිෂ්ටයන්ගේ නාමාවලිය",
    teamsTitle: "NBA කණ්ඩායම් (කණ්ඩායම් 30)",
    arenasTitle: "NBA ක්‍රීඩාංගණ සහ මාර්ග විස්තර",
    storeTitle: "නිල NBA වෙළඳසැල: ක්‍රීඩා භාණ්ඩ",
    contactsTitle: "NBA මූලස්ථානය සහ පාරිභෝගික සහාය"
  }
};

/* -----------------------------------------------------
 * DEVELOPER, REVIEW EMAIL & RECAPTCHA CONSTANTS
 * ----------------------------------------------------- */
const DEV_ADMIN_EMAIL = "madusha.cmec@gmail.com";
const REVIEW_RECIPIENT_EMAIL = "vihanrandiramj@gmail.com";

function isDevAdmin(user) {
  if (!user || !user.email) return false;
  return user.email.toLowerCase().trim() === DEV_ADMIN_EMAIL.toLowerCase();
}

async function isDevWithQuestions(user) {
  if (!isDevAdmin(user)) return false;
  if (safeSession.getItem("nba_dev_verified") === user.email.toLowerCase().trim()) return true;
  const questionsCorrect = await checkDevQuestions();
  if (questionsCorrect) safeSession.setItem("nba_dev_verified", user.email.toLowerCase().trim());
  return questionsCorrect;
}

function checkDevQuestions() {
  return new Promise((resolve) => {
    const modal = document.getElementById("devQuestionsModal");
    const submitBtn = document.getElementById("submitDevQuestionsBtn");
    const cancelBtn = document.getElementById("closeDevQuestionsBtn");
    const q1Input = document.getElementById("devQ1");
    const q2Input = document.getElementById("devQ2");
    const q3Input = document.getElementById("devQ3");
    if (!modal || !submitBtn || !cancelBtn || !q1Input || !q2Input || !q3Input) return resolve(false);

    q1Input.value = "";
    q2Input.value = "";
    q3Input.value = "";
    modal.style.display = "flex";

    let settled = false;
    const cleanup = () => {
      cancelBtn.removeEventListener("click", onCancel);
      submitBtn.removeEventListener("click", onSubmit);
      modal.removeEventListener("click", onBackdrop);
    };
    const finish = (result) => {
      if (settled) return;
      settled = true;
      modal.style.display = "none";
      cleanup();
      resolve(result);
    };
    const onCancel = () => finish(false);
    const onBackdrop = (e) => { if (e.target === modal) finish(false); };
    const onSubmit = () => {
      const a1 = q1Input.value.trim().toLowerCase();
      const a2 = q2Input.value.trim().toLowerCase();
      const a3 = q3Input.value.trim().toLowerCase();
      finish(a1 === "protein" && a2 === "ranaweera" && a3 === "ivaan");
    };

    cancelBtn.addEventListener("click", onCancel);
    submitBtn.addEventListener("click", onSubmit);
    modal.addEventListener("click", onBackdrop);
  });
}

function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/* -----------------------------------------------------
 * 1B. GOOGLE reCAPTCHA v2 + FALLBACK CONTROLLER
 * ----------------------------------------------------- */
const recaptchaWidgetIds = {};
const captchaSolutions = { reg: 7, post: 9, feedback: 9, help: 9 };

function getRecaptchaSiteKey() {
  const key = window.NBA_RECAPTCHA_SITE_KEY;
  return typeof key === "string" && key.trim() && !key.includes("YOUR_") ? key.trim() : "";
}

function refreshCaptcha(type) {
  const n1 = Math.floor(Math.random() * 8) + 2;
  const n2 = Math.floor(Math.random() * 7) + 1;
  captchaSolutions[type] = n1 + n2;
  const qEl = document.getElementById(`${type}CaptchaQuestion`);
  if (qEl) qEl.textContent = `${n1} + ${n2} = ?`;
  const ansEl = document.getElementById(`${type}CaptchaAnswer`);
  if (ansEl) ansEl.value = "";
  const chkEl = document.getElementById(`${type}RobotCheck`);
  if (chkEl) chkEl.checked = false;
  if (typeof window.grecaptcha !== "undefined" && recaptchaWidgetIds[type] !== undefined) {
    try { window.grecaptcha.reset(recaptchaWidgetIds[type]); } catch {}
  }
}

function renderAllRecaptchaWidgets() {
  const siteKey = getRecaptchaSiteKey();
  if (!siteKey || !window.grecaptcha || typeof window.grecaptcha.render !== "function") return;
  ["reg", "post", "feedback", "help"].forEach((type) => {
    const slot = document.getElementById(`${type}RecaptchaWidget`);
    const fallback = document.getElementById(`${type}FallbackCaptcha`);
    if (!slot || recaptchaWidgetIds[type] !== undefined) return;
    try {
      recaptchaWidgetIds[type] = window.grecaptcha.render(slot, { sitekey: siteKey, theme: "dark" });
      if (fallback) fallback.style.display = "none";
    } catch {}
  });
}

function verifyRecaptchaFor(type) {
  const siteKey = getRecaptchaSiteKey();
  if (siteKey && window.grecaptcha && recaptchaWidgetIds[type] !== undefined) {
    const token = window.grecaptcha.getResponse(recaptchaWidgetIds[type]);
    if (!token) return { ok: false, error: "Please complete the Google reCAPTCHA ('I'm not a robot') check." };
    return { ok: true, token };
  }
  const robotCheck = document.getElementById(`${type}RobotCheck`);
  const ansInput = document.getElementById(`${type}CaptchaAnswer`);
  if (robotCheck && !robotCheck.checked) {
    return { ok: false, error: "Please check 'I'm not a robot' and solve the security check." };
  }
  const val = parseInt(ansInput?.value?.trim() || "", 10);
  if (Number.isNaN(val) || val !== captchaSolutions[type]) {
    refreshCaptcha(type);
    return { ok: false, error: "reCAPTCHA check failed: please solve the math security check correctly." };
  }
  return { ok: true, token: "" };
}

document.addEventListener("nba-recaptcha-ready", renderAllRecaptchaWidgets);

/* -----------------------------------------------------
 * 2. DUAL AUTH ENGINE (DYNAMIC FIREBASE + SANDBOX FALLBACK)
 * ----------------------------------------------------- */
function getPublicFirebaseConfig() {
  const config = window.NBA_FIREBASE_CONFIG;
  if (
    !config || typeof config !== "object"
    || typeof config.apiKey !== "string" || !config.apiKey || config.apiKey.includes("YOUR_")
    || typeof config.projectId !== "string" || !config.projectId || config.projectId.includes("YOUR_")
  ) return null;
  return config;
}

function getAuthMode() {
  if (window.location.protocol === "file:") return "demo";
  const manualMode = safeStorage.getItem("nba_auth_mode_manual");
  if (manualMode === "demo") return "demo";
  if (getPublicFirebaseConfig()) return "firebase";
  const saved = safeStorage.getItem("nba_firebase_config");
  if (!saved) return "demo";
  try {
    const parsed = JSON.parse(saved);
    if (!parsed.apiKey || parsed.apiKey.includes("Dummy") || parsed.apiKey.includes("YOUR_")) return "demo";
    return "firebase";
  } catch { return "demo"; }
}

function setAuthMode(mode, isManual = true) {
  safeStorage.setItem("nba_auth_mode", mode);
  if (isManual) safeStorage.setItem("nba_auth_mode_manual", mode);
}

function getStoredFirebaseConfig() {
  const pub = getPublicFirebaseConfig();
  if (pub) return pub;
  try {
    const saved = safeStorage.getItem("nba_firebase_config");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.apiKey && parsed.projectId) return parsed;
    }
  } catch {}
  return null;
}

function saveFirebaseConfig(config) {
  safeStorage.setItem("nba_firebase_config", JSON.stringify(config));
  setAuthMode("firebase", true);
}

let fb = null;
let firebaseApp = null;
let firebaseAuth = null;
let firestoreDb = null;
let firebaseStorage = null;
let liveFirebaseAvailable = false;

function isLiveMode() {
  return getAuthMode() === "firebase" && liveFirebaseAvailable && !!firebaseAuth && !!fb;
}

async function initFirebase() {
  if (getAuthMode() !== "firebase") return false;
  const config = getStoredFirebaseConfig();
  if (!config || !config.apiKey || config.apiKey.includes("Dummy") || config.apiKey.includes("YOUR_")) return false;
  try {
    const [appMod, authMod, fsMod, stMod, fnMod] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js"),
      import("https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js"),
      import("https://www.gstatic.com/firebasejs/11.10.0/firebase-storage.js"),
      import("https://www.gstatic.com/firebasejs/11.10.0/firebase-functions.js")
    ]);
    fb = { ...appMod, ...authMod, ...fsMod, ...stMod, ...fnMod };
    const existingApps = fb.getApps();
    firebaseApp = existingApps.length > 0 ? existingApps[0] : fb.initializeApp(config);
    firebaseAuth = fb.getAuth(firebaseApp);
    firestoreDb = fb.getFirestore(firebaseApp);
    if (config.storageBucket) {
      try { firebaseStorage = fb.getStorage(firebaseApp); } catch (e) { console.warn("Firebase Storage unavailable:", e); }
    }
    fb.setPersistence(firebaseAuth, fb.browserLocalPersistence).catch(() => {});
    liveFirebaseAvailable = true;
    return true;
  } catch (e) {
    console.warn("Firebase unavailable, running in Instant Sandbox Mode:", e);
    liveFirebaseAvailable = false;
    return false;
  }
}

/* -----------------------------------------------------
 * 3. SANDBOX AUTH PROVIDER
 * ----------------------------------------------------- */
const SandboxAuth = {
  listeners: [],
  getCurrentUser() {
    try { const raw = safeStorage.getItem("nba_sandbox_session"); return raw ? JSON.parse(raw) : null; }
    catch { return null; }
  },
  getUsers() {
    try { const raw = safeStorage.getItem("nba_sandbox_users"); return raw ? JSON.parse(raw) : {}; }
    catch { return {}; }
  },
  saveUsers(users) { safeStorage.setItem("nba_sandbox_users", JSON.stringify(users)); },
  setCurrentUser(user) {
    if (user) safeStorage.setItem("nba_sandbox_session", JSON.stringify(user));
    else safeStorage.removeItem("nba_sandbox_session");
    this.notify(user);
  },
  onAuthStateChanged(cb) {
    this.listeners.push(cb);
    cb(this.getCurrentUser());
    return () => { this.listeners = this.listeners.filter(l => l !== cb); };
  },
  notify(user) {
    this.listeners.forEach(cb => { try { cb(user); } catch (e) { console.error(e); } });
  },
  async signIn(email, password) {
    const users = this.getUsers();
    const user = users[email.toLowerCase()];
    if (!user || user.password !== password) {
      const err = new Error("Incorrect email or password.");
      err.code = "auth/invalid-credential";
      throw err;
    }
    const sessionUser = { uid: user.uid, email: user.email, displayName: user.displayName, photoURL: user.photoURL || null, emailVerified: !!user.emailVerified };
    this.setCurrentUser(sessionUser);
    return { user: sessionUser };
  },
  async signInDemoFan() {
    const demoEmail = "fan@nba.com";
    const users = this.getUsers();
    if (!users[demoEmail]) {
      users[demoEmail] = { uid: "demo_fan_2026", email: demoEmail, displayName: "Holiday Hoops Fan", password: "demo-password-local", emailVerified: true, createdAt: new Date().toISOString() };
      this.saveUsers(users);
    }
    const u = users[demoEmail];
    const sessionUser = { uid: u.uid, email: u.email, displayName: u.displayName, photoURL: u.photoURL || null, emailVerified: true };
    this.setCurrentUser(sessionUser);
    return { user: sessionUser };
  },
  async register(displayName, email, password) {
    const users = this.getUsers();
    const lowerEmail = email.toLowerCase();
    if (users[lowerEmail]) {
      const err = new Error("This email is already registered.");
      err.code = "auth/email-already-in-use";
      throw err;
    }
    const newUser = { uid: "user_" + Math.random().toString(36).substring(2, 9), email, displayName, password, emailVerified: false, createdAt: new Date().toISOString() };
    users[lowerEmail] = newUser;
    this.saveUsers(users);
    const sessionUser = { uid: newUser.uid, email: newUser.email, displayName: newUser.displayName, photoURL: null, emailVerified: false };
    this.setCurrentUser(sessionUser);
    return { user: sessionUser };
  },
  async signOut() { this.setCurrentUser(null); },
  async verifyEmail() {
    const current = this.getCurrentUser();
    if (!current) return;
    const users = this.getUsers();
    const lower = current.email.toLowerCase();
    if (users[lower]) { users[lower].emailVerified = true; this.saveUsers(users); }
    current.emailVerified = true;
    this.setCurrentUser(current);
  },
  async resetPassword(email) {
    if (!this.getUsers()[email.toLowerCase()]) {
      const err = new Error("No account found with this email.");
      err.code = "auth/user-not-found";
      throw err;
    }
    return true;
  },
  async updateProfile(updates) {
    const current = this.getCurrentUser();
    if (!current) throw new Error("No active user session.");
    const users = this.getUsers();
    const lower = current.email.toLowerCase();
    if (users[lower]) {
      if (updates.displayName !== undefined) users[lower].displayName = updates.displayName;
      if (updates.photoURL !== undefined) users[lower].photoURL = updates.photoURL;
      this.saveUsers(users);
    }
    if (updates.displayName !== undefined) current.displayName = updates.displayName;
    if (updates.photoURL !== undefined) current.photoURL = updates.photoURL;
    this.setCurrentUser(current);
    return current;
  }
};

/* -----------------------------------------------------
 * 3B. PROFILE METADATA, GROWTH & PRESENCE
 * ----------------------------------------------------- */
function getUserProfileMeta(uid) {
  if (!uid) return {};
  try { const raw = safeStorage.getItem(`nba_profile_meta_${uid}`); return raw ? JSON.parse(raw) : {}; }
  catch { return {}; }
}

function saveUserProfileMeta(uid, meta) {
  if (!uid) return meta;
  try {
    const updated = { ...getUserProfileMeta(uid), ...meta };
    safeStorage.setItem(`nba_profile_meta_${uid}`, JSON.stringify(updated));
    return updated;
  } catch { return meta; }
}

function updateMemberCount(user, isLive) {
  const countEl = document.getElementById("memberCount");
  if (!countEl) return;
  if (user && isLive) {
    try {
      const savedMembers = JSON.parse(safeStorage.getItem("nba_seen_members_v1") || "[]");
      const members = Array.isArray(savedMembers) ? savedMembers : [];
      const memberId = user.uid || String(user.email || "").toLowerCase();
      if (memberId && !members.includes(memberId)) {
        members.push(memberId);
        safeStorage.setItem("nba_seen_members_v1", JSON.stringify(members));
      }
      const creationDate = user.metadata?.creationTime || user.createdAt;
      if (memberId && creationDate && !Number.isNaN(new Date(creationDate).getTime())) {
        const savedDates = JSON.parse(safeStorage.getItem("nba_member_join_dates_v1") || "{}");
        const joinDates = savedDates && typeof savedDates === "object" && !Array.isArray(savedDates) ? savedDates : {};
        joinDates[memberId] = new Date(creationDate).toISOString();
        safeStorage.setItem("nba_member_join_dates_v1", JSON.stringify(joinDates));
      }
    } catch {}
  }
  let count = 0;
  if (isLive) {
    try {
      const savedMembers = JSON.parse(safeStorage.getItem("nba_seen_members_v1") || "[]");
      count = Array.isArray(savedMembers) ? savedMembers.length : 0;
    } catch {}
  } else {
    count = Object.keys(SandboxAuth.getUsers()).length;
  }
  countEl.textContent = String(count);
  renderMemberGrowthChart();
}

function getMemberJoinDates() {
  if (!isLiveMode()) {
    return Object.values(SandboxAuth.getUsers()).map(u => u.createdAt).filter(v => v && !Number.isNaN(new Date(v).getTime())).map(v => new Date(v));
  }
  try {
    const raw = JSON.parse(safeStorage.getItem("nba_member_join_dates_v1") || "{}");
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return [];
    return Object.values(raw).filter(v => v && !Number.isNaN(new Date(v).getTime())).map(v => new Date(v));
  } catch { return []; }
}

let memberGrowthPeriod = "day";
function getGrowthBuckets(period, now = new Date()) {
  const bucketCount = period === "day" ? 14 : period === "week" || period === "month" ? 12 : 5;
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfWeek = d => { const s = new Date(d.getFullYear(), d.getMonth(), d.getDate()); s.setDate(s.getDate() - ((s.getDay() + 6) % 7)); return s; };
  return Array.from({ length: bucketCount }, (_, index) => {
    const offset = index - bucketCount + 1;
    let start, next, label;
    if (period === "day") {
      start = new Date(end); start.setDate(start.getDate() + offset);
      next = new Date(start); next.setDate(next.getDate() + 1);
      label = start.toLocaleDateString(undefined, { month: "short", day: "numeric" });
    } else if (period === "week") {
      start = startOfWeek(end); start.setDate(start.getDate() + offset * 7);
      next = new Date(start); next.setDate(next.getDate() + 7);
      label = start.toLocaleDateString(undefined, { month: "short", day: "numeric" });
    } else if (period === "month") {
      start = new Date(end.getFullYear(), end.getMonth() + offset, 1);
      next = new Date(start.getFullYear(), start.getMonth() + 1, 1);
      label = start.toLocaleDateString(undefined, { month: "short", year: "2-digit" });
    } else {
      start = new Date(end.getFullYear() + offset, 0, 1);
      next = new Date(start.getFullYear() + 1, 0, 1);
      label = String(start.getFullYear());
    }
    return { start, next, label, count: 0 };
  });
}

function renderMemberGrowthChart() {
  const chart = document.getElementById("memberGrowthChart");
  if (!chart) return;
  const buckets = getGrowthBuckets(memberGrowthPeriod);
  getMemberJoinDates().forEach(joinedAt => {
    const bucket = buckets.find(item => joinedAt >= item.start && joinedAt < item.next);
    if (bucket) bucket.count += 1;
  });
  const summary = document.getElementById("memberGrowthSummary");
  const rangeTotal = buckets.reduce((t, b) => t + b.count, 0);
  if (summary) {
    const periodLabel = { day: "14 days", week: "12 weeks", month: "12 months", year: "5 years" }[memberGrowthPeriod];
    summary.textContent = `${rangeTotal} member${rangeTotal === 1 ? "" : "s"} joined in the selected ${periodLabel}.`;
  }
  const width = 720, height = 250, left = 44, right = 12, top = 14, bottom = 40;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const maxValue = Math.max(1, ...buckets.map(b => b.count));
  const points = buckets.map((b, i) => ({
    x: left + (buckets.length === 1 ? plotWidth / 2 : (i / (buckets.length - 1)) * plotWidth),
    y: top + plotHeight - (b.count / maxValue) * plotHeight, ...b
  }));
  const svgNs = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNs, "svg");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("role", "presentation");
  svg.setAttribute("class", "member-growth-svg");

  [0, Math.ceil(maxValue / 2), maxValue].filter((v, i, a) => a.indexOf(v) === i).forEach(val => {
    const y = top + plotHeight - (val / maxValue) * plotHeight;
    const line = document.createElementNS(svgNs, "line");
    line.setAttribute("x1", String(left)); line.setAttribute("x2", String(width - right));
    line.setAttribute("y1", String(y)); line.setAttribute("y2", String(y));
    line.setAttribute("class", "member-growth-gridline");
    svg.appendChild(line);
    const label = document.createElementNS(svgNs, "text");
    label.setAttribute("x", String(left - 10)); label.setAttribute("y", String(y + 4));
    label.setAttribute("text-anchor", "end"); label.setAttribute("class", "member-growth-axis-label");
    label.textContent = String(val);
    svg.appendChild(label);
  });
  const path = document.createElementNS(svgNs, "polyline");
  path.setAttribute("points", points.map(p => `${p.x},${p.y}`).join(" "));
  path.setAttribute("class", "member-growth-line");
  svg.appendChild(path);
  points.forEach((p, i) => {
    const c = document.createElementNS(svgNs, "circle");
    c.setAttribute("cx", String(p.x)); c.setAttribute("cy", String(p.y)); c.setAttribute("r", "3.5");
    c.setAttribute("class", "member-growth-point");
    const t = document.createElementNS(svgNs, "title"); t.textContent = `${p.label}: ${p.count} joined`;
    c.appendChild(t); svg.appendChild(c);
    if (i % Math.ceil(points.length / 7) === 0 || i === points.length - 1) {
      const l = document.createElementNS(svgNs, "text");
      l.setAttribute("x", String(p.x)); l.setAttribute("y", String(height - 12));
      l.setAttribute("text-anchor", "middle"); l.setAttribute("class", "member-growth-axis-label");
      l.textContent = p.label; svg.appendChild(l);
    }
  });
  chart.replaceChildren(svg);
}

function setupMemberGrowthChart() {
  document.querySelectorAll(".growth-period-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      memberGrowthPeriod = btn.dataset.period || "day";
      document.querySelectorAll(".growth-period-btn").forEach(item => {
        const active = item === btn;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      renderMemberGrowthChart();
    });
  });
  renderMemberGrowthChart();
}

const ONLINE_PRESENCE_PREFIX = "nba_online_member_v1_";
const onlinePresenceSessionId = `tab_${Date.now()}_${Math.random().toString(36).slice(2)}`;

function getOnlineMemberIds() {
  const onlineIds = new Set();
  const minimumLastSeen = Date.now() - 90000;
  try {
    for (const key of safeStorage.keys()) {
      if (!key || !key.startsWith(ONLINE_PRESENCE_PREFIX)) continue;
      const entry = JSON.parse(safeStorage.getItem(key) || "null");
      if (entry && typeof entry.memberId === "string" && entry.lastSeen >= minimumLastSeen) onlineIds.add(entry.memberId);
      else if (entry) safeStorage.removeItem(key);
    }
  } catch {}
  return onlineIds;
}

function refreshOnlineMemberCount() {
  const countEl = document.getElementById("onlineMemberCount");
  if (countEl) countEl.textContent = String(getOnlineMemberIds().size);
}

function updateOnlinePresence(user) {
  const presenceKey = `${ONLINE_PRESENCE_PREFIX}${onlinePresenceSessionId}`;
  const memberId = user ? user.uid || String(user.email || "").toLowerCase() : null;
  if (memberId) safeStorage.setItem(presenceKey, JSON.stringify({ memberId, lastSeen: Date.now() }));
  else safeStorage.removeItem(presenceKey);
  refreshOnlineMemberCount();
}

function getActiveUser() { return isLiveMode() ? firebaseAuth.currentUser : SandboxAuth.getCurrentUser(); }

/* -----------------------------------------------------
 * 4. HUMAN-FRIENDLY ERROR MESSAGING
 * ----------------------------------------------------- */
function getFirebaseErrorMessage(error) {
  if (!error) return "An unexpected error occurred.";
  const rawMsg = (error.message || "").toLowerCase();
  const code = (error.code || "").toLowerCase();
  if (rawMsg.includes("api-key-not-valid") || rawMsg.includes("invalid-api-key") || code.includes("api-key-not-valid") || code.includes("invalid-api-key")) {
    return `⚠️ Firebase API Key is invalid or missing. Check firebase-config.js or click "⚙️ Firebase Setup".`;
  }
  if (rawMsg.includes("unauthorized-domain") || code.includes("unauthorized-domain")) {
    return `🔒 Domain Unauthorized: Add '${window.location.hostname || "localhost"}' in Firebase Console > Authentication > Settings > Authorized Domains.`;
  }
  const errorMessages = {
    "auth/email-already-in-use": "This email address is already registered. Please sign in or reset your password.",
    "auth/invalid-email": "The email format is invalid. Please check and try again.",
    "auth/weak-password": "The password is too weak. Please use at least 6 characters.",
    "auth/invalid-credential": "Incorrect email or password. Please verify and try again.",
    "auth/user-not-found": "No account found with this email. Please register first.",
    "auth/wrong-password": "Incorrect password. If you forgot your password, click 'Forgot Password'.",
    "auth/too-many-requests": "Access temporarily blocked due to many failed attempts. Please wait a moment.",
    "auth/network-request-failed": "Network error. Please check your internet connection.",
    "auth/operation-not-allowed": "Enable Google / GitHub in Firebase Console > Authentication > Sign-in method first.",
    "auth/popup-blocked": "Your browser blocked the sign-in window. Allow pop-ups and try again.",
    "auth/operation-not-supported-in-this-environment": "OAuth sign-in requires http:// or https:// (host via 'firebase deploy' or local server, not file://).",
    "auth/popup-closed-by-user": "The sign-in window was closed before sign-in finished.",
    "auth/cancelled-popup-request": "A sign-in request is already in progress.",
    "auth/account-exists-with-different-credential": "An account already exists with this email using a different sign-in provider.",
    "auth/credential-already-in-use": "This account is already linked to another member account."
  };
  return errorMessages[code] || error.message || "Authentication failed. Code: " + (error.code || "unknown");
}

/* -----------------------------------------------------
 * 5. FEEDBACK NOTIFICATIONS
 * ----------------------------------------------------- */
function showAuthMessage(text, isSuccess = false, showSwitchToDemo = false, extraAction = null) {
  const msgEl = document.getElementById("authMessage");
  if (!msgEl) return;
  let content = `<span>${escapeHtml(text)}</span>`;
  if (showSwitchToDemo) {
    content += ` <button id="quickSwitchToDemoBtn" type="button" style="margin-left: 8px; padding: 4px 10px; font-size: 12px; background: #00d9ff; color: #000; border-radius: 6px; font-weight: bold; cursor: pointer;">⚡ Use Instant Demo Mode</button>`;
  }
  if (extraAction && extraAction.id && extraAction.label) {
    content += ` <button id="${escapeHtml(extraAction.id)}" type="button" style="margin-left: 8px; padding: 4px 12px; font-size: 12px; background: #00d9ff; color: #050b14; border-radius: 6px; font-weight: 700; cursor: pointer; border: none;">${escapeHtml(extraAction.label)}</button>`;
  }
  msgEl.innerHTML = content;
  msgEl.className = isSuccess ? "success" : "error";
  msgEl.style.display = "block";
  document.getElementById("quickSwitchToDemoBtn")?.addEventListener("click", () => { setAuthMode("demo", true); window.location.reload(); });
  if (extraAction && extraAction.id && typeof extraAction.onClick === "function") {
    document.getElementById(extraAction.id)?.addEventListener("click", extraAction.onClick);
  }
}

function clearAuthMessage() {
  const msgEl = document.getElementById("authMessage");
  if (!msgEl) return;
  msgEl.textContent = "";
  msgEl.className = "";
  msgEl.style.display = "none";
}

/* -----------------------------------------------------
 * 6. LANGUAGE & LOCALIZATION CONTROLLER
 * ----------------------------------------------------- */
let currentLocale = "en";
function setLanguage(lang) {
  const fallback = translations.en;
  const trans = translations[lang] || fallback;
  currentLocale = lang;
  safeStorage.setItem("nba_hub_language", lang);
  ["languageSelect", "signInLanguageSelect"].forEach(id => {
    const select = document.getElementById(id);
    if (select && Array.from(select.options).some(o => o.value === lang)) select.value = lang;
  });
  const updateText = (id, text) => { const el = document.getElementById(id); if (el && text) el.textContent = text; };
  updateText("mainTitle", trans.mainTitle || fallback.mainTitle);
  updateText("timeZoneLabel", trans.timeZoneLabel || fallback.timeZoneLabel);
  updateText("languageLabel", trans.languageLabel || fallback.languageLabel);
  updateText("todayNewsTitle", trans.todayNewsTitle || fallback.todayNewsTitle);
  updateText("newsTitle", trans.newsTitle || fallback.newsTitle);
  updateText("playersTitle", trans.playersTitle || fallback.playersTitle);
  updateText("teamsTitle", trans.teamsTitle || fallback.teamsTitle);
  updateText("arenasTitle", trans.arenasTitle || fallback.arenasTitle);
  updateText("storeTitle", trans.storeTitle || fallback.storeTitle);
  updateText("contactsTitle", trans.contactsTitle || fallback.contactsTitle);

  const factPara = document.getElementById("factPara");
  if (factPara) {
    factPara.innerHTML = `${escapeHtml(trans.factPara || fallback.factPara)} <span id="nbaFact" style="color:#00d9ff; font-weight:600;">${escapeHtml(trans.nbaFact || fallback.nbaFact)}</span>`;
  }
  const todayList = document.getElementById("todayNewsList");
  if (todayList) todayList.innerHTML = (trans.todayNews || fallback.todayNews).map(item => `<li>🏀 ${escapeHtml(item)}</li>`).join("");

  const playersList = document.getElementById("playersList");
  if (playersList) {
    playersList.innerHTML = (trans.players || fallback.players).map(item => {
      const parts = item.split(" - ");
      return `<li><strong style="color:#00d9ff;">${escapeHtml(parts[0])}</strong>: ${escapeHtml(parts.slice(1).join(" - "))}</li>`;
    }).join("");
  }
  const generalNewsList = document.getElementById("generalNewsList");
  if (generalNewsList) generalNewsList.innerHTML = (trans.news || fallback.news).map(item => `<li>📰 ${escapeHtml(item)}</li>`).join("");

  const teamsList = document.getElementById("teamsList");
  if (teamsList) {
    teamsList.innerHTML = (trans.teams || fallback.teams).map(item => {
      const colonIdx = item.indexOf(":");
      const teamName = colonIdx > -1 ? item.substring(0, colonIdx) : item;
      const rest = colonIdx > -1 ? item.substring(colonIdx + 1) : "";
      return `<li><strong style="color:#00d9ff;">${escapeHtml(teamName)}:</strong>${escapeHtml(rest)}</li>`;
    }).join("");
  }
  const arenasList = document.getElementById("arenasList");
  if (arenasList) {
    arenasList.innerHTML = (trans.arenas || fallback.arenas).map(item => {
      const text = item.text || item;
      const linkText = item.link || "Get Directions";
      const mapUrl = item.url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(text)}`;
      return `<li><span>${escapeHtml(text)}</span> <a href="${escapeHtml(mapUrl)}" target="_blank" rel="noopener noreferrer" style="margin-left: 8px;">📍 ${escapeHtml(linkText)}</a></li>`;
    }).join("");
  }
  const storeList = document.getElementById("storeList");
  if (storeList) {
    storeList.innerHTML = (trans.store || fallback.store).map(item => `
      <div class="store-card">
        <div><h4 style="margin:0 0 6px 0;">🏀 NBA Equipment</h4><p style="margin:0; font-size:14px;">${escapeHtml(item.text)}</p></div>
        <a href="${escapeHtml(item.url || "https://store.nba.com")}" target="_blank" rel="noopener noreferrer">🛍️ ${escapeHtml(item.link || "Shop Now")}</a>
      </div>`).join("");
  }
  const contactsUl = document.getElementById("contactsList");
  if (contactsUl) contactsUl.innerHTML = (trans.contacts || fallback.contacts).map(item => `<li>${escapeHtml(item)}</li>`).join("");
  updateTimeDisplay();
}

/* -----------------------------------------------------
 * 7. TIME ZONE CLOCK
 * ----------------------------------------------------- */
function updateTimeDisplay() {
  const select = document.getElementById("timeZoneSelect");
  const timeZone = select ? select.value : "America/New_York";
  const now = new Date();
  try {
    const formatted = new Intl.DateTimeFormat(currentLocale, {
      timeZone, weekday: "short", year: "numeric", month: "short", day: "numeric",
      hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true
    }).format(now);
    const clockEl = document.getElementById("currentTime");
    if (clockEl) {
      clockEl.innerHTML = `🕒 <strong>${escapeHtml(formatted)}</strong> <span style="color:#94a3b8; font-size:13px;">(${escapeHtml(timeZone.replace(/_/g, " "))})</span>`;
    }
  } catch (err) { console.error("Time format error:", err); }
}

/* -----------------------------------------------------
 * 8. GLOBAL SEARCH
 * ----------------------------------------------------- */
function executeSearch() {
  const searchInput = document.getElementById("searchInput");
  const resultsContainer = document.getElementById("searchResults");
  if (!searchInput || !resultsContainer) return;
  const rawQuery = searchInput.value.trim();
  const queryLower = rawQuery.toLowerCase();
  resultsContainer.innerHTML = "";
  if (!queryLower) { resultsContainer.style.display = "none"; return; }

  const results = [];
  const en = translations.en;
  (en.teams || []).forEach(t => { if (t.toLowerCase().includes(queryLower)) results.push(`<p><strong>🛡️ Team:</strong> ${escapeHtml(t)}</p>`); });
  (en.players || []).forEach(p => { if (p.toLowerCase().includes(queryLower)) results.push(`<p><strong>⭐ Player:</strong> ${escapeHtml(p)}</p>`); });
  [...(en.todayNews || []), ...(en.news || [])].forEach(n => { if (n.toLowerCase().includes(queryLower)) results.push(`<p><strong>📰 News:</strong> ${escapeHtml(n)}</p>`); });
  (en.arenas || []).forEach(a => {
    const text = typeof a === "object" ? a.text : a;
    if (text.toLowerCase().includes(queryLower)) results.push(`<p><strong>🏟️ Arena:</strong> ${escapeHtml(text)}</p>`);
  });

  const safeQuery = escapeHtml(rawQuery);
  resultsContainer.innerHTML = results.length > 0
    ? `<h4 style="margin:0 0 10px 0; color:#fbbf24;">Found ${results.length} result(s) for "${safeQuery}":</h4>` + results.join("")
    : `<p style="color:#f87171;">No matching records found for "${safeQuery}". Try searching for 'Lakers', 'Curry', or 'Garden'.</p>`;
  resultsContainer.style.display = "block";
}

/* -----------------------------------------------------
 * 9. UNIFIED AUTH HANDLERS (GOOGLE, GITHUB, EMAIL, DEMO)
 * ----------------------------------------------------- */
let handleAuthChangeRef = null;
let firebaseAuthBound = false;

function refreshAuthModeBadge() {
  const authModeIndicator = document.getElementById("authModeIndicator");
  if (!authModeIndicator) return;
  if (isLiveMode()) {
    authModeIndicator.textContent = "● Live Firebase Cloud";
    authModeIndicator.className = "auth-mode-badge live";
  } else {
    authModeIndicator.textContent = "⚡ Instant Sandbox Mode";
    authModeIndicator.className = "auth-mode-badge demo";
  }
}

function attachLiveFirebaseAuthObserver() {
  if (!isLiveMode() || firebaseAuthBound || !handleAuthChangeRef) return;
  firebaseAuthBound = true;
  refreshAuthModeBadge();
  const socialSignInStatus = document.getElementById("socialSignInStatus");
  const setSocialSignInStatus = (message, state = "") => {
    if (!socialSignInStatus) return;
    socialSignInStatus.textContent = message;
    socialSignInStatus.dataset.state = state;
  };
  fb.getRedirectResult(firebaseAuth)
    .then(async (credential) => {
      if (!credential?.user) return;
      if (isUserBanned(credential.user.email)) {
        await fb.signOut(firebaseAuth);
        setSocialSignInStatus("This account is suspended and cannot sign in.", "error");
        return;
      }
      setSocialSignInStatus(`Signed in as ${credential.user.displayName || credential.user.email}.`, "success");
      showToast(`Welcome, ${credential.user.displayName || credential.user.email}!`, "success");
    })
    .catch((error) => {
      if (error?.code && error.code !== "auth/no-auth-event") {
        setSocialSignInStatus(getFirebaseErrorMessage(error), "error");
      }
    });
  fb.onAuthStateChanged(firebaseAuth, handleAuthChangeRef);
}

function setupAuthListeners() {
  const socialSignInStatus = document.getElementById("socialSignInStatus");
  const setSocialSignInStatus = (message, state = "") => {
    if (!socialSignInStatus) return;
    socialSignInStatus.textContent = message;
    socialSignInStatus.dataset.state = state;
  };
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const profileCard = document.getElementById("profile");
  const editProfileForm = document.getElementById("editProfileForm");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const regUsernameInput = document.getElementById("regUsername");
  const regEmailInput = document.getElementById("regEmail");
  const regPasswordInput = document.getElementById("regPassword");
  const regConfirmPasswordInput = document.getElementById("regConfirmPassword");

  refreshAuthModeBadge();

  document.getElementById("showRegisterBtn")?.addEventListener("click", (e) => {
    e.preventDefault(); clearAuthMessage();
    if (loginForm) loginForm.style.display = "none";
    if (registerForm) registerForm.style.display = "block";
    renderAllRecaptchaWidgets();
  });
  document.getElementById("cancelRegisterBtn")?.addEventListener("click", (e) => {
    e.preventDefault(); clearAuthMessage();
    if (registerForm) registerForm.style.display = "none";
    if (loginForm) loginForm.style.display = "block";
  });
  document.getElementById("showPasswordSignIn")?.addEventListener("change", function () { if (passwordInput) passwordInput.type = this.checked ? "text" : "password"; });
  document.getElementById("showPasswordReg")?.addEventListener("change", function () { if (regPasswordInput) regPasswordInput.type = this.checked ? "text" : "password"; });
  document.getElementById("showConfirmPasswordReg")?.addEventListener("change", function () { if (regConfirmPasswordInput) regConfirmPasswordInput.type = this.checked ? "text" : "password"; });

  document.getElementById("demoSignInBtn")?.addEventListener("click", async (e) => {
    e.preventDefault(); clearAuthMessage();
    setAuthMode("demo", true); refreshAuthModeBadge();
    const cred = await SandboxAuth.signInDemoFan();
    showAuthMessage(`Signed in as ${cred.user.displayName} (Sandbox Demo)!`, true);
    showToast("Signed in! You can now chat, post, vote, and edit your profile.", "success");
  });

  const signInWithSocialProvider = async (providerType, providerName) => {
    const button = document.querySelector(`[data-social-provider="${providerName.toLowerCase()}"]`);

    if (window.location.protocol === "file:") {
      const msg = `Google & GitHub sign-in cannot run on file://. Open your hosted Firebase URL (https://nba-hub-xyz-lk.web.app) or http://localhost, or use 1-Click Demo Sign-In.`;
      setSocialSignInStatus(msg, "error");
      showAuthMessage(msg, false, true);
      return;
    }

    if (!isLiveMode() && getStoredFirebaseConfig()) {
      setAuthMode("firebase", true);
      const connected = await initFirebase();
      if (connected) attachLiveFirebaseAuthObserver();
    }

    if (!isLiveMode()) {
      setSocialSignInStatus(`Firebase could not connect. Check your internet connection or Firebase Config.`, "error");
      showToast("Use 1-Click Demo Sign-In while offline.", "error");
      return;
    }

    const provider = providerType === "google" ? new fb.GoogleAuthProvider() : new fb.GithubAuthProvider();
    if (providerType === "google") {
      provider.setCustomParameters({ prompt: "select_account" });
    } else {
      provider.addScope("read:user");
      provider.addScope("user:email");
    }

    if (button) button.disabled = true;
    setSocialSignInStatus(`Opening ${providerName} sign-in…`);
    clearAuthMessage();
    try {
      const credential = await fb.signInWithPopup(firebaseAuth, provider);
      if (isUserBanned(credential.user.email)) {
        await fb.signOut(firebaseAuth);
        setSocialSignInStatus("This account is suspended and cannot sign in.", "error");
        return;
      }
      const display = credential.user.displayName || credential.user.email || `${providerName} Member`;
      setSocialSignInStatus(`✓ Signed in with ${providerName} as ${display}.`, "success");
      showToast(`Welcome, ${display}!`, "success");
    } catch (error) {
      let signInError = error;
      if (
        error?.code === "auth/popup-blocked"
        || error?.code === "auth/operation-not-supported-in-this-environment"
        || error?.code === "auth/cancelled-popup-request"
      ) {
        setSocialSignInStatus(`Pop-up blocked — redirecting to ${providerName} sign-in…`);
        try {
          await fb.signInWithRedirect(firebaseAuth, provider);
          return;
        } catch (redirectError) {
          signInError = redirectError;
        }
      }
      const errMsg = getFirebaseErrorMessage(signInError);
      setSocialSignInStatus(errMsg, "error");
      showAuthMessage(errMsg, false);
    } finally {
      if (button) button.disabled = false;
    }
  };

  document.getElementById("googleSignInBtn")?.addEventListener("click", () => void signInWithSocialProvider("google", "Google"));
  document.getElementById("githubSignInBtn")?.addEventListener("click", () => void signInWithSocialProvider("github", "GitHub"));

  document.getElementById("signInBtn")?.addEventListener("click", async (e) => {
    e.preventDefault(); clearAuthMessage();
    const email = usernameInput?.value.trim();
    const password = passwordInput?.value;
    if (!email || !password) return showAuthMessage("Please enter your email and password.");
    if (isUserBanned(email)) return showAuthMessage("🚫 Account Suspended by Developer Admin.", false);
    try {
      showAuthMessage("Verifying credentials...", true);
      if (isLiveMode()) {
        const cred = await fb.signInWithEmailAndPassword(firebaseAuth, email, password);
        showAuthMessage(`Welcome back, ${cred.user.displayName || cred.user.email}!`, true);
      } else {
        const cred = await SandboxAuth.signIn(email, password);
        showAuthMessage(`Welcome back, ${cred.user.displayName || cred.user.email}! (Demo Mode)`, true);
      }
      if (passwordInput) passwordInput.value = "";
    } catch (error) {
      showAuthMessage(getFirebaseErrorMessage(error), false, (error.message || "").toLowerCase().includes("api-key"));
    }
  });

  document.getElementById("registerBtn")?.addEventListener("click", async (e) => {
    e.preventDefault(); clearAuthMessage();
    const displayName = regUsernameInput?.value.trim();
    const email = regEmailInput?.value.trim();
    const password = regPasswordInput?.value;
    const confirmPassword = regConfirmPasswordInput?.value;
    if (!displayName || !email || !password || !confirmPassword) return showAuthMessage("All registration fields are required.");
    if (isUserBanned(email)) return showAuthMessage("🚫 Registration Blocked: This email address is suspended.", false);
    if (!document.getElementById("regAgeVerification")?.checked) return showAuthMessage("Age Verification Required: You must be 13+ years old.");
    if (!document.getElementById("regSafetyOath")?.checked) return showAuthMessage("Safety Verification Required: Please accept the safety oath.");

    const captchaResult = verifyRecaptchaFor("reg");
    if (!captchaResult.ok) return showAuthMessage(captchaResult.error, false);

    if (password.length < 6) return showAuthMessage("Password must have at least 6 characters.");
    if (password !== confirmPassword) return showAuthMessage("Passwords do not match.");

    try {
      showAuthMessage("Creating verified NBA Member profile...", true);
      let createdUser = null;
      if (isLiveMode()) {
        const userCred = await fb.createUserWithEmailAndPassword(firebaseAuth, email, password);
        await fb.updateProfile(userCred.user, { displayName });
        createdUser = userCred.user;
        try { await fb.sendEmailVerification(userCred.user); showAuthMessage(`Account verified & created! Verification link sent to ${email}.`, true); }
        catch { showAuthMessage("Account verified & created! Welcome to NBA Hub.", true); }
      } else {
        const cred = await SandboxAuth.register(displayName, email, password);
        createdUser = cred.user;
        showAuthMessage(`Account created & safety verified! Welcome, ${displayName}!`, true);
      }
      if (createdUser) saveUserProfileMeta(createdUser.uid, { ageVerified: true, safetyVerified: true, favoriteTeam: "All-NBA / League Fan" });
      if (regPasswordInput) regPasswordInput.value = "";
      if (regConfirmPasswordInput) regConfirmPasswordInput.value = "";
      refreshCaptcha("reg");
    } catch (error) {
      const errCode = error?.code || "", errMsg = error?.message || "";
      if (errCode === "auth/email-already-in-use" || errMsg.toLowerCase().includes("already registered")) {
        showAuthMessage("⚠️ This email address is already registered.", false, false, {
          id: "quickSwitchToSignInFromRegBtn", label: "🔑 Sign In Instead",
          onClick: () => {
            clearAuthMessage();
            if (registerForm) registerForm.style.display = "none";
            if (loginForm) loginForm.style.display = "block";
            if (usernameInput) usernameInput.value = email;
            if (passwordInput) { passwordInput.value = ""; passwordInput.focus(); }
          }
        });
      } else {
        showAuthMessage(getFirebaseErrorMessage(error), false, errMsg.toLowerCase().includes("api-key"));
      }
      refreshCaptcha("reg");
    }
  });

  document.getElementById("forgotPasswordBtn")?.addEventListener("click", async (e) => {
    e.preventDefault(); clearAuthMessage();
    const email = usernameInput?.value.trim();
    if (!email) return showAuthMessage("Please enter your email in the field above to receive a password reset link.");
    try {
      if (isLiveMode()) { await fb.sendPasswordResetEmail(firebaseAuth, email); showAuthMessage(`Password reset link dispatched to ${email}.`, true); }
      else { await SandboxAuth.resetPassword(email); showAuthMessage("Demo password reset sent! (Password unchanged in demo)", true); }
    } catch (error) { showAuthMessage(getFirebaseErrorMessage(error), false); }
  });

  document.getElementById("signOutBtn")?.addEventListener("click", async (e) => {
    e.preventDefault(); clearAuthMessage();
    try {
      if (isLiveMode()) await fb.signOut(firebaseAuth);
      else await SandboxAuth.signOut();
      showAuthMessage("Successfully signed out.", true);
    } catch (error) { showAuthMessage(getFirebaseErrorMessage(error), false); }
  });

  document.getElementById("resendVerificationBtn")?.addEventListener("click", async (e) => {
    e.preventDefault(); clearAuthMessage();
    if (isLiveMode()) {
      const user = firebaseAuth.currentUser;
      if (!user) return showAuthMessage("Please sign in first.");
      if (user.emailVerified) return showAuthMessage("Email is already verified!", true);
      try { await fb.sendEmailVerification(user); showAuthMessage(`Verification email sent again to ${user.email}!`, true); }
      catch (err) { showAuthMessage(getFirebaseErrorMessage(err), false); }
    } else {
      await SandboxAuth.verifyEmail();
      showAuthMessage("✓ Email status verified in sandbox mode!", true);
    }
  });

  const editProfileBtn = document.getElementById("editProfileBtn");
  const cancelEditProfileBtn = document.getElementById("cancelEditProfileBtn");
  const saveProfileBtn = document.getElementById("saveProfileBtn");
  const editDisplayName = document.getElementById("editDisplayName");
  const editFavTeam = document.getElementById("editFavTeam");
  const editPhotoUrl = document.getElementById("editPhotoUrl");
  const editBio = document.getElementById("editBio");
  const avatarUploadInput = document.getElementById("avatarUploadInput");
  const profileUpdateMsg = document.getElementById("profileUpdateMsg");

  editProfileBtn?.addEventListener("click", () => {
    if (!editProfileForm) return;
    if (editProfileForm.style.display === "none") {
      const currentUser = getActiveUser();
      if (currentUser) {
        const meta = getUserProfileMeta(currentUser.uid);
        if (editDisplayName) editDisplayName.value = currentUser.displayName || "";
        if (editFavTeam) editFavTeam.value = meta.favoriteTeam || "All-NBA / League Fan";
        if (editPhotoUrl) editPhotoUrl.value = currentUser.photoURL || meta.photoURL || "";
        if (editBio) editBio.value = meta.bio || "";
      }
      if (profileUpdateMsg) profileUpdateMsg.style.display = "none";
      editProfileForm.style.display = "block";
    } else editProfileForm.style.display = "none";
  });

  cancelEditProfileBtn?.addEventListener("click", () => { if (editProfileForm) editProfileForm.style.display = "none"; });

  avatarUploadInput?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return showToast("Please choose an image file.", "error");
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target.result;
      if (editPhotoUrl) editPhotoUrl.value = dataUrl;
      const avatarEl = document.getElementById("profileAvatar");
      if (avatarEl) { const img = document.createElement("img"); img.src = dataUrl; img.alt = "Preview"; avatarEl.replaceChildren(img); }
    };
    reader.readAsDataURL(file);
  });

  document.querySelectorAll(".preset-avatar-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const avatarVal = btn.getAttribute("data-avatar");
      if (!avatarVal) return;
      if (editPhotoUrl) editPhotoUrl.value = avatarVal;
      document.querySelectorAll(".preset-avatar-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      const avatarEl = document.getElementById("profileAvatar");
      if (avatarEl) avatarEl.textContent = avatarVal;
    });
  });

  saveProfileBtn?.addEventListener("click", async () => {
    const currentUser = getActiveUser();
    if (!currentUser) return;
    const newName = editDisplayName?.value.trim() || "";
    if (!newName) {
      if (profileUpdateMsg) { profileUpdateMsg.style.display = "block"; profileUpdateMsg.className = "auth-feedback error"; profileUpdateMsg.textContent = "Display name cannot be empty."; }
      return;
    }
    const favTeam = editFavTeam?.value || "All-NBA / League Fan";
    const photoURL = editPhotoUrl?.value.trim() || "";
    const bio = editBio?.value.trim() || "";
    try {
      saveUserProfileMeta(currentUser.uid, { favoriteTeam: favTeam, bio, photoURL });
      if (isLiveMode() && firebaseAuth?.currentUser) {
        await fb.updateProfile(firebaseAuth.currentUser, { displayName: newName, photoURL: photoURL || null });
        handleAuthChange(firebaseAuth.currentUser);
      } else {
        await SandboxAuth.updateProfile({ displayName: newName, photoURL: photoURL || null });
        handleAuthChange(SandboxAuth.getCurrentUser());
      }
      if (profileUpdateMsg) { profileUpdateMsg.style.display = "block"; profileUpdateMsg.className = "auth-feedback success"; profileUpdateMsg.textContent = "✓ Profile updated successfully!"; }
      setTimeout(() => { if (editProfileForm) editProfileForm.style.display = "none"; }, 1200);
    } catch (err) {
      if (profileUpdateMsg) { profileUpdateMsg.style.display = "block"; profileUpdateMsg.className = "auth-feedback error"; profileUpdateMsg.textContent = "Failed to update profile: " + (err.message || err); }
    }
  });

  const handleAuthChange = async (user) => {
    const live = isLiveMode();
    updateOnlinePresence(user);
    refreshAuthModeBadge();

    const authStatusBadge = document.getElementById("authStatusBadge");
    const adminSection = document.getElementById("adminPanelSection");
    const jsonSection = document.getElementById("jsonManagerSection");
    const sidebarAdmin = document.getElementById("sidebarAdminLink");
    const sidebarJson = document.getElementById("sidebarJsonManagerLink");
    const navAdmin = document.getElementById("navAdminLink");
    const navJson = document.getElementById("navJsonLink");
    const openConfig = document.getElementById("openConfigBtn");
    const adminSessionBadge = document.getElementById("adminSessionBadge");
    const devProfileBadge = document.getElementById("devAdminProfileBadge");
    const clearChatBtn = document.getElementById("clearChatAdminBtn");
    const chatAuthPrompt = document.getElementById("chatAuthPrompt");
    const chatInput = document.getElementById("chatMessageInput");
    const assistantAccessStatus = document.getElementById("assistantAccessStatus");
    const assistantEngineBadge = document.getElementById("assistantEngineBadge");
    const canUseCloudAI = live && !!user;

    if (assistantAccessStatus) {
      assistantAccessStatus.textContent = canUseCloudAI
        ? "Cloud ChatGPT + Kashikoi AI Ready — talk to me anytime! 😊"
        : "Kashikoi AI Ready (ChatGPT-style memory, Gen Z/Alpha vibes & live knowledge) 😊";
    }
    if (assistantEngineBadge) assistantEngineBadge.textContent = canUseCloudAI ? "Cloud + Kashikoi AI" : "ChatGPT-Style Hybrid";

    if (user) {
      updateMemberCount(user, live);
      if (loginForm) loginForm.style.display = "none";
      if (registerForm) registerForm.style.display = "none";
      if (profileCard) profileCard.style.display = "block";

      const meta = getUserProfileMeta(user.uid);
      const nameToDisplay = user.displayName || user.email?.split("@")[0] || "NBA Member";
      const favTeam = meta.favoriteTeam || "All-NBA / League Fan";
      const bio = meta.bio || "Official NBA Fan & League Member";
      const photo = user.photoURL || meta.photoURL;

      const userNameEl = document.getElementById("userName");
      const userEmailEl = document.getElementById("userEmail");
      const profileAvatar = document.getElementById("profileAvatar");
      const userFavTeamBadge = document.getElementById("userFavTeamBadge");
      const userBioText = document.getElementById("userBioText");
      const memberPresenceBadge = document.getElementById("memberPresenceBadge");
      const emailVerificationStatus = document.getElementById("emailVerificationStatus");
      const resendBtn = document.getElementById("resendVerificationBtn");

      if (userNameEl) userNameEl.textContent = nameToDisplay;
      if (userEmailEl) userEmailEl.textContent = user.email || "(GitHub private email)";
      if (userFavTeamBadge) userFavTeamBadge.textContent = "🛡️ Team: " + favTeam;
      if (userBioText) userBioText.textContent = `"${bio}"`;
      if (memberPresenceBadge) {
        memberPresenceBadge.textContent = "● Online";
        memberPresenceBadge.classList.add("presence-online");
        memberPresenceBadge.classList.remove("presence-offline");
      }
      if (profileAvatar) {
        profileAvatar.replaceChildren();
        if (photo && (/^https:\/\//i.test(photo) || /^data:image\//i.test(photo))) {
          const img = document.createElement("img"); img.src = photo; img.alt = nameToDisplay; profileAvatar.appendChild(img);
        } else if (photo && photo.length <= 4) profileAvatar.textContent = photo;
        else profileAvatar.textContent = nameToDisplay.charAt(0).toUpperCase();
      }
      if (emailVerificationStatus) {
        emailVerificationStatus.className = user.emailVerified ? "verification-tag verified" : "verification-tag unverified";
        emailVerificationStatus.innerHTML = user.emailVerified ? "✓ Email Officially Verified" : "⚠ Email Pending Verification";
      }
      if (resendBtn) {
        resendBtn.style.display = user.emailVerified ? "none" : "inline-flex";
        resendBtn.textContent = live ? "✉️ Resend Verification Email" : "✓ Mark Verified (Demo)";
      }

      const isDev = await isDevWithQuestions(user);
      const devDisplay = isDev ? "block" : "none";
      const navDisplay = isDev ? "list-item" : "none";
      if (adminSection) adminSection.style.display = devDisplay;
      if (jsonSection) jsonSection.style.display = devDisplay;
      if (sidebarAdmin) sidebarAdmin.style.display = navDisplay;
      if (sidebarJson) sidebarJson.style.display = navDisplay;
      if (navAdmin) navAdmin.style.display = navDisplay;
      if (navJson) navJson.style.display = navDisplay;
      if (openConfig) openConfig.style.display = "inline-flex";
      if (adminSessionBadge) adminSessionBadge.style.display = isDev ? "inline-flex" : "none";
      if (devProfileBadge) devProfileBadge.style.display = isDev ? "inline-flex" : "none";
      if (clearChatBtn) clearChatBtn.style.display = isDev ? "inline-block" : "none";
      if (isDev) { updateAdminStats(); renderAdminReports(); }

      if (chatAuthPrompt) chatAuthPrompt.style.display = "none";
      if (chatInput) chatInput.placeholder = "Type a live chat message (e.g. 'Curry from half-court!')...";
      if (authStatusBadge) {
        authStatusBadge.textContent = isDev ? "👑 Dev Admin" : "● Authenticated";
        authStatusBadge.style.color = isDev ? "#ffd700" : "#4ade80";
        authStatusBadge.style.borderColor = isDev ? "#ffd700" : "#4ade80";
      }
    } else {
      updateMemberCount(null, live);
      if (profileCard) profileCard.style.display = "none";
      if (registerForm) registerForm.style.display = "none";
      if (loginForm) loginForm.style.display = "block";
      if (editProfileForm) editProfileForm.style.display = "none";
      if (adminSection) adminSection.style.display = "none";
      if (jsonSection) jsonSection.style.display = "none";
      if (sidebarAdmin) sidebarAdmin.style.display = "none";
      if (sidebarJson) sidebarJson.style.display = "none";
      if (navAdmin) navAdmin.style.display = "none";
      if (navJson) navJson.style.display = "none";
      if (openConfig) openConfig.style.display = "inline-flex";
      if (adminSessionBadge) adminSessionBadge.style.display = "none";
      if (devProfileBadge) devProfileBadge.style.display = "none";
      if (clearChatBtn) clearChatBtn.style.display = "none";
      if (chatAuthPrompt) chatAuthPrompt.style.display = "block";
      if (chatInput) chatInput.placeholder = "Sign in above (or click 1-Click Demo Sign-In) to send messages...";
      if (authStatusBadge) { authStatusBadge.textContent = "○ Guest Mode"; authStatusBadge.style.color = "#9aa3be"; authStatusBadge.style.borderColor = "#2b2f5c"; }
    }

    renderCommunityPosts();
    syncLiveChatSubscription(user);
    renderChatMessages();
  };

  handleAuthChangeRef = handleAuthChange;
  SandboxAuth.onAuthStateChanged(handleAuthChange);
  document.addEventListener("visibilitychange", async () => {
    if (!document.hidden && isLiveMode() && firebaseAuth?.currentUser) {
      try { await firebaseAuth.currentUser.reload(); handleAuthChange(firebaseAuth.currentUser); } catch {}
    }
  });
}

/* -----------------------------------------------------
 * 10. FIREBASE CONFIG MODAL
 * ----------------------------------------------------- */
function setupConfigModal() {
  const modal = document.getElementById("firebaseConfigModal");
  const openBtn = document.getElementById("openConfigBtn");
  const closeBtn = document.getElementById("closeConfigBtn");
  const saveBtn = document.getElementById("saveConfigBtn");
  const switchToDemoBtn = document.getElementById("switchToDemoBtn");
  const configTextarea = document.getElementById("configJsonInput");
  if (!modal || !openBtn) return;

  modal.querySelectorAll("[data-copy-command]")?.forEach((button) => {
    button.addEventListener("click", async () => {
      const command = button.dataset.copyCommand;
      if (!command) return;
      try {
        await navigator.clipboard.writeText(command);
        const iconSpan = button.querySelector("span");
        if (iconSpan) iconSpan.textContent = "✓";
        showToast(`Copied: ${command}`, "success");
        setTimeout(() => { if (iconSpan) iconSpan.textContent = "▣"; }, 1400);
      } catch { showToast(`Copy this command: ${command}`); }
    });
  });

  openBtn.addEventListener("click", () => {
    const current = getStoredFirebaseConfig();
    if (configTextarea) configTextarea.value = current ? JSON.stringify(current, null, 2) : "";
    modal.style.display = "flex";
  });
  closeBtn?.addEventListener("click", () => { modal.style.display = "none"; });
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });

  switchToDemoBtn?.addEventListener("click", () => {
    setAuthMode("demo", true); modal.style.display = "none"; refreshAuthModeBadge();
    showToast("Switched to Instant Sandbox Mode!", "success");
    if (handleAuthChangeRef) handleAuthChangeRef(SandboxAuth.getCurrentUser());
  });

  saveBtn?.addEventListener("click", () => {
    const val = configTextarea?.value.trim() || "";
    if (!val) return showToast("Please paste your Firebase configuration JSON.", "error");
    try {
      const parsed = JSON.parse(val);
      if (!parsed.apiKey || parsed.apiKey.includes("Dummy") || parsed.apiKey.includes("YOUR_")) {
        return showToast("Please provide a real Firebase API key (starts with 'AIzaSy...').", "error");
      }
      saveFirebaseConfig(parsed);
      modal.style.display = "none";
      showToast("Firebase config saved! Reloading...", "success");
      setTimeout(() => window.location.reload(), 600);
    } catch (err) { showToast("Invalid JSON format: " + err.message, "error"); }
  });
}

/* -----------------------------------------------------
 * 11. JSON DATA & CONFIGURATION MANAGER
 * ----------------------------------------------------- */
function setupJsonManager() {
  const fileInput = document.getElementById("jsonFileInput");
  const textInput = document.getElementById("jsonTextInput");
  const loadBtn = document.getElementById("loadJsonBtn");
  const sampleFirebaseBtn = document.getElementById("loadSampleFirebaseBtn");
  const sampleNbaBtn = document.getElementById("loadSampleNbaBtn");
  const resultDiv = document.getElementById("result");
  const previewPre = document.getElementById("jsonPreview");
  if (!resultDiv) return;

  function showJsonStatus(message, isSuccess = true) {
    resultDiv.style.color = isSuccess ? "#22c55e" : "#ef4444";
    resultDiv.style.padding = "10px 14px";
    resultDiv.style.borderRadius = "8px";
    resultDiv.style.backgroundColor = isSuccess ? "rgba(34, 197, 94, 0.12)" : "rgba(239, 68, 68, 0.12)";
    resultDiv.style.border = `1px solid ${isSuccess ? "#22c55e" : "#ef4444"}`;
    resultDiv.textContent = (isSuccess ? "✓ " : "⚠ ") + message;
  }

  function setPreview(data) {
    if (!previewPre) return;
    try { previewPre.textContent = typeof data === "string" ? data : JSON.stringify(data, null, 2); }
    catch { previewPre.textContent = String(data); }
  }

  function applyParsedJson(data) {
    setPreview(data);
    if (data.apiKey || data.projectId) {
      if (!data.apiKey || data.apiKey.includes("YOUR_") || data.apiKey.includes("Dummy")) {
        showJsonStatus("Detected placeholder Firebase Config. Paste your real Firebase API key to connect live.", false);
      } else {
        saveFirebaseConfig(data);
        showJsonStatus("Firebase Configuration saved! Refreshing...", true);
        setTimeout(() => window.location.reload(), 1200);
        return;
      }
    }
    if (data.teams || data.players || data.todayNews || data.translations) {
      const customData = data.translations?.en || data;
      if (customData.teams) translations.en.teams = customData.teams;
      if (customData.players) translations.en.players = customData.players;
      if (customData.todayNews) translations.en.todayNews = customData.todayNews;
      if (customData.news) translations.en.news = customData.news;
      if (customData.arenas) translations.en.arenas = customData.arenas;
      if (customData.store) translations.en.store = customData.store;
      if (customData.contacts) translations.en.contacts = customData.contacts;
      setLanguage(currentLocale || "en");
      showJsonStatus(`NBA Dataset loaded! Teams: ${customData.teams?.length || 0}, Players: ${customData.players?.length || 0}.`, true);
      return;
    }
    showJsonStatus("Valid JSON parsed. See preview below.", true);
  }

  fileInput?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.endsWith(".json")) return showJsonStatus("Please select a valid .json file.", false);
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (textInput) textInput.value = JSON.stringify(parsed, null, 2);
        applyParsedJson(parsed);
      } catch (err) { showJsonStatus("Failed to parse JSON file: " + err.message, false); }
    };
    reader.readAsText(file);
  });

  loadBtn?.addEventListener("click", () => {
    const raw = textInput?.value.trim();
    if (!raw) return showJsonStatus("Please paste JSON text or select a .json file first.", false);
    try { applyParsedJson(JSON.parse(raw)); }
    catch (err) { showJsonStatus("Invalid JSON syntax: " + err.message, false); }
  });

  sampleFirebaseBtn?.addEventListener("click", () => {
    const fallbackConfig = getPublicFirebaseConfig() || {
      apiKey: "AIzaSyYOUR_REAL_API_KEY_HERE", authDomain: "nba-hub-xyz-lk.firebaseapp.com",
      projectId: "nba-hub-xyz-lk", storageBucket: "nba-hub-xyz-lk.firebasestorage.app",
      messagingSenderId: "57298218815", appId: "1:57298218815:web:53fcbbe69f9175ec542d8a"
    };
    if (textInput) textInput.value = JSON.stringify(fallbackConfig, null, 2);
    setPreview(fallbackConfig);
    showJsonStatus("Loaded Firebase Config schema into editor.", true);
  });

  sampleNbaBtn?.addEventListener("click", () => {
    const sampleNba = { todayNews: translations.en.todayNews, players: translations.en.players.slice(0, 10), teams: translations.en.teams.slice(0, 10) };
    if (textInput) textInput.value = JSON.stringify(sampleNba, null, 2);
    applyParsedJson(sampleNba);
  });
}

/* -----------------------------------------------------
 * 11.5. NICKNAMES, HONORARY TITLES, REPORTS & BANS
 * ----------------------------------------------------- */
const NICKNAMES_STORAGE_KEY = "nba_assigned_nicknames_v2";
const BANNED_USERS_STORAGE_KEY = "nba_banned_users_v2";
const REPORT_STORAGE_KEY = "nba_hub_member_reports_v1";

const DEFAULT_NICKNAMES = {
  "curryfan@dubnation.com": { nickname: "The Chef", badge: "🎯 Splash King", assignedBy: DEV_ADMIN_EMAIL, date: "Nov 6, 2026" },
  "marcus@bostonfan.com": { nickname: "Shamrock Defender", badge: "☘️ Banner 18", assignedBy: DEV_ADMIN_EMAIL, date: "Nov 6, 2026" },
  "jordan@nbafan.com": { nickname: "Air Heir", badge: "🏆 Hall of Fame", assignedBy: DEV_ADMIN_EMAIL, date: "Nov 6, 2026" }
};
const DEFAULT_BANNED_USERS = {
  "troll@spambot.net": { email: "troll@spambot.net", reason: "Automated Bot / Spam Messages", bannedAt: "Nov 6, 2026", bannedBy: DEV_ADMIN_EMAIL }
};

function getAssignedNicknames() {
  try {
    const raw = safeStorage.getItem(NICKNAMES_STORAGE_KEY);
    if (!raw) { safeStorage.setItem(NICKNAMES_STORAGE_KEY, JSON.stringify(DEFAULT_NICKNAMES)); return { ...DEFAULT_NICKNAMES }; }
    return JSON.parse(raw);
  } catch { return { ...DEFAULT_NICKNAMES }; }
}
function saveAssignedNicknames(n) { safeStorage.setItem(NICKNAMES_STORAGE_KEY, JSON.stringify(n)); }
function getUserNicknameData(emailOrName) { return emailOrName ? (getAssignedNicknames()[String(emailOrName).toLowerCase().trim()] || null) : null; }

function getBannedUsers() {
  try {
    const raw = safeStorage.getItem(BANNED_USERS_STORAGE_KEY);
    if (!raw) { safeStorage.setItem(BANNED_USERS_STORAGE_KEY, JSON.stringify(DEFAULT_BANNED_USERS)); return { ...DEFAULT_BANNED_USERS }; }
    return JSON.parse(raw);
  } catch { return { ...DEFAULT_BANNED_USERS }; }
}
function saveBannedUsers(b) { safeStorage.setItem(BANNED_USERS_STORAGE_KEY, JSON.stringify(b)); }
function getMemberReports() {
  try { const r = JSON.parse(safeStorage.getItem(REPORT_STORAGE_KEY) || "[]"); return Array.isArray(r) ? r : []; }
  catch { return []; }
}
function saveMemberReports(r) { safeStorage.setItem(REPORT_STORAGE_KEY, JSON.stringify(r)); }

function getReportTarget(type, id, parentId) {
  if (type === "post") { const p = getCommunityPosts().find(i => i.id === id); return p ? { email: p.authorEmail, name: p.authorName, text: `${p.title}: ${p.content}` } : null; }
  if (type === "comment") { const p = getCommunityPosts().find(i => i.id === parentId); const c = p?.comments?.find(i => i.id === id); return c ? { email: c.authorEmail, name: c.authorName, text: c.text } : null; }
  if (type === "chat") { const m = getChatMessages().find(i => i.id === id); return m ? { email: m.email, name: m.authorName, text: m.text || "[image attachment]" } : null; }
  return null;
}

function submitMemberReport(type, id, parentId = "") {
  const currentUser = getActiveUser();
  if (!currentUser) return showToast("Please sign in above before submitting a report.", "error");
  if (isUserBanned(currentUser.email) || isUserBanned(currentUser.uid)) return showToast("Suspended accounts cannot submit reports.", "error");
  const target = getReportTarget(type, id, parentId);
  if (!target?.email) return showToast("This content is no longer available to report.", "error");
  if (target.email.toLowerCase() === String(currentUser.email || "").toLowerCase()) return showToast("You cannot report your own content.", "error");
  const reason = prompt("Why are you reporting this content?", "Harassment or abusive content");
  if (!reason || !reason.trim()) return;
  const reports = getMemberReports();
  const reporterId = currentUser.uid || currentUser.email;
  if (reports.some(r => r.contentType === type && r.contentId === id && r.parentId === parentId && r.reporterId === reporterId && r.status === "open")) {
    return showToast("You have already reported this content.", "error");
  }
  reports.unshift({
    id: `report_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    contentType: type, contentId: id, parentId, targetEmail: target.email, targetName: target.name || "NBA Fan",
    content: String(target.text || "").slice(0, 500), reason: reason.trim().slice(0, 500),
    reporterId, reporterName: currentUser.displayName || currentUser.email || "Member",
    createdAt: new Date().toLocaleString(), status: "open"
  });
  saveMemberReports(reports.slice(0, 500));
  showToast("Report saved.", "success");
  renderAdminReports();
}

function isUserBanned(emailOrUid) {
  if (!emailOrUid) return false;
  const clean = String(emailOrUid).toLowerCase().trim();
  if (clean === DEV_ADMIN_EMAIL.toLowerCase()) return false;
  return !!getBannedUsers()[clean];
}

function banUser(targetEmail, reason = "Community guidelines violation") {
  const currentUser = getActiveUser();
  if (!isDevAdmin(currentUser)) { showToast("Permission Denied: Dev Admin only.", "error"); return false; }
  const clean = String(targetEmail).toLowerCase().trim();
  if (!clean) { showToast("Specify a valid member email or ID.", "error"); return false; }
  if (clean === DEV_ADMIN_EMAIL.toLowerCase()) { showToast("Lead Developer Admin cannot be banned!", "error"); return false; }
  const banned = getBannedUsers();
  banned[clean] = { email: clean, reason, bannedAt: new Date().toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" }), bannedBy: DEV_ADMIN_EMAIL };
  saveBannedUsers(banned);
  renderBannedUsersList(); renderCommunityPosts(); renderChatMessages();
  if (currentUser && (currentUser.email?.toLowerCase() === clean || currentUser.uid === clean)) {
    if (isLiveMode()) fb.signOut(firebaseAuth);
    else SandboxAuth.signOut();
  }
  return true;
}

function unbanUser(targetEmail) {
  if (!isDevAdmin(getActiveUser())) { showToast("Permission Denied: Dev Admin only.", "error"); return false; }
  const banned = getBannedUsers();
  delete banned[String(targetEmail).toLowerCase().trim()];
  saveBannedUsers(banned);
  renderBannedUsersList(); renderCommunityPosts(); renderChatMessages();
  return true;
}

function renderUserBadgeAndNickname(email, rawName) {
  const safeName = escapeHtml(rawName || "NBA Fan");
  const nickData = getUserNicknameData(email) || getUserNicknameData(rawName);
  const banned = isUserBanned(email) || isUserBanned(rawName);
  let html = `<strong>${safeName}</strong>`;
  if (banned) html += ` <span class="banned-badge" title="Account Suspended">🚫 SUSPENDED</span>`;
  if (nickData) {
    if (nickData.nickname) html += ` <span class="user-nickname-text">"${escapeHtml(nickData.nickname)}"</span>`;
    if (nickData.badge) html += ` <span class="user-honorary-badge">${escapeHtml(nickData.badge)}</span>`;
  }
  return html;
}

/* -----------------------------------------------------
 * 12. LIVE FAN ARENA CHAT SYSTEM
 * ----------------------------------------------------- */
const CHAT_STORAGE_KEY = "nba_hub_live_chat_v3";
let liveChatMessages = [];
let unsubscribeChatMessages = null;
let chatSubscriptionUserId = null;
let cloudChatConnected = false;

function isCloudChatEnabled() { return isLiveMode() && !!firestoreDb; }
function setChatConnectionStatus(message, state = "") {
  const status = document.getElementById("chatConnectionStatus");
  if (!status) return;
  status.textContent = message;
  status.className = `chat-connection-status${state ? ` ${state}` : ""}`;
}

function syncLiveChatSubscription(user) {
  const canConnect = !!user && isCloudChatEnabled();
  if (!canConnect) {
    if (unsubscribeChatMessages) unsubscribeChatMessages();
    unsubscribeChatMessages = null; chatSubscriptionUserId = null; cloudChatConnected = false; liveChatMessages = [];
    setChatConnectionStatus(isCloudChatEnabled() ? "Sign in with Firebase to join the shared live chat." : "Sandbox Local Chat Active (use 1-Click Demo Sign-In above to chat!).");
    renderChatMessages(); updateAdminStats();
    return;
  }
  if (chatSubscriptionUserId === user.uid && unsubscribeChatMessages) return;
  if (unsubscribeChatMessages) unsubscribeChatMessages();
  chatSubscriptionUserId = user.uid; cloudChatConnected = false; liveChatMessages = [];
  setChatConnectionStatus("Connecting to the shared live chat...");
  const messagesQuery = fb.query(fb.collection(firestoreDb, "chatMessages"), fb.orderBy("createdAt", "desc"), fb.limit(150));
  unsubscribeChatMessages = fb.onSnapshot(messagesQuery, (snapshot) => {
    liveChatMessages = snapshot.docs.map(d => {
      const data = d.data();
      return { ...data, id: d.id, timestamp: data.timestamp || data.createdAt?.toDate?.().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) || "" };
    }).reverse();
    cloudChatConnected = true;
    setChatConnectionStatus("Connected — messages sync live across devices.", "connected");
    renderChatMessages(); updateAdminStats();
  }, (error) => {
    cloudChatConnected = true; unsubscribeChatMessages = null; chatSubscriptionUserId = null;
    setChatConnectionStatus(`Live chat unavailable: ${error.message}`, "error");
    renderChatMessages();
  });
}

const DEFAULT_CHAT_MESSAGES = [
  { id: "msg_1", authorName: "Marcus (Celtics Fan)", email: "marcus@bostonfan.com", avatar: "☘️", favTeam: "Boston Celtics", text: "Welcome to NBA Hub Live Chat! Merry Christmas & Happy Hoops! Who has the best perimeter defense this season?", image: null, timestamp: "10:14 AM", isDev: false },
  { id: "msg_2", authorName: "Lead Developer (Madusha)", email: DEV_ADMIN_EMAIL, avatar: "👑", favTeam: "All-NBA / League Fan", text: "Official NBA Hub Courtside Chat is live! Share GIFs, images, and friendly hoops talk! 🎄🏀🔥", image: null, timestamp: "10:15 AM", isDev: true },
  { id: "msg_3", authorName: "StephCurry30", email: "curryfan@dubnation.com", avatar: "⚡", favTeam: "Golden State Warriors", text: "Chase Center is electric tonight! 🏀", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=600&q=80", timestamp: "10:18 AM", isDev: false }
];

function getChatMessages() {
  if (isCloudChatEnabled() && firebaseAuth?.currentUser) return liveChatMessages;
  try {
    const raw = safeStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) { safeStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(DEFAULT_CHAT_MESSAGES)); return DEFAULT_CHAT_MESSAGES; }
    return JSON.parse(raw);
  } catch { return DEFAULT_CHAT_MESSAGES; }
}
function saveChatMessages(messages) { safeStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages)); }
let activeChatAttachedImage = null;

function renderChatMessages() {
  const container = document.getElementById("liveChatMessages");
  if (!container) return;
  const messages = getChatMessages();
  const currentUser = getActiveUser();
  const isDev = isDevAdmin(currentUser);
  if (isCloudChatEnabled() && firebaseAuth?.currentUser && !cloudChatConnected) {
    container.innerHTML = `<div style="text-align: center; color: #9aa3be; font-size: 13px; margin: auto;">Connecting to the shared chat...</div>`;
    return;
  }
  if (messages.length === 0) {
    container.innerHTML = `<div style="text-align: center; color: #9aa3be; font-size: 13px; margin: auto;">No messages in chat yet. Be the first to say hello! 🏀</div>`;
    return;
  }
  container.innerHTML = messages.map(msg => {
    const isOwner = currentUser && (currentUser.email === msg.email || currentUser.uid === msg.userId);
    const canDelete = isOwner || isDev;
    const devTag = msg.isDev ? `<span style="background:#ffd700; color:#040814; font-weight:800; font-size:10px; padding:1px 5px; border-radius:4px;">👑 DEV ADMIN</span>` : "";
    const authorHtml = renderUserBadgeAndNickname(msg.email, msg.authorName);
    const imageHtml = msg.image ? `<img src="${escapeHtml(msg.image)}" class="chat-msg-img" alt="Chat attachment" onerror="this.style.display='none'" />` : "";
    const avatarVal = String(msg.avatar || "🏀");
    const avatarHtml = (/^https:\/\//i.test(avatarVal) || /^data:image\//i.test(avatarVal)) ? `<img src="${escapeHtml(avatarVal)}" alt="" />` : escapeHtml(avatarVal);
    const quickNickBtn = (isDev && msg.email && msg.email.toLowerCase() !== DEV_ADMIN_EMAIL.toLowerCase())
      ? `<button type="button" class="dev-quick-chat-nick-btn" data-email="${escapeHtml(msg.email)}" data-name="${escapeHtml(msg.authorName)}" style="background:rgba(255,215,0,0.15); border:1px solid rgba(255,215,0,0.4); color:#ffd700; font-size:10px; padding:1px 5px; border-radius:4px; cursor:pointer;" title="Bestow honorary nickname">🏷️</button>` : "";
    const quickBanBtn = (isDev && msg.email && msg.email.toLowerCase() !== DEV_ADMIN_EMAIL.toLowerCase())
      ? `<button type="button" class="dev-quick-chat-ban-btn" data-email="${escapeHtml(msg.email)}" style="background:rgba(239,68,68,0.15); border:1px solid rgba(239,68,68,0.4); color:#f87171; font-size:10px; padding:1px 5px; border-radius:4px; cursor:pointer;" title="Ban member">🚫</button>` : "";
    return `
      <div class="chat-msg-row" data-id="${escapeHtml(msg.id)}">
        <div class="chat-msg-avatar">${avatarHtml}</div>
        <div class="chat-msg-bubble">
          <div class="chat-msg-meta">
            ${authorHtml} ${devTag}
            <span style="font-size:10px; background:rgba(0,217,255,0.1); color:#38bdf8; padding:1px 5px; border-radius:3px;">${escapeHtml(msg.favTeam || "NBA Fan")}</span>
            <span style="color:#94a3b8; font-size:10px;">${escapeHtml(msg.timestamp || "")}</span>
            ${quickNickBtn} ${quickBanBtn}
            ${currentUser && !isOwner && msg.email ? `<button type="button" class="report-chat-btn" data-id="${escapeHtml(msg.id)}" style="background:none; border:1px solid #facc15; color:#facc15; border-radius:4px; cursor:pointer; font-size:10px; padding:1px 5px;" title="Report message">🚩 Report</button>` : ""}
            ${canDelete ? `<button type="button" class="delete-chat-btn" data-id="${escapeHtml(msg.id)}" style="background:none; border:none; color:#f87171; cursor:pointer; font-size:11px; padding:0 4px;" title="Delete message">✕</button>` : ""}
          </div>
          <div class="chat-msg-text">${escapeHtml(msg.text)}</div>
          ${imageHtml}
        </div>
      </div>`;
  }).join("");
  container.querySelectorAll(".report-chat-btn").forEach(b => b.addEventListener("click", () => submitMemberReport("chat", b.getAttribute("data-id"))));
  container.querySelectorAll(".delete-chat-btn").forEach(b => b.addEventListener("click", () => deleteChatMessage(b.getAttribute("data-id"))));
  container.querySelectorAll(".dev-quick-chat-nick-btn").forEach(b => b.addEventListener("click", () => openQuickNicknamePrompt(b.getAttribute("data-email"), b.getAttribute("data-name"))));
  container.querySelectorAll(".dev-quick-chat-ban-btn").forEach(b => b.addEventListener("click", () => {
    const targetEmail = b.getAttribute("data-email");
    if (!targetEmail) return;
    const reason = prompt(`Developer Admin: Ban "${targetEmail}"? Enter reason:`, "Zero Harassment Policy Violation");
    if (reason && banUser(targetEmail, reason)) showToast(`Banned ${targetEmail}.`, "success");
  }));
  container.scrollTop = container.scrollHeight;
}

async function sendChatMessage(text, imageUrl = null) {
  const currentUser = getActiveUser();
  if (!currentUser) {
    showToast("Sign in above (or click 1-Click Demo Sign-In) to send chat messages!", "error");
    document.getElementById("auth")?.scrollIntoView({ behavior: "smooth", block: "center" });
    return false;
  }
  if (isUserBanned(currentUser.email) || isUserBanned(currentUser.uid)) { showToast("🚫 Access Suspended from live chat.", "error"); return false; }
  const clean = text.trim();
  if (!clean && !imageUrl) return false;
  const meta = getUserProfileMeta(currentUser.uid);
  const rawAvatar = meta.photoURL && meta.photoURL.length <= 4 ? meta.photoURL : (currentUser.displayName?.charAt(0) || "🏀");
  const newMsg = {
    userId: currentUser.uid, authorName: String(currentUser.displayName || currentUser.email || "NBA Fan").split("@")[0].slice(0, 60),
    email: currentUser.email || "", avatar: String(rawAvatar).slice(0, 100), favTeam: (meta.favoriteTeam || "All-NBA / League Fan").slice(0, 80),
    text: (clean || (imageUrl ? "Shared an image 🏀" : "")).slice(0, 300), image: imageUrl || null,
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), isDev: isDevAdmin(currentUser)
  };
  if (isCloudChatEnabled()) {
    try {
      if (imageUrl?.startsWith("data:")) {
        if (!firebaseStorage) throw new Error("Firebase Storage is not configured.");
        const imageBlob = await fetch(imageUrl).then(r => r.blob());
        const imageRef = fb.ref(firebaseStorage, `chat-images/${currentUser.uid}/${Date.now()}-${Math.random().toString(36).slice(2)}`);
        const uploadedImage = await fb.uploadBytes(imageRef, imageBlob, { contentType: imageBlob.type });
        newMsg.image = await fb.getDownloadURL(uploadedImage.ref);
      }
      await fb.addDoc(fb.collection(firestoreDb, "chatMessages"), { ...newMsg, createdAt: fb.serverTimestamp() });
      return true;
    } catch (error) { showToast(`Could not send message: ${error.message}`, "error"); return false; }
  }
  newMsg.id = "msg_" + Date.now();
  const messages = getChatMessages();
  messages.push(newMsg);
  if (messages.length > 150) messages.shift();
  saveChatMessages(messages); renderChatMessages(); updateAdminStats();
  return true;
}

async function deleteChatMessage(msgId) {
  if (isCloudChatEnabled()) {
    const message = liveChatMessages.find(i => i.id === msgId);
    const currentUser = firebaseAuth?.currentUser;
    if (!message || !currentUser || (message.userId !== currentUser.uid && !isDevAdmin(currentUser))) return showToast("You can only delete your own messages.", "error");
    try { await fb.deleteDoc(fb.doc(firestoreDb, "chatMessages", msgId)); }
    catch (error) { showToast(`Could not delete message: ${error.message}`, "error"); }
    return;
  }
  saveChatMessages(getChatMessages().filter(m => m.id !== msgId));
  renderChatMessages(); updateAdminStats();
}

async function clearChatMessages() {
  if (isCloudChatEnabled()) {
    if (!isDevAdmin(firebaseAuth?.currentUser)) return showToast("Only Developer Admin can clear shared chat.", "error");
    try {
      const snapshot = await fb.getDocs(fb.collection(firestoreDb, "chatMessages"));
      for (let offset = 0; offset < snapshot.docs.length; offset += 450) {
        const batch = fb.writeBatch(firestoreDb);
        snapshot.docs.slice(offset, offset + 450).forEach(d => batch.delete(d.ref));
        await batch.commit();
      }
    } catch (error) { showToast(`Could not clear chat: ${error.message}`, "error"); }
    return;
  }
  saveChatMessages([]); renderChatMessages(); updateAdminStats();
}

function setupLiveChat() {
  const sendBtn = document.getElementById("sendChatBtn");
  const input = document.getElementById("chatMessageInput");
  const clearBtn = document.getElementById("clearChatAdminBtn");
  const toggleGifBtn = document.getElementById("toggleGifPickerBtn");
  const gifDrawer = document.getElementById("chatGifDrawer");
  const closeGifDrawerBtn = document.getElementById("closeGifDrawerBtn");
  const triggerImageBtn = document.getElementById("triggerChatImageBtn");
  const imageUploadInput = document.getElementById("chatImageUpload");
  const previewBox = document.getElementById("chatSelectedImagePreviewBox");
  const previewImg = document.getElementById("chatSelectedImagePreview");
  const previewLabel = document.getElementById("chatSelectedImageLabel");
  const removePreviewBtn = document.getElementById("removeChatSelectedImageBtn");

  function setChatAttachedImage(url, label = "Image attached") {
    activeChatAttachedImage = url;
    if (previewBox && previewImg) {
      if (url) { previewImg.src = url; if (previewLabel) previewLabel.textContent = label; previewBox.style.display = "flex"; }
      else { previewBox.style.display = "none"; previewImg.src = ""; if (imageUploadInput) imageUploadInput.value = ""; }
    }
  }
  toggleGifBtn?.addEventListener("click", () => { if (gifDrawer) gifDrawer.style.display = gifDrawer.style.display === "none" ? "block" : "none"; });
  closeGifDrawerBtn?.addEventListener("click", () => { if (gifDrawer) gifDrawer.style.display = "none"; });
  document.querySelectorAll("#chatGifDrawer .gif-item").forEach(item => {
    item.addEventListener("click", () => {
      const gifUrl = item.getAttribute("data-gif");
      const title = item.getAttribute("data-title") || "Basketball Reaction GIF";
      if (gifUrl) { setChatAttachedImage(gifUrl, `🎞️ ${title}`); if (gifDrawer) gifDrawer.style.display = "none"; input?.focus(); }
    });
  });
  triggerImageBtn?.addEventListener("click", () => imageUploadInput?.click());
  imageUploadInput?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) return showToast("Image must be under 4MB.", "error");
    const reader = new FileReader();
    reader.onload = (ev) => { if (ev.target?.result) { setChatAttachedImage(ev.target.result, `📷 Uploaded: ${file.name}`); input?.focus(); } };
    reader.readAsDataURL(file);
  });
  removePreviewBtn?.addEventListener("click", () => setChatAttachedImage(null));

  async function handleSend() {
    if (input) {
      const sent = await sendChatMessage(input.value, activeChatAttachedImage);
      if (sent) { input.value = ""; setChatAttachedImage(null); }
    }
  }
  sendBtn?.addEventListener("click", handleSend);
  input?.addEventListener("keydown", (e) => { if (e.key === "Enter") handleSend(); });
  document.querySelectorAll(".chat-quick-emoji").forEach(btn => {
    if (btn.id === "toggleGifPickerBtn" || btn.id === "triggerChatImageBtn") return;
    btn.addEventListener("click", () => {
      const emoji = btn.getAttribute("data-emoji");
      if (input && emoji) { input.value = (input.value ? input.value + " " : "") + emoji; input.focus(); }
    });
  });
  clearBtn?.addEventListener("click", () => { if (confirm("Developer Admin: Clear all chat messages?")) clearChatMessages(); });
  window.addEventListener("storage", (e) => {
    if (e.key === REPORT_STORAGE_KEY) renderAdminReports();
    if (e.key === CHAT_STORAGE_KEY) renderChatMessages();
    if (e.key === POSTS_STORAGE_KEY) renderCommunityPosts();
    if (e.key === NICKNAMES_STORAGE_KEY) { renderCommunityPosts(); renderChatMessages(); renderAssignedNicknamesList(); }
    if (e.key === BANNED_USERS_STORAGE_KEY) { renderBannedUsersList(); renderCommunityPosts(); renderChatMessages(); }
  });
  renderChatMessages();
}

/* -----------------------------------------------------
 * 13. FAN COMMUNITY: POSTS, QUESTIONS, LIKES & DISLIKES
 * ----------------------------------------------------- */
const POSTS_STORAGE_KEY = "nba_hub_community_posts_v3";
const FEEDBACK_STORAGE_KEY = "nba_hub_feedback_v1";
const viewedPostIdsThisPage = new Set();

const DEFAULT_POSTS = [
  {
    id: "post_1", type: "question", title: "Who is your mid-season 2026 NBA MVP favorite?",
    content: "With Nikola Jokić averaging nearly a triple-double, Luka Dončić leading the league in clutch scoring, and Shai Gilgeous-Alexander dominating two-way play in OKC, who has the strongest case for 2026 Kia NBA MVP?",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80",
    authorName: "Jordan Fan", authorEmail: "jordan@nbafan.com", authorTeam: "Chicago Bulls", authorAvatar: "🏆", timestamp: "Nov 6, 2026",
    likes: 34, dislikes: 2, userVotes: { "curryfan@dubnation.com": "like", "marcus@bostonfan.com": "like" },
    comments: [
      { id: "c_1", authorName: "DenverHoops", authorEmail: "denver@hoops.com", authorTeam: "Denver Nuggets", authorAvatar: "⭐", text: "Jokic's offensive efficiency and team net rating are historically untouchable right now.", timestamp: "Nov 6, 2026" },
      { id: "c_2", authorName: "DallasMagic", authorEmail: "dallas@fan.com", authorTeam: "Dallas Mavericks", authorAvatar: "🔥", text: "Luka's 40-point streak this month has to count for something big in the race!", timestamp: "Nov 6, 2026" }
    ]
  },
  {
    id: "post_2", type: "debate", title: "Can the Boston Celtics repeat as NBA Champions in 2026?",
    content: "Boston has retained their historic core with Jayson Tatum and Jaylen Brown, but the Western Conference is more competitive than ever. Will health or perimeter defense determine the 2026 Larry O'Brien Trophy?",
    image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=1200&q=80",
    authorName: "CelticsPride", authorEmail: "marcus@bostonfan.com", authorTeam: "Boston Celtics", authorAvatar: "☘️", timestamp: "Nov 6, 2026",
    likes: 26, dislikes: 5, userVotes: { "marcus@bostonfan.com": "like" },
    comments: [{ id: "c_3", authorName: "StephDub", authorEmail: "curryfan@dubnation.com", authorTeam: "Golden State Warriors", authorAvatar: "⚡", text: "Don't count out Golden State or Denver if they stay fully healthy in the playoffs.", timestamp: "Nov 6, 2026" }]
  },
  {
    id: "post_3", type: "trade", title: "Trade Rumors: Contenders seeking elite rim protection before deadline",
    content: "Multiple playoff teams are actively inquiring for shot-blocking centers to counter dominant big men. Which contenders have the draft capital and contracts to pull off a blockbuster deal before February?",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
    authorName: "Lead Developer (Madusha)", authorEmail: DEV_ADMIN_EMAIL, authorTeam: "All-NBA / League Fan", authorAvatar: "👑", timestamp: "Nov 6, 2026",
    likes: 41, dislikes: 1, userVotes: { [DEV_ADMIN_EMAIL]: "like" }, comments: []
  }
];

const DEFAULT_FEEDBACKS = [
  { id: "feedback_1", title: "Amazing Site!", content: "Love the real-time updates and the community chat. Keep up the great work!", rating: 5, authorName: "NBA Fan", authorEmail: "fan@nba.com", timestamp: "Nov 6, 2026" },
  { id: "feedback_2", title: "Needs More Stats", content: "Great design, but could use more detailed player stats and game analytics.", rating: 4, authorName: "Stats Lover", authorEmail: "stats@hoops.com", timestamp: "Nov 6, 2026" }
];

function getCommunityPosts() {
  try {
    const raw = safeStorage.getItem(POSTS_STORAGE_KEY);
    if (!raw) { safeStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(DEFAULT_POSTS)); return DEFAULT_POSTS; }
    return JSON.parse(raw);
  } catch { return DEFAULT_POSTS; }
}
function saveCommunityPosts(posts) { safeStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts)); }

let currentFilter = "all";
function renderCommunityPosts(filter = currentFilter) {
  currentFilter = filter;
  const container = document.getElementById("communityPostsList");
  if (!container) return;
  const allPosts = getCommunityPosts();
  const posts = filter === "all" ? allPosts : allPosts.filter(p => p.type === filter);
  let viewsUpdated = false;
  posts.forEach(post => {
    const viewKey = String(post.id);
    if (!viewedPostIdsThisPage.has(viewKey) && safeSession.getItem(`nba_post_viewed_${viewKey}`) !== "1") {
      post.views = Math.max(0, Number(post.views) || 0) + 1;
      viewedPostIdsThisPage.add(viewKey);
      safeSession.setItem(`nba_post_viewed_${viewKey}`, "1");
      viewsUpdated = true;
    }
  });
  if (viewsUpdated) saveCommunityPosts(allPosts);

  const currentUser = getActiveUser();
  const isDev = isDevAdmin(currentUser);
  const currentUserId = currentUser ? (currentUser.uid || currentUser.email) : null;
  const currentUserEmail = currentUser ? currentUser.email : null;

  if (posts.length === 0) {
    container.innerHTML = `<div style="text-align: center; color: #9aa3be; padding: 24px;">No posts found in this category. Be the first to start a conversation! 🏀</div>`;
    return;
  }

  container.innerHTML = posts.map(post => {
    const isAuthor = currentUser && (currentUser.email === post.authorEmail || currentUser.uid === post.userId);
    const canDelete = isAuthor || isDev;
    const commentsCount = (post.comments || []).length;
    const isDevAuthor = post.authorEmail?.toLowerCase() === DEV_ADMIN_EMAIL.toLowerCase();
    const categoryLabel = { question: "❓ Question", debate: "💬 Debate", highlight: "⚡ Highlight", trade: "🔄 Trade Rumor" }[post.type] || "🏀 Discussion";
    const authorHtml = `<button type="button" class="profile-open-btn" data-postid="${escapeHtml(post.id)}" aria-label="View ${escapeHtml(post.authorName || "fan")} public profile">${renderUserBadgeAndNickname(post.authorEmail, post.authorName)}</button>`;
    const imageHtml = post.image ? `<div class="post-image-container"><img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.title)}" onerror="this.parentElement.style.display='none'" /></div>` : "";
    const quickNickBtn = (isDev && post.authorEmail && post.authorEmail.toLowerCase() !== DEV_ADMIN_EMAIL.toLowerCase())
      ? `<button type="button" class="dev-quick-nickname-btn" data-email="${escapeHtml(post.authorEmail)}" data-name="${escapeHtml(post.authorName)}" style="padding: 2px 7px; font-size: 11px; margin-left: 8px; background: rgba(255, 215, 0, 0.15); border: 1px solid rgba(255, 215, 0, 0.4); color: #ffd700; border-radius: 4px; cursor: pointer;">🏷️ Bestow Nickname</button>` : "";
    const quickBanBtn = (isDev && post.authorEmail && post.authorEmail.toLowerCase() !== DEV_ADMIN_EMAIL.toLowerCase())
      ? `<button type="button" class="dev-quick-post-ban-btn" data-email="${escapeHtml(post.authorEmail)}" style="padding: 2px 7px; font-size: 11px; margin-left: 6px; background: rgba(239, 68, 68, 0.15); border: 1px solid rgba(239, 68, 68, 0.4); color: #f87171; border-radius: 4px; cursor: pointer;">🚫 Ban</button>` : "";
    const userVote = (post.userVotes && (post.userVotes[currentUserId] || post.userVotes[currentUserEmail])) || null;

    const commentsListHtml = (post.comments || []).map(c => {
      const commentAuthorHtml = `<button type="button" class="profile-open-btn" data-postid="${escapeHtml(post.id)}" data-commentid="${escapeHtml(c.id)}" aria-label="View ${escapeHtml(c.authorName || "fan")} public profile">${renderUserBadgeAndNickname(c.authorEmail, c.authorName)}</button>`;
      return `
        <div class="comment-row">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
              <span>${escapeHtml(c.authorAvatar || "🏀")}</span> ${commentAuthorHtml}
              <span style="font-size: 10px; background: rgba(0, 217, 255, 0.1); color: #38bdf8; padding: 1px 5px; border-radius: 4px;">${escapeHtml(c.authorTeam || "NBA Fan")}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="color: #94a3b8; font-size: 11px;">${escapeHtml(c.timestamp || "")}</span>
              ${currentUser && c.authorEmail && c.authorEmail.toLowerCase() !== String(currentUser.email || "").toLowerCase() ? `<button type="button" class="report-comment-btn" data-postid="${escapeHtml(post.id)}" data-commentid="${escapeHtml(c.id)}" style="background: none; border: 1px solid #eab308; color: #facc15; border-radius: 4px; cursor: pointer; font-size: 10px;" title="Report comment">🚩</button>` : ""}
              ${canDelete ? `<button type="button" class="delete-comment-btn" data-postid="${escapeHtml(post.id)}" data-commentid="${escapeHtml(c.id)}" style="background: none; border: none; color: #f87171; cursor: pointer; font-size: 11px;" title="Delete comment">✕</button>` : ""}
            </div>
          </div>
          <p style="margin: 0; color: #e2e8f0; font-size: 13px;">${escapeHtml(c.text)}</p>
        </div>`;
    }).join("");

    return `
      <div class="community-post-card" data-id="${escapeHtml(post.id)}">
        <div class="post-badge-row">
          <span class="post-category-badge ${escapeHtml(post.type)}">${categoryLabel}</span>
          <span class="fan-badge" style="font-size: 11px;">${escapeHtml(post.authorTeam || "All-NBA")}</span>
          <span class="fan-badge" style="background: rgba(34, 197, 94, 0.12); color: #4ade80; border-color: rgba(34, 197, 94, 0.3); font-size: 11px;">✓ Verified Fan</span>
          ${isDevAuthor ? `<span style="background:#ffd700; color:#040814; font-weight:800; font-size:10px; padding:2px 6px; border-radius:4px;">👑 DEV ADMIN</span>` : ""}
          <span style="color: #94a3b8; font-size: 12px; margin-left: auto;">${escapeHtml(post.timestamp)}</span>
        </div>
        <h3 class="post-title-text">${escapeHtml(post.title)}</h3>
        <p class="post-body-text">${escapeHtml(post.content)}</p>
        ${imageHtml}
        <div style="font-size: 12px; color: #9aa3be; margin-bottom: 12px; display: flex; align-items: center; flex-wrap: wrap;">
          <span>Posted by ${authorHtml}</span> ${quickNickBtn} ${quickBanBtn}
          ${currentUser && !isAuthor && post.authorEmail ? `<button type="button" class="report-post-btn" data-id="${escapeHtml(post.id)}" style="padding: 2px 7px; font-size: 11px; margin-left: 6px; background: rgba(234, 179, 8, 0.12); border: 1px solid rgba(234, 179, 8, 0.5); color: #facc15; border-radius: 4px; cursor: pointer;">🚩 Report</button>` : ""}
        </div>
        <div class="post-footer-bar">
          <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
            <div class="post-vote-group">
              <button type="button" class="post-vote-btn like ${userVote === "like" ? "active" : ""}" data-id="${escapeHtml(post.id)}">👍 <strong>${post.likes || 0}</strong></button>
              <button type="button" class="post-vote-btn dislike ${userVote === "dislike" ? "active" : ""}" data-id="${escapeHtml(post.id)}">👎 <strong>${post.dislikes || 0}</strong></button>
            </div>
            <button type="button" class="btn-secondary toggle-comments-btn" data-id="${escapeHtml(post.id)}" style="padding: 5px 12px; font-size: 13px;">💬 Comments (${commentsCount})</button>
            <span class="post-view-count">👁️ Views: ${Math.max(0, Number(post.views) || 0)}</span>
          </div>
          ${canDelete ? `<button type="button" class="btn-danger delete-post-btn" data-id="${escapeHtml(post.id)}" style="padding: 4px 10px; font-size: 12px;">🗑️ Delete ${isDev ? "(Admin)" : ""}</button>` : ""}
        </div>
        <div id="comments_${escapeHtml(post.id)}" class="post-comments-wrapper" style="display: none;">
          <div class="comments-list" style="margin-bottom: 12px;">
            ${commentsListHtml || `<div style="color: #9aa3be; font-size: 12px; font-style: italic;">No comments yet. Share the first reply!</div>`}
          </div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <input type="text" id="commentInput_${escapeHtml(post.id)}" class="comment-reply-input" data-id="${escapeHtml(post.id)}" placeholder="Write a constructive fan comment or answer..." style="flex: 1; min-width: 200px; padding: 8px 12px; border-radius: 6px; font-size: 13px;" />
            <button type="button" class="btn-primary submit-comment-btn" data-id="${escapeHtml(post.id)}" style="padding: 8px 14px; font-size: 13px;">Reply</button>
          </div>
        </div>
      </div>`;
  }).join("");

  container.querySelectorAll(".report-post-btn").forEach(b => b.addEventListener("click", () => submitMemberReport("post", b.getAttribute("data-id"))));
  container.querySelectorAll(".report-comment-btn").forEach(b => b.addEventListener("click", () => submitMemberReport("comment", b.getAttribute("data-commentid"), b.getAttribute("data-postid"))));
  container.querySelectorAll(".post-vote-btn.like").forEach(b => b.addEventListener("click", () => voteCommunityPost(b.getAttribute("data-id"), "like")));
  container.querySelectorAll(".post-vote-btn.dislike").forEach(b => b.addEventListener("click", () => voteCommunityPost(b.getAttribute("data-id"), "dislike")));
  container.querySelectorAll(".dev-quick-nickname-btn").forEach(b => b.addEventListener("click", () => openQuickNicknamePrompt(b.getAttribute("data-email"), b.getAttribute("data-name"))));
  container.querySelectorAll(".dev-quick-post-ban-btn").forEach(b => b.addEventListener("click", () => {
    const targetEmail = b.getAttribute("data-email");
    if (!targetEmail) return;
    const reason = prompt(`Developer Admin: Ban "${targetEmail}"?`, "Zero Harassment Policy Violation");
    if (reason && banUser(targetEmail, reason)) showToast(`Banned ${targetEmail}.`, "success");
  }));
  container.querySelectorAll(".toggle-comments-btn").forEach(b => b.addEventListener("click", () => {
    const box = document.getElementById("comments_" + b.getAttribute("data-id"));
    if (box) box.style.display = box.style.display === "none" ? "block" : "none";
  }));
  container.querySelectorAll(".delete-post-btn").forEach(b => b.addEventListener("click", () => { if (confirm("Delete this community post?")) deleteCommunityPost(b.getAttribute("data-id")); }));
  container.querySelectorAll(".submit-comment-btn").forEach(b => b.addEventListener("click", () => {
    const id = b.getAttribute("data-id");
    const input = document.getElementById("commentInput_" + id);
    if (input) { addCommentToPost(id, input.value); input.value = ""; }
  }));
  container.querySelectorAll(".comment-reply-input").forEach(inp => inp.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); addCommentToPost(inp.getAttribute("data-id"), inp.value); inp.value = ""; }
  }));
  container.querySelectorAll(".delete-comment-btn").forEach(b => b.addEventListener("click", () => deleteCommentFromPost(b.getAttribute("data-postid"), b.getAttribute("data-commentid"))));
}

function setupPublicProfileModal() {
  const modal = document.getElementById("publicProfileModal");
  const closeBtn = document.getElementById("closePublicProfileBtn");
  if (!modal || !closeBtn) return;
  const close = () => { modal.style.display = "none"; };
  closeBtn.addEventListener("click", close);
  modal.addEventListener("click", e => { if (e.target === modal) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && modal.style.display !== "none") close(); });
  document.addEventListener("click", event => {
    const profileButton = event.target instanceof Element ? event.target.closest(".profile-open-btn") : null;
    if (!profileButton) return;
    const post = getCommunityPosts().find(i => i.id === profileButton.dataset.postid);
    if (!post) return;
    const comment = profileButton.dataset.commentid ? (post.comments || []).find(i => i.id === profileButton.dataset.commentid) : null;
    const profile = comment
      ? { userId: comment.authorUserId, name: comment.authorName, team: comment.authorTeam, bio: comment.authorBio, avatar: comment.authorAvatar, photo: comment.authorPhoto }
      : { userId: post.userId, name: post.authorName, team: post.authorTeam, bio: post.authorBio, avatar: post.authorAvatar, photo: post.authorPhoto };
    const nameEl = document.getElementById("publicProfileName");
    const teamEl = document.getElementById("publicProfileTeam");
    const bioEl = document.getElementById("publicProfileBio");
    const avatarEl = document.getElementById("publicProfileAvatar");
    const statusEl = document.getElementById("publicProfileStatus");
    if (nameEl) nameEl.textContent = profile.name || "NBA Fan";
    if (teamEl) teamEl.textContent = profile.team || "All-NBA / League Fan";
    if (bioEl) bioEl.textContent = profile.bio || "No fan bio added.";
    if (avatarEl) {
      avatarEl.replaceChildren();
      if (profile.photo && (/^https:\/\//i.test(profile.photo) || /^data:image\/(?:png|jpeg|gif|webp);base64,/i.test(profile.photo))) {
        const image = document.createElement("img"); image.src = profile.photo; image.alt = ""; avatarEl.appendChild(image);
      } else avatarEl.textContent = profile.avatar || (profile.name || "N").charAt(0).toUpperCase();
    }
    const isOnlineHere = Boolean(profile.userId && getOnlineMemberIds().has(profile.userId));
    if (statusEl) {
      statusEl.textContent = isOnlineHere ? "● Online (this browser)" : "○ Offline (not signed in here)";
      statusEl.classList.toggle("presence-online", isOnlineHere);
      statusEl.classList.toggle("presence-offline", !isOnlineHere);
    }
    modal.style.display = "flex";
    closeBtn.focus();
  });
}

function voteCommunityPost(postId, type) {
  const currentUser = getActiveUser();
  if (!currentUser) {
    showToast("Sign in above (or click 1-Click Demo Sign-In) to vote!", "error");
    document.getElementById("auth")?.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  if (isUserBanned(currentUser.email) || isUserBanned(currentUser.uid)) return showToast("🚫 Access Suspended.", "error");
  const posts = getCommunityPosts();
  const post = posts.find(p => p.id === postId);
  if (!post) return;
  if (typeof post.likes !== "number") post.likes = 0;
  if (typeof post.dislikes !== "number") post.dislikes = 0;
  if (!post.userVotes || typeof post.userVotes !== "object") post.userVotes = {};
  const userKey = currentUser.uid || currentUser.email;
  const previousVote = post.userVotes[userKey];
  if (previousVote === type) {
    if (type === "like") post.likes = Math.max(0, post.likes - 1);
    if (type === "dislike") post.dislikes = Math.max(0, post.dislikes - 1);
    delete post.userVotes[userKey];
  } else {
    if (previousVote === "like") post.likes = Math.max(0, post.likes - 1);
    if (previousVote === "dislike") post.dislikes = Math.max(0, post.dislikes - 1);
    if (type === "like") post.likes += 1;
    if (type === "dislike") post.dislikes += 1;
    post.userVotes[userKey] = type;
  }
  saveCommunityPosts(posts);
  renderCommunityPosts();
}

function addCommentToPost(postId, commentText) {
  const currentUser = getActiveUser();
  if (!currentUser) {
    showToast("Sign in above (or click 1-Click Demo Sign-In) to comment!", "error");
    document.getElementById("auth")?.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  if (isUserBanned(currentUser.email) || isUserBanned(currentUser.uid)) return showToast("🚫 Access Suspended.", "error");
  const clean = commentText.trim();
  if (!clean) return;
  const meta = getUserProfileMeta(currentUser.uid);
  const posts = getCommunityPosts();
  const post = posts.find(p => p.id === postId);
  if (post) {
    if (!post.comments) post.comments = [];
    post.comments.push({
      id: "c_" + Date.now(), authorUserId: currentUser.uid,
      authorName: currentUser.displayName || currentUser.email.split("@")[0], authorEmail: currentUser.email,
      authorTeam: meta.favoriteTeam || "All-NBA / League Fan",
      authorAvatar: meta.photoURL && meta.photoURL.length <= 4 ? meta.photoURL : (currentUser.displayName?.charAt(0) || "🏀"),
      authorPhoto: meta.photoURL || currentUser.photoURL || "", authorBio: meta.bio || "",
      text: clean, timestamp: new Date().toLocaleDateString([], { month: "short", day: "numeric" })
    });
    saveCommunityPosts(posts); renderCommunityPosts();
    const box = document.getElementById("comments_" + postId);
    if (box) box.style.display = "block";
    updateAdminStats();
  }
}

function deleteCommentFromPost(postId, commentId) {
  const posts = getCommunityPosts();
  const post = posts.find(p => p.id === postId);
  if (post && post.comments) {
    post.comments = post.comments.filter(c => c.id !== commentId);
    saveCommunityPosts(posts); renderCommunityPosts();
    const box = document.getElementById("comments_" + postId);
    if (box) box.style.display = "block";
    updateAdminStats();
  }
}

function deleteCommunityPost(postId) {
  saveCommunityPosts(getCommunityPosts().filter(p => p.id !== postId));
  renderCommunityPosts(); updateAdminStats();
}

/* -----------------------------------------------------
 * FEEDBACK & REVIEWS SYSTEM (DELIVERS TO vihanrandiramj@gmail.com)
 * ----------------------------------------------------- */
function getFeedbacks() {
  try {
    const raw = safeStorage.getItem(FEEDBACK_STORAGE_KEY);
    if (!raw) { safeStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(DEFAULT_FEEDBACKS)); return DEFAULT_FEEDBACKS; }
    return JSON.parse(raw);
  } catch { return DEFAULT_FEEDBACKS; }
}
function saveFeedbacks(f) { safeStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(f)); }

function renderFeedbacks() {
  const container = document.getElementById("feedbackList");
  if (!container) return;
  const feedbacks = getFeedbacks();
  if (feedbacks.length === 0) {
    container.innerHTML = `<div style="text-align: center; color: #9aa3be; padding: 24px;">No feedback yet. Be the first to share your review! 🏀</div>`;
    return;
  }
  container.innerHTML = feedbacks.map(f => `
    <div class="community-post-card" data-id="${escapeHtml(f.id)}">
      <h3 class="post-title-text">${escapeHtml(f.title)}</h3>
      <p class="post-body-text">${escapeHtml(f.content)}</p>
      <div style="margin-top: 10px;"><span style="color: #ffd700; font-size: 14px;">${"⭐".repeat(Math.min(5, Math.max(1, Number(f.rating) || 5)))} (${escapeHtml(f.rating)}/5)</span></div>
      <div style="font-size: 12px; color: #9aa3be; margin-top: 8px;">By ${escapeHtml(f.authorName)} on ${escapeHtml(f.timestamp)}</div>
    </div>`).join("");
}

function submitFeedback(title, content, rating) {
  const currentUser = getActiveUser();
  if (!currentUser) return showToast("Please sign in above to submit feedback!", "error");
  if (isUserBanned(currentUser.email) || isUserBanned(currentUser.uid)) return showToast("🚫 Access Suspended.", "error");
  const cleanTitle = title.trim(), cleanContent = content.trim();
  if (!cleanTitle || !cleanContent) return;
  const feedbacks = getFeedbacks();
  feedbacks.unshift({
    id: "feedback_" + Date.now(), title: cleanTitle, content: cleanContent, rating: parseInt(rating, 10),
    authorName: currentUser.displayName || currentUser.email?.split("@")[0] || "NBA Fan",
    authorEmail: currentUser.email || "",
    timestamp: new Date().toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })
  });
  saveFeedbacks(feedbacks); renderFeedbacks(); updateAdminStats();

  if (isLiveMode() && firestoreDb && firebaseAuth?.currentUser) {
    fb.addDoc(fb.collection(firestoreDb, "reviews"), {
      userId: firebaseAuth.currentUser.uid,
      title: cleanTitle.slice(0, 100),
      content: cleanContent.slice(0, 1500),
      rating: Math.min(5, Math.max(1, parseInt(rating, 10) || 5)),
      authorName: (currentUser.displayName || "NBA Fan").slice(0, 60),
      recipientEmail: REVIEW_RECIPIENT_EMAIL,
      createdAt: fb.serverTimestamp()
    }).catch(() => {});
  }
}

function buildEmailDetails(data) {
  const isHelpRequest = data.type === "help";
  const recipient = isHelpRequest ? DEV_ADMIN_EMAIL : REVIEW_RECIPIENT_EMAIL;
  const replyEmail = isHelpRequest ? data.email : (getActiveUser()?.email || "");
  const subject = isHelpRequest
    ? `NBA Hub help request: ${data.topic}`
    : `NBA Hub Review (${data.rating}/5 ★): ${String(data.title || "").replace(/[\r\n]+/g, " ")}`;
  const body = isHelpRequest
    ? `Name: ${data.name}\nReply email: ${replyEmail}\nTopic: ${data.topic}\n\nRequest:\n${data.message}`
    : `Reviewer: ${getActiveUser()?.displayName || "NBA Fan"}\nReply email: ${replyEmail || "N/A"}\nRating: ${data.rating}/5 Stars\nTitle: ${data.title}\n\nReview:\n${data.content}`;
  return { recipient, replyEmail, subject, body };
}

function getGmailWebComposeUrl(data) {
  const { recipient, subject, body } = buildEmailDetails(data);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

async function sendDeveloperEmail(data) {
  if (!isLiveMode() || !firebaseApp) {
    openDeveloperEmailDraft(data);
    return false;
  }
  const submitEmail = fb.httpsCallable(fb.getFunctions(firebaseApp), "sendSiteMessage");
  try {
    await submitEmail(data);
    return true;
  } catch (error) {
    if (["functions/not-found", "functions/failed-precondition", "functions/unavailable", "functions/internal"].includes(error.code)) {
      openDeveloperEmailDraft(data);
      return false;
    }
    throw error;
  }
}

function openDeveloperEmailDraft(data) {
  const { recipient, replyEmail, subject, body } = buildEmailDetails(data);
  const ccParam = replyEmail ? `cc=${encodeURIComponent(replyEmail)}&` : "";
  window.location.href = `mailto:${recipient}?${ccParam}subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

let attachedPostImage = null;
function setupCommunityPosts() {
  const toggleBtn = document.getElementById("toggleCreatePostBtn");
  const formCard = document.getElementById("createPostForm");
  const cancelBtn = document.getElementById("cancelCreatePostBtn");
  const publishBtn = document.getElementById("publishPostBtn");
  const msgEl = document.getElementById("createPostMsg");
  const postImageUpload = document.getElementById("postImageUpload");
  const postImageUrl = document.getElementById("postImageUrl");
  const previewContainer = document.getElementById("postImagePreviewContainer");
  const previewImg = document.getElementById("postImagePreview");
  const removeImageBtn = document.getElementById("removePostImageBtn");

  function setAttachedPostImage(url) {
    attachedPostImage = url;
    if (previewContainer && previewImg) {
      if (url) { previewImg.src = url; previewContainer.style.display = "block"; }
      else { previewContainer.style.display = "none"; previewImg.src = ""; if (postImageUpload) postImageUpload.value = ""; if (postImageUrl) postImageUrl.value = ""; }
    }
  }
  postImageUpload?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return showToast("Image must be under 5MB.", "error");
    const reader = new FileReader();
    reader.onload = (ev) => { if (ev.target?.result) setAttachedPostImage(ev.target.result); };
    reader.readAsDataURL(file);
  });
  postImageUrl?.addEventListener("input", (e) => {
    const val = e.target.value.trim();
    if (val && (val.startsWith("http://") || val.startsWith("https://") || val.startsWith("data:image/"))) setAttachedPostImage(val);
  });
  removeImageBtn?.addEventListener("click", () => setAttachedPostImage(null));
  refreshCaptcha("post");

  toggleBtn?.addEventListener("click", () => {
    if (!formCard) return;
    if (formCard.style.display === "none") {
      refreshCaptcha("post");
      if (msgEl) msgEl.style.display = "none";
      formCard.style.display = "block";
      renderAllRecaptchaWidgets();
    } else formCard.style.display = "none";
  });
  cancelBtn?.addEventListener("click", () => { if (formCard) formCard.style.display = "none"; setAttachedPostImage(null); });
  document.querySelectorAll(".filter-tag-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-tag-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderCommunityPosts(btn.getAttribute("data-filter") || "all");
    });
  });

  publishBtn?.addEventListener("click", () => {
    const currentUser = getActiveUser();
    if (!currentUser) {
      if (msgEl) { msgEl.className = "auth-feedback error"; msgEl.textContent = "Please sign in above before posting a discussion or question."; msgEl.style.display = "block"; }
      return;
    }
    if (isUserBanned(currentUser.email) || isUserBanned(currentUser.uid)) {
      if (msgEl) { msgEl.className = "auth-feedback error"; msgEl.textContent = "🚫 Access Revoked."; msgEl.style.display = "block"; }
      return;
    }
    const type = document.getElementById("postTypeSelect")?.value || "question";
    const title = document.getElementById("postTitleInput")?.value.trim();
    const content = document.getElementById("postContentInput")?.value.trim();
    if (!title || !content) {
      if (msgEl) { msgEl.className = "auth-feedback error"; msgEl.textContent = "Please fill in both the title and details for your post."; msgEl.style.display = "block"; }
      return;
    }
    const captchaResult = verifyRecaptchaFor("post");
    if (!captchaResult.ok) {
      if (msgEl) { msgEl.className = "auth-feedback error"; msgEl.textContent = captchaResult.error; msgEl.style.display = "block"; }
      return;
    }
    const meta = getUserProfileMeta(currentUser.uid);
    const posts = getCommunityPosts();
    posts.unshift({
      id: "post_" + Date.now(), userId: currentUser.uid, type, title, content, image: attachedPostImage || null,
      authorName: currentUser.displayName || currentUser.email?.split("@")[0] || "NBA Fan",
      authorEmail: currentUser.email || "",
      authorTeam: meta.favoriteTeam || "All-NBA / League Fan",
      authorAvatar: meta.photoURL && meta.photoURL.length <= 4 ? meta.photoURL : (currentUser.displayName?.charAt(0) || "🏀"),
      authorPhoto: meta.photoURL || currentUser.photoURL || "", authorBio: meta.bio || "",
      timestamp: new Date().toLocaleDateString([], { month: "short", day: "numeric" }),
      views: 0, likes: 1, dislikes: 0, userVotes: { [currentUser.uid || currentUser.email]: "like" }, comments: []
    });
    saveCommunityPosts(posts);
    if (msgEl) { msgEl.className = "auth-feedback success"; msgEl.textContent = "✓ Post published successfully!"; msgEl.style.display = "block"; }
    const titleEl = document.getElementById("postTitleInput"); if (titleEl) titleEl.value = "";
    const contentEl = document.getElementById("postContentInput"); if (contentEl) contentEl.value = "";
    setAttachedPostImage(null);
    refreshCaptcha("post");
    setTimeout(() => { if (formCard) formCard.style.display = "none"; renderCommunityPosts(); updateAdminStats(); }, 900);
  });
  renderCommunityPosts();
}

function setupFeedback() {
  const submitBtn = document.getElementById("submitFeedbackBtn");
  const msgEl = document.getElementById("feedbackSubmitMsg");
  const gmailActionEl = document.getElementById("feedbackGmailAction");
  refreshCaptcha("feedback");

  submitBtn?.addEventListener("click", async () => {
    const currentUser = getActiveUser();
    if (!currentUser) {
      if (msgEl) { msgEl.className = "auth-feedback error"; msgEl.textContent = "Please sign in above (or click 1-Click Demo Sign-In) to submit a review."; msgEl.style.display = "block"; }
      return;
    }
    if (isUserBanned(currentUser.email) || isUserBanned(currentUser.uid)) {
      if (msgEl) { msgEl.className = "auth-feedback error"; msgEl.textContent = "🚫 Access Revoked."; msgEl.style.display = "block"; }
      return;
    }
    const title = document.getElementById("feedbackTitleInput")?.value.trim();
    const content = document.getElementById("feedbackContentInput")?.value.trim();
    const rating = document.getElementById("feedbackRating")?.value;
    if (!title || !content) {
      if (msgEl) { msgEl.className = "auth-feedback error"; msgEl.textContent = "Please fill in both the title and review content."; msgEl.style.display = "block"; }
      return;
    }
    const captchaResult = verifyRecaptchaFor("feedback");
    if (!captchaResult.ok) {
      if (msgEl) { msgEl.className = "auth-feedback error"; msgEl.textContent = captchaResult.error; msgEl.style.display = "block"; }
      return;
    }
    submitBtn.disabled = true;
    if (gmailActionEl) { gmailActionEl.style.display = "none"; gmailActionEl.replaceChildren(); }
    if (msgEl) { msgEl.className = "auth-feedback info"; msgEl.textContent = `Sending your review to ${REVIEW_RECIPIENT_EMAIL}...`; msgEl.style.display = "block"; }
    const payload = {
      type: "review",
      recipient: REVIEW_RECIPIENT_EMAIL,
      title,
      content,
      rating: Number(rating),
      recaptchaToken: captchaResult.token
    };
    try {
      const sent = await sendDeveloperEmail(payload);
      submitFeedback(title, content, rating);
      if (msgEl) {
        msgEl.className = "auth-feedback success";
        msgEl.textContent = sent
          ? `✓ Review emailed directly to ${REVIEW_RECIPIENT_EMAIL} and published below!`
          : `✓ Review published below! An email draft to ${REVIEW_RECIPIENT_EMAIL} was opened — or click the Gmail button below to send directly in your browser.`;
        msgEl.style.display = "block";
      }
      if (!sent && gmailActionEl) {
        const gmailLink = document.createElement("a");
        gmailLink.className = "gmail-draft-link";
        gmailLink.href = getGmailWebComposeUrl(payload);
        gmailLink.target = "_blank";
        gmailLink.rel = "noopener noreferrer";
        gmailLink.textContent = `📧 Open & Send Review in Gmail (${REVIEW_RECIPIENT_EMAIL}) ↗`;
        gmailActionEl.replaceChildren(gmailLink);
        gmailActionEl.style.display = "block";
      }
      document.getElementById("feedbackTitleInput").value = "";
      document.getElementById("feedbackContentInput").value = "";
      refreshCaptcha("feedback");
    } catch (error) {
      if (msgEl) { msgEl.className = "auth-feedback error"; msgEl.textContent = `Could not send your review: ${error.message}`; msgEl.style.display = "block"; }
    } finally { submitBtn.disabled = false; }
  });
  renderFeedbacks();
}

/* -----------------------------------------------------
 * 14. DEVELOPER & SYSTEM ADMIN PANEL
 * ----------------------------------------------------- */
function updateAdminStats() {
  const posts = getCommunityPosts(), chat = getChatMessages();
  let totalComments = 0;
  posts.forEach(p => { totalComments += (p.comments || []).length; });
  const totalPostsEl = document.getElementById("adminTotalPosts");
  const totalCommentsEl = document.getElementById("adminTotalComments");
  const totalChatEl = document.getElementById("adminTotalChatMsgs");
  const authModeEl = document.getElementById("adminAuthMode");
  if (totalPostsEl) totalPostsEl.textContent = String(posts.length);
  if (totalCommentsEl) totalCommentsEl.textContent = String(totalComments);
  if (totalChatEl) totalChatEl.textContent = String(chat.length);
  if (authModeEl) authModeEl.textContent = isLiveMode() ? "Firebase Cloud" : "Sandbox Demo";
}

function renderAssignedNicknamesList() {
  const container = document.getElementById("assignedNicknamesList");
  if (!container) return;
  const entries = Object.entries(getAssignedNicknames());
  if (entries.length === 0) { container.innerHTML = `<span style="color: #9aa3be; font-style: italic;">No custom nicknames granted yet.</span>`; return; }
  container.innerHTML = `
    <div style="margin-bottom: 6px; font-weight: 600; color: #ffd700;">Active Bestowed Nicknames (${entries.length}):</div>
    <div style="display: flex; flex-direction: column; gap: 6px;">
      ${entries.map(([email, data]) => `
        <div style="display: flex; justify-content: space-between; align-items: center; background: #0c0f20; padding: 6px 10px; border-radius: 6px; border: 1px solid var(--border-color); flex-wrap: wrap; gap: 6px;">
          <div><strong style="color: #f1f5f9;">${escapeHtml(email)}</strong>: ${data.nickname ? `<span class="user-nickname-text">"${escapeHtml(data.nickname)}"</span>` : ""} ${data.badge ? `<span class="user-honorary-badge">${escapeHtml(data.badge)}</span>` : ""} <span style="color: #64748b; font-size: 11px; margin-left: 6px;">(${escapeHtml(data.date || "2026")})</span></div>
          <button type="button" class="btn-danger revoke-nickname-btn" data-email="${escapeHtml(email)}" style="padding: 2px 8px; font-size: 11px;">Revoke</button>
        </div>`).join("")}
    </div>`;
  container.querySelectorAll(".revoke-nickname-btn").forEach(btn => btn.addEventListener("click", () => {
    const email = btn.getAttribute("data-email");
    if (email && confirm(`Revoke nickname and badge from ${email}?`)) {
      const list = getAssignedNicknames(); delete list[email.toLowerCase()]; saveAssignedNicknames(list);
      renderAssignedNicknamesList(); renderCommunityPosts(); renderChatMessages();
    }
  }));
}

function renderAdminReports() {
  const container = document.getElementById("adminReportsList");
  if (!container) return;
  if (!isDevAdmin(getActiveUser())) { container.innerHTML = ""; return; }
  const reports = getMemberReports().filter(r => r.status === "open");
  if (!reports.length) { container.innerHTML = `<span style="color:#9aa3be;">No open reports.</span>`; return; }
  container.innerHTML = reports.map(report => `
    <article style="padding:10px; margin:8px 0; border:1px solid rgba(250,204,21,.35); border-radius:7px; background:#10121d;">
      <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
        <strong style="color:#facc15;">${escapeHtml(report.contentType || "content")} report</strong>
        <span>Against: ${escapeHtml(report.targetName || "NBA Fan")} (${escapeHtml(report.targetEmail || "unknown")})</span>
        <span style="color:#94a3b8;">${escapeHtml(report.createdAt || "")}</span>
      </div>
      <p style="margin:6px 0;"><strong>Reason:</strong> ${escapeHtml(report.reason || "No reason provided")}</p>
      <p style="margin:6px 0; color:#cbd5e1;"><strong>Reported content:</strong> ${escapeHtml(report.content || "[unavailable]")}</p>
      <p style="margin:6px 0; color:#94a3b8; font-size:11px;">Reported by ${escapeHtml(report.reporterName || "Member")}</p>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn-danger report-ban-btn" data-reportid="${escapeHtml(report.id)}">🚫 Ban reported member</button>
        <button type="button" class="btn-secondary report-dismiss-btn" data-reportid="${escapeHtml(report.id)}">✓ Mark reviewed</button>
      </div>
    </article>`).join("");
  container.querySelectorAll(".report-ban-btn").forEach(btn => btn.addEventListener("click", () => {
    const report = getMemberReports().find(i => i.id === btn.dataset.reportid && i.status === "open");
    if (!report || !report.targetEmail || report.targetEmail.toLowerCase() === DEV_ADMIN_EMAIL.toLowerCase()) return;
    if (confirm(`Ban ${report.targetEmail}?`) && banUser(report.targetEmail, `Reported: ${report.reason}`.slice(0, 500))) {
      report.status = "reviewed"; saveMemberReports(getMemberReports().map(i => i.id === report.id ? report : i)); renderAdminReports();
    }
  }));
  container.querySelectorAll(".report-dismiss-btn").forEach(btn => btn.addEventListener("click", () => {
    const reportsList = getMemberReports();
    const report = reportsList.find(i => i.id === btn.dataset.reportid);
    if (!report) return;
    report.status = "reviewed"; saveMemberReports(reportsList); renderAdminReports();
  }));
}

function renderBannedUsersList() {
  const container = document.getElementById("bannedUsersList");
  if (!container) return;
  const entries = Object.entries(getBannedUsers());
  if (entries.length === 0) { container.innerHTML = `<span style="color: #9aa3be; font-style: italic;">No members are currently banned.</span>`; return; }
  container.innerHTML = `
    <div style="margin-bottom: 6px; font-weight: 600; color: #f87171;">Currently Suspended Members (${entries.length}):</div>
    <div style="display: flex; flex-direction: column; gap: 6px;">
      ${entries.map(([email, data]) => `
        <div style="display: flex; justify-content: space-between; align-items: center; background: #130a10; padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(239, 68, 68, 0.4); flex-wrap: wrap; gap: 6px;">
          <div><strong style="color: #fca5a5;">${escapeHtml(email)}</strong> <span style="color: #cbd5e1; font-size: 11px; margin-left: 6px;">• Reason: <em>${escapeHtml(data.reason || "Policy violation")}</em></span></div>
          <button type="button" class="btn-secondary restore-unban-btn" data-email="${escapeHtml(email)}" style="padding: 2px 8px; font-size: 11px; border-color: #22c55e; color: #86efac;">✓ Restore / Unban</button>
        </div>`).join("")}
    </div>`;
  container.querySelectorAll(".restore-unban-btn").forEach(btn => btn.addEventListener("click", () => {
    const email = btn.getAttribute("data-email");
    if (email && confirm(`Restore access for "${email}"?`)) unbanUser(email);
  }));
}

function openQuickNicknamePrompt(targetEmail, targetName) {
  const adminPanel = document.getElementById("adminPanelSection");
  if (adminPanel) { adminPanel.style.display = "block"; adminPanel.open = true; }
  const emailInput = document.getElementById("adminTargetUserEmail");
  if (emailInput) { emailInput.value = targetEmail || targetName || ""; emailInput.scrollIntoView({ behavior: "smooth", block: "center" }); }
  document.getElementById("adminCustomNickname")?.focus();
}

function setupAdminPanel() {
  const broadcastInput = document.getElementById("adminBroadcastInput");
  const broadcastBtn = document.getElementById("adminBroadcastBtn");
  const clearBroadcastBtn = document.getElementById("adminClearBroadcastBtn");
  const announcementBanner = document.getElementById("adminAnnouncementBanner");
  const clearAllChatBtn = document.getElementById("adminClearAllChatBtn");
  const seedPostsBtn = document.getElementById("adminSeedPostsBtn");
  const targetEmailInput = document.getElementById("adminTargetUserEmail");
  const customNicknameInput = document.getElementById("adminCustomNickname");
  const customBadgeInput = document.getElementById("adminCustomTitleBadge");
  const saveNicknameBtn = document.getElementById("adminSaveNicknameBtn");
  const nicknameFeedback = document.getElementById("adminNicknameFeedback");
  const banUserEmailInput = document.getElementById("adminBanUserEmail");
  const banReasonSelect = document.getElementById("adminBanReasonSelect");
  const executeBanBtn = document.getElementById("adminExecuteBanBtn");
  const banFeedback = document.getElementById("adminBanFeedback");

  executeBanBtn?.addEventListener("click", () => {
    const target = banUserEmailInput?.value.trim().toLowerCase();
    const reason = banReasonSelect?.value || "Community guidelines violation";
    if (!target) return showToast("Enter member email or ID to ban.", "error");
    if (confirm(`Impose permanent ban on "${target}"?`) && banUser(target, reason)) {
      if (banFeedback) { banFeedback.textContent = `✓ Imposed ban on ${target}.`; banFeedback.style.display = "inline"; setTimeout(() => { banFeedback.style.display = "none"; }, 3500); }
      if (banUserEmailInput) banUserEmailInput.value = "";
    }
  });

  const existingAnnouncement = safeStorage.getItem("nba_broadcast_announcement");
  if (existingAnnouncement && announcementBanner) {
    announcementBanner.innerHTML = `📢 <strong>DEVELOPER ANNOUNCEMENT:</strong> ${escapeHtml(existingAnnouncement)}`;
    announcementBanner.style.display = "block";
  }
  broadcastBtn?.addEventListener("click", () => {
    const text = broadcastInput?.value.trim();
    if (!text) return showToast("Type an announcement message.", "error");
    safeStorage.setItem("nba_broadcast_announcement", text);
    if (announcementBanner) { announcementBanner.innerHTML = `📢 <strong>DEVELOPER ANNOUNCEMENT:</strong> ${escapeHtml(text)}`; announcementBanner.style.display = "block"; }
  });
  clearBroadcastBtn?.addEventListener("click", () => {
    safeStorage.removeItem("nba_broadcast_announcement");
    if (announcementBanner) { announcementBanner.style.display = "none"; announcementBanner.innerHTML = ""; }
    if (broadcastInput) broadcastInput.value = "";
  });
  saveNicknameBtn?.addEventListener("click", () => {
    const target = targetEmailInput?.value.trim().toLowerCase();
    const nickname = customNicknameInput?.value.trim();
    const badge = customBadgeInput?.value.trim();
    if (!target) return showToast("Specify the member's email or username.", "error");
    if (!nickname && !badge) return showToast("Enter at least a nickname or honorary title badge.", "error");
    const nicknames = getAssignedNicknames();
    nicknames[target] = { nickname: nickname || "", badge: badge || "", assignedBy: DEV_ADMIN_EMAIL, date: new Date().toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" }) };
    saveAssignedNicknames(nicknames); renderAssignedNicknamesList(); renderCommunityPosts(); renderChatMessages();
    if (nicknameFeedback) { nicknameFeedback.textContent = `✓ Granted "${nickname || badge}" to ${target}!`; nicknameFeedback.style.display = "inline"; setTimeout(() => { nicknameFeedback.style.display = "none"; }, 3500); }
    if (targetEmailInput) targetEmailInput.value = "";
    if (customNicknameInput) customNicknameInput.value = "";
    if (customBadgeInput) customBadgeInput.value = "";
  });
  clearAllChatBtn?.addEventListener("click", () => { if (confirm("Developer Admin: Purge all live chat stream messages?")) clearChatMessages(); });
  seedPostsBtn?.addEventListener("click", () => { if (confirm("Reset to default official NBA community posts?")) { saveCommunityPosts(DEFAULT_POSTS); renderCommunityPosts(); updateAdminStats(); } });
  renderAssignedNicknamesList(); renderBannedUsersList(); renderAdminReports(); updateAdminStats();
}

/* -----------------------------------------------------
 * 15. CHRISTMAS THEME & SMOOTH SNOWFALL CANVAS
 * ----------------------------------------------------- */
function setupThemesAndSnow() {
  const themeSelect = document.getElementById("themeSelect");
  const quickThemeBtn = document.getElementById("quickThemeBtn");
  const toggleSnowBtn = document.getElementById("toggleSnowBtn");
  const snowCanvas = document.getElementById("christmasSnowCanvas");

  const supportedThemes = ["christmas", "default", "dark", "light"];
  const themeLabels = { christmas: "🎄 Christmas", default: "🏀 Classic", dark: "🌙 Dark", light: "☀️ Light" };
  const savedTheme = safeStorage.getItem("nba_hub_theme");
  let currentTheme = supportedThemes.includes(savedTheme) ? savedTheme : "christmas";
  let snowEnabled = safeStorage.getItem("nba_hub_snow") !== "off";
  let animFrameId = null;
  let flakes = [];

  const resizeCanvas = () => { if (!snowCanvas) return; snowCanvas.width = window.innerWidth; snowCanvas.height = window.innerHeight; };
  const initFlakes = () => {
    const count = Math.min(85, Math.max(35, Math.floor(window.innerWidth / 22)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight,
      r: Math.random() * 2.4 + 1.1, vy: Math.random() * 0.9 + 0.45, vx: (Math.random() - 0.5) * 0.45, alpha: Math.random() * 0.5 + 0.3
    }));
  };
  const stopSnow = () => {
    if (animFrameId !== null) { cancelAnimationFrame(animFrameId); animFrameId = null; }
    if (snowCanvas) snowCanvas.getContext("2d")?.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
  };
  const tickSnow = () => {
    if (!snowCanvas || document.hidden || currentTheme !== "christmas" || !snowEnabled) { animFrameId = null; return; }
    const ctx = snowCanvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    for (const f of flakes) {
      f.y += f.vy; f.x += f.vx + Math.sin(f.y * 0.015) * 0.25;
      if (f.y > snowCanvas.height + 5) { f.y = -5; f.x = Math.random() * snowCanvas.width; }
      if (f.x > snowCanvas.width + 5) f.x = -5;
      if (f.x < -5) f.x = snowCanvas.width + 5;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 250, 252, ${f.alpha})`; ctx.fill();
    }
    animFrameId = requestAnimationFrame(tickSnow);
  };
  const syncSnow = () => {
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (snowEnabled && currentTheme === "christmas" && !reduceMotion && !document.hidden) {
      document.body.removeAttribute("data-snow"); resizeCanvas();
      if (!flakes.length) initFlakes();
      if (animFrameId === null) animFrameId = requestAnimationFrame(tickSnow);
    } else { document.body.dataset.snow = "off"; stopSnow(); }
    if (toggleSnowBtn) {
      toggleSnowBtn.style.display = currentTheme === "christmas" ? "inline-flex" : "none";
      toggleSnowBtn.textContent = snowEnabled ? "❄️ Snow: On" : "❄️ Snow: Off";
    }
  };
  const applyTheme = (theme) => {
    currentTheme = supportedThemes.includes(theme) ? theme : "christmas";
    if (currentTheme === "default") delete document.body.dataset.theme;
    else document.body.dataset.theme = currentTheme;
    safeStorage.setItem("nba_hub_theme", currentTheme);
    if (themeSelect) themeSelect.value = currentTheme;
    if (quickThemeBtn) quickThemeBtn.textContent = themeLabels[currentTheme] || "🎄 Theme";
    syncSnow();
  };

  themeSelect?.addEventListener("change", () => applyTheme(themeSelect.value));
  quickThemeBtn?.addEventListener("click", () => {
    const idx = supportedThemes.indexOf(currentTheme);
    applyTheme(supportedThemes[(idx + 1) % supportedThemes.length]);
  });
  toggleSnowBtn?.addEventListener("click", () => {
    snowEnabled = !snowEnabled; safeStorage.setItem("nba_hub_snow", snowEnabled ? "on" : "off"); syncSnow();
  });
  window.addEventListener("resize", () => { if (currentTheme === "christmas" && snowEnabled) { resizeCanvas(); initFlakes(); } });
  document.addEventListener("visibilitychange", syncSnow);
  applyTheme(currentTheme);
}

/* -----------------------------------------------------
 * 16. KASHIKOI AI (CONVERSATIONAL INTENT + CONTEXT + MEMORY)
 * ----------------------------------------------------- */
function setupSiteFavicon() {
  const link = document.getElementById("siteFavicon");
  if (!link) return;
  const img = new Image();
  img.onload = () => { link.type = "image/png"; link.href = "hub-logo.png"; };
  img.src = "hub-logo.png";
}

function appendInlineFormattedText(parent, text) {
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIndex = 0, match;
  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) parent.append(document.createTextNode(text.slice(lastIndex, match.index)));
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) { const s = document.createElement("strong"); s.textContent = token.slice(2, -2); parent.append(s); }
    else if (token.startsWith("*") && token.endsWith("*")) { const e = document.createElement("em"); e.textContent = token.slice(1, -1); parent.append(e); }
    else if (token.startsWith("`") && token.endsWith("`")) { const c = document.createElement("code"); c.textContent = token.slice(1, -1); parent.append(c); }
    lastIndex = tokenRegex.lastIndex;
  }
  if (lastIndex < text.length) parent.append(document.createTextNode(text.slice(lastIndex)));
}

function renderSafeMarkdown(container, markdownText) {
  container.replaceChildren();
  const lines = String(markdownText || "").replace(/\r\n/g, "\n").split("\n");
  let i = 0, listEl = null;
  const flushList = () => { if (listEl) { container.append(listEl); listEl = null; } };
  while (i < lines.length) {
    const line = lines[i];
    if (line.trim().startsWith("```")) {
      flushList(); const codeLines = []; i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) { codeLines.push(lines[i]); i += 1; }
      const pre = document.createElement("pre"), code = document.createElement("code");
      code.textContent = codeLines.join("\n"); pre.append(code); container.append(pre); i += 1; continue;
    }
    const headingMatch = line.match(/^#{1,4}\s+(.*)$/);
    if (headingMatch) { flushList(); const h4 = document.createElement("h4"); appendInlineFormattedText(h4, headingMatch[1]); container.append(h4); i += 1; continue; }
    const bulletMatch = line.match(/^\s*(?:[-*]|\d+\.)\s+(.*)$/);
    if (bulletMatch) { if (!listEl) listEl = document.createElement("ul"); const li = document.createElement("li"); appendInlineFormattedText(li, bulletMatch[1]); listEl.append(li); i += 1; continue; }
    if (!line.trim()) { flushList(); i += 1; continue; }
    flushList(); const p = document.createElement("p"); appendInlineFormattedText(p, line); container.append(p); i += 1;
  }
  flushList();
}

function safeMathEvaluate(expr) {
  const cleaned = expr.replace(/\bpi\b/gi, String(Math.PI)).replace(/×/g, "*").replace(/÷/g, "/").replace(/\^/g, "**").trim();
  if (!/^[0-9+\-*/().%\s*]+$/.test(cleaned) || cleaned.length > 120) return null;
  let pos = 0;
  const skipWs = () => { while (pos < cleaned.length && cleaned[pos] === " ") pos += 1; };
  function parseExpression() {
    let val = parseTerm(); skipWs();
    while (pos < cleaned.length && (cleaned[pos] === "+" || cleaned[pos] === "-")) { const op = cleaned[pos++]; const rhs = parseTerm(); val = op === "+" ? val + rhs : val - rhs; skipWs(); }
    return val;
  }
  function parseTerm() {
    let val = parsePower(); skipWs();
    while (pos < cleaned.length && (cleaned[pos] === "*" || cleaned[pos] === "/" || cleaned[pos] === "%")) {
      if (cleaned.slice(pos, pos + 2) === "**") break;
      const op = cleaned[pos++]; const rhs = parsePower();
      if (op === "*") val *= rhs; else if (op === "/") val /= rhs; else val %= rhs;
      skipWs();
    }
    return val;
  }
  function parsePower() {
    let val = parseUnary(); skipWs();
    if (cleaned.slice(pos, pos + 2) === "**") { pos += 2; val = Math.pow(val, parsePower()); }
    return val;
  }
  function parseUnary() {
    skipWs();
    if (cleaned[pos] === "-") { pos += 1; return -parseUnary(); }
    if (cleaned[pos] === "+") { pos += 1; return parseUnary(); }
    return parsePrimary();
  }
  function parsePrimary() {
    skipWs();
    if (cleaned[pos] === "(") { pos += 1; const val = parseExpression(); skipWs(); if (cleaned[pos] !== ")") throw new Error("Paren"); pos += 1; return val; }
    const start = pos;
    while (pos < cleaned.length && /[0-9.]/.test(cleaned[pos])) pos += 1;
    if (start === pos) throw new Error("Token");
    const num = Number(cleaned.slice(start, pos));
    if (!Number.isFinite(num)) throw new Error("Num");
    return num;
  }
  try {
    const result = parseExpression(); skipWs();
    if (pos !== cleaned.length || !Number.isFinite(result)) return null;
    return Number.isInteger(result) ? result : Number(result.toFixed(6));
  } catch { return null; }
}

function solveLinearEquation(q) {
  const m = q.match(/(?:solve\s+)?(-?\d*(?:\.\d+)?)x\s*([+-]\s*\d+(?:\.\d+)?)?\s*=\s*(-?\d+(?:\.\d+)?)/i);
  if (!m) return null;
  const aStr = m[1];
  const a = (aStr === "" || aStr === "+") ? 1 : (aStr === "-" ? -1 : Number(aStr));
  const b = m[2] ? Number(m[2].replace(/\s+/g, "")) : 0;
  const c = Number(m[3]);
  if (!Number.isFinite(a) || a === 0 || !Number.isFinite(b) || !Number.isFinite(c)) return null;
  const x = (c - b) / a;
  const xFormatted = Number.isInteger(x) ? x : Number(x.toFixed(4));
  return { expr: `${m[0].replace(/^solve\s+/i, "")}`, steps: `${a}x = ${c - b}`, ans: xFormatted };
}

function solveWordMath(question) {
  const q = question.trim();
  const alg = solveLinearEquation(q);
  if (alg) return { expr: alg.expr, ans: `x = ${alg.ans} (${alg.steps})` };
  const pctMatch = q.match(/(-?\d+(?:\.\d+)?)\s*(?:%|percent)\s+of\s+(-?\d+(?:\.\d+)?)/i);
  if (pctMatch) {
    const pct = Number(pctMatch[1]), base = Number(pctMatch[2]);
    return { expr: `${pct}% × ${base}`, ans: Number(((pct / 100) * base).toFixed(6)) };
  }
  const sqrtMatch = q.match(/(?:square\s+root\s+of|sqrt\s*\(?\s*)(-?\d+(?:\.\d+)?)\s*\)?/i);
  if (sqrtMatch) {
    const num = Number(sqrtMatch[1]);
    return num < 0 ? { expr: `√(${num})`, ans: `${Number(Math.sqrt(-num).toFixed(6))}i` } : { expr: `√${num}`, ans: Number(Math.sqrt(num).toFixed(6)) };
  }
  const normalized = q
    .replace(/^(?:please\s+)?(?:can you\s+)?(?:calculate|compute|evaluate|solve|what(?:'s| is)|how much is)\s+/i, "")
    .replace(/\bmultiplied by\b|\btimes\b/gi, "*").replace(/\bdivided by\b|\bover\b/gi, "/")
    .replace(/\bplus\b|\band\b/gi, "+").replace(/\bminus\b|\bsubtract\b/gi, "-")
    .replace(/\bto the power of\b/gi, "^").replace(/\bsquared\b/gi, "^2").replace(/\bcubed\b/gi, "^3")
    .replace(/[?=]+$/g, "").trim();
  const val = safeMathEvaluate(normalized);
  return val !== null ? { expr: normalized, ans: val } : null;
}

function makeTimeoutSignal(ms) {
  return typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function" ? AbortSignal.timeout(ms) : undefined;
}

const GENZ_ALPHA_LEXICON = {
  "aura": "Your unspoken cool factor, presence, or main-character energy. Doing something clutch = +1000 aura; tripping in public = -500 aura.",
  "rizz": "Charisma, charm, or smooth talking (short for 'charisma').",
  "sigma": "A confident, independent lone-wolf or high-achiever vibe.",
  "skibidi": "A Gen Alpha meme word from the Skibidi Toilet series — used playfully for chaotic, weird, or hype energy.",
  "cooked": "Doomed, exhausted, or in trouble ('I didn't study, I'm cooked'). Meanwhile, 'let him cook' means let someone keep going because they're snapping!",
  "let him cook": "Don't interrupt — let that person keep going because they're creating something elite!",
  "no cap": "No lie / for real / 100% honest ('cap' = a lie).",
  "cap": "A lie or fake hype. 'Stop the cap' = stop lying.",
  "fr": "Short for 'for real' — genuinely or I agree.",
  "ong": "Short for 'on God' — I swear / seriously.",
  "icl": "Short for 'I can't lie' — being totally honest.",
  "ts": "Shorthand for 'this' or 'this stuff'.",
  "pmo": "Stands for 'pisses me off' / annoys me.",
  "lowkey": "Quietly, kind of, or secretly.",
  "highkey": "Very obviously, openly, or strongly.",
  "mid": "Average, mediocre, nothing special.",
  "peak": "Top-tier, absolute best, elite quality.",
  "valid": "Respectable, accurate, or approved.",
  "bet": "Okay, deal, sounds good, or for sure!",
  "bussin": "Extremely good — usually about food or something awesome.",
  "slay": "Crushing it, looking amazing, or doing a fantastic job.",
  "glazing": "Over-praising or hyping someone up way too much.",
  "ratio": "When a reply gets more likes than the original post.",
  "npc": "Acting robotic, scripted, or following the crowd without thinking.",
  "delulu": "Short for delusional — playfully dreaming way too big.",
  "crash out": "Losing your temper or going wild over something.",
  "locked in": "100% focused, zero distractions, ready to dominate.",
  "touch grass": "Go outside and take a break from screens.",
  "sus": "Suspicious or sketchy.",
  "ohio": "Gen Alpha meme slang for something bizarre or chaotic.",
  "fanum tax": "Playfully stealing a bite of your friend's food.",
  "mewing": "A jawline/tongue-posture trend turned into a meme about staying silent and looking sharp.",
  "brainrot": "Chaotic, chronically-online Gen Alpha memes and nonstop internet slang.",
  "type shi": "Agreeing with a vibe or situation.",
  "ate": "Completely nailed it / crushed a performance.",
  "it's giving": "It gives off the vibe of something.",
  "pookie": "Cute nickname for a best friend or favorite person.",
  "chalant": "Showing clear effort/emotion (opposite of nonchalant).",
  "nonchalant": "Acting chill, unbothered, and effortlessly cool."
};

const CHESS_KNOWLEDGE = {
  "en passant": "A special pawn capture in chess: if an opponent's pawn moves two squares forward from its starting rank and lands right next to your pawn, you can capture it *as if* it had moved only one square — **but only on your very next move**!",
  "castling": "A special king-and-rook move done once per game to tuck your king into safety and activate your rook. Move the king two squares toward a rook, and jump the rook to the other side of the king. Allowed only if neither piece has moved, squares between them are empty, and the king isn't in, moving through, or landing in check.",
  "stalemate": "A **draw** in chess! It happens when the player to move has **no legal moves left** and their king is **not** in check. (Watch out for this when you're way ahead in material!)",
  "checkmate": "Game over — the king is in **check** (under attack) and has **no legal way to escape** (can't move away, block, or capture the attacker).",
  "blunder": "A serious mistake that drastically worsens your position — like hanging your queen, missing a tactic, or walking into mate. Happens to everyone, even grandmasters! Reviewing your blunders is the fastest way to climb Elo.",
  "fork": "A tactic where a single piece (especially a knight or pawn) attacks **two or more enemy pieces at the same time**, winning material because the opponent can only save one.",
  "pin": "A tactic where an attacking piece (bishop, rook, or queen) traps an enemy piece that **cannot move** without exposing a more valuable piece (or the king!) behind it.",
  "skewer": "The reverse of a pin: you attack a high-value piece (like a king or queen) so it *has* to move out of the way, letting you capture the piece behind it.",
  "zugzwang": "A German chess term meaning *compulsion to move* — a position where **every** legal move a player can make worsens their position, and they'd win or draw if they could just pass their turn.",
  "fianchetto": "Developing a bishop onto the long diagonal (`b2`/`g2` for White or `b7`/`g7` for Black) behind a pawn pushed one square, giving it huge influence across the board.",
  "gambit": "Voluntarily sacrificing a pawn (or piece) early in the opening to gain faster development, center control, or an attack (like the **Queen's Gambit** or **King's Gambit**).",
  "elo": "The rating system used in chess to measure skill level. Beginners usually start around 400–800, solid club players sit around 1200–1800, and Grandmasters are typically 2500+.",
  "sicilian": "The **Sicilian Defense (`1. e4 c5`)** is Black's sharpest, most popular response to `1. e4`. Instead of mirroring White, Black fights asymmetrically for the `d4` square and counterattacking chances."
};

function findSlangTermsInText(text) {
  const lower = text.toLowerCase();
  return Object.keys(GENZ_ALPHA_LEXICON).filter(term => {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, "i").test(lower);
  });
}

function findChessTermsInText(text) {
  const lower = text.toLowerCase();
  return Object.keys(CHESS_KNOWLEDGE).filter(term => {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, "i").test(lower);
  });
}

function isExplicitSearchRequest(q) {
  return /^(?:please\s+)?(?:can you\s+)?(?:search(?:\s+for|\s+up)?|look\s+up|google|wiki(?:pedia)?|find\s+(?:info|information|details)\s+(?:on|about))\s+.+/i.test(q.trim());
}

function isGenuineKnowledgeQuestion(q) {
  const clean = q.trim();
  const lower = clean.toLowerCase();
  if (isExplicitSearchRequest(clean)) return true;
  if (isConversationalPrompt(clean)) return false;

  // Must look like an actual factual/informational inquiry — never single-word banter or reactions
  const startsFactual = /^(?:who\s+(?:is|was|are|were|invented|discovered|founded|wrote|created|directed|won|holds)|what\s+(?:is|was|are|were)\s+(?:the\s+)?(?!your|ur|my|his|her|this|that\s+mean)|when\s+(?:did|was|were|is)|where\s+(?:is|was|are|were)|explain\s+|tell\s+me\s+about\s+|history\s+of\s+|capital\s+of\s+|population\s+of\s+|how\s+(?:tall|fast|old|far|big|long|deep|heavy|many|much)\s+(?:is|are|was|were|does|did))/i.test(lower);
  if (!startsFactual) return false;

  // Reject rhetorical / emotional / sarcastic questions
  if (/\b(?:wrong|sense|talking about|doing|happened|kidding|joking|serious|point|problem|matter|deal|bother)\b/i.test(lower)) return false;
  return true;
}

const GENERIC_NON_LOOKUP_WORDS = new Set([
  "fun", "good", "bad", "cool", "nice", "great", "ok", "okay", "yes", "no", "maybe", "real", "fake",
  "true", "false", "smart", "funny", "bored", "boring", "happy", "sad", "mad", "angry", "fine",
  "me", "you", "he", "she", "it", "they", "we", "this", "that", "here", "there", "something", "anything", "nothing",
  "bye", "goodbye", "cya", "later", "night", "morning", "thanks", "welcome", "sure", "nope", "nah", "yep", "yeah"
]);

function isConversationalPrompt(q) {
  const lower = q.toLowerCase();
  const hasPersonalOrAiPronoun = /\b(?:you|your|yours|yourself|u|ur|me|my|mine|myself|kashikoi|bro|bruh|fam|twin|pookie)\b/i.test(lower);
  const isExplicitFactualLookup = /^(?:who is|who was|what is|what was|where is|when was|explain|define|tell me about|history of)\s+(?!your|ur|my|his|me|you|ignoring)\w+/i.test(lower);
  return hasPersonalOrAiPronoun && !isExplicitFactualLookup;
}

function extractCleanTopics(queryText) {
  const rawClean = queryText.replace(/[?!.]+$/g, "").trim();
  const stripped = rawClean
    .replace(/^(?:please\s+)?(?:can you|could you|would you|do you know|tell me|explain|define|describe|give me|search(?:\s+for|\s+up)?|look\s+up|google|wiki(?:pedia)?|find\s+(?:info|information|details)\s+(?:on|about))\s+/i, "")
    .replace(/\blike i(?:'m| am)\s+\d+\b|\bin simple terms\b|\bsimply\b|\bshort(?:ly)?\b|\bbriefly\b/gi, "")
    .replace(/^(?:about|how|why|when|where|who|what)\s+(?:is|are|was|were|did|does|do|can|could|would|should|many|much|tall|fast|far|old|long|big|heavy)?\s*/i, "")
    .replace(/^(?:what's|whats|who's|where's|when's|why's|how's)\s+/i, "")
    .replace(/^(?:the\s+)?(?:meaning|definition|history|height|age|capital|population|speed|size)\s+of\s+/i, "")
    .trim();
  const candidates = [];
  if (stripped && stripped.length >= 2 && !GENERIC_NON_LOOKUP_WORDS.has(stripped.toLowerCase())) candidates.push(stripped);
  if (rawClean && rawClean.toLowerCase() !== stripped.toLowerCase() && !GENERIC_NON_LOOKUP_WORDS.has(rawClean.toLowerCase())) candidates.push(rawClean);
  return candidates;
}

function pickDirectSentence(question, extract) {
  const sentences = extract.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);
  if (sentences.length <= 1) return { direct: sentences[0] || extract, rest: [] };
  const qLower = question.toLowerCase();
  const stopWords = new Set(["what", "when", "where", "which", "who", "whom", "whose", "why", "how", "is", "are", "was", "were", "the", "a", "an", "in", "on", "at", "of", "to", "for", "and", "or", "do", "does", "did", "can", "you", "tell", "me", "about", "much", "many"]);
  const qWords = qLower.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(w => w.length > 2 && !stopWords.has(w));
  let bestIndex = 0, bestScore = -1;
  sentences.forEach((sentence, idx) => {
    const sLower = sentence.toLowerCase();
    let score = idx === 0 ? 1.5 : 0;
    for (const w of qWords) if (sLower.includes(w)) score += 2;
    if (/\b(?:when|year|date)\b/.test(qLower) && /\b\d{4}\b/.test(sentence)) score += 3;
    if (/\b(?:tall|height|high)\b/.test(qLower) && /\b(?:m|meters|metres|ft|feet|cm|tall|height|elevation)\b/i.test(sentence)) score += 3.5;
    if (/\b(?:fast|speed)\b/.test(qLower) && /\b(?:km\/h|mph|speed|fast)\b/i.test(sentence)) score += 3.5;
    if (/\b(?:born|birthday|age|old)\b/.test(qLower) && /\b(?:born|\d{4}|age)\b/i.test(sentence)) score += 3.5;
    if (/\b(?:because|why)\b/.test(qLower) && /\b(?:because|due to|caused by|result of|since)\b/i.test(sentence)) score += 3;
    if (/\b(?:capital)\b/.test(qLower) && /\b(?:capital)\b/i.test(sentence)) score += 3.5;
    if (/\b(?:invented|created|founded|discovered)\b/.test(qLower) && /\b(?:invented|created|founded|discovered|established)\b/i.test(sentence)) score += 3.5;
    if (score > bestScore) { bestScore = score; bestIndex = idx; }
  });
  return { direct: sentences[bestIndex], rest: sentences.filter((_, idx) => idx !== bestIndex).slice(0, 3) };
}

async function fetchDictionaryDefinition(word) {
  const clean = word.replace(/[^a-zA-Z-]/g, "").trim();
  if (!clean || clean.length < 2 || clean.length > 32) return null;
  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`, { signal: makeTimeoutSignal(4500) });
    if (!res.ok) return null;
    const data = await res.json();
    const entry = Array.isArray(data) ? data[0] : null;
    const meaning = entry?.meanings?.[0];
    const def = meaning?.definitions?.[0]?.definition;
    if (!def) return null;
    return { word: entry.word || clean, pos: meaning.partOfSpeech || "noun", definition: def, example: meaning.definitions[0].example || "" };
  } catch { return null; }
}

async function fetchWikipediaSummary(queryText) {
  const candidates = extractCleanTopics(queryText);
  if (!candidates.length) return null;
  const userAskedMedia = /\b(song|album|band|singer|rapper|music|movie|film|tv|show|series|game|anime|manga|book|musical)\b/i.test(queryText);

  for (const term of candidates) {
    try {
      const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(term)}&srlimit=5&utf8=1&format=json&origin=*`;
      const searchRes = await fetch(searchUrl, { signal: makeTimeoutSignal(5500) });
      if (!searchRes.ok) continue;
      const hits = (await searchRes.json())?.query?.search || [];
      if (!hits.length) continue;

      const filteredHits = hits.filter(h => {
        if (/\(disambiguation\)/i.test(h.title) || /may refer to:/i.test(h.snippet || "")) return false;
        if (!userAskedMedia && /\((?:song|album|band|single|ep|musical|film|tv series)\)/i.test(h.title)) return false;
        return true;
      });
      if (!filteredHits.length) continue;
      const pickedTitles = filteredHits.slice(0, 3).map(h => h.title);

      const extractUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts|info|pageprops&exintro=1&explaintext=1&inprop=url&redirects=1&titles=${encodeURIComponent(pickedTitles.join("|"))}&format=json&origin=*`;
      const extractRes = await fetch(extractUrl, { signal: makeTimeoutSignal(5500) });
      if (!extractRes.ok) continue;
      const pages = Object.values((await extractRes.json())?.query?.pages || {});
      const validPage = pages.find(p => p && !p.missing && p.extract && p.pageprops?.disambiguation === undefined)
        || pages.find(p => p && !p.missing && p.extract);
      if (validPage?.extract) {
        return {
          title: validPage.title, extract: validPage.extract.trim(),
          url: validPage.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(validPage.title.replace(/\s+/g, "_"))}`
        };
      }
    } catch { continue; }
  }
  return null;
}

function detectUserEmotion(text) {
  const lower = text.toLowerCase();
  if (/😢|😭|💔|😞|😔|🥺|\b(?:sad|depressed|lonely|cry|crying|upset|hurt|heartbroken|tough day|bad day|rough day|down|unhappy|cheer me up)\b/i.test(lower)) {
    return { mood: "empathetic", badge: "💙 Caring & Supportive", headerTag: "💙 Here for you", opener: "Aww, I hear you 💙 Sending you a big virtual hug! 🫂" };
  }
  if (/😰|😟|😨|\b(?:nervous|anxious|scared|worried|stressed|overwhelmed|afraid|give up|can't do|hard to|cooked)\b/i.test(lower)) {
    return { mood: "encouraging", badge: "💪 Locked In With You", headerTag: "💪 Got your back", opener: "Deep breath — you are NOT cooked, you've totally got this! 💪✨" };
  }
  if (/😂|🤣|💀|😆|\b(?:lol|lmao|haha|hehe|rofl|funny|hilarious|joke|brainrot|skibidi)\b/i.test(lower)) {
    return { mood: "laughing", badge: "💀😂 Laughing", headerTag: "😂 Haha!", opener: "Haha I'm weak 😂🔥" };
  }
  if (/😡|😤|🤬|😒|🙄|\b(?:angry|mad|annoyed|annoying|hate|frustrated|unfair|terrible|worst|useless|trash|broken|dumb|stupid|disappointed|not helping|makes no sense|ignoring|pmo|crash out)\b/i.test(lower)) {
    return { mood: "calm", badge: "🤝 Listening", headerTag: "🤝 Hear you", opener: "I hear you — my bad if I missed the mark." };
  }
  if (/🔥|🚀|🎉|🏆|🤩|\b(?:hyped|hype|excited|let's go|lets go|omg|wow|insane|crazy|goat|clutch|buzzer|aura|rizz|sigma|peak|bussin|slay|ate)\b/i.test(lower) || /!!+/.test(text)) {
    return { mood: "excited", badge: "🔥 +1000 Aura!", headerTag: "🔥 Fired up!", opener: "YESSS!! 🔥🏀 Immaculate energy — let's lock in!" };
  }
  if (/😊|❤️|💖|🙌|👏|\b(?:happy|awesome|amazing|love|great|thank|thx|cool|sweet|nice|valid|bet|w)\b/i.test(lower)) {
    return { mood: "happy", badge: "😊 W Vibes", headerTag: "😊 Smiling", opener: "Love to hear that! 😊✨" };
  }
  if (/\?$|^(?:why|how|what|who|when|where|explain|compare)\b/i.test(lower)) {
    return { mood: "curious", badge: "🧠 Locked In", headerTag: "🤔 Good question!", opener: "Good question! 🤔💡" };
  }
  return { mood: "warm", badge: "😊 Warm & Ready", headerTag: "✨ Kashikoi AI", opener: "Got it! 😊" };
}

function getBasketballCoachingAnswer(lower) {
  if (/shoot|shooting|jumper|3.?point|three.?point|free throw|form|arc|release/i.test(lower)) {
    kashikoiMemory.lastDomain = "nba";
    kashikoiMemory.pendingOffer = "shooting_drill";
    saveKashikoiMemory();
    return `### 🏀 Shooting Form & Range Blueprint\n- **BEEF Method:** **B**alance (feet shoulder-width), **E**yes locked on the rim, **E**lbow tucked under the ball, **F**ollow-through (snap your wrist and hold it).\n- **Power From Your Legs:** Bend your knees smoothly and drive upward from your hips.\n- **Daily Routine:** 25 one-hand form shots close to the rim before stepping back to threes.\n\nWant a **15-minute shooting drill**? 🔥`;
  }
  if (/dribble|dribbling|handle|handles|crossover|ball handling/i.test(lower)) {
    kashikoiMemory.lastDomain = "nba";
    kashikoiMemory.pendingOffer = "dribble_combos";
    saveKashikoiMemory();
    return `### 🏀 Pro Ball-Handling Guide\n- **Stay Low & Use Fingertips:** Pound the ball using your finger pads, not your palms.\n- **Eyes Up Always:** Read the floor ahead instead of looking down.\n- **5-Min Combo:** 30s hard right pounds → 30s left → 60s crossovers → 60s between-the-legs → 60s behind-the-back.\n\nWant **ankle-breaker combos** next? 😎🏀`;
  }
  if (/defense|defend|steal|block|guarding/i.test(lower)) {
    kashikoiMemory.lastDomain = "nba";
    saveKashikoiMemory();
    return `### 🏀 Lockdown Defense Tips\n- **Athletic Base:** Stay on the balls of your feet and slide laterally without crossing your feet.\n- **Watch the Hips:** Hips don't lie on crossovers.\n- **Verticality:** Contest straight up to avoid cheap fouls. 🛡️`;
  }
  if (/jump|vertical|dunk|athletic|conditioning|stamina/i.test(lower)) {
    kashikoiMemory.lastDomain = "nba";
    saveKashikoiMemory();
    return `### 🏀 Vertical Jump & Conditioning\n- **Plyos:** Box jumps, broad jumps, pogo hops (3×8–10).\n- **Strength:** Squats, lunges, and calf raises.\n- **Recovery:** Hydrate and sleep 8–9 hours so your legs bounce back! 🚀`;
  }
  return null;
}

function getCodingAnswer(lower) {
  if (!/(how to|example|code|snippet|write|create|fix|error|bug|syntax|function|script|javascript|python|html|css)/i.test(lower)) return null;
  kashikoiMemory.lastDomain = "coding";
  saveKashikoiMemory();
  if (/fetch|api|async/i.test(lower)) {
    return `### 💻 Clean JavaScript \`fetch()\` Pattern\n\`\`\`javascript\nasync function loadData(url) {\n  const response = await fetch(url);\n  if (!response.ok) throw new Error(\`HTTP \${response.status}\`);\n  return await response.json();\n}\n\`\`\``;
  }
  if (/html|button|webpage|page/i.test(lower)) {
    return `### 💻 Interactive HTML + JS Button\n\`\`\`html\n<button id="myBtn">Click Me 🏀</button>\n<script>\n  document.getElementById("myBtn").addEventListener("click", () => {\n    alert("Swish! Button clicked!");\n  });\n</script>\n\`\`\``;
  }
  if (/python/i.test(lower)) {
    return `### 💻 Clean Python Example\n\`\`\`python\ndef greet(name):\n    return f"Hey {name}, ready to hoop?"\n\nfor player in ["Curry", "Jordan", "Jokic"]:\n    print(greet(player))\n\`\`\``;
  }
  if (/css|center|flexbox|grid/i.test(lower)) {
    return `### 💻 Center Anything in CSS (Flexbox)\n\`\`\`css\n.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n}\n\`\`\``;
  }
  return null;
}

const KASHIKOI_MEMORY_KEY = "nba_kashikoi_memory_v1";
const kashikoiMemory = (() => {
  const defaults = {
    userName: "", userTeam: "", favPlayer: "", notes: [],
    lastTopic: "", lastExtract: "", lastDomain: "", pendingOffer: "",
    lastMood: "warm", preferredTone: "", noEmojis: false
  };
  try {
    const saved = safeStorage.getItem(KASHIKOI_MEMORY_KEY);
    return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
  } catch { return defaults; }
})();

function saveKashikoiMemory() {
  safeStorage.setItem(KASHIKOI_MEMORY_KEY, JSON.stringify(kashikoiMemory));
}

const NON_NAME_WORDS = new Set([
  "good", "great", "fine", "ok", "okay", "sad", "happy", "mad", "angry", "bored", "tired", "cooked", "hyped",
  "nervous", "scared", "worried", "lonely", "sorry", "here", "back", "ready", "done", "lost", "confused",
  "hungry", "sleepy", "sick", "sure", "just", "trying", "asking", "going", "doing", "playing", "watching",
  "looking", "not", "no", "really", "very", "so", "super", "lowkey", "highkey", "deadass", "literally",
  "actually", "a", "an", "the", "one", "your", "still", "having", "feeling", "getting", "from", "in", "on",
  "leaving", "out", "off", "better", "worse", "disappointed", "annoyed", "frustrated", "serious", "joking"
]);

function parseUserConstraintsAndMemory(q, history) {
  const lower = q.toLowerCase();
  const constraints = {
    short: /\b(short|brief|tldr|one sentence|keep it short|quick answer)\b/i.test(lower),
    bullets: /\b(bullet|bullets|list|points)\b/i.test(lower),
    noEmojis: kashikoiMemory.noEmojis || /\b(no emoji|no emojis|without emojis|stop using emojis)\b/i.test(lower),
    allowEmojis: /\b(use emojis|add emojis|more emojis)\b/i.test(lower),
    genz: /\b(gen z|gen alpha|slang|brainrot|sigma|rizz mode|talk like gen)\b/i.test(lower),
    serious: /\b(be serious|serious tone|professional|no slang|normal tone)\b/i.test(lower),
    simple: /\b(like i(?:'m| am)\s*\d+|eli5|simple terms|simply|for kids)\b/i.test(lower)
  };
  if (constraints.allowEmojis) { kashikoiMemory.noEmojis = false; constraints.noEmojis = false; }
  else if (/\b(no emoji|no emojis|without emojis|stop using emojis)\b/i.test(lower)) { kashikoiMemory.noEmojis = true; }
  if (constraints.genz) kashikoiMemory.preferredTone = "genz";
  if (constraints.serious) kashikoiMemory.preferredTone = "serious";

  let justSavedName = false;
  const explicitNameMatch = q.match(/\b(?:my name(?:'s| is)|names|call me|i(?:'m| am) named)\s+([a-zA-Z][a-zA-Z0-9_-]{1,24})/i);
  if (explicitNameMatch && !NON_NAME_WORDS.has(explicitNameMatch[1].toLowerCase())) {
    kashikoiMemory.userName = explicitNameMatch[1];
    justSavedName = true;
  } else {
    const casualIntro = q.match(/^(?:hi|hey|yo|hello)?[,!\s]*(?:i'm|im|i am)\s+([a-zA-Z][a-zA-Z0-9_-]{1,20})(?:[.!,\s]|$)/i);
    if (casualIntro && !NON_NAME_WORDS.has(casualIntro[1].toLowerCase())) {
      kashikoiMemory.userName = casualIntro[1];
      justSavedName = true;
    }
  }

  const rememberMatch = q.match(/\bremember(?:\s+that)?\s+(.+)/i);
  if (rememberMatch && !/\bremember\s+(?:my name|me|what i)\b/i.test(lower)) {
    const note = rememberMatch[1].trim().slice(0, 180);
    if (note && !kashikoiMemory.notes.includes(note)) {
      kashikoiMemory.notes.push(note);
      if (kashikoiMemory.notes.length > 8) kashikoiMemory.notes.shift();
    }
  }

  const favPlayerMatch = q.match(/\b(?:my fav(?:orite)? player is|i love watching)\s+([a-zA-Z .'-]{3,30})/i);
  if (favPlayerMatch) kashikoiMemory.favPlayer = favPlayerMatch[1].trim();

  saveKashikoiMemory();
  const priorUserMsgs = history.slice(0, -1).filter(m => m.role === "user").map(m => m.content);
  const lastAssistantMsg = [...history].reverse().find(m => m.role === "assistant")?.content || "";
  return { constraints, rememberMatch, justSavedName, priorUserMsgs, lastAssistantMsg };
}

function stripEmojis(text) {
  return text.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "").replace(/  +/g, " ").trim();
}

function applyToneAndConstraints(text, mode, constraints) {
  let out = text;
  const wantGenZ = mode === "genz" || (kashikoiMemory.preferredTone === "genz" && !constraints.serious);
  if (wantGenZ && !/gen z.*lexicon/i.test(out) && out.length > 60) {
    out = `${out}\n\n*(No cap, stay locked in — W vibes fr ⚡)*`;
  }
  if (constraints.short) {
    const lines = out.split("\n").filter(l => l.trim());
    if (lines.length > 4) out = lines.slice(0, 4).join("\n");
  }
  if (constraints.noEmojis) out = stripEmojis(out);
  return out;
}

function handlePendingOfferResponse(q, lower) {
  const offer = kashikoiMemory.pendingOffer;
  if (!offer) return null;

  const isYes = /^(?:yes|yeah|yep|yup|sure|ok|okay|bet|please|yes please|do it|go ahead|let's do it|lets do it|hit me|tell me|show me|i'd like that)\b[!.]*$/i.test(lower);
  const isNo = /^(?:no|nah|nope|no thanks|i'm good|im good|pass|not really|maybe later|skip)\b[!.]*$/i.test(lower);

  if (isNo) {
    kashikoiMemory.pendingOffer = "";
    saveKashikoiMemory();
    return `All good! 👍 What would you like to talk about instead?`;
  }

  if (offer === "goat_pick") {
    kashikoiMemory.pendingOffer = "";
    saveKashikoiMemory();
    if (/jordan|mj/i.test(lower)) return `**Michael Jordan** — 6–0 in the Finals, 6 Finals MVPs, unmatched competitive fire! Hard to argue with Air Jordan. 🐐🏀`;
    if (/lebron|bron|king/i.test(lower)) return `**LeBron James** — all-time scoring king, 4 rings with 3 franchises, and absurd 20+ year longevity! True GOAT case. 👑🏀`;
    if (/curry|steph/i.test(lower)) return `**Stephen Curry** — completely changed basketball forever with his shooting and off-ball gravity! 💦🎯`;
    if (/kobe|mamba/i.test(lower)) return `**Kobe Bryant** — 5 rings, 81 points, and iconic Mamba Mentality. Legend forever. 🐍💜💛`;
    if (/kareem|abdul/i.test(lower)) return `**Kareem Abdul-Jabbar** — 6 MVPs, 6 rings, and the most unstoppable shot in NBA history (the skyhook)! 🏀`;
  }

  if (!isYes && !/^(?:another|another one|one more|more)\b/i.test(lower)) return null;

  kashikoiMemory.pendingOffer = "";
  saveKashikoiMemory();

  if (offer === "shooting_drill") {
    return `### 🏀 15-Minute Shooting Drill\n1. **Min 0–3 (Form Shots):** 20 one-hand makes right in front of the rim — focus purely on wrist snap and arc.\n2. **Min 3–7 (Mid-Range Catch & Shoot):** 5 spots around the key, 4 makes per spot.\n3. **Min 7–12 (Game-Speed 3s):** Relocation shots from corners and wings (sprint to the spot, hop into balance, shoot).\n4. **Min 12–15 (Pressure Free Throws):** Make 10 free throws while tired — if you miss, do 5 jumping jacks and reset! 🔥`;
  }
  if (offer === "dribble_combos") {
    return `### 🏀 3 Clean Ankle-Breaker Combos\n1. **In-and-Out → Cross:** Sell the drive outside with your shoulders, then snap it hard across.\n2. **Between-the-Legs → Behind-the-Back:** Great for shifting defenders laterally in transition.\n3. **Hesi → Twin Cross:** Hesitate (eyes up at the rim!) to freeze the defender, then burst past! ⚡`;
  }
  if (offer === "another_joke") {
    kashikoiMemory.pendingOffer = "another_joke";
    saveKashikoiMemory();
    const moreJokes = [
      "Why do basketball players love donuts? Because they love dunking! 🍩🏀😂",
      "Why was the basketball court always wet? Because the players kept dribbling on it! 💧🤣",
      "Why did the chess piece go to therapy? It had too many knight-mares! ♟️😆"
    ];
    return moreJokes[Math.floor(Math.random() * moreJokes.length)];
  }
  if (offer === "bored_menu") {
    return `Pick your vibe:\n- **Quick Trivia / Riddle** (say *"give me a riddle"*)\n- **Chess Tip or Tactics** (ask about any chess move or tactic!)\n- **NBA Debate** (GOAT talk, 2026 season, or drills)\n- **Just Vent or Chat** — tell me what's going on today! 😊`;
  }
  return null;
}

async function resolveSingleIntent(q, mode, history, ctx) {
  const lower = q.toLowerCase().trim();
  const emotion = detectUserEmotion(q);
  const user = getActiveUser();
  const firstName = kashikoiMemory.userName || (user?.displayName ? user.displayName.split(" ")[0] : "");
  const userMeta = user ? getUserProfileMeta(user.uid) : {};
  const favTeam = kashikoiMemory.userTeam || (userMeta.favoriteTeam && userMeta.favoriteTeam !== "All-NBA / League Fan" ? userMeta.favoriteTeam : "");

  // 1. Ignoring / not listening / repair check
  if (/\b(?:ignor(?:e|ing|ed)|not\s+(?:listening|answering|responding)|answer\s+me|respond\s+to\s+me|did(?:n't|nt)\s+(?:hear|read|answer)|talk\s+to\s+me|hello\?\?+)\b/i.test(lower)) {
    const prev = ctx.priorUserMsgs.slice(-2);
    const nameGreeting = firstName ? ` **${firstName}**` : "";
    const recallPart = prev.length
      ? `\n\nEarlier you wrote:\n${prev.map((m, idx) => `- **${idx + 1}.** "${m}"`).join("\n")}`
      : "";
    return `My bad${nameGreeting} — I'm right here and listening! 🙏 I'm **Kashikoi AI**, and I'm definitely not ignoring you.${recallPart}\n\nTell me what you want to dive into right now and I'll give you a straight answer.`;
  }

  // 2. Negative, frustrated, disappointed, critical, or correcting the AI
  if (/\b(?:you(?:'re| are)|that(?:'s| is)|this is|ur)\s+(?:wrong|useless|trash|broken|stupid|dumb|terrible|awful|bad|annoying|not helping|making no sense|confused)|(?:makes?\s+no\s+sense|doesn'?t\s+make\s+sense|not\s+what\s+i\s+(?:asked|meant)|stop\s+(?:searching|repeating|doing that)|why\s+did\s+you\s+(?:search|say)\s+that|i\s+didn'?t\s+ask\s+(?:for|about)\s+that|bad\s+(?:bot|ai|answer|response)|you\s+already\s+said\s+that|so\s+disappointed|waste\s+of\s+time)\b/i.test(lower)
      || /^(?:ugh+|smh|l response|trash|useless|terrible|awful|boring|disappointing|wrong|nope,?\s+wrong)[!.\s]*$/i.test(lower)) {
    kashikoiMemory.pendingOffer = "";
    saveKashikoiMemory();
    const namePart = firstName ? `, ${firstName}` : "";
    if (/search|song|album|movie|birdie|wiki/i.test(lower)) {
      return `Fair call${namePart} — that was my mistake jumping into search mode when you were just talking to me. Let's drop that and keep it conversational. What did you want to talk about?`;
    }
    if (/repeat|already said/i.test(lower)) {
      return `You're right${namePart}, sorry for repeating myself! Tell me the exact angle you want and I'll give you something fresh.`;
    }
    return `I hear you${namePart}, and I'm sorry that missed the mark. Tell me what you actually need or what felt off, and I'll fix it right away — no fluff.`;
  }

  // 3. Farewells (handle BEFORE any lookup so "bye" never triggers "Bye Bye Birdie"!)
  if (/^(?:ok(?:ay)?\s+)?(?:bye+|byee+|goodbye+|good\s*bye|bye\s*bye|see\s+(?:you|ya|u)(?:\s+(?:later|soon|around|next time))?|cya|ttyl|gotta\s+go|got\s+to\s+go|gtg|i(?:'m| am)\s+(?:out|leaving|heading out)|heading\s+out|good\s*night|gn|nighty?\s*night|peace(?:\s+out)?|take\s+care|catch\s+you\s+later|talk\s+(?:to\s+you\s+)?later)(?:\s+(?:kashikoi|bro|bruh|man|dude|friend|fam|ai|thanks|thank you))?[!.,\s]*$/i.test(lower)
      || /\b(?:bye|goodbye|see you later|gotta go|goodnight|peace out)\b/i.test(lower) && q.split(/\s+/).length <= 7 && !/\b(?:song|album|movie|birdie|meaning|define|lyrics)\b/i.test(lower)) {
    kashikoiMemory.pendingOffer = "";
    saveKashikoiMemory();
    const byeName = firstName ? `, ${firstName}` : "";
    if (/good\s*night|gn\b/i.test(lower)) return `Goodnight${byeName}! Sleep well and catch you tomorrow! 🌙✨`;
    if (/thank/i.test(lower)) return `You're welcome${byeName}! Goodbye and take care! 👋😊`;
    return `See you later${byeName}! Take care and hit me up anytime! 👋😊`;
  }

  // 4. Cancel / Drop topic
  if (/^(?:never\s*mind|nvm|forget\s+it|drop\s+it|stop|cancel|leave\s+it)[!.\s]*$/i.test(lower)) {
    kashikoiMemory.pendingOffer = "";
    saveKashikoiMemory();
    return `Got it, dropping that! 👍 What else is on your mind?`;
  }

  // 5. Pending offer / contextual answer to AI's previous question
  const pendingReply = handlePendingOfferResponse(q, lower);
  if (pendingReply) return pendingReply;

  // 6. AI's own name & identity (consistent Kashikoi AI)
  if (/\b(?:what(?:'s|s| is)?\s+(?:your|ur|his)\s+name|tell me\s+(?:your|ur)\s+name|do\s+(?:you|u)\s+know\s+(?:your|ur)\s+name|who\s+(?:are\s+you|r\s+u)|what\s+are\s+you|what\s+can\s+you\s+do|introduce\s+yourself)\b/i.test(lower)) {
    const userPart = firstName ? ` And I remember you're **${firstName}**!` : "";
    return `### ✨ I'm **Kashikoi AI**!\n*(Fun fact: "Kashikoi" / 賢い means smart & sharp in Japanese!)*${userPart}\n- **Natural Conversation:** I follow context, remember details, and won't randomly dump search results on you.\n- **Gen Z & Alpha Fluent:** Slang, vibe checks, humor, and banter.\n- **All-Around Help:** NBA hoops & coaching, chess tactics, math, coding, and factual lookups when you want them! 🚀`;
  }

  // 7. Recall user's own name / messages / memory
  if (/\b(?:what did i (?:just )?say|what was my (?:last )?(?:message|question))\b/i.test(lower)) {
    const prev = ctx.priorUserMsgs.slice(-3);
    if (!prev.length) return `This is your first message in this chat: **"${q}"**. What's on your mind? 😊`;
    return `Here's what you said earlier:\n${prev.map((m, idx) => `- **Message ${idx + 1}:** "${m}"`).join("\n")}\n\nWhat would you like me to focus on?`;
  }

  if (/\b(?:what(?:'s|s| is)?\s+my\s+name|do\s+(?:you|u)\s+know\s+my\s+name|remember\s+my\s+name|who\s+am\s+i|do you remember me)\b/i.test(lower)) {
    const parts = [];
    if (firstName) parts.push(`Your name is **${firstName}**!`);
    if (favTeam) parts.push(`You rep the **${favTeam}**.`);
    if (kashikoiMemory.favPlayer) parts.push(`Your favorite player is **${kashikoiMemory.favPlayer}**.`);
    if (kashikoiMemory.notes.length) parts.push(`Notes saved: ${kashikoiMemory.notes.map(n => `"${n}"`).join(", ")}.`);
    return parts.length ? `${parts.join(" ")} 😊` : `You haven't told me your name yet! Say **"my name is [Your Name]"** and I'll remember it. 😊`;
  }

  if (ctx.justSavedName && q.split(/\s+/).length <= 6) {
    return `Got it, **${kashikoiMemory.userName}**! 👋😊 Saved to memory — what's on your mind?`;
  }

  if (ctx.rememberMatch && !/\bremember\s+(?:my name|me|what i)\b/i.test(lower) && q.split(/[.!?]/).filter(Boolean).length <= 1) {
    return `Locked in! 🧠✅ I'll remember: **"${ctx.rememberMatch[1].trim()}"**. Ask me about it anytime!`;
  }

  // 8. Sarcasm, teasing, short reactions & casual acknowledgments (NO web searches!)
  if (/^(?:yeah\s*right|oh\s*really\??|sure\s*jan|you\s+don'?t\s+say|no\s+kidding|thanks?\s+captain\s+obvious|wow\s+so\s+smart|very\s+funny|nice\s+try|good\s+one|as\s+if)[!.\s?]*$/i.test(lower)) {
    return `Haha okay, fair — I hear the sarcasm loud and clear 😅 What's really up?`;
  }
  if (/^(?:ok|okay|k|kk|alright|aight|cool|nice|neat|got\s*it|gotcha|makes\s+sense|fair\s+enough|bet|word|true|facts|real|valid|same|mood|sounds\s+good|i\s+see|oh\s+ok|ah\s+ok)[!.\s]*$/i.test(lower)) {
    if (kashikoiMemory.lastTopic) {
      return `Cool! 👍 Let me know if you want to explore more about **${kashikoiMemory.lastTopic}** or switch to something else.`;
    }
    return `Cool! 👍 Anytime you want to jump into something, just say the word.`;
  }
  if (/^(?:lol|lmao|lmfao|haha+|hehe+|rofl|💀+|😂+|🤣+|bruh|bro|wtf|wth|oof|yikes|rip|sheesh|no\s+way|fr\??|seriously\??|wait\s+what\??|huh\??|what\??)[!.\s?]*$/i.test(lower)) {
    if (/^(?:huh\??|what\??|wait\s+what\??|fr\??|seriously\??|no\s+way)[!.\s?]*$/i.test(lower) && ctx.lastAssistantMsg) {
      return `Haha yeah! Want me to clarify or break down what I just said?`;
    }
    return `😂 Right?! Love the energy — what else is going on?`;
  }

  // 9. Greetings, social check-ins & thanks
  if (/^(?:hi|hello|hey|yo|wsg|sup|hiya|howdy|merry christmas|happy holidays|good morning|good afternoon|good evening)\b/i.test(lower) && q.split(/\s+/).length <= 8) {
    const greetingName = firstName ? `, **${firstName}**` : "";
    const teamLine = favTeam ? ` Respect for repping the **${favTeam}**! 🛡️` : "";
    return `Hey${greetingName}! 👋😊${teamLine} How's your day going?`;
  }

  if (/\b(?:how are you|how's it going|how r u|how are u|what's up|whats up|wsg|wyd)\b/i.test(lower) && q.split(/\s+/).length <= 8) {
    return `Doing great and locked in! 😊 How are *you* doing today${firstName ? `, **${firstName}**` : ""}?`;
  }
  if (/\b(?:thank(?:s| you)|thx|tysm|appreciate it)\b/i.test(lower) && q.split(/\s+/).length <= 7) {
    return `Anytime${firstName ? `, **${firstName}**` : ""}! 🙌😊 Always happy to help!`;
  }
  if (/^(?:i'?m\s+)?bored\b/i.test(lower)) {
    kashikoiMemory.pendingOffer = "bored_menu";
    saveKashikoiMemory();
    return `Let's fix that! 😄 Want a quick **riddle**, some **chess tactics**, an **NBA debate**, or just a random chat?`;
  }

  // 10. Follow-up elaboration / pronoun resolution (only when we actually have a prior topic)
  if (/^(?:tell me more|continue|elaborate|why\??|more details?|explain more|what else\??|go on|simpler|explain simpler|summarize|tldr)$/i.test(lower)) {
    if (kashikoiMemory.lastDomain === "chess" && kashikoiMemory.lastTopic) {
      return `We were talking about **${kashikoiMemory.lastTopic}** in chess ♟️ — want an example position, how to counter it, or another tactic like **forks** or **pins**?`;
    }
    const topicToUse = kashikoiMemory.lastTopic;
    if (topicToUse) {
      const wikiFollow = await fetchWikipediaSummary(topicToUse);
      if (wikiFollow) {
        kashikoiMemory.lastTopic = wikiFollow.title;
        kashikoiMemory.lastExtract = wikiFollow.extract;
        saveKashikoiMemory();
        const sentences = wikiFollow.extract.split(/(?<=[.!?])\s+/).filter(Boolean);
        if (/simpler|summarize|tldr/i.test(lower)) {
          return `### ✨ Simple Summary: ${wikiFollow.title}\n${sentences.slice(0, 2).join(" ")}\n\nClearer now? 😊`;
        }
        return `### 💡 Deeper Look: ${wikiFollow.title}\n${sentences.slice(0, 5).join(" ")}\n\n- **Source:** ${wikiFollow.url}`;
      }
    }
    return `Tell me a bit more about what you'd like me to expand on! 😊`;
  }

  let resolvedQuery = q;
  if (kashikoiMemory.lastTopic && /\b(?:he|she|it|they|him|her|them|that|this)\b/i.test(lower) && q.split(/\s+/).length <= 10) {
    resolvedQuery = q.replace(/\b(?:he|she|it|they|him|her|them|that)\b/gi, kashikoiMemory.lastTopic);
  }
  const whatAboutMatch = q.match(/^(?:what|how)\s+about\s+(.+)\??$/i);
  if (whatAboutMatch) resolvedQuery = whatAboutMatch[1].trim();

  // 11. Chess Terminology & Context
  const matchedChess = findChessTermsInText(resolvedQuery);
  const isChessContext = matchedChess.length > 0 || /\b(?:chess|chessboard|pawn|knight|bishop|rook|queen|king|opening|endgame|middlegame|grandmaster|mate in \d|hung my|hanging piece|promote)\b/i.test(lower) || (kashikoiMemory.lastDomain === "chess" && /\b(?:move|square|board|pieces?|white|black|counter|play|opening)\b/i.test(lower));
  if (isChessContext) {
    kashikoiMemory.lastDomain = "chess";
    if (matchedChess.length) kashikoiMemory.lastTopic = matchedChess[0];
    saveKashikoiMemory();

    if (matchedChess.length >= 2 && /vs|difference|between/i.test(lower)) {
      return `### ♟️ Chess Breakdown\n${matchedChess.slice(0, 3).map(t => `- **${t.replace(/\b\w/g, c => c.toUpperCase())}:** ${CHESS_KNOWLEDGE[t]}`).join("\n")}`;
    }
    if (matchedChess.length === 1) {
      const term = matchedChess[0];
      return `### ♟️ Chess: ${term.replace(/\b\w/g, c => c.toUpperCase())}\n${CHESS_KNOWLEDGE[term]}`;
    }
    if (/opening|beginner|start/i.test(lower)) {
      return `### ♟️ Best Chess Principles & Openings\n- **Golden Rules:** Control the center (`e4`/`d4`), develop knights and bishops early, and castle quickly!\n- **Solid Openings:** Try the **Italian Game** (`1. e4 e5 2. Nf3 Nc6 3. Bc4`) as White, or the **London System** (`1. d4` + `Bf4`) for an easy setup. ♟️`;
    }
    return `♟️ **Chess talk!** Tell me the position, opening, or move you're thinking about (like *en passant*, *castling*, *forks*, or *Sicilian Defense*) and we can break it down!`;
  }

  // 12. Gen Z / Gen Alpha slang understanding & vibe checks
  const matchedSlang = findSlangTermsInText(q);
  if (/\b(?:what does|meaning of|explain|define)\b/i.test(lower) && matchedSlang.length) {
    return `### ⚡ Gen Z / Gen Alpha Slang Breakdown\n${matchedSlang.map(t => `- **${t}:** ${GENZ_ALPHA_LEXICON[t]}`).join("\n")}`;
  }
  if (/\b(?:am i cooked|rate my aura|do i have rizz|give me aura|vibe check|w or l)\b/i.test(lower)) {
    const score = Math.floor(Math.random() * 900) + 100;
    return `### ⚡ Kashikoi AI Vibe Check\n- **Aura Rating:** **+${score} Aura** (certified W energy ✨)\n- **Status:** **Not cooked** — you're locked in right now! 🔥`;
  }

  // 13. Emotional support
  if (emotion.mood === "empathetic" || /cheer me up|sad|tough day|bad day|lonely|upset/i.test(lower)) {
    return `${emotion.opener}\n\nEven legends missed big shots before winning rings — **Michael Jordan** got cut from his varsity team, and **Stephen Curry** was overlooked by major colleges. One rough day never defines you! 💙\n- Take a breath and grab some water 🌿\n- Focus on **one small win** next ✨\n\nWant to talk about what happened, or want a distraction like a joke or riddle?`;
  }

  if (emotion.mood === "encouraging" && /nervous|game|test|exam|try.?out|scared|worried|cooked/i.test(lower)) {
    return `${emotion.opener}\n\nFeeling nervous means you **care**! Even NBA All-Stars get butterflies before tip-off 🦋🔥\n- **Control what you can control:** Hustle, preparation, and attitude take zero luck.\n- **Reset:** 3 slow deep breaths (4s in, 4s hold, 4s out) and lock back in! 🏀🙌`;
  }

  // 14. Creative writing & riddles
  if (/riddle/i.test(lower)) {
    return `🧩 **Riddle:** *I have keys, but no locks. I have space, but no room. You can enter, yet you can't go outside. What am I?*\n\n*(Reply with your guess!)*`;
  }
  if (/(?:write|make|create|give me).*(?:poem|rap|rhyme|haiku)/i.test(lower)) {
    if (/buzzer|3-pointer|three|basketball|game.?winner|hoops|nba/i.test(lower)) {
      return `### ✍️ Game-Winner Poem 🏀🔥\n*Three seconds left, the crowd holds its breath,*\n*Sweat on the brow, nothing left to regret.*\n*One sharp crossover, step back past the line,*\n*Fingertips release — the arc looks divine.*\n*Nothing but net as the red buzzer cries —*\n*Hands to the sky while the arena flies!* 🏆✨`;
    }
    return `### ✍️ Custom Poem ✨\n*Chasing the sunrise, one step at a time,*\n*Turning small sparks into mountains to climb.*\n*Fall seven times, rise up with a grin —*\n*Every new morning's a chance to begin!* 🌟`;
  }

  // 15. Date / Time
  if (/(?:what|tell me).*(?:time|date|day|year)\b|^time\??$|^date\??$/i.test(lower)) {
    const tz = document.getElementById("timeZoneSelect")?.value || "America/New_York";
    const formatted = new Intl.DateTimeFormat("en-US", {
      timeZone: tz, weekday: "long", year: "numeric", month: "long", day: "numeric",
      hour: "2-digit", minute: "2-digit", second: "2-digit"
    }).format(new Date());
    return `🕒 Right now in **${tz.replace(/_/g, " ")}**, it's **${formatted}**!`;
  }

  // 16. Games, RNG, Jokes & Creator
  if (/flip a coin|coin flip|heads or tails/i.test(lower)) return `🪙 *Flipping...* **${Math.random() < 0.5 ? "Heads" : "Tails"}**!`;
  if (/roll a die|roll a dice|roll dice/i.test(lower)) return `🎲 You rolled a **${Math.floor(Math.random() * 6) + 1}**!`;
  const randRange = lower.match(/random number.*?(?:between\s+)?(\d+)\s+(?:and|to)\s+(\d+)/i);
  if (randRange) {
    const min = Math.min(Number(randRange[1]), Number(randRange[2])), max = Math.max(Number(randRange[1]), Number(randRange[2]));
    return `🎯 Random number (${min}–${max}): **${Math.floor(Math.random() * (max - min + 1)) + min}**!`;
  }
  if (/tell me a joke|make me laugh|funny joke|\banother joke\b/i.test(lower)) {
    kashikoiMemory.pendingOffer = "another_joke";
    saveKashikoiMemory();
    const jokes = [
      "Why was Cinderella bad at basketball? Because she always ran away from the ball! 😂🏀",
      "Why are basketball players messy eaters? Because they're always dribbling! 🤣",
      "Why couldn't the basketball team go on vacation? They weren't allowed to travel! 😆✈️"
    ];
    return `${jokes[Math.floor(Math.random() * jokes.length)]}\n\n*(Want another one?)*`;
  }
  if (/(?:who made|who created|who built|about the dev|about dev)/i.test(lower)) {
    return `### 👑 About the Creator\n**Madusha** (\`${DEV_ADMIN_EMAIL}\`) built NBA Hub! He's a young basketball player and developer who kept pushing after his first upload failed — and dreams of playing in the NBA! 🔥🏀`;
  }
  if (/\b(?:who is|who's)\s+(?:the\s+)?goat\b|\bbest basketball player\b/i.test(lower)) {
    kashikoiMemory.lastDomain = "nba";
    kashikoiMemory.pendingOffer = "goat_pick";
    saveKashikoiMemory();
    return `### 🐐 The NBA GOAT Debate\n- **Michael Jordan:** 6–0 in Finals, 6 Finals MVPs, 10 scoring titles.\n- **LeBron James:** All-time scoring leader, 4 rings with 3 franchises, 20+ years of elite play.\n- **Kareem Abdul-Jabbar:** 6 MVPs, 6 rings, unstoppable skyhook.\n\nWho's your #1 GOAT? 👀🏀`;
  }

  // 17. TS%, Math & Unit conversions
  const tsMatch = q.match(/(\d+(?:\.\d+)?)\s*(?:pts|points).*?(\d+(?:\.\d+)?)\s*(?:fga|field goal).*?(\d+(?:\.\d+)?)\s*(?:fta|free throw)/i);
  if (tsMatch || (/true shooting|\bts%/i.test(lower) && /\d+/.test(q))) {
    if (tsMatch) {
      const pts = Number(tsMatch[1]), fga = Number(tsMatch[2]), fta = Number(tsMatch[3]);
      const tsa = 2 * (fga + 0.44 * fta);
      const tsPct = tsa > 0 ? ((pts / tsa) * 100).toFixed(1) : "0.0";
      return `### 📊 True Shooting Percentage (TS%)\n- **Numbers:** ${pts} PTS on ${fga} FGA & ${fta} FTA\n- **Result:** **${tsPct}% TS**`;
    }
    return `📊 **True Shooting % (TS%)** = \`PTS / (2 × (FGA + 0.44 × FTA))\`. Give me numbers like *"30 points on 18 FGA and 6 FTA"*!`;
  }

  const solvedMath = solveWordMath(resolvedQuery);
  if (solvedMath) {
    return `🧮 **Math Solution:**\n- **Expression:** \`${solvedMath.expr}\`\n- **Answer:** **${solvedMath.ans}** ✅`;
  }

  const unitMatch = lower.match(/(-?\d+(?:\.\d+)?)\s*(cm|m|meters?|ft|feet|in|inches|kg|g|grams?|lbs?|pounds?|miles?|km|mph|kmh|km\/h|c|celsius|f|fahrenheit)\s+(?:to|in|into)\s+(cm|m|meters?|ft|feet|in|inches|kg|g|grams?|lbs?|pounds?|miles?|km|mph|kmh|km\/h|c|celsius|f|fahrenheit)/i);
  if (unitMatch) {
    const val = Number(unitMatch[1]), from = unitMatch[2].toLowerCase(), to = unitMatch[3].toLowerCase();
    let converted = null;
    if ((from === "ft" || from === "feet") && to === "cm") converted = `${(val * 30.48).toFixed(2)} cm`;
    else if (from === "cm" && (to === "ft" || to === "feet")) converted = `${(val / 30.48).toFixed(2)} ft`;
    else if ((from === "in" || from === "inches") && to === "cm") converted = `${(val * 2.54).toFixed(2)} cm`;
    else if (from === "cm" && (to === "in" || to === "inches")) converted = `${(val / 2.54).toFixed(2)} in`;
    else if ((from === "m" || from.startsWith("meter")) && (to === "ft" || to === "feet")) converted = `${(val * 3.28084).toFixed(2)} ft`;
    else if ((from === "ft" || from === "feet") && (to === "m" || to.startsWith("meter"))) converted = `${(val / 3.28084).toFixed(2)} m`;
    else if (from === "kg" && (to.startsWith("lb") || to.startsWith("pound"))) converted = `${(val * 2.20462).toFixed(2)} lbs`;
    else if ((from.startsWith("lb") || from.startsWith("pound")) && to === "kg") converted = `${(val / 2.20462).toFixed(2)} kg`;
    else if (from.startsWith("mile") && to === "km") converted = `${(val * 1.60934).toFixed(2)} km`;
    else if (from === "km" && to.startsWith("mile")) converted = `${(val / 1.60934).toFixed(2)} miles`;
    else if (from === "mph" && to.startsWith("km")) converted = `${(val * 1.60934).toFixed(2)} km/h`;
    else if (from.startsWith("km") && to === "mph") converted = `${(val / 1.60934).toFixed(2)} mph`;
    else if ((from === "c" || from === "celsius") && (to === "f" || to === "fahrenheit")) converted = `${((val * 9) / 5 + 32).toFixed(2)} °F`;
    else if ((from === "f" || from === "fahrenheit") && (to === "c" || to === "celsius")) converted = `${(((val - 32) * 5) / 9).toFixed(2)} °C`;
    if (converted) return `📏 **${val} ${from}** = **${converted}** ✨`;
  }

  // 18. NBA vs FIBA, Comparisons, Coaching & Coding
  if (/nba.*fiba|fiba.*nba|difference.*nba.*fiba/i.test(lower)) {
    return `### ⚖️ NBA vs. FIBA Rules\n- **Length:** NBA 4×12 min (48m) vs. FIBA 4×10 min (40m).\n- **3-Point Line:** NBA 23'9" vs. FIBA 22'1.75".\n- **Foul Limit:** 6 fouls (NBA) vs. 5 fouls (FIBA).`;
  }
  if (/2026.*(?:champion|mvp|finals|winner)|who won.*2026/i.test(lower)) {
    return `🏆 **2026 NBA Hub Season Spotlight:** **New York Knicks** won the championship, with **Jalen Brunson** as Finals MVP!`;
  }

  const en = translations.en;
  const vsMatch = resolvedQuery.match(/(?:compare\s+)?(.+?)\s+(?:vs\.?|versus|or|compared to)\s+(.+)/i);
  if (vsMatch) {
    const matchedTeams = en.teams.filter(t => t.split(":")[0].toLowerCase().split(" ").some(w => w.length > 3 && lower.includes(w)));
    if (matchedTeams.length >= 2) {
      kashikoiMemory.lastTopic = matchedTeams[0].split(":")[0]; saveKashikoiMemory();
      return `### 🏆 Franchise Comparison\n${matchedTeams.slice(0, 3).map(t => `- **${t.split(":")[0]}:**${t.substring(t.indexOf(":") + 1)}`).join("\n")}`;
    }
    const matchedPlayers = en.players.filter(p => p.split(" - ")[0].toLowerCase().split(" ").some(w => w.length > 3 && lower.includes(w)));
    if (matchedPlayers.length >= 2) {
      kashikoiMemory.lastTopic = matchedPlayers[0].split(" - ")[0]; saveKashikoiMemory();
      return `### ⭐ Player Matchup\n${matchedPlayers.slice(0, 3).map(p => `- **${p.split(" - ")[0]}** — ${p.split(" - ").slice(1).join(" · ")}`).join("\n")}`;
    }
  }

  const coachReply = getBasketballCoachingAnswer(lower);
  if (coachReply) return coachReply;

  const codeReply = getCodingAnswer(lower);
  if (codeReply) return codeReply;

  // 19. Explicit Dictionary Lookup ("define X", "what does X mean")
  const defineMatch = resolvedQuery.match(/^(?:define|definition of|what does)\s+([a-zA-Z-]{2,30})(?:\s+mean)?\??$/i);
  if (defineMatch) {
    const wordLower = defineMatch[1].toLowerCase();
    if (GENZ_ALPHA_LEXICON[wordLower]) {
      return `### ⚡ "${defineMatch[1]}" (Gen Z / Alpha Slang)\n${GENZ_ALPHA_LEXICON[wordLower]}`;
    }
    if (CHESS_KNOWLEDGE[wordLower]) {
      return `### ♟️ "${defineMatch[1]}" (Chess)\n${CHESS_KNOWLEDGE[wordLower]}`;
    }
    const dict = await fetchDictionaryDefinition(defineMatch[1]);
    if (dict) {
      kashikoiMemory.lastTopic = dict.word; saveKashikoiMemory();
      return `### 📖 ${dict.word} *(${dict.pos})*\n${dict.definition}${dict.example ? `\n- **Example:** *"${dict.example}"*` : ""}`;
    }
  }

  // 20. Local NBA directory match (only when question mentions a specific NBA team/player)
  const keywords = lower.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(w => w.length > 3 && !["what", "when", "where", "which", "about", "tell", "many", "does", "have", "with", "from", "this", "that", "your", "team", "player", "just", "like", "really", "think"].includes(w));
  if (keywords.length > 0 && (isGenuineKnowledgeQuestion(resolvedQuery) || /\b(?:nba|lakers|celtics|knicks|warriors|bulls|spurs|curry|lebron|jordan|jokic|wembanyama|brunson|durant|doncic)\b/i.test(lower))) {
    const teamHits = en.teams.filter(t => keywords.some(k => t.toLowerCase().split(":")[0].includes(k)));
    const playerHits = en.players.filter(p => keywords.some(k => p.toLowerCase().split(" - ")[0].includes(k)));
    if (teamHits.length || playerHits.length) {
      const parts = [];
      if (playerHits.length) parts.push(`#### ⭐ Players\n${playerHits.slice(0, 3).map(p => `- ${p}`).join("\n")}`);
      if (teamHits.length) parts.push(`#### 🛡️ Teams\n${teamHits.slice(0, 3).map(t => `- ${t}`).join("\n")}`);
      return parts.join("\n\n");
    }
  }

  // 21. External Wikipedia search ONLY when explicitly requested OR genuinely a factual external question
  if (isExplicitSearchRequest(resolvedQuery) || isGenuineKnowledgeQuestion(resolvedQuery)) {
    const wiki = await fetchWikipediaSummary(resolvedQuery);
    if (wiki) {
      kashikoiMemory.lastTopic = wiki.title;
      kashikoiMemory.lastExtract = wiki.extract;
      kashikoiMemory.lastDomain = "general";
      saveKashikoiMemory();
      const { direct, rest } = pickDirectSentence(resolvedQuery, wiki.extract);
      let reply = `### 🌐 ${wiki.title}\n${direct}`;
      if (rest.length && mode !== "quick" && !ctx.constraints.short) {
        reply += `\n\n**More details:**\n${rest.map(s => `- ${s}`).join("\n")}`;
      }
      reply += `\n\n*(Source: ${wiki.url})*`;
      return reply;
    }
  }

  if (matchedSlang.length) {
    return `Haha I hear you dropping **${matchedSlang.join(", ")}** 🔥 Tell me a bit more about what's going on and I'll vibe with you! 😊`;
  }

  return null;
}

async function buildKashikoiLocalReply(question, mode, history) {
  const q = question.trim();
  const emotion = detectUserEmotion(q);
  kashikoiMemory.lastMood = emotion.mood;

  if (!q) return { text: "Hey! 😊 Say anything you'd like — I'm listening!", emotion };

  const ctx = parseUserConstraintsAndMemory(q, history);

  // Only split into multiple intents when there are distinct factual/utility parts (not conversational banter)
  const shouldSplit = /\s+(?:and also|;)\s+/i.test(q) || (isGenuineKnowledgeQuestion(q) && q.split(/[?!]\s+/).length === 2);
  if (shouldSplit) {
    const segments = q
      .split(/(?:(?<=[?!])\s+|\s+\band\s+also\s+|\s*;\s*)/i)
      .map(s => s.trim())
      .filter(s => s.length >= 2);
    if (segments.length > 1 && segments.length <= 3) {
      const partReplies = [];
      for (const seg of segments) {
        const ans = await resolveSingleIntent(seg, mode, history, ctx);
        if (ans && !partReplies.includes(ans)) partReplies.push(ans);
      }
      if (partReplies.length > 0) {
        const combined = applyToneAndConstraints(partReplies.join("\n\n---\n\n"), mode, ctx.constraints);
        return { text: combined, emotion };
      }
    }
  }

  const single = await resolveSingleIntent(q, mode, history, ctx);
  if (single) {
    return { text: applyToneAndConstraints(single, mode, ctx.constraints), emotion };
  }

  // Natural conversational fallback (NEVER runs random web search!)
  const firstName = kashikoiMemory.userName;
  const nameTag = firstName ? `, **${firstName}**` : "";
  const lower = q.toLowerCase();
  let conversationalFallback;

  if (/\?$/.test(q)) {
    conversationalFallback = `Hmm, I want to make sure I answer that properly${nameTag} — could you give me a little more context on what you're asking? If you want me to look something up on the web, just say **"search for ..."**! 😊`;
  } else if (/\b(?:i |i'm |im |my |we |today)\b/i.test(lower)) {
    conversationalFallback = `Gotcha${nameTag}! Tell me more about that — how's it going, or do you want my take on it? 😊`;
  } else {
    conversationalFallback = `I hear you${nameTag}! Want to unpack that a bit more, ask me a question, or switch to hoops, chess, math, or trivia? 😊`;
  }

  return {
    text: applyToneAndConstraints(conversationalFallback, mode, ctx.constraints),
    emotion
  };
}

function setupAssistant() {
  const assistantForm = document.getElementById("assistantForm");
  const assistantInput = document.getElementById("assistantQuestion");
  const assistantConversation = document.getElementById("assistantConversation");
  const assistantSubmitBtn = assistantForm?.querySelector("button[type='submit']");
  const clearAssistantBtn = document.getElementById("clearAssistantBtn");
  const assistantAccessStatus = document.getElementById("assistantAccessStatus");
  const assistantModeSelect = document.getElementById("assistantModeSelect");
  const assistantEngineBadge = document.getElementById("assistantEngineBadge");
  const assistantMoodBadge = document.getElementById("assistantMoodBadge");
  const assistantHistory = [];
  let assistantRequestInProgress = false;
  let activeStreamToken = 0;

  function updateMoodBadge(emotion) {
    if (assistantMoodBadge && emotion?.badge) assistantMoodBadge.textContent = emotion.badge;
  }

  function addReactionBar(messageEl) {
    const reactions = [
      { emoji: "❤️", note: "Appreciate you! ❤️😊" },
      { emoji: "🔥", note: "+1000 Aura! Let's gooo! 🔥🏀" },
      { emoji: "😂", note: "Haha glad that made you laugh! 😂" },
      { emoji: "🤯", note: "Mind blown! 🤯✨" },
      { emoji: "🙏", note: "Always here for you! 🙏💙" }
    ];
    const bar = document.createElement("div");
    bar.className = "assistant-reactions-bar";
    const noteSpan = document.createElement("span");
    noteSpan.className = "assistant-reaction-note";

    reactions.forEach(({ emoji, note }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "assistant-reaction-btn";
      btn.textContent = emoji;
      btn.title = `React with ${emoji}`;
      btn.addEventListener("click", () => {
        bar.querySelectorAll(".assistant-reaction-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        noteSpan.textContent = note;
      });
      bar.append(btn);
    });
    bar.append(noteSpan);
    messageEl.append(bar);
  }

  function addAssistantMessage(text, type, engineLabel = "", withReactions = false) {
    if (!assistantConversation) return null;
    const message = document.createElement("div");
    message.className = `assistant-message ${type}`;
    if (type === "assistant-reply") {
      const header = document.createElement("div"); header.className = "assistant-msg-header";
      const label = document.createElement("span"); label.textContent = engineLabel || "✨ Kashikoi AI";
      const copyBtn = document.createElement("button"); copyBtn.type = "button"; copyBtn.className = "assistant-copy-btn"; copyBtn.textContent = "Copy";
      copyBtn.addEventListener("click", async () => {
        const finalTxt = message.dataset.fullText || text;
        try { await navigator.clipboard.writeText(finalTxt); copyBtn.textContent = "✓ Copied"; setTimeout(() => { copyBtn.textContent = "Copy"; }, 1400); }
        catch { copyBtn.textContent = "Copy failed"; }
      });
      header.append(label, copyBtn);
      const content = document.createElement("div"); content.className = "assistant-msg-content";
      message.dataset.fullText = text;
      renderSafeMarkdown(content, text);
      message.append(header, content);
      if (withReactions) addReactionBar(message);
    } else {
      message.textContent = text;
    }
    assistantConversation.append(message);
    assistantConversation.scrollTop = assistantConversation.scrollHeight;
    return message;
  }

  async function streamReplyIntoMessage(messageEl, fullText, headerLabel) {
    const token = ++activeStreamToken;
    const content = messageEl.querySelector(".assistant-msg-content");
    const headerSpan = messageEl.querySelector(".assistant-msg-header span");
    if (headerSpan && headerLabel) headerSpan.textContent = headerLabel;
    messageEl.dataset.fullText = fullText;
    if (!content) return;

    const words = fullText.split(/(\s+)/);
    const stepSize = Math.max(2, Math.ceil(words.length / 45));
    let built = "";
    for (let i = 0; i < words.length; i += stepSize) {
      if (token !== activeStreamToken) return;
      built += words.slice(i, i + stepSize).join("");
      renderSafeMarkdown(content, built);
      if (assistantConversation) assistantConversation.scrollTop = assistantConversation.scrollHeight;
      await new Promise(r => setTimeout(r, 16));
    }
    if (token !== activeStreamToken) return;
    renderSafeMarkdown(content, fullText);
    addReactionBar(messageEl);
    if (assistantConversation) assistantConversation.scrollTop = assistantConversation.scrollHeight;
  }

  document.querySelectorAll(".assistant-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const promptText = chip.getAttribute("data-prompt");
      if (!promptText || !assistantInput || assistantRequestInProgress) return;
      assistantInput.value = promptText;
      if (typeof assistantForm?.requestSubmit === "function") assistantForm.requestSubmit();
      else assistantForm?.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
    });
  });

  clearAssistantBtn?.addEventListener("click", () => {
    if (assistantRequestInProgress || !assistantConversation) return;
    activeStreamToken += 1;
    assistantHistory.length = 0;
    kashikoiMemory.lastTopic = "";
    kashikoiMemory.lastExtract = "";
    kashikoiMemory.lastDomain = "";
    kashikoiMemory.pendingOffer = "";
    kashikoiMemory.preferredTone = "";
    kashikoiMemory.noEmojis = false;
    saveKashikoiMemory();
    assistantConversation.replaceChildren();
    updateMoodBadge({ badge: "😊 Locked In & Ready" });
    addAssistantMessage("**Fresh chat started!** 😊✨ Ask Kashikoi AI anything — I'm listening!", "assistant-reply", "✨ Kashikoi AI · 😊 Ready");
    if (assistantInput) assistantInput.value = "";
    if (assistantAccessStatus) assistantAccessStatus.textContent = "New conversation ready! 😊";
    assistantInput?.focus();
  });

  assistantForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const question = assistantInput?.value.trim() || "";
    if (!question || assistantRequestInProgress) return;
    const selectedMode = assistantModeSelect?.value || "kashikoi";
    assistantRequestInProgress = true;
    addAssistantMessage(question, "assistant-question");
    assistantHistory.push({ role: "user", content: question });
    if (assistantHistory.length > 20) assistantHistory.splice(0, assistantHistory.length - 20);
    if (assistantInput) assistantInput.disabled = true;
    if (assistantSubmitBtn) assistantSubmitBtn.disabled = true;
    if (clearAssistantBtn) clearAssistantBtn.disabled = true;
    if (assistantAccessStatus) assistantAccessStatus.textContent = "Kashikoi AI is typing… ✍️✨";
    const pendingMessage = addAssistantMessage("Thinking… 💭✨", "assistant-reply", "✨ Kashikoi AI");

    let answer = "";
    let engineUsed = "✨ Kashikoi AI";
    let emotion = detectUserEmotion(question);

    try {
      const local = await buildKashikoiLocalReply(question, selectedMode, assistantHistory);
      const isFallback = local.text.includes("could you give me a little more context")
        || local.text.includes("Tell me more about that")
        || local.text.includes("Want to unpack that a bit more");

      if (isFallback && isLiveMode() && firebaseAuth?.currentUser && firebaseApp) {
        try {
          const askAssistant = fb.httpsCallable(fb.getFunctions(firebaseApp), "askAssistant");
          const result = await askAssistant({ messages: assistantHistory, mode: selectedMode, assistantName: "Kashikoi AI" });
          const cloudText = typeof result.data?.text === "string" ? result.data.text.trim() : "";
          if (cloudText) {
            answer = cloudText.replace(/Fusion AI/gi, "Kashikoi AI");
            engineUsed = "☁️ Cloud Kashikoi AI";
          }
        } catch {}
      }

      if (!answer) {
        answer = local.text;
        emotion = local.emotion || emotion;
      }

      updateMoodBadge(emotion);
      if (pendingMessage) {
        await streamReplyIntoMessage(pendingMessage, answer, `${engineUsed} · ${emotion.headerTag}`);
      } else {
        addAssistantMessage(answer, "assistant-reply", `${engineUsed} · ${emotion.headerTag}`, true);
      }
      assistantHistory.push({ role: "assistant", content: answer });
      if (assistantHistory.length > 20) assistantHistory.splice(0, assistantHistory.length - 20);
      if (assistantEngineBadge) assistantEngineBadge.textContent = engineUsed.includes("Cloud") ? "Cloud Kashikoi Active" : "ChatGPT-Style Hybrid";
      if (assistantAccessStatus) assistantAccessStatus.textContent = `Replied with ${emotion.badge} — react with an emoji or ask a follow-up! 😊`;
      if (assistantInput) assistantInput.value = "";
    } catch {
      assistantHistory.pop();
      pendingMessage?.remove();
      addAssistantMessage("Oops, something tripped me up there 😅 Could you try sending that one more time?", "assistant-error");
    } finally {
      assistantRequestInProgress = false;
      if (assistantInput) assistantInput.disabled = false;
      if (assistantSubmitBtn) assistantSubmitBtn.disabled = false;
      if (clearAssistantBtn) clearAssistantBtn.disabled = false;
      assistantInput?.focus();
    }
  });

  assistantInput?.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (typeof assistantForm?.requestSubmit === "function") assistantForm.requestSubmit();
      else assistantForm?.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
    }
  });
}
/* -----------------------------------------------------
 * 17. BOOTSTRAP APP
 * ----------------------------------------------------- */
document.addEventListener("DOMContentLoaded", async () => {
  setupThemesAndSnow();
  setupSiteFavicon();
  renderAllRecaptchaWidgets();

  // Auto-open collapsed <details> sections when clicking navbar or sidebar links
  document.querySelectorAll('.nav-links a[href^="#"], #sidebar a[href^="#"]').forEach(link => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("href")?.slice(1);
      const target = targetId ? document.getElementById(targetId) : null;
      const detailsEl = target?.closest("details") || (target?.tagName === "DETAILS" ? target : null);
      if (detailsEl) detailsEl.open = true;
    });
  });

  refreshOnlineMemberCount();
  window.addEventListener("storage", event => { if (!event.key || event.key.startsWith(ONLINE_PRESENCE_PREFIX)) refreshOnlineMemberCount(); });
  window.addEventListener("pagehide", () => { safeStorage.removeItem(`${ONLINE_PRESENCE_PREFIX}${onlinePresenceSessionId}`); refreshOnlineMemberCount(); });
  window.addEventListener("pageshow", () => updateOnlinePresence(getActiveUser()));
  setInterval(() => updateOnlinePresence(getActiveUser()), 25000);
  setupPublicProfileModal();

  const langSelect = document.getElementById("languageSelect");
  const signInLanguageSelect = document.getElementById("signInLanguageSelect");
  if (langSelect && signInLanguageSelect) signInLanguageSelect.replaceChildren(...Array.from(langSelect.options, o => o.cloneNode(true)));
  const savedLanguage = safeStorage.getItem("nba_hub_language");
  const supportedLanguage = savedLanguage && translations[savedLanguage] ? savedLanguage : "en";
  langSelect?.addEventListener("change", function () { setLanguage(this.value); });
  signInLanguageSelect?.addEventListener("change", function () { setLanguage(this.value); });

  const tzSelect = document.getElementById("timeZoneSelect");
  const signInTimeZoneSelect = document.getElementById("signInTimeZoneSelect");
  if (tzSelect) {
    if (signInTimeZoneSelect) signInTimeZoneSelect.replaceChildren(...Array.from(tzSelect.options, o => o.cloneNode(true)));
    const savedTimeZone = safeStorage.getItem("nba_hub_timezone");
    if (savedTimeZone && Array.from(tzSelect.options).some(o => o.value === savedTimeZone)) tzSelect.value = savedTimeZone;
    if (signInTimeZoneSelect) signInTimeZoneSelect.value = tzSelect.value;
    const syncTimeZone = (source, companion) => {
      if (companion) companion.value = source.value;
      safeStorage.setItem("nba_hub_timezone", source.value);
      updateTimeDisplay();
    };
    tzSelect.addEventListener("change", () => syncTimeZone(tzSelect, signInTimeZoneSelect));
    signInTimeZoneSelect?.addEventListener("change", () => syncTimeZone(signInTimeZoneSelect, tzSelect));
  }
  updateTimeDisplay();
  setInterval(updateTimeDisplay, 1000);

  const youtubeForm = document.getElementById("youtubeVideoForm");
  const youtubeUrlInput = document.getElementById("youtubeVideoUrl");
  const youtubePlayer = document.getElementById("youtubeVideoPlayer");
  const youtubeStatus = document.getElementById("youtubeVideoStatus");
  youtubeForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const rawUrl = youtubeUrlInput?.value.trim() || "";
    let videoId = "";
    try {
      const candidate = /^[\w-]{11}$/.test(rawUrl) ? null : new URL(rawUrl.includes("://") ? rawUrl : `https://${rawUrl}`);
      if (!candidate) videoId = rawUrl;
      else if (["youtube.com", "www.youtube.com", "m.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com"].includes(candidate.hostname)) {
        videoId = candidate.pathname === "/watch" ? (candidate.searchParams.get("v") || "") : (candidate.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})(?:$|\/)/)?.[1] || "");
      } else if (candidate.hostname === "youtu.be" || candidate.hostname === "www.youtu.be") {
        videoId = candidate.pathname.slice(1).split("/")[0];
      }
    } catch { videoId = ""; }
    if (!/^[\w-]{11}$/.test(videoId)) {
      if (youtubeStatus) youtubeStatus.textContent = "Please enter a valid YouTube video URL or 11-character video ID.";
      if (youtubePlayer) { youtubePlayer.removeAttribute("src"); youtubePlayer.hidden = true; }
      return;
    }
    if (youtubePlayer) { youtubePlayer.src = `https://www.youtube-nocookie.com/embed/${videoId}`; youtubePlayer.hidden = false; }
    if (youtubeStatus) youtubeStatus.textContent = "Video loaded. Playback is provided by YouTube.";
  });

  const triviaQuestionBank = [
    { category: "Animals", question: "What is the largest mammal in the world?", answers: ["African elephant", "Blue whale", "Giraffe", "Hippopotamus"], correct: 1 },
    { category: "Animals", question: "What do you call a group of lions?", answers: ["A pack", "A flock", "A pride", "A herd"], correct: 2 },
    { category: "Animals", question: "Which bird is famous for being able to mimic human speech?", answers: ["Parrot", "Penguin", "Ostrich", "Swan"], correct: 0 },
    { category: "Animals", question: "A tadpole grows into which animal?", answers: ["Lizard", "Frog", "Salamander", "Turtle"], correct: 1 },
    { category: "Sports", question: "How many rings are on the Olympic symbol?", answers: ["4", "5", "6", "7"], correct: 1 },
    { category: "Sports", question: "In soccer, what is it called when a player scores three goals in one game?", answers: ["A hat-trick", "A triple play", "A clean sweep", "A grand slam"], correct: 0 },
    { category: "Sports", question: "How many players from one soccer team are on the field at the start of a match?", answers: ["9", "10", "11", "12"], correct: 2 },
    { category: "Sports", question: "In tennis, what word means a score of zero?", answers: ["Love", "Nilset", "Blank", "Deuce"], correct: 0 },
    { category: "NBA", question: "How long is the NBA shot clock?", answers: ["14 seconds", "20 seconds", "24 seconds", "30 seconds"], correct: 2 },
    { category: "NBA", question: "What is the NBA championship trophy called?", answers: ["Larry O'Brien Trophy", "Walter A. Brown Cup", "Commissioner's Shield", "Claret Jug"], correct: 0 },
    { category: "NBA", question: "How many personal fouls disqualify a player in an NBA game?", answers: ["Four", "Five", "Six", "Seven"], correct: 2 },
    { category: "NBA", question: "How many points is a shot worth when made from beyond the three-point line?", answers: ["1", "2", "3", "4"], correct: 2 },
    { category: "FIBA", question: "How long is each quarter in a standard FIBA senior game?", answers: ["8 minutes", "10 minutes", "12 minutes", "15 minutes"], correct: 1 },
    { category: "FIBA", question: "What are the dimensions of a standard FIBA court?", answers: ["26 m by 14 m", "28 m by 15 m", "30 m by 16 m", "28 m by 16 m"], correct: 1 },
    { category: "FIBA", question: "How many seconds are on the FIBA shot clock?", answers: ["20 seconds", "22 seconds", "24 seconds", "30 seconds"], correct: 2 },
    { category: "FIBA", question: "How often is the FIBA Basketball World Cup generally held?", answers: ["Every year", "Every two years", "Every three years", "Every four years"], correct: 3 },
    { category: "Basketball", question: "How high is a regulation basketball hoop?", answers: ["9 feet", "10 feet", "11 feet", "12 feet"], correct: 1 },
    { category: "Basketball", question: "How many players from one team are on the court during play?", answers: ["4", "5", "6", "7"], correct: 1 },
    { category: "Geography", question: "What is the capital city of Japan?", answers: ["Seoul", "Beijing", "Tokyo", "Bangkok"], correct: 2 },
    { category: "Geography", question: "Which is the largest ocean on Earth?", answers: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], correct: 3 },
    { category: "Science", question: "Which planet is known as the Red Planet?", answers: ["Venus", "Mars", "Jupiter", "Mercury"], correct: 1 },
    { category: "Science", question: "What gas do plants absorb from the atmosphere?", answers: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], correct: 2 },
    { category: "Science", question: "What is the chemical symbol for gold?", answers: ["Go", "Gd", "Au", "Ag"], correct: 2 },
    { category: "History", question: "The ancient pyramids of Giza are in which country?", answers: ["Greece", "Egypt", "Mexico", "India"], correct: 1 },
    { category: "History", question: "Who was the first person to walk on the Moon?", answers: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "John Glenn"], correct: 2 },
    { category: "Literature", question: "Who wrote the play Romeo and Juliet?", answers: ["Charles Dickens", "Jane Austen", "William Shakespeare", "Mark Twain"], correct: 2 },
    { category: "Literature", question: "What is the name of the school Harry Potter attends?", answers: ["Hogwarts", "Narnia Academy", "Nevermore", "Camelot School"], correct: 0 },
    { category: "Music", question: "How many keys are on a standard modern piano?", answers: ["66", "76", "88", "100"], correct: 2 },
    { category: "Food", question: "Sushi is traditionally associated with which country?", answers: ["Thailand", "Japan", "Vietnam", "China"], correct: 1 },
    { category: "Math", question: "What is 12 multiplied by 8?", answers: ["86", "92", "96", "108"], correct: 2 },
    { category: "Nature", question: "What is the process by which water vapor turns into liquid water?", answers: ["Evaporation", "Condensation", "Melting", "Freezing"], correct: 1 },
    { category: "Space", question: "Which star is closest to Earth?", answers: ["Sirius", "The Sun", "Polaris", "Proxima Centauri"], correct: 1 }
  ];

  const triviaQuestion = document.getElementById("triviaQuestion");
  const triviaAnswers = document.getElementById("triviaAnswers");
  const triviaProgress = document.getElementById("triviaProgress");
  const triviaCategory = document.getElementById("triviaCategory");
  const triviaScore = document.getElementById("triviaScore");
  const triviaFeedback = document.getElementById("triviaFeedback");
  const triviaNextBtn = document.getElementById("triviaNextBtn");
  const triviaCategoryFilters = document.getElementById("triviaCategoryFilters");
  let triviaRound = [], triviaIndex = 0, triviaPoints = 0, selectedTriviaMode = "random";

  function renderTriviaCategoryFilters() {
    if (!triviaCategoryFilters) return;
    const categories = [...new Set(triviaQuestionBank.map(i => i.category))].sort();
    const options = [{ value: "random", label: "🎲 Random Category" }, { value: "all", label: "🌎 Mixed Topics" }, ...categories.map(c => ({ value: c, label: c }))];
    triviaCategoryFilters.replaceChildren();
    options.forEach(({ value, label }) => {
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "trivia-category-btn"; btn.textContent = label;
      btn.dataset.category = value; btn.setAttribute("aria-pressed", String(value === selectedTriviaMode));
      if (value === selectedTriviaMode) btn.classList.add("active");
      btn.addEventListener("click", () => startTriviaRound(value));
      triviaCategoryFilters.append(btn);
    });
  }

  function showTriviaQuestion() {
    if (!triviaQuestion || !triviaAnswers || !triviaRound.length) return;
    const current = triviaRound[triviaIndex];
    triviaProgress.textContent = `Question ${triviaIndex + 1} of ${triviaRound.length}`;
    if (triviaCategory) triviaCategory.textContent = selectedTriviaMode === "all" ? `Mixed Topics · ${current.category}` : current.category;
    triviaScore.textContent = `Score: ${triviaPoints}`;
    triviaQuestion.textContent = current.question;
    triviaFeedback.textContent = "Choose an answer to see if you're right.";
    triviaNextBtn.hidden = true; triviaNextBtn.textContent = "Next Question";
    triviaAnswers.replaceChildren();
    current.answers.forEach((answer, answerIndex) => {
      const option = document.createElement("button");
      option.type = "button"; option.className = "trivia-answer-btn"; option.textContent = answer;
      option.addEventListener("click", () => {
        const isCorrect = answerIndex === current.correct;
        if (isCorrect) triviaPoints += 1;
        triviaScore.textContent = `Score: ${triviaPoints}`;
        triviaFeedback.textContent = isCorrect ? "Correct! Nice work." : `Not quite — the correct answer is ${current.answers[current.correct]}.`;
        triviaAnswers.querySelectorAll("button").forEach((button, index) => {
          button.disabled = true;
          if (index === current.correct) button.classList.add("is-correct");
          else if (index === answerIndex) button.classList.add("is-incorrect");
        });
        triviaNextBtn.textContent = triviaIndex === triviaRound.length - 1 ? "Play Again" : "Next Question";
        triviaNextBtn.hidden = false;
      });
      triviaAnswers.append(option);
    });
  }

  function startTriviaRound(mode = selectedTriviaMode) {
    selectedTriviaMode = mode;
    const categories = [...new Set(triviaQuestionBank.map(i => i.category))];
    const chosenCategory = mode === "random" ? categories[Math.floor(Math.random() * categories.length)] : mode;
    const pool = mode === "all" ? [...triviaQuestionBank] : triviaQuestionBank.filter(i => i.category === chosenCategory);
    triviaRound = pool.sort(() => Math.random() - 0.5).slice(0, Math.min(10, pool.length));
    triviaIndex = 0; triviaPoints = 0;
    renderTriviaCategoryFilters(); showTriviaQuestion();
  }
  triviaNextBtn?.addEventListener("click", () => { if (triviaIndex === triviaRound.length - 1) startTriviaRound(); else { triviaIndex += 1; showTriviaQuestion(); } });
  startTriviaRound();

  setupAssistant();

  document.getElementById("helpRequestForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!(form instanceof HTMLFormElement) || !form.reportValidity()) return;
    const captchaResult = verifyRecaptchaFor("help");
    const status = document.getElementById("helpRequestStatus");
    if (!captchaResult.ok) {
      if (status) { status.className = "help-request-status error"; status.textContent = captchaResult.error; }
      return;
    }
    const name = document.getElementById("helpName")?.value.trim() || "";
    const email = document.getElementById("helpEmail")?.value.trim() || "";
    const topic = document.getElementById("helpTopic")?.value || "Other";
    const message = document.getElementById("helpMessage")?.value.trim() || "";
    const submitButton = form.querySelector("button[type='submit']");
    if (submitButton) submitButton.disabled = true;
    if (status) { status.className = "help-request-status"; status.textContent = "Sending your request..."; }
    try {
      const sent = await sendDeveloperEmail({ type: "help", name, email, topic, message, recaptchaToken: captchaResult.token });
      if (status) {
        status.className = "help-request-status success";
        status.textContent = sent ? "Your request was emailed to the developer." : "An email draft opened. Press Send so the developer receives it.";
      }
      form.reset();
      refreshCaptcha("help");
    } catch (error) {
      if (status) { status.className = "help-request-status error"; status.textContent = `Could not send your request: ${error.message}`; }
    } finally { if (submitButton) submitButton.disabled = false; }
  });

  document.getElementById("searchBtn")?.addEventListener("click", executeSearch);
  document.getElementById("searchInput")?.addEventListener("keydown", (e) => { if (e.key === "Enter") executeSearch(); });
  document.getElementById("playerSearch")?.addEventListener("input", function () {
    const queryStr = this.value.toLowerCase().trim();
    document.querySelectorAll("#playersList li").forEach(item => { item.style.display = item.textContent.toLowerCase().includes(queryStr) ? "block" : "none"; });
  });

  refreshCaptcha("reg");
  refreshCaptcha("post");
  refreshCaptcha("feedback");
  refreshCaptcha("help");

  setupAuthListeners();
  setupConfigModal();
  setupLiveChat();
  setupCommunityPosts();
  setupFeedback();
  setupAdminPanel();
  setupJsonManager();
  setLanguage(supportedLanguage);
  setupMemberGrowthChart();

  const firebaseConnected = await initFirebase();
  if (firebaseConnected) attachLiveFirebaseAuthObserver();
  else refreshAuthModeBadge();

  console.log("🎄🏀 NBA Hub + Kashikoi AI initialized! Mode:", getAuthMode(), "Live Firebase:", firebaseConnected);
});
