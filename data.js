// Inhalte der Seite. Wird später aus Notion aktualisiert.
window.WUFF = {
  name: null,            // z. B. "Bruno" sobald der Name feststeht
  einzug: null,          // z. B. "2027-01-16" für den Countdown, sonst null
  stationen: [
    { titel: "Die Idee",         text: "Wir wollen beide einen Hund. Der Gedanke wird zum Plan.", status: "done" },
    { titel: "Die Rasse",        text: "Ruhig, treu, familienfreundlich: Es wird ein Eurasier.",   status: "done" },
    { titel: "Der Besuch",       text: "Wir lernen die Welpen kennen und verlieben uns sofort.",   status: "done" },
    { titel: "Reserviert",       text: "Unser Rüde ist reserviert. Jetzt wird es ernst!",          status: "done" },
    { titel: "Die Vorbereitung", text: "Körbchen, Leine, Napf: Die Einkaufsliste wird abgehakt.",  status: "now"  },
    { titel: "Der Einzug",       text: "Bald zieht er bei uns ein.",                               status: "todo" },
    { titel: "Die erste Runde",  text: "Erster Spaziergang, erstes Abenteuer.",                    status: "todo" }
  ],
  steckbrief: [
    ["Geschlecht", "Rüde"],
    ["Rasse", "Eurasier"],
    ["Charakter", "Ruhig, menschenbezogen, eigenwillig"],
    ["Größe", "ca. 48 bis 60 cm"],
    ["Gewicht", "ca. 18 bis 32 kg"],
    ["Lebenserwartung", "11 bis 14 Jahre"]
  ],
  liste: [
    { gruppe: "Schlafen und Ruhe", icon: "🛏️", punkte: [
      ["Hundebett / Liegekissen", true], ["2 waschbare Decken", false], ["Rückzugsort für zu Hause", false] ] },
    { gruppe: "Fressen und Trinken", icon: "🍖", punkte: [
      ["Futter- und Wassernapf", true], ["Rutschfeste Unterlage", true], ["Welpenfutter", false],
      ["Aufbewahrungsbox fürs Futter", false], ["Trainingsleckerlis", false], ["Kauartikel", false], ["Schleckmatte oder Kong", false] ] },
    { gruppe: "Gassi und Unterwegs", icon: "🦮", punkte: [
      ["Halsband", false], ["Geschirr", false], ["Leine", false], ["Schleppleine", true], ["Adressanhänger", false],
      ["Kotbeutel und Spender", true], ["Reisenapf und Wasserflasche", false], ["Transportbox oder Matte", true],
      ["Leuchthalsband oder Reflektorband", false], ["Clicker", true], ["Leckerlitasche", false] ] },
    { gruppe: "Pflege und Gesundheit", icon: "🧼", punkte: [
      ["Bürste und Kamm", false], ["Zeckenzange", true], ["Mildes Hundeshampoo", true], ["Krallenzange", false],
      ["Zahnpflege-Set", false], ["Handtücher für den Hund", true], ["Erste-Hilfe-Set", false], ["Fieberthermometer", false] ] },
    { gruppe: "Spielzeug", icon: "🧸", punkte: [
      ["Kauspielzeug", false], ["Plüschspielzeug", false], ["Zerrspielzeug", false], ["Schnüffelteppich", false] ] },
    { gruppe: "Zuhause", icon: "🏠", punkte: [
      ["Enzymreiniger", false], ["Küchenrolle und Putzlappen", false], ["Kabelschutz", false], ["Türgitter", false] ] }
  ],
  galerie: [
    ["welpe-01.jpg", "Der Blick nach oben"],
    ["welpe-02.jpg", "Träumer"],
    ["welpe-07.jpg", "Hört da jemand zu?"],
    ["welpe-04.jpg", "Sonnenbad"],
    ["welpe-03.jpg", "Zwei Entdecker"],
    ["welpe-09.jpg", "Flauschalarm"],
    ["welpe-11.jpg", "Große Augen"],
    ["welpe-08.jpg", "Erster Heulversuch"],
    ["welpe-10.jpg", "Neugierig"],
    ["welpe-12.jpg", "Auf Erkundungstour"],
    ["welpe-05.jpg", "Kuschelzeit"],
    ["welpe-06.jpg", "Müde Welpen"]
  ]
};
