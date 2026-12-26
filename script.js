
can u give me the files so i can put them
12:57 AM
In my previous message, `firestore.rules`, `functions/index.js`, `index.html`, and `style.css` finished completely, and **`script.js`** was cut off partway through. Here is the **complete `script.js`** file from start to finish so you have all 5 updated files ready to paste.

### Complete `script.js`
```javascript
/**
 * =====================================================
 * NBA HUB 2026 - MAIN JAVASCRIPT, CHRISTMAS THEME,
 * FUSION AI ASSISTANT & FIREBASE AUTHENTICATION
 * File: script.js
 * =====================================================
 */

import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {
  getFirestore,
  collection,
  query,
  orderBy,
  limit,
  onSnapshot,
  addDoc,
  doc,
  deleteDoc,
  getDocs,
  writeBatch,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import {
  getStorage,
  ref as storageRef,
  uploadBytes,
  getDownloadURL
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-storage.js";
import {
  getFunctions,
  httpsCallable
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-functions.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  setPersistence,
  browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

/* -----------------------------------------------------
 * 1. TRANSLATION & DATA STORE
 * ----------------------------------------------------- */
export const translations = {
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
    sponsorsTitle: "Official Partners & Corporate Sponsors",
    sponsors: [
      "Nike - Official Global On-Court Apparel Partner ('Just Do It')",
      "Wilson - Official Basketball Provider of the NBA & WNBA ('Always Wilson')",
      "Samsung - Official Display & Mobile Technology Partner ('Do What You Can't')"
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
    sponsorsTitle: "Patrocinadores Oficiales de la NBA",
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
    sponsorsTitle: "Partenaires Officiels",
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
    sponsorsTitle: "Offizielle Sponsoren",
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
    sponsorsTitle: "Patrocinadores Oficiais",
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
    sponsorsTitle: "公式オフィシャルパートナー",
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
    sponsorsTitle: "නිල අනුග්‍රාහකයන්",
    contactsTitle: "NBA මූලස්ථානය සහ පාරිභෝගික සහාය"
  }
};

/* -----------------------------------------------------
 * DEVELOPER & SYSTEM ADMINISTRATOR CONSTANTS
 * ----------------------------------------------------- */
export var DEV_ADMIN_EMAIL = "madusha.cmec@gmail.com";

export function isDevAdmin(user) {
  if (!user || !user.email) return false;
  return user.email.toLowerCase().trim() === DEV_ADMIN_EMAIL.toLowerCase();
}

export async function isDevWithQuestions(user) {
  if (!isDevAdmin(user)) return false;

  try {
    if (sessionStorage.getItem("nba_dev_verified") === user.email.toLowerCase().trim()) {
      return true;
    }
  } catch {
    // Ignore sessionStorage restrictions
  }

  const questionsCorrect = await checkDevQuestions();
  if (questionsCorrect) {
    try {
      sessionStorage.setItem("nba_dev_verified", user.email.toLowerCase().trim());
    } catch {
      // Ignore
    }
  }
  return questionsCorrect;
}

async function checkDevQuestions() {
  return new Promise((resolve) => {
    const modal = document.getElementById("devQuestionsModal");
    const submitBtn = document.getElementById("submitDevQuestionsBtn");
    const cancelBtn = document.getElementById("closeDevQuestionsBtn");
    const q1Input = document.getElementById("devQ1");
    const q2Input = document.getElementById("devQ2");
    const q3Input = document.getElementById("devQ3");

    if (!modal || !submitBtn || !cancelBtn || !q1Input || !q2Input || !q3Input) {
      resolve(false);
      return;
    }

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
    const onBackdrop = (e) => {
      if (e.target === modal) finish(false);
    };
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

export function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

let regCaptchaSolution = 7;
let postCaptchaSolution = 9;
let feedbackCaptchaSolution = 7;

export function refreshRegCaptcha() {
  const n1 = Math.floor(Math.random() * 8) + 2;
  const n2 = Math.floor(Math.random() * 8) + 1;
  regCaptchaSolution = n1 + n2;
  const qEl = document.getElementById("regCaptchaQuestion");
  if (qEl) qEl.textContent = `${n1} + ${n2} = ?`;
  const ansEl = document.getElementById("regCaptchaAnswer");
  if (ansEl) ansEl.value = "";
}

export function refreshPostCaptcha() {
  const n1 = Math.floor(Math.random() * 7) + 3;
  const n2 = Math.floor(Math.random() * 6) + 2;
  postCaptchaSolution = n1 + n2;
  const qEl = document.getElementById("postCaptchaQuestion");
  if (qEl) qEl.textContent = `${n1} + ${n2} = ?`;
  const ansEl = document.getElementById("postCaptchaAnswer");
  if (ansEl) ansEl.value = "";
}

export function refreshFeedbackCaptcha() {
  const n1 = Math.floor(Math.random() * 8) + 2;
  const n2 = Math.floor(Math.random() * 7) + 1;
  feedbackCaptchaSolution = n1 + n2;
  const qEl = document.getElementById("feedbackCaptchaQuestion");
  if (qEl) qEl.textContent = `${n1} + ${n2} = ?`;
  const ansEl = document.getElementById("feedbackCaptchaAnswer");
  if (ansEl) ansEl.value = "";
}

/* -----------------------------------------------------
 * 2. AUTHENTICATION ENGINE (DUAL MODE: LIVE FIREBASE OR SANDBOX)
 * ----------------------------------------------------- */
function getPublicFirebaseConfig() {
  const config = window.NBA_FIREBASE_CONFIG;
  if (
    !config
    || typeof config !== "object"
    || typeof config.apiKey !== "string"
    || !config.apiKey
    || config.apiKey.includes("YOUR_")
    || typeof config.projectId !== "string"
    || !config.projectId
    || config.projectId.includes("YOUR_")
  ) {
    return null;
  }
  return config;
}

export function getAuthMode() {
  const mode = localStorage.getItem("nba_auth_mode");
  if (mode === "demo") return "demo";
  if (mode === "firebase") return "firebase";

  const saved = localStorage.getItem("nba_firebase_config");
  if (!saved) return getPublicFirebaseConfig() ? "firebase" : "demo";

  try {
    const parsed = JSON.parse(saved);
    if (!parsed.apiKey || parsed.apiKey.includes("Dummy") || parsed.apiKey.includes("YOUR_API_KEY")) {
      return "demo";
    }
  } catch {
    return "demo";
  }

  return "firebase";
}

export function setAuthMode(mode) {
  localStorage.setItem("nba_auth_mode", mode);
}

export function getStoredFirebaseConfig() {
  try {
    const saved = localStorage.getItem("nba_firebase_config");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.apiKey && parsed.projectId) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn("Could not read stored Firebase config", err);
  }
  return getPublicFirebaseConfig();
}

export function saveFirebaseConfig(config) {
  localStorage.setItem("nba_firebase_config", JSON.stringify(config));
  setAuthMode("firebase");
}

let firebaseApp = null;
let firebaseAuth = null;
let firestoreDb = null;
let firebaseStorage = null;
let liveFirebaseAvailable = false;

export function initFirebase() {
  const config = getStoredFirebaseConfig();
  if (config && config.apiKey && !config.apiKey.includes("Dummy") && !config.apiKey.includes("YOUR_")) {
    try {
      const existingApps = getApps();
      firebaseApp = existingApps.length > 0 ? existingApps[0] : initializeApp(config);
      firebaseAuth = getAuth(firebaseApp);
      firestoreDb = getFirestore(firebaseApp);
      if (config.storageBucket) {
        try {
          firebaseStorage = getStorage(firebaseApp);
        } catch (storageError) {
          console.warn("Firebase Storage is unavailable:", storageError);
        }
      }
      setPersistence(firebaseAuth, browserLocalPersistence).catch(() => {});
      liveFirebaseAvailable = true;
    } catch (e) {
      console.warn("Firebase live init error:", e);
      liveFirebaseAvailable = false;
    }
  }
}

initFirebase();

/* -----------------------------------------------------
 * 3. SANDBOX AUTH PROVIDER (OFFLINE / ZERO-SETUP AUTH)
 * ----------------------------------------------------- */
const SandboxAuth = {
  listeners: [],
  getCurrentUser() {
    try {
      const raw = localStorage.getItem("nba_sandbox_session");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
  getUsers() {
    try {
      const raw = localStorage.getItem("nba_sandbox_users");
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  },
  saveUsers(users) {
    localStorage.setItem("nba_sandbox_users", JSON.stringify(users));
  },
  setCurrentUser(user) {
    if (user) {
      localStorage.setItem("nba_sandbox_session", JSON.stringify(user));
    } else {
      localStorage.removeItem("nba_sandbox_session");
    }
    this.notify(user);
  },
  onAuthStateChanged(cb) {
    this.listeners.push(cb);
    cb(this.getCurrentUser());
    return () => {
      this.listeners = this.listeners.filter(l => l !== cb);
    };
  },
  notify(user) {
    this.listeners.forEach(cb => {
      try { cb(user); } catch (e) { console.error(e); }
    });
  },
  async signIn(email, password) {
    const users = this.getUsers();
    const user = users[email.toLowerCase()];
    if (!user || user.password !== password) {
      const err = new Error("Incorrect email or password.");
      err.code = "auth/invalid-credential";
      throw err;
    }
    const sessionUser = {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      emailVerified: !!user.emailVerified
    };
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
    const newUser = {
      uid: "user_" + Math.random().toString(36).substring(2, 9),
      email,
      displayName,
      password,
      emailVerified: false,
      createdAt: new Date().toISOString()
    };
    users[lowerEmail] = newUser;
    this.saveUsers(users);

    const sessionUser = {
      uid: newUser.uid,
      email: newUser.email,
      displayName: newUser.displayName,
      emailVerified: false
    };
    this.setCurrentUser(sessionUser);
    return { user: sessionUser };
  },
  async signOut() {
    this.setCurrentUser(null);
  },
  async verifyEmail() {
    const current = this.getCurrentUser();
    if (!current) return;
    const users = this.getUsers();
    const lower = current.email.toLowerCase();
    if (users[lower]) {
      users[lower].emailVerified = true;
      this.saveUsers(users);
    }
    current.emailVerified = true;
    this.setCurrentUser(current);
  },
  async resetPassword(email) {
    const users = this.getUsers();
    if (!users[email.toLowerCase()]) {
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
export function getUserProfileMeta(uid) {
  if (!uid) return {};
  try {
    const raw = localStorage.getItem(`nba_profile_meta_${uid}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveUserProfileMeta(uid, meta) {
  if (!uid) return meta;
  try {
    const existing = getUserProfileMeta(uid);
    const updated = { ...existing, ...meta };
    localStorage.setItem(`nba_profile_meta_${uid}`, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error("Could not save profile metadata:", e);
    return meta;
  }
}

function updateMemberCount(user, isLive) {
  const countEl = document.getElementById("memberCount");
  if (!countEl) return;

  if (user && isLive) {
    try {
      const savedMembers = JSON.parse(localStorage.getItem("nba_seen_members_v1") || "[]");
      const members = Array.isArray(savedMembers) ? savedMembers : [];
      const memberId = user.uid || String(user.email || "").toLowerCase();
      if (memberId && !members.includes(memberId)) {
        members.push(memberId);
        localStorage.setItem("nba_seen_members_v1", JSON.stringify(members));
      }
      const creationDate = user.metadata?.creationTime || user.createdAt;
      if (memberId && creationDate && !Number.isNaN(new Date(creationDate).getTime())) {
        const savedDates = JSON.parse(localStorage.getItem("nba_member_join_dates_v1") || "{}");
        const joinDates = savedDates && typeof savedDates === "object" && !Array.isArray(savedDates) ? savedDates : {};
        joinDates[memberId] = new Date(creationDate).toISOString();
        localStorage.setItem("nba_member_join_dates_v1", JSON.stringify(joinDates));
      }
    } catch (error) {
      console.warn("Could not update the browser-local member count:", error);
    }
  }

  let count = 0;
  if (isLive) {
    try {
      const savedMembers = JSON.parse(localStorage.getItem("nba_seen_members_v1") || "[]");
      count = Array.isArray(savedMembers) ? savedMembers.length : 0;
    } catch (error) {
      console.warn("Could not read the browser-local member count:", error);
    }
  } else {
    count = Object.keys(SandboxAuth.getUsers()).length;
  }
  countEl.textContent = String(count);
  renderMemberGrowthChart();
}

function getMemberJoinDates() {
  if (getAuthMode() !== "firebase" || !liveFirebaseAvailable) {
    return Object.values(SandboxAuth.getUsers())
      .map(user => user.createdAt)
      .filter(value => value && !Number.isNaN(new Date(value).getTime()))
      .map(value => new Date(value));
  }

  try {
    const raw = JSON.parse(localStorage.getItem("nba_member_join_dates_v1") || "{}");
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return [];
    return Object.values(raw)
      .filter(value => value && !Number.isNaN(new Date(value).getTime()))
      .map(value => new Date(value));
  } catch (error) {
    console.warn("Could not read locally available member creation dates:", error);
    return [];
  }
}

let memberGrowthPeriod = "day";

function getGrowthBuckets(period, now = new Date()) {
  const bucketCount = period === "day" ? 14 : period === "week" || period === "month" ? 12 : 5;
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfWeek = date => {
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    return start;
  };

  return Array.from({ length: bucketCount }, (_, index) => {
    const offset = index - bucketCount + 1;
    let start;
    let next;
    let label;
    if (period === "day") {
      start = new Date(end);
      start.setDate(start.getDate() + offset);
      next = new Date(start);
      next.setDate(next.getDate() + 1);
      label = start.toLocaleDateString(undefined, { month: "short", day: "numeric" });
    } else if (period === "week") {
      start = startOfWeek(end);
      start.setDate(start.getDate() + offset * 7);
      next = new Date(start);
      next.setDate(next.getDate() + 7);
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
  const rangeTotal = buckets.reduce((total, bucket) => total + bucket.count, 0);
  if (summary) {
    const periodLabel = { day: "14 days", week: "12 weeks", month: "12 months", year: "5 years" }[memberGrowthPeriod];
    summary.textContent = `${rangeTotal} member${rangeTotal === 1 ? "" : "s"} joined in the selected ${periodLabel}.`;
  }

  const width = 720;
  const height = 250;
  const left = 44;
  const right = 12;
  const top = 14;
  const bottom = 40;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const maxValue = Math.max(1, ...buckets.map(bucket => bucket.count));
  const points = buckets.map((bucket, index) => ({
    x: left + (buckets.length === 1 ? plotWidth / 2 : (index / (buckets.length - 1)) * plotWidth),
    y: top + plotHeight - (bucket.count / maxValue) * plotHeight,
    ...bucket
  }));
  const svgNs = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNs, "svg");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("role", "presentation");
  svg.setAttribute("class", "member-growth-svg");

  [0, Math.ceil(maxValue / 2), maxValue].filter((v, i, arr) => arr.indexOf(v) === i).forEach(value => {
    const y = top + plotHeight - (value / maxValue) * plotHeight;
    const line = document.createElementNS(svgNs, "line");
    line.setAttribute("x1", String(left));
    line.setAttribute("x2", String(width - right));
    line.setAttribute("y1", String(y));
    line.setAttribute("y2", String(y));
    line.setAttribute("class", "member-growth-gridline");
    svg.appendChild(line);

    const label = document.createElementNS(svgNs, "text");
    label.setAttribute("x", String(left - 10));
    label.setAttribute("y", String(y + 4));
    label.setAttribute("text-anchor", "end");
    label.setAttribute("class", "member-growth-axis-label");
    label.textContent = String(value);
    svg.appendChild(label);
  });

  const path = document.createElementNS(svgNs, "polyline");
  path.setAttribute("points", points.map(point => `${point.x},${point.y}`).join(" "));
  path.setAttribute("class", "member-growth-line");
  svg.appendChild(path);

  points.forEach((point, index) => {
    const circle = document.createElementNS(svgNs, "circle");
    circle.setAttribute("cx", String(point.x));
    circle.setAttribute("cy", String(point.y));
    circle.setAttribute("r", "3.5");
    circle.setAttribute("class", "member-growth-point");
    const title = document.createElementNS(svgNs, "title");
    title.textContent = `${point.label}: ${point.count} joined`;
    circle.appendChild(title);
    svg.appendChild(circle);
    if (index % Math.ceil(points.length / 7) === 0 || index === points.length - 1) {
      const label = document.createElementNS(svgNs, "text");
      label.setAttribute("x", String(point.x));
      label.setAttribute("y", String(height - 12));
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("class", "member-growth-axis-label");
      label.textContent = point.label;
      svg.appendChild(label);
    }
  });

  chart.replaceChildren(svg);
}

function setupMemberGrowthChart() {
  document.querySelectorAll(".growth-period-btn").forEach(button => {
    button.addEventListener("click", () => {
      memberGrowthPeriod = button.dataset.period || "day";
      document.querySelectorAll(".growth-period-btn").forEach(item => {
        const active = item === button;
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
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (!key || !key.startsWith(ONLINE_PRESENCE_PREFIX)) continue;
      const entry = JSON.parse(localStorage.getItem(key) || "null");
      if (entry && typeof entry.memberId === "string" && entry.lastSeen >= minimumLastSeen) {
        onlineIds.add(entry.memberId);
      } else if (entry) {
        localStorage.removeItem(key);
        index -= 1;
      }
    }
  } catch (error) {
    console.warn("Could not read browser-local online member status:", error);
  }
  return onlineIds;
}

function refreshOnlineMemberCount() {
  const countEl = document.getElementById("onlineMemberCount");
  if (countEl) countEl.textContent = String(getOnlineMemberIds().size);
}

function updateOnlinePresence(user) {
  const presenceKey = `${ONLINE_PRESENCE_PREFIX}${onlinePresenceSessionId}`;
  const memberId = user ? user.uid || String(user.email || "").toLowerCase() : null;
  try {
    if (memberId) {
      localStorage.setItem(presenceKey, JSON.stringify({ memberId, lastSeen: Date.now() }));
    } else {
      localStorage.removeItem(presenceKey);
    }
  } catch (error) {
    console.warn("Could not update browser-local online member status:", error);
  }
  refreshOnlineMemberCount();
}

function getActiveUser() {
  return getAuthMode() === "firebase" && liveFirebaseAvailable && firebaseAuth
    ? firebaseAuth.currentUser
    : SandboxAuth.getCurrentUser();
}

/* -----------------------------------------------------
 * 4. HUMAN-FRIENDLY ERROR MESSAGING
 * ----------------------------------------------------- */
export function getFirebaseErrorMessage(error) {
  if (!error) return "An unexpected error occurred.";
  const rawMsg = (error.message || "").toLowerCase();
  const code = (error.code || "").toLowerCase();

  if (rawMsg.includes("api-key-not-valid") || rawMsg.includes("invalid-api-key") || code.includes("api-key-not-valid") || code.includes("invalid-api-key")) {
    return `⚠️ Firebase API Key is not configured yet! Click "⚙️ Firebase Setup" above to paste your key, or switch to Instant Demo Mode.`;
  }

  if (rawMsg.includes("unauthorized-domain") || code.includes("unauthorized-domain")) {
    return `🔒 Domain Unauthorized: Go to Firebase Console > Authentication > Settings > Authorized Domains and add '${window.location.hostname}'.`;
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
    "auth/operation-not-allowed": "This sign-in method is not enabled in Firebase Authentication.",
    "auth/popup-blocked": "Your browser blocked the sign-in window. Allow pop-ups and try again.",
    "auth/operation-not-supported-in-this-environment": "This browser cannot open a pop-up. Trying redirect sign-in instead.",
    "auth/popup-closed-by-user": "The sign-in window was closed before sign-in finished.",
    "auth/cancelled-popup-request": "A sign-in request is already in progress.",
    "auth/account-exists-with-different-credential": "This email already uses another sign-in method.",
    "auth/credential-already-in-use": "This account is already linked to another member account."
  };

  return errorMessages[code] || error.message || "Authentication failed. Code: " + (error.code || "unknown");
}

/* -----------------------------------------------------
 * 5. FEEDBACK NOTIFICATIONS
 * ----------------------------------------------------- */
export function showAuthMessage(text, isSuccess = false, showSwitchToDemo = false, extraAction = null) {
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

  document.getElementById("quickSwitchToDemoBtn")?.addEventListener("click", () => {
    setAuthMode("demo");
    window.location.reload();
  });

  if (extraAction && extraAction.id && typeof extraAction.onClick === "function") {
    document.getElementById(extraAction.id)?.addEventListener("click", extraAction.onClick);
  }
}

export function clearAuthMessage() {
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

export function setLanguage(lang) {
  const fallback = translations.en;
  const trans = translations[lang] || fallback;
  currentLocale = lang;
  localStorage.setItem("nba_hub_language", lang);
  ["languageSelect", "signInLanguageSelect"].forEach(id => {
    const select = document.getElementById(id);
    if (select && Array.from(select.options).some(option => option.value === lang)) {
      select.value = lang;
    }
  });

  const updateText = (id, text) => {
    const el = document.getElementById(id);
    if (el && text) el.textContent = text;
  };

  updateText("mainTitle", trans.mainTitle || fallback.mainTitle);
  updateText("timeZoneLabel", trans.timeZoneLabel || fallback.timeZoneLabel);
  updateText("languageLabel", trans.languageLabel || fallback.languageLabel);
  updateText("todayNewsTitle", trans.todayNewsTitle || fallback.todayNewsTitle);
  updateText("newsTitle", trans.newsTitle || fallback.newsTitle);
  updateText("playersTitle", trans.playersTitle || fallback.playersTitle);
  updateText("teamsTitle", trans.teamsTitle || fallback.teamsTitle);
  updateText("arenasTitle", trans.arenasTitle || fallback.arenasTitle);
  updateText("storeTitle", trans.storeTitle || fallback.storeTitle);
  updateText("sponsorsTitle", trans.sponsorsTitle || fallback.sponsorsTitle);
  updateText("contactsTitle", trans.contactsTitle || fallback.contactsTitle);

  const factPara = document.getElementById("factPara");
  if (factPara) {
    const prefix = trans.factPara || fallback.factPara;
    const fact = trans.nbaFact || fallback.nbaFact;
    factPara.innerHTML = `${escapeHtml(prefix)} <span id="nbaFact" style="color:#00d9ff; font-weight:600;">${escapeHtml(fact)}</span>`;
  }

  const todayList = document.getElementById("todayNewsList");
  if (todayList) {
    const newsItems = trans.todayNews || fallback.todayNews;
    todayList.innerHTML = newsItems.map(item => `<li>🏀 ${escapeHtml(item)}</li>`).join("");
  }

  const playersList = document.getElementById("playersList");
  if (playersList) {
    const playerItems = trans.players || fallback.players;
    playersList.innerHTML = playerItems.map(item => {
      const parts = item.split(" - ");
      const name = parts[0];
      const details = parts.slice(1).join(" - ");
      return `<li><strong style="color:#00d9ff;">${escapeHtml(name)}</strong>: ${escapeHtml(details)}</li>`;
    }).join("");
  }

  const generalNewsList = document.getElementById("generalNewsList");
  if (generalNewsList) {
    const genNews = trans.news || fallback.news;
    generalNewsList.innerHTML = genNews.map(item => `<li>📰 ${escapeHtml(item)}</li>`).join("");
  }

  const teamsList = document.getElementById("teamsList");
  if (teamsList) {
    const teamItems = trans.teams || fallback.teams;
    teamsList.innerHTML = teamItems.map(item => {
      const colonIdx = item.indexOf(":");
      const teamName = colonIdx > -1 ? item.substring(0, colonIdx) : item;
      const rest = colonIdx > -1 ? item.substring(colonIdx + 1) : "";
      return `<li><strong style="color:#00d9ff;">${escapeHtml(teamName)}:</strong>${escapeHtml(rest)}</li>`;
    }).join("");
  }

  const arenasList = document.getElementById("arenasList");
  if (arenasList) {
    const arenaItems = trans.arenas || fallback.arenas;
    arenasList.innerHTML = arenaItems.map(item => {
      const text = item.text || item;
      const linkText = item.link || "Get Directions";
      const mapUrl = item.url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(text)}`;
      return `<li>
        <span>${escapeHtml(text)}</span>
        <a href="${escapeHtml(mapUrl)}" target="_blank" rel="noopener noreferrer" style="margin-left: 8px;">📍 ${escapeHtml(linkText)}</a>
      </li>`;
    }).join("");
  }

  const storeList = document.getElementById("storeList");
  if (storeList) {
    const storeItems = trans.store || fallback.store;
    storeList.innerHTML = storeItems.map(item => `
      <div class="store-card">
        <div>
          <h4 style="margin:0 0 6px 0;">🏀 NBA Equipment</h4>
          <p style="margin:0; font-size:14px;">${escapeHtml(item.text)}</p>
        </div>
        <a href="${escapeHtml(item.url || "https://store.nba.com")}" target="_blank" rel="noopener noreferrer">🛍️ ${escapeHtml(item.link || "Shop Now")}</a>
      </div>`).join("");
  }

  const contactsUl = document.getElementById("contactsList");
  if (contactsUl) {
    const contactItems = trans.contacts || fallback.contacts;
    contactsUl.innerHTML = contactItems.map(item => `<li>${escapeHtml(item)}</li>`).join("");
  }

  updateTimeDisplay();
}

/* -----------------------------------------------------
 * 7. TIME ZONE CLOCK
 * ----------------------------------------------------- */
export function updateTimeDisplay() {
  const select = document.getElementById("timeZoneSelect");
  const timeZone = select ? select.value : "America/New_York";
  const now = new Date();

  try {
    const options = {
      timeZone,
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    };
    const formatted = new Intl.DateTimeFormat(currentLocale, options).format(now);
    const clockEl = document.getElementById("currentTime");
    if (clockEl) {
      const cleanTz = timeZone.replace(/_/g, " ");
      clockEl.innerHTML = `🕒 <strong>${escapeHtml(formatted)}</strong> <span style="color:#94a3b8; font-size:13px;">(${escapeHtml(cleanTz)})</span>`;
    }
  } catch (err) {
    console.error("Time format error:", err);
  }
}

/* -----------------------------------------------------
 * 8. GLOBAL SEARCH (XSS-SAFE)
 * ----------------------------------------------------- */
export function executeSearch() {
  const searchInput = document.getElementById("searchInput");
  const resultsContainer = document.getElementById("searchResults");
  if (!searchInput || !resultsContainer) return;

  const rawQuery = searchInput.value.trim();
  const queryLower = rawQuery.toLowerCase();
  resultsContainer.innerHTML = "";

  if (!queryLower) {
    resultsContainer.style.display = "none";
    return;
  }

  const results = [];
  const en = translations.en;

  (en.teams || []).forEach(team => {
    if (team.toLowerCase().includes(queryLower)) {
      results.push(`<p><strong>🛡️ Team:</strong> ${escapeHtml(team)}</p>`);
    }
  });

  (en.players || []).forEach(player => {
    if (player.toLowerCase().includes(queryLower)) {
      results.push(`<p><strong>⭐ Player:</strong> ${escapeHtml(player)}</p>`);
    }
  });

  [...(en.todayNews || []), ...(en.news || [])].forEach(news => {
    if (news.toLowerCase().includes(queryLower)) {
      results.push(`<p><strong>📰 News:</strong> ${escapeHtml(news)}</p>`);
    }
  });

  (en.arenas || []).forEach(arena => {
    const text = typeof arena === "object" ? arena.text : arena;
    if (text.toLowerCase().includes(queryLower)) {
      results.push(`<p><strong>🏟️ Arena:</strong> ${escapeHtml(text)}</p>`);
    }
  });

  const safeQuery = escapeHtml(rawQuery);
  if (results.length > 0) {
    resultsContainer.innerHTML = `<h4 style="margin:0 0 10px 0; color:#fbbf24;">Found ${results.length} result(s) for "${safeQuery}":</h4>` + results.join("");
    resultsContainer.style.display = "block";
  } else {
    resultsContainer.innerHTML = `<p style="color:#f87171;">No matching records found for "${safeQuery}". Try searching for 'Lakers', 'Curry', or 'Garden'.</p>`;
    resultsContainer.style.display = "block";
  }
}

/* -----------------------------------------------------
 * 9. UNIFIED AUTH HANDLERS
 * ----------------------------------------------------- */
export function setupAuthListeners() {
  const mode = getAuthMode();
  const useLive = mode === "firebase" && liveFirebaseAvailable;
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

  if (useLive && firebaseAuth) {
    getRedirectResult(firebaseAuth)
      .then(async (credential) => {
        if (!credential?.user) return;
        if (isUserBanned(credential.user.email)) {
          await signOut(firebaseAuth);
          setSocialSignInStatus("This account is suspended and cannot sign in.", "error");
          return;
        }
        setSocialSignInStatus(`Signed in as ${credential.user.displayName || credential.user.email}.`, "success");
      })
      .catch((error) => {
        setSocialSignInStatus(getFirebaseErrorMessage(error), "error");
        console.error("Social sign-in redirect failed:", error);
      });
  }

  const authModeIndicator = document.getElementById("authModeIndicator");
  if (authModeIndicator) {
    if (useLive) {
      authModeIndicator.textContent = "● Live Firebase Cloud";
      authModeIndicator.className = "auth-mode-badge live";
    } else {
      authModeIndicator.textContent = "⚡ Instant Sandbox Mode";
      authModeIndicator.className = "auth-mode-badge demo";
    }
  }

  document.getElementById("showRegisterBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    clearAuthMessage();
    if (loginForm) loginForm.style.display = "none";
    if (registerForm) registerForm.style.display = "block";
  });

  document.getElementById("cancelRegisterBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    clearAuthMessage();
    if (registerForm) registerForm.style.display = "none";
    if (loginForm) loginForm.style.display = "block";
  });

  document.getElementById("showPasswordSignIn")?.addEventListener("change", function () {
    if (passwordInput) passwordInput.type = this.checked ? "text" : "password";
  });
  document.getElementById("showPasswordReg")?.addEventListener("change", function () {
    if (regPasswordInput) regPasswordInput.type = this.checked ? "text" : "password";
  });
  document.getElementById("showConfirmPasswordReg")?.addEventListener("change", function () {
    if (regConfirmPasswordInput) regConfirmPasswordInput.type = this.checked ? "text" : "password";
  });

  const signInWithSocialProvider = async (provider, providerName) => {
    const button = document.querySelector(`[data-social-provider="${providerName.toLowerCase()}"]`);
    if (!useLive || !firebaseAuth) {
      setSocialSignInStatus(
        `Connect Firebase and enable ${providerName} under Authentication > Sign-in method to use ${providerName} sign-in.`,
        "error"
      );
      return;
    }

    if (button) button.disabled = true;
    setSocialSignInStatus(`Connecting to ${providerName}…`);
    clearAuthMessage();

    try {
      const credential = await signInWithPopup(firebaseAuth, provider);
      if (isUserBanned(credential.user.email)) {
        await signOut(firebaseAuth);
        setSocialSignInStatus("This account is suspended and cannot sign in.", "error");
        return;
      }
      setSocialSignInStatus(`Signed in with ${providerName} as ${credential.user.displayName || credential.user.email}.`, "success");
    } catch (error) {
      let signInError = error;
      if (
        error?.code === "auth/popup-blocked"
        || error?.code === "auth/operation-not-supported-in-this-environment"
        || error?.code === "auth/cancelled-popup-request"
      ) {
        setSocialSignInStatus("Popup unavailable. Redirecting to sign-in…");
        try {
          await signInWithRedirect(firebaseAuth, provider);
          return;
        } catch (redirectError) {
          signInError = redirectError;
        }
      }
      setSocialSignInStatus(getFirebaseErrorMessage(signInError), "error");
      console.error(`${providerName} sign-in failed:`, signInError);
    } finally {
      if (button) button.disabled = false;
    }
  };

  document.getElementById("googleSignInBtn")?.addEventListener("click", () => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    void signInWithSocialProvider(provider, "Google");
  });

  document.getElementById("githubSignInBtn")?.addEventListener("click", () => {
    void signInWithSocialProvider(new GithubAuthProvider(), "GitHub");
  });

  document.getElementById("signInBtn")?.addEventListener("click", async (e) => {
    e.preventDefault();
    clearAuthMessage();

    const email = usernameInput?.value.trim();
    const password = passwordInput?.value;
    if (!email || !password) {
      showAuthMessage("Please enter your email and password.");
      return;
    }

    if (isUserBanned(email)) {
      showAuthMessage("🚫 Account Suspended: Your access has been revoked by Developer Administrator (madusha.cmec@gmail.com).", false);
      return;
    }

    try {
      showAuthMessage("Verifying credentials...", true);
      if (useLive && firebaseAuth) {
        const cred = await signInWithEmailAndPassword(firebaseAuth, email, password);
        showAuthMessage(`Welcome back, ${cred.user.displayName || cred.user.email}!`, true);
      } else {
        const cred = await SandboxAuth.signIn(email, password);
        showAuthMessage(`Welcome back, ${cred.user.displayName || cred.user.email}! (Demo Mode)`, true);
      }
      if (passwordInput) passwordInput.value = "";
    } catch (error) {
      const isKeyError = (error.message || "").toLowerCase().includes("api-key");
      showAuthMessage(getFirebaseErrorMessage(error), false, isKeyError);
    }
  });

  document.getElementById("registerBtn")?.addEventListener("click", async (e) => {
    e.preventDefault();
    clearAuthMessage();

    const displayName = regUsernameInput?.value.trim();
    const email = regEmailInput?.value.trim();
    const password = regPasswordInput?.value;
    const confirmPassword = regConfirmPasswordInput?.value;

    if (!displayName || !email || !password || !confirmPassword) {
      showAuthMessage("All registration fields are required.");
      return;
    }
    if (isUserBanned(email)) {
      showAuthMessage("🚫 Registration Blocked: This email address is suspended from NBA Hub.", false);
      return;
    }
    if (!document.getElementById("regAgeVerification")?.checked) {
      showAuthMessage("Age Verification Required: You must be 13+ years old to join.");
      return;
    }
    if (!document.getElementById("regSafetyOath")?.checked) {
      showAuthMessage("Safety Verification Required: Please accept the sportsmanship & anti-harassment oath.");
      return;
    }
    const captchaValue = parseInt(document.getElementById("regCaptchaAnswer")?.value.trim(), 10);
    if (Number.isNaN(captchaValue) || captchaValue !== regCaptchaSolution) {
      showAuthMessage("Bot Verification Failed: Please solve the security math check correctly.");
      refreshRegCaptcha();
      return;
    }
    if (password.length < 6) {
      showAuthMessage("Password must have at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      showAuthMessage("Passwords do not match.");
      return;
    }

    try {
      showAuthMessage("Creating verified NBA Member profile...", true);
      let createdUser = null;
      if (useLive && firebaseAuth) {
        const userCred = await createUserWithEmailAndPassword(firebaseAuth, email, password);
        await updateProfile(userCred.user, { displayName });
        createdUser = userCred.user;
        try {
          await sendEmailVerification(userCred.user);
          showAuthMessage(`Account verified & created! Verification link sent to ${email}.`, true);
        } catch {
          showAuthMessage(`Account verified & created! Welcome to NBA Hub.`, true);
        }
      } else {
        const cred = await SandboxAuth.register(displayName, email, password);
        createdUser = cred.user;
        showAuthMessage(`Account created & safety verified! Welcome, ${displayName}!`, true);
      }

      if (createdUser) {
        saveUserProfileMeta(createdUser.uid, {
          ageVerified: true,
          safetyVerified: true,
          favoriteTeam: "All-NBA / League Fan"
        });
      }
      if (regPasswordInput) regPasswordInput.value = "";
      if (regConfirmPasswordInput) regConfirmPasswordInput.value = "";
      refreshRegCaptcha();
    } catch (error) {
      const errCode = error?.code || "";
      const errMsg = error?.message || "";
      const isAlreadyInUse = errCode === "auth/email-already-in-use"
        || errMsg.toLowerCase().includes("already registered")
        || errMsg.toLowerCase().includes("already-in-use");
      const isKeyError = errMsg.toLowerCase().includes("api-key");

      if (isAlreadyInUse) {
        showAuthMessage(
          "⚠️ This email address is already registered to an NBA Hub member account.",
          false,
          false,
          {
            id: "quickSwitchToSignInFromRegBtn",
            label: "🔑 Sign In Instead",
            onClick: () => {
              clearAuthMessage();
              if (registerForm) registerForm.style.display = "none";
              if (loginForm) loginForm.style.display = "block";
              if (usernameInput) usernameInput.value = email;
              if (passwordInput) {
                passwordInput.value = "";
                passwordInput.focus();
              }
              showAuthMessage(`Please enter your password for ${email} to sign in.`, true);
            }
          }
        );
      } else {
        showAuthMessage(getFirebaseErrorMessage(error), false, isKeyError);
      }
      refreshRegCaptcha();
    }
  });

  document.getElementById("forgotPasswordBtn")?.addEventListener("click", async (e) => {
    e.preventDefault();
    clearAuthMessage();
    const email = usernameInput?.value.trim();
    if (!email) {
      showAuthMessage("Please enter your email in the field above to receive a password reset link.");
      return;
    }
    try {
      if (useLive && firebaseAuth) {
        await sendPasswordResetEmail(firebaseAuth, email);
        showAuthMessage(`Password reset link dispatched to ${email}. Check your inbox.`, true);
      } else {
        await SandboxAuth.resetPassword(email);
        showAuthMessage(`Demo password reset sent! (Password unchanged in demo)`, true);
      }
    } catch (error) {
      showAuthMessage(getFirebaseErrorMessage(error), false);
    }
  });

  document.getElementById("signOutBtn")?.addEventListener("click", async (e) => {
    e.preventDefault();
    clearAuthMessage();
    try {
      if (useLive && firebaseAuth) await signOut(firebaseAuth);
      else await SandboxAuth.signOut();
      showAuthMessage("Successfully signed out.", true);
    } catch (error) {
      showAuthMessage(getFirebaseErrorMessage(error), false);
    }
  });

  document.getElementById("resendVerificationBtn")?.addEventListener("click", async (e) => {
    e.preventDefault();
    clearAuthMessage();
    if (useLive && firebaseAuth) {
      const user = firebaseAuth.currentUser;
      if (!user) return showAuthMessage("Please sign in first.");
      if (user.emailVerified) return showAuthMessage("Email is already verified!", true);
      try {
        await sendEmailVerification(user);
        showAuthMessage(`Verification email sent again to ${user.email}!`, true);
      } catch (err) {
        showAuthMessage(getFirebaseErrorMessage(err), false);
      }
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
    const isHidden = editProfileForm.style.display === "none";
    if (isHidden) {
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
    } else {
      editProfileForm.style.display = "none";
    }
  });

  cancelEditProfileBtn?.addEventListener("click", () => {
    if (editProfileForm) editProfileForm.style.display = "none";
  });

  avatarUploadInput?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please choose an image file (PNG, JPG, WebP, GIF).");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target.result;
      if (editPhotoUrl) editPhotoUrl.value = dataUrl;
      const avatarEl = document.getElementById("profileAvatar");
      if (avatarEl) {
        const img = document.createElement("img");
        img.src = dataUrl;
        img.alt = "Preview";
        avatarEl.replaceChildren(img);
      }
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
      if (profileUpdateMsg) {
        profileUpdateMsg.style.display = "block";
        profileUpdateMsg.className = "auth-feedback error";
        profileUpdateMsg.textContent = "Display name cannot be empty.";
      }
      return;
    }

    const favTeam = editFavTeam?.value || "All-NBA / League Fan";
    const photoURL = editPhotoUrl?.value.trim() || "";
    const bio = editBio?.value.trim() || "";

    try {
      if (profileUpdateMsg) {
        profileUpdateMsg.style.display = "block";
        profileUpdateMsg.className = "auth-feedback";
        profileUpdateMsg.style.color = "#00d9ff";
        profileUpdateMsg.textContent = "Saving profile changes...";
      }

      saveUserProfileMeta(currentUser.uid, { favoriteTeam: favTeam, bio, photoURL });

      if (useLive && firebaseAuth?.currentUser) {
        await updateProfile(firebaseAuth.currentUser, {
          displayName: newName,
          photoURL: photoURL || null
        });
        handleAuthChange(firebaseAuth.currentUser);
      } else {
        await SandboxAuth.updateProfile({ displayName: newName, photoURL: photoURL || null });
        handleAuthChange(SandboxAuth.getCurrentUser());
      }

      if (profileUpdateMsg) {
        profileUpdateMsg.className = "auth-feedback success";
        profileUpdateMsg.textContent = "✓ Profile updated successfully! Changes saved.";
      }
      setTimeout(() => {
        if (editProfileForm) editProfileForm.style.display = "none";
      }, 1400);
    } catch (err) {
      if (profileUpdateMsg) {
        profileUpdateMsg.className = "auth-feedback error";
        profileUpdateMsg.textContent = "Failed to update profile: " + (err.message || err);
      }
    }
  });

  const handleAuthChange = async (user) => {
    updateOnlinePresence(user);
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
    const sendChatBtn = document.getElementById("sendChatBtn");
    const assistantAccessStatus = document.getElementById("assistantAccessStatus");
    const assistantEngineBadge = document.getElementById("assistantEngineBadge");
    const canUseCloudAI = useLive && !!user;

    if (assistantAccessStatus) {
      assistantAccessStatus.textContent = canUseCloudAI
        ? "Cloud AI + Fusion Hybrid Ready — ask anything!"
        : "Fusion Hybrid AI Ready (works in Guest, Demo & Offline modes) — ask anything!";
    }
    if (assistantEngineBadge) {
      assistantEngineBadge.textContent = canUseCloudAI ? "Cloud + Hybrid" : "Fusion Hybrid";
    }

    if (user) {
      updateMemberCount(user, useLive);
      if (loginForm) loginForm.style.display = "none";
      if (registerForm) registerForm.style.display = "none";
      if (profileCard) profileCard.style.display = "block";

      const userNameEl = document.getElementById("userName");
      const userEmailEl = document.getElementById("userEmail");
      const profileAvatar = document.getElementById("profileAvatar");
      const userFavTeamBadge = document.getElementById("userFavTeamBadge");
      const userBioText = document.getElementById("userBioText");
      const memberPresenceBadge = document.getElementById("memberPresenceBadge");
      const emailVerificationStatus = document.getElementById("emailVerificationStatus");
      const resendBtn = document.getElementById("resendVerificationBtn");

      const meta = getUserProfileMeta(user.uid);
      const nameToDisplay = user.displayName || user.email?.split("@")[0] || "NBA Member";
      const favTeam = meta.favoriteTeam || "All-NBA / League Fan";
      const bio = meta.bio || "Official NBA Fan & League Member";
      const photo = user.photoURL || meta.photoURL;

      if (userNameEl) userNameEl.textContent = nameToDisplay;
      if (userEmailEl) userEmailEl.textContent = user.email || "";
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
          const img = document.createElement("img");
          img.src = photo;
          img.alt = nameToDisplay;
          profileAvatar.appendChild(img);
        } else if (photo && photo.length <= 4) {
          profileAvatar.textContent = photo;
        } else {
          profileAvatar.textContent = nameToDisplay.charAt(0).toUpperCase();
        }
      }

      if (emailVerificationStatus) {
        if (user.emailVerified) {
          emailVerificationStatus.className = "verification-tag verified";
          emailVerificationStatus.innerHTML = "✓ Email Officially Verified";
        } else {
          emailVerificationStatus.className = "verification-tag unverified";
          emailVerificationStatus.innerHTML = "⚠ Email Pending Verification";
        }
      }

      if (resendBtn) {
        resendBtn.style.display = user.emailVerified ? "none" : "inline-flex";
        resendBtn.textContent = useLive ? "✉️ Resend Verification Email" : "✓ Mark Verified (Demo)";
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
      if (isDev) {
        updateAdminStats();
        renderAdminReports();
      }

      if (chatAuthPrompt) chatAuthPrompt.style.display = "none";
      if (chatInput) {
        chatInput.disabled = false;
        chatInput.placeholder = "Type a live chat message (e.g. 'Curry from half-court!')...";
      }
      if (sendChatBtn) sendChatBtn.disabled = false;

      if (authStatusBadge) {
        authStatusBadge.textContent = isDev ? "👑 Dev Admin" : "● Authenticated";
        authStatusBadge.style.color = isDev ? "#ffd700" : "#4ade80";
        authStatusBadge.style.borderColor = isDev ? "#ffd700" : "#4ade80";
      }
    } else {
      updateMemberCount(null, useLive);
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
      if (chatInput) {
        chatInput.disabled = true;
        chatInput.placeholder = "Please sign in above to join and send messages...";
      }
      if (sendChatBtn) sendChatBtn.disabled = true;

      if (authStatusBadge) {
        authStatusBadge.textContent = "○ Guest Mode";
        authStatusBadge.style.color = "#9aa3be";
        authStatusBadge.style.borderColor = "#2b2f5c";
      }
    }

    renderCommunityPosts();
    syncLiveChatSubscription(user);
    renderChatMessages();
  };

  if (useLive && firebaseAuth) {
    onAuthStateChanged(firebaseAuth, handleAuthChange);
  } else {
    SandboxAuth.onAuthStateChanged(handleAuthChange);
  }

  document.addEventListener("visibilitychange", async () => {
    if (!document.hidden && useLive && firebaseAuth?.currentUser) {
      try {
        await firebaseAuth.currentUser.reload();
        handleAuthChange(firebaseAuth.currentUser);
      } catch (e) {
        console.warn("Could not reload Firebase user:", e);
      }
    }
  });
}

/* -----------------------------------------------------
 * 10. FIREBASE CONFIG MODAL
 * ----------------------------------------------------- */
export function setupConfigModal() {
  const modal = document.getElementById("firebaseConfigModal");
  const openBtn = document.getElementById("openConfigBtn");
  const closeBtn = document.getElementById("closeConfigBtn");
  const saveBtn = document.getElementById("saveConfigBtn");
  const switchToDemoBtn = document.getElementById("switchToDemoBtn");
  const configTextarea = document.getElementById("configJsonInput");
  const copyButtons = modal?.querySelectorAll("[data-copy-command]");

  if (!modal || !openBtn) return;

  copyButtons?.forEach((button) => {
    button.addEventListener("click", async () => {
      const command = button.dataset.copyCommand;
      if (!command) return;
      try {
        await navigator.clipboard.writeText(command);
        button.title = "Copied";
        button.setAttribute("aria-label", "Command copied");
        button.querySelector("span").textContent = "✓";
        window.setTimeout(() => {
          button.title = "Copy command";
          button.setAttribute("aria-label", `Copy ${command} command`);
          button.querySelector("span").textContent = "▣";
        }, 1400);
      } catch {
        alert(`Copy this command: ${command}`);
      }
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
    setAuthMode("demo");
    alert("Switched to Instant Sandbox Mode!");
    window.location.reload();
  });

  saveBtn?.addEventListener("click", () => {
    const val = configTextarea?.value.trim() || "";
    if (!val) return alert("Please paste your Firebase configuration JSON.");
    try {
      const parsed = JSON.parse(val);
      if (!parsed.apiKey || parsed.apiKey.includes("Dummy") || parsed.apiKey.includes("YOUR_")) {
        return alert("Please provide a real Firebase API key (starts with 'AIzaSy...').");
      }
      saveFirebaseConfig(parsed);
      alert("Firebase web config saved for this browser.");
      window.location.reload();
    } catch (err) {
      alert("Invalid JSON format: " + err.message);
    }
  });
}

/* -----------------------------------------------------
 * 11. JSON DATA & CONFIGURATION MANAGER
 * ----------------------------------------------------- */
export function setupJsonManager() {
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
    try {
      previewPre.textContent = typeof data === "string" ? data : JSON.stringify(data, null, 2);
    } catch {
      previewPre.textContent = String(data);
    }
  }

  function applyParsedJson(data) {
    setPreview(data);

    if (data.apiKey || data.projectId) {
      if (!data.apiKey || data.apiKey.includes("YOUR_") || data.apiKey.includes("Dummy")) {
        showJsonStatus("Detected Firebase Config with placeholder apiKey. Paste your real Firebase API key to connect live.", false);
      } else {
        saveFirebaseConfig(data);
        showJsonStatus("Firebase Configuration saved! Refreshing to activate Live Firebase...", true);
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
    if (!file.name.endsWith(".json")) {
      showJsonStatus("Please select a valid .json file.", false);
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (textInput) textInput.value = JSON.stringify(parsed, null, 2);
        applyParsedJson(parsed);
      } catch (err) {
        showJsonStatus("Failed to parse JSON file: " + err.message, false);
      }
    };
    reader.onerror = () => showJsonStatus("Error reading the selected file.", false);
    reader.readAsText(file);
  });

  loadBtn?.addEventListener("click", () => {
    const raw = textInput?.value.trim();
    if (!raw) return showJsonStatus("Please paste JSON text or select a .json file first.", false);
    try {
      applyParsedJson(JSON.parse(raw));
    } catch (err) {
      showJsonStatus("Invalid JSON syntax: " + err.message, false);
    }
  });

  sampleFirebaseBtn?.addEventListener("click", () => {
    const fallbackConfig = {
      apiKey: "AIzaSyYOUR_REAL_API_KEY_HERE",
      authDomain: "nba-hub-2026.firebaseapp.com",
      projectId: "nba-hub-2026",
      storageBucket: "nba-hub-2026.appspot.com",
      messagingSenderId: "123456789012",
      appId: "1:123456789012:web:abcdef123456789"
    };
    if (textInput) textInput.value = JSON.stringify(fallbackConfig, null, 2);
    setPreview(fallbackConfig);
    showJsonStatus("Loaded sample Firebase Config schema into editor.", true);
  });

  sampleNbaBtn?.addEventListener("click", () => {
    const sampleNba = {
      todayNews: translations.en.todayNews,
      players: translations.en.players.slice(0, 10),
      teams: translations.en.teams.slice(0, 10)
    };
    if (textInput) textInput.value = JSON.stringify(sampleNba, null, 2);
    applyParsedJson(sampleNba);
  });
}

/* -----------------------------------------------------
 * 11.5. NICKNAMES, HONORARY TITLES, REPORTS & BANS
 * ----------------------------------------------------- */
var NICKNAMES_STORAGE_KEY = "nba_assigned_nicknames_v2";
var BANNED_USERS_STORAGE_KEY = "nba_banned_users_v2";
var REPORT_STORAGE_KEY = "nba_hub_member_reports_v1";

var DEFAULT_NICKNAMES = {
  "curryfan@dubnation.com": { nickname: "The Chef", badge: "🎯 Splash King", assignedBy: DEV_ADMIN_EMAIL, date: "Nov 6, 2026" },
  "marcus@bostonfan.com": { nickname: "Shamrock Defender", badge: "☘️ Banner 18", assignedBy: DEV_ADMIN_EMAIL, date: "Nov 6, 2026" },
  "jordan@nbafan.com": { nickname: "Air Heir", badge: "🏆 Hall of Fame", assignedBy: DEV_ADMIN_EMAIL, date: "Nov 6, 2026" }
};

var DEFAULT_BANNED_USERS = {
  "troll@spambot.net": { email: "troll@spambot.net", reason: "Automated Bot / Spam Messages", bannedAt: "Nov 6, 2026", bannedBy: DEV_ADMIN_EMAIL }
};

export function getAssignedNicknames() {
  try {
    const raw = localStorage.getItem(NICKNAMES_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(NICKNAMES_STORAGE_KEY, JSON.stringify(DEFAULT_NICKNAMES));
      return { ...DEFAULT_NICKNAMES };
    }
    return JSON.parse(raw);
  } catch {
    return { ...DEFAULT_NICKNAMES };
  }
}

export function saveAssignedNicknames(nicknames) {
  localStorage.setItem(NICKNAMES_STORAGE_KEY, JSON.stringify(nicknames));
}

export function getUserNicknameData(emailOrName) {
  if (!emailOrName) return null;
  const list = getAssignedNicknames();
  return list[String(emailOrName).toLowerCase().trim()] || null;
}

export function getBannedUsers() {
  try {
    const raw = localStorage.getItem(BANNED_USERS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(BANNED_USERS_STORAGE_KEY, JSON.stringify(DEFAULT_BANNED_USERS));
      return { ...DEFAULT_BANNED_USERS };
    }
    return JSON.parse(raw);
  } catch {
    return { ...DEFAULT_BANNED_USERS };
  }
}

export function saveBannedUsers(bannedMap) {
  localStorage.setItem(BANNED_USERS_STORAGE_KEY, JSON.stringify(bannedMap));
}

export function getMemberReports() {
  try {
    const reports = JSON.parse(localStorage.getItem(REPORT_STORAGE_KEY) || "[]");
    return Array.isArray(reports) ? reports : [];
  } catch {
    return [];
  }
}

function saveMemberReports(reports) {
  localStorage.setItem(REPORT_STORAGE_KEY, JSON.stringify(reports));
}

function getReportTarget(type, id, parentId) {
  if (type === "post") {
    const post = getCommunityPosts().find(item => item.id === id);
    return post ? { email: post.authorEmail, name: post.authorName, text: `${post.title}: ${post.content}` } : null;
  }
  if (type === "comment") {
    const post = getCommunityPosts().find(item => item.id === parentId);
    const comment = post?.comments?.find(item => item.id === id);
    return comment ? { email: comment.authorEmail, name: comment.authorName, text: comment.text } : null;
  }
  if (type === "chat") {
    const message = getChatMessages().find(item => item.id === id);
    return message ? { email: message.email, name: message.authorName, text: message.text || "[image attachment]" } : null;
  }
  return null;
}

export function submitMemberReport(type, id, parentId = "") {
  const currentUser = getActiveUser();
  if (!currentUser) return alert("Please sign in before submitting a report.");
  if (isUserBanned(currentUser.email) || isUserBanned(currentUser.uid)) return alert("Suspended accounts cannot submit reports.");

  const target = getReportTarget(type, id, parentId);
  if (!target?.email) return alert("This content is no longer available to report.");
  if (target.email.toLowerCase() === String(currentUser.email || "").toLowerCase()) return alert("You cannot report your own content.");

  const reason = prompt("Why are you reporting this content? Please describe the concern:", "Harassment or abusive content");
  if (!reason || !reason.trim()) return;
  const reports = getMemberReports();
  const reporterId = currentUser.uid || currentUser.email;
  if (reports.some(r => r.contentType === type && r.contentId === id && r.parentId === parentId && r.reporterId === reporterId && r.status === "open")) {
    return alert("You have already reported this content.");
  }

  reports.unshift({
    id: `report_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    contentType: type,
    contentId: id,
    parentId,
    targetEmail: target.email,
    targetName: target.name || "NBA Fan",
    content: String(target.text || "").slice(0, 500),
    reason: reason.trim().slice(0, 500),
    reporterId,
    reporterName: currentUser.displayName || currentUser.email || "Member",
    createdAt: new Date().toLocaleString(),
    status: "open"
  });
  saveMemberReports(reports.slice(0, 500));
  alert("Report saved in this browser.");
  renderAdminReports();
}

export function isUserBanned(emailOrUid) {
  if (!emailOrUid) return false;
  const clean = String(emailOrUid).toLowerCase().trim();
  if (clean === DEV_ADMIN_EMAIL.toLowerCase()) return false;
  return !!getBannedUsers()[clean];
}

export function banUser(targetEmail, reason = "Community guidelines violation") {
  const currentUser = getActiveUser();
  if (!isDevAdmin(currentUser)) {
    alert("Permission Denied: Only the Developer Admin can ban members.");
    return false;
  }
  const clean = String(targetEmail).toLowerCase().trim();
  if (!clean) return alert("Please specify a valid member email or user ID."), false;
  if (clean === DEV_ADMIN_EMAIL.toLowerCase()) return alert("Lead Developer Admin cannot be banned!"), false;

  const banned = getBannedUsers();
  banned[clean] = {
    email: clean,
    reason,
    bannedAt: new Date().toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" }),
    bannedBy: DEV_ADMIN_EMAIL
  };
  saveBannedUsers(banned);
  renderBannedUsersList();
  renderCommunityPosts();
  renderChatMessages();

  if (currentUser && (currentUser.email?.toLowerCase() === clean || currentUser.uid === clean)) {
    if (getAuthMode() === "firebase" && liveFirebaseAvailable && firebaseAuth) signOut(firebaseAuth);
    else SandboxAuth.signOut();
  }
  return true;
}

export function unbanUser(targetEmail) {
  if (!isDevAdmin(getActiveUser())) return alert("Permission Denied: Only Developer Admin can unban members."), false;
  const clean = String(targetEmail).toLowerCase().trim();
  const banned = getBannedUsers();
  delete banned[clean];
  saveBannedUsers(banned);
  renderBannedUsersList();
  renderCommunityPosts();
  renderChatMessages();
  return true;
}

export function renderUserBadgeAndNickname(email, rawName) {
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
var CHAT_STORAGE_KEY = "nba_hub_live_chat_v3";
let liveChatMessages = [];
let unsubscribeChatMessages = null;
let chatSubscriptionUserId = null;
let cloudChatConnected = false;

function isCloudChatEnabled() {
  return getAuthMode() === "firebase" && liveFirebaseAvailable && !!firestoreDb;
}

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
    unsubscribeChatMessages = null;
    chatSubscriptionUserId = null;
    cloudChatConnected = false;
    liveChatMessages = [];
    setChatConnectionStatus(
      isCloudChatEnabled() ? "Sign in with Firebase to join the shared live chat." : "Sandbox Local Chat Active (sign in with Firebase for cloud sync)."
    );
    renderChatMessages();
    updateAdminStats();
    return;
  }

  if (chatSubscriptionUserId === user.uid && unsubscribeChatMessages) return;
  if (unsubscribeChatMessages) unsubscribeChatMessages();
  chatSubscriptionUserId = user.uid;
  cloudChatConnected = false;
  liveChatMessages = [];
  setChatConnectionStatus("Connecting to the shared live chat...");

  const messagesQuery = query(collection(firestoreDb, "chatMessages"), orderBy("createdAt", "desc"), limit(150));
  unsubscribeChatMessages = onSnapshot(messagesQuery, (snapshot) => {
    liveChatMessages = snapshot.docs
      .map((messageDoc) => {
        const data = messageDoc.data();
        return {
          ...data,
          id: messageDoc.id,
          timestamp: data.timestamp || data.createdAt?.toDate?.().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) || ""
        };
      })
      .reverse();
    cloudChatConnected = true;
    setChatConnectionStatus("Connected — messages sync live across devices.", "connected");
    renderChatMessages();
    updateAdminStats();
  }, (error) => {
    cloudChatConnected = true;
    unsubscribeChatMessages = null;
    chatSubscriptionUserId = null;
    setChatConnectionStatus(`Live chat unavailable: ${error.message}`, "error");
    renderChatMessages();
  });
}

var DEFAULT_CHAT_MESSAGES = [
  {
    id: "msg_1",
    authorName: "Marcus (Celtics Fan)",
    email: "marcus@bostonfan.com",
    avatar: "☘️",
    favTeam: "Boston Celtics",
    text: "Welcome to NBA Hub Live Chat! Merry Christmas & Happy Hoops! Who has the best perimeter defense this season?",
    image: null,
    timestamp: "10:14 AM",
    isDev: false
  },
  {
    id: "msg_2",
    authorName: "Lead Developer (Madusha)",
    email: DEV_ADMIN_EMAIL,
    avatar: "👑",
    favTeam: "All-NBA / League Fan",
    text: "Official NBA Hub Courtside Chat is live! Share GIFs, images, and friendly hoops talk! 🎄🏀🔥",
    image: null,
    timestamp: "10:15 AM",
    isDev: true
  },
  {
    id: "msg_3",
    authorName: "StephCurry30",
    email: "curryfan@dubnation.com",
    avatar: "⚡",
    favTeam: "Golden State Warriors",
    text: "Chase Center is electric tonight! 🏀",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=600&q=80",
    timestamp: "10:18 AM",
    isDev: false
  }
];

export function getChatMessages() {
  if (isCloudChatEnabled() && firebaseAuth?.currentUser) return liveChatMessages;
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(DEFAULT_CHAT_MESSAGES));
      return DEFAULT_CHAT_MESSAGES;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_CHAT_MESSAGES;
  }
}

export function saveChatMessages(messages) {
  localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
}

let activeChatAttachedImage = null;

export function renderChatMessages() {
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
    const avatarHtml = (/^https:\/\//i.test(avatarVal) || /^data:image\//i.test(avatarVal))
      ? `<img src="${escapeHtml(avatarVal)}" alt="" />`
      : escapeHtml(avatarVal);

    const quickNickBtn = (isDev && msg.email && msg.email.toLowerCase() !== DEV_ADMIN_EMAIL.toLowerCase())
      ? `<button class="dev-quick-chat-nick-btn" data-email="${escapeHtml(msg.email)}" data-name="${escapeHtml(msg.authorName)}" style="background:rgba(255,215,0,0.15); border:1px solid rgba(255,215,0,0.4); color:#ffd700; font-size:10px; padding:1px 5px; border-radius:4px; cursor:pointer;" title="Bestow honorary nickname">🏷️</button>`
      : "";
    const quickBanBtn = (isDev && msg.email && msg.email.toLowerCase() !== DEV_ADMIN_EMAIL.toLowerCase())
      ? `<button class="dev-quick-chat-ban-btn" data-email="${escapeHtml(msg.email)}" style="background:rgba(239,68,68,0.15); border:1px solid rgba(239,68,68,0.4); color:#f87171; font-size:10px; padding:1px 5px; border-radius:4px; cursor:pointer;" title="Ban member">🚫</button>`
      : "";

    return `
      <div class="chat-msg-row" data-id="${escapeHtml(msg.id)}">
        <div class="chat-msg-avatar">${avatarHtml}</div>
        <div class="chat-msg-bubble">
          <div class="chat-msg-meta">
            ${authorHtml}
            ${devTag}
            <span style="font-size:10px; background:rgba(0,217,255,0.1); color:#38bdf8; padding:1px 5px; border-radius:3px;">${escapeHtml(msg.favTeam || "NBA Fan")}</span>
            <span style="color:#94a3b8; font-size:10px;">${escapeHtml(msg.timestamp || "")}</span>
            ${quickNickBtn}
            ${quickBanBtn}
            ${currentUser && !isOwner && msg.email ? `<button type="button" class="report-chat-btn" data-id="${escapeHtml(msg.id)}" style="background:none; border:1px solid #facc15; color:#facc15; border-radius:4px; cursor:pointer; font-size:10px; padding:1px 5px;" title="Report message">🚩 Report</button>` : ""}
            ${canDelete ? `<button class="delete-chat-btn" data-id="${escapeHtml(msg.id)}" style="background:none; border:none; color:#f87171; cursor:pointer; font-size:11px; padding:0 4px;" title="Delete message">✕</button>` : ""}
          </div>
          <div class="chat-msg-text">${escapeHtml(msg.text)}</div>
          ${imageHtml}
        </div>
      </div>`;
  }).join("");

  container.querySelectorAll(".report-chat-btn").forEach(btn => {
    btn.addEventListener("click", () => submitMemberReport("chat", btn.getAttribute("data-id")));
  });
  container.querySelectorAll(".delete-chat-btn").forEach(btn => {
    btn.addEventListener("click", () => deleteChatMessage(btn.getAttribute("data-id")));
  });
  container.querySelectorAll(".dev-quick-chat-nick-btn").forEach(btn => {
    btn.addEventListener("click", () => openQuickNicknamePrompt(btn.getAttribute("data-email"), btn.getAttribute("data-name")));
  });
  container.querySelectorAll(".dev-quick-chat-ban-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetEmail = btn.getAttribute("data-email");
      if (!targetEmail) return;
      const reason = prompt(`Developer Admin: Impose ban on "${targetEmail}"? Enter reason:`, "Zero Harassment Policy Violation");
      if (reason && banUser(targetEmail, reason)) alert(`Banned ${targetEmail}.`);
    });
  });

  container.scrollTop = container.scrollHeight;
}

export async function sendChatMessage(text, imageUrl = null) {
  const currentUser = getActiveUser();
  if (!currentUser) return alert("Please sign in above to send a chat message!");
  if (isUserBanned(currentUser.email) || isUserBanned(currentUser.uid)) {
    return alert("🚫 Access Suspended: Your account is restricted from sending live chat messages.");
  }

  const clean = text.trim();
  if (!clean && !imageUrl) return;

  const meta = getUserProfileMeta(currentUser.uid);
  const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const rawAvatar = meta.photoURL && meta.photoURL.length <= 4
    ? meta.photoURL
    : (currentUser.displayName?.charAt(0) || "🏀");

  const newMsg = {
    userId: currentUser.uid,
    authorName: String(currentUser.displayName || currentUser.email || "NBA Fan").split("@")[0].slice(0, 60),
    email: currentUser.email || "",
    avatar: String(rawAvatar).slice(0, 100),
    favTeam: (meta.favoriteTeam || "All-NBA / League Fan").slice(0, 80),
    text: (clean || (imageUrl ? "Shared an image 🏀" : "")).slice(0, 300),
    image: imageUrl || null,
    timestamp: timeStr,
    isDev: isDevAdmin(currentUser)
  };

  if (isCloudChatEnabled()) {
    try {
      if (imageUrl?.startsWith("data:")) {
        if (!firebaseStorage) {
          throw new Error("Firebase Storage is not configured. Add storageBucket to your Firebase config to upload images.");
        }
        const imageBlob = await fetch(imageUrl).then((response) => response.blob());
        const imagePath = `chat-images/${currentUser.uid}/${Date.now()}-${Math.random().toString(36).slice(2)}`;
        const imageRef = storageRef(firebaseStorage, imagePath);
        const uploadedImage = await uploadBytes(imageRef, imageBlob, { contentType: imageBlob.type });
        newMsg.image = await getDownloadURL(uploadedImage.ref);
      }
      await addDoc(collection(firestoreDb, "chatMessages"), { ...newMsg, createdAt: serverTimestamp() });
      return true;
    } catch (error) {
      alert(`Could not send message: ${error.message}`);
      return false;
    }
  }

  newMsg.id = "msg_" + Date.now();
  const messages = getChatMessages();
  messages.push(newMsg);
  if (messages.length > 150) messages.shift();
  saveChatMessages(messages);
  renderChatMessages();
  updateAdminStats();
  return true;
}

export async function deleteChatMessage(msgId) {
  if (isCloudChatEnabled()) {
    const message = liveChatMessages.find((item) => item.id === msgId);
    const currentUser = firebaseAuth?.currentUser;
    if (!message || !currentUser || (message.userId !== currentUser.uid && !isDevAdmin(currentUser))) {
      return alert("You can only delete your own messages.");
    }
    try {
      await deleteDoc(doc(firestoreDb, "chatMessages", msgId));
    } catch (error) {
      alert(`Could not delete message: ${error.message}`);
    }
    return;
  }
  saveChatMessages(getChatMessages().filter(m => m.id !== msgId));
  renderChatMessages();
  updateAdminStats();
}

export async function clearChatMessages() {
  if (isCloudChatEnabled()) {
    if (!isDevAdmin(firebaseAuth?.currentUser)) return alert("Only the Developer Admin can clear the shared chat.");
    try {
      const snapshot = await getDocs(collection(firestoreDb, "chatMessages"));
      for (let offset = 0; offset < snapshot.docs.length; offset += 450) {
        const batch = writeBatch(firestoreDb);
        snapshot.docs.slice(offset, offset + 450).forEach((messageDoc) => batch.delete(messageDoc.ref));
        await batch.commit();
      }
    } catch (error) {
      alert(`Could not clear chat: ${error.message}`);
    }
    return;
  }
  saveChatMessages([]);
  renderChatMessages();
  updateAdminStats();
}

export function setupLiveChat() {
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
      if (url) {
        previewImg.src = url;
        if (previewLabel) previewLabel.textContent = label;
        previewBox.style.display = "flex";
      } else {
        previewBox.style.display = "none";
        previewImg.src = "";
        if (imageUploadInput) imageUploadInput.value = "";
      }
    }
  }

  toggleGifBtn?.addEventListener("click", () => {
    if (gifDrawer) gifDrawer.style.display = gifDrawer.style.display === "none" ? "block" : "none";
  });
  closeGifDrawerBtn?.addEventListener("click", () => { if (gifDrawer) gifDrawer.style.display = "none"; });

  document.querySelectorAll("#chatGifDrawer .gif-item").forEach(item => {
    item.addEventListener("click", () => {
      const gifUrl = item.getAttribute("data-gif");
      const title = item.getAttribute("data-title") || "Basketball Reaction GIF";
      if (gifUrl) {
        setChatAttachedImage(gifUrl, `🎞️ ${title}`);
        if (gifDrawer) gifDrawer.style.display = "none";
        input?.focus();
      }
    });
  });

  triggerImageBtn?.addEventListener("click", () => imageUploadInput?.click());
  imageUploadInput?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) return alert("Image is too large. Please select an image under 4MB.");
    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      if (loadEvent.target?.result) {
        setChatAttachedImage(loadEvent.target.result, `📷 Uploaded: ${file.name}`);
        input?.focus();
      }
    };
    reader.readAsDataURL(file);
  });
  removePreviewBtn?.addEventListener("click", () => setChatAttachedImage(null));

  async function handleSend() {
    if (input) {
      const sent = await sendChatMessage(input.value, activeChatAttachedImage);
      if (sent) {
        input.value = "";
        setChatAttachedImage(null);
      }
    }
  }

  sendBtn?.addEventListener("click", handleSend);
  input?.addEventListener("keydown", (e) => { if (e.key === "Enter") handleSend(); });

  document.querySelectorAll(".chat-quick-emoji").forEach(btn => {
    if (btn.id === "toggleGifPickerBtn" || btn.id === "triggerChatImageBtn") return;
    btn.addEventListener("click", () => {
      const emoji = btn.getAttribute("data-emoji");
      if (input && emoji) {
        input.value = (input.value ? input.value + " " : "") + emoji;
        input.focus();
      }
    });
  });

  clearBtn?.addEventListener("click", () => {
    if (confirm("Developer Admin: Clear all chat messages for all users?")) clearChatMessages();
  });

  window.addEventListener("storage", (e) => {
    if (e.key === REPORT_STORAGE_KEY) renderAdminReports();
    if (e.key === CHAT_STORAGE_KEY) renderChatMessages();
    if (e.key === POSTS_STORAGE_KEY) renderCommunityPosts();
    if (e.key === NICKNAMES_STORAGE_KEY) {
      renderCommunityPosts();
      renderChatMessages();
      renderAssignedNicknamesList();
    }
    if (e.key === BANNED_USERS_STORAGE_KEY) {
      renderBannedUsersList();
      renderCommunityPosts();
      renderChatMessages();
    }
  });

  renderChatMessages();
  syncLiveChatSubscription(firebaseAuth?.currentUser || null);
}

/* -----------------------------------------------------
 * 13. FAN COMMUNITY: POSTS, QUESTIONS, LIKES & DISLIKES
 * ----------------------------------------------------- */
var POSTS_STORAGE_KEY = "nba_hub_community_posts_v3";
var FEEDBACK_STORAGE_KEY = "nba_hub_feedback_v1";
var viewedPostIdsThisPage = new Set();

var DEFAULT_POSTS = [
  {
    id: "post_1",
    type: "question",
    title: "Who is your mid-season 2026 NBA MVP favorite?",
    content: "With Nikola Jokić averaging nearly a triple-double, Luka Dončić leading the league in clutch scoring, and Shai Gilgeous-Alexander dominating two-way play in OKC, who has the strongest case for 2026 Kia NBA MVP?",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80",
    authorName: "Jordan Fan",
    authorEmail: "jordan@nbafan.com",
    authorTeam: "Chicago Bulls",
    authorAvatar: "🏆",
    timestamp: "Nov 6, 2026",
    likes: 34,
    dislikes: 2,
    userVotes: { "curryfan@dubnation.com": "like", "marcus@bostonfan.com": "like" },
    comments: [
      { id: "c_1", authorName: "DenverHoops", authorEmail: "denver@hoops.com", authorTeam: "Denver Nuggets", authorAvatar: "⭐", text: "Jokic's offensive efficiency and team net rating are historically untouchable right now.", timestamp: "Nov 6, 2026" },
      { id: "c_2", authorName: "DallasMagic", authorEmail: "dallas@fan.com", authorTeam: "Dallas Mavericks", authorAvatar: "🔥", text: "Luka's 40-point streak this month has to count for something big in the race!", timestamp: "Nov 6, 2026" }
    ]
  },
  {
    id: "post_2",
    type: "debate",
    title: "Can the Boston Celtics repeat as NBA Champions in 2026?",
    content: "Boston has retained their historic core with Jayson Tatum and Jaylen Brown, but the Western Conference is more competitive than ever. Will health or perimeter defense determine the 2026 Larry O'Brien Trophy?",
    image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=1200&q=80",
    authorName: "CelticsPride",
    authorEmail: "marcus@bostonfan.com",
    authorTeam: "Boston Celtics",
    authorAvatar: "☘️",
    timestamp: "Nov 6, 2026",
    likes: 26,
    dislikes: 5,
    userVotes: { "marcus@bostonfan.com": "like" },
    comments: [
      { id: "c_3", authorName: "StephDub", authorEmail: "curryfan@dubnation.com", authorTeam: "Golden State Warriors", authorAvatar: "⚡", text: "Don't count out Golden State or Denver if they stay fully healthy in the playoffs.", timestamp: "Nov 6, 2026" }
    ]
  },
  {
    id: "post_3",
    type: "trade",
    title: "Trade Rumors: Contenders seeking elite rim protection before deadline",
    content: "Multiple playoff teams are actively inquiring for shot-blocking centers to counter dominant big men. Which contenders have the draft capital and contracts to pull off a blockbuster deal before February?",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
    authorName: "Lead Developer (Madusha)",
    authorEmail: DEV_ADMIN_EMAIL,
    authorTeam: "All-NBA / League Fan",
    authorAvatar: "👑",
    timestamp: "Nov 6, 2026",
    likes: 41,
    dislikes: 1,
    userVotes: { [DEV_ADMIN_EMAIL]: "like" },
    comments: []
  }
];

var DEFAULT_FEEDBACKS = [
  { id: "feedback_1", title: "Amazing Site!", content: "Love the real-time updates and the community chat. Keep up the great work!", rating: 5, authorName: "NBA Fan", authorEmail: "fan@nba.com", timestamp: "Nov 6, 2026" },
  { id: "feedback_2", title: "Needs More Stats", content: "Great design, but could use more detailed player stats and game analytics.", rating: 4, authorName: "Stats Lover", authorEmail: "stats@hoops.com", timestamp: "Nov 6, 2026" }
];

export function getCommunityPosts() {
  try {
    const raw = localStorage.getItem(POSTS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(DEFAULT_POSTS));
      return DEFAULT_POSTS;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_POSTS;
  }
}

export function saveCommunityPosts(posts) {
  localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
}

let currentFilter = "all";

export function renderCommunityPosts(filter = currentFilter) {
  currentFilter = filter;
  const container = document.getElementById("communityPostsList");
  if (!container) return;

  const allPosts = getCommunityPosts();
  const posts = filter === "all" ? allPosts : allPosts.filter(p => p.type === filter);
  let viewsUpdated = false;
  posts.forEach(post => {
    const viewKey = String(post.id);
    let hasViewed = viewedPostIdsThisPage.has(viewKey);
    try { hasViewed = hasViewed || sessionStorage.getItem(`nba_post_viewed_${viewKey}`) === "1"; } catch {}
    if (!hasViewed) {
      post.views = Math.max(0, Number(post.views) || 0) + 1;
      viewedPostIdsThisPage.add(viewKey);
      try { sessionStorage.setItem(`nba_post_viewed_${viewKey}`, "1"); } catch {}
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
      ? `<button type="button" class="dev-quick-nickname-btn" data-email="${escapeHtml(post.authorEmail)}" data-name="${escapeHtml(post.authorName)}" style="padding: 2px 7px; font-size: 11px; margin-left: 8px; background: rgba(255, 215, 0, 0.15); border: 1px solid rgba(255, 215, 0, 0.4); color: #ffd700; border-radius: 4px; cursor: pointer;">🏷️ Bestow Nickname</button>`
      : "";
    const quickBanBtn = (isDev && post.authorEmail && post.authorEmail.toLowerCase() !== DEV_ADMIN_EMAIL.toLowerCase())
      ? `<button type="button" class="dev-quick-post-ban-btn" data-email="${escapeHtml(post.authorEmail)}" style="padding: 2px 7px; font-size: 11px; margin-left: 6px; background: rgba(239, 68, 68, 0.15); border: 1px solid rgba(239, 68, 68, 0.4); color: #f87171; border-radius: 4px; cursor: pointer;">🚫 Ban</button>`
      : "";
    const userVote = (post.userVotes && (post.userVotes[currentUserId] || post.userVotes[currentUserEmail])) || null;

    const commentsListHtml = (post.comments || []).map(c => {
      const commentAuthorHtml = `<button type="button" class="profile-open-btn" data-postid="${escapeHtml(post.id)}" data-commentid="${escapeHtml(c.id)}" aria-label="View ${escapeHtml(c.authorName || "fan")} public profile">${renderUserBadgeAndNickname(c.authorEmail, c.authorName)}</button>`;
      return `
        <div class="comment-row">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
              <span>${escapeHtml(c.authorAvatar || "🏀")}</span>
              ${commentAuthorHtml}
              <span style="font-size: 10px; background: rgba(0, 217, 255, 0.1); color: #38bdf8; padding: 1px 5px; border-radius: 4px;">${escapeHtml(c.authorTeam || "NBA Fan")}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="color: #94a3b8; font-size: 11px;">${escapeHtml(c.timestamp || "")}</span>
              ${currentUser && c.authorEmail && c.authorEmail.toLowerCase() !== String(currentUser.email || "").toLowerCase() ? `<button type="button" class="report-comment-btn" data-postid="${escapeHtml(post.id)}" data-commentid="${escapeHtml(c.id)}" style="background: none; border: 1px solid #eab308; color: #facc15; border-radius: 4px; cursor: pointer; font-size: 10px;" title="Report comment">🚩</button>` : ""}
              ${canDelete ? `<button class="delete-comment-btn" data-postid="${escapeHtml(post.id)}" data-commentid="${escapeHtml(c.id)}" style="background: none; border: none; color: #f87171; cursor: pointer; font-size: 11px;" title="Delete comment">✕</button>` : ""}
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
          <span>Posted by ${authorHtml}</span>
          ${quickNickBtn}
          ${quickBanBtn}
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
            <input type="text" id="commentInput_${escapeHtml(post.id)}" placeholder="Write a constructive fan comment or answer..." style="flex: 1; min-width: 200px; padding: 8px 12px; border-radius: 6px; font-size: 13px;" />
            <button type="button" class="btn-primary submit-comment-btn" data-id="${escapeHtml(post.id)}" style="padding: 8px 14px; font-size: 13px;">Reply</button>
          </div>
        </div>
      </div>`;
  }).join("");

  container.querySelectorAll(".report-post-btn").forEach(btn => btn.addEventListener("click", () => submitMemberReport("post", btn.getAttribute("data-id"))));
  container.querySelectorAll(".report-comment-btn").forEach(btn => btn.addEventListener("click", () => submitMemberReport("comment", btn.getAttribute("data-commentid"), btn.getAttribute("data-postid"))));
  container.querySelectorAll(".post-vote-btn.like").forEach(btn => btn.addEventListener("click", () => voteCommunityPost(btn.getAttribute("data-id"), "like")));
  container.querySelectorAll(".post-vote-btn.dislike").forEach(btn => btn.addEventListener("click", () => voteCommunityPost(btn.getAttribute("data-id"), "dislike")));
  container.querySelectorAll(".dev-quick-nickname-btn").forEach(btn => btn.addEventListener("click", () => openQuickNicknamePrompt(btn.getAttribute("data-email"), btn.getAttribute("data-name"))));
  container.querySelectorAll(".dev-quick-post-ban-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetEmail = btn.getAttribute("data-email");
      if (!targetEmail) return;
      const reason = prompt(`Developer Admin: Impose ban on "${targetEmail}"? Enter reason:`, "Zero Harassment Policy Violation");
      if (reason && banUser(targetEmail, reason)) alert(`Banned ${targetEmail}.`);
    });
  });
  container.querySelectorAll(".toggle-comments-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const box = document.getElementById("comments_" + btn.getAttribute("data-id"));
      if (box) box.style.display = box.style.display === "none" ? "block" : "none";
    });
  });
  container.querySelectorAll(".delete-post-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (confirm("Delete this community post?")) deleteCommunityPost(btn.getAttribute("data-id"));
    });
  });
  container.querySelectorAll(".submit-comment-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const input = document.getElementById("commentInput_" + id);
      if (input) {
        addCommentToPost(id, input.value);
        input.value = "";
      }
    });
  });
  container.querySelectorAll(".delete-comment-btn").forEach(btn => {
    btn.addEventListener("click", () => deleteCommentFromPost(btn.getAttribute("data-postid"), btn.getAttribute("data-commentid")));
  });
}

function setupPublicProfileModal() {
  const modal = document.getElementById("publicProfileModal");
  const closeBtn = document.getElementById("closePublicProfileBtn");
  if (!modal || !closeBtn) return;

  const close = () => { modal.style.display = "none"; };
  closeBtn.addEventListener("click", close);
  modal.addEventListener("click", event => { if (event.target === modal) close(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && modal.style.display !== "none") close(); });
  document.addEventListener("click", event => {
    const profileButton = event.target instanceof Element ? event.target.closest(".profile-open-btn") : null;
    if (!profileButton) return;
    const post = getCommunityPosts().find(item => item.id === profileButton.dataset.postid);
    if (!post) return;
    const comment = profileButton.dataset.commentid ? (post.comments || []).find(item => item.id === profileButton.dataset.commentid) : null;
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
        const image = document.createElement("img");
        image.src = profile.photo;
        image.alt = "";
        avatarEl.appendChild(image);
      } else {
        avatarEl.textContent = profile.avatar || (profile.name || "N").charAt(0).toUpperCase();
      }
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

export function voteCommunityPost(postId, type) {
  const currentUser = getActiveUser();
  if (!currentUser) return alert("Please sign in above to vote on community posts!");
  if (isUserBanned(currentUser.email) || isUserBanned(currentUser.uid)) return alert("🚫 Access Suspended.");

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

export function addCommentToPost(postId, commentText) {
  const currentUser = getActiveUser();
  if (!currentUser) return alert("Please sign in above to leave comments!");
  if (isUserBanned(currentUser.email) || isUserBanned(currentUser.uid)) return alert("🚫 Access Suspended.");

  const clean = commentText.trim();
  if (!clean) return;
  const meta = getUserProfileMeta(currentUser.uid);
  const dateStr = new Date().toLocaleDateString([], { month: "short", day: "numeric" });
  const posts = getCommunityPosts();
  const post = posts.find(p => p.id === postId);
  if (post) {
    if (!post.comments) post.comments = [];
    post.comments.push({
      id: "c_" + Date.now(),
      authorUserId: currentUser.uid,
      authorName: currentUser.displayName || currentUser.email.split("@")[0],
      authorEmail: currentUser.email,
      authorTeam: meta.favoriteTeam || "All-NBA / League Fan",
      authorAvatar: meta.photoURL && meta.photoURL.length <= 4 ? meta.photoURL : (currentUser.displayName?.charAt(0) || "🏀"),
      authorPhoto: meta.photoURL || currentUser.photoURL || "",
      authorBio: meta.bio || "",
      text: clean,
      timestamp: dateStr
    });
    saveCommunityPosts(posts);
    renderCommunityPosts();
    const box = document.getElementById("comments_" + postId);
    if (box) box.style.display = "block";
    updateAdminStats();
  }
}

export function deleteCommentFromPost(postId, commentId) {
  const posts = getCommunityPosts();
  const post = posts.find(p => p.id === postId);
  if (post && post.comments) {
    post.comments = post.comments.filter(c => c.id !== commentId);
    saveCommunityPosts(posts);
    renderCommunityPosts();
    const box = document.getElementById("comments_" + postId);
    if (box) box.style.display = "block";
    updateAdminStats();
  }
}

export function deleteCommunityPost(postId) {
  saveCommunityPosts(getCommunityPosts().filter(p => p.id !== postId));
  renderCommunityPosts();
  updateAdminStats();
}

/* -----------------------------------------------------
 * FEEDBACK & REVIEWS SYSTEM
 * ----------------------------------------------------- */
export function getFeedbacks() {
  try {
    const raw = localStorage.getItem(FEEDBACK_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(DEFAULT_FEEDBACKS));
      return DEFAULT_FEEDBACKS;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_FEEDBACKS;
  }
}

export function saveFeedbacks(feedbacks) {
  localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(feedbacks));
}

export function renderFeedbacks() {
  const container = document.getElementById("feedbackList");
  if (!container) return;
  const feedbacks = getFeedbacks();
  if (feedbacks.length === 0) {
    container.innerHTML = `<div style="text-align: center; color: #9aa3be; padding: 24px;">No feedback yet. Be the first to share your review! 🏀</div>`;
    return;
  }
  container.innerHTML = feedbacks.map(fb => `
    <div class="community-post-card" data-id="${escapeHtml(fb.id)}">
      <h3 class="post-title-text">${escapeHtml(fb.title)}</h3>
      <p class="post-body-text">${escapeHtml(fb.content)}</p>
      <div style="margin-top: 10px;"><span style="color: #ffd700; font-size: 14px;">${"⭐".repeat(Math.min(5, Math.max(1, Number(fb.rating) || 5)))} (${escapeHtml(fb.rating)}/5)</span></div>
      <div style="font-size: 12px; color: #9aa3be; margin-top: 8px;">By ${escapeHtml(fb.authorName)} on ${escapeHtml(fb.timestamp)}</div>
    </div>`).join("");
}

export function submitFeedback(title, content, rating) {
  const currentUser = getActiveUser();
  if (!currentUser) return alert("Please sign in above to submit feedback!");
  if (isUserBanned(currentUser.email) || isUserBanned(currentUser.uid)) return alert("🚫 Access Suspended.");

  const cleanTitle = title.trim();
  const cleanContent = content.trim();
  if (!cleanTitle || !cleanContent) return;

  const feedbacks = getFeedbacks();
  feedbacks.unshift({
    id: "feedback_" + Date.now(),
    title: cleanTitle,
    content: cleanContent,
    rating: parseInt(rating, 10),
    authorName: currentUser.displayName || currentUser.email.split("@")[0],
    authorEmail: currentUser.email,
    timestamp: new Date().toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })
  });
  saveFeedbacks(feedbacks);
  renderFeedbacks();
  updateAdminStats();
}

async function sendDeveloperEmail(data) {
  if (!firebaseApp || !liveFirebaseAvailable || getAuthMode() !== "firebase") {
    openDeveloperEmailDraft(data);
    return false;
  }
  const submitEmail = httpsCallable(getFunctions(firebaseApp), "sendSiteMessage");
  try {
    await submitEmail(data);
    return true;
  } catch (error) {
    if (["functions/not-found", "functions/failed-precondition", "functions/unavailable"].includes(error.code)) {
      openDeveloperEmailDraft(data);
      return false;
    }
    throw error;
  }
}

function openDeveloperEmailDraft(data) {
  const isHelpRequest = data.type === "help";
  const replyEmail = isHelpRequest ? data.email : (getActiveUser()?.email || "");
  const subject = isHelpRequest
    ? `NBA Hub help request: ${data.topic}`
    : `NBA Hub review (${data.rating}/5): ${String(data.title || "").replace(/[\r\n]+/g, " ")}`;
  const body = isHelpRequest
    ? `Name: ${data.name}\nReply email: ${replyEmail}\nTopic: ${data.topic}\n\nRequest:\n${data.message}`
    : `Reply email: ${replyEmail}\nRating: ${data.rating}/5\nTitle: ${data.title}\n\nReview:\n${data.content}`;
  window.location.href = `mailto:${DEV_ADMIN_EMAIL}?cc=${encodeURIComponent(replyEmail)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

let attachedPostImage = null;

export function setupCommunityPosts() {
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
      if (url) {
        previewImg.src = url;
        previewContainer.style.display = "block";
      } else {
        previewContainer.style.display = "none";
        previewImg.src = "";
        if (postImageUpload) postImageUpload.value = "";
        if (postImageUrl) postImageUrl.value = "";
      }
    }
  }

  postImageUpload?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return alert("Image is too large. Please select an image under 5MB.");
    const reader = new FileReader();
    reader.onload = (loadEvt) => { if (loadEvt.target?.result) setAttachedPostImage(loadEvt.target.result); };
    reader.readAsDataURL(file);
  });

  postImageUrl?.addEventListener("input", (e) => {
    const val = e.target.value.trim();
    if (val && (val.startsWith("http://") || val.startsWith("https://") || val.startsWith("data:image/"))) {
      setAttachedPostImage(val);
    }
  });

  removeImageBtn?.addEventListener("click", () => setAttachedPostImage(null));
  refreshPostCaptcha();

  toggleBtn?.addEventListener("click", () => {
    if (!formCard) return;
    const isHidden = formCard.style.display === "none";
    if (isHidden) {
      refreshPostCaptcha();
      if (msgEl) msgEl.style.display = "none";
      formCard.style.display = "block";
    } else {
      formCard.style.display = "none";
    }
  });

  cancelBtn?.addEventListener("click", () => {
    if (formCard) formCard.style.display = "none";
    setAttachedPostImage(null);
  });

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
      if (msgEl) {
        msgEl.className = "auth-feedback error";
        msgEl.textContent = "Please sign in above before posting a discussion or question.";
        msgEl.style.display = "block";
      }
      return;
    }
    if (isUserBanned(currentUser.email) || isUserBanned(currentUser.uid)) {
      if (msgEl) {
        msgEl.className = "auth-feedback error";
        msgEl.textContent = "🚫 Access Revoked.";
        msgEl.style.display = "block";
      }
      return;
    }

    const type = document.getElementById("postTypeSelect")?.value || "question";
    const title = document.getElementById("postTitleInput")?.value.trim();
    const content = document.getElementById("postContentInput")?.value.trim();
    if (!title || !content) {
      if (msgEl) {
        msgEl.className = "auth-feedback error";
        msgEl.textContent = "Please fill in both the title and details for your post.";
        msgEl.style.display = "block";
      }
      return;
    }

    const captchaVal = parseInt(document.getElementById("postCaptchaAnswer")?.value.trim(), 10);
    if (Number.isNaN(captchaVal) || captchaVal !== postCaptchaSolution) {
      if (msgEl) {
        msgEl.className = "auth-feedback error";
        msgEl.textContent = "Bot Verification Failed: Please solve the math challenge correctly.";
        msgEl.style.display = "block";
      }
      refreshPostCaptcha();
      return;
    }

    const meta = getUserProfileMeta(currentUser.uid);
    const posts = getCommunityPosts();
    posts.unshift({
      id: "post_" + Date.now(),
      userId: currentUser.uid,
      type,
      title,
      content,
      image: attachedPostImage || null,
      authorName: currentUser.displayName || currentUser.email.split("@")[0],
      authorEmail: currentUser.email,
      authorTeam: meta.favoriteTeam || "All-NBA / League Fan",
      authorAvatar: meta.photoURL && meta.photoURL.length <= 4 ? meta.photoURL : (currentUser.displayName?.charAt(0) || "🏀"),
      authorPhoto: meta.photoURL || currentUser.photoURL || "",
      authorBio: meta.bio || "",
      timestamp: new Date().toLocaleDateString([], { month: "short", day: "numeric" }),
      views: 0,
      likes: 1,
      dislikes: 0,
      userVotes: { [currentUser.uid || currentUser.email]: "like" },
      comments: []
    });
    saveCommunityPosts(posts);

    if (msgEl) {
      msgEl.className = "auth-feedback success";
      msgEl.textContent = "✓ Post published successfully to the fan community!";
      msgEl.style.display = "block";
    }
    const titleEl = document.getElementById("postTitleInput");
    const contentEl = document.getElementById("postContentInput");
    if (titleEl) titleEl.value = "";
    if (contentEl) contentEl.value = "";
    setAttachedPostImage(null);
    setTimeout(() => {
      if (formCard) formCard.style.display = "none";
      renderCommunityPosts();
      updateAdminStats();
    }, 1000);
  });

  renderCommunityPosts();
}

export function setupFeedback() {
  const submitBtn = document.getElementById("submitFeedbackBtn");
  const msgEl = document.getElementById("feedbackSubmitMsg");
  refreshFeedbackCaptcha();

  submitBtn?.addEventListener("click", async () => {
    const currentUser = getActiveUser();
    if (!currentUser) {
      if (msgEl) {
        msgEl.className = "auth-feedback error";
        msgEl.textContent = "Please sign in above to submit feedback.";
        msgEl.style.display = "block";
      }
      return;
    }

    const liveUser = getAuthMode() === "firebase" && liveFirebaseAvailable ? firebaseAuth?.currentUser : null;
    if (!currentUser.email || (liveUser && !liveUser.emailVerified)) {
      if (msgEl) {
        msgEl.className = "auth-feedback error";
        msgEl.textContent = "Add and verify an account email so the developer can reply to your review.";
        msgEl.style.display = "block";
      }
      return;
    }
    if (isUserBanned(currentUser.email) || isUserBanned(currentUser.uid)) {
      if (msgEl) {
        msgEl.className = "auth-feedback error";
        msgEl.textContent = "🚫 Access Revoked.";
        msgEl.style.display = "block";
      }
      return;
    }

    const title = document.getElementById("feedbackTitleInput")?.value.trim();
    const content = document.getElementById("feedbackContentInput")?.value.trim();
    const rating = document.getElementById("feedbackRating")?.value;
    if (!title || !content) {
      if (msgEl) {
        msgEl.className = "auth-feedback error";
        msgEl.textContent = "Please fill in both the title and feedback content.";
        msgEl.style.display = "block";
      }
      return;
    }

    const captchaVal = parseInt(document.getElementById("feedbackCaptchaAnswer")?.value.trim(), 10);
    if (Number.isNaN(captchaVal) || captchaVal !== feedbackCaptchaSolution) {
      if (msgEl) {
        msgEl.className = "auth-feedback error";
        msgEl.textContent = "Bot Verification Failed: Please solve the math challenge correctly.";
        msgEl.style.display = "block";
      }
      refreshFeedbackCaptcha();
      return;
    }

    submitBtn.disabled = true;
    if (msgEl) {
      msgEl.className = "auth-feedback";
      msgEl.textContent = "Sending your review...";
      msgEl.style.display = "block";
    }

    try {
      const sent = await sendDeveloperEmail({ type: "review", title, content, rating: Number(rating) });
      submitFeedback(title, content, rating);
      if (msgEl) {
        msgEl.className = "auth-feedback success";
        msgEl.textContent = sent
          ? "✓ Review emailed to the developer and added to the feedback list."
          : "Review added here and an email draft opened. Press Send so the developer receives it.";
        msgEl.style.display = "block";
      }
      document.getElementById("feedbackTitleInput").value = "";
      document.getElementById("feedbackContentInput").value = "";
      refreshFeedbackCaptcha();
      setTimeout(() => { if (msgEl) msgEl.style.display = "none"; }, 4000);
    } catch (error) {
      if (msgEl) {
        msgEl.className = "auth-feedback error";
        msgEl.textContent = `Could not send your review: ${error.message}`;
        msgEl.style.display = "block";
      }
    } finally {
      submitBtn.disabled = false;
    }
  });

  renderFeedbacks();
}

/* -----------------------------------------------------
 * 14. DEVELOPER & SYSTEM ADMIN PANEL
 * ----------------------------------------------------- */
export function updateAdminStats() {
  const posts = getCommunityPosts();
  const chat = getChatMessages();
  let totalComments = 0;
  posts.forEach(p => { totalComments += (p.comments || []).length; });

  const totalPostsEl = document.getElementById("adminTotalPosts");
  const totalCommentsEl = document.getElementById("adminTotalComments");
  const totalChatEl = document.getElementById("adminTotalChatMsgs");
  const authModeEl = document.getElementById("adminAuthMode");

  if (totalPostsEl) totalPostsEl.textContent = String(posts.length);
  if (totalCommentsEl) totalCommentsEl.textContent = String(totalComments);
  if (totalChatEl) totalChatEl.textContent = String(chat.length);
  if (authModeEl) authModeEl.textContent = getAuthMode() === "firebase" ? "Firebase Cloud" : "Sandbox Demo";
}

export function renderAssignedNicknamesList() {
  const container = document.getElementById("assignedNicknamesList");
  if (!container) return;
  const entries = Object.entries(getAssignedNicknames());
  if (entries.length === 0) {
    container.innerHTML = `<span style="color: #9aa3be; font-style: italic;">No custom nicknames granted yet.</span>`;
    return;
  }
  container.innerHTML = `
    <div style="margin-bottom: 6px; font-weight: 600; color: #ffd700;">Active Bestowed Nicknames (${entries.length}):</div>
    <div style="display: flex; flex-direction: column; gap: 6px;">
      ${entries.map(([email, data]) => `
        <div style="display: flex; justify-content: space-between; align-items: center; background: #0c0f20; padding: 6px 10px; border-radius: 6px; border: 1px solid var(--border-color); flex-wrap: wrap; gap: 6px;">
          <div>
            <strong style="color: #f1f5f9;">${escapeHtml(email)}</strong>:
            ${data.nickname ? `<span class="user-nickname-text">"${escapeHtml(data.nickname)}"</span>` : ""}
            ${data.badge ? `<span class="user-honorary-badge">${escapeHtml(data.badge)}</span>` : ""}
            <span style="color: #64748b; font-size: 11px; margin-left: 6px;">(${escapeHtml(data.date || "2026")})</span>
          </div>
          <button type="button" class="btn-danger revoke-nickname-btn" data-email="${escapeHtml(email)}" style="padding: 2px 8px; font-size: 11px;">Revoke</button>
        </div>`).join("")}
    </div>`;

  container.querySelectorAll(".revoke-nickname-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const email = btn.getAttribute("data-email");
      if (email && confirm(`Revoke nickname and badge from ${email}?`)) {
        const list = getAssignedNicknames();
        delete list[email.toLowerCase()];
        saveAssignedNicknames(list);
        renderAssignedNicknamesList();
        renderCommunityPosts();
        renderChatMessages();
      }
    });
  });
}

export function renderAdminReports() {
  const container = document.getElementById("adminReportsList");
  if (!container) return;
  if (!isDevAdmin(getActiveUser())) {
    container.innerHTML = "";
    return;
  }
  const reports = getMemberReports().filter(report => report.status === "open");
  if (!reports.length) {
    container.innerHTML = `<span style="color:#9aa3be;">No open reports.</span>`;
    return;
  }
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

  container.querySelectorAll(".report-ban-btn").forEach(button => {
    button.addEventListener("click", () => {
      const report = getMemberReports().find(item => item.id === button.dataset.reportid && item.status === "open");
      if (!report || !report.targetEmail || report.targetEmail.toLowerCase() === DEV_ADMIN_EMAIL.toLowerCase()) return;
      const reason = `Reported: ${report.reason}`.slice(0, 500);
      if (confirm(`Ban ${report.targetEmail}?`) && banUser(report.targetEmail, reason)) {
        report.status = "reviewed";
        saveMemberReports(getMemberReports().map(item => item.id === report.id ? report : item));
        renderAdminReports();
      }
    });
  });
  container.querySelectorAll(".report-dismiss-btn").forEach(button => {
    button.addEventListener("click", () => {
      const reportsList = getMemberReports();
      const report = reportsList.find(item => item.id === button.dataset.reportid);
      if (!report) return;
      report.status = "reviewed";
      saveMemberReports(reportsList);
      renderAdminReports();
    });
  });
}

export function renderBannedUsersList() {
  const container = document.getElementById("bannedUsersList");
  if (!container) return;
  const entries = Object.entries(getBannedUsers());
  if (entries.length === 0) {
    container.innerHTML = `<span style="color: #9aa3be; font-style: italic;">No members are currently banned.</span>`;
    return;
  }
  container.innerHTML = `
    <div style="margin-bottom: 6px; font-weight: 600; color: #f87171;">Currently Suspended Members (${entries.length}):</div>
    <div style="display: flex; flex-direction: column; gap: 6px;">
      ${entries.map(([email, data]) => `
        <div style="display: flex; justify-content: space-between; align-items: center; background: #130a10; padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(239, 68, 68, 0.4); flex-wrap: wrap; gap: 6px;">
          <div>
            <strong style="color: #fca5a5;">${escapeHtml(email)}</strong>
            <span style="color: #cbd5e1; font-size: 11px; margin-left: 6px;">• Reason: <em>${escapeHtml(data.reason || "Policy violation")}</em></span>
          </div>
          <button type="button" class="btn-secondary restore-unban-btn" data-email="${escapeHtml(email)}" style="padding: 2px 8px; font-size: 11px; border-color: #22c55e; color: #86efac;">✓ Restore / Unban</button>
        </div>`).join("")}
    </div>`;

  container.querySelectorAll(".restore-unban-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const email = btn.getAttribute("data-email");
      if (email && confirm(`Restore access for "${email}"?`)) unbanUser(email);
    });
  });
}

export function openQuickNicknamePrompt(targetEmail, targetName) {
  const adminPanel = document.getElementById("adminPanelSection");
  if (adminPanel) {
    adminPanel.style.display = "block";
    adminPanel.open = true;
  }
  const emailInput = document.getElementById("adminTargetUserEmail");
  const nickInput = document.getElementById("adminCustomNickname");
  if (emailInput) {
    emailInput.value = targetEmail || targetName || "";
    emailInput.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  nickInput?.focus();
}

export function setupAdminPanel() {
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
    if (!target) return alert("Please enter the email address or member username to ban.");
    if (confirm(`Impose permanent ban on "${target}"?`) && banUser(target, reason)) {
      if (banFeedback) {
        banFeedback.textContent = `✓ Imposed ban on ${target}.`;
        banFeedback.style.display = "inline";
        setTimeout(() => { banFeedback.style.display = "none"; }, 3500);
      }
      if (banUserEmailInput) banUserEmailInput.value = "";
    }
  });

  const existingAnnouncement = localStorage.getItem("nba_broadcast_announcement");
  if (existingAnnouncement && announcementBanner) {
    announcementBanner.innerHTML = `📢 <strong>DEVELOPER ANNOUNCEMENT:</strong> ${escapeHtml(existingAnnouncement)}`;
    announcementBanner.style.display = "block";
  }

  broadcastBtn?.addEventListener("click", () => {
    const text = broadcastInput?.value.trim();
    if (!text) return alert("Please type an announcement message.");
    localStorage.setItem("nba_broadcast_announcement", text);
    if (announcementBanner) {
      announcementBanner.innerHTML = `📢 <strong>DEVELOPER ANNOUNCEMENT:</strong> ${escapeHtml(text)}`;
      announcementBanner.style.display = "block";
    }
  });

  clearBroadcastBtn?.addEventListener("click", () => {
    localStorage.removeItem("nba_broadcast_announcement");
    if (announcementBanner) {
      announcementBanner.style.display = "none";
      announcementBanner.innerHTML = "";
    }
    if (broadcastInput) broadcastInput.value = "";
  });

  saveNicknameBtn?.addEventListener("click", () => {
    const target = targetEmailInput?.value.trim().toLowerCase();
    const nickname = customNicknameInput?.value.trim();
    const badge = customBadgeInput?.value.trim();
    if (!target) return alert("Please specify the member's email address or username.");
    if (!nickname && !badge) return alert("Please enter at least a nickname or honorary title badge.");

    const nicknames = getAssignedNicknames();
    nicknames[target] = {
      nickname: nickname || "",
      badge: badge || "",
      assignedBy: DEV_ADMIN_EMAIL,
      date: new Date().toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })
    };
    saveAssignedNicknames(nicknames);
    renderAssignedNicknamesList();
    renderCommunityPosts();
    renderChatMessages();

    if (nicknameFeedback) {
      nicknameFeedback.textContent = `✓ Granted "${nickname || badge}" to ${target}!`;
      nicknameFeedback.style.display = "inline";
      setTimeout(() => { nicknameFeedback.style.display = "none"; }, 3500);
    }
    if (targetEmailInput) targetEmailInput.value = "";
    if (customNicknameInput) customNicknameInput.value = "";
    if (customBadgeInput) customBadgeInput.value = "";
  });

  clearAllChatBtn?.addEventListener("click", () => {
    if (confirm("Developer Admin: Purge all live chat stream messages?")) clearChatMessages();
  });

  seedPostsBtn?.addEventListener("click", () => {
    if (confirm("Reset to default official NBA community posts?")) {
      saveCommunityPosts(DEFAULT_POSTS);
      renderCommunityPosts();
      updateAdminStats();
    }
  });

  renderAssignedNicknamesList();
  renderBannedUsersList();
  renderAdminReports();
  updateAdminStats();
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
  const themeLabels = {
    christmas: "🎄 Christmas",
    default: "🏀 Classic",
    dark: "🌙 Dark",
    light: "☀️ Light"
  };

  const savedTheme = localStorage.getItem("nba_hub_theme");
  let currentTheme = supportedThemes.includes(savedTheme) ? savedTheme : "christmas";
  let snowEnabled = localStorage.getItem("nba_hub_snow") !== "off";

  let animFrameId = null;
  let flakes = [];

  const resizeCanvas = () => {
    if (!snowCanvas) return;
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
  };

  const initFlakes = () => {
    const count = Math.min(85, Math.max(35, Math.floor(window.innerWidth / 22)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2.4 + 1.1,
      vy: Math.random() * 0.9 + 0.45,
      vx: (Math.random() - 0.5) * 0.45,
      alpha: Math.random() * 0.5 + 0.3
    }));
  };

  const stopSnow = () => {
    if (animFrameId !== null) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
    if (snowCanvas) {
      const ctx = snowCanvas.getContext("2d");
      ctx?.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    }
  };

  const tickSnow = () => {
    if (!snowCanvas || document.hidden || currentTheme !== "christmas" || !snowEnabled) {
      animFrameId = null;
      return;
    }
    const ctx = snowCanvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    for (const f of flakes) {
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.y * 0.015) * 0.25;
      if (f.y > snowCanvas.height + 5) {
        f.y = -5;
        f.x = Math.random() * snowCanvas.width;
      }
      if (f.x > snowCanvas.width + 5) f.x = -5;
      if (f.x < -5) f.x = snowCanvas.width + 5;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 250, 252, ${f.alpha})`;
      ctx.fill();
    }
    animFrameId = requestAnimationFrame(tickSnow);
  };

  const syncSnow = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (snowEnabled && currentTheme === "christmas" && !reduceMotion && !document.hidden) {
      document.body.removeAttribute("data-snow");
      resizeCanvas();
      if (!flakes.length) initFlakes();
      if (animFrameId === null) animFrameId = requestAnimationFrame(tickSnow);
    } else {
      document.body.dataset.snow = "off";
      stopSnow();
    }
    if (toggleSnowBtn) {
      toggleSnowBtn.style.display = currentTheme === "christmas" ? "inline-flex" : "none";
      toggleSnowBtn.textContent = snowEnabled ? "❄️ Snow: On" : "❄️ Snow: Off";
    }
  };

  const applyTheme = (theme) => {
    currentTheme = supportedThemes.includes(theme) ? theme : "christmas";
    if (currentTheme === "default") delete document.body.dataset.theme;
    else document.body.dataset.theme = currentTheme;

    localStorage.setItem("nba_hub_theme", currentTheme);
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
    snowEnabled = !snowEnabled;
    localStorage.setItem("nba_hub_snow", snowEnabled ? "on" : "off");
    syncSnow();
  });

  window.addEventListener("resize", () => {
    if (currentTheme === "christmas" && snowEnabled) {
      resizeCanvas();
      initFlakes();
    }
  });
  document.addEventListener("visibilitychange", syncSnow);

  applyTheme(currentTheme);
}

/* -----------------------------------------------------
 * 16. FUSION AI ASSISTANT (CLOUD + HYBRID ENGINE)
 * ----------------------------------------------------- */
function appendInlineFormattedText(parent, text) {
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match;
  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parent.append(document.createTextNode(text.slice(lastIndex, match.index)));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      const strong = document.createElement("strong");
      strong.textContent = token.slice(2, -2);
      parent.append(strong);
    } else if (token.startsWith("*") && token.endsWith("*")) {
      const em = document.createElement("em");
      em.textContent = token.slice(1, -1);
      parent.append(em);
    } else if (token.startsWith("`") && token.endsWith("`")) {
      const code = document.createElement("code");
      code.textContent = token.slice(1, -1);
      parent.append(code);
    }
    lastIndex = tokenRegex.lastIndex;
  }
  if (lastIndex < text.length) {
    parent.append(document.createTextNode(text.slice(lastIndex)));
  }
}

function renderSafeMarkdown(container, markdownText) {
  container.replaceChildren();
  const lines = String(markdownText || "").replace(/\r\n/g, "\n").split("\n");
  let i = 0;
  let listEl = null;

  const flushList = () => {
    if (listEl) {
      container.append(listEl);
      listEl = null;
    }
  };

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim().startsWith("```")) {
      flushList();
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      const pre = document.createElement("pre");
      const code = document.createElement("code");
      code.textContent = codeLines.join("\n");
      pre.append(code);
      container.append(pre);
      i += 1;
      continue;
    }

    const headingMatch = line.match(/^#{1,4}\s+(.*)$/);
    if (headingMatch) {
      flushList();
      const h4 = document.createElement("h4");
      appendInlineFormattedText(h4, headingMatch[1]);
      container.append(h4);
      i += 1;
      continue;
    }

    const bulletMatch = line.match(/^\s*(?:[-*]|\d+\.)\s+(.*)$/);
    if (bulletMatch) {
      if (!listEl) listEl = document.createElement("ul");
      const li = document.createElement("li");
      appendInlineFormattedText(li, bulletMatch[1]);
      listEl.append(li);
      i += 1;
      continue;
    }

    if (!line.trim()) {
      flushList();
      i += 1;
      continue;
    }

    flushList();
    const p = document.createElement("p");
    appendInlineFormattedText(p, line);
    container.append(p);
    i += 1;
  }
  flushList();
}

function safeMathEvaluate(expr) {
  const cleaned = expr
    .replace(/\bpi\b/gi, String(Math.PI))
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/\^/g, "**")
    .trim();

  if (!/^[0-9+\-*/().%\s*]+$/.test(cleaned)) return null;
  if (cleaned.length > 100) return null;

  // Tokenize and evaluate safely with recursive descent (no eval/Function)
  let pos = 0;
  const skipWs = () => { while (pos < cleaned.length && cleaned[pos] === " ") pos += 1; };

  function parseExpression() {
    let val = parseTerm();
    skipWs();
    while (pos < cleaned.length && (cleaned[pos] === "+" || cleaned[pos] === "-")) {
      const op = cleaned[pos++];
      const rhs = parseTerm();
      val = op === "+" ? val + rhs : val - rhs;
      skipWs();
    }
    return val;
  }

  function parseTerm() {
    let val = parsePower();
    skipWs();
    while (pos < cleaned.length && (cleaned[pos] === "*" || cleaned[pos] === "/" || cleaned[pos] === "%")) {
      if (cleaned.slice(pos, pos + 2) === "**") break;
      const op = cleaned[pos++];
      const rhs = parsePower();
      if (op === "*") val *= rhs;
      else if (op === "/") val /= rhs;
      else val %= rhs;
      skipWs();
    }
    return val;
  }

  function parsePower() {
    let val = parseUnary();
    skipWs();
    if (cleaned.slice(pos, pos + 2) === "**") {
      pos += 2;
      val = Math.pow(val, parsePower());
    }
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
    if (cleaned[pos] === "(") {
      pos += 1;
      const val = parseExpression();
      skipWs();
      if (cleaned[pos] !== ")") throw new Error("Mismatched parenthesis");
      pos += 1;
      return val;
    }
    const start = pos;
    while (pos < cleaned.length && /[0-9.]/.test(cleaned[pos])) pos += 1;
    if (start === pos) throw new Error("Unexpected token");
    const num = Number(cleaned.slice(start, pos));
    if (!Number.isFinite(num)) throw new Error("Invalid number");
    return num;
  }

  try {
    const result = parseExpression();
    skipWs();
    if (pos !== cleaned.length || !Number.isFinite(result)) return null;
    return Number.isInteger(result) ? result : Number(result.toFixed(6));
  } catch {
    return null;
  }
}

async function fetchWikipediaSummary(queryText) {
  const searchTerm = queryText
    .replace(/^(?:who is|who was|what is|what are|explain|tell me about|define|how does|how do|history of)\s+/i, "")
    .replace(/[?!.]+$/, "")
    .trim();
  if (!searchTerm || searchTerm.length < 2) return null;

  try {
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchTerm)}&srlimit=1&format=json&origin=*`;
    const searchRes = await fetch(searchUrl, { signal: AbortSignal.timeout(4500) });
    if (!searchRes.ok) return null;
    const searchJson = await searchRes.json();
    const firstHit = searchJson?.query?.search?.[0];
    if (!firstHit?.title) return null;

    const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(firstHit.title)}`;
    const summaryRes = await fetch(summaryUrl, { signal: AbortSignal.timeout(4500) });
    if (!summaryRes.ok) return null;
    const summaryJson = await summaryRes.json();
    if (!summaryJson?.extract) return null;
    return {
      title: summaryJson.title,
      description: summaryJson.description || "",
      extract: summaryJson.extract,
      url: summaryJson.content_urls?.desktop?.page || ""
    };
  } catch {
    return null;
  }
}

async function buildFusionLocalReply(question, mode, history) {
  const q = question.trim();
  const lower = q.toLowerCase();

  // 1. Basketball True Shooting % calculation
  const tsMatch = q.match(/(\d+(?:\.\d+)?)\s*(?:pts|points).*?(\d+(?:\.\d+)?)\s*(?:fga|field goal).*?(\d+(?:\.\d+)?)\s*(?:fta|free throw)/i);
  if (tsMatch || (/true shooting|ts%/i.test(lower) && /\d+/.test(q))) {
    if (tsMatch) {
      const pts = Number(tsMatch[1]);
      const fga = Number(tsMatch[2]);
      const fta = Number(tsMatch[3]);
      const tsa = 2 * (fga + 0.44 * fta);
      const tsPct = tsa > 0 ? ((pts / tsa) * 100).toFixed(1) : "0.0";
      return `### 📊 True Shooting Percentage (TS%) Breakdown\n- **Formula:** \`TS% = Points / (2 × (FGA + 0.44 × FTA))\`\n- **Your Inputs:** ${pts} PTS, ${fga} FGA, ${fta} FTA\n- **True Shooting Attempts:** ${ (fga + 0.44 * fta).toFixed(2) }\n- **Result:** **${tsPct}% TS**\n\n*(League-average NBA TS% typically sits around 57–58%, so ${Number(tsPct) >= 60 ? "this is elite efficiency!" : "this is solid scoring efficiency."})*`;
    }
    return `### 📊 True Shooting Percentage (TS%)\n**TS%** measures scoring efficiency by accounting for 2-pointers, 3-pointers, and free throws:\n- **Formula:** \`TS% = PTS / (2 × (FGA + 0.44 × FTA))\`\n- Try asking: *"Calculate TS% for 30 points on 18 FGA and 6 FTA"* and I will compute it step-by-step!`;
  }

  // 2. Direct math expression solver
  const mathCandidate = q.replace(/^(?:calculate|compute|what is|solve|eval)\s+/i, "").replace(/[?=]+$/g, "").trim();
  const mathResult = safeMathEvaluate(mathCandidate);
  if (mathResult !== null) {
    return `### 🧮 Calculation Result\n- **Expression:** \`${mathCandidate}\`\n- **Answer:** **${mathResult}**`;
  }

  // 3. Unit conversions
  const unitMatch = lower.match(/(\d+(?:\.\d+)?)\s*(cm|ft|feet|kg|lbs?|pounds?|miles?|km|c|celsius|f|fahrenheit)\s+(?:to|in)\s+(cm|ft|feet|kg|lbs?|pounds?|miles?|km|c|celsius|f|fahrenheit)/i);
  if (unitMatch) {
    const val = Number(unitMatch[1]);
    const from = unitMatch[2].toLowerCase();
    const to = unitMatch[3].toLowerCase();
    let converted = null;
    if ((from === "ft" || from === "feet") && to === "cm") converted = `${(val * 30.48).toFixed(2)} cm`;
    else if (from === "cm" && (to === "ft" || to === "feet")) converted = `${(val / 30.48).toFixed(2)} ft`;
    else if (from === "kg" && to.startsWith("lb")) converted = `${(val * 2.20462).toFixed(2)} lbs`;
    else if (from.startsWith("lb") && to === "kg") converted = `${(val / 2.20462).toFixed(2)} kg`;
    else if (from.startsWith("mile") && to === "km") converted = `${(val * 1.60934).toFixed(2)} km`;
    else if (from === "km" && to.startsWith("mile")) converted = `${(val / 1.60934).toFixed(2)} miles`;
    else if (from.startsWith("c") && to.startsWith("f")) converted = `${((val * 9) / 5 + 32).toFixed(2)} °F`;
    else if (from.startsWith("f") && to.startsWith("c")) converted = `${(((val - 32) * 5) / 9).toFixed(2)} °C`;
    if (converted) {
      return `### 📏 Unit Conversion\n- **${val} ${from}** = **${converted}**`;
    }
  }

  // 4. NBA vs FIBA rules comparison
  if (/nba.*fiba|fiba.*nba|difference.*nba.*fiba/i.test(lower)) {
    return `### ⚖️ NBA vs. FIBA Rules Comparison\n- **Quarter Length:** NBA plays **4 × 12 minutes** (48 min total); FIBA plays **4 × 10 minutes** (40 min total).\n- **Three-Point Line:** NBA is **23 ft 9 in** (22 ft in corners); FIBA is **22 ft 1.75 in** (21 ft 8 in corners).\n- **Foul Limit:** NBA allows **6 personal fouls** before fouling out; FIBA allows **5 fouls**.\n- **Goaltending / Basket Interference:** In FIBA, once the ball touches the rim, any player may legally swat it away; in the NBA, touching the ball inside the rim cylinder is basket interference.\n- **Zone Defense:** Both allow zone defense, though the NBA enforces a **defensive 3-second rule** in the paint.`;
  }

  // 5. Compare two NBA teams or players from local directory
  const en = translations.en;
  if (/compare|vs\.?|versus/i.test(lower)) {
    const matchedTeams = en.teams.filter(t => {
      const name = t.split(":")[0].toLowerCase();
      return name.split(" ").some(word => word.length > 3 && lower.includes(word));
    });
    if (matchedTeams.length >= 2) {
      return `### 🏆 Franchise Comparison\n${matchedTeams.slice(0, 3).map(t => `- **${t.split(":")[0]}:**${t.substring(t.indexOf(":") + 1)}`).join("\n")}\n\nWant me to compare their home arenas or legendary players too?`;
    }
    const matchedPlayers = en.players.filter(p => {
      const name = p.split(" - ")[0].toLowerCase();
      return name.split(" ").some(word => word.length > 3 && lower.includes(word));
    });
    if (matchedPlayers.length >= 2) {
      return `### ⭐ Player & Legend Comparison\n${matchedPlayers.slice(0, 3).map(p => `- **${p.split(" - ")[0]}** — ${p.split(" - ").slice(1).join(" · ")}`).join("\n")}\n\nAsk about their playstyles, shooting efficiency, or championships for a deeper breakdown!`;
    }
  }

  // 6. Search local NBA Hub knowledge (Teams, Players, Arenas, News)
  const keywords = lower.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(w => w.length > 3 && !["what", "when", "where", "which", "about", "tell", "many", "does", "have", "with", "from", "this", "that", "your", "team", "player", "nba"].includes(w));
  if (keywords.length > 0 && (mode === "nba" || /nba|celtics|lakers|warriors|knicks|bulls|heat|bucks|spurs|nuggets|mavericks|curry|lebron|jordan|kobe|jokic|luka|wembanyama|arena|championship|news/i.test(lower))) {
    const teamHits = en.teams.filter(t => keywords.some(k => t.toLowerCase().includes(k)));
    const playerHits = en.players.filter(p => keywords.some(k => p.toLowerCase().includes(k)));
    const arenaHits = en.arenas.filter(a => keywords.some(k => a.text.toLowerCase().includes(k)));
    const newsHits = [...en.todayNews, ...en.news].filter(n => keywords.some(k => n.toLowerCase().includes(k)));

    if (teamHits.length || playerHits.length || arenaHits.length || newsHits.length) {
      const parts = [];
      if (playerHits.length) parts.push(`#### ⭐ Players & Legends\n${playerHits.slice(0, 4).map(p => `- ${p}`).join("\n")}`);
      if (teamHits.length) parts.push(`#### 🛡️ Franchises\n${teamHits.slice(0, 4).map(t => `- ${t}`).join("\n")}`);
      if (arenaHits.length) parts.push(`#### 🏟️ Arenas\n${arenaHits.slice(0, 3).map(a => `- ${a.text}`).join("\n")}`);
      if (newsHits.length) parts.push(`#### 📰 2026 Headlines\n${newsHits.slice(0, 3).map(n => `- ${n}`).join("\n")}`);
      return `${parts.join("\n\n")}\n\nLet me know if you want a comparison or stats calculation based on these!`;
    }
  }

  // 7. Coding / JavaScript / Web Dev assistance
  if (/javascript|fetch|html|css|python|code|function|async|await|loop|array|firebase/i.test(lower)) {
    if (/fetch|api|async/i.test(lower)) {
      return `### 💻 Clean JavaScript \`fetch()\` Pattern\nHere is a production-ready \`async/await\` pattern with timeout and error handling:\n\`\`\`javascript\nasync function loadData(url) {\n  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });\n  if (!response.ok) {\n    throw new Error(\`HTTP \${response.status}: \${response.statusText}\`);\n  }\n  return await response.json();\n}\n\`\`\`\n- Always check \`response.ok\` because \`fetch()\` only rejects on network errors, not 404/500 responses.\n- Use \`AbortSignal.timeout()\` so requests don't hang indefinitely.`;
    }
    return `### 💻 Developer Helper\nI can help with JavaScript, HTML, CSS, Firebase Firestore/Auth rules, and algorithms.\n- Try asking for a specific snippet like *"Show me a JavaScript fetch example"* or *"How do Firestore rules validate email?"*\n- Or sign in with Firebase + Cloud Functions enabled to unlock full GPT/cloud code generation!`;
  }

  // 8. Christmas / Greeting / Conversational follow-ups
  if (/^(hi|hello|hey|merry christmas|happy holidays|good morning|good evening)/i.test(lower)) {
    return `### 🎄 Hey there! Merry Christmas & Welcome to NBA Hub Fusion AI!\nI combine **NBA Hub's knowledge base**, **math & basketball stats**, **coding guidance**, and **live encyclopedic search**.\n\n- Ask about any **NBA team, player, arena, or NBA vs FIBA rule**\n- Compute **math or True Shooting %**\n- Ask **science, history, geography, or coding questions**!`;
  }

  if (/tell me more|continue|elaborate|why/i.test(lower) && history.length > 1) {
    const prevUserMsg = [...history].reverse().find((m, idx) => idx > 0 && m.role === "user");
    if (prevUserMsg) {
      const wikiFollow = await fetchWikipediaSummary(prevUserMsg.content);
      if (wikiFollow) {
        return `### 🌐 Deeper Context: ${wikiFollow.title}\n${wikiFollow.extract}\n\n- **Topic Summary:** ${wikiFollow.description || "Encyclopedic overview"}${wikiFollow.url ? `\n- **Reference:** ${wikiFollow.url}` : ""}`;
      }
    }
  }

  // 9. Live Wikipedia Factual Lookup (Google / Gemini style grounded knowledge)
  const wiki = await fetchWikipediaSummary(q);
  if (wiki) {
    const sentences = wiki.extract.split(/(?<=[.!?])\s+/).filter(Boolean);
    const lead = sentences.slice(0, mode === "quick" ? 2 : 3).join(" ");
    const extra = sentences.slice(3, 6);
    let reply = `### 🌐 ${wiki.title}${wiki.description ? ` — *${wiki.description}*` : ""}\n${lead}`;
    if (extra.length && mode !== "quick") {
      reply += `\n\n#### Key Takeaways\n${extra.map(s => `- ${s}`).join("\n")}`;
    }
    if (wiki.url) {
      reply += `\n\n- **Source:** ${wiki.url}`;
    }
    return reply;
  }

  // 10. Site help fallback
  if (/register|sign|profile|chat|post|video|music|theme|christmas|snow|help/i.test(lower)) {
    return `### 🏀 NBA Hub Guide\n- **Christmas Theme & Snow:** Switch themes anytime with the **🎄 Theme** button in the top bar or inside **⚙️ Settings**, and toggle snow with **❄️ Snow**.\n- **Community & Live Chat:** Sign in near the top (Sandbox Mode works immediately with zero setup!) to post debates, react with GIFs, or chat live.\n- **Need human support?** Open **🆘 Request Help** to message the developer directly.`;
  }

  return `### ✨ Fusion AI Assistant\nI couldn't find an exact match offline or in live encyclopedic search for **"${q}"**.\n\n- **Tip 1:** Try rephrasing as a direct question (e.g., *"What is quantum computing?"*, *"Who is Nikola Jokic?"*, or *"Calculate 42 * 18"*).\n- **Tip 2:** If you deploy the Firebase Cloud Function (\`askAssistant\`) with your \`OPENAI_API_KEY\` secret, every open-ended prompt routes to full Cloud AI automatically!`;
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

  const assistantHistory = [];
  let assistantRequestInProgress = false;

  function addAssistantMessage(text, type, engineLabel = "") {
    if (!assistantConversation) return null;
    const message = document.createElement("div");
    message.className = `assistant-message ${type}`;

    if (type === "assistant-reply") {
      const header = document.createElement("div");
      header.className = "assistant-msg-header";
      const label = document.createElement("span");
      label.textContent = engineLabel || "✨ Fusion AI";
      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "assistant-copy-btn";
      copyBtn.textContent = "Copy";
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(text);
          copyBtn.textContent = "✓ Copied";
          setTimeout(() => { copyBtn.textContent = "Copy"; }, 1400);
        } catch {
          copyBtn.textContent = "Copy failed";
        }
      });
      header.append(label, copyBtn);

      const content = document.createElement("div");
      content.className = "assistant-msg-content";
      renderSafeMarkdown(content, text);
      message.append(header, content);
    } else {
      message.textContent = text;
    }

    assistantConversation.append(message);
    assistantConversation.scrollTop = assistantConversation.scrollHeight;
    return message;
  }

  document.querySelectorAll(".assistant-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const promptText = chip.getAttribute("data-prompt");
      if (!promptText || !assistantInput || assistantRequestInProgress) return;
      assistantInput.value = promptText;
      assistantForm?.requestSubmit();
    });
  });

  clearAssistantBtn?.addEventListener("click", () => {
    if (assistantRequestInProgress || !assistantConversation) return;
    assistantHistory.length = 0;
    assistantConversation.replaceChildren();
    addAssistantMessage("**New chat started!** Ask anything — NBA, math, coding, or world facts.", "assistant-reply", "✨ Fusion AI");
    if (assistantInput) assistantInput.value = "";
    if (assistantAccessStatus) assistantAccessStatus.textContent = "New conversation ready.";
    assistantInput?.focus();
  });

  assistantForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const question = assistantInput?.value.trim() || "";
    if (!question || assistantRequestInProgress) return;

    const selectedMode = assistantModeSelect?.value || "fusion";
    assistantRequestInProgress = true;
    addAssistantMessage(question, "assistant-question");
    assistantHistory.push({ role: "user", content: question });
    if (assistantHistory.length > 12) assistantHistory.splice(0, assistantHistory.length - 12);

    if (assistantInput) assistantInput.disabled = true;
    if (assistantSubmitBtn) assistantSubmitBtn.disabled = true;
    if (clearAssistantBtn) clearAssistantBtn.disabled = true;
    if (assistantAccessStatus) assistantAccessStatus.textContent = "Thinking…";
    const pendingMessage = addAssistantMessage("Thinking…", "assistant-reply", "✨ Fusion AI");

    let answer = "";
    let engineUsed = "✨ Fusion Hybrid";

    try {
      const canTryCloud = liveFirebaseAvailable && getAuthMode() === "firebase" && !!firebaseAuth?.currentUser && !!firebaseApp;
      if (canTryCloud) {
        try {
          const askAssistant = httpsCallable(getFunctions(firebaseApp), "askAssistant");
          const result = await askAssistant({ messages: assistantHistory, mode: selectedMode });
          const cloudText = typeof result.data?.text === "string" ? result.data.text.trim() : "";
          if (cloudText) {
            answer = cloudText;
            engineUsed = "☁️ Cloud Fusion AI";
          }
        } catch (cloudErr) {
          console.info("Cloud AI unavailable, seamlessly switching to Fusion Hybrid Engine:", cloudErr?.code || cloudErr?.message);
        }
      }

      if (!answer) {
        answer = await buildFusionLocalReply(question, selectedMode, assistantHistory);
      }

      pendingMessage?.remove();
      addAssistantMessage(answer, "assistant-reply", engineUsed);
      assistantHistory.push({ role: "assistant", content: answer });
      if (assistantHistory.length > 12) assistantHistory.splice(0, assistantHistory.length - 12);
      if (assistantEngineBadge) assistantEngineBadge.textContent = engineUsed.includes("Cloud") ? "Cloud Active" : "Fusion Hybrid";
      if (assistantAccessStatus) assistantAccessStatus.textContent = `Answered via ${engineUsed}. Ask a follow-up anytime!`;
      if (assistantInput) assistantInput.value = "";
    } catch (error) {
      assistantHistory.pop();
      pendingMessage?.remove();
      addAssistantMessage("Something went wrong generating a response. Please try again.", "assistant-error");
      if (assistantAccessStatus) assistantAccessStatus.textContent = "Please try again.";
      console.error("Assistant error:", error);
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
      assistantForm?.requestSubmit();
    }
  });
}

/* -----------------------------------------------------
 * 17. BOOTSTRAP APP
 * ----------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  setupThemesAndSnow();

  refreshOnlineMemberCount();
  window.addEventListener("storage", event => {
    if (!event.key || event.key.startsWith(ONLINE_PRESENCE_PREFIX)) refreshOnlineMemberCount();
  });
  window.addEventListener("pagehide", () => {
    localStorage.removeItem(`${ONLINE_PRESENCE_PREFIX}${onlinePresenceSessionId}`);
    refreshOnlineMemberCount();
  });
  window.addEventListener("pageshow", () => updateOnlinePresence(getActiveUser()));
  setInterval(() => updateOnlinePresence(getActiveUser()), 25000);
  setupPublicProfileModal();

  // Language selector
  const langSelect = document.getElementById("languageSelect");
  const signInLanguageSelect = document.getElementById("signInLanguageSelect");
  if (langSelect && signInLanguageSelect) {
    signInLanguageSelect.replaceChildren(...Array.from(langSelect.options, option => option.cloneNode(true)));
  }
  const savedLanguage = localStorage.getItem("nba_hub_language");
  const supportedLanguage = savedLanguage && translations[savedLanguage] ? savedLanguage : "en";
  langSelect?.addEventListener("change", function () { setLanguage(this.value); });
  signInLanguageSelect?.addEventListener("change", function () { setLanguage(this.value); });

  // Timezone selector & clock
  const tzSelect = document.getElementById("timeZoneSelect");
  const signInTimeZoneSelect = document.getElementById("signInTimeZoneSelect");
  if (tzSelect) {
    if (signInTimeZoneSelect) {
      signInTimeZoneSelect.replaceChildren(...Array.from(tzSelect.options, option => option.cloneNode(true)));
    }
    const savedTimeZone = localStorage.getItem("nba_hub_timezone");
    if (savedTimeZone && Array.from(tzSelect.options).some(option => option.value === savedTimeZone)) {
      tzSelect.value = savedTimeZone;
    }
    if (signInTimeZoneSelect) signInTimeZoneSelect.value = tzSelect.value;

    const syncTimeZone = (source, companion) => {
      if (companion) companion.value = source.value;
      localStorage.setItem("nba_hub_timezone", source.value);
      updateTimeDisplay();
    };
    tzSelect.addEventListener("change", () => syncTimeZone(tzSelect, signInTimeZoneSelect));
    signInTimeZoneSelect?.addEventListener("change", () => syncTimeZone(signInTimeZoneSelect, tzSelect));
  }
  updateTimeDisplay();
  setInterval(updateTimeDisplay, 1000);

  // YouTube video player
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
      if (!candidate) {
        videoId = rawUrl;
      } else if (["youtube.com", "www.youtube.com", "m.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com"].includes(candidate.hostname)) {
        if (candidate.pathname === "/watch") videoId = candidate.searchParams.get("v") || "";
        else videoId = candidate.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})(?:$|\/)/)?.[1] || "";
      } else if (candidate.hostname === "youtu.be" || candidate.hostname === "www.youtu.be") {
        videoId = candidate.pathname.slice(1).split("/")[0];
      }
    } catch {
      videoId = "";
    }

    if (!/^[\w-]{11}$/.test(videoId)) {
      if (youtubeStatus) youtubeStatus.textContent = "Please enter a valid YouTube video URL or 11-character video ID.";
      if (youtubePlayer) {
        youtubePlayer.removeAttribute("src");
        youtubePlayer.hidden = true;
      }
      return;
    }
    if (youtubePlayer) {
      youtubePlayer.src = `https://www.youtube-nocookie.com/embed/${videoId}`;
      youtubePlayer.hidden = false;
    }
    if (youtubeStatus) youtubeStatus.textContent = "Video loaded. Playback is provided by YouTube.";
  });

  // Trivia Challenge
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
  let triviaRound = [];
  let triviaIndex = 0;
  let triviaPoints = 0;
  let selectedTriviaMode = "random";

  function renderTriviaCategoryFilters() {
    if (!triviaCategoryFilters) return;
    const categories = [...new Set(triviaQuestionBank.map(item => item.category))].sort();
    const options = [
      { value: "random", label: "🎲 Random Category" },
      { value: "all", label: "🌎 Mixed Topics" },
      ...categories.map(category => ({ value: category, label: category }))
    ];
    triviaCategoryFilters.replaceChildren();
    options.forEach(({ value, label }) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "trivia-category-btn";
      button.textContent = label;
      button.dataset.category = value;
      button.setAttribute("aria-pressed", String(value === selectedTriviaMode));
      if (value === selectedTriviaMode) button.classList.add("active");
      button.addEventListener("click", () => startTriviaRound(value));
      triviaCategoryFilters.append(button);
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
    triviaNextBtn.hidden = true;
    triviaNextBtn.textContent = "Next Question";
    triviaAnswers.replaceChildren();

    current.answers.forEach((answer, answerIndex) => {
      const option = document.createElement("button");
      option.type = "button";
      option.className = "trivia-answer-btn";
      option.textContent = answer;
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
    const categories = [...new Set(triviaQuestionBank.map(item => item.category))];
    const chosenCategory = mode === "random" ? categories[Math.floor(Math.random() * categories.length)] : mode;
    const pool = mode === "all" ? [...triviaQuestionBank] : triviaQuestionBank.filter(item => item.category === chosenCategory);
    triviaRound = pool.sort(() => Math.random() - 0.5).slice(0, Math.min(10, pool.length));
    triviaIndex = 0;
    triviaPoints = 0;
    renderTriviaCategoryFilters();
    showTriviaQuestion();
  }

  triviaNextBtn?.addEventListener("click", () => {
    if (triviaIndex === triviaRound.length - 1) startTriviaRound();
    else {
      triviaIndex += 1;
      showTriviaQuestion();
    }
  });
  startTriviaRound();

  // Fusion AI Assistant
  setupAssistant();

  // Help request form
  document.getElementById("helpRequestForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!(form instanceof HTMLFormElement) || !form.reportValidity()) return;

    const name = document.getElementById("helpName")?.value.trim() || "";
    const email = document.getElementById("helpEmail")?.value.trim() || "";
    const topic = document.getElementById("helpTopic")?.value || "Other";
    const message = document.getElementById("helpMessage")?.value.trim() || "";
    const status = document.getElementById("helpRequestStatus");
    const submitButton = form.querySelector("button[type='submit']");
    if (submitButton) submitButton.disabled = true;
    if (status) {
      status.className = "help-request-status";
      status.textContent = "Sending your request to the developer...";
    }

    try {
      const sent = await sendDeveloperEmail({ type: "help", name, email, topic, message });
      if (status) {
        status.className = "help-request-status success";
        status.textContent = sent
          ? "Your request was emailed to the developer. They can reply directly to your email address."
          : "An email draft opened. Press Send so the developer receives it.";
      }
      form.reset();
    } catch (error) {
      if (status) {
        status.className = "help-request-status error";
        status.textContent = `Could not send your request: ${error.message}`;
      }
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });

  // Search & player filter
  document.getElementById("searchBtn")?.addEventListener("click", executeSearch);
  document.getElementById("searchInput")?.addEventListener("keydown", (e) => { if (e.key === "Enter") executeSearch(); });
  document.getElementById("playerSearch")?.addEventListener("input", function () {
    const queryStr = this.value.toLowerCase().trim();
    document.querySelectorAll("#playersList li").forEach((item) => {
      item.style.display = item.textContent.toLowerCase().includes(queryStr) ? "block" : "none";
    });
  });

  refreshRegCaptcha();
  refreshPostCaptcha();
  setupAuthListeners();
  setupConfigModal();
  setupLiveChat();
  setupCommunityPosts();
  setupFeedback();
  setupAdminPanel();
  setupJsonManager();
  setLanguage(supportedLanguage);
  setupMemberGrowthChart();

  console.log("🎄🏀 NBA Hub initialized! Mode:", getAuthMode());
});
