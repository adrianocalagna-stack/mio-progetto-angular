export interface Character {
  id: number;
  name: string;
  element: 'Pyro' | 'Hydro' | 'Electro' | 'Cryo' | 'Geo' | 'Anemo' | 'Dendro';
  rarity: number; // 4 o 5 stelle
  description: string;
  image: string;
  // Informazioni di build per il personaggio
  builds: CharacterBuild[];
}

export interface CharacterBuild {
  name: string; // es. "DPS", "Support", "Sub-DPS"
  weapon: string;
  artifactSets: string; // testo descrittivo, es. "Strega Cremisi delle Fiamme (4)"
  mainStats: string; // es. "Sabbia ATK%, Calice Pyro DMG, Corona CRIT DMG"
  subStats: string; // es. "CRIT Rate, CRIT DMG, ATK%, Maestria Elementale"
  talentsPriority: string; // es. "Ulti > Skill > Attacco normale"
  notes: string;
}
