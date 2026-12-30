// Noms à confirmer avec le fichier INSD (RGPH 2019)
const noms = [
  "Thion", "Balamba", "Bangaye", "Bangayéni", "Banogo", "Bogoumissi", "Bossongri",
  "Diaka", "Dimkoura", "Dioro", "Dioro-Folgou", "Doyana", "Folbombouga", "Folbongou",
  "Folgou", "Gnindi", "Harga", "Koulbila", "Lalguin", "Laranga", "Lelcom", "Monlori",
  "Morèm", "Nawèga", "Sékoussi", "Siessin", "Tamièla", "Tipoli",
];

// Ajoutez ici les informations vérifiées, village par village
const infos = {
  // balamba: { population: 0, chef: "", histoire: "", photo: "/villages/balamba.jpg" },
  diaka: {
  rubriques: {
    education: { nom: "École primaire de Diaka", image: "", creation: "À compléter", texte: "", formations: [], personnel: [] },
    sante: { nom: "Centre de santé de Diaka", image: "", creation: "À compléter", texte: "", contact: "", formations: [], personnel: [] },
  },
},
};

const slugifier = (n) => n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export const villages = noms
  .sort((a, b) => a.localeCompare(b, "fr"))
  .map((nom) => ({ nom, slug: slugifier(nom), anciensChefs: [], ...infos[slugifier(nom)] }));