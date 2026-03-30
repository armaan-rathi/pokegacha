// All Gen 1 & Gen 2 Pokemon with types, rarity, and evolution info
// Rarity distribution follows gacha-style weighting
// Evolved forms obtained via burn system get +1 rarity tier

const POKEMON = [
  // ============================================================
  // GENERATION 1 - Kanto (#1-151)
  // ============================================================

  // Bulbasaur line
  { id: 1, name: 'Bulbasaur', types: ['grass', 'poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 2, stage: 1, gen: 1 },
  { id: 2, name: 'Ivysaur', types: ['grass', 'poison'], rarity: 'uncommon', evolvesFrom: 1, evolvesTo: 3, stage: 2, gen: 1 },
  { id: 3, name: 'Venusaur', types: ['grass', 'poison'], rarity: 'rare', evolvesFrom: 2, evolvesTo: null, stage: 3, gen: 1 },

  // Charmander line
  { id: 4, name: 'Charmander', types: ['fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 5, stage: 1, gen: 1 },
  { id: 5, name: 'Charmeleon', types: ['fire'], rarity: 'uncommon', evolvesFrom: 4, evolvesTo: 6, stage: 2, gen: 1 },
  { id: 6, name: 'Charizard', types: ['fire', 'flying'], rarity: 'epic', evolvesFrom: 5, evolvesTo: null, stage: 3, gen: 1 },

  // Squirtle line
  { id: 7, name: 'Squirtle', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 8, stage: 1, gen: 1 },
  { id: 8, name: 'Wartortle', types: ['water'], rarity: 'uncommon', evolvesFrom: 7, evolvesTo: 9, stage: 2, gen: 1 },
  { id: 9, name: 'Blastoise', types: ['water'], rarity: 'rare', evolvesFrom: 8, evolvesTo: null, stage: 3, gen: 1 },

  // Caterpie line
  { id: 10, name: 'Caterpie', types: ['bug'], rarity: 'common', evolvesFrom: null, evolvesTo: 11, stage: 1, gen: 1 },
  { id: 11, name: 'Metapod', types: ['bug'], rarity: 'common', evolvesFrom: 10, evolvesTo: 12, stage: 2, gen: 1 },
  { id: 12, name: 'Butterfree', types: ['bug', 'flying'], rarity: 'uncommon', evolvesFrom: 11, evolvesTo: null, stage: 3, gen: 1 },

  // Weedle line
  { id: 13, name: 'Weedle', types: ['bug', 'poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 14, stage: 1, gen: 1 },
  { id: 14, name: 'Kakuna', types: ['bug', 'poison'], rarity: 'common', evolvesFrom: 13, evolvesTo: 15, stage: 2, gen: 1 },
  { id: 15, name: 'Beedrill', types: ['bug', 'poison'], rarity: 'uncommon', evolvesFrom: 14, evolvesTo: null, stage: 3, gen: 1 },

  // Pidgey line
  { id: 16, name: 'Pidgey', types: ['normal', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 17, stage: 1, gen: 1 },
  { id: 17, name: 'Pidgeotto', types: ['normal', 'flying'], rarity: 'uncommon', evolvesFrom: 16, evolvesTo: 18, stage: 2, gen: 1 },
  { id: 18, name: 'Pidgeot', types: ['normal', 'flying'], rarity: 'rare', evolvesFrom: 17, evolvesTo: null, stage: 3, gen: 1 },

  // Rattata line
  { id: 19, name: 'Rattata', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 20, stage: 1, gen: 1 },
  { id: 20, name: 'Raticate', types: ['normal'], rarity: 'uncommon', evolvesFrom: 19, evolvesTo: null, stage: 2, gen: 1 },

  // Spearow line
  { id: 21, name: 'Spearow', types: ['normal', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 22, stage: 1, gen: 1 },
  { id: 22, name: 'Fearow', types: ['normal', 'flying'], rarity: 'uncommon', evolvesFrom: 21, evolvesTo: null, stage: 2, gen: 1 },

  // Ekans line
  { id: 23, name: 'Ekans', types: ['poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 24, stage: 1, gen: 1 },
  { id: 24, name: 'Arbok', types: ['poison'], rarity: 'uncommon', evolvesFrom: 23, evolvesTo: null, stage: 2, gen: 1 },

  // Pikachu line
  { id: 25, name: 'Pikachu', types: ['electric'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 26, stage: 1, gen: 1 },
  { id: 26, name: 'Raichu', types: ['electric'], rarity: 'rare', evolvesFrom: 25, evolvesTo: null, stage: 2, gen: 1 },

  // Sandshrew line
  { id: 27, name: 'Sandshrew', types: ['ground'], rarity: 'common', evolvesFrom: null, evolvesTo: 28, stage: 1, gen: 1 },
  { id: 28, name: 'Sandslash', types: ['ground'], rarity: 'uncommon', evolvesFrom: 27, evolvesTo: null, stage: 2, gen: 1 },

  // Nidoran F line
  { id: 29, name: 'Nidoran\u2640', types: ['poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 30, stage: 1, gen: 1 },
  { id: 30, name: 'Nidorina', types: ['poison'], rarity: 'uncommon', evolvesFrom: 29, evolvesTo: 31, stage: 2, gen: 1 },
  { id: 31, name: 'Nidoqueen', types: ['poison', 'ground'], rarity: 'rare', evolvesFrom: 30, evolvesTo: null, stage: 3, gen: 1 },

  // Nidoran M line
  { id: 32, name: 'Nidoran\u2642', types: ['poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 33, stage: 1, gen: 1 },
  { id: 33, name: 'Nidorino', types: ['poison'], rarity: 'uncommon', evolvesFrom: 32, evolvesTo: 34, stage: 2, gen: 1 },
  { id: 34, name: 'Nidoking', types: ['poison', 'ground'], rarity: 'rare', evolvesFrom: 33, evolvesTo: null, stage: 3, gen: 1 },

  // Clefairy line
  { id: 35, name: 'Clefairy', types: ['fairy'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 36, stage: 1, gen: 1 },
  { id: 36, name: 'Clefable', types: ['fairy'], rarity: 'rare', evolvesFrom: 35, evolvesTo: null, stage: 2, gen: 1 },

  // Vulpix line
  { id: 37, name: 'Vulpix', types: ['fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 38, stage: 1, gen: 1 },
  { id: 38, name: 'Ninetales', types: ['fire'], rarity: 'rare', evolvesFrom: 37, evolvesTo: null, stage: 2, gen: 1 },

  // Jigglypuff line
  { id: 39, name: 'Jigglypuff', types: ['normal', 'fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 40, stage: 1, gen: 1 },
  { id: 40, name: 'Wigglytuff', types: ['normal', 'fairy'], rarity: 'uncommon', evolvesFrom: 39, evolvesTo: null, stage: 2, gen: 1 },

  // Zubat line
  { id: 41, name: 'Zubat', types: ['poison', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 42, stage: 1, gen: 1 },
  { id: 42, name: 'Golbat', types: ['poison', 'flying'], rarity: 'uncommon', evolvesFrom: 41, evolvesTo: 169, stage: 2, gen: 1 },

  // Oddish line
  { id: 43, name: 'Oddish', types: ['grass', 'poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 44, stage: 1, gen: 1 },
  { id: 44, name: 'Gloom', types: ['grass', 'poison'], rarity: 'uncommon', evolvesFrom: 43, evolvesTo: 45, stage: 2, gen: 1 },
  { id: 45, name: 'Vileplume', types: ['grass', 'poison'], rarity: 'rare', evolvesFrom: 44, evolvesTo: null, stage: 3, gen: 1 },

  // Paras line
  { id: 46, name: 'Paras', types: ['bug', 'grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 47, stage: 1, gen: 1 },
  { id: 47, name: 'Parasect', types: ['bug', 'grass'], rarity: 'uncommon', evolvesFrom: 46, evolvesTo: null, stage: 2, gen: 1 },

  // Venonat line
  { id: 48, name: 'Venonat', types: ['bug', 'poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 49, stage: 1, gen: 1 },
  { id: 49, name: 'Venomoth', types: ['bug', 'poison'], rarity: 'uncommon', evolvesFrom: 48, evolvesTo: null, stage: 2, gen: 1 },

  // Diglett line
  { id: 50, name: 'Diglett', types: ['ground'], rarity: 'common', evolvesFrom: null, evolvesTo: 51, stage: 1, gen: 1 },
  { id: 51, name: 'Dugtrio', types: ['ground'], rarity: 'uncommon', evolvesFrom: 50, evolvesTo: null, stage: 2, gen: 1 },

  // Meowth line
  { id: 52, name: 'Meowth', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 53, stage: 1, gen: 1 },
  { id: 53, name: 'Persian', types: ['normal'], rarity: 'uncommon', evolvesFrom: 52, evolvesTo: null, stage: 2, gen: 1 },

  // Psyduck line
  { id: 54, name: 'Psyduck', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 55, stage: 1, gen: 1 },
  { id: 55, name: 'Golduck', types: ['water'], rarity: 'uncommon', evolvesFrom: 54, evolvesTo: null, stage: 2, gen: 1 },

  // Mankey line
  { id: 56, name: 'Mankey', types: ['fighting'], rarity: 'common', evolvesFrom: null, evolvesTo: 57, stage: 1, gen: 1 },
  { id: 57, name: 'Primeape', types: ['fighting'], rarity: 'uncommon', evolvesFrom: 56, evolvesTo: 979, stage: 2, gen: 1 },

  // Growlithe line
  { id: 58, name: 'Growlithe', types: ['fire'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 59, stage: 1, gen: 1 },
  { id: 59, name: 'Arcanine', types: ['fire'], rarity: 'epic', evolvesFrom: 58, evolvesTo: null, stage: 2, gen: 1 },

  // Poliwag line
  { id: 60, name: 'Poliwag', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 61, stage: 1, gen: 1 },
  { id: 61, name: 'Poliwhirl', types: ['water'], rarity: 'uncommon', evolvesFrom: 60, evolvesTo: 62, stage: 2, gen: 1 },
  { id: 62, name: 'Poliwrath', types: ['water', 'fighting'], rarity: 'rare', evolvesFrom: 61, evolvesTo: null, stage: 3, gen: 1 },

  // Abra line
  { id: 63, name: 'Abra', types: ['psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 64, stage: 1, gen: 1 },
  { id: 64, name: 'Kadabra', types: ['psychic'], rarity: 'uncommon', evolvesFrom: 63, evolvesTo: 65, stage: 2, gen: 1 },
  { id: 65, name: 'Alakazam', types: ['psychic'], rarity: 'epic', evolvesFrom: 64, evolvesTo: null, stage: 3, gen: 1 },

  // Machop line
  { id: 66, name: 'Machop', types: ['fighting'], rarity: 'common', evolvesFrom: null, evolvesTo: 67, stage: 1, gen: 1 },
  { id: 67, name: 'Machoke', types: ['fighting'], rarity: 'uncommon', evolvesFrom: 66, evolvesTo: 68, stage: 2, gen: 1 },
  { id: 68, name: 'Machamp', types: ['fighting'], rarity: 'rare', evolvesFrom: 67, evolvesTo: null, stage: 3, gen: 1 },

  // Bellsprout line
  { id: 69, name: 'Bellsprout', types: ['grass', 'poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 70, stage: 1, gen: 1 },
  { id: 70, name: 'Weepinbell', types: ['grass', 'poison'], rarity: 'uncommon', evolvesFrom: 69, evolvesTo: 71, stage: 2, gen: 1 },
  { id: 71, name: 'Victreebel', types: ['grass', 'poison'], rarity: 'rare', evolvesFrom: 70, evolvesTo: null, stage: 3, gen: 1 },

  // Tentacool line
  { id: 72, name: 'Tentacool', types: ['water', 'poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 73, stage: 1, gen: 1 },
  { id: 73, name: 'Tentacruel', types: ['water', 'poison'], rarity: 'uncommon', evolvesFrom: 72, evolvesTo: null, stage: 2, gen: 1 },

  // Geodude line
  { id: 74, name: 'Geodude', types: ['rock', 'ground'], rarity: 'common', evolvesFrom: null, evolvesTo: 75, stage: 1, gen: 1 },
  { id: 75, name: 'Graveler', types: ['rock', 'ground'], rarity: 'uncommon', evolvesFrom: 74, evolvesTo: 76, stage: 2, gen: 1 },
  { id: 76, name: 'Golem', types: ['rock', 'ground'], rarity: 'rare', evolvesFrom: 75, evolvesTo: null, stage: 3, gen: 1 },

  // Ponyta line
  { id: 77, name: 'Ponyta', types: ['fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 78, stage: 1, gen: 1 },
  { id: 78, name: 'Rapidash', types: ['fire'], rarity: 'uncommon', evolvesFrom: 77, evolvesTo: null, stage: 2, gen: 1 },

  // Slowpoke line
  { id: 79, name: 'Slowpoke', types: ['water', 'psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 80, stage: 1, gen: 1 },
  { id: 80, name: 'Slowbro', types: ['water', 'psychic'], rarity: 'uncommon', evolvesFrom: 79, evolvesTo: null, stage: 2, gen: 1 },

  // Magnemite line
  { id: 81, name: 'Magnemite', types: ['electric'], rarity: 'common', evolvesFrom: null, evolvesTo: 82, stage: 1, gen: 1 },
  { id: 82, name: 'Magneton', types: ['electric'], rarity: 'uncommon', evolvesFrom: 81, evolvesTo: 462, stage: 2, gen: 1 },

  // Farfetch'd
  { id: 83, name: "Farfetch'd", types: ['normal', 'flying'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },

  // Doduo line
  { id: 84, name: 'Doduo', types: ['normal', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 85, stage: 1, gen: 1 },
  { id: 85, name: 'Dodrio', types: ['normal', 'flying'], rarity: 'uncommon', evolvesFrom: 84, evolvesTo: null, stage: 2, gen: 1 },

  // Seel line
  { id: 86, name: 'Seel', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 87, stage: 1, gen: 1 },
  { id: 87, name: 'Dewgong', types: ['water', 'ice'], rarity: 'uncommon', evolvesFrom: 86, evolvesTo: null, stage: 2, gen: 1 },

  // Grimer line
  { id: 88, name: 'Grimer', types: ['poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 89, stage: 1, gen: 1 },
  { id: 89, name: 'Muk', types: ['poison'], rarity: 'uncommon', evolvesFrom: 88, evolvesTo: null, stage: 2, gen: 1 },

  // Shellder line
  { id: 90, name: 'Shellder', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 91, stage: 1, gen: 1 },
  { id: 91, name: 'Cloyster', types: ['water', 'ice'], rarity: 'uncommon', evolvesFrom: 90, evolvesTo: null, stage: 2, gen: 1 },

  // Gastly line
  { id: 92, name: 'Gastly', types: ['ghost', 'poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 93, stage: 1, gen: 1 },
  { id: 93, name: 'Haunter', types: ['ghost', 'poison'], rarity: 'uncommon', evolvesFrom: 92, evolvesTo: 94, stage: 2, gen: 1 },
  { id: 94, name: 'Gengar', types: ['ghost', 'poison'], rarity: 'epic', evolvesFrom: 93, evolvesTo: null, stage: 3, gen: 1 },

  // Onix
  { id: 95, name: 'Onix', types: ['rock', 'ground'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 208, stage: 1, gen: 1 },

  // Drowzee line
  { id: 96, name: 'Drowzee', types: ['psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 97, stage: 1, gen: 1 },
  { id: 97, name: 'Hypno', types: ['psychic'], rarity: 'uncommon', evolvesFrom: 96, evolvesTo: null, stage: 2, gen: 1 },

  // Krabby line
  { id: 98, name: 'Krabby', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 99, stage: 1, gen: 1 },
  { id: 99, name: 'Kingler', types: ['water'], rarity: 'uncommon', evolvesFrom: 98, evolvesTo: null, stage: 2, gen: 1 },

  // Voltorb line
  { id: 100, name: 'Voltorb', types: ['electric'], rarity: 'common', evolvesFrom: null, evolvesTo: 101, stage: 1, gen: 1 },
  { id: 101, name: 'Electrode', types: ['electric'], rarity: 'uncommon', evolvesFrom: 100, evolvesTo: null, stage: 2, gen: 1 },

  // Exeggcute line
  { id: 102, name: 'Exeggcute', types: ['grass', 'psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 103, stage: 1, gen: 1 },
  { id: 103, name: 'Exeggutor', types: ['grass', 'psychic'], rarity: 'uncommon', evolvesFrom: 102, evolvesTo: null, stage: 2, gen: 1 },

  // Cubone line
  { id: 104, name: 'Cubone', types: ['ground'], rarity: 'common', evolvesFrom: null, evolvesTo: 105, stage: 1, gen: 1 },
  { id: 105, name: 'Marowak', types: ['ground'], rarity: 'uncommon', evolvesFrom: 104, evolvesTo: null, stage: 2, gen: 1 },

  // Hitmonlee & Hitmonchan
  { id: 106, name: 'Hitmonlee', types: ['fighting'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },
  { id: 107, name: 'Hitmonchan', types: ['fighting'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },

  // Lickitung
  { id: 108, name: 'Lickitung', types: ['normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 463, stage: 1, gen: 1 },

  // Koffing line
  { id: 109, name: 'Koffing', types: ['poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 110, stage: 1, gen: 1 },
  { id: 110, name: 'Weezing', types: ['poison'], rarity: 'uncommon', evolvesFrom: 109, evolvesTo: null, stage: 2, gen: 1 },

  // Rhyhorn line
  { id: 111, name: 'Rhyhorn', types: ['ground', 'rock'], rarity: 'common', evolvesFrom: null, evolvesTo: 112, stage: 1, gen: 1 },
  { id: 112, name: 'Rhydon', types: ['ground', 'rock'], rarity: 'rare', evolvesFrom: 111, evolvesTo: 464, stage: 2, gen: 1 },

  // Chansey
  { id: 113, name: 'Chansey', types: ['normal'], rarity: 'rare', evolvesFrom: null, evolvesTo: 242, stage: 1, gen: 1 },

  // Tangela
  { id: 114, name: 'Tangela', types: ['grass'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 465, stage: 1, gen: 1 },

  // Kangaskhan
  { id: 115, name: 'Kangaskhan', types: ['normal'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },

  // Horsea line
  { id: 116, name: 'Horsea', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 117, stage: 1, gen: 1 },
  { id: 117, name: 'Seadra', types: ['water'], rarity: 'uncommon', evolvesFrom: 116, evolvesTo: 230, stage: 2, gen: 1 },

  // Goldeen line
  { id: 118, name: 'Goldeen', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 119, stage: 1, gen: 1 },
  { id: 119, name: 'Seaking', types: ['water'], rarity: 'uncommon', evolvesFrom: 118, evolvesTo: null, stage: 2, gen: 1 },

  // Staryu line
  { id: 120, name: 'Staryu', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 121, stage: 1, gen: 1 },
  { id: 121, name: 'Starmie', types: ['water', 'psychic'], rarity: 'uncommon', evolvesFrom: 120, evolvesTo: null, stage: 2, gen: 1 },

  // Mr. Mime
  { id: 122, name: 'Mr. Mime', types: ['psychic', 'fairy'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },

  // Scyther
  { id: 123, name: 'Scyther', types: ['bug', 'flying'], rarity: 'rare', evolvesFrom: null, evolvesTo: 212, stage: 1, gen: 1 },

  // Jynx
  { id: 124, name: 'Jynx', types: ['ice', 'psychic'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },

  // Electabuzz
  { id: 125, name: 'Electabuzz', types: ['electric'], rarity: 'rare', evolvesFrom: null, evolvesTo: 466, stage: 1, gen: 1 },

  // Magmar
  { id: 126, name: 'Magmar', types: ['fire'], rarity: 'rare', evolvesFrom: null, evolvesTo: 467, stage: 1, gen: 1 },

  // Pinsir
  { id: 127, name: 'Pinsir', types: ['bug'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },

  // Tauros
  { id: 128, name: 'Tauros', types: ['normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },

  // Magikarp line
  { id: 129, name: 'Magikarp', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 130, stage: 1, gen: 1 },
  { id: 130, name: 'Gyarados', types: ['water', 'flying'], rarity: 'epic', evolvesFrom: 129, evolvesTo: null, stage: 2, gen: 1 },

  // Lapras
  { id: 131, name: 'Lapras', types: ['water', 'ice'], rarity: 'epic', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },

  // Ditto
  { id: 132, name: 'Ditto', types: ['normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },

  // Eevee line
  { id: 133, name: 'Eevee', types: ['normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },
  { id: 134, name: 'Vaporeon', types: ['water'], rarity: 'rare', evolvesFrom: 133, evolvesTo: null, stage: 2, gen: 1 },
  { id: 135, name: 'Jolteon', types: ['electric'], rarity: 'rare', evolvesFrom: 133, evolvesTo: null, stage: 2, gen: 1 },
  { id: 136, name: 'Flareon', types: ['fire'], rarity: 'rare', evolvesFrom: 133, evolvesTo: null, stage: 2, gen: 1 },

  // Porygon
  { id: 137, name: 'Porygon', types: ['normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 233, stage: 1, gen: 1 },

  // Omanyte line
  { id: 138, name: 'Omanyte', types: ['rock', 'water'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 139, stage: 1, gen: 1 },
  { id: 139, name: 'Omastar', types: ['rock', 'water'], rarity: 'rare', evolvesFrom: 138, evolvesTo: null, stage: 2, gen: 1 },

  // Kabuto line
  { id: 140, name: 'Kabuto', types: ['rock', 'water'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 141, stage: 1, gen: 1 },
  { id: 141, name: 'Kabutops', types: ['rock', 'water'], rarity: 'rare', evolvesFrom: 140, evolvesTo: null, stage: 2, gen: 1 },

  // Aerodactyl
  { id: 142, name: 'Aerodactyl', types: ['rock', 'flying'], rarity: 'epic', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },

  // Snorlax
  { id: 143, name: 'Snorlax', types: ['normal'], rarity: 'epic', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },

  // Legendary birds
  { id: 144, name: 'Articuno', types: ['ice', 'flying'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },
  { id: 145, name: 'Zapdos', types: ['electric', 'flying'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },
  { id: 146, name: 'Moltres', types: ['fire', 'flying'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },

  // Dratini line
  { id: 147, name: 'Dratini', types: ['dragon'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 148, stage: 1, gen: 1 },
  { id: 148, name: 'Dragonair', types: ['dragon'], rarity: 'rare', evolvesFrom: 147, evolvesTo: 149, stage: 2, gen: 1 },
  { id: 149, name: 'Dragonite', types: ['dragon', 'flying'], rarity: 'epic', evolvesFrom: 148, evolvesTo: null, stage: 3, gen: 1 },

  // Mewtwo & Mew
  { id: 150, name: 'Mewtwo', types: ['psychic'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },
  { id: 151, name: 'Mew', types: ['psychic'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 1 },

  // ============================================================
  // GENERATION 2 - Johto (#152-251)
  // ============================================================

  // Chikorita line
  { id: 152, name: 'Chikorita', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 153, stage: 1, gen: 2 },
  { id: 153, name: 'Bayleef', types: ['grass'], rarity: 'uncommon', evolvesFrom: 152, evolvesTo: 154, stage: 2, gen: 2 },
  { id: 154, name: 'Meganium', types: ['grass'], rarity: 'rare', evolvesFrom: 153, evolvesTo: null, stage: 3, gen: 2 },

  // Cyndaquil line
  { id: 155, name: 'Cyndaquil', types: ['fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 156, stage: 1, gen: 2 },
  { id: 156, name: 'Quilava', types: ['fire'], rarity: 'uncommon', evolvesFrom: 155, evolvesTo: 157, stage: 2, gen: 2 },
  { id: 157, name: 'Typhlosion', types: ['fire'], rarity: 'epic', evolvesFrom: 156, evolvesTo: null, stage: 3, gen: 2 },

  // Totodile line
  { id: 158, name: 'Totodile', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 159, stage: 1, gen: 2 },
  { id: 159, name: 'Croconaw', types: ['water'], rarity: 'uncommon', evolvesFrom: 158, evolvesTo: 160, stage: 2, gen: 2 },
  { id: 160, name: 'Feraligatr', types: ['water'], rarity: 'epic', evolvesFrom: 159, evolvesTo: null, stage: 3, gen: 2 },

  // Sentret line
  { id: 161, name: 'Sentret', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 162, stage: 1, gen: 2 },
  { id: 162, name: 'Furret', types: ['normal'], rarity: 'uncommon', evolvesFrom: 161, evolvesTo: null, stage: 2, gen: 2 },

  // Hoothoot line
  { id: 163, name: 'Hoothoot', types: ['normal', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 164, stage: 1, gen: 2 },
  { id: 164, name: 'Noctowl', types: ['normal', 'flying'], rarity: 'uncommon', evolvesFrom: 163, evolvesTo: null, stage: 2, gen: 2 },

  // Ledyba line
  { id: 165, name: 'Ledyba', types: ['bug', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 166, stage: 1, gen: 2 },
  { id: 166, name: 'Ledian', types: ['bug', 'flying'], rarity: 'uncommon', evolvesFrom: 165, evolvesTo: null, stage: 2, gen: 2 },

  // Spinarak line
  { id: 167, name: 'Spinarak', types: ['bug', 'poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 168, stage: 1, gen: 2 },
  { id: 168, name: 'Ariados', types: ['bug', 'poison'], rarity: 'uncommon', evolvesFrom: 167, evolvesTo: null, stage: 2, gen: 2 },

  // Crobat (evolves from Golbat)
  { id: 169, name: 'Crobat', types: ['poison', 'flying'], rarity: 'rare', evolvesFrom: 42, evolvesTo: null, stage: 3, gen: 2 },

  // Chinchou line
  { id: 170, name: 'Chinchou', types: ['water', 'electric'], rarity: 'common', evolvesFrom: null, evolvesTo: 171, stage: 1, gen: 2 },
  { id: 171, name: 'Lanturn', types: ['water', 'electric'], rarity: 'uncommon', evolvesFrom: 170, evolvesTo: null, stage: 2, gen: 2 },

  // Baby Pokemon
  { id: 172, name: 'Pichu', types: ['electric'], rarity: 'common', evolvesFrom: null, evolvesTo: 25, stage: 1, gen: 2 },
  { id: 173, name: 'Cleffa', types: ['fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 35, stage: 1, gen: 2 },
  { id: 174, name: 'Igglybuff', types: ['normal', 'fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 39, stage: 1, gen: 2 },

  // Togepi line
  { id: 175, name: 'Togepi', types: ['fairy'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 176, stage: 1, gen: 2 },
  { id: 176, name: 'Togetic', types: ['fairy', 'flying'], rarity: 'rare', evolvesFrom: 175, evolvesTo: 468, stage: 2, gen: 2 },

  // Natu line
  { id: 177, name: 'Natu', types: ['psychic', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 178, stage: 1, gen: 2 },
  { id: 178, name: 'Xatu', types: ['psychic', 'flying'], rarity: 'uncommon', evolvesFrom: 177, evolvesTo: null, stage: 2, gen: 2 },

  // Mareep line
  { id: 179, name: 'Mareep', types: ['electric'], rarity: 'common', evolvesFrom: null, evolvesTo: 180, stage: 1, gen: 2 },
  { id: 180, name: 'Flaaffy', types: ['electric'], rarity: 'uncommon', evolvesFrom: 179, evolvesTo: 181, stage: 2, gen: 2 },
  { id: 181, name: 'Ampharos', types: ['electric'], rarity: 'rare', evolvesFrom: 180, evolvesTo: null, stage: 3, gen: 2 },

  // Bellossom (branch evo from Gloom)
  { id: 182, name: 'Bellossom', types: ['grass'], rarity: 'rare', evolvesFrom: 44, evolvesTo: null, stage: 3, gen: 2 },

  // Marill line
  { id: 183, name: 'Marill', types: ['water', 'fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 184, stage: 1, gen: 2 },
  { id: 184, name: 'Azumarill', types: ['water', 'fairy'], rarity: 'uncommon', evolvesFrom: 183, evolvesTo: null, stage: 2, gen: 2 },

  // Sudowoodo
  { id: 185, name: 'Sudowoodo', types: ['rock'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },

  // Politoed (branch evo from Poliwhirl)
  { id: 186, name: 'Politoed', types: ['water'], rarity: 'rare', evolvesFrom: 61, evolvesTo: null, stage: 3, gen: 2 },

  // Hoppip line
  { id: 187, name: 'Hoppip', types: ['grass', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 188, stage: 1, gen: 2 },
  { id: 188, name: 'Skiploom', types: ['grass', 'flying'], rarity: 'uncommon', evolvesFrom: 187, evolvesTo: 189, stage: 2, gen: 2 },
  { id: 189, name: 'Jumpluff', types: ['grass', 'flying'], rarity: 'rare', evolvesFrom: 188, evolvesTo: null, stage: 3, gen: 2 },

  // Aipom
  { id: 190, name: 'Aipom', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 424, stage: 1, gen: 2 },

  // Sunkern line
  { id: 191, name: 'Sunkern', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 192, stage: 1, gen: 2 },
  { id: 192, name: 'Sunflora', types: ['grass'], rarity: 'uncommon', evolvesFrom: 191, evolvesTo: null, stage: 2, gen: 2 },

  // Yanma
  { id: 193, name: 'Yanma', types: ['bug', 'flying'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 469, stage: 1, gen: 2 },

  // Wooper line
  { id: 194, name: 'Wooper', types: ['water', 'ground'], rarity: 'common', evolvesFrom: null, evolvesTo: 195, stage: 1, gen: 2 },
  { id: 195, name: 'Quagsire', types: ['water', 'ground'], rarity: 'uncommon', evolvesFrom: 194, evolvesTo: null, stage: 2, gen: 2 },

  // Espeon & Umbreon (Eevee evolutions)
  { id: 196, name: 'Espeon', types: ['psychic'], rarity: 'rare', evolvesFrom: 133, evolvesTo: null, stage: 2, gen: 2 },
  { id: 197, name: 'Umbreon', types: ['dark'], rarity: 'rare', evolvesFrom: 133, evolvesTo: null, stage: 2, gen: 2 },

  // Murkrow
  { id: 198, name: 'Murkrow', types: ['dark', 'flying'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 430, stage: 1, gen: 2 },

  // Slowking (branch evo from Slowpoke)
  { id: 199, name: 'Slowking', types: ['water', 'psychic'], rarity: 'rare', evolvesFrom: 79, evolvesTo: null, stage: 2, gen: 2 },

  // Misdreavus
  { id: 200, name: 'Misdreavus', types: ['ghost'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 429, stage: 1, gen: 2 },

  // Unown
  { id: 201, name: 'Unown', types: ['psychic'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },

  // Wobbuffet
  { id: 202, name: 'Wobbuffet', types: ['psychic'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },

  // Girafarig
  { id: 203, name: 'Girafarig', types: ['normal', 'psychic'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 981, stage: 1, gen: 2 },

  // Pineco line
  { id: 204, name: 'Pineco', types: ['bug'], rarity: 'common', evolvesFrom: null, evolvesTo: 205, stage: 1, gen: 2 },
  { id: 205, name: 'Forretress', types: ['bug', 'steel'], rarity: 'uncommon', evolvesFrom: 204, evolvesTo: null, stage: 2, gen: 2 },

  // Dunsparce
  { id: 206, name: 'Dunsparce', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 982, stage: 1, gen: 2 },

  // Gligar
  { id: 207, name: 'Gligar', types: ['ground', 'flying'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 472, stage: 1, gen: 2 },

  // Steelix (evolves from Onix)
  { id: 208, name: 'Steelix', types: ['steel', 'ground'], rarity: 'rare', evolvesFrom: 95, evolvesTo: null, stage: 2, gen: 2 },

  // Snubbull line
  { id: 209, name: 'Snubbull', types: ['fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 210, stage: 1, gen: 2 },
  { id: 210, name: 'Granbull', types: ['fairy'], rarity: 'uncommon', evolvesFrom: 209, evolvesTo: null, stage: 2, gen: 2 },

  // Qwilfish
  { id: 211, name: 'Qwilfish', types: ['water', 'poison'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },

  // Scizor (evolves from Scyther)
  { id: 212, name: 'Scizor', types: ['bug', 'steel'], rarity: 'epic', evolvesFrom: 123, evolvesTo: null, stage: 2, gen: 2 },

  // Shuckle
  { id: 213, name: 'Shuckle', types: ['bug', 'rock'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },

  // Heracross
  { id: 214, name: 'Heracross', types: ['bug', 'fighting'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },

  // Sneasel
  { id: 215, name: 'Sneasel', types: ['dark', 'ice'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 461, stage: 1, gen: 2 },

  // Teddiursa line
  { id: 216, name: 'Teddiursa', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 217, stage: 1, gen: 2 },
  { id: 217, name: 'Ursaring', types: ['normal'], rarity: 'rare', evolvesFrom: 216, evolvesTo: null, stage: 2, gen: 2 },

  // Slugma line
  { id: 218, name: 'Slugma', types: ['fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 219, stage: 1, gen: 2 },
  { id: 219, name: 'Magcargo', types: ['fire', 'rock'], rarity: 'uncommon', evolvesFrom: 218, evolvesTo: null, stage: 2, gen: 2 },

  // Swinub line
  { id: 220, name: 'Swinub', types: ['ice', 'ground'], rarity: 'common', evolvesFrom: null, evolvesTo: 221, stage: 1, gen: 2 },
  { id: 221, name: 'Piloswine', types: ['ice', 'ground'], rarity: 'uncommon', evolvesFrom: 220, evolvesTo: 473, stage: 2, gen: 2 },

  // Corsola
  { id: 222, name: 'Corsola', types: ['water', 'rock'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },

  // Remoraid line
  { id: 223, name: 'Remoraid', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 224, stage: 1, gen: 2 },
  { id: 224, name: 'Octillery', types: ['water'], rarity: 'uncommon', evolvesFrom: 223, evolvesTo: null, stage: 2, gen: 2 },

  // Delibird
  { id: 225, name: 'Delibird', types: ['ice', 'flying'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },

  // Mantine
  { id: 226, name: 'Mantine', types: ['water', 'flying'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },

  // Skarmory
  { id: 227, name: 'Skarmory', types: ['steel', 'flying'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },

  // Houndour line
  { id: 228, name: 'Houndour', types: ['dark', 'fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 229, stage: 1, gen: 2 },
  { id: 229, name: 'Houndoom', types: ['dark', 'fire'], rarity: 'rare', evolvesFrom: 228, evolvesTo: null, stage: 2, gen: 2 },

  // Kingdra (evolves from Seadra)
  { id: 230, name: 'Kingdra', types: ['water', 'dragon'], rarity: 'epic', evolvesFrom: 117, evolvesTo: null, stage: 3, gen: 2 },

  // Phanpy line
  { id: 231, name: 'Phanpy', types: ['ground'], rarity: 'common', evolvesFrom: null, evolvesTo: 232, stage: 1, gen: 2 },
  { id: 232, name: 'Donphan', types: ['ground'], rarity: 'rare', evolvesFrom: 231, evolvesTo: null, stage: 2, gen: 2 },

  // Porygon2 (evolves from Porygon)
  { id: 233, name: 'Porygon2', types: ['normal'], rarity: 'rare', evolvesFrom: 137, evolvesTo: 474, stage: 2, gen: 2 },

  // Stantler
  { id: 234, name: 'Stantler', types: ['normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },

  // Smeargle
  { id: 235, name: 'Smeargle', types: ['normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },

  // Tyrogue & Hitmontop
  { id: 236, name: 'Tyrogue', types: ['fighting'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },
  { id: 237, name: 'Hitmontop', types: ['fighting'], rarity: 'rare', evolvesFrom: 236, evolvesTo: null, stage: 2, gen: 2 },

  // Baby Pokemon (evolve to Gen 1)
  { id: 238, name: 'Smoochum', types: ['ice', 'psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 124, stage: 1, gen: 2 },
  { id: 239, name: 'Elekid', types: ['electric'], rarity: 'common', evolvesFrom: null, evolvesTo: 125, stage: 1, gen: 2 },
  { id: 240, name: 'Magby', types: ['fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 126, stage: 1, gen: 2 },

  // Miltank
  { id: 241, name: 'Miltank', types: ['normal'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },

  // Blissey (evolves from Chansey)
  { id: 242, name: 'Blissey', types: ['normal'], rarity: 'epic', evolvesFrom: 113, evolvesTo: null, stage: 2, gen: 2 },

  // Legendary beasts
  { id: 243, name: 'Raikou', types: ['electric'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },
  { id: 244, name: 'Entei', types: ['fire'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },
  { id: 245, name: 'Suicune', types: ['water'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },

  // Larvitar line
  { id: 246, name: 'Larvitar', types: ['rock', 'ground'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 247, stage: 1, gen: 2 },
  { id: 247, name: 'Pupitar', types: ['rock', 'ground'], rarity: 'rare', evolvesFrom: 246, evolvesTo: 248, stage: 2, gen: 2 },
  { id: 248, name: 'Tyranitar', types: ['rock', 'dark'], rarity: 'epic', evolvesFrom: 247, evolvesTo: null, stage: 3, gen: 2 },

  // Tower duo & Celebi
  { id: 249, name: 'Lugia', types: ['psychic', 'flying'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },
  { id: 250, name: 'Ho-Oh', types: ['fire', 'flying'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },
  { id: 251, name: 'Celebi', types: ['psychic', 'grass'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 2 },

  // ============================================================
  // GENERATION 3 - Hoenn (#252-386)
  // ============================================================

  // Treecko line
  { id: 252, name: 'Treecko', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 253, stage: 1, gen: 3 },
  { id: 253, name: 'Grovyle', types: ['grass'], rarity: 'uncommon', evolvesFrom: 252, evolvesTo: 254, stage: 2, gen: 3 },
  { id: 254, name: 'Sceptile', types: ['grass'], rarity: 'rare', evolvesFrom: 253, evolvesTo: null, stage: 3, gen: 3 },

  // Torchic line
  { id: 255, name: 'Torchic', types: ['fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 256, stage: 1, gen: 3 },
  { id: 256, name: 'Combusken', types: ['fire', 'fighting'], rarity: 'uncommon', evolvesFrom: 255, evolvesTo: 257, stage: 2, gen: 3 },
  { id: 257, name: 'Blaziken', types: ['fire', 'fighting'], rarity: 'epic', evolvesFrom: 256, evolvesTo: null, stage: 3, gen: 3 },

  // Mudkip line
  { id: 258, name: 'Mudkip', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 259, stage: 1, gen: 3 },
  { id: 259, name: 'Marshtomp', types: ['water', 'ground'], rarity: 'uncommon', evolvesFrom: 258, evolvesTo: 260, stage: 2, gen: 3 },
  { id: 260, name: 'Swampert', types: ['water', 'ground'], rarity: 'epic', evolvesFrom: 259, evolvesTo: null, stage: 3, gen: 3 },

  // Poochyena line
  { id: 261, name: 'Poochyena', types: ['dark'], rarity: 'common', evolvesFrom: null, evolvesTo: 262, stage: 1, gen: 3 },
  { id: 262, name: 'Mightyena', types: ['dark'], rarity: 'uncommon', evolvesFrom: 261, evolvesTo: null, stage: 2, gen: 3 },

  // Zigzagoon line
  { id: 263, name: 'Zigzagoon', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 264, stage: 1, gen: 3 },
  { id: 264, name: 'Linoone', types: ['normal'], rarity: 'uncommon', evolvesFrom: 263, evolvesTo: null, stage: 2, gen: 3 },

  // Wurmple line (branch evolution)
  { id: 265, name: 'Wurmple', types: ['bug'], rarity: 'common', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },
  { id: 266, name: 'Silcoon', types: ['bug'], rarity: 'common', evolvesFrom: 265, evolvesTo: 267, stage: 2, gen: 3 },
  { id: 267, name: 'Beautifly', types: ['bug', 'flying'], rarity: 'uncommon', evolvesFrom: 266, evolvesTo: null, stage: 3, gen: 3 },
  { id: 268, name: 'Cascoon', types: ['bug'], rarity: 'common', evolvesFrom: 265, evolvesTo: 269, stage: 2, gen: 3 },
  { id: 269, name: 'Dustox', types: ['bug', 'poison'], rarity: 'uncommon', evolvesFrom: 268, evolvesTo: null, stage: 3, gen: 3 },

  // Lotad line
  { id: 270, name: 'Lotad', types: ['water', 'grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 271, stage: 1, gen: 3 },
  { id: 271, name: 'Lombre', types: ['water', 'grass'], rarity: 'uncommon', evolvesFrom: 270, evolvesTo: 272, stage: 2, gen: 3 },
  { id: 272, name: 'Ludicolo', types: ['water', 'grass'], rarity: 'rare', evolvesFrom: 271, evolvesTo: null, stage: 3, gen: 3 },

  // Seedot line
  { id: 273, name: 'Seedot', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 274, stage: 1, gen: 3 },
  { id: 274, name: 'Nuzleaf', types: ['grass', 'dark'], rarity: 'uncommon', evolvesFrom: 273, evolvesTo: 275, stage: 2, gen: 3 },
  { id: 275, name: 'Shiftry', types: ['grass', 'dark'], rarity: 'rare', evolvesFrom: 274, evolvesTo: null, stage: 3, gen: 3 },

  // Taillow line
  { id: 276, name: 'Taillow', types: ['normal', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 277, stage: 1, gen: 3 },
  { id: 277, name: 'Swellow', types: ['normal', 'flying'], rarity: 'uncommon', evolvesFrom: 276, evolvesTo: null, stage: 2, gen: 3 },

  // Wingull line
  { id: 278, name: 'Wingull', types: ['water', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 279, stage: 1, gen: 3 },
  { id: 279, name: 'Pelipper', types: ['water', 'flying'], rarity: 'uncommon', evolvesFrom: 278, evolvesTo: null, stage: 2, gen: 3 },

  // Ralts line
  { id: 280, name: 'Ralts', types: ['psychic', 'fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 281, stage: 1, gen: 3 },
  { id: 281, name: 'Kirlia', types: ['psychic', 'fairy'], rarity: 'uncommon', evolvesFrom: 280, evolvesTo: 282, stage: 2, gen: 3 },
  { id: 282, name: 'Gardevoir', types: ['psychic', 'fairy'], rarity: 'epic', evolvesFrom: 281, evolvesTo: null, stage: 3, gen: 3 },

  // Surskit line
  { id: 283, name: 'Surskit', types: ['bug', 'water'], rarity: 'common', evolvesFrom: null, evolvesTo: 284, stage: 1, gen: 3 },
  { id: 284, name: 'Masquerain', types: ['bug', 'flying'], rarity: 'uncommon', evolvesFrom: 283, evolvesTo: null, stage: 2, gen: 3 },

  // Shroomish line
  { id: 285, name: 'Shroomish', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 286, stage: 1, gen: 3 },
  { id: 286, name: 'Breloom', types: ['grass', 'fighting'], rarity: 'rare', evolvesFrom: 285, evolvesTo: null, stage: 2, gen: 3 },

  // Slakoth line
  { id: 287, name: 'Slakoth', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 288, stage: 1, gen: 3 },
  { id: 288, name: 'Vigoroth', types: ['normal'], rarity: 'uncommon', evolvesFrom: 287, evolvesTo: 289, stage: 2, gen: 3 },
  { id: 289, name: 'Slaking', types: ['normal'], rarity: 'epic', evolvesFrom: 288, evolvesTo: null, stage: 3, gen: 3 },

  // Nincada line
  { id: 290, name: 'Nincada', types: ['bug', 'ground'], rarity: 'common', evolvesFrom: null, evolvesTo: 291, stage: 1, gen: 3 },
  { id: 291, name: 'Ninjask', types: ['bug', 'flying'], rarity: 'uncommon', evolvesFrom: 290, evolvesTo: null, stage: 2, gen: 3 },
  { id: 292, name: 'Shedinja', types: ['bug', 'ghost'], rarity: 'rare', evolvesFrom: 290, evolvesTo: null, stage: 2, gen: 3 },

  // Whismur line
  { id: 293, name: 'Whismur', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 294, stage: 1, gen: 3 },
  { id: 294, name: 'Loudred', types: ['normal'], rarity: 'uncommon', evolvesFrom: 293, evolvesTo: 295, stage: 2, gen: 3 },
  { id: 295, name: 'Exploud', types: ['normal'], rarity: 'rare', evolvesFrom: 294, evolvesTo: null, stage: 3, gen: 3 },

  // Makuhita line
  { id: 296, name: 'Makuhita', types: ['fighting'], rarity: 'common', evolvesFrom: null, evolvesTo: 297, stage: 1, gen: 3 },
  { id: 297, name: 'Hariyama', types: ['fighting'], rarity: 'uncommon', evolvesFrom: 296, evolvesTo: null, stage: 2, gen: 3 },

  // Azurill (baby for Marill)
  { id: 298, name: 'Azurill', types: ['normal', 'fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 183, stage: 1, gen: 3 },

  // Nosepass
  { id: 299, name: 'Nosepass', types: ['rock'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 476, stage: 1, gen: 3 },

  // Skitty line
  { id: 300, name: 'Skitty', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 301, stage: 1, gen: 3 },
  { id: 301, name: 'Delcatty', types: ['normal'], rarity: 'uncommon', evolvesFrom: 300, evolvesTo: null, stage: 2, gen: 3 },

  // Sableye
  { id: 302, name: 'Sableye', types: ['dark', 'ghost'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Mawile
  { id: 303, name: 'Mawile', types: ['steel', 'fairy'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Aron line
  { id: 304, name: 'Aron', types: ['steel', 'rock'], rarity: 'common', evolvesFrom: null, evolvesTo: 305, stage: 1, gen: 3 },
  { id: 305, name: 'Lairon', types: ['steel', 'rock'], rarity: 'uncommon', evolvesFrom: 304, evolvesTo: 306, stage: 2, gen: 3 },
  { id: 306, name: 'Aggron', types: ['steel', 'rock'], rarity: 'rare', evolvesFrom: 305, evolvesTo: null, stage: 3, gen: 3 },

  // Meditite line
  { id: 307, name: 'Meditite', types: ['fighting', 'psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 308, stage: 1, gen: 3 },
  { id: 308, name: 'Medicham', types: ['fighting', 'psychic'], rarity: 'uncommon', evolvesFrom: 307, evolvesTo: null, stage: 2, gen: 3 },

  // Electrike line
  { id: 309, name: 'Electrike', types: ['electric'], rarity: 'common', evolvesFrom: null, evolvesTo: 310, stage: 1, gen: 3 },
  { id: 310, name: 'Manectric', types: ['electric'], rarity: 'uncommon', evolvesFrom: 309, evolvesTo: null, stage: 2, gen: 3 },

  // Plusle & Minun
  { id: 311, name: 'Plusle', types: ['electric'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },
  { id: 312, name: 'Minun', types: ['electric'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Volbeat & Illumise
  { id: 313, name: 'Volbeat', types: ['bug'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },
  { id: 314, name: 'Illumise', types: ['bug'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Roselia
  { id: 315, name: 'Roselia', types: ['grass', 'poison'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 407, stage: 1, gen: 3 },

  // Gulpin line
  { id: 316, name: 'Gulpin', types: ['poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 317, stage: 1, gen: 3 },
  { id: 317, name: 'Swalot', types: ['poison'], rarity: 'uncommon', evolvesFrom: 316, evolvesTo: null, stage: 2, gen: 3 },

  // Carvanha line
  { id: 318, name: 'Carvanha', types: ['water', 'dark'], rarity: 'common', evolvesFrom: null, evolvesTo: 319, stage: 1, gen: 3 },
  { id: 319, name: 'Sharpedo', types: ['water', 'dark'], rarity: 'rare', evolvesFrom: 318, evolvesTo: null, stage: 2, gen: 3 },

  // Wailmer line
  { id: 320, name: 'Wailmer', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 321, stage: 1, gen: 3 },
  { id: 321, name: 'Wailord', types: ['water'], rarity: 'rare', evolvesFrom: 320, evolvesTo: null, stage: 2, gen: 3 },

  // Numel line
  { id: 322, name: 'Numel', types: ['fire', 'ground'], rarity: 'common', evolvesFrom: null, evolvesTo: 323, stage: 1, gen: 3 },
  { id: 323, name: 'Camerupt', types: ['fire', 'ground'], rarity: 'uncommon', evolvesFrom: 322, evolvesTo: null, stage: 2, gen: 3 },

  // Torkoal
  { id: 324, name: 'Torkoal', types: ['fire'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Spoink line
  { id: 325, name: 'Spoink', types: ['psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 326, stage: 1, gen: 3 },
  { id: 326, name: 'Grumpig', types: ['psychic'], rarity: 'uncommon', evolvesFrom: 325, evolvesTo: null, stage: 2, gen: 3 },

  // Spinda
  { id: 327, name: 'Spinda', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Trapinch line
  { id: 328, name: 'Trapinch', types: ['ground'], rarity: 'common', evolvesFrom: null, evolvesTo: 329, stage: 1, gen: 3 },
  { id: 329, name: 'Vibrava', types: ['ground', 'dragon'], rarity: 'uncommon', evolvesFrom: 328, evolvesTo: 330, stage: 2, gen: 3 },
  { id: 330, name: 'Flygon', types: ['ground', 'dragon'], rarity: 'rare', evolvesFrom: 329, evolvesTo: null, stage: 3, gen: 3 },

  // Cacnea line
  { id: 331, name: 'Cacnea', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 332, stage: 1, gen: 3 },
  { id: 332, name: 'Cacturne', types: ['grass', 'dark'], rarity: 'uncommon', evolvesFrom: 331, evolvesTo: null, stage: 2, gen: 3 },

  // Swablu line
  { id: 333, name: 'Swablu', types: ['normal', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 334, stage: 1, gen: 3 },
  { id: 334, name: 'Altaria', types: ['dragon', 'flying'], rarity: 'rare', evolvesFrom: 333, evolvesTo: null, stage: 2, gen: 3 },

  // Zangoose & Seviper
  { id: 335, name: 'Zangoose', types: ['normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },
  { id: 336, name: 'Seviper', types: ['poison'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Lunatone & Solrock
  { id: 337, name: 'Lunatone', types: ['rock', 'psychic'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },
  { id: 338, name: 'Solrock', types: ['rock', 'psychic'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Barboach line
  { id: 339, name: 'Barboach', types: ['water', 'ground'], rarity: 'common', evolvesFrom: null, evolvesTo: 340, stage: 1, gen: 3 },
  { id: 340, name: 'Whiscash', types: ['water', 'ground'], rarity: 'uncommon', evolvesFrom: 339, evolvesTo: null, stage: 2, gen: 3 },

  // Corphish line
  { id: 341, name: 'Corphish', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 342, stage: 1, gen: 3 },
  { id: 342, name: 'Crawdaunt', types: ['water', 'dark'], rarity: 'uncommon', evolvesFrom: 341, evolvesTo: null, stage: 2, gen: 3 },

  // Baltoy line
  { id: 343, name: 'Baltoy', types: ['ground', 'psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 344, stage: 1, gen: 3 },
  { id: 344, name: 'Claydol', types: ['ground', 'psychic'], rarity: 'uncommon', evolvesFrom: 343, evolvesTo: null, stage: 2, gen: 3 },

  // Lileep line
  { id: 345, name: 'Lileep', types: ['rock', 'grass'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 346, stage: 1, gen: 3 },
  { id: 346, name: 'Cradily', types: ['rock', 'grass'], rarity: 'rare', evolvesFrom: 345, evolvesTo: null, stage: 2, gen: 3 },

  // Anorith line
  { id: 347, name: 'Anorith', types: ['rock', 'bug'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 348, stage: 1, gen: 3 },
  { id: 348, name: 'Armaldo', types: ['rock', 'bug'], rarity: 'rare', evolvesFrom: 347, evolvesTo: null, stage: 2, gen: 3 },

  // Feebas line
  { id: 349, name: 'Feebas', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 350, stage: 1, gen: 3 },
  { id: 350, name: 'Milotic', types: ['water'], rarity: 'epic', evolvesFrom: 349, evolvesTo: null, stage: 2, gen: 3 },

  // Castform
  { id: 351, name: 'Castform', types: ['normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Kecleon
  { id: 352, name: 'Kecleon', types: ['normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Shuppet line
  { id: 353, name: 'Shuppet', types: ['ghost'], rarity: 'common', evolvesFrom: null, evolvesTo: 354, stage: 1, gen: 3 },
  { id: 354, name: 'Banette', types: ['ghost'], rarity: 'uncommon', evolvesFrom: 353, evolvesTo: null, stage: 2, gen: 3 },

  // Duskull line
  { id: 355, name: 'Duskull', types: ['ghost'], rarity: 'common', evolvesFrom: null, evolvesTo: 356, stage: 1, gen: 3 },
  { id: 356, name: 'Dusclops', types: ['ghost'], rarity: 'uncommon', evolvesFrom: 355, evolvesTo: 477, stage: 2, gen: 3 },

  // Tropius
  { id: 357, name: 'Tropius', types: ['grass', 'flying'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Chimecho
  { id: 358, name: 'Chimecho', types: ['psychic'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Absol
  { id: 359, name: 'Absol', types: ['dark'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Wynaut (baby for Wobbuffet)
  { id: 360, name: 'Wynaut', types: ['psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 202, stage: 1, gen: 3 },

  // Snorunt line
  { id: 361, name: 'Snorunt', types: ['ice'], rarity: 'common', evolvesFrom: null, evolvesTo: 362, stage: 1, gen: 3 },
  { id: 362, name: 'Glalie', types: ['ice'], rarity: 'uncommon', evolvesFrom: 361, evolvesTo: null, stage: 2, gen: 3 },

  // Spheal line
  { id: 363, name: 'Spheal', types: ['ice', 'water'], rarity: 'common', evolvesFrom: null, evolvesTo: 364, stage: 1, gen: 3 },
  { id: 364, name: 'Sealeo', types: ['ice', 'water'], rarity: 'uncommon', evolvesFrom: 363, evolvesTo: 365, stage: 2, gen: 3 },
  { id: 365, name: 'Walrein', types: ['ice', 'water'], rarity: 'rare', evolvesFrom: 364, evolvesTo: null, stage: 3, gen: 3 },

  // Clamperl line (branch evolution)
  { id: 366, name: 'Clamperl', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },
  { id: 367, name: 'Huntail', types: ['water'], rarity: 'uncommon', evolvesFrom: 366, evolvesTo: null, stage: 2, gen: 3 },
  { id: 368, name: 'Gorebyss', types: ['water'], rarity: 'uncommon', evolvesFrom: 366, evolvesTo: null, stage: 2, gen: 3 },

  // Relicanth
  { id: 369, name: 'Relicanth', types: ['water', 'rock'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Luvdisc
  { id: 370, name: 'Luvdisc', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Bagon line
  { id: 371, name: 'Bagon', types: ['dragon'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 372, stage: 1, gen: 3 },
  { id: 372, name: 'Shelgon', types: ['dragon'], rarity: 'rare', evolvesFrom: 371, evolvesTo: 373, stage: 2, gen: 3 },
  { id: 373, name: 'Salamence', types: ['dragon', 'flying'], rarity: 'epic', evolvesFrom: 372, evolvesTo: null, stage: 3, gen: 3 },

  // Beldum line
  { id: 374, name: 'Beldum', types: ['steel', 'psychic'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 375, stage: 1, gen: 3 },
  { id: 375, name: 'Metang', types: ['steel', 'psychic'], rarity: 'rare', evolvesFrom: 374, evolvesTo: 376, stage: 2, gen: 3 },
  { id: 376, name: 'Metagross', types: ['steel', 'psychic'], rarity: 'epic', evolvesFrom: 375, evolvesTo: null, stage: 3, gen: 3 },

  // Regi trio
  { id: 377, name: 'Regirock', types: ['rock'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },
  { id: 378, name: 'Regice', types: ['ice'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },
  { id: 379, name: 'Registeel', types: ['steel'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Eon duo
  { id: 380, name: 'Latias', types: ['dragon', 'psychic'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },
  { id: 381, name: 'Latios', types: ['dragon', 'psychic'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Weather trio
  { id: 382, name: 'Kyogre', types: ['water'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },
  { id: 383, name: 'Groudon', types: ['ground'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },
  { id: 384, name: 'Rayquaza', types: ['dragon', 'flying'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // Mythicals
  { id: 385, name: 'Jirachi', types: ['steel', 'psychic'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },
  { id: 386, name: 'Deoxys', types: ['psychic'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 3 },

  // ============================================================
  // GENERATION 4 - Sinnoh (#387-493)
  // ============================================================

  // Turtwig line
  { id: 387, name: 'Turtwig', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 388, stage: 1, gen: 4 },
  { id: 388, name: 'Grotle', types: ['grass'], rarity: 'uncommon', evolvesFrom: 387, evolvesTo: 389, stage: 2, gen: 4 },
  { id: 389, name: 'Torterra', types: ['grass', 'ground'], rarity: 'rare', evolvesFrom: 388, evolvesTo: null, stage: 3, gen: 4 },

  // Chimchar line
  { id: 390, name: 'Chimchar', types: ['fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 391, stage: 1, gen: 4 },
  { id: 391, name: 'Monferno', types: ['fire', 'fighting'], rarity: 'uncommon', evolvesFrom: 390, evolvesTo: 392, stage: 2, gen: 4 },
  { id: 392, name: 'Infernape', types: ['fire', 'fighting'], rarity: 'epic', evolvesFrom: 391, evolvesTo: null, stage: 3, gen: 4 },

  // Piplup line
  { id: 393, name: 'Piplup', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 394, stage: 1, gen: 4 },
  { id: 394, name: 'Prinplup', types: ['water'], rarity: 'uncommon', evolvesFrom: 393, evolvesTo: 395, stage: 2, gen: 4 },
  { id: 395, name: 'Empoleon', types: ['water', 'steel'], rarity: 'epic', evolvesFrom: 394, evolvesTo: null, stage: 3, gen: 4 },

  // Starly line
  { id: 396, name: 'Starly', types: ['normal', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 397, stage: 1, gen: 4 },
  { id: 397, name: 'Staravia', types: ['normal', 'flying'], rarity: 'uncommon', evolvesFrom: 396, evolvesTo: 398, stage: 2, gen: 4 },
  { id: 398, name: 'Staraptor', types: ['normal', 'flying'], rarity: 'rare', evolvesFrom: 397, evolvesTo: null, stage: 3, gen: 4 },

  // Bidoof line
  { id: 399, name: 'Bidoof', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 400, stage: 1, gen: 4 },
  { id: 400, name: 'Bibarel', types: ['normal', 'water'], rarity: 'uncommon', evolvesFrom: 399, evolvesTo: null, stage: 2, gen: 4 },

  // Kricketot line
  { id: 401, name: 'Kricketot', types: ['bug'], rarity: 'common', evolvesFrom: null, evolvesTo: 402, stage: 1, gen: 4 },
  { id: 402, name: 'Kricketune', types: ['bug'], rarity: 'uncommon', evolvesFrom: 401, evolvesTo: null, stage: 2, gen: 4 },

  // Shinx line
  { id: 403, name: 'Shinx', types: ['electric'], rarity: 'common', evolvesFrom: null, evolvesTo: 404, stage: 1, gen: 4 },
  { id: 404, name: 'Luxio', types: ['electric'], rarity: 'uncommon', evolvesFrom: 403, evolvesTo: 405, stage: 2, gen: 4 },
  { id: 405, name: 'Luxray', types: ['electric'], rarity: 'rare', evolvesFrom: 404, evolvesTo: null, stage: 3, gen: 4 },

  // Budew & Roserade (cross-gen with Roselia)
  { id: 406, name: 'Budew', types: ['grass', 'poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 315, stage: 1, gen: 4 },
  { id: 407, name: 'Roserade', types: ['grass', 'poison'], rarity: 'rare', evolvesFrom: 315, evolvesTo: null, stage: 3, gen: 4 },

  // Cranidos line
  { id: 408, name: 'Cranidos', types: ['rock'], rarity: 'common', evolvesFrom: null, evolvesTo: 409, stage: 1, gen: 4 },
  { id: 409, name: 'Rampardos', types: ['rock'], rarity: 'rare', evolvesFrom: 408, evolvesTo: null, stage: 2, gen: 4 },

  // Shieldon line
  { id: 410, name: 'Shieldon', types: ['rock', 'steel'], rarity: 'common', evolvesFrom: null, evolvesTo: 411, stage: 1, gen: 4 },
  { id: 411, name: 'Bastiodon', types: ['rock', 'steel'], rarity: 'rare', evolvesFrom: 410, evolvesTo: null, stage: 2, gen: 4 },

  // Burmy line
  { id: 412, name: 'Burmy', types: ['bug'], rarity: 'common', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },
  { id: 413, name: 'Wormadam', types: ['bug', 'grass'], rarity: 'uncommon', evolvesFrom: 412, evolvesTo: null, stage: 2, gen: 4 },
  { id: 414, name: 'Mothim', types: ['bug', 'flying'], rarity: 'uncommon', evolvesFrom: 412, evolvesTo: null, stage: 2, gen: 4 },

  // Combee line
  { id: 415, name: 'Combee', types: ['bug', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 416, stage: 1, gen: 4 },
  { id: 416, name: 'Vespiquen', types: ['bug', 'flying'], rarity: 'uncommon', evolvesFrom: 415, evolvesTo: null, stage: 2, gen: 4 },

  // Pachirisu
  { id: 417, name: 'Pachirisu', types: ['electric'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },

  // Buizel line
  { id: 418, name: 'Buizel', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 419, stage: 1, gen: 4 },
  { id: 419, name: 'Floatzel', types: ['water'], rarity: 'uncommon', evolvesFrom: 418, evolvesTo: null, stage: 2, gen: 4 },

  // Cherubi line
  { id: 420, name: 'Cherubi', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 421, stage: 1, gen: 4 },
  { id: 421, name: 'Cherrim', types: ['grass'], rarity: 'uncommon', evolvesFrom: 420, evolvesTo: null, stage: 2, gen: 4 },

  // Shellos line
  { id: 422, name: 'Shellos', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 423, stage: 1, gen: 4 },
  { id: 423, name: 'Gastrodon', types: ['water', 'ground'], rarity: 'uncommon', evolvesFrom: 422, evolvesTo: null, stage: 2, gen: 4 },

  // Ambipom (evolves from Aipom)
  { id: 424, name: 'Ambipom', types: ['normal'], rarity: 'rare', evolvesFrom: 190, evolvesTo: null, stage: 2, gen: 4 },

  // Drifloon line
  { id: 425, name: 'Drifloon', types: ['ghost', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 426, stage: 1, gen: 4 },
  { id: 426, name: 'Drifblim', types: ['ghost', 'flying'], rarity: 'uncommon', evolvesFrom: 425, evolvesTo: null, stage: 2, gen: 4 },

  // Buneary line
  { id: 427, name: 'Buneary', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 428, stage: 1, gen: 4 },
  { id: 428, name: 'Lopunny', types: ['normal'], rarity: 'uncommon', evolvesFrom: 427, evolvesTo: null, stage: 2, gen: 4 },

  // Cross-gen evolutions from Gen 2
  { id: 429, name: 'Mismagius', types: ['ghost'], rarity: 'rare', evolvesFrom: 200, evolvesTo: null, stage: 2, gen: 4 },
  { id: 430, name: 'Honchkrow', types: ['dark', 'flying'], rarity: 'rare', evolvesFrom: 198, evolvesTo: null, stage: 2, gen: 4 },

  // Glameow line
  { id: 431, name: 'Glameow', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 432, stage: 1, gen: 4 },
  { id: 432, name: 'Purugly', types: ['normal'], rarity: 'uncommon', evolvesFrom: 431, evolvesTo: null, stage: 2, gen: 4 },

  // Chingling (baby for Chimecho)
  { id: 433, name: 'Chingling', types: ['psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 358, stage: 1, gen: 4 },

  // Stunky line
  { id: 434, name: 'Stunky', types: ['poison', 'dark'], rarity: 'common', evolvesFrom: null, evolvesTo: 435, stage: 1, gen: 4 },
  { id: 435, name: 'Skuntank', types: ['poison', 'dark'], rarity: 'uncommon', evolvesFrom: 434, evolvesTo: null, stage: 2, gen: 4 },

  // Bronzor line
  { id: 436, name: 'Bronzor', types: ['steel', 'psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 437, stage: 1, gen: 4 },
  { id: 437, name: 'Bronzong', types: ['steel', 'psychic'], rarity: 'uncommon', evolvesFrom: 436, evolvesTo: null, stage: 2, gen: 4 },

  // Baby Pokemon (cross-gen)
  { id: 438, name: 'Bonsly', types: ['rock'], rarity: 'common', evolvesFrom: null, evolvesTo: 185, stage: 1, gen: 4 },
  { id: 439, name: 'Mime Jr.', types: ['psychic', 'fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 122, stage: 1, gen: 4 },
  { id: 440, name: 'Happiny', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 113, stage: 1, gen: 4 },

  // Chatot
  { id: 441, name: 'Chatot', types: ['normal', 'flying'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },

  // Spiritomb
  { id: 442, name: 'Spiritomb', types: ['ghost', 'dark'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },

  // Gible line
  { id: 443, name: 'Gible', types: ['dragon', 'ground'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 444, stage: 1, gen: 4 },
  { id: 444, name: 'Gabite', types: ['dragon', 'ground'], rarity: 'rare', evolvesFrom: 443, evolvesTo: 445, stage: 2, gen: 4 },
  { id: 445, name: 'Garchomp', types: ['dragon', 'ground'], rarity: 'epic', evolvesFrom: 444, evolvesTo: null, stage: 3, gen: 4 },

  // Munchlax (baby for Snorlax)
  { id: 446, name: 'Munchlax', types: ['normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 143, stage: 1, gen: 4 },

  // Riolu line
  { id: 447, name: 'Riolu', types: ['fighting'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 448, stage: 1, gen: 4 },
  { id: 448, name: 'Lucario', types: ['fighting', 'steel'], rarity: 'epic', evolvesFrom: 447, evolvesTo: null, stage: 2, gen: 4 },

  // Hippopotas line
  { id: 449, name: 'Hippopotas', types: ['ground'], rarity: 'common', evolvesFrom: null, evolvesTo: 450, stage: 1, gen: 4 },
  { id: 450, name: 'Hippowdon', types: ['ground'], rarity: 'uncommon', evolvesFrom: 449, evolvesTo: null, stage: 2, gen: 4 },

  // Skorupi line
  { id: 451, name: 'Skorupi', types: ['poison', 'bug'], rarity: 'common', evolvesFrom: null, evolvesTo: 452, stage: 1, gen: 4 },
  { id: 452, name: 'Drapion', types: ['poison', 'dark'], rarity: 'uncommon', evolvesFrom: 451, evolvesTo: null, stage: 2, gen: 4 },

  // Croagunk line
  { id: 453, name: 'Croagunk', types: ['poison', 'fighting'], rarity: 'common', evolvesFrom: null, evolvesTo: 454, stage: 1, gen: 4 },
  { id: 454, name: 'Toxicroak', types: ['poison', 'fighting'], rarity: 'uncommon', evolvesFrom: 453, evolvesTo: null, stage: 2, gen: 4 },

  // Carnivine
  { id: 455, name: 'Carnivine', types: ['grass'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },

  // Finneon line
  { id: 456, name: 'Finneon', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 457, stage: 1, gen: 4 },
  { id: 457, name: 'Lumineon', types: ['water'], rarity: 'uncommon', evolvesFrom: 456, evolvesTo: null, stage: 2, gen: 4 },

  // Mantyke (baby for Mantine)
  { id: 458, name: 'Mantyke', types: ['water', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 226, stage: 1, gen: 4 },

  // Snover line
  { id: 459, name: 'Snover', types: ['grass', 'ice'], rarity: 'common', evolvesFrom: null, evolvesTo: 460, stage: 1, gen: 4 },
  { id: 460, name: 'Abomasnow', types: ['grass', 'ice'], rarity: 'uncommon', evolvesFrom: 459, evolvesTo: null, stage: 2, gen: 4 },

  // Cross-gen evolutions
  { id: 461, name: 'Weavile', types: ['dark', 'ice'], rarity: 'rare', evolvesFrom: 215, evolvesTo: null, stage: 2, gen: 4 },
  { id: 462, name: 'Magnezone', types: ['electric', 'steel'], rarity: 'rare', evolvesFrom: 82, evolvesTo: null, stage: 3, gen: 4 },
  { id: 463, name: 'Lickilicky', types: ['normal'], rarity: 'rare', evolvesFrom: 108, evolvesTo: null, stage: 2, gen: 4 },
  { id: 464, name: 'Rhyperior', types: ['ground', 'rock'], rarity: 'epic', evolvesFrom: 112, evolvesTo: null, stage: 3, gen: 4 },
  { id: 465, name: 'Tangrowth', types: ['grass'], rarity: 'rare', evolvesFrom: 114, evolvesTo: null, stage: 2, gen: 4 },
  { id: 466, name: 'Electivire', types: ['electric'], rarity: 'epic', evolvesFrom: 125, evolvesTo: null, stage: 2, gen: 4 },
  { id: 467, name: 'Magmortar', types: ['fire'], rarity: 'epic', evolvesFrom: 126, evolvesTo: null, stage: 2, gen: 4 },
  { id: 468, name: 'Togekiss', types: ['fairy', 'flying'], rarity: 'epic', evolvesFrom: 176, evolvesTo: null, stage: 3, gen: 4 },
  { id: 469, name: 'Yanmega', types: ['bug', 'flying'], rarity: 'rare', evolvesFrom: 193, evolvesTo: null, stage: 2, gen: 4 },
  { id: 470, name: 'Leafeon', types: ['grass'], rarity: 'rare', evolvesFrom: 133, evolvesTo: null, stage: 2, gen: 4 },
  { id: 471, name: 'Glaceon', types: ['ice'], rarity: 'rare', evolvesFrom: 133, evolvesTo: null, stage: 2, gen: 4 },
  { id: 472, name: 'Gliscor', types: ['ground', 'flying'], rarity: 'rare', evolvesFrom: 207, evolvesTo: null, stage: 2, gen: 4 },
  { id: 473, name: 'Mamoswine', types: ['ice', 'ground'], rarity: 'rare', evolvesFrom: 221, evolvesTo: null, stage: 3, gen: 4 },
  { id: 474, name: 'Porygon-Z', types: ['normal'], rarity: 'epic', evolvesFrom: 233, evolvesTo: null, stage: 3, gen: 4 },
  { id: 475, name: 'Gallade', types: ['psychic', 'fighting'], rarity: 'rare', evolvesFrom: 281, evolvesTo: null, stage: 3, gen: 4 },
  { id: 476, name: 'Probopass', types: ['rock', 'steel'], rarity: 'uncommon', evolvesFrom: 299, evolvesTo: null, stage: 2, gen: 4 },
  { id: 477, name: 'Dusknoir', types: ['ghost'], rarity: 'rare', evolvesFrom: 356, evolvesTo: null, stage: 3, gen: 4 },
  { id: 478, name: 'Froslass', types: ['ice', 'ghost'], rarity: 'rare', evolvesFrom: 361, evolvesTo: null, stage: 2, gen: 4 },

  // Rotom
  { id: 479, name: 'Rotom', types: ['electric', 'ghost'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },

  // Lake trio
  { id: 480, name: 'Uxie', types: ['psychic'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },
  { id: 481, name: 'Mesprit', types: ['psychic'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },
  { id: 482, name: 'Azelf', types: ['psychic'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },

  // Creation trio
  { id: 483, name: 'Dialga', types: ['steel', 'dragon'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },
  { id: 484, name: 'Palkia', types: ['water', 'dragon'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },
  { id: 485, name: 'Heatran', types: ['fire', 'steel'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },
  { id: 486, name: 'Regigigas', types: ['normal'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },
  { id: 487, name: 'Giratina', types: ['ghost', 'dragon'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },
  { id: 488, name: 'Cresselia', types: ['psychic'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },

  // Mythicals
  { id: 489, name: 'Phione', types: ['water'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },
  { id: 490, name: 'Manaphy', types: ['water'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },
  { id: 491, name: 'Darkrai', types: ['dark'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },
  { id: 492, name: 'Shaymin', types: ['grass'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },
  { id: 493, name: 'Arceus', types: ['normal'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 4 },

  // ============================================================
  // GENERATION 5 - Unova (#494-649)
  // ============================================================

  // Victini (mythical, placed before starters in Dex)
  { id: 494, name: 'Victini', types: ['psychic', 'fire'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // Snivy line
  { id: 495, name: 'Snivy', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 496, stage: 1, gen: 5 },
  { id: 496, name: 'Servine', types: ['grass'], rarity: 'uncommon', evolvesFrom: 495, evolvesTo: 497, stage: 2, gen: 5 },
  { id: 497, name: 'Serperior', types: ['grass'], rarity: 'rare', evolvesFrom: 496, evolvesTo: null, stage: 3, gen: 5 },

  // Tepig line
  { id: 498, name: 'Tepig', types: ['fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 499, stage: 1, gen: 5 },
  { id: 499, name: 'Pignite', types: ['fire', 'fighting'], rarity: 'uncommon', evolvesFrom: 498, evolvesTo: 500, stage: 2, gen: 5 },
  { id: 500, name: 'Emboar', types: ['fire', 'fighting'], rarity: 'rare', evolvesFrom: 499, evolvesTo: null, stage: 3, gen: 5 },

  // Oshawott line
  { id: 501, name: 'Oshawott', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 502, stage: 1, gen: 5 },
  { id: 502, name: 'Dewott', types: ['water'], rarity: 'uncommon', evolvesFrom: 501, evolvesTo: 503, stage: 2, gen: 5 },
  { id: 503, name: 'Samurott', types: ['water'], rarity: 'rare', evolvesFrom: 502, evolvesTo: null, stage: 3, gen: 5 },

  // Patrat line
  { id: 504, name: 'Patrat', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 505, stage: 1, gen: 5 },
  { id: 505, name: 'Watchog', types: ['normal'], rarity: 'uncommon', evolvesFrom: 504, evolvesTo: null, stage: 2, gen: 5 },

  // Lillipup line
  { id: 506, name: 'Lillipup', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 507, stage: 1, gen: 5 },
  { id: 507, name: 'Herdier', types: ['normal'], rarity: 'uncommon', evolvesFrom: 506, evolvesTo: 508, stage: 2, gen: 5 },
  { id: 508, name: 'Stoutland', types: ['normal'], rarity: 'rare', evolvesFrom: 507, evolvesTo: null, stage: 3, gen: 5 },

  // Purrloin line
  { id: 509, name: 'Purrloin', types: ['dark'], rarity: 'common', evolvesFrom: null, evolvesTo: 510, stage: 1, gen: 5 },
  { id: 510, name: 'Liepard', types: ['dark'], rarity: 'uncommon', evolvesFrom: 509, evolvesTo: null, stage: 2, gen: 5 },

  // Elemental monkeys
  { id: 511, name: 'Pansage', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 512, stage: 1, gen: 5 },
  { id: 512, name: 'Simisage', types: ['grass'], rarity: 'uncommon', evolvesFrom: 511, evolvesTo: null, stage: 2, gen: 5 },
  { id: 513, name: 'Pansear', types: ['fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 514, stage: 1, gen: 5 },
  { id: 514, name: 'Simisear', types: ['fire'], rarity: 'uncommon', evolvesFrom: 513, evolvesTo: null, stage: 2, gen: 5 },
  { id: 515, name: 'Panpour', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 516, stage: 1, gen: 5 },
  { id: 516, name: 'Simipour', types: ['water'], rarity: 'uncommon', evolvesFrom: 515, evolvesTo: null, stage: 2, gen: 5 },

  // Munna line
  { id: 517, name: 'Munna', types: ['psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 518, stage: 1, gen: 5 },
  { id: 518, name: 'Musharna', types: ['psychic'], rarity: 'uncommon', evolvesFrom: 517, evolvesTo: null, stage: 2, gen: 5 },

  // Pidove line
  { id: 519, name: 'Pidove', types: ['normal', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 520, stage: 1, gen: 5 },
  { id: 520, name: 'Tranquill', types: ['normal', 'flying'], rarity: 'uncommon', evolvesFrom: 519, evolvesTo: 521, stage: 2, gen: 5 },
  { id: 521, name: 'Unfezant', types: ['normal', 'flying'], rarity: 'rare', evolvesFrom: 520, evolvesTo: null, stage: 3, gen: 5 },

  // Blitzle line
  { id: 522, name: 'Blitzle', types: ['electric'], rarity: 'common', evolvesFrom: null, evolvesTo: 523, stage: 1, gen: 5 },
  { id: 523, name: 'Zebstrika', types: ['electric'], rarity: 'uncommon', evolvesFrom: 522, evolvesTo: null, stage: 2, gen: 5 },

  // Roggenrola line
  { id: 524, name: 'Roggenrola', types: ['rock'], rarity: 'common', evolvesFrom: null, evolvesTo: 525, stage: 1, gen: 5 },
  { id: 525, name: 'Boldore', types: ['rock'], rarity: 'uncommon', evolvesFrom: 524, evolvesTo: 526, stage: 2, gen: 5 },
  { id: 526, name: 'Gigalith', types: ['rock'], rarity: 'rare', evolvesFrom: 525, evolvesTo: null, stage: 3, gen: 5 },

  // Woobat line
  { id: 527, name: 'Woobat', types: ['psychic', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 528, stage: 1, gen: 5 },
  { id: 528, name: 'Swoobat', types: ['psychic', 'flying'], rarity: 'uncommon', evolvesFrom: 527, evolvesTo: null, stage: 2, gen: 5 },

  // Drilbur line
  { id: 529, name: 'Drilbur', types: ['ground'], rarity: 'common', evolvesFrom: null, evolvesTo: 530, stage: 1, gen: 5 },
  { id: 530, name: 'Excadrill', types: ['ground', 'steel'], rarity: 'rare', evolvesFrom: 529, evolvesTo: null, stage: 2, gen: 5 },

  // Audino
  { id: 531, name: 'Audino', types: ['normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // Timburr line
  { id: 532, name: 'Timburr', types: ['fighting'], rarity: 'common', evolvesFrom: null, evolvesTo: 533, stage: 1, gen: 5 },
  { id: 533, name: 'Gurdurr', types: ['fighting'], rarity: 'uncommon', evolvesFrom: 532, evolvesTo: 534, stage: 2, gen: 5 },
  { id: 534, name: 'Conkeldurr', types: ['fighting'], rarity: 'rare', evolvesFrom: 533, evolvesTo: null, stage: 3, gen: 5 },

  // Tympole line
  { id: 535, name: 'Tympole', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 536, stage: 1, gen: 5 },
  { id: 536, name: 'Palpitoad', types: ['water', 'ground'], rarity: 'uncommon', evolvesFrom: 535, evolvesTo: 537, stage: 2, gen: 5 },
  { id: 537, name: 'Seismitoad', types: ['water', 'ground'], rarity: 'rare', evolvesFrom: 536, evolvesTo: null, stage: 3, gen: 5 },

  // Throh & Sawk
  { id: 538, name: 'Throh', types: ['fighting'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },
  { id: 539, name: 'Sawk', types: ['fighting'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // Sewaddle line
  { id: 540, name: 'Sewaddle', types: ['bug', 'grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 541, stage: 1, gen: 5 },
  { id: 541, name: 'Swadloon', types: ['bug', 'grass'], rarity: 'uncommon', evolvesFrom: 540, evolvesTo: 542, stage: 2, gen: 5 },
  { id: 542, name: 'Leavanny', types: ['bug', 'grass'], rarity: 'rare', evolvesFrom: 541, evolvesTo: null, stage: 3, gen: 5 },

  // Venipede line
  { id: 543, name: 'Venipede', types: ['bug', 'poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 544, stage: 1, gen: 5 },
  { id: 544, name: 'Whirlipede', types: ['bug', 'poison'], rarity: 'uncommon', evolvesFrom: 543, evolvesTo: 545, stage: 2, gen: 5 },
  { id: 545, name: 'Scolipede', types: ['bug', 'poison'], rarity: 'rare', evolvesFrom: 544, evolvesTo: null, stage: 3, gen: 5 },

  // Cottonee line
  { id: 546, name: 'Cottonee', types: ['grass', 'fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 547, stage: 1, gen: 5 },
  { id: 547, name: 'Whimsicott', types: ['grass', 'fairy'], rarity: 'uncommon', evolvesFrom: 546, evolvesTo: null, stage: 2, gen: 5 },

  // Petilil line
  { id: 548, name: 'Petilil', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 549, stage: 1, gen: 5 },
  { id: 549, name: 'Lilligant', types: ['grass'], rarity: 'uncommon', evolvesFrom: 548, evolvesTo: null, stage: 2, gen: 5 },

  // Basculin
  { id: 550, name: 'Basculin', types: ['water'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // Sandile line
  { id: 551, name: 'Sandile', types: ['ground', 'dark'], rarity: 'common', evolvesFrom: null, evolvesTo: 552, stage: 1, gen: 5 },
  { id: 552, name: 'Krokorok', types: ['ground', 'dark'], rarity: 'uncommon', evolvesFrom: 551, evolvesTo: 553, stage: 2, gen: 5 },
  { id: 553, name: 'Krookodile', types: ['ground', 'dark'], rarity: 'rare', evolvesFrom: 552, evolvesTo: null, stage: 3, gen: 5 },

  // Darumaka line
  { id: 554, name: 'Darumaka', types: ['fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 555, stage: 1, gen: 5 },
  { id: 555, name: 'Darmanitan', types: ['fire'], rarity: 'rare', evolvesFrom: 554, evolvesTo: null, stage: 2, gen: 5 },

  // Maractus
  { id: 556, name: 'Maractus', types: ['grass'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // Dwebble line
  { id: 557, name: 'Dwebble', types: ['bug', 'rock'], rarity: 'common', evolvesFrom: null, evolvesTo: 558, stage: 1, gen: 5 },
  { id: 558, name: 'Crustle', types: ['bug', 'rock'], rarity: 'uncommon', evolvesFrom: 557, evolvesTo: null, stage: 2, gen: 5 },

  // Scraggy line
  { id: 559, name: 'Scraggy', types: ['dark', 'fighting'], rarity: 'common', evolvesFrom: null, evolvesTo: 560, stage: 1, gen: 5 },
  { id: 560, name: 'Scrafty', types: ['dark', 'fighting'], rarity: 'uncommon', evolvesFrom: 559, evolvesTo: null, stage: 2, gen: 5 },

  // Sigilyph
  { id: 561, name: 'Sigilyph', types: ['psychic', 'flying'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // Yamask line
  { id: 562, name: 'Yamask', types: ['ghost'], rarity: 'common', evolvesFrom: null, evolvesTo: 563, stage: 1, gen: 5 },
  { id: 563, name: 'Cofagrigus', types: ['ghost'], rarity: 'rare', evolvesFrom: 562, evolvesTo: null, stage: 2, gen: 5 },

  // Tirtouga line
  { id: 564, name: 'Tirtouga', types: ['water', 'rock'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 565, stage: 1, gen: 5 },
  { id: 565, name: 'Carracosta', types: ['water', 'rock'], rarity: 'rare', evolvesFrom: 564, evolvesTo: null, stage: 2, gen: 5 },

  // Archen line
  { id: 566, name: 'Archen', types: ['rock', 'flying'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 567, stage: 1, gen: 5 },
  { id: 567, name: 'Archeops', types: ['rock', 'flying'], rarity: 'rare', evolvesFrom: 566, evolvesTo: null, stage: 2, gen: 5 },

  // Trubbish line
  { id: 568, name: 'Trubbish', types: ['poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 569, stage: 1, gen: 5 },
  { id: 569, name: 'Garbodor', types: ['poison'], rarity: 'uncommon', evolvesFrom: 568, evolvesTo: null, stage: 2, gen: 5 },

  // Zorua line
  { id: 570, name: 'Zorua', types: ['dark'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 571, stage: 1, gen: 5 },
  { id: 571, name: 'Zoroark', types: ['dark'], rarity: 'epic', evolvesFrom: 570, evolvesTo: null, stage: 2, gen: 5 },

  // Minccino line
  { id: 572, name: 'Minccino', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 573, stage: 1, gen: 5 },
  { id: 573, name: 'Cinccino', types: ['normal'], rarity: 'uncommon', evolvesFrom: 572, evolvesTo: null, stage: 2, gen: 5 },

  // Gothita line
  { id: 574, name: 'Gothita', types: ['psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 575, stage: 1, gen: 5 },
  { id: 575, name: 'Gothorita', types: ['psychic'], rarity: 'uncommon', evolvesFrom: 574, evolvesTo: 576, stage: 2, gen: 5 },
  { id: 576, name: 'Gothitelle', types: ['psychic'], rarity: 'rare', evolvesFrom: 575, evolvesTo: null, stage: 3, gen: 5 },

  // Solosis line
  { id: 577, name: 'Solosis', types: ['psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 578, stage: 1, gen: 5 },
  { id: 578, name: 'Duosion', types: ['psychic'], rarity: 'uncommon', evolvesFrom: 577, evolvesTo: 579, stage: 2, gen: 5 },
  { id: 579, name: 'Reuniclus', types: ['psychic'], rarity: 'rare', evolvesFrom: 578, evolvesTo: null, stage: 3, gen: 5 },

  // Ducklett line
  { id: 580, name: 'Ducklett', types: ['water', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 581, stage: 1, gen: 5 },
  { id: 581, name: 'Swanna', types: ['water', 'flying'], rarity: 'uncommon', evolvesFrom: 580, evolvesTo: null, stage: 2, gen: 5 },

  // Vanillite line
  { id: 582, name: 'Vanillite', types: ['ice'], rarity: 'common', evolvesFrom: null, evolvesTo: 583, stage: 1, gen: 5 },
  { id: 583, name: 'Vanillish', types: ['ice'], rarity: 'uncommon', evolvesFrom: 582, evolvesTo: 584, stage: 2, gen: 5 },
  { id: 584, name: 'Vanilluxe', types: ['ice'], rarity: 'rare', evolvesFrom: 583, evolvesTo: null, stage: 3, gen: 5 },

  // Deerling line
  { id: 585, name: 'Deerling', types: ['normal', 'grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 586, stage: 1, gen: 5 },
  { id: 586, name: 'Sawsbuck', types: ['normal', 'grass'], rarity: 'uncommon', evolvesFrom: 585, evolvesTo: null, stage: 2, gen: 5 },

  // Emolga
  { id: 587, name: 'Emolga', types: ['electric', 'flying'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // Karrablast line
  { id: 588, name: 'Karrablast', types: ['bug'], rarity: 'common', evolvesFrom: null, evolvesTo: 589, stage: 1, gen: 5 },
  { id: 589, name: 'Escavalier', types: ['bug', 'steel'], rarity: 'rare', evolvesFrom: 588, evolvesTo: null, stage: 2, gen: 5 },

  // Foongus line
  { id: 590, name: 'Foongus', types: ['grass', 'poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 591, stage: 1, gen: 5 },
  { id: 591, name: 'Amoonguss', types: ['grass', 'poison'], rarity: 'uncommon', evolvesFrom: 590, evolvesTo: null, stage: 2, gen: 5 },

  // Frillish line
  { id: 592, name: 'Frillish', types: ['water', 'ghost'], rarity: 'common', evolvesFrom: null, evolvesTo: 593, stage: 1, gen: 5 },
  { id: 593, name: 'Jellicent', types: ['water', 'ghost'], rarity: 'uncommon', evolvesFrom: 592, evolvesTo: null, stage: 2, gen: 5 },

  // Alomomola
  { id: 594, name: 'Alomomola', types: ['water'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // Joltik line
  { id: 595, name: 'Joltik', types: ['bug', 'electric'], rarity: 'common', evolvesFrom: null, evolvesTo: 596, stage: 1, gen: 5 },
  { id: 596, name: 'Galvantula', types: ['bug', 'electric'], rarity: 'uncommon', evolvesFrom: 595, evolvesTo: null, stage: 2, gen: 5 },

  // Ferroseed line
  { id: 597, name: 'Ferroseed', types: ['grass', 'steel'], rarity: 'common', evolvesFrom: null, evolvesTo: 598, stage: 1, gen: 5 },
  { id: 598, name: 'Ferrothorn', types: ['grass', 'steel'], rarity: 'rare', evolvesFrom: 597, evolvesTo: null, stage: 2, gen: 5 },

  // Klink line
  { id: 599, name: 'Klink', types: ['steel'], rarity: 'common', evolvesFrom: null, evolvesTo: 600, stage: 1, gen: 5 },
  { id: 600, name: 'Klang', types: ['steel'], rarity: 'uncommon', evolvesFrom: 599, evolvesTo: 601, stage: 2, gen: 5 },
  { id: 601, name: 'Klinklang', types: ['steel'], rarity: 'rare', evolvesFrom: 600, evolvesTo: null, stage: 3, gen: 5 },

  // Tynamo line
  { id: 602, name: 'Tynamo', types: ['electric'], rarity: 'common', evolvesFrom: null, evolvesTo: 603, stage: 1, gen: 5 },
  { id: 603, name: 'Eelektrik', types: ['electric'], rarity: 'uncommon', evolvesFrom: 602, evolvesTo: 604, stage: 2, gen: 5 },
  { id: 604, name: 'Eelektross', types: ['electric'], rarity: 'rare', evolvesFrom: 603, evolvesTo: null, stage: 3, gen: 5 },

  // Elgyem line
  { id: 605, name: 'Elgyem', types: ['psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 606, stage: 1, gen: 5 },
  { id: 606, name: 'Beheeyem', types: ['psychic'], rarity: 'uncommon', evolvesFrom: 605, evolvesTo: null, stage: 2, gen: 5 },

  // Litwick line
  { id: 607, name: 'Litwick', types: ['ghost', 'fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 608, stage: 1, gen: 5 },
  { id: 608, name: 'Lampent', types: ['ghost', 'fire'], rarity: 'uncommon', evolvesFrom: 607, evolvesTo: 609, stage: 2, gen: 5 },
  { id: 609, name: 'Chandelure', types: ['ghost', 'fire'], rarity: 'epic', evolvesFrom: 608, evolvesTo: null, stage: 3, gen: 5 },

  // Axew line
  { id: 610, name: 'Axew', types: ['dragon'], rarity: 'common', evolvesFrom: null, evolvesTo: 611, stage: 1, gen: 5 },
  { id: 611, name: 'Fraxure', types: ['dragon'], rarity: 'uncommon', evolvesFrom: 610, evolvesTo: 612, stage: 2, gen: 5 },
  { id: 612, name: 'Haxorus', types: ['dragon'], rarity: 'epic', evolvesFrom: 611, evolvesTo: null, stage: 3, gen: 5 },

  // Cubchoo line
  { id: 613, name: 'Cubchoo', types: ['ice'], rarity: 'common', evolvesFrom: null, evolvesTo: 614, stage: 1, gen: 5 },
  { id: 614, name: 'Beartic', types: ['ice'], rarity: 'uncommon', evolvesFrom: 613, evolvesTo: null, stage: 2, gen: 5 },

  // Cryogonal
  { id: 615, name: 'Cryogonal', types: ['ice'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // Shelmet line
  { id: 616, name: 'Shelmet', types: ['bug'], rarity: 'common', evolvesFrom: null, evolvesTo: 617, stage: 1, gen: 5 },
  { id: 617, name: 'Accelgor', types: ['bug'], rarity: 'rare', evolvesFrom: 616, evolvesTo: null, stage: 2, gen: 5 },

  // Stunfisk
  { id: 618, name: 'Stunfisk', types: ['ground', 'electric'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // Mienfoo line
  { id: 619, name: 'Mienfoo', types: ['fighting'], rarity: 'common', evolvesFrom: null, evolvesTo: 620, stage: 1, gen: 5 },
  { id: 620, name: 'Mienshao', types: ['fighting'], rarity: 'rare', evolvesFrom: 619, evolvesTo: null, stage: 2, gen: 5 },

  // Druddigon
  { id: 621, name: 'Druddigon', types: ['dragon'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // Golett line
  { id: 622, name: 'Golett', types: ['ground', 'ghost'], rarity: 'common', evolvesFrom: null, evolvesTo: 623, stage: 1, gen: 5 },
  { id: 623, name: 'Golurk', types: ['ground', 'ghost'], rarity: 'rare', evolvesFrom: 622, evolvesTo: null, stage: 2, gen: 5 },

  // Pawniard line
  { id: 624, name: 'Pawniard', types: ['dark', 'steel'], rarity: 'common', evolvesFrom: null, evolvesTo: 625, stage: 1, gen: 5 },
  { id: 625, name: 'Bisharp', types: ['dark', 'steel'], rarity: 'rare', evolvesFrom: 624, evolvesTo: 983, stage: 2, gen: 5 },

  // Bouffalant
  { id: 626, name: 'Bouffalant', types: ['normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // Rufflet line
  { id: 627, name: 'Rufflet', types: ['normal', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 628, stage: 1, gen: 5 },
  { id: 628, name: 'Braviary', types: ['normal', 'flying'], rarity: 'rare', evolvesFrom: 627, evolvesTo: null, stage: 2, gen: 5 },

  // Vullaby line
  { id: 629, name: 'Vullaby', types: ['dark', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 630, stage: 1, gen: 5 },
  { id: 630, name: 'Mandibuzz', types: ['dark', 'flying'], rarity: 'rare', evolvesFrom: 629, evolvesTo: null, stage: 2, gen: 5 },

  // Heatmor & Durant
  { id: 631, name: 'Heatmor', types: ['fire'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },
  { id: 632, name: 'Durant', types: ['bug', 'steel'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // Deino line
  { id: 633, name: 'Deino', types: ['dark', 'dragon'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 634, stage: 1, gen: 5 },
  { id: 634, name: 'Zweilous', types: ['dark', 'dragon'], rarity: 'rare', evolvesFrom: 633, evolvesTo: 635, stage: 2, gen: 5 },
  { id: 635, name: 'Hydreigon', types: ['dark', 'dragon'], rarity: 'epic', evolvesFrom: 634, evolvesTo: null, stage: 3, gen: 5 },

  // Larvesta line
  { id: 636, name: 'Larvesta', types: ['bug', 'fire'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 637, stage: 1, gen: 5 },
  { id: 637, name: 'Volcarona', types: ['bug', 'fire'], rarity: 'epic', evolvesFrom: 636, evolvesTo: null, stage: 2, gen: 5 },

  // Swords of Justice
  { id: 638, name: 'Cobalion', types: ['steel', 'fighting'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },
  { id: 639, name: 'Terrakion', types: ['rock', 'fighting'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },
  { id: 640, name: 'Virizion', types: ['grass', 'fighting'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // Forces of Nature
  { id: 641, name: 'Tornadus', types: ['flying'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },
  { id: 642, name: 'Thundurus', types: ['electric', 'flying'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // Tao trio
  { id: 643, name: 'Reshiram', types: ['dragon', 'fire'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },
  { id: 644, name: 'Zekrom', types: ['dragon', 'electric'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },
  { id: 645, name: 'Landorus', types: ['ground', 'flying'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },
  { id: 646, name: 'Kyurem', types: ['dragon', 'ice'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // Mythicals
  { id: 647, name: 'Keldeo', types: ['water', 'fighting'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },
  { id: 648, name: 'Meloetta', types: ['normal', 'psychic'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },
  { id: 649, name: 'Genesect', types: ['bug', 'steel'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 5 },

  // ============================================================
  // GENERATION 6 - Kalos (#650-721)
  // ============================================================

  // Chespin line
  { id: 650, name: 'Chespin', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 651, stage: 1, gen: 6 },
  { id: 651, name: 'Quilladin', types: ['grass'], rarity: 'uncommon', evolvesFrom: 650, evolvesTo: 652, stage: 2, gen: 6 },
  { id: 652, name: 'Chesnaught', types: ['grass', 'fighting'], rarity: 'rare', evolvesFrom: 651, evolvesTo: null, stage: 3, gen: 6 },

  // Fennekin line
  { id: 653, name: 'Fennekin', types: ['fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 654, stage: 1, gen: 6 },
  { id: 654, name: 'Braixen', types: ['fire'], rarity: 'uncommon', evolvesFrom: 653, evolvesTo: 655, stage: 2, gen: 6 },
  { id: 655, name: 'Delphox', types: ['fire', 'psychic'], rarity: 'rare', evolvesFrom: 654, evolvesTo: null, stage: 3, gen: 6 },

  // Froakie line
  { id: 656, name: 'Froakie', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 657, stage: 1, gen: 6 },
  { id: 657, name: 'Frogadier', types: ['water'], rarity: 'uncommon', evolvesFrom: 656, evolvesTo: 658, stage: 2, gen: 6 },
  { id: 658, name: 'Greninja', types: ['water', 'dark'], rarity: 'epic', evolvesFrom: 657, evolvesTo: null, stage: 3, gen: 6 },

  // Bunnelby line
  { id: 659, name: 'Bunnelby', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 660, stage: 1, gen: 6 },
  { id: 660, name: 'Diggersby', types: ['normal', 'ground'], rarity: 'uncommon', evolvesFrom: 659, evolvesTo: null, stage: 2, gen: 6 },

  // Fletchling line
  { id: 661, name: 'Fletchling', types: ['normal', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 662, stage: 1, gen: 6 },
  { id: 662, name: 'Fletchinder', types: ['fire', 'flying'], rarity: 'uncommon', evolvesFrom: 661, evolvesTo: 663, stage: 2, gen: 6 },
  { id: 663, name: 'Talonflame', types: ['fire', 'flying'], rarity: 'rare', evolvesFrom: 662, evolvesTo: null, stage: 3, gen: 6 },

  // Scatterbug line
  { id: 664, name: 'Scatterbug', types: ['bug'], rarity: 'common', evolvesFrom: null, evolvesTo: 665, stage: 1, gen: 6 },
  { id: 665, name: 'Spewpa', types: ['bug'], rarity: 'common', evolvesFrom: 664, evolvesTo: 666, stage: 2, gen: 6 },
  { id: 666, name: 'Vivillon', types: ['bug', 'flying'], rarity: 'uncommon', evolvesFrom: 665, evolvesTo: null, stage: 3, gen: 6 },

  // Litleo line
  { id: 667, name: 'Litleo', types: ['fire', 'normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 668, stage: 1, gen: 6 },
  { id: 668, name: 'Pyroar', types: ['fire', 'normal'], rarity: 'uncommon', evolvesFrom: 667, evolvesTo: null, stage: 2, gen: 6 },

  // Flabébé line
  { id: 669, name: 'Flabébé', types: ['fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 670, stage: 1, gen: 6 },
  { id: 670, name: 'Floette', types: ['fairy'], rarity: 'uncommon', evolvesFrom: 669, evolvesTo: 671, stage: 2, gen: 6 },
  { id: 671, name: 'Florges', types: ['fairy'], rarity: 'rare', evolvesFrom: 670, evolvesTo: null, stage: 3, gen: 6 },

  // Skiddo line
  { id: 672, name: 'Skiddo', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 673, stage: 1, gen: 6 },
  { id: 673, name: 'Gogoat', types: ['grass'], rarity: 'uncommon', evolvesFrom: 672, evolvesTo: null, stage: 2, gen: 6 },

  // Pancham line
  { id: 674, name: 'Pancham', types: ['fighting'], rarity: 'common', evolvesFrom: null, evolvesTo: 675, stage: 1, gen: 6 },
  { id: 675, name: 'Pangoro', types: ['fighting', 'dark'], rarity: 'uncommon', evolvesFrom: 674, evolvesTo: null, stage: 2, gen: 6 },

  // Furfrou
  { id: 676, name: 'Furfrou', types: ['normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 6 },

  // Espurr line
  { id: 677, name: 'Espurr', types: ['psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 678, stage: 1, gen: 6 },
  { id: 678, name: 'Meowstic', types: ['psychic'], rarity: 'uncommon', evolvesFrom: 677, evolvesTo: null, stage: 2, gen: 6 },

  // Honedge line
  { id: 679, name: 'Honedge', types: ['steel', 'ghost'], rarity: 'common', evolvesFrom: null, evolvesTo: 680, stage: 1, gen: 6 },
  { id: 680, name: 'Doublade', types: ['steel', 'ghost'], rarity: 'uncommon', evolvesFrom: 679, evolvesTo: 681, stage: 2, gen: 6 },
  { id: 681, name: 'Aegislash', types: ['steel', 'ghost'], rarity: 'epic', evolvesFrom: 680, evolvesTo: null, stage: 3, gen: 6 },

  // Spritzee line
  { id: 682, name: 'Spritzee', types: ['fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 683, stage: 1, gen: 6 },
  { id: 683, name: 'Aromatisse', types: ['fairy'], rarity: 'uncommon', evolvesFrom: 682, evolvesTo: null, stage: 2, gen: 6 },

  // Swirlix line
  { id: 684, name: 'Swirlix', types: ['fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 685, stage: 1, gen: 6 },
  { id: 685, name: 'Slurpuff', types: ['fairy'], rarity: 'uncommon', evolvesFrom: 684, evolvesTo: null, stage: 2, gen: 6 },

  // Inkay line
  { id: 686, name: 'Inkay', types: ['dark', 'psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 687, stage: 1, gen: 6 },
  { id: 687, name: 'Malamar', types: ['dark', 'psychic'], rarity: 'uncommon', evolvesFrom: 686, evolvesTo: null, stage: 2, gen: 6 },

  // Binacle line
  { id: 688, name: 'Binacle', types: ['rock', 'water'], rarity: 'common', evolvesFrom: null, evolvesTo: 689, stage: 1, gen: 6 },
  { id: 689, name: 'Barbaracle', types: ['rock', 'water'], rarity: 'uncommon', evolvesFrom: 688, evolvesTo: null, stage: 2, gen: 6 },

  // Skrelp line
  { id: 690, name: 'Skrelp', types: ['poison', 'water'], rarity: 'common', evolvesFrom: null, evolvesTo: 691, stage: 1, gen: 6 },
  { id: 691, name: 'Dragalge', types: ['poison', 'dragon'], rarity: 'rare', evolvesFrom: 690, evolvesTo: null, stage: 2, gen: 6 },

  // Clauncher line
  { id: 692, name: 'Clauncher', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 693, stage: 1, gen: 6 },
  { id: 693, name: 'Clawitzer', types: ['water'], rarity: 'uncommon', evolvesFrom: 692, evolvesTo: null, stage: 2, gen: 6 },

  // Helioptile line
  { id: 694, name: 'Helioptile', types: ['electric', 'normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 695, stage: 1, gen: 6 },
  { id: 695, name: 'Heliolisk', types: ['electric', 'normal'], rarity: 'uncommon', evolvesFrom: 694, evolvesTo: null, stage: 2, gen: 6 },

  // Tyrunt line
  { id: 696, name: 'Tyrunt', types: ['rock', 'dragon'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 697, stage: 1, gen: 6 },
  { id: 697, name: 'Tyrantrum', types: ['rock', 'dragon'], rarity: 'epic', evolvesFrom: 696, evolvesTo: null, stage: 2, gen: 6 },

  // Amaura line
  { id: 698, name: 'Amaura', types: ['rock', 'ice'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 699, stage: 1, gen: 6 },
  { id: 699, name: 'Aurorus', types: ['rock', 'ice'], rarity: 'rare', evolvesFrom: 698, evolvesTo: null, stage: 2, gen: 6 },

  // Sylveon (Eevee evolution)
  { id: 700, name: 'Sylveon', types: ['fairy'], rarity: 'rare', evolvesFrom: 133, evolvesTo: null, stage: 2, gen: 6 },

  // Hawlucha
  { id: 701, name: 'Hawlucha', types: ['fighting', 'flying'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 6 },

  // Dedenne
  { id: 702, name: 'Dedenne', types: ['electric', 'fairy'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 6 },

  // Carbink
  { id: 703, name: 'Carbink', types: ['rock', 'fairy'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 6 },

  // Goomy line
  { id: 704, name: 'Goomy', types: ['dragon'], rarity: 'common', evolvesFrom: null, evolvesTo: 705, stage: 1, gen: 6 },
  { id: 705, name: 'Sliggoo', types: ['dragon'], rarity: 'uncommon', evolvesFrom: 704, evolvesTo: 706, stage: 2, gen: 6 },
  { id: 706, name: 'Goodra', types: ['dragon'], rarity: 'epic', evolvesFrom: 705, evolvesTo: null, stage: 3, gen: 6 },

  // Klefki
  { id: 707, name: 'Klefki', types: ['steel', 'fairy'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 6 },

  // Phantump line
  { id: 708, name: 'Phantump', types: ['ghost', 'grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 709, stage: 1, gen: 6 },
  { id: 709, name: 'Trevenant', types: ['ghost', 'grass'], rarity: 'uncommon', evolvesFrom: 708, evolvesTo: null, stage: 2, gen: 6 },

  // Pumpkaboo line
  { id: 710, name: 'Pumpkaboo', types: ['ghost', 'grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 711, stage: 1, gen: 6 },
  { id: 711, name: 'Gourgeist', types: ['ghost', 'grass'], rarity: 'uncommon', evolvesFrom: 710, evolvesTo: null, stage: 2, gen: 6 },

  // Bergmite line
  { id: 712, name: 'Bergmite', types: ['ice'], rarity: 'common', evolvesFrom: null, evolvesTo: 713, stage: 1, gen: 6 },
  { id: 713, name: 'Avalugg', types: ['ice'], rarity: 'uncommon', evolvesFrom: 712, evolvesTo: null, stage: 2, gen: 6 },

  // Noibat line
  { id: 714, name: 'Noibat', types: ['flying', 'dragon'], rarity: 'common', evolvesFrom: null, evolvesTo: 715, stage: 1, gen: 6 },
  { id: 715, name: 'Noivern', types: ['flying', 'dragon'], rarity: 'rare', evolvesFrom: 714, evolvesTo: null, stage: 2, gen: 6 },

  // Aura trio
  { id: 716, name: 'Xerneas', types: ['fairy'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 6 },
  { id: 717, name: 'Yveltal', types: ['dark', 'flying'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 6 },
  { id: 718, name: 'Zygarde', types: ['dragon', 'ground'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 6 },

  // Mythicals
  { id: 719, name: 'Diancie', types: ['rock', 'fairy'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 6 },
  { id: 720, name: 'Hoopa', types: ['psychic', 'ghost'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 6 },
  { id: 721, name: 'Volcanion', types: ['fire', 'water'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 6 },

  // ============================================================
  // GENERATION 7 - Alola (#722-809)
  // ============================================================

  // Rowlet line
  { id: 722, name: 'Rowlet', types: ['grass', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 723, stage: 1, gen: 7 },
  { id: 723, name: 'Dartrix', types: ['grass', 'flying'], rarity: 'uncommon', evolvesFrom: 722, evolvesTo: 724, stage: 2, gen: 7 },
  { id: 724, name: 'Decidueye', types: ['grass', 'ghost'], rarity: 'rare', evolvesFrom: 723, evolvesTo: null, stage: 3, gen: 7 },

  // Litten line
  { id: 725, name: 'Litten', types: ['fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 726, stage: 1, gen: 7 },
  { id: 726, name: 'Torracat', types: ['fire'], rarity: 'uncommon', evolvesFrom: 725, evolvesTo: 727, stage: 2, gen: 7 },
  { id: 727, name: 'Incineroar', types: ['fire', 'dark'], rarity: 'epic', evolvesFrom: 726, evolvesTo: null, stage: 3, gen: 7 },

  // Popplio line
  { id: 728, name: 'Popplio', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 729, stage: 1, gen: 7 },
  { id: 729, name: 'Brionne', types: ['water'], rarity: 'uncommon', evolvesFrom: 728, evolvesTo: 730, stage: 2, gen: 7 },
  { id: 730, name: 'Primarina', types: ['water', 'fairy'], rarity: 'rare', evolvesFrom: 729, evolvesTo: null, stage: 3, gen: 7 },

  // Pikipek line
  { id: 731, name: 'Pikipek', types: ['normal', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 732, stage: 1, gen: 7 },
  { id: 732, name: 'Trumbeak', types: ['normal', 'flying'], rarity: 'uncommon', evolvesFrom: 731, evolvesTo: 733, stage: 2, gen: 7 },
  { id: 733, name: 'Toucannon', types: ['normal', 'flying'], rarity: 'rare', evolvesFrom: 732, evolvesTo: null, stage: 3, gen: 7 },

  // Yungoos line
  { id: 734, name: 'Yungoos', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 735, stage: 1, gen: 7 },
  { id: 735, name: 'Gumshoos', types: ['normal'], rarity: 'uncommon', evolvesFrom: 734, evolvesTo: null, stage: 2, gen: 7 },

  // Grubbin line
  { id: 736, name: 'Grubbin', types: ['bug'], rarity: 'common', evolvesFrom: null, evolvesTo: 737, stage: 1, gen: 7 },
  { id: 737, name: 'Charjabug', types: ['bug', 'electric'], rarity: 'uncommon', evolvesFrom: 736, evolvesTo: 738, stage: 2, gen: 7 },
  { id: 738, name: 'Vikavolt', types: ['bug', 'electric'], rarity: 'rare', evolvesFrom: 737, evolvesTo: null, stage: 3, gen: 7 },

  // Crabrawler line
  { id: 739, name: 'Crabrawler', types: ['fighting'], rarity: 'common', evolvesFrom: null, evolvesTo: 740, stage: 1, gen: 7 },
  { id: 740, name: 'Crabominable', types: ['fighting', 'ice'], rarity: 'uncommon', evolvesFrom: 739, evolvesTo: null, stage: 2, gen: 7 },

  // Oricorio
  { id: 741, name: 'Oricorio', types: ['fire', 'flying'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Cutiefly line
  { id: 742, name: 'Cutiefly', types: ['bug', 'fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 743, stage: 1, gen: 7 },
  { id: 743, name: 'Ribombee', types: ['bug', 'fairy'], rarity: 'uncommon', evolvesFrom: 742, evolvesTo: null, stage: 2, gen: 7 },

  // Rockruff line
  { id: 744, name: 'Rockruff', types: ['rock'], rarity: 'common', evolvesFrom: null, evolvesTo: 745, stage: 1, gen: 7 },
  { id: 745, name: 'Lycanroc', types: ['rock'], rarity: 'uncommon', evolvesFrom: 744, evolvesTo: null, stage: 2, gen: 7 },

  // Wishiwashi
  { id: 746, name: 'Wishiwashi', types: ['water'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Mareanie line
  { id: 747, name: 'Mareanie', types: ['poison', 'water'], rarity: 'common', evolvesFrom: null, evolvesTo: 748, stage: 1, gen: 7 },
  { id: 748, name: 'Toxapex', types: ['poison', 'water'], rarity: 'rare', evolvesFrom: 747, evolvesTo: null, stage: 2, gen: 7 },

  // Mudbray line
  { id: 749, name: 'Mudbray', types: ['ground'], rarity: 'common', evolvesFrom: null, evolvesTo: 750, stage: 1, gen: 7 },
  { id: 750, name: 'Mudsdale', types: ['ground'], rarity: 'uncommon', evolvesFrom: 749, evolvesTo: null, stage: 2, gen: 7 },

  // Dewpider line
  { id: 751, name: 'Dewpider', types: ['water', 'bug'], rarity: 'common', evolvesFrom: null, evolvesTo: 752, stage: 1, gen: 7 },
  { id: 752, name: 'Araquanid', types: ['water', 'bug'], rarity: 'uncommon', evolvesFrom: 751, evolvesTo: null, stage: 2, gen: 7 },

  // Fomantis line
  { id: 753, name: 'Fomantis', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 754, stage: 1, gen: 7 },
  { id: 754, name: 'Lurantis', types: ['grass'], rarity: 'uncommon', evolvesFrom: 753, evolvesTo: null, stage: 2, gen: 7 },

  // Morelull line
  { id: 755, name: 'Morelull', types: ['grass', 'fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 756, stage: 1, gen: 7 },
  { id: 756, name: 'Shiinotic', types: ['grass', 'fairy'], rarity: 'uncommon', evolvesFrom: 755, evolvesTo: null, stage: 2, gen: 7 },

  // Salandit line
  { id: 757, name: 'Salandit', types: ['poison', 'fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 758, stage: 1, gen: 7 },
  { id: 758, name: 'Salazzle', types: ['poison', 'fire'], rarity: 'uncommon', evolvesFrom: 757, evolvesTo: null, stage: 2, gen: 7 },

  // Stufful line
  { id: 759, name: 'Stufful', types: ['normal', 'fighting'], rarity: 'common', evolvesFrom: null, evolvesTo: 760, stage: 1, gen: 7 },
  { id: 760, name: 'Bewear', types: ['normal', 'fighting'], rarity: 'uncommon', evolvesFrom: 759, evolvesTo: null, stage: 2, gen: 7 },

  // Bounsweet line
  { id: 761, name: 'Bounsweet', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 762, stage: 1, gen: 7 },
  { id: 762, name: 'Steenee', types: ['grass'], rarity: 'uncommon', evolvesFrom: 761, evolvesTo: 763, stage: 2, gen: 7 },
  { id: 763, name: 'Tsareena', types: ['grass'], rarity: 'rare', evolvesFrom: 762, evolvesTo: null, stage: 3, gen: 7 },

  // Comfey
  { id: 764, name: 'Comfey', types: ['fairy'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Oranguru & Passimian
  { id: 765, name: 'Oranguru', types: ['normal', 'psychic'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },
  { id: 766, name: 'Passimian', types: ['fighting'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Wimpod line
  { id: 767, name: 'Wimpod', types: ['bug', 'water'], rarity: 'common', evolvesFrom: null, evolvesTo: 768, stage: 1, gen: 7 },
  { id: 768, name: 'Golisopod', types: ['bug', 'water'], rarity: 'epic', evolvesFrom: 767, evolvesTo: null, stage: 2, gen: 7 },

  // Sandygast line
  { id: 769, name: 'Sandygast', types: ['ghost', 'ground'], rarity: 'common', evolvesFrom: null, evolvesTo: 770, stage: 1, gen: 7 },
  { id: 770, name: 'Palossand', types: ['ghost', 'ground'], rarity: 'uncommon', evolvesFrom: 769, evolvesTo: null, stage: 2, gen: 7 },

  // Pyukumuku
  { id: 771, name: 'Pyukumuku', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Type: Null line
  { id: 772, name: 'Type: Null', types: ['normal'], rarity: 'rare', evolvesFrom: null, evolvesTo: 773, stage: 1, gen: 7 },
  { id: 773, name: 'Silvally', types: ['normal'], rarity: 'epic', evolvesFrom: 772, evolvesTo: null, stage: 2, gen: 7 },

  // Minior
  { id: 774, name: 'Minior', types: ['rock', 'flying'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Komala
  { id: 775, name: 'Komala', types: ['normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Turtonator
  { id: 776, name: 'Turtonator', types: ['fire', 'dragon'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Togedemaru
  { id: 777, name: 'Togedemaru', types: ['electric', 'steel'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Mimikyu
  { id: 778, name: 'Mimikyu', types: ['ghost', 'fairy'], rarity: 'epic', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Bruxish
  { id: 779, name: 'Bruxish', types: ['water', 'psychic'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Drampa
  { id: 780, name: 'Drampa', types: ['normal', 'dragon'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Dhelmise
  { id: 781, name: 'Dhelmise', types: ['ghost', 'grass'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Jangmo-o line
  { id: 782, name: 'Jangmo-o', types: ['dragon'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 783, stage: 1, gen: 7 },
  { id: 783, name: 'Hakamo-o', types: ['dragon', 'fighting'], rarity: 'rare', evolvesFrom: 782, evolvesTo: 784, stage: 2, gen: 7 },
  { id: 784, name: 'Kommo-o', types: ['dragon', 'fighting'], rarity: 'epic', evolvesFrom: 783, evolvesTo: null, stage: 3, gen: 7 },

  // Tapu guardians
  { id: 785, name: 'Tapu Koko', types: ['electric', 'fairy'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },
  { id: 786, name: 'Tapu Lele', types: ['psychic', 'fairy'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },
  { id: 787, name: 'Tapu Bulu', types: ['grass', 'fairy'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },
  { id: 788, name: 'Tapu Fini', types: ['water', 'fairy'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Cosmog line
  { id: 789, name: 'Cosmog', types: ['psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 790, stage: 1, gen: 7 },
  { id: 790, name: 'Cosmoem', types: ['psychic'], rarity: 'uncommon', evolvesFrom: 789, evolvesTo: null, stage: 2, gen: 7 },

  // Solgaleo & Lunala
  { id: 791, name: 'Solgaleo', types: ['psychic', 'steel'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },
  { id: 792, name: 'Lunala', types: ['psychic', 'ghost'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Ultra Beasts
  { id: 793, name: 'Nihilego', types: ['rock', 'poison'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },
  { id: 794, name: 'Buzzwole', types: ['bug', 'fighting'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },
  { id: 795, name: 'Pheromosa', types: ['bug', 'fighting'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },
  { id: 796, name: 'Xurkitree', types: ['electric'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },
  { id: 797, name: 'Celesteela', types: ['steel', 'flying'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },
  { id: 798, name: 'Kartana', types: ['grass', 'steel'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },
  { id: 799, name: 'Guzzlord', types: ['dark', 'dragon'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Necrozma
  { id: 800, name: 'Necrozma', types: ['psychic'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Mythicals
  { id: 801, name: 'Magearna', types: ['steel', 'fairy'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },
  { id: 802, name: 'Marshadow', types: ['fighting', 'ghost'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Poipole line
  { id: 803, name: 'Poipole', types: ['poison'], rarity: 'rare', evolvesFrom: null, evolvesTo: 804, stage: 1, gen: 7 },
  { id: 804, name: 'Naganadel', types: ['poison', 'dragon'], rarity: 'legendary', evolvesFrom: 803, evolvesTo: null, stage: 2, gen: 7 },

  // More Ultra Beasts
  { id: 805, name: 'Stakataka', types: ['rock', 'steel'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },
  { id: 806, name: 'Blacephalon', types: ['fire', 'ghost'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Zeraora
  { id: 807, name: 'Zeraora', types: ['electric'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 7 },

  // Meltan line
  { id: 808, name: 'Meltan', types: ['steel'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: 809, stage: 1, gen: 7 },
  { id: 809, name: 'Melmetal', types: ['steel'], rarity: 'legendary', evolvesFrom: 808, evolvesTo: null, stage: 2, gen: 7 },

  // ============================================================
  // GENERATION 8 - Galar & Hisui (#810-905)
  // ============================================================

  // Grookey line
  { id: 810, name: 'Grookey', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 811, stage: 1, gen: 8 },
  { id: 811, name: 'Thwackey', types: ['grass'], rarity: 'uncommon', evolvesFrom: 810, evolvesTo: 812, stage: 2, gen: 8 },
  { id: 812, name: 'Rillaboom', types: ['grass'], rarity: 'epic', evolvesFrom: 811, evolvesTo: null, stage: 3, gen: 8 },

  // Scorbunny line
  { id: 813, name: 'Scorbunny', types: ['fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 814, stage: 1, gen: 8 },
  { id: 814, name: 'Raboot', types: ['fire'], rarity: 'uncommon', evolvesFrom: 813, evolvesTo: 815, stage: 2, gen: 8 },
  { id: 815, name: 'Cinderace', types: ['fire'], rarity: 'epic', evolvesFrom: 814, evolvesTo: null, stage: 3, gen: 8 },

  // Sobble line
  { id: 816, name: 'Sobble', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 817, stage: 1, gen: 8 },
  { id: 817, name: 'Drizzile', types: ['water'], rarity: 'uncommon', evolvesFrom: 816, evolvesTo: 818, stage: 2, gen: 8 },
  { id: 818, name: 'Inteleon', types: ['water'], rarity: 'rare', evolvesFrom: 817, evolvesTo: null, stage: 3, gen: 8 },

  // Skwovet line
  { id: 819, name: 'Skwovet', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 820, stage: 1, gen: 8 },
  { id: 820, name: 'Greedent', types: ['normal'], rarity: 'uncommon', evolvesFrom: 819, evolvesTo: null, stage: 2, gen: 8 },

  // Rookidee line
  { id: 821, name: 'Rookidee', types: ['flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 822, stage: 1, gen: 8 },
  { id: 822, name: 'Corvisquire', types: ['flying'], rarity: 'uncommon', evolvesFrom: 821, evolvesTo: 823, stage: 2, gen: 8 },
  { id: 823, name: 'Corviknight', types: ['flying', 'steel'], rarity: 'rare', evolvesFrom: 822, evolvesTo: null, stage: 3, gen: 8 },

  // Blipbug line
  { id: 824, name: 'Blipbug', types: ['bug'], rarity: 'common', evolvesFrom: null, evolvesTo: 825, stage: 1, gen: 8 },
  { id: 825, name: 'Dottler', types: ['bug', 'psychic'], rarity: 'uncommon', evolvesFrom: 824, evolvesTo: 826, stage: 2, gen: 8 },
  { id: 826, name: 'Orbeetle', types: ['bug', 'psychic'], rarity: 'rare', evolvesFrom: 825, evolvesTo: null, stage: 3, gen: 8 },

  // Nickit line
  { id: 827, name: 'Nickit', types: ['dark'], rarity: 'common', evolvesFrom: null, evolvesTo: 828, stage: 1, gen: 8 },
  { id: 828, name: 'Thievul', types: ['dark'], rarity: 'uncommon', evolvesFrom: 827, evolvesTo: null, stage: 2, gen: 8 },

  // Gossifleur line
  { id: 829, name: 'Gossifleur', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 830, stage: 1, gen: 8 },
  { id: 830, name: 'Eldegoss', types: ['grass'], rarity: 'uncommon', evolvesFrom: 829, evolvesTo: null, stage: 2, gen: 8 },

  // Wooloo line
  { id: 831, name: 'Wooloo', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 832, stage: 1, gen: 8 },
  { id: 832, name: 'Dubwool', types: ['normal'], rarity: 'uncommon', evolvesFrom: 831, evolvesTo: null, stage: 2, gen: 8 },

  // Chewtle line
  { id: 833, name: 'Chewtle', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 834, stage: 1, gen: 8 },
  { id: 834, name: 'Drednaw', types: ['water', 'rock'], rarity: 'uncommon', evolvesFrom: 833, evolvesTo: null, stage: 2, gen: 8 },

  // Yamper line
  { id: 835, name: 'Yamper', types: ['electric'], rarity: 'common', evolvesFrom: null, evolvesTo: 836, stage: 1, gen: 8 },
  { id: 836, name: 'Boltund', types: ['electric'], rarity: 'uncommon', evolvesFrom: 835, evolvesTo: null, stage: 2, gen: 8 },

  // Rolycoly line
  { id: 837, name: 'Rolycoly', types: ['rock'], rarity: 'common', evolvesFrom: null, evolvesTo: 838, stage: 1, gen: 8 },
  { id: 838, name: 'Carkol', types: ['rock', 'fire'], rarity: 'uncommon', evolvesFrom: 837, evolvesTo: 839, stage: 2, gen: 8 },
  { id: 839, name: 'Coalossal', types: ['rock', 'fire'], rarity: 'rare', evolvesFrom: 838, evolvesTo: null, stage: 3, gen: 8 },

  // Applin line
  { id: 840, name: 'Applin', types: ['grass', 'dragon'], rarity: 'common', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 841, name: 'Flapple', types: ['grass', 'dragon'], rarity: 'uncommon', evolvesFrom: 840, evolvesTo: null, stage: 2, gen: 8 },
  { id: 842, name: 'Appletun', types: ['grass', 'dragon'], rarity: 'uncommon', evolvesFrom: 840, evolvesTo: null, stage: 2, gen: 8 },

  // Silicobra line
  { id: 843, name: 'Silicobra', types: ['ground'], rarity: 'common', evolvesFrom: null, evolvesTo: 844, stage: 1, gen: 8 },
  { id: 844, name: 'Sandaconda', types: ['ground'], rarity: 'uncommon', evolvesFrom: 843, evolvesTo: null, stage: 2, gen: 8 },

  // Cramorant
  { id: 845, name: 'Cramorant', types: ['flying', 'water'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },

  // Arrokuda line
  { id: 846, name: 'Arrokuda', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 847, stage: 1, gen: 8 },
  { id: 847, name: 'Barraskewda', types: ['water'], rarity: 'uncommon', evolvesFrom: 846, evolvesTo: null, stage: 2, gen: 8 },

  // Toxel line
  { id: 848, name: 'Toxel', types: ['electric', 'poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 849, stage: 1, gen: 8 },
  { id: 849, name: 'Toxtricity', types: ['electric', 'poison'], rarity: 'rare', evolvesFrom: 848, evolvesTo: null, stage: 2, gen: 8 },

  // Sizzlipede line
  { id: 850, name: 'Sizzlipede', types: ['fire', 'bug'], rarity: 'common', evolvesFrom: null, evolvesTo: 851, stage: 1, gen: 8 },
  { id: 851, name: 'Centiskorch', types: ['fire', 'bug'], rarity: 'uncommon', evolvesFrom: 850, evolvesTo: null, stage: 2, gen: 8 },

  // Clobbopus line
  { id: 852, name: 'Clobbopus', types: ['fighting'], rarity: 'common', evolvesFrom: null, evolvesTo: 853, stage: 1, gen: 8 },
  { id: 853, name: 'Grapploct', types: ['fighting'], rarity: 'uncommon', evolvesFrom: 852, evolvesTo: null, stage: 2, gen: 8 },

  // Sinistea line
  { id: 854, name: 'Sinistea', types: ['ghost'], rarity: 'common', evolvesFrom: null, evolvesTo: 855, stage: 1, gen: 8 },
  { id: 855, name: 'Polteageist', types: ['ghost'], rarity: 'uncommon', evolvesFrom: 854, evolvesTo: null, stage: 2, gen: 8 },

  // Hatenna line
  { id: 856, name: 'Hatenna', types: ['psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 857, stage: 1, gen: 8 },
  { id: 857, name: 'Hattrem', types: ['psychic'], rarity: 'uncommon', evolvesFrom: 856, evolvesTo: 858, stage: 2, gen: 8 },
  { id: 858, name: 'Hatterene', types: ['psychic', 'fairy'], rarity: 'epic', evolvesFrom: 857, evolvesTo: null, stage: 3, gen: 8 },

  // Impidimp line
  { id: 859, name: 'Impidimp', types: ['dark', 'fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 860, stage: 1, gen: 8 },
  { id: 860, name: 'Morgrem', types: ['dark', 'fairy'], rarity: 'uncommon', evolvesFrom: 859, evolvesTo: 861, stage: 2, gen: 8 },
  { id: 861, name: 'Grimmsnarl', types: ['dark', 'fairy'], rarity: 'epic', evolvesFrom: 860, evolvesTo: null, stage: 3, gen: 8 },

  // Galarian evolutions (standalone in gacha)
  { id: 862, name: 'Obstagoon', types: ['dark', 'normal'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 863, name: 'Perrserker', types: ['steel'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 864, name: 'Cursola', types: ['ghost'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 865, name: "Sirfetch'd", types: ['fighting'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 866, name: 'Mr. Rime', types: ['ice', 'psychic'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 867, name: 'Runerigus', types: ['ground', 'ghost'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },

  // Milcery line
  { id: 868, name: 'Milcery', types: ['fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 869, stage: 1, gen: 8 },
  { id: 869, name: 'Alcremie', types: ['fairy'], rarity: 'uncommon', evolvesFrom: 868, evolvesTo: null, stage: 2, gen: 8 },

  // Falinks
  { id: 870, name: 'Falinks', types: ['fighting'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },

  // Pincurchin
  { id: 871, name: 'Pincurchin', types: ['electric'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },

  // Snom line
  { id: 872, name: 'Snom', types: ['ice', 'bug'], rarity: 'common', evolvesFrom: null, evolvesTo: 873, stage: 1, gen: 8 },
  { id: 873, name: 'Frosmoth', types: ['ice', 'bug'], rarity: 'rare', evolvesFrom: 872, evolvesTo: null, stage: 2, gen: 8 },

  // Stonjourner
  { id: 874, name: 'Stonjourner', types: ['rock'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },

  // Eiscue
  { id: 875, name: 'Eiscue', types: ['ice'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },

  // Indeedee
  { id: 876, name: 'Indeedee', types: ['psychic', 'normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },

  // Morpeko
  { id: 877, name: 'Morpeko', types: ['electric', 'dark'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },

  // Cufant line
  { id: 878, name: 'Cufant', types: ['steel'], rarity: 'common', evolvesFrom: null, evolvesTo: 879, stage: 1, gen: 8 },
  { id: 879, name: 'Copperajah', types: ['steel'], rarity: 'rare', evolvesFrom: 878, evolvesTo: null, stage: 2, gen: 8 },

  // Fossil Pokemon
  { id: 880, name: 'Dracozolt', types: ['electric', 'dragon'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 881, name: 'Arctozolt', types: ['electric', 'ice'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 882, name: 'Dracovish', types: ['water', 'dragon'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 883, name: 'Arctovish', types: ['water', 'ice'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },

  // Duraludon
  { id: 884, name: 'Duraludon', types: ['steel', 'dragon'], rarity: 'epic', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },

  // Dreepy line
  { id: 885, name: 'Dreepy', types: ['dragon', 'ghost'], rarity: 'common', evolvesFrom: null, evolvesTo: 886, stage: 1, gen: 8 },
  { id: 886, name: 'Drakloak', types: ['dragon', 'ghost'], rarity: 'uncommon', evolvesFrom: 885, evolvesTo: 887, stage: 2, gen: 8 },
  { id: 887, name: 'Dragapult', types: ['dragon', 'ghost'], rarity: 'epic', evolvesFrom: 886, evolvesTo: null, stage: 3, gen: 8 },

  // Box legendaries
  { id: 888, name: 'Zacian', types: ['fairy', 'steel'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 889, name: 'Zamazenta', types: ['fighting', 'steel'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 890, name: 'Eternatus', types: ['poison', 'dragon'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },

  // Kubfu line
  { id: 891, name: 'Kubfu', types: ['fighting'], rarity: 'rare', evolvesFrom: null, evolvesTo: 892, stage: 1, gen: 8 },
  { id: 892, name: 'Urshifu', types: ['fighting', 'dark'], rarity: 'legendary', evolvesFrom: 891, evolvesTo: null, stage: 2, gen: 8 },

  // Zarude
  { id: 893, name: 'Zarude', types: ['dark'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },

  // Crown Tundra legendaries
  { id: 894, name: 'Regieleki', types: ['electric'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 895, name: 'Regidrago', types: ['dragon'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 896, name: 'Glastrier', types: ['ice'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 897, name: 'Spectrier', types: ['ghost'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 898, name: 'Calyrex', types: ['psychic', 'grass'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },

  // Hisui Pokemon
  { id: 899, name: 'Wyrdeer', types: ['normal', 'psychic'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 900, name: 'Kleavor', types: ['bug', 'rock'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 901, name: 'Ursaluna', types: ['ground', 'normal'], rarity: 'epic', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 902, name: 'Basculegion', types: ['water', 'ghost'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 903, name: 'Sneasler', types: ['fighting', 'poison'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 904, name: 'Overqwil', types: ['dark', 'poison'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },
  { id: 905, name: 'Enamorus', types: ['fairy', 'flying'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 8 },

  // ============================================================
  // GENERATION 9 - Paldea (#906-1025)
  // ============================================================

  // Sprigatito line
  { id: 906, name: 'Sprigatito', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 907, stage: 1, gen: 9 },
  { id: 907, name: 'Floragato', types: ['grass'], rarity: 'uncommon', evolvesFrom: 906, evolvesTo: 908, stage: 2, gen: 9 },
  { id: 908, name: 'Meowscarada', types: ['grass', 'dark'], rarity: 'epic', evolvesFrom: 907, evolvesTo: null, stage: 3, gen: 9 },

  // Fuecoco line
  { id: 909, name: 'Fuecoco', types: ['fire'], rarity: 'common', evolvesFrom: null, evolvesTo: 910, stage: 1, gen: 9 },
  { id: 910, name: 'Crocalor', types: ['fire'], rarity: 'uncommon', evolvesFrom: 909, evolvesTo: 911, stage: 2, gen: 9 },
  { id: 911, name: 'Skeledirge', types: ['fire', 'ghost'], rarity: 'epic', evolvesFrom: 910, evolvesTo: null, stage: 3, gen: 9 },

  // Quaxly line
  { id: 912, name: 'Quaxly', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 913, stage: 1, gen: 9 },
  { id: 913, name: 'Quaxwell', types: ['water'], rarity: 'uncommon', evolvesFrom: 912, evolvesTo: 914, stage: 2, gen: 9 },
  { id: 914, name: 'Quaquaval', types: ['water', 'fighting'], rarity: 'epic', evolvesFrom: 913, evolvesTo: null, stage: 3, gen: 9 },

  // Lechonk line
  { id: 915, name: 'Lechonk', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 916, stage: 1, gen: 9 },
  { id: 916, name: 'Oinkologne', types: ['normal'], rarity: 'uncommon', evolvesFrom: 915, evolvesTo: null, stage: 2, gen: 9 },

  // Tarountula line
  { id: 917, name: 'Tarountula', types: ['bug'], rarity: 'common', evolvesFrom: null, evolvesTo: 918, stage: 1, gen: 9 },
  { id: 918, name: 'Spidops', types: ['bug'], rarity: 'uncommon', evolvesFrom: 917, evolvesTo: null, stage: 2, gen: 9 },

  // Nymble line
  { id: 919, name: 'Nymble', types: ['bug'], rarity: 'common', evolvesFrom: null, evolvesTo: 920, stage: 1, gen: 9 },
  { id: 920, name: 'Lokix', types: ['bug', 'dark'], rarity: 'uncommon', evolvesFrom: 919, evolvesTo: null, stage: 2, gen: 9 },

  // Pawmi line
  { id: 921, name: 'Pawmi', types: ['electric'], rarity: 'common', evolvesFrom: null, evolvesTo: 922, stage: 1, gen: 9 },
  { id: 922, name: 'Pawmo', types: ['electric', 'fighting'], rarity: 'uncommon', evolvesFrom: 921, evolvesTo: 923, stage: 2, gen: 9 },
  { id: 923, name: 'Pawmot', types: ['electric', 'fighting'], rarity: 'rare', evolvesFrom: 922, evolvesTo: null, stage: 3, gen: 9 },

  // Tandemaus line
  { id: 924, name: 'Tandemaus', types: ['normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 925, stage: 1, gen: 9 },
  { id: 925, name: 'Maushold', types: ['normal'], rarity: 'uncommon', evolvesFrom: 924, evolvesTo: null, stage: 2, gen: 9 },

  // Fidough line
  { id: 926, name: 'Fidough', types: ['fairy'], rarity: 'common', evolvesFrom: null, evolvesTo: 927, stage: 1, gen: 9 },
  { id: 927, name: 'Dachsbun', types: ['fairy'], rarity: 'uncommon', evolvesFrom: 926, evolvesTo: null, stage: 2, gen: 9 },

  // Smoliv line
  { id: 928, name: 'Smoliv', types: ['grass', 'normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 929, stage: 1, gen: 9 },
  { id: 929, name: 'Dolliv', types: ['grass', 'normal'], rarity: 'uncommon', evolvesFrom: 928, evolvesTo: 930, stage: 2, gen: 9 },
  { id: 930, name: 'Arboliva', types: ['grass', 'normal'], rarity: 'rare', evolvesFrom: 929, evolvesTo: null, stage: 3, gen: 9 },

  // Squawkabilly
  { id: 931, name: 'Squawkabilly', types: ['normal', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },

  // Nacli line
  { id: 932, name: 'Nacli', types: ['rock'], rarity: 'common', evolvesFrom: null, evolvesTo: 933, stage: 1, gen: 9 },
  { id: 933, name: 'Naclstack', types: ['rock'], rarity: 'uncommon', evolvesFrom: 932, evolvesTo: 934, stage: 2, gen: 9 },
  { id: 934, name: 'Garganacl', types: ['rock'], rarity: 'rare', evolvesFrom: 933, evolvesTo: null, stage: 3, gen: 9 },

  // Charcadet line
  { id: 935, name: 'Charcadet', types: ['fire'], rarity: 'common', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 936, name: 'Armarouge', types: ['fire', 'psychic'], rarity: 'rare', evolvesFrom: 935, evolvesTo: null, stage: 2, gen: 9 },
  { id: 937, name: 'Ceruledge', types: ['fire', 'ghost'], rarity: 'rare', evolvesFrom: 935, evolvesTo: null, stage: 2, gen: 9 },

  // Tadbulb line
  { id: 938, name: 'Tadbulb', types: ['electric'], rarity: 'common', evolvesFrom: null, evolvesTo: 939, stage: 1, gen: 9 },
  { id: 939, name: 'Bellibolt', types: ['electric'], rarity: 'uncommon', evolvesFrom: 938, evolvesTo: null, stage: 2, gen: 9 },

  // Wattrel line
  { id: 940, name: 'Wattrel', types: ['electric', 'flying'], rarity: 'common', evolvesFrom: null, evolvesTo: 941, stage: 1, gen: 9 },
  { id: 941, name: 'Kilowattrel', types: ['electric', 'flying'], rarity: 'uncommon', evolvesFrom: 940, evolvesTo: null, stage: 2, gen: 9 },

  // Maschiff line
  { id: 942, name: 'Maschiff', types: ['dark'], rarity: 'common', evolvesFrom: null, evolvesTo: 943, stage: 1, gen: 9 },
  { id: 943, name: 'Mabosstiff', types: ['dark'], rarity: 'uncommon', evolvesFrom: 942, evolvesTo: null, stage: 2, gen: 9 },

  // Shroodle line
  { id: 944, name: 'Shroodle', types: ['poison', 'normal'], rarity: 'common', evolvesFrom: null, evolvesTo: 945, stage: 1, gen: 9 },
  { id: 945, name: 'Grafaiai', types: ['poison', 'normal'], rarity: 'uncommon', evolvesFrom: 944, evolvesTo: null, stage: 2, gen: 9 },

  // Bramblin line
  { id: 946, name: 'Bramblin', types: ['grass', 'ghost'], rarity: 'common', evolvesFrom: null, evolvesTo: 947, stage: 1, gen: 9 },
  { id: 947, name: 'Brambleghast', types: ['grass', 'ghost'], rarity: 'uncommon', evolvesFrom: 946, evolvesTo: null, stage: 2, gen: 9 },

  // Toedscool line
  { id: 948, name: 'Toedscool', types: ['ground', 'grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 949, stage: 1, gen: 9 },
  { id: 949, name: 'Toedscruel', types: ['ground', 'grass'], rarity: 'uncommon', evolvesFrom: 948, evolvesTo: null, stage: 2, gen: 9 },

  // Klawf
  { id: 950, name: 'Klawf', types: ['rock'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },

  // Capsakid line
  { id: 951, name: 'Capsakid', types: ['grass'], rarity: 'common', evolvesFrom: null, evolvesTo: 952, stage: 1, gen: 9 },
  { id: 952, name: 'Scovillain', types: ['grass', 'fire'], rarity: 'uncommon', evolvesFrom: 951, evolvesTo: null, stage: 2, gen: 9 },

  // Rellor line
  { id: 953, name: 'Rellor', types: ['bug'], rarity: 'common', evolvesFrom: null, evolvesTo: 954, stage: 1, gen: 9 },
  { id: 954, name: 'Rabsca', types: ['bug', 'psychic'], rarity: 'uncommon', evolvesFrom: 953, evolvesTo: null, stage: 2, gen: 9 },

  // Flittle line
  { id: 955, name: 'Flittle', types: ['psychic'], rarity: 'common', evolvesFrom: null, evolvesTo: 956, stage: 1, gen: 9 },
  { id: 956, name: 'Espathra', types: ['psychic'], rarity: 'uncommon', evolvesFrom: 955, evolvesTo: null, stage: 2, gen: 9 },

  // Tinkatink line
  { id: 957, name: 'Tinkatink', types: ['fairy', 'steel'], rarity: 'common', evolvesFrom: null, evolvesTo: 958, stage: 1, gen: 9 },
  { id: 958, name: 'Tinkatuff', types: ['fairy', 'steel'], rarity: 'uncommon', evolvesFrom: 957, evolvesTo: 959, stage: 2, gen: 9 },
  { id: 959, name: 'Tinkaton', types: ['fairy', 'steel'], rarity: 'rare', evolvesFrom: 958, evolvesTo: null, stage: 3, gen: 9 },

  // Wiglett line
  { id: 960, name: 'Wiglett', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 961, stage: 1, gen: 9 },
  { id: 961, name: 'Wugtrio', types: ['water'], rarity: 'uncommon', evolvesFrom: 960, evolvesTo: null, stage: 2, gen: 9 },

  // Bombirdier
  { id: 962, name: 'Bombirdier', types: ['flying', 'dark'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },

  // Finizen line
  { id: 963, name: 'Finizen', types: ['water'], rarity: 'common', evolvesFrom: null, evolvesTo: 964, stage: 1, gen: 9 },
  { id: 964, name: 'Palafin', types: ['water'], rarity: 'rare', evolvesFrom: 963, evolvesTo: null, stage: 2, gen: 9 },

  // Varoom line
  { id: 965, name: 'Varoom', types: ['steel', 'poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 966, stage: 1, gen: 9 },
  { id: 966, name: 'Revavroom', types: ['steel', 'poison'], rarity: 'uncommon', evolvesFrom: 965, evolvesTo: null, stage: 2, gen: 9 },

  // Cyclizar
  { id: 967, name: 'Cyclizar', types: ['dragon', 'normal'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },

  // Orthworm
  { id: 968, name: 'Orthworm', types: ['steel'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },

  // Glimmet line
  { id: 969, name: 'Glimmet', types: ['rock', 'poison'], rarity: 'common', evolvesFrom: null, evolvesTo: 970, stage: 1, gen: 9 },
  { id: 970, name: 'Glimmora', types: ['rock', 'poison'], rarity: 'rare', evolvesFrom: 969, evolvesTo: null, stage: 2, gen: 9 },

  // Greavard line
  { id: 971, name: 'Greavard', types: ['ghost'], rarity: 'common', evolvesFrom: null, evolvesTo: 972, stage: 1, gen: 9 },
  { id: 972, name: 'Houndstone', types: ['ghost'], rarity: 'uncommon', evolvesFrom: 971, evolvesTo: null, stage: 2, gen: 9 },

  // Flamigo
  { id: 973, name: 'Flamigo', types: ['flying', 'fighting'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },

  // Cetoddle line
  { id: 974, name: 'Cetoddle', types: ['ice'], rarity: 'common', evolvesFrom: null, evolvesTo: 975, stage: 1, gen: 9 },
  { id: 975, name: 'Cetitan', types: ['ice'], rarity: 'uncommon', evolvesFrom: 974, evolvesTo: null, stage: 2, gen: 9 },

  // Veluza
  { id: 976, name: 'Veluza', types: ['water', 'psychic'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },

  // Dondozo
  { id: 977, name: 'Dondozo', types: ['water'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },

  // Tatsugiri
  { id: 978, name: 'Tatsugiri', types: ['dragon', 'water'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },

  // Cross-gen evolutions
  { id: 979, name: 'Annihilape', types: ['fighting', 'ghost'], rarity: 'epic', evolvesFrom: 57, evolvesTo: null, stage: 3, gen: 9 },
  { id: 980, name: 'Clodsire', types: ['poison', 'ground'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 981, name: 'Farigiraf', types: ['normal', 'psychic'], rarity: 'rare', evolvesFrom: 203, evolvesTo: null, stage: 2, gen: 9 },
  { id: 982, name: 'Dudunsparce', types: ['normal'], rarity: 'uncommon', evolvesFrom: 206, evolvesTo: null, stage: 2, gen: 9 },
  { id: 983, name: 'Kingambit', types: ['dark', 'steel'], rarity: 'epic', evolvesFrom: 625, evolvesTo: null, stage: 3, gen: 9 },

  // Paradox Pokemon - Ancient
  { id: 984, name: 'Great Tusk', types: ['ground', 'fighting'], rarity: 'epic', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 985, name: 'Scream Tail', types: ['fairy', 'psychic'], rarity: 'epic', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 986, name: 'Brute Bonnet', types: ['grass', 'dark'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 987, name: 'Flutter Mane', types: ['ghost', 'fairy'], rarity: 'epic', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 988, name: 'Slither Wing', types: ['bug', 'fighting'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 989, name: 'Sandy Shocks', types: ['electric', 'ground'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },

  // Paradox Pokemon - Future
  { id: 990, name: 'Iron Treads', types: ['ground', 'steel'], rarity: 'epic', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 991, name: 'Iron Bundle', types: ['ice', 'water'], rarity: 'epic', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 992, name: 'Iron Hands', types: ['fighting', 'electric'], rarity: 'epic', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 993, name: 'Iron Jugulis', types: ['dark', 'flying'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 994, name: 'Iron Moth', types: ['fire', 'poison'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 995, name: 'Iron Thorns', types: ['rock', 'electric'], rarity: 'rare', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },

  // Frigibax line
  { id: 996, name: 'Frigibax', types: ['dragon', 'ice'], rarity: 'common', evolvesFrom: null, evolvesTo: 997, stage: 1, gen: 9 },
  { id: 997, name: 'Arctibax', types: ['dragon', 'ice'], rarity: 'uncommon', evolvesFrom: 996, evolvesTo: 998, stage: 2, gen: 9 },
  { id: 998, name: 'Baxcalibur', types: ['dragon', 'ice'], rarity: 'epic', evolvesFrom: 997, evolvesTo: null, stage: 3, gen: 9 },

  // Gimmighoul line
  { id: 999, name: 'Gimmighoul', types: ['ghost'], rarity: 'common', evolvesFrom: null, evolvesTo: 1000, stage: 1, gen: 9 },
  { id: 1000, name: 'Gholdengo', types: ['steel', 'ghost'], rarity: 'epic', evolvesFrom: 999, evolvesTo: null, stage: 2, gen: 9 },

  // Treasures of Ruin
  { id: 1001, name: 'Wo-Chien', types: ['dark', 'grass'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1002, name: 'Chien-Pao', types: ['dark', 'ice'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1003, name: 'Ting-Lu', types: ['dark', 'ground'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1004, name: 'Chi-Yu', types: ['dark', 'fire'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },

  // Paradox legendaries
  { id: 1005, name: 'Roaring Moon', types: ['dragon', 'dark'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1006, name: 'Iron Valiant', types: ['fairy', 'fighting'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },

  // Box legendaries
  { id: 1007, name: 'Koraidon', types: ['fighting', 'dragon'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1008, name: 'Miraidon', types: ['electric', 'dragon'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },

  // DLC Paradox
  { id: 1009, name: 'Walking Wake', types: ['water', 'dragon'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1010, name: 'Iron Leaves', types: ['grass', 'psychic'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },

  // Teal Mask
  { id: 1011, name: 'Dipplin', types: ['grass', 'dragon'], rarity: 'uncommon', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1012, name: 'Poltchageist', types: ['grass', 'ghost'], rarity: 'common', evolvesFrom: null, evolvesTo: 1013, stage: 1, gen: 9 },
  { id: 1013, name: 'Sinistcha', types: ['grass', 'ghost'], rarity: 'uncommon', evolvesFrom: 1012, evolvesTo: null, stage: 2, gen: 9 },
  { id: 1014, name: 'Okidogi', types: ['poison', 'fighting'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1015, name: 'Munkidori', types: ['poison', 'psychic'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1016, name: 'Fezandipiti', types: ['poison', 'fairy'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1017, name: 'Ogerpon', types: ['grass'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },

  // Indigo Disk
  { id: 1018, name: 'Archaludon', types: ['steel', 'dragon'], rarity: 'epic', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1019, name: 'Hydrapple', types: ['grass', 'dragon'], rarity: 'epic', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1020, name: 'Gouging Fire', types: ['fire', 'dragon'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1021, name: 'Raging Bolt', types: ['electric', 'dragon'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1022, name: 'Iron Boulder', types: ['rock', 'psychic'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1023, name: 'Iron Crown', types: ['steel', 'psychic'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1024, name: 'Terapagos', types: ['normal'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
  { id: 1025, name: 'Pecharunt', types: ['poison', 'ghost'], rarity: 'legendary', evolvesFrom: null, evolvesTo: null, stage: 1, gen: 9 },
];

// Build lookup maps
export const POKEMON_BY_ID = {};
POKEMON.forEach(p => { POKEMON_BY_ID[p.id] = p; });

// Group by rarity (all gens combined)
export const POKEMON_BY_RARITY = {};
POKEMON.forEach(p => {
  if (!POKEMON_BY_RARITY[p.rarity]) POKEMON_BY_RARITY[p.rarity] = [];
  POKEMON_BY_RARITY[p.rarity].push(p);
});

// Group by gen and rarity for pack-specific pulls
export const POKEMON_BY_GEN_RARITY = {};
POKEMON.forEach(p => {
  const key = `${p.gen}`;
  if (!POKEMON_BY_GEN_RARITY[key]) POKEMON_BY_GEN_RARITY[key] = {};
  if (!POKEMON_BY_GEN_RARITY[key][p.rarity]) POKEMON_BY_GEN_RARITY[key][p.rarity] = [];
  POKEMON_BY_GEN_RARITY[key][p.rarity].push(p);
});

// Get all Pokemon for a specific gen
export function getPokemonByGen(gen) {
  return POKEMON.filter(p => p.gen === gen);
}

// Count by gen
export const GEN_COUNTS = {};
POKEMON.forEach(p => {
  GEN_COUNTS[p.gen] = (GEN_COUNTS[p.gen] || 0) + 1;
});

export default POKEMON;
