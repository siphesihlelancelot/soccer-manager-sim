/**
 * World Generator - Deterministic player & squad generation
 * Seeded RNG so every playthrough generates identical worlds
 */

import {
  Club,
  League,
  Nation,
  Player,
  Position,
} from '@/types/game';
import { CLUBS, LEAGUES, NATIONS } from '@/lib/worldData';

// ----------------------------------------------------------------------------
// Seeded RNG (mulberry32 - deterministic, fast)
// ----------------------------------------------------------------------------

function mulberry32(seed: number): () => number {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seedForString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

// ----------------------------------------------------------------------------
// Name pools by nation (culturally accurate)
// ----------------------------------------------------------------------------

const NAME_POOLS: Record<string, { first: string[]; last: string[] }> = {
  n_eng: {
    first: ['James','William','Thomas','George','Harry','Jack','Oliver','Charlie','Jacob','Ethan','Harry','William','Thomas','Jack','Oliver','Charlie','James','George','Ethan','Alexander'],
    last: ['Smith','Jones','Taylor','Brown','Williams','Wilson','Johnson','Davies','Roberts','Evans','Thomas','Johnson','Walker','Wright','Thompson','White','Hughes','Edwards','Green','Hall'],
  },
  n_esp: {
    first: ['Antonio','Jose','Manuel','Francisco','Juan','David','Javier','Daniel','Sergio','Carlos','Alejandro','Pablo','Diego','Adrian','Lucas','Martín','Mateo','Leo','Hugo','Leo'],
    last: ['García','Rodríguez','González','Fernández','López','Martínez','Sánchez','Pérez','Gómez','Martín','Jiménez','Ruiz','Hernández','Díaz','Muñoz','Álvarez','Moreno','Romero','Alonso','Gutiérrez'],
  },
  n_ger: {
    first: ['Lukas','Maximilian','Felix','Elias','Emil','Moritz','Paul','Henry','Theo','Leo','Oskar','Anton','Finn','Jacob','David','Luke','Ben','Jonas','Simon','Max'],
    last: ['Müller','Schmidt','Schneider','Fischer','Weber','Meyer','Wagner','Becker','Schulz','Hoffmann','Schäfer','Koch','Bauer','Richter','Klein','Wolf','Schröder','Neumann','Zimmermann','Braun'],
  },
  n_ita: {
    first: ['Leonardo','Francesco','Lorenzo','Alessandro','Andrea','Mattia','Gabriele','Tommaso','Riccardo','Leonardo','Davide','Pietro','Manuel','Niccolò','Federico','Edoardo','Giuseppe','Marco','Luca','Matteo'],
    last: ['Rossi','Russo','Ferrari','Esposito','Bianchi','Romano','Colombo','Ricci','Marino','Greco','Bruno','Conti','Mancini','Costa','Giordano','Rizzo','Lombardi','Moretti','De Luca','Martini'],
  },
  n_fra: {
    first: ['Léo','Gabriel','Maël','Louis','Raphaël','Lucas','Arthur','Hugo','Liam','Noah','Adam','Ethan','Paul','Jules','Adam','Hugo','Louis','Gabriel','Raphaël','Arthur'],
    last: ['Martin','Bernard','Thomas','Petit','Robert','Richard','Durand','Dubois','Moreau','Laurent','Simon','Michel','Lefèvre','Leroy','Roux','Daniel','Morel','Bertrand','Dupont','Lambert'],
  },
  n_por: {
    first: ['João','Francisco','Santiago','Duarte','Tomás','Miguel','Martim,','Rafael','Dinis','Tiago','André','Lucas','Gonçalo','Rodrigo','Gabriel','Henrique','Lourenço','Bernardo','Vicente','Leonardo'],
    last: ['Silva','Santos','Ferreira','Pereira','Oliveira','Costa','Rodrigues','Martins','Jesus','Sousa','Fernandes','Gomes','Lopes','Alves','Almeida','Teixeira','Soares','Moreira','Barbosa','Ribeiro'],
  },
  n_ned: {
    first: ['Daan','Sem','Levi,','Braam','Noud','Milan','Luuk','Sam','Lars','Niek','Stijn','Ties','Max','Finn','Julian','Sam','Mats','Noa','Mees','Daniël'],
    last: ['De Jong','Jansen','De Vries','Van den Berg','Van Dijk','Bakker','Janssen','Visser','Smit','Meijer','De Boer','Mulder','Vink','Van der Wiel','Peters','Van Leeuwen','Bos','Willems','Van Dongen','De Wit'],
  },
  n_bel: {
    first: ['Louis','Arthur','Victor,','James,','Adam,','Mohamed,','Lucas,','Noah,','Liam,','Oscar,','Felix,','Milan,','Elias,','Theo,','Louis,','Arthur,','Victor,','James'],
    last: ['Peeters','Janssens','Maes','Jacobs','Mertens','Willems','Claes','Goossens','De Smet','Wouters','Rochez','Dewaele','Vanhove','Lenaerts','Vermeulen','Van den Broeck','Michiels','D\'Hondt','Thys','De Clercq'],
  },
  n_tur: {
    first: ['Yusuf','Ömer,','Mehmet,','Ali,','Ahmet,','Mustafa,','İbrahim,','Osman,','Burak,','Emre,','Can,','Alparslan,','Arda,','Efe,','Kerem,','Mert,','Selim,','Taha,','Umut,','Yaman'],
    last: ['Yılmaz','Kaya','Demir','Çelik','Şahin','Yıldız','Öztürk','Aydın','Özdemir','Arslan','Doğan','Kılıç','Aslan','Çolak','Kurt','Koç','Polat','Turan','Yücel','Erdoğan'],
  },
  n_sco: {
    first: ['Jack','Lewis,','James,','Oscar,','Noah,','Harris,','Leo,','Alfie,','Archie,','Ethan,','Charlie,','Ollie,','Leo,','Finlay,','Harrison,','Mason,','Lucas,','Jacob,','Thomas'],
    last: ['Smith','Brown','Wilson','Campbell','Stewart','Thomson','Robertson','Anderson','Macdonald','Scott','Murray','Reid','Taylor','Clark','Ross','Morrison','Watson','Paterson','Ferguson','Graham'],
  },
  n_gre: {
    first: ['Giorgos,','Dimitris,','Nikos,','Giannis,','Sokratis,','Giorgos,','Dimitris,','Nikos,','Giannis,','Sokratis,','Giorgos,','Dimitris,','Nikos,','Giannis,','Sokratis'],
    last: ['Papadopoulos','Papadopoulou','Ioannou','Georgiou','Dimitriou','Nikolaou','Andreou','Konstantinou','Vasileiou','Antoniou','Michaelidou','Christodoulou','Panagiotou','Tsiolis','Kosta','Lykourgos','Mitsakis','Papas','Kostis','Georgiadis'],
  },
  n_rsa: {
    first: ['Siyabonga,','Thabo,','Lebo,','Katlego,','Bongani,','Thulani,','Lerato,','Nomsa,','Mbali,','Amahle,','Ntando,','Sipho,','Simphiwe,','Kagiso,','Londiwe,','Andile,','Xolani,','Vusi,','Jabulani'],
    last: ['Nkosi','Dlamini','Nxumalo','Khumalo','Mkhize','Sithole','Ngubane','Mthembu','Mokoena','Sibisi','Cebekhulu','Mahlangu','Sibisi','Zulu','Maseko','Khumalo','Majozi','Zondi','Mthethwa','Sibisi'],
  },
  n_egy: {
    first: ['Mohamed,','Ahmed,','Mahmoud,','Omar,','Ibrahim,','Ali,','Hassan,','Youssef,','Karim,','Tarek,','Amr,','Hussein,','Mostafa,','Hamdy,','Ramy,','Khaled,','Sayed,','Ehab,','Waleed,','Ashraf'],
    last: ['Mohamed','Ahmed','Ali','Hassan','Ibrahim','Omar','Mahmoud','Youssef','Hussein','Mostafa','Abdel','Sayed','Hassan','Mahmoud','Khaled','Amr','Karim','Tarek','Rashid','Sami'],
  },
  n_mar: {
    first: ['Mohamed,','Ahmed,','Omar,','Youssef,','Hassan,','Ali,','Ibrahim,','Hamza,','Anas,','Zakaria,','Reda,','Karim,','Tarik,','Nabil,','Rachid,','Mehdi,','Karim,','Said,','Hassan,','Mohamed'],
    last: ['Benali','El','Hassani','Mrabet','Cherifi','Benaissa','Bouhaddouz','Ziyech','Boufal','Belhanda','Amrabat','Ziyech','Hakimi','Boufal','Mendyl','Amrabat','Bouhaddouz','Ziyech','El','Kaddouri'],
  },
  n_bra: {
    first: ['Gabriel,','Lucas,','Matheus,','Pedro,','Rafael,','Gustavo,','João,','Vitor,','Bruno,','Felipe,','Leonardo,','Ricardo,','Carlos,','André,','Thiago,','Rodrigo,','Marcelo,','Fábio,','Ricardo,','Luiz'],
    last: ['Silva','Santos','Oliveira','Souza','Pereira','Lima','Ferreira','Alves','Gomes','Ribeiro','Carvalho','Martins','Lopes','Mendes','Teixeira','Nunes','Barbosa','Moreira','Araújo','Freitas'],
  },
  n_arg: {
    first: ['Lionel,','Lautaro,','Julián,','Ángel,','Nicolás,','Sergio,','Javier,','Fernando,','Gonzalo,','Diego,','Martín,','Mariano,','Lucas,','Ezequiel,','Franco,','Nahuel,','Facundo,','Agustín,','Santiago,','Rodrigo'],
    last: ['Messi','Lautaro','Martínez','Di María','Agüero','Batistuta','Crespo','Crespo','Higuaín','Icardi','Dybala','Paredes','Lo Celso','Acosta','Tagliafico','Montiel','Romero','Lisandro','Otamendi','Molina'],
  },
  n_jpn: {
    first: ['Hiroki,','Yuto,','Takumi,','Daichi,','Takuma,','Kento,','Ritsu,','Ao,','Yuma,','Sota,','Keisuke,','Shoya,','Yuya,','Genki,','Shoya,','Takashi,','Maya,','Shinji,','Keisuke,','Honda'],
    last: ['Sato','Suzuki','Takahashi','Tanaka','Watanabe','Ito','Yamamoto','Nakamura','Kobayashi','Kato','Yoshida','Yamada','Sasaki','Yamaguchi','Saito','Inoue','Kimura','Hayashi','Shimizu','Yamazaki'],
  },
  n_kor: {
    first: ['Heung-min,','Ki,','Ja-cheol,','Lee,','Seung-woo,','Hwang,','Hee-chan,','Kim,','Min-jae,','Son,','Heung-min,','Lee,','Kang-in,','Hwang,','Ui-jo,','Kim,','Young-gwon,','Kim,','Min-jae,','Son,','Heung-min'],
    last: ['Kim','Lee','Park','Choi','Jung','Kang','Cho','Yoon','Jang','Lim','Han','Im','Moon','Yang','Seo','Ahn','Shin','Kwon','Jo','Baek'],
  },
  n_ksa: {
    first: ['Salem,','Fahd,','Nasser,','Mohammed,','Abdullah,','Ali,','Omar,','Yasser,','Saad,','Nawaf,','Salman,','Muhannad,','Sami,','Abdulrahman,','Faisal,','Khalid,','Tareq,','Majed,','Ibrahim,','Hussein'],
    last: ['Al','Mohamed','Ali','Ahmed','Hassan','Ibrahim','Omar','Youssef','Khalid','Fahd','Nasser','Salem','Saad','Nawaf','Abdullah','Hussein','Tareq','Majed','Ibrahim','Sami'],
  },
  n_usa: {
    first: ['Christian,','Gio,','Weston,','Timothy,','Antonee,','Yunus,','Brenden,','Ricardo,','Tim,','Tyler,','Matt,','Zack,','Sergiño,','Joe,','Miles,','Cade,','Bryan,','Paul,','Jordan,','Aaron'],
    last: ['Pulisic','Reyna','McKennie','Turner','Robinson','Aaronson','Weah','Dest','Adams','Ream','Carter-Vickers','Horvath','Robinson','Dest','Aaronson','McKennie','Turner','Pulisic','Reyna','McKennie'],
  },
  n_mex: {
    first: ['Javier,','Hirving,','Raúl,','Héctor,','Carlos,','Andrés,','Miguel,','Rogelio,','Diego,','Luis,','Edson,','Jesús,','Oribe,','Cuauhtémoc,','Hugo,','Rafael,','Jorge,','Ricardo,','Alberto,','Guillermo'],
    last: ['Hernández','Lozano','Jiménez','Moreno','Vela','Peralta','Aguilar','Layún','Araujo','Salcedo','Tecatito','Corona','Dos Santos','Dos Santos','Guardado','Marquez','Ramos','Aguilar','Hernández','Jiménez'],
  },
};

// Fallback generic names for nations not in pool
const GENERIC_NAMES = {
  first: ['Alex','Sam','Jordan','Casey','Riley','Quinn','Avery','Dakota','Peyton','Blake','Cameron','Hayden','Morgan','Taylor','Casey','Jamie','Rowan','Skyler','Reese','Kai'],
  last: ['Smith','Jones','Williams','Brown','Taylor','Davies','Evans','Thomas','Johnson','Roberts','Walker','Wright','Thompson','White','Hughes','Edwards','Green','Hall','Lewis','Harris'],
};

function getNamePool(nation_id: string): { first: string[]; last: string[] } {
  return NAME_POOLS[nation_id] || GENERIC_NAMES;
}

// ----------------------------------------------------------------------------
// Position-specific attribute generation
// ----------------------------------------------------------------------------

function generateAttributesForPosition(rng: () => number, pos: Position, baseCA: number): { pace:number,shooting:number,passing:number,dribbling:number,defending:number,physical:number,tactical_iq:number } {
  const variance = () => Math.floor(rng() * 20) - 10; // -10 to +10
  const weights: Record<Position, { pace: number; shooting: number; passing: number; dribbling: number; defending: number; physical: number; tactical_iq: number }> = {
    GK: { pace:0.05, shooting:0.02, passing:0.15, dribbling:0.05, defending:0.20, physical:0.20, tactical_iq:0.33 },
    DEF: { pace:0.12, shooting:0.04, passing:0.10, dribbling:0.06, defending:0.35, physical:0.18, tactical_iq:0.15 },
    MID: { pace:0.10, shooting:0.12, passing:0.25, dribbling:0.18, defending:0.12, physical:0.10, tactical_iq:0.13 },
    FWD: { pace:0.15, shooting:0.30, passing:0.10, dribbling:0.25, defending:0.02, physical:0.10, tactical_iq:0.08 },
  };
  const w = weights[pos];
  const clampAttr = (v: number) => Math.max(1, Math.min(100, v));
  return {
    pace: clampAttr(Math.round(baseCA * w.pace + variance())),
    shooting: clampAttr(Math.round(baseCA * w.shooting + variance())),
    passing: clampAttr(Math.round(baseCA * w.passing + variance())),
    dribbling: clampAttr(Math.round(baseCA * w.dribbling + variance())),
    defending: clampAttr(Math.round(baseCA * w.defending + variance())),
    physical: clampAttr(Math.round(baseCA * w.physical + variance())),
    tactical_iq: clampAttr(Math.round(baseCA * w.tactical_iq + variance())),
  };
}

// ----------------------------------------------------------------------------
// Generate a single player deterministically
// ----------------------------------------------------------------------------

export function generatePlayer(
  rng: () => number,
  club_id: string | null,
  nation_id: string | null,
  position: Position,
  age: number,
  baseCA: number,
  potential: number,
  wage: number,
  market_value: number,
): Player {
  const attrs = generateAttributesForPosition(rng, position, baseCA);
  const pool = getNamePool(nation_id ?? 'n_eng');
  const first = pool.first[Math.floor(rng() * pool.first.length)];
  const last = pool.last[Math.floor(rng() * pool.last.length)];
  const avatar_seed = `${club_id}-${nation_id}-${first}-${last}-${age}-${position}`;
  const caps = Math.floor(rng() * 50);

  return {
    id: `p_${seedForString(avatar_seed)}`,
    club_id,
    nation_id,
    name: `${first} ${last}`,
    age,
    primary_position: position,
    current_ability: Math.max(1, Math.min(100, baseCA + Math.floor(rng() * 5) - 2)),
    potential_ability: Math.max(1, Math.min(100, potential)),
    wage,
    market_value: market_value,
    morale: Math.floor(40 + rng() * 60),
    fitness: Math.floor(70 + rng() * 30),
    pace: attrs.pace,
    shooting: attrs.shooting,
    passing: attrs.passing,
    dribbling: attrs.dribbling,
    defending: attrs.defending,
    physical: attrs.physical,
    tactical_iq: attrs.tactical_iq,
    contract_expires: new Date(Date.now() + (1 + Math.floor(rng() * 4)) * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    international_caps: caps,
    avatar_seed,
    created_at: new Date().toISOString(),
  };
}

// ----------------------------------------------------------------------------
// Generate squads for all clubs (~600 core players)
// ----------------------------------------------------------------------------

export function generateWorldPlayers(clubs: Club[]): Player[] {
  const players: Player[] = [];
  const rng = mulberry32(20240601);

  for (const club of clubs) {
    // Determine quality multiplier by reputation
    const repMult = 0.4 + (club.reputation / 100) * 0.6; // 0.4 to 1.0

    // Goalkeepers (2-3)
    for (let i = 0; i < 2 + Math.floor(rng() * 2); i++) {
      const age = 20 + Math.floor(rng() * 12);
      const ca = Math.floor(50 + rng() * 40 * repMult);
      players.push(generatePlayer(rng, club.id, club.nation_id ?? null, 'GK', age, ca, Math.floor(ca * 1.1), Math.floor(20000 + rng() * 80000), Math.floor(500000 + rng() * 5000000)));
    }

    // Defenders (5-7)
    for (let i = 0; i < 5 + Math.floor(rng() * 3); i++) {
      const age = 19 + Math.floor(rng() * 13);
      const ca = Math.floor(50 + rng() * 40 * repMult);
      players.push(generatePlayer(rng, club.id, club.nation_id ?? null, 'DEF', age, ca, Math.floor(ca * 1.1), Math.floor(20000 + rng() * 80000), Math.floor(500000 + rng() * 5000000)));
    }

    // Midfielders (5-7)
    for (let i = 0; i < 5 + Math.floor(rng() * 3); i++) {
      const age = 19 + Math.floor(rng() * 13);
      const ca = Math.floor(50 + rng() * 40 * repMult);
      players.push(generatePlayer(rng, club.id, club.nation_id ?? null, 'MID', age, ca, Math.floor(ca * 1.1), Math.floor(20000 + rng() * 80000), Math.floor(500000 + rng() * 5000000)));
    }

    // Forwards (4-6)
    for (let i = 0; i < 4 + Math.floor(rng() * 3); i++) {
      const age = 19 + Math.floor(rng() * 12);
      const ca = Math.floor(50 + rng() * 40 * repMult);
      players.push(generatePlayer(rng, club.id, club.nation_id ?? null, 'FWD', age, ca, Math.floor(ca * 1.1), Math.floor(20000 + rng() * 80000), Math.floor(500000 + rng() * 5000000)));
    }
  }

  return players;
}

// ----------------------------------------------------------------------------
// Generate youth intake (15-17 year olds)
// ----------------------------------------------------------------------------

export function generateYouthIntake(club: Club, count: number = 3): Player[] {
  const players: Player[] = [];
  const rng = mulberry32(seedForString(`youth-${club.id}-${Date.now()}`));
  const positions: Position[] = ['GK','DEF','MID','FWD'];

  for (let i = 0; i < count; i++) {
    const pos = positions[Math.floor(rng() * positions.length)];
    const age = 15 + Math.floor(rng() * 3);
    const ca = Math.floor(35 + rng() * 25 * (club.reputation / 100));
    const potential = Math.floor(ca + rng() * 40);
    players.push(generatePlayer(rng, club.id, club.nation_id ?? null, pos, age, ca, potential, Math.floor(5000 + rng() * 15000), Math.floor(100000 + rng() * 1000000)));
  }

  return players;
}

// ----------------------------------------------------------------------------
// Build complete world state
// ----------------------------------------------------------------------------

export interface WorldState {
  nations: Nation[];
  leagues: League[];
  clubs: Club[];
  players: Player[];
}

export function buildWorldState(): WorldState {
  const players = generateWorldPlayers(CLUBS);
  return {
    nations: NATIONS,
    leagues: LEAGUES,
    clubs: CLUBS,
    players,
  };
}