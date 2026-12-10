// Texte für das Ramadan-Tagebuch. Arabische Begriffe nur in lateinischer Umschrift.
// VOR DEM VERÖFFENTLICHEN: Umschriften und Erklärungen von einer kundigen Person gegenlesen lassen.
'use strict';

const GEBETE = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

// w = Wort, d = Bedeutung, wann = wann man es sagt / was es ist
const WOERTER = [
  { w: 'Ramadan Mubarak', d: 'Einen gesegneten Ramadan!', wann: 'So gratuliert man sich zum Beginn des Ramadan.' },
  { w: 'Bismillah', d: 'Im Namen Allahs', wann: 'Das sagt man vor dem Essen und bevor man etwas beginnt.' },
  { w: 'Alhamdulillah', d: 'Alles Lob gehört Allah', wann: 'Das sagt man nach dem Essen oder wenn etwas Gutes passiert.' },
  { w: 'Sawm', d: 'das Fasten', wann: 'Vom Morgengrauen bis zum Sonnenuntergang nicht essen und trinken.' },
  { w: 'Suhur', d: 'die Mahlzeit vor dem Morgengrauen', wann: 'Sie gibt Kraft für den Fastentag.' },
  { w: 'Iftar', d: 'das Fastenbrechen', wann: 'Die Mahlzeit nach Sonnenuntergang, oft mit Datteln und Wasser.' },
  { w: 'Assalamu alaikum', d: 'Friede sei mit euch', wann: 'So grüßen sich Musliminnen und Muslime.' },
  { w: 'Wa alaikum assalam', d: 'Und mit euch sei Friede', wann: 'So antwortet man auf den Gruß.' },
  { w: 'SubhanAllah', d: 'Gepriesen sei Allah', wann: 'Das sagt man, wenn man etwas Wunderschönes sieht.' },
  { w: 'Allahu Akbar', d: 'Allah ist größer', wann: 'Diese Worte hört man beim Gebetsruf und im Gebet.' },
  { w: 'Adhan', d: 'der Gebetsruf', wann: 'Er ruft fünfmal am Tag zum Gebet.' },
  { w: 'Salah', d: 'das Gebet', wann: 'Musliminnen und Muslime beten fünfmal am Tag.' },
  { w: 'Dua', d: 'das Bittgebet', wann: 'Mit eigenen Worten mit Allah sprechen und ihn um etwas bitten.' },
  { w: 'InshaAllah', d: 'Wenn Allah will', wann: 'Das sagt man, wenn man über etwas in der Zukunft spricht.' },
  { w: 'MashaAllah', d: 'Was Allah gewollt hat', wann: 'Das sagt man, wenn man etwas Schönes bewundert.' },
  { w: 'JazakAllahu khairan', d: 'Möge Allah dich mit Gutem belohnen', wann: 'Ein schönes Danke!' },
  { w: 'Astaghfirullah', d: 'Ich bitte Allah um Vergebung', wann: 'Das sagt man, wenn man etwas falsch gemacht hat.' },
  { w: 'Masjid', d: 'die Moschee', wann: 'Hier beten die Menschen gemeinsam.' },
  { w: 'Imam', d: 'der Vorbeter', wann: 'Er leitet das gemeinsame Gebet in der Moschee.' },
  { w: 'Qur’an', d: 'der Koran', wann: 'Das heilige Buch der Musliminnen und Muslime.' },
  { w: 'Sura', d: 'ein Kapitel im Koran', wann: 'Der Koran hat 114 Suren.' },
  { w: 'Aya', d: 'ein Vers im Koran', wann: 'Jede Sure besteht aus Versen.' },
  { w: 'Tarawih', d: 'das Nachtgebet im Ramadan', wann: 'Es wird nach dem Isha-Gebet gebetet.' },
  { w: 'Sadaqa', d: 'eine freiwillige Spende', wann: 'Auch ein Lächeln oder Helfen kann Sadaqa sein.' },
  { w: 'Zakat', d: 'die Pflichtabgabe', wann: 'Ein Teil vom Vermögen wird an Bedürftige gegeben.' },
  { w: 'Laylat al-Qadr', d: 'die Nacht der Bestimmung', wann: 'Sie liegt in den letzten zehn Nächten des Ramadan.' },
  { w: 'Itikaf', d: 'das Verweilen in der Moschee', wann: 'Manche bleiben die letzten zehn Tage zum Beten in der Moschee.' },
  { w: 'Zakat al-Fitr', d: 'die Spende zum Fastenbrechen', wann: 'Sie wird vor dem Eid-Gebet gegeben, damit alle feiern können.' },
  { w: 'Eid al-Fitr', d: 'das Fest des Fastenbrechens', wann: 'Es wird nach dem Ramadan gefeiert.' },
  { w: 'Eid Mubarak', d: 'Ein gesegnetes Fest!', wann: 'So gratuliert man sich zum Eid.' },
];

const IDEEN = [
  'Schau abends nach der schmalen Mondsichel am Himmel.',
  'Sag vor jedem Essen „Bismillah“.',
  'Sag heute fünfmal „Alhamdulillah“ für etwas Schönes.',
  'Hilf beim Tischdecken für das Iftar.',
  'Probiere zum Iftar eine Dattel.',
  'Hilf nach dem Iftar beim Abräumen.',
  'Begrüße deine Familie heute mit „Assalamu alaikum“.',
  'Schenke jemandem ein Lächeln.',
  'Räume dein Zimmer auf, ohne dass dich jemand fragt.',
  'Hör den Adhan und zähle die „Allahu Akbar“.',
  'Male ein Bild für Oma, Opa oder die Nachbarn.',
  'Lerne eine kurze Sure oder ein Dua auswendig.',
  'Mach ein Dua für jemanden, den du lieb hast.',
  'Sei heute besonders geduldig, auch wenn du müde bist.',
  'Lass heute jemandem den Vortritt.',
  'Sag heute „JazakAllahu khairan“ statt Danke.',
  'Sprich heute kein böses Wort.',
  'Besuche mit deiner Familie die Moschee.',
  'Frag einen Erwachsenen nach einer Geschichte aus dem Koran.',
  'Lies oder höre heute eine Sure.',
  'Sammle Spielzeug oder Kleidung zum Spenden.',
  'Lege etwas von deinem Taschengeld in eine Spendendose.',
  'Teile deinen Lieblingssnack mit jemandem.',
  'Bring mit deinen Eltern den Nachbarn etwas zum Iftar.',
  'Ruf jemanden aus deiner Familie an und frag, wie es geht.',
  'Mach heute Abend ein besonderes Dua.',
  'Schreib eine kleine Danke-Karte für jemanden.',
  'Hilf deinen Eltern bei der Zakat al-Fitr.',
  'Bastle Deko für das Eid-Fest.',
  'Leg deine Kleidung für das Eid-Fest bereit.',
];

const SUCHWOERTER = ['RAMADAN', 'IFTAR', 'SUHUR', 'MOND', 'LATERNE', 'DATTEL', 'MOSCHEE', 'GEBET', 'KORAN', 'EID', 'FASTEN', 'STERN'];

if (WOERTER.length !== 30 || IDEEN.length !== 30) throw new Error('inhalt.js: es müssen je 30 Einträge sein');
module.exports = { GEBETE, WOERTER, IDEEN, SUCHWOERTER };
