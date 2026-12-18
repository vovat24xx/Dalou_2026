/* data.js — shared public menu data layer. Swap Store for API calls later. */
const DALOU_CONFIG = { storageKey: 'dalou_data_v1' };

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const euro = n => (n === null || n === '' || isNaN(n)) ? '' : Number(n).toLocaleString('de-DE', {minimumFractionDigits: 2, maximumFractionDigits: 2}) + ' €';

const P = (cat, nr, name, desc, price, extra = {}) => ({ id: `${cat}-${nr}`, cat, nr, name, desc, price, active: true, image: '', ...extra });
const DRINKS = ['Coca-Cola', 'Coca-Cola Zero', 'Fanta', 'Fanta Exotic', 'Mezzo-Mix', 'Sprite'];

const DEFAULT_DATA = {
  restaurant: {
    name: 'Dalou Imbiss Pizza & Döner',
    phone: '+49 000 0000000', // TODO: Telefonnummer eintragen
    address: 'Straße und Hausnummer, PLZ Ort', // TODO: Adresse bestätigen
    email: '',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dalou+Imbiss+Pizza+%26+D%C3%B6ner',
    note: 'Vorbestellen zur Abholung per Telefon oder WhatsApp.'
  },
  hours: ['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'].map(day => ({ day, open: '', close: '', closed: false })),
  categories: [
    { id: 'doener', name: 'Döner & Falafel' }, { id: 'pizza', name: 'Pizza' }, { id: 'burger', name: 'Burger' },
    { id: 'finger', name: 'Fingerfood' }, { id: 'salat', name: 'Salate' },
    { id: 'drinks', name: 'Getränke' }, { id: 'extras', name: 'Beilagen & Extras' }
  ],
  products: [
    P('doener', 1, 'Döner', 'Salat, Zwiebeln, Weiß-/Blaukraut, Tomaten, Gurken, im Fladenbrot', 6.80, { image: 'assets/images/doner-table.jpg' }),
    P('doener', 2, 'Dürüm-Döner', 'Salat, Zwiebeln, Weiß-/Blaukraut, Tomaten, Gurken, im Yufkabrot', 7.50),
    P('doener', 3, 'Vegetarischer Döner', 'Weißkäse, Salat, Zwiebeln, Weiß-/Blaukraut, Tomaten, Gurken', 5.50),
    P('doener', 4, 'Vegetarischer Dürüm-Döner', 'Weißkäse, Salat, Zwiebeln, Weiß-/Blaukraut, Tomaten, Gurken', 6.00),
    P('doener', 5, 'Falafel-Döner', 'Falafel, Salat, Zwiebeln, Weiß-/Blaukraut, Tomaten, Gurken', 6.50),
    P('doener', 6, 'Falafel-Dürüm', 'Falafel, Salat, Zwiebeln, Weiß-/Blaukraut, Tomaten, Gurken', 7.00),
    P('doener', 7, 'Dönerbox Pommes oder Salat', 'Preis bitte prüfen. Saucen: Joghurtsauce, mit oder ohne Knoblauch, Scharfe Sauce, Cocktailsauce', 6.80),
    P('doener', 8, 'Dönerbox nur Fleisch', 'Saucen: Joghurtsauce, mit oder ohne Knoblauch, Scharfe Sauce, Cocktailsauce', 10.00),
    P('doener', 9, 'Dönerteller Pommes und Salat', 'Saucen: Joghurtsauce, mit oder ohne Knoblauch, Scharfe Sauce, Cocktailsauce', 10.00),
    ...[['Hamburger',7.40,11.40],['Cheeseburger',7.60,11.60],['Chickenburger',7.60,11.60],['Chicken-Cheeseburger',7.80,11.80],
        ['Kara-Cheeseburger (scharf)',7.90,11.90],['Doppel-Hamburger',9.40,13.40],['Doppel-Cheeseburger',9.60,13.60],
        ['Doppel-Chickenburger',9.60,13.60],['Doppel-Chicken-Cheeseburger',9.80,13.80],['Doppel-Kara-Cheeseburger (scharf)',9.90,null]]
      .map(([n, a, b], i) => P('burger', 70 + i, n, 'Einzeln oder im Menü mit Pommes und Getränk', a, { label: 'Einzeln', price2: b, label2: 'Menü', ...(i === 0 ? { image: 'assets/images/burger.jpg' } : {}) })),
    ...[['6 Chicken Wings',6],['12 Chicken Wings',11],['6 Hot Wings',6],['12 Hot Wings',11],['5 Chicken Fingers',7],['12 Chicken Fingers',13],
        ['6 Chicken Nuggets',5],['12 Chicken Nuggets',9],['5 Mozzarella Sticks',4],['10 Mozzarella Sticks',7.5]]
      .map(([n, pr], i) => P('finger', 80 + i, n, '', pr, i === 6 ? { image: 'assets/images/nuggets.jpg' } : {})),
    ...[['Tomatensalat',6.5],['Gemischter Salat',6.5],['Thunfischsalat',7.9],['Hähnchensalat',7.9],['Tomaten-Mozzarella-Salat',7.9],['Nizza-Salat',8.5]]
      .map(([n, pr], i) => P('salat', 60 + i, n, '', pr)),
    ...DRINKS.map((n, i) => P('drinks', 'a' + i, n, '0,33 l', 2.25)),
    ...DRINKS.filter(n => n !== 'Fanta Exotic').map((n, i) => P('drinks', 'b' + i, n, '1,0 l', 3.50)),
    P('drinks', 'c1', 'Lift Apfelschorle', '0,5 l', 2.50), P('drinks', 'c2', 'Uludag Gazoz', '0,33 l', 2.50), P('drinks', 'c3', 'Ayran', '0,2 l', 1.50),
    P('extras', 90, 'Pommes Frites', 'Portion nach Größe', 3.00, { label: 'klein', price2: 3.50, label2: 'groß' }),
    P('extras', 91, 'Extra Fleisch', 'Zusatz zu jedem Gericht', 1.00),
    P('extras', 92, 'Extra Käse', 'Zusatz zu jedem Gericht', 1.00),
    P('pizza', 100, 'Pizza-Auswahl', 'Frisch gebacken. Aktuelle Auswahl und Preise vor Ort.', null, { image: 'assets/images/pizza.jpg' })
  ],
  /* Echte Projektfotos: keine Illustrationen oder externen Platzhalter */
  gallery: [
    { src: 'assets/images/doner-table.jpg', label: 'Döner & Beilagen' },
    { src: 'assets/images/pizza.jpg', label: 'Pizza' },
    { src: 'assets/images/burger.jpg', label: 'Burger' },
    { src: 'assets/images/nuggets.jpg', label: 'Fingerfood' },
    { src: 'assets/images/restaurant-exterior.jpg', label: 'Dalou Imbiss' }
  ]
};

const Store = {
  load() {
    try { const raw = localStorage.getItem(DALOU_CONFIG.storageKey); if (raw) return JSON.parse(raw); } catch (e) { console.warn('Storage read failed', e); }
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  },
  save(data) {
    try { localStorage.setItem(DALOU_CONFIG.storageKey, JSON.stringify(data)); return true; }
    catch (e) { alert('Speichern fehlgeschlagen (Speicher voll?). Bitte kleinere Bilder verwenden.'); return false; }
  },
  reset() { localStorage.removeItem(DALOU_CONFIG.storageKey); }
};
