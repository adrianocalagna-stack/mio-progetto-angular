import { Injectable } from '@angular/core';
import { Character } from '../models/character';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CharacterService {
  private characters: Character[] = [
    {
      id: 1,
      name: 'Diluc',
      element: 'Pyro',
      rarity: 5,
      description: 'Un magnate di Mondstadt, maestro del combattimento con la claymore.',
      image: '/images/diluc.svg',
      builds: [
        {
          name: 'Main DPS',
          weapon: 'Lama Tombale del Lupo / Orgoglio Celeste / qualsiasi claymore ATK%',
          artifactSets: 'Strega Cremisi delle Fiamme (4) oppure Strega (2) + Gladiatore (2)',
          mainStats: 'Sabbia ATK% • Calice Bonus DAN Pyro • Corona CRIT Rate / CRIT DMG',
          subStats: 'CRIT Rate, CRIT DMG, ATK%, Maestria Elementale, Ricarica Energia',
          talentsPriority: 'Attacco Normale ≥ Elemental Skill > Elemental Burst',
          notes: 'Mantieni le reazioni Vaporizzazione/Fusione con un support Hydro o Cryo per massimizzare il danno.'
        }
      ]
    },
    {
      id: 2,
      name: 'Barbara',
      element: 'Hydro',
      rarity: 4,
      description: 'Idol di Mondstadt, guarisce con la sua musica.',
      image: '/images/barbara.svg',
      builds: [
        {
          name: 'Healer Pure',
          weapon: 'Codice di Favonius / Storia di altri Mondi',
          artifactSets: 'Fanciulla Amata (4) oppure Conchiglia Oceanica (4)',
          mainStats: 'Sabbia HP% • Calice HP% • Corona Bonus Cura / HP%',
          subStats: 'HP%, Ricarica Energia, un po’ di Elemental Mastery se usata per reazioni',
          talentsPriority: 'Elemental Skill > Elemental Burst > Attacco Normale',
          notes: 'Ottima come guaritrice per team early game; attenzione al congelamento quando è bagnata.'
        }
      ]
    },
    {
      id: 3,
      name: 'Fischl',
      element: 'Electro',
      rarity: 4,
      description: 'Una misteriosa ragazza che afferma di venire da un altro mondo, sempre accompagnata da Oz.',
      image: '/images/fischl.svg',
      builds: [
        {
          name: 'Sub-DPS Electro',
          weapon: 'Arco di Favonius / Ultimo Cordone / Arco da Caccia Reale',
          artifactSets: 'Rituale del Tuono (2) + Noblesse Oblige (2) oppure Emblema del Fato Spezzato (4)',
          mainStats: 'Sabbia ATK% • Calice Bonus DAN Electro • Corona CRIT Rate / CRIT DMG',
          subStats: 'CRIT Rate, CRIT DMG, ATK%, Ricarica Energia',
          talentsPriority: 'Elemental Skill > Elemental Burst > Attacco Normale',
          notes: 'Oz sul campo genera costantemente applicazioni Electro, ideale per reazioni come Superconductor o Overload.'
        }
      ]
    },
    {
      id: 4,
      name: 'Zhongli',
      element: 'Geo',
      rarity: 5,
      description: 'Un consulente molto colto del porto di Liyue, la cui vera identità è avvolta nel mistero.',
      image: '/images/zhongli.svg',
      builds: [
        {
          name: 'Support Shield',
          weapon: 'Bastone di Homa / Lancia di Favonius / Lancia di Black Tassel (budget)',
          artifactSets: 'Tenacia dei Milleliti (4) oppure Noblesse Oblige (2) + Petra Arcaica (2)',
          mainStats: 'Sabbia HP% • Calice HP% / Geo DMG • Corona HP% / CRIT',
          subStats: 'HP%, Ricarica Energia, CRIT Rate, CRIT DMG',
          talentsPriority: 'Elemental Skill > Elemental Burst > Attacco Normale',
          notes: 'Scudo estremamente forte, riduce la RES dei nemici con la colonna di pietra, facilitando il danno del team.'
        }
      ]
    },
    {
      id: 5,
      name: 'Venti',
      element: 'Anemo',
      rarity: 5,
      description: 'Il bardo di Mondstadt che ama il vino e il vento.',
      image: '/images/venti.svg',
      builds: [
        {
          name: 'Support CC',
          weapon: 'Arpa Celestiale / Elegia del Finimondo / Arco di Favonius',
          artifactSets: 'Ombra Verde Smeraldo (4)',
          mainStats: 'Sabbia Ricarica Energia / Maestria • Calice Maestria • Corona Maestria',
          subStats: 'Ricarica Energia, Maestria Elementale, un po’ di CRIT',
          talentsPriority: 'Elemental Burst > Elemental Skill > Attacco Normale',
          notes: 'Raggruppa i nemici e riduce le loro RES con la reazione Swirl.'
        }
      ]
    },
    {
      id: 6,
      name: 'Klee',
      element: 'Pyro',
      rarity: 5,
      description: 'La piccola esperta di esplosivi dei Cavalieri di Favonius.',
      image: '/images/klee.svg',
      builds: [
        {
          name: 'Main DPS',
          weapon: 'Preghiera Perduta / Atlas Celestiale / Perla Solare',
          artifactSets: 'Strega Cremisi delle Fiamme (4)',
          mainStats: 'Sabbia ATK% • Calice Bonus DAN Pyro • Corona CRIT',
          subStats: 'CRIT Rate, CRIT DMG, ATK%, Maestria',
          talentsPriority: 'Elemental Skill ≥ Elemental Burst > Attacco Normale',
          notes: 'Focalizzata su reazioni Pyro in team Vaporize/Melt.'
        }
      ]
    },
    {
      id: 7,
      name: 'Xiangling',
      element: 'Pyro',
      rarity: 4,
      description: 'Chef della Wanmin, maestra della lancia e del wok.',
      image: '/images/xiangling.svg',
      builds: [
        {
          name: 'Off-field Pyro DPS',
          weapon: 'Lancia di Favonius / Attraversa-Fuoco / Lancia Crescent Pike',
          artifactSets: 'Emblema del Fato Spezzato (4) o Strega (4)',
          mainStats: 'Sabbia Ricarica / ATK% • Calice Pyro • Corona CRIT',
          subStats: 'Ricarica Energia, CRIT, ATK%',
          talentsPriority: 'Elemental Burst > Elemental Skill > Attacco Normale',
          notes: 'Pyronado infligge danni costanti mentre è fuori campo.'
        }
      ]
    },
    {
      id: 8,
      name: 'Bennett',
      element: 'Pyro',
      rarity: 4,
      description: 'Avventuriero sfortunato, ma il miglior buffer del gioco.',
      image: '/images/bennett.svg',
      builds: [
        {
          name: 'Support/Buffer',
          weapon: 'Spada del Favonius / Spada di Sacrificio',
          artifactSets: 'Noblesse Oblige (4)',
          mainStats: 'Sabbia Ricarica Energia • Calice HP% / Pyro • Corona HP% / CRIT',
          subStats: 'Ricarica Energia, HP%, CRIT',
          talentsPriority: 'Elemental Burst > Elemental Skill > Attacco Normale',
          notes: 'Il suo Burst cura e fornisce un enorme buff di ATK all’interno del cerchio.'
        }
      ]
    },
    {
      id: 9,
      name: 'Xingqiu',
      element: 'Hydro',
      rarity: 4,
      description: 'Un giovane nobile di Liyue, amante dei romanzi di arti marziali.',
      image: '/images/xingqiu.svg',
      builds: [
        {
          name: 'Sub-DPS Hydro',
          weapon: 'Spada del Favonius / Sacrificio',
          artifactSets: 'Emblema del Fato Spezzato (4)',
          mainStats: 'Sabbia Ricarica • Calice Hydro • Corona CRIT/ATK%',
          subStats: 'Ricarica Energia, CRIT, ATK%',
          talentsPriority: 'Elemental Burst > Elemental Skill > Attacco Normale',
          notes: 'Attiva costantemente reazioni Vaporize con DPS Pyro.'
        }
      ]
    },
    {
      id: 10,
      name: 'Raiden Shogun',
      element: 'Electro',
      rarity: 5,
      description: 'L’Archon Electro che governa Inazuma.',
      image: '/images/raiden.svg',
      builds: [
        {
          name: 'Burst DPS / Battery',
          weapon: 'Lancia di Engulfing / Lancia di Favonius',
          artifactSets: 'Emblema del Fato Spezzato (4)',
          mainStats: 'Sabbia Ricarica • Calice Electro • Corona CRIT',
          subStats: 'Ricarica, CRIT, ATK%',
          talentsPriority: 'Elemental Burst > Elemental Skill > Attacco Normale',
          notes: 'Potente Burst che ricarica tutta la squadra.'
        }
      ]
    },
    {
      id: 11,
      name: 'Hu Tao',
      element: 'Pyro',
      rarity: 5,
      description: 'Direttrice della Funeraria Wangsheng, amante dei scherzi macabri.',
      image: '/images/hutao.svg',
      builds: [
        {
          name: 'Pyro DPS',
          weapon: 'Bastone di Homa / Lancia Dragone',
          artifactSets: 'Strega Cremisi (4) o Strega (2) + Tenacia (2)',
          mainStats: 'Sabbia HP% • Calice Pyro • Corona CRIT',
          subStats: 'CRIT, HP%, Ricarica',
          talentsPriority: 'Elemental Skill > Elemental Burst > Attacco Normale',
          notes: 'Massimizza il danno con HP bassi e reazioni Vaporize.'
        }
      ]
    },
    {
      id: 12,
      name: 'Ganyu',
      element: 'Cryo',
      rarity: 5,
      description: 'Segretaria diligente della Camera di Liyue.',
      image: '/images/ganyu.svg',
      builds: [
        {
          name: 'Main DPS Cryo',
          weapon: 'Arco di Amos / Arco da Caccia Reale',
          artifactSets: 'Brina Glaciale (4)',
          mainStats: 'Sabbia ATK% • Calice Cryo • Corona CRIT',
          subStats: 'CRIT, ATK%, Ricarica',
          talentsPriority: 'Attacco Caricato > Elemental Burst > Elemental Skill',
          notes: 'Danni enormi con tiri caricati e reazioni Freeze / Melt.'
        }
      ]
    },
    {
      id: 13,
      name: 'Albedo',
      element: 'Geo',
      rarity: 5,
      description: 'Il misterioso alchimista capo dei Cavalieri di Favonius.',
      image: '/images/albedo.svg',
      builds: [
        {
          name: 'Off-field Geo DPS',
          weapon: 'Spada del Favonius / Harbinger of Dawn',
          artifactSets: 'Petra Arcaica (2) + Noblesse (2)',
          mainStats: 'Sabbia DEF% • Calice Geo • Corona CRIT',
          subStats: 'CRIT, DEF%, Ricarica',
          talentsPriority: 'Elemental Skill > Elemental Burst > Attacco Normale',
          notes: 'Scala principalmente con DEF, posiziona il fiore e fa danno fuori campo.'
        }
      ]
    },
    {
      id: 14,
      name: 'Sucrose',
      element: 'Anemo',
      rarity: 4,
      description: 'Alchimista timida specializzata nelle reazioni elementali.',
      image: '/images/sucrose.svg',
      builds: [
        {
          name: 'Support EM',
          weapon: 'Codice di Favonius / Thrilling Tales',
          artifactSets: 'Ombra Verde Smeraldo (4)',
          mainStats: 'Sabbia Maestria • Calice Maestria • Corona Maestria',
          subStats: 'Maestria, Ricarica',
          talentsPriority: 'Elemental Skill > Elemental Burst > Attacco Normale',
          notes: 'Condivide EM con il gruppo e potenzia le reazioni.'
        }
      ]
    },
    {
      id: 15,
      name: 'Mona',
      element: 'Hydro',
      rarity: 5,
      description: 'Astrologa misteriosa, sempre al verde.',
      image: '/images/mona.svg',
      builds: [
        {
          name: 'Burst Support',
          weapon: 'Pergamena Celeste / Favonius Codex',
          artifactSets: 'Noblesse (4) o Emblema (4)',
          mainStats: 'Sabbia Ricarica • Calice Hydro • Corona CRIT',
          subStats: 'Ricarica, CRIT, ATK%',
          talentsPriority: 'Elemental Burst > Elemental Skill > Attacco Normale',
          notes: 'Fornisce un’enorme amplificazione di danno con il suo Omen.'
        }
      ]
    },
    {
      id: 16,
      name: 'Ayaka',
      element: 'Cryo',
      rarity: 5,
      description: 'Principessa del clan Kamisato, elegante e letale con la spada.',
      image: '/images/ayaka.svg',
      builds: [
        {
          name: 'Cryo DPS',
          weapon: 'Mistsplitter Reforged / Spada Nera',
          artifactSets: 'Brina Glaciale (4)',
          mainStats: 'Sabbia ATK% • Calice Cryo • Corona CRIT',
          subStats: 'CRIT, ATK%, Ricarica',
          talentsPriority: 'Elemental Burst > Elemental Skill > Attacco Normale',
          notes: 'Fortissima in team Freeze con Hydro off-field.'
        }
      ]
    },
    {
      id: 17,
      name: 'Yoimiya',
      element: 'Pyro',
      rarity: 5,
      description: 'Piromane allegra responsabile dei fuochi d’artificio di Inazuma.',
      image: '/images/yoimiya.svg',
      builds: [
        {
          name: 'Single-target DPS',
          weapon: 'Thundering Pulse / Arco Rouc',
          artifactSets: 'Emblema (4) o Strega (4)',
          mainStats: 'Sabbia ATK% • Calice Pyro • Corona CRIT',
          subStats: 'CRIT, ATK%, Ricarica',
          talentsPriority: 'Elemental Skill > Attacco Normale > Elemental Burst',
          notes: 'Specializzata in bersaglio singolo con attacchi normali potenziati.'
        }
      ]
    },
    {
      id: 18,
      name: 'Xiao',
      element: 'Anemo',
      rarity: 5,
      description: 'L’adeptus guardiano di Liyue, solitario e potente.',
      image: '/images/xiao.svg',
      builds: [
        {
          name: 'Plunge DPS',
          weapon: 'Lancia di Jade / Blackcliff Pole',
          artifactSets: 'Gladiatore (2) + Ombra Verde (2) o Vermiglio (4)',
          mainStats: 'Sabbia ATK% • Calice Anemo • Corona CRIT',
          subStats: 'CRIT, ATK%, Ricarica',
          talentsPriority: 'Elemental Burst > Elemental Skill > Attacco Normale',
          notes: 'Fa enormi danni con plunge in modalità Burst.'
        }
      ]
    },
    {
      id: 19,
      name: 'Eula',
      element: 'Cryo',
      rarity: 5,
      description: 'Cavaliera Spindrift, specialista in danni fisici.',
      image: '/images/eula.svg',
      builds: [
        {
          name: 'Physical DPS',
          weapon: 'Lama del Re delle Onde / Snow-Tombed',
          artifactSets: 'Fiamma Pallida (4)',
          mainStats: 'Sabbia ATK% • Calice Fisico • Corona CRIT',
          subStats: 'CRIT, ATK%, Ricarica',
          talentsPriority: 'Elemental Burst > Attacco Normale > Elemental Skill',
          notes: 'Esplode con Burst caricando la spada luminosa.'
        }
      ]
    },
    {
      id: 20,
      name: 'Noelle',
      element: 'Geo',
      rarity: 4,
      description: 'Cameriera dei Cavalieri, sogna di diventare una cavaliere.',
      image: '/images/noelle.svg',
      builds: [
        {
          name: 'Geo DPS / Tank',
          weapon: 'Whiteblind / Favonius Greatsword',
          artifactSets: 'Cavaliere Sanguinario (2) + Petra (2) o Conchiglia (4)',
          mainStats: 'Sabbia DEF% • Calice Geo • Corona CRIT',
          subStats: 'DEF%, CRIT, Ricarica',
          talentsPriority: 'Elemental Burst > Elemental Skill > Attacco Normale',
          notes: 'Scala con DEF e può curare/scudare mentre fa danno.'
        }
      ]
    },
    {
      id: 21,
      name: 'Diluc (Support Melt)',
      element: 'Pyro',
      rarity: 5,
      description: 'Variante di build focalizzata su reazioni Melt con support Cryo.',
      image: '/images/diluc.svg',
      builds: [
        {
          name: 'Melt Support',
          weapon: 'Lama Tombale / Serpent Spine',
          artifactSets: 'Strega (4)',
          mainStats: 'Sabbia ATK% • Calice Pyro • Corona CRIT',
          subStats: 'CRIT, ATK%, Maestria',
          talentsPriority: 'Elemental Skill > Elemental Burst > Attacco Normale',
          notes: 'Giocato con support Cryo per Melt costanti.'
        }
      ]
    },
    {
      id: 22,
      name: 'Rosaria',
      element: 'Cryo',
      rarity: 4,
      description: 'Suora poco ortodossa di Mondstadt con attacchi fulminei.',
      image: '/images/rosaria.svg',
      builds: [
        {
          name: 'Sub-DPS / Support CRIT',
          weapon: 'Lancia del Favonius / Dragonspine',
          artifactSets: 'Brina (4) o Noblesse (4)',
          mainStats: 'Sabbia ATK% • Calice Cryo • Corona CRIT',
          subStats: 'CRIT, ATK%, Ricarica',
          talentsPriority: 'Elemental Burst > Elemental Skill > Attacco Normale',
          notes: 'Condivide parte della sua CRIT Rate con il party.'
        }
      ]
    },
    {
      id: 23,
      name: 'Keqing',
      element: 'Electro',
      rarity: 5,
      description: 'Yuheng del Liyue Qixing, crede nell’azione più che nelle parole.',
      image: '/images/keqing.svg',
      builds: [
        {
          name: 'Electro DPS',
          weapon: 'Spada Nera / Lion\'s Roar',
          artifactSets: 'Thundersoother (4) o Gladiatore (2) + Thundering Fury (2)',
          mainStats: 'Sabbia ATK% • Calice Electro • Corona CRIT',
          subStats: 'CRIT, ATK%, Ricarica',
          talentsPriority: 'Attacco Normale > Elemental Skill > Elemental Burst',
          notes: 'Può essere giocata anche Physical con set dedicati.'
        }
      ]
    },
    {
      id: 24,
      name: 'Beidou',
      element: 'Electro',
      rarity: 4,
      description: 'Capitana della Crux, temuta sui mari di Liyue.',
      image: '/images/beidou.svg',
      builds: [
        {
          name: 'Counter DPS',
          weapon: 'Serpent Spine / Claymore di Favonius',
          artifactSets: 'Emblema (4) o Noblesse (4)',
          mainStats: 'Sabbia ATK% • Calice Electro • Corona CRIT',
          subStats: 'CRIT, ATK%, Ricarica',
          talentsPriority: 'Elemental Burst > Elemental Skill > Attacco Normale',
          notes: 'Il contro perfetto sulla parata fa enormi danni.'
        }
      ]
    },
    {
      id: 25,
      name: 'Ningguang',
      element: 'Geo',
      rarity: 4,
      description: 'Tianquan del Liyue Qixing, maestra dei contratti e dei catalizzatori.',
      image: '/images/ningguang.svg',
      builds: [
        {
          name: 'Geo DPS',
          weapon: 'Memorie di Sacrifici / Perla Solare',
          artifactSets: 'Petra Arcaica (2) + Noblesse (2) o Petra (4)',
          mainStats: 'Sabbia ATK% • Calice Geo • Corona CRIT',
          subStats: 'CRIT, ATK%, Ricarica',
          talentsPriority: 'Attacco Normale > Elemental Burst > Elemental Skill',
          notes: 'Specializzata in burst improvvisi con proiettili Geo.'
        }
      ]
    },
    {
      id: 26,
      name: 'Razor',
      element: 'Electro',
      rarity: 4,
      description: 'Ragazzo cresciuto tra i lupi, esperto con la claymore.',
      image: '/images/razor.svg',
      builds: [
        {
          name: 'Physical DPS',
          weapon: 'Lupo di Ferro / Serpent Spine',
          artifactSets: 'Fiamma Pallida (4)',
          mainStats: 'Sabbia ATK% • Calice Fisico • Corona CRIT',
          subStats: 'CRIT, ATK%, Ricarica',
          talentsPriority: 'Attacco Normale > Elemental Burst > Elemental Skill',
          notes: 'DPS fisico continuo con supporti Electro e Cryo.'
        }
      ]
    },
    {
      id: 27,
      name: 'Lisa',
      element: 'Electro',
      rarity: 4,
      description: 'Bibliotecaria di Mondstadt, amante dei fulmini e dei libri.',
      image: '/images/lisa.svg',
      builds: [
        {
          name: 'Support EM/Electro',
          weapon: 'Favonius Codex / Thilling Tales',
          artifactSets: 'Thundering Fury (4) o Noblesse (4)',
          mainStats: 'Sabbia Maestria / ATK% • Calice Electro • Corona CRIT/EM',
          subStats: 'Maestria, CRIT, Ricarica',
          talentsPriority: 'Elemental Burst > Elemental Skill > Attacco Normale',
          notes: 'Buon support per team che sfruttano reazioni Electro.'
        }
      ]
    },
    {
      id: 28,
      name: 'Kaeya',
      element: 'Cryo',
      rarity: 4,
      description: 'Cavalier di Favonius dal sorriso misterioso.',
      image: '/images/kaeya.svg',
      builds: [
        {
          name: 'Sub-DPS Cryo',
          weapon: 'Spada di Favonius / Skyrider Sword',
          artifactSets: 'Brina (4) o Noblesse (4)',
          mainStats: 'Sabbia ATK% • Calice Cryo • Corona CRIT',
          subStats: 'CRIT, ATK%, Ricarica',
          talentsPriority: 'Elemental Burst > Attacco Normale > Elemental Skill',
          notes: 'Buon applicatore Cryo per Freeze o Melt reverse.'
        }
      ]
    },
    {
      id: 29,
      name: 'Amber',
      element: 'Pyro',
      rarity: 4,
      description: 'L’unica Outrider dei Cavalieri di Favonius.',
      image: '/images/amber.svg',
      builds: [
        {
          name: 'Support Utility',
          weapon: 'Favonius Warbow / Recurve Bow',
          artifactSets: 'Noblesse (4) o Emblema (4)',
          mainStats: 'Sabbia Ricarica • Calice Pyro • Corona CRIT',
          subStats: 'Ricarica, CRIT, HP%',
          talentsPriority: 'Elemental Burst > Elemental Skill > Attacco Normale',
          notes: 'Usata principalmente per esplorazione o support situazionale.'
        }
      ]
    },
    {
      id: 30,
      name: 'Diona',
      element: 'Cryo',
      rarity: 4,
      description: 'Barista cat-girl che odia l’alcol ma lo prepara alla perfezione.',
      image: '/images/diona.svg',
      builds: [
        {
          name: 'Support Shield/Healer',
          weapon: 'Arco di Favonius / Sacrificio',
          artifactSets: 'Conchiglia Oceanica (4) o Noblesse (4)',
          mainStats: 'Sabbia HP% • Calice HP% • Corona Bonus Cura / HP%',
          subStats: 'HP%, Ricarica, un po’ di CRIT',
          talentsPriority: 'Elemental Skill > Elemental Burst > Attacco Normale',
          notes: 'Fornisce scudi Cryo affidabili e cura con il Burst.'
        }
      ]
    }
  ];

  getCharacters(): Observable<Character[]> {
    return of(this.characters);
  }

  getCharacterById(id: number): Observable<Character | undefined> {
    return of(this.characters.find(c => c.id === id));
  }
}
