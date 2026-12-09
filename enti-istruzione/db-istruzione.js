const databaseIstruzione = [
  {
    nome: "AIB — Associazione Italiana Biblioteche",
    settori: ["biblioteche", "digital"],
    province: ["TO", "ONLINE"],
    tipologia: "Associazione Professionale",
    costo: "A pagamento (agevolazioni soci)",
    modalita: "Online / Presenza",
    periodo: "Continuativo (calendario corsi)",
    focus: "Formazione trasversale e specialistica: catalogazione del libro antico, bibliotecario dell'infanzia, biblioteche scolastiche, servizi e gestione digitale.",
    email: "segreteria@aib.it",
    sito: "https://www.aib.it",
    testoBtn: "Sito AIB",
    pillole: [
      { tipo: "biblio", testo: "Biblioteche" },
      { tipo: "digital", testo: "Digital" }
    ]
  },
  {
    nome: "Conservatorio Statale di Musica \"Giuseppe Verdi\" — Torino",
    settori: ["biblioteche", "archivi"],
    province: ["TO"],
    tipologia: "Alta Formazione Musicale (AFAM)",
    costo: "Gratuito",
    modalita: "In presenza (Torino)",
    periodo: "Annuale (febbraio)",
    focus: "Corsi dedicati alla catalogazione della musica a stampa e del patrimonio musicale, competenza specialistica ad alto valore distintivo.",
    email: "protocollo@conservatoriotorino.eu",
    sito: "https://www.conservatoriotorino.eu",
    testoBtn: "Sito Conservatorio",
    pillole: [
      { tipo: "biblio", testo: "Biblioteche" },
      { tipo: "arch", testo: "Archivi" }
    ]
  },
  {
    nome: "Dicolab. Cultura al digitale",
    settori: ["digital", "biblioteche", "archivi", "musei", "accessibilita"],
    province: ["ONLINE"],
    tipologia: "Piattaforma Formativa MiC",
    costo: "Gratuito",
    modalita: "Online (asincrono / live)",
    periodo: "Continuativo (Open Badge)",
    focus: "Percorsi gratuiti sul mondo digitale rivolti a bibliotecari, archivisti, archeologi e operatori culturali: standard, metadati, digitalizzazione e accessibilità.",
    email: "info@dicolab.it",
    sito: "https://www.dicolab.it",
    testoBtn: "Vai a Dicolab",
    pillole: [
      { tipo: "digital", testo: "Digital" },
      { tipo: "biblio", testo: "Biblioteche" },
      { tipo: "arch", testo: "Archivi" },
      { tipo: "museo", testo: "Musei" },
      { tipo: "accessibilita", testo: "Accessibilità" }
    ]
  },
  {
    nome: "Casa di Carità Arti e Mestieri — Torino",
    settori: ["biblioteche"],
    province: ["TO"],
    tipologia: "Agenzia Formativa Accreditata",
    costo: "Gratuito / Finanziato (a bando)",
    modalita: "In presenza (Torino)",
    periodo: "Secondo attivazione bandi regionali",
    focus: "Percorso professionalizzante finalizzato al conseguimento della qualifica professionale di Tecnico Bibliotecario.",
    email: "info@casadicarita.org",
    sito: "https://www.casadicarita.org",
    testoBtn: "Sito Casa di Carità",
    pillole: [
      { tipo: "biblio", testo: "Biblioteche" }
    ]
  },
  {
    nome: "Fondazione Paideia — Centro Paideia",
    settori: ["accessibilita", "biblioteche", "digital"],
    province: ["TO", "ONLINE"],
    tipologia: "Fondazione / Ente Formativo",
    costo: "A pagamento",
    modalita: "In presenza (Torino) / Online",
    periodo: "Secondo calendario iniziative",
    focus: "Corsi sull'accessibilità editoriale, lettura inclusiva e progettazione/fruizione di libri in CAA (Comunicazione Aumentativa e Alternativa).",
    email: "info@fondazionepaideia.it",
    sito: "https://www.fondazionepaideia.it",
    testoBtn: "Sito Centro Paideia",
    pillole: [
      { tipo: "accessibilita", testo: "Accessibilità" },
      { tipo: "biblio", testo: "Biblioteche" },
      { tipo: "digital", testo: "Digital" }
    ]
  },
  {
    nome: "APRI — Associazione Piemontese Retinopatici e Ipovedenti",
    settori: ["accessibilita", "biblioteche", "musei", "digital"],
    province: ["TO", "ONLINE"],
    tipologia: "Associazione / Ente Terzo Settore",
    costo: "Variabile / Convenzioni",
    modalita: "In presenza (Torino) / Online",
    periodo: "Secondo programma formativo",
    focus: "Formazione sull'accessibilità per persone cieche e ipovedenti: lettura accessibile, accoglienza inclusiva, ausili e percorsi sensoriali/tattili.",
    email: "info@apri-onlus.it",
    sito: "https://www.apri-onlus.it",
    testoBtn: "Sito APRI",
    pillole: [
      { tipo: "accessibilita", testo: "Accessibilità" },
      { tipo: "biblio", testo: "Biblioteche" },
      { tipo: "museo", testo: "Musei" },
      { tipo: "digital", testo: "Digital" }
    ]
  },
  {
    nome: "Scuola di Archivistica, Paleografia e Diplomatica — Archivio di Stato di Torino",
    settori: ["archivi"],
    province: ["TO"],
    tipologia: "Scuola Ministeriale (MiC)",
    costo: "Gratuito (su selezione)",
    modalita: "In presenza (Torino)",
    periodo: "Biennale",
    focus: "Formazione tecnica e storica su archivistica generale e speciale, paleografia, diplomatica, tutela e gestione dei fondi archivistici.",
    email: "as-to@cultura.gov.it",
    sito: "https://archiviodistatotorino.beniculturali.it",
    testoBtn: "Sito Archivio di Stato",
    pillole: [
      { tipo: "arch", testo: "Archivi" }
    ]
  },
  {
    nome: "ANAI — Associazione Nazionale Archivistica Italiana (Piemonte e Valle d'Aosta)",
    settori: ["archivi", "digital"],
    province: ["TO", "ONLINE"],
    tipologia: "Associazione Professionale",
    costo: "A pagamento (agevolazioni soci)",
    modalita: "Online / Presenza",
    periodo: "Continuativo (calendario corsi)",
    focus: "Aggiornamento professionale su riordino e inventariazione, archivi digitali, conservazione, normativa e gestione documentale.",
    email: "piemonte@anai.org",
    sito: "https://anai.org",
    testoBtn: "Sito ANAI",
    pillole: [
      { tipo: "arch", testo: "Archivi" },
      { tipo: "digital", testo: "Digital" }
    ]
  },
  {
    nome: "ICOM Italia — Coordinamento Piemonte e Valle d'Aosta",
    settori: ["musei", "accessibilita"],
    province: ["TO", "ONLINE"],
    tipologia: "Consiglio Internazionale dei Musei",
    costo: "Variabile / Riservato soci o gratuito",
    modalita: "Presenza / Online",
    periodo: "Seminari e incontri periodici",
    focus: "Formazione e aggiornamento su gestione museale, accessibilità culturale, mediazione, sostenibilità e standard professionali dei musei.",
    email: "piemonte@icom-italia.org",
    sito: "https://icom-italia.org",
    testoBtn: "Sito ICOM Italia",
    pillole: [
      { tipo: "museo", testo: "Musei" },
      { tipo: "accessibilita", testo: "Accessibilità" }
    ]
  },
  {
    nome: "Fondazione Fitzcarraldo — Torino",
    settori: ["musei", "digital"],
    province: ["TO", "ONLINE"],
    tipologia: "Fondazione / Centro Studi e Formazione",
    costo: "A pagamento / A bando",
    modalita: "In presenza (Torino) / Online",
    periodo: "Corsi e laboratori annuali",
    focus: "Formazione pratica su progettazione culturale, gestione e valorizzazione di istituzioni museali, partecipazione del pubblico e innovazione digitale.",
    email: "info@fitzcarraldo.it",
    sito: "https://www.fitzcarraldo.it",
    testoBtn: "Sito Fitzcarraldo",
    pillole: [
      { tipo: "museo", testo: "Musei" },
      { tipo: "digital", testo: "Digital" }
    ]
  }
];
