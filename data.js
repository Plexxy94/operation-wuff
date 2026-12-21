// Inhalte der Seite. Wird später aus Notion aktualisiert.
window.WUFF = {
  name: "Rudolf",        // vorläufiger Name
  einzug: "2027-01-08",  // frühestens
  stationen: [
    { titel: "Die Idee",         text: "Wir wollen beide einen Hund. Der Gedanke wird zum Plan.", status: "done" },
    { titel: "Die Rasse",        text: "Ruhig, treu, familienfreundlich: Es wird ein Eurasier.",   status: "done" },
    { titel: "Der Besuch",       text: "Wir lernen die Welpen kennen und verlieben uns sofort.",   status: "done" },
    { titel: "Reserviert",       text: "Unser Rüde ist reserviert. Jetzt wird es ernst!",          status: "done" },
    { titel: "Die Vorbereitung", text: "Körbchen, Leine, Napf: Die Einkaufsliste wird abgehakt.",  status: "now"  },
    { titel: "Der Einzug",       text: "Frühestens ab dem 8. Januar zieht er bei uns ein.",                             status: "todo" },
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
  // Aufgaben: [Text, erledigt]
  aufgaben: [
    ["Namen festlegen", false],
    ["Abholtermin mit dem Züchter vereinbaren", false],
    ["Kaufvertrag und Papiere vom Züchter prüfen", false],
    ["Futterprobe und aktuelles Futter beim Züchter erfragen", false],
    ["Welpensichere Wohnung herstellen", false],
    ["Schlafplatz, Laufstall und Rückzugsort festlegen", false],
    ["Garten aufräumen und pflegen", false],
    ["Zugang zum Vorgarten erleichtern", false],
    ["Katzenklo absichern", false],
    ["Katzen: erhöhte Futterstelle", false],
    ["Dokumentenmappe anlegen", false],
    ["Tierarzt in der Nähe auswählen und ersten Check-up planen", false],
    ["Notdienst-Tierklinik heraussuchen und Nummer speichern", false],
    ["Impfplan und Entwurmung im Kalender eintragen", false],
    ["Floh- und Zeckenschutz mit dem Tierarzt klären", false],
    ["Kastration und Zahnwechsel mit dem Tierarzt besprechen", false],
    ["Ersten Tierarzt-Check durchführen", false],
    ["Hund bei TASSO oder FINDEFIX registrieren", false],
    ["Hundehaftpflicht abschließen", false],
    ["OP-Versicherung prüfen und entscheiden", false],
    ["Hundesteuer anmelden", false],
    ["Hundeschule oder Welpenkurs recherchieren und anmelden", false],
    ["Urlaubsbetreuung klären", true],
    ["Plan für Fütterung, Gassi-Zeiten und Stubenreinheit aufstellen", true],
    ["Betreuung in den ersten Tagen nach dem Einzug vereinbaren", true],
    ["Garten auf Lücken und Giftpflanzen prüfen", true]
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
