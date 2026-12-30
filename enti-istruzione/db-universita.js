// Database corsi universitari MAB (L-1, LM-5, LM-89 / LM-2, AFAM, Telematiche)
// Aggiungi nuovi oggetti all'array databaseUniversita seguendo lo schema qui sotto.
const databaseUniversita = [
  {
    "ateneo": "Università di Torino",
    "citta": "Torino",
    "provincia": "TO",
    "regioni": [
      "piemonte"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Beni culturali",
    "focus": "Base triennale per biblioteche, archivi e musei; sede di riferimento per il percorso magistrale librario/documentario.",
    "fonte": "GuidaLaurea (MUR 14/12/2026)",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Accademia Albertina di Belle Arti di Torino",
    "citta": "Torino",
    "provincia": "TO",
    "regioni": ["piemonte"],
    "livello": "afam",
    "classe": "Diploma I liv. (AFAM)",
    "corso": "Comunicazione e valorizzazione del patrimonio artistico contemporaneo",
    "focus": "Triennio AFAM (Dipartimento di Comunicazione e Didattica dell'Arte): fruizione, divulgazione, curatela e allestimento del contemporaneo; accesso con diploma secondario ed esame di ammissione.",
    "fonte": "Accademia Albertina (scheda ufficiale)",
    "sito": "https://albertina-academy.it/scuola/comunicazione-e-valorizzazione-del-patrimonio-artistico-contemporaneo/"
  },
  {
    "ateneo": "Accademia Albertina di Belle Arti di Torino",
    "citta": "Torino",
    "provincia": "TO",
    "regioni": ["piemonte"],
    "livello": "afam",
    "classe": "Diploma II liv. (AFAM)",
    "corso": "Comunicazione e valorizzazione del patrimonio artistico contemporaneo",
    "focus": "Biennio AFAM: critica, pratiche curatoriali, management e sistemi dell'arte contemporanea; accesso diretto da I livello Albertina o selezione/colloquio (eventuali debiti fino a 30 CFU).",
    "fonte": "Accademia Albertina (scheda ufficiale)",
    "sito": "https://albertina-academy.it/scuola/comunicazione-e-valorizzazione-del-patrimonio-artistico-contemporaneo/"
  },
  {
    "ateneo": "Università di Torino",
    "citta": "Torino",
    "provincia": "TO",
    "regioni": [
      "piemonte"
    ],
    "livello": "lm5",
    "classe": "LM-5",
    "corso": "Scienze del libro, del documento, del patrimonio culturale",
    "focus": "Magistrale specifica per archivi, biblioteche e documenti.",
    "fonte": "CorsiUniversitari (2026/27)",
    "sito": "https://www.corsiuniversitari.info/classe/lm-5"
  },
  {
    "ateneo": "Università di Torino",
    "citta": "Torino",
    "provincia": "TO",
    "regioni": [
      "piemonte"
    ],
    "livello": "lm89",
    "classe": "LM-89",
    "corso": "Storia dell'arte",
    "focus": "Indirizzo storico-artistico e museale.",
    "fonte": "Unistrasi (2026/27)",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Università degli Studi di Milano (Statale)",
    "citta": "Milano",
    "provincia": "MI",
    "regioni": [
      "lombardia"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Scienze dei beni culturali / Ancient Civilizations for the Contemporary World (EN)",
    "focus": "Triennale L-1 con percorso in inglese disponibile.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università Cattolica del Sacro Cuore",
    "citta": "Milano",
    "provincia": "MI",
    "regioni": [
      "lombardia"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Scienze dei beni culturali",
    "focus": "Formazione triennale su patrimonio culturale.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università Cattolica del Sacro Cuore",
    "citta": "Milano",
    "provincia": "MI",
    "regioni": [
      "lombardia"
    ],
    "livello": "lm89",
    "classe": "LM-89 / LM-2",
    "corso": "Archeologia e storia dell'arte",
    "focus": "Interclasse LM-89 con LM-2.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "IULM Milano",
    "citta": "Milano",
    "provincia": "MI",
    "regioni": [
      "lombardia"
    ],
    "livello": "lm89",
    "classe": "LM-89",
    "corso": "Arte, valorizzazione e mercato",
    "focus": "Taglio gestionale e di valorizzazione.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Università di Pavia",
    "citta": "Pavia / Cremona",
    "provincia": "PV/CR",
    "regioni": [
      "lombardia"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Scienze letterarie e dei beni culturali (Cremona)",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Pavia",
    "citta": "Pavia / Cremona",
    "provincia": "PV/CR",
    "regioni": [
      "lombardia"
    ],
    "livello": "lm89",
    "classe": "LM-89",
    "corso": "Storia e valorizzazione dei beni culturali / Metodi e tecnologie per la storia dell'arte",
    "focus": "Magistrale LM-89.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Università di Bergamo",
    "citta": "Bergamo",
    "provincia": "BG",
    "regioni": [
      "lombardia"
    ],
    "livello": "lm5",
    "classe": "LM-5 / LM-92",
    "corso": "Valorizzazione del patrimonio culturale materiale e immateriale",
    "focus": "Doppia classe LM-5 e LM-92 (verifica elenco 2026/27).",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/lm-5-archivistica-e-biblioteconomia/"
  },
  {
    "ateneo": "Università Ca' Foscari Venezia",
    "citta": "Venezia",
    "provincia": "VE",
    "regioni": [
      "veneto"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Conservazione e gestione dei beni e delle attività culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università Ca' Foscari Venezia",
    "citta": "Venezia",
    "provincia": "VE",
    "regioni": [
      "veneto"
    ],
    "livello": "lm5",
    "classe": "LM-5",
    "corso": "Scienze archivistiche e biblioteconomiche (interateneo)",
    "focus": "Magistrale LM-5.",
    "fonte": "CorsiUniversitari",
    "sito": "https://www.corsiuniversitari.info/classe/lm-5"
  },
  {
    "ateneo": "Università Ca' Foscari Venezia",
    "citta": "Venezia",
    "provincia": "VE",
    "regioni": [
      "veneto"
    ],
    "livello": "lm89",
    "classe": "LM-89",
    "corso": "Storia delle arti e conservazione dei beni artistici",
    "focus": "Magistrale LM-89.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Università Iuav di Venezia",
    "citta": "Venezia",
    "provincia": "VE",
    "regioni": [
      "veneto"
    ],
    "livello": "lm89",
    "classe": "LM-89",
    "corso": "Curating Arts and Heritage in Intercultural Perspectives (EN)",
    "focus": "Magistrale in inglese.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Università di Padova",
    "citta": "Padova",
    "provincia": "PD",
    "regioni": [
      "veneto"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Storia e tutela dei beni artistici e musicali / Archeologia",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Verona",
    "citta": "Verona",
    "provincia": "VR",
    "regioni": [
      "veneto"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Beni culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Udine",
    "citta": "Udine",
    "provincia": "UD",
    "regioni": [
      "friuli-venezia-giulia"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Beni culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Genova",
    "citta": "Genova",
    "provincia": "GE",
    "regioni": [
      "liguria"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Conservazione dei beni culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Genova",
    "citta": "Genova",
    "provincia": "GE",
    "regioni": [
      "liguria"
    ],
    "livello": "lm89",
    "classe": "LM-89",
    "corso": "Storia dell'arte e valorizzazione del patrimonio artistico",
    "focus": "Magistrale LM-89.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Università di Parma",
    "citta": "Parma",
    "provincia": "PR",
    "regioni": [
      "emilia-romagna"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Beni artistici, librari e dello spettacolo",
    "focus": "Taglio librario in triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Bologna",
    "citta": "Ravenna / Bologna",
    "provincia": "RA/BO",
    "regioni": [
      "emilia-romagna"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Beni culturali (Ravenna)",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Bologna",
    "citta": "Ravenna",
    "provincia": "RA",
    "regioni": [
      "emilia-romagna"
    ],
    "livello": "lm5",
    "classe": "LM-5",
    "corso": "Scienze del libro e del documento",
    "focus": "Magistrale LM-5.",
    "fonte": "CorsiUniversitari",
    "sito": "https://www.corsiuniversitari.info/classe/lm-5"
  },
  {
    "ateneo": "Università di Bologna",
    "citta": "Ravenna / Bologna",
    "provincia": "RA/BO",
    "regioni": [
      "emilia-romagna"
    ],
    "livello": "lm89",
    "classe": "LM-89 / LM-2",
    "corso": "Beni archeologici, artistici e del paesaggio / Arti visive",
    "focus": "Interclasse e varianti LM-89.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Università di Firenze",
    "citta": "Firenze",
    "provincia": "FI",
    "regioni": [
      "toscana"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Storia e tutela dei beni archeologici, artistici, archivistici e librari",
    "focus": "Taglio archivistico e librario in L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Firenze",
    "citta": "Firenze",
    "provincia": "FI",
    "regioni": [
      "toscana"
    ],
    "livello": "lm5",
    "classe": "LM-5",
    "corso": "Scienze archivistiche e biblioteconomiche",
    "focus": "Magistrale LM-5.",
    "fonte": "CorsiUniversitari",
    "sito": "https://www.corsiuniversitari.info/classe/lm-5"
  },
  {
    "ateneo": "Università di Pisa",
    "citta": "Pisa",
    "provincia": "PI",
    "regioni": [
      "toscana"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Scienze dei beni culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Siena",
    "citta": "Siena / Arezzo",
    "provincia": "SI/AR",
    "regioni": [
      "toscana"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Scienze storiche e del patrimonio culturale / Patrimonio culturale, territorio, turismo sostenibile",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Siena",
    "citta": "Siena",
    "provincia": "SI",
    "regioni": [
      "toscana"
    ],
    "livello": "lm89",
    "classe": "LM-89 / LM-2",
    "corso": "Archeologie e storie dell'arte",
    "focus": "Interclasse LM-89 con LM-2.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Università di Perugia",
    "citta": "Perugia",
    "provincia": "PG",
    "regioni": [
      "umbria"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Beni culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Perugia",
    "citta": "Perugia",
    "provincia": "PG",
    "regioni": [
      "umbria"
    ],
    "livello": "lm89",
    "classe": "LM-89 / LM-2",
    "corso": "Archeologia e storia dell'arte",
    "focus": "Interclasse LM-89 con LM-2.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Università di Macerata",
    "citta": "Macerata",
    "provincia": "MC",
    "regioni": [
      "marche"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Beni culturali e turismo",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Macerata",
    "citta": "Macerata",
    "provincia": "MC",
    "regioni": [
      "marche"
    ],
    "livello": "lm5",
    "classe": "LM-5",
    "corso": "Progettazione, gestione e conservazione di archivi digitali nativi e digitalizzati",
    "focus": "Magistrale LM-5.",
    "fonte": "CorsiUniversitari",
    "sito": "https://www.corsiuniversitari.info/classe/lm-5"
  },
  {
    "ateneo": "Università di Macerata",
    "citta": "Macerata",
    "provincia": "MC",
    "regioni": [
      "marche"
    ],
    "livello": "lm89",
    "classe": "LM-89",
    "corso": "Management dei beni culturali",
    "focus": "Magistrale LM-89.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Sapienza Università di Roma",
    "citta": "Roma",
    "provincia": "RM",
    "regioni": [
      "lazio"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Studi storico-artistici / Scienze archeologiche",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Sapienza Università di Roma",
    "citta": "Roma",
    "provincia": "RM",
    "regioni": [
      "lazio"
    ],
    "livello": "lm5",
    "classe": "LM-5",
    "corso": "Archivistica e biblioteconomia",
    "focus": "Magistrale LM-5.",
    "fonte": "CorsiUniversitari",
    "sito": "https://www.corsiuniversitari.info/classe/lm-5"
  },
  {
    "ateneo": "Università di Roma Tor Vergata",
    "citta": "Roma",
    "provincia": "RM",
    "regioni": [
      "lazio"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Beni culturali (archeologici, artistici, musicali e dello spettacolo)",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università degli Studi Roma Tre",
    "citta": "Roma",
    "provincia": "RM",
    "regioni": [
      "lazio"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Archeologia e storia dell'arte",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università della Tuscia",
    "citta": "Viterbo / Rieti",
    "provincia": "VT/RI",
    "regioni": [
      "lazio"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Scienze dei beni culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università della Tuscia",
    "citta": "Rieti",
    "provincia": "RI",
    "regioni": [
      "lazio"
    ],
    "livello": "lm5",
    "classe": "LM-5",
    "corso": "Archival science and AI (EN)",
    "focus": "Magistrale LM-5 in inglese.",
    "fonte": "CorsiUniversitari",
    "sito": "https://www.corsiuniversitari.info/classe/lm-5"
  },
  {
    "ateneo": "Università di Cassino e del Lazio Meridionale",
    "citta": "Cassino",
    "provincia": "FR",
    "regioni": [
      "lazio"
    ],
    "livello": "lm89",
    "classe": "LM-89",
    "corso": "Metodi e tecnologie per il patrimonio culturale",
    "focus": "Magistrale LM-89.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Università G. d'Annunzio Chieti-Pescara",
    "citta": "Chieti-Pescara",
    "provincia": "CH/PE",
    "regioni": [
      "abruzzo"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Beni culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università G. d'Annunzio Chieti-Pescara",
    "citta": "Chieti-Pescara",
    "provincia": "CH/PE",
    "regioni": [
      "abruzzo"
    ],
    "livello": "lm5",
    "classe": "LM-5",
    "corso": "Studi storici e patrimonio scrittorio dall'antichità all'età contemporanea",
    "focus": "Magistrale LM-5.",
    "fonte": "CorsiUniversitari",
    "sito": "https://www.corsiuniversitari.info/classe/lm-5"
  },
  {
    "ateneo": "Università dell'Aquila",
    "citta": "L'Aquila",
    "provincia": "AQ",
    "regioni": [
      "abruzzo"
    ],
    "livello": "lm89",
    "classe": "LM-89",
    "corso": "Arte e patrimonio culturale",
    "focus": "Magistrale LM-89.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Università del Molise",
    "citta": "Campobasso",
    "provincia": "CB",
    "regioni": [
      "molise"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Lettere e beni culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Salerno",
    "citta": "Fisciano",
    "provincia": "SA",
    "regioni": [
      "campania"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Scienze dei beni culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Salerno",
    "citta": "Fisciano",
    "provincia": "SA",
    "regioni": [
      "campania"
    ],
    "livello": "lm5",
    "classe": "LM-5",
    "corso": "Gestione e valorizzazione degli archivi e delle biblioteche",
    "focus": "Magistrale LM-5.",
    "fonte": "CorsiUniversitari",
    "sito": "https://www.corsiuniversitari.info/classe/lm-5"
  },
  {
    "ateneo": "Università Federico II",
    "citta": "Napoli",
    "provincia": "NA",
    "regioni": [
      "campania"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Archeologia, storia delle arti e scienze del patrimonio culturale",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università Federico II",
    "citta": "Napoli",
    "provincia": "NA",
    "regioni": [
      "campania"
    ],
    "livello": "lm89",
    "classe": "LM-89",
    "corso": "Patrimonio culturale, storia delle arti e museologia",
    "focus": "Taglio museologico esplicito.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Università L'Orientale / Suor Orsola Benincasa",
    "citta": "Napoli",
    "provincia": "NA",
    "regioni": [
      "campania"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Culture antiche e archeologia / Scienze dei beni culturali, turismo, arte, archeologia",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università della Campania Luigi Vanvitelli",
    "citta": "Caserta / Napoli",
    "provincia": "CE/NA",
    "regioni": [
      "campania"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Conservazione dei beni culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Bari Aldo Moro",
    "citta": "Bari",
    "provincia": "BA",
    "regioni": [
      "puglia"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Scienze dei beni culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Bari Aldo Moro",
    "citta": "Bari",
    "provincia": "BA",
    "regioni": [
      "puglia"
    ],
    "livello": "lm5",
    "classe": "LM-5",
    "corso": "Patrimonio digitale. Musei, archivi, biblioteche",
    "focus": "Magistrale LM-5.",
    "fonte": "CorsiUniversitari",
    "sito": "https://www.corsiuniversitari.info/classe/lm-5"
  },
  {
    "ateneo": "Università del Salento",
    "citta": "Lecce",
    "provincia": "LE",
    "regioni": [
      "puglia"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Beni culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Foggia",
    "citta": "Foggia",
    "provincia": "FG",
    "regioni": [
      "puglia"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Patrimonio e turismo culturale",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università della Basilicata",
    "citta": "Matera / Potenza",
    "provincia": "MT/PZ",
    "regioni": [
      "basilicata"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Operatore dei beni culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università della Basilicata",
    "citta": "Matera / Potenza",
    "provincia": "MT/PZ",
    "regioni": [
      "basilicata"
    ],
    "livello": "lm89",
    "classe": "LM-89 / LM-2",
    "corso": "Archeologia e storia dell'arte",
    "focus": "Interclasse LM-89 con LM-2.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Università della Calabria",
    "citta": "Rende",
    "provincia": "CS",
    "regioni": [
      "calabria"
    ],
    "livello": "lm89",
    "classe": "LM-89",
    "corso": "Scienze storiche e del patrimonio culturale",
    "focus": "Magistrale LM-89.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Università di Palermo",
    "citta": "Palermo / Agrigento",
    "provincia": "PA/AG",
    "regioni": [
      "sicilia"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Beni culturali. Conoscenza, gestione, valorizzazione",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Palermo",
    "citta": "Agrigento",
    "provincia": "AG",
    "regioni": [
      "sicilia"
    ],
    "livello": "lm89",
    "classe": "LM-89",
    "corso": "Educazione al patrimonio archeologico e artistico",
    "focus": "Magistrale LM-89.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Università di Catania",
    "citta": "Catania",
    "provincia": "CT",
    "regioni": [
      "sicilia"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Beni culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Messina",
    "citta": "Messina / Noto",
    "provincia": "ME/SR",
    "regioni": [
      "sicilia"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Archeologia e storia dell'arte / Beni archeologici (Noto)",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Cagliari",
    "citta": "Cagliari",
    "provincia": "CA",
    "regioni": [
      "sardegna"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Beni culturali archeologici, storico-artistici e archivistici",
    "focus": "Taglio archivistico in triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Sassari",
    "citta": "Sassari",
    "provincia": "SS",
    "regioni": [
      "sardegna"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Scienze dei beni culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Trento",
    "citta": "Trento",
    "provincia": "TN",
    "regioni": [
      "trentino-alto-adige"
    ],
    "livello": "l1",
    "classe": "L-1",
    "corso": "Beni culturali",
    "focus": "Triennale L-1.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università di Trento",
    "citta": "Trento",
    "provincia": "TN",
    "regioni": [
      "trentino-alto-adige"
    ],
    "livello": "lm89",
    "classe": "LM-89",
    "corso": "Storia dell'arte e studi museali",
    "focus": "Taglio museale esplicito.",
    "fonte": "Unistrasi",
    "sito": "https://dipartimento.unistrasi.it/public/articoli/1643/infografica-2026-2027.pdf"
  },
  {
    "ateneo": "Università degli Studi Guglielmo Marconi",
    "citta": "Online",
    "provincia": "ONLINE",
    "regioni": [
      "tutte"
    ],
    "livello": "telematica",
    "classe": "L-1",
    "corso": "Beni culturali",
    "focus": "Ateneo telematico.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università Telematica Internazionale Uninettuno",
    "citta": "Online",
    "provincia": "ONLINE",
    "regioni": [
      "tutte"
    ],
    "livello": "telematica",
    "classe": "L-1",
    "corso": "Conservazione e valorizzazione dei beni culturali",
    "focus": "Ateneo telematico.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  },
  {
    "ateneo": "Università Telematica San Raffaele Roma",
    "citta": "Online",
    "provincia": "ONLINE",
    "regioni": [
      "tutte"
    ],
    "livello": "telematica",
    "classe": "L-1",
    "corso": "Patrimonio culturale in era digitale",
    "focus": "Ateneo telematico.",
    "fonte": "GuidaLaurea",
    "sito": "https://www.guidalaurea.it/classi-di-laurea/l-1-beni-culturali/"
  }
];
