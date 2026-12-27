export const TEAM_GROUPS = {
  fondatori: "Fondatori",
  ricercatori: "Ricercatori",
  redattori: "Redattori"
};

export const TEAM_MEMBERS = [
  {
    id: "lcs-01",
    name: "Corcodel Cosmin Gabriel",
    group: "fondatori",
    role: "Bibliotecario digitale",
    shortRole: "Coordinamento, architettura e qualità dati",
    bio: "Imposta la struttura statica del portale, verifica le schede dei poli piemontesi e presidia leggibilità, contrasto e coerenza dei metadati.",
    scope: "Pagine di settore, database istituzionale, deploy",
    status: "Nucleo stabile",
    channels: {
      concorsi: 78,
      cooperative: 68,
      fondazioni: 60,
      enti: 88
    }
  },
  {
    id: "lcs-02",
    name: "Gabriel",
    group: "ricercatori",
    role: "Archivista",
    shortRole: "Censimento operatori archivistici e documentali",
    bio: "Segnala e verifica realtà attive nella gestione documentale e archivistica da inserire nel repertorio territoriale.",
    scope: "Repertorio operatori, aggiornamenti di settore",
    status: "Contributo dati",
    channels: {
      concorsi: 42,
      cooperative: 86,
      fondazioni: 35,
      enti: 64
    }
  },
  {
    id: "lcs-03",
    name: "Redazione e firme ospiti",
    group: "redattori",
    role: "Bibliotecaria dell'infanzia",
    shortRole: "Approfondimenti, note di campo e revisione blog",
    bio: "Contributi mirati su percorsi formativi, bandi e prassi MAB legati al blog. Le voci senza copertura reale restano fuori elenco.",
    scope: "Articoli, schede di orientamento, correzioni",
    status: "Aperto a contributi",
    channels: {
      concorsi: 48,
      cooperative: 40,
      fondazioni: 84,
      enti: 50
    }
  }
];