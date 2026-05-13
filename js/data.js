/* ============================================================
   Dave the Diver — Structured Game Data
   Fish guide, items/ingredients, sushi recipes, staff, side quests
   ============================================================ */

// --- Complete Fish Guide ---
const FISH_DATA = [
  // Shallow Zone (0-50m)
  { name:"Clownfish", depth:"0-30m", location:"Shallow Coral Reef", time:"Day", price:80, tip:"Easily caught with small net or harpoon", type:"Small", zone:"Shallow" },
  { name:"Blue Tang", depth:"0-30m", location:"Shallow Coral Reef", time:"Day", price:120, tip:"Fast swimmer, lead your harpoon shots", type:"Small", zone:"Shallow" },
  { name:"Butterflyfish", depth:"0-30m", location:"Shallow Coral Reef", time:"Day", price:60, tip:"Common fish, one harpoon hit is enough", type:"Small", zone:"Shallow" },
  { name:"Parrotfish", depth:"0-30m", location:"Shallow Coral Reef", time:"Day", price:100, tip:"Slightly larger, needs upgraded harpoon or multiple hits", type:"Medium", zone:"Shallow" },
  { name:"Pufferfish", depth:"0-30m", location:"Shallow Coral Reef", time:"Day", price:150, tip:"Inflates when attacked and becomes uncapturable — one-shot kill required", type:"Small", zone:"Shallow" },
  { name:"Seahorse", depth:"0-30m", location:"Shallow Seagrass", time:"Day", price:200, tip:"Tiny, hides in seagrass — search carefully", type:"Tiny", zone:"Shallow" },
  { name:"Octopus", depth:"0-50m", location:"Shallow Rock Crevices", time:"Night", price:180, tip:"Shoots ink and flees, attack quickly or use net", type:"Medium", zone:"Shallow" },
  { name:"Squid", depth:"0-50m", location:"Shallow Open Water", time:"Night", price:130, tip:"Schooling creature, net multiple at once", type:"Medium", zone:"Shallow" },
  { name:"Sea Urchin", depth:"0-30m", location:"Shallow Rocky Area", time:"All Day", price:40, tip:"Cannot be harpooned, pick up with gloves", type:"Tiny", zone:"Shallow" },
  { name:"Sea Grape", depth:"0-30m", location:"Shallow Rocky Area", time:"All Day", price:50, tip:"Edible seaweed, simply pick up", type:"Plant", zone:"Shallow" },
  { name:"Red Snapper", depth:"0-50m", location:"Shallow Sandy Bottom", time:"Day", price:160, tip:"Common food fish, harpoon or net works", type:"Medium", zone:"Shallow" },

  // Mid Zone (50-130m)
  { name:"Salmon", depth:"50-80m", location:"Mid Waters", time:"Day", price:220, tip:"Migratory fish, larger size needs upgraded harpoon", type:"Medium", zone:"Mid" },
  { name:"Tuna", depth:"50-130m", location:"Mid Open Water", time:"Day", price:500, tip:"Huge and very fast, use harpoon gun or advanced net", type:"Large", zone:"Mid" },
  { name:"Marlin", depth:"50-130m", location:"Mid Open Water", time:"Day", price:650, tip:"Extremely fast, predict movement path and hit with harpoon gun", type:"Large", zone:"Mid" },
  { name:"Oarfish", depth:"80-130m", location:"Mid-Deep Border", time:"Night", price:800, tip:"Rare, extremely long body, needs multiple consecutive hits", type:"Large", zone:"Mid" },
  { name:"Jellyfish", depth:"50-130m", location:"Mid Waters", time:"All Day", price:90, tip:"Tentacles are poisonous, keep distance and use ranged harpoon", type:"Medium", zone:"Mid" },
  { name:"Sea Turtle", depth:"50-80m", location:"Mid Waters", time:"Day", price:300, tip:"Do NOT attack! Photo quest target. Protected species", type:"Large", zone:"Mid" },
  { name:"Mahi-mahi", depth:"50-100m", location:"Mid Waters", time:"Day", price:280, tip:"Vividly colored, moderate speed, harpoon works", type:"Medium", zone:"Mid" },
  { name:"Grouper", depth:"50-130m", location:"Mid Reef Area", time:"Day", price:350, tip:"Large with quality meat, premium sushi ingredient", type:"Large", zone:"Mid" },
  { name:"Humphead Wrasse", depth:"50-100m", location:"Mid Coral Area", time:"Day", price:400, tip:"Large colorful fish, needs powerful harpoon", type:"Large", zone:"Mid" },

  // Deep Zone (130-250m+)
  { name:"Anglerfish", depth:"130-200m", location:"Deep Dark Zone", time:"Night", price:900, tip:"Bioluminescent lure on head, easy to spot in darkness, needs advanced harpoon", type:"Large", zone:"Deep" },
  { name:"Giant Squid", depth:"150-250m", location:"Deep Sea", time:"Night", price:1200, tip:"BOSS-level creature, needs powerful weapons and ample oxygen", type:"Giant", zone:"Deep" },
  { name:"Deep-sea Shark", depth:"130-250m", location:"Deep Sea", time:"All Day", price:1500, tip:"Dangerous! Needs multiple harpoon gun hits, dodge carefully", type:"Giant", zone:"Deep" },
  { name:"Hammerhead Shark", depth:"100-200m", location:"Deep Sea", time:"Day", price:1100, tip:"Strong attacker, use tranquilizer or advanced harpoon gun", type:"Giant", zone:"Deep" },
  { name:"Whale Shark", depth:"130-200m", location:"Deep Sea", time:"Day", price:2000, tip:"Do NOT attack! Photo quest target. Largest fish in the game", type:"Giant", zone:"Deep" },
  { name:"Lanternfish", depth:"130-250m", location:"Deep Sea", time:"Night", price:250, tip:"Small bioluminescent fish, common near deep caves", type:"Small", zone:"Deep" },
  { name:"Deep-sea Cod", depth:"130-200m", location:"Deep Sea", time:"All Day", price:380, tip:"High food value, premium sushi ingredient", type:"Medium", zone:"Deep" },
  { name:"Moray Eel", depth:"80-150m", location:"Rock Crevices & Caves", time:"Night", price:420, tip:"Hides in crevices, lure it out before attacking", type:"Medium", zone:"Deep" },
  { name:"Vampire Squid", depth:"150-250m", location:"Deep Sea", time:"Night", price:700, tip:"Rare creature, releases glowing mucus to escape when attacked", type:"Medium", zone:"Deep" },

  // Special / Rare
  { name:"Beluga Whale", depth:"100-200m", location:"Polar Waters (Special Stage)", time:"Day", price:2500, tip:"Do NOT attack! Story-related special creature", type:"Giant", zone:"Special" },
  { name:"Megalodon", depth:"200-250m", location:"Deep Sea Cave", time:"Night", price:3000, tip:"Final boss — requires full top-tier equipment to challenge", type:"Giant", zone:"Special" },
  { name:"Sea Dragon", depth:"150-250m", location:"Deep Hydrothermal Vents", time:"Night", price:1800, tip:"Legendary rare fish, only appears under specific conditions", type:"Large", zone:"Special" },
  { name:"Glowing Jellyfish Swarm", depth:"130-200m", location:"Deep Sea", time:"Night", price:150, tip:"Schooling creature, net captures large quantities", type:"Small", zone:"Deep" },
  { name:"Garden Eel", depth:"50-100m", location:"Sandy Bottom", time:"Day", price:200, tip:"Retreats into sand when startled, approach slowly", type:"Small", zone:"Mid" }
];

// --- Items & Ingredients Guide ---
const ITEM_DATA = [
  // Weapons / Tools
  { name:"Basic Harpoon", type:"Weapon", source:"Starting Equipment", use:"Basic fishing tool, upgradeable", level:1 },
  { name:"Advanced Harpoon", type:"Weapon", source:"Weapon Shop Upgrade", use:"Increased damage, captures medium fish", level:2 },
  { name:"Harpoon Gun", type:"Weapon", source:"Weapon Shop Upgrade", use:"Ranged attack, captures large fish", level:3 },
  { name:"Tranquilizer Gun", type:"Weapon", source:"Weapon Shop Purchase", use:"Sedates large fish for easy capture", level:3 },
  { name:"Fishing Net", type:"Tool", source:"Shop Purchase", use:"Captures multiple small fish at once", level:1 },
  { name:"Advanced Net", type:"Tool", source:"Shop Upgrade", use:"Captures medium fish, wider range", level:2 },
  { name:"Diving Gloves", type:"Tool", source:"Starting Equipment", use:"Pick up urchins, shells, and items harpoon can't collect", level:1 },
  { name:"Underwater Camera", type:"Tool", source:"Quest Reward", use:"Photograph specific marine life for quests", level:1 },
  { name:"Oxygen Tank", type:"Equipment", source:"Starting Equipment", use:"Provides diving oxygen, upgradeable for more capacity", level:1 },
  { name:"Advanced Oxygen Tank", type:"Equipment", source:"Shop Upgrade", use:"Greatly increased oxygen capacity for deeper, longer dives", level:2 },
  { name:"Diving Suit", type:"Equipment", source:"Shop Purchase", use:"Reduces damage taken, increases defense", level:1 },
  { name:"Booster", type:"Equipment", source:"Quest / Shop", use:"Underwater speed boost", level:2 },
  { name:"Fish Finder", type:"Tool", source:"Quest Reward", use:"Detects nearby fish locations", level:1 },

  // Sushi Restaurant Ingredients
  { name:"Sushi Rice", type:"Ingredient", source:"Kitchen Preparation", use:"Base for all sushi, foundation of every dish" },
  { name:"Nori (Seaweed)", type:"Ingredient", source:"Shop Purchase", use:"Used for rolls and gunkan sushi" },
  { name:"Wasabi", type:"Ingredient", source:"Shop Purchase", use:"Sushi seasoning, boosts ratings" },
  { name:"Soy Sauce", type:"Ingredient", source:"Shop Purchase", use:"Basic seasoning" },
  { name:"Premium Rice", type:"Ingredient", source:"Farm Cultivation", use:"Affects base sushi quality score" },

  // Special Items
  { name:"Fish Bait", type:"Consumable", source:"Shop Purchase", use:"Throws to attract fish swarms" },
  { name:"Med Kit", type:"Consumable", source:"Shop Purchase", use:"Restores HP" },
  { name:"Bomb", type:"Consumable", source:"Quest / Shop", use:"Blast through underwater obstacles, open new paths" },
  { name:"Key Card", type:"Quest Item", source:"Specific Quest", use:"Opens underwater facility doors" },
  { name:"Treasure Fragment", type:"Collectible", source:"Various Seafloor Locations", use:"Collect enough to exchange for rewards" },
  { name:"Glow Stone", type:"Collectible", source:"Deep Sea Caves", use:"Provides light in darkness" },
  { name:"Coral Sample", type:"Quest Item", source:"Coral Reef Collection", use:"Required for a specific quest" }
];

// --- Sushi Recipes ---
const RECIPE_DATA = [
  { name:"Salmon Sushi", fish:"Salmon", price:450, popularity:4, diff:"Easy" },
  { name:"Tuna Sushi", fish:"Tuna", price:750, popularity:5, diff:"Easy" },
  { name:"Fatty Tuna Belly", fish:"Tuna", price:1200, popularity:5, diff:"Medium" },
  { name:"Red Snapper Sushi", fish:"Red Snapper", price:350, popularity:3, diff:"Easy" },
  { name:"Squid Sushi", fish:"Squid", price:300, popularity:3, diff:"Easy" },
  { name:"Octopus Sushi", fish:"Octopus", price:380, popularity:3, diff:"Medium" },
  { name:"Grouper Sashimi", fish:"Grouper", price:650, popularity:4, diff:"Medium" },
  { name:"Deep-sea Cod Sushi", fish:"Deep-sea Cod", price:550, popularity:4, diff:"Medium" },
  { name:"Marlin Sashimi", fish:"Marlin", price:900, popularity:5, diff:"Medium" },
  { name:"Anglerfish Hot Pot", fish:"Anglerfish", price:1500, popularity:5, diff:"Hard" },
  { name:"Pufferfish Sashimi", fish:"Pufferfish", price:800, popularity:5, diff:"Extreme" },
  { name:"Sea Urchin Gunkan", fish:"Sea Urchin", price:300, popularity:3, diff:"Easy" },
  { name:"Salmon Roe Gunkan", fish:"Salmon", price:500, popularity:4, diff:"Medium" },
  { name:"Kaisendon (Seafood Bowl)", fish:"Mixed Fish", price:1100, popularity:5, diff:"Hard" },
  { name:"Takoyaki", fish:"Octopus", price:280, popularity:3, diff:"Medium" }
];

// --- Staff Data ---
const STAFF_DATA = [
  { name:"Bancho", role:"Chef", skill:"Basic sushi preparation", unlock:"Starting staff", rating:3 },
  { name:"Elnino", role:"Chef", skill:"Advanced cuisine & special recipes", unlock:"Complete Chapter 3 quest", rating:5 },
  { name:"Maki", role:"Server", skill:"Fast serving", unlock:"Starting staff", rating:3 },
  { name:"Dmitri", role:"Server", skill:"VIP guest service", unlock:"Restaurant rating reaches 4 stars", rating:4 },
  { name:"Sato", role:"Chef", skill:"Pufferfish cuisine specialist", unlock:"Complete Pufferfish quest chain", rating:5 },
  { name:"Sean", role:"All-rounder", skill:"Can work as both chef and server", unlock:"Complete side quest", rating:4 }
];

// --- Side Quest Data ---
const SIDE_QUEST_DATA = [
  { name:"Dolphin Rescue", chapter:"Chapter 1", trigger:"Discover injured dolphin in shallow waters", reward:"Booster Blueprint, 500 Gold", location:"Shallow Coral Reef" },
  { name:"Ocean Cleanup", chapter:"Chapter 1", trigger:"Talk to environmental NGO NPC", reward:"Fish Bait Recipe, 300 Gold", location:"Shallow Waters" },
  { name:"Finding the Beluga", chapter:"Chapter 2", trigger:"Receive mysterious sonar signal", reward:"Beluga Photo, 2000 Gold", location:"Polar Waters" },
  { name:"Shipwreck Treasure", chapter:"Chapter 2", trigger:"Discover shipwreck in mid waters", reward:"Ancient Coin, Treasure Fragment x10", location:"Mid Waters (80m)" },
  { name:"Pufferfish Challenge", chapter:"Chapter 2", trigger:"Special guest request at sushi bar", reward:"Pufferfish Recipe, Sato joins staff", location:"Shallow Coral Reef" },
  { name:"Deep Sea Ruins", chapter:"Chapter 3", trigger:"Discover ancient ruins in deep sea", reward:"Rare Weapon Blueprint, 3000 Gold", location:"Deep Sea (150m+)" },
  { name:"Shark Tracking", chapter:"Chapter 3", trigger:"Talk to research NPC", reward:"Advanced Harpoon Gun, 1500 Gold", location:"Deep Sea" },
  { name:"Coral Restoration", chapter:"Chapter 3", trigger:"Seafloor ecosystem deterioration", reward:"Farm Coral Cultivation unlocked", location:"All Coral Reefs" },
  { name:"Legendary Sea Dragon", chapter:"Chapter 4", trigger:"Fish guide collection rate above 80%", reward:"Sea Dragon Photo, Achievement: Lord of the Sea", location:"Deep Hydrothermal Vents" },
  { name:"Ultimate Cuisine Challenge", chapter:"Chapter 5", trigger:"Restaurant reaches max rating", reward:"Ultimate Recipe, Ultimate Shop Decor", location:"Sushi Bar" }
];

// --- Page Index (for search) ---
const PAGE_INDEX = [
  { title:"Home", url:"index.html", keywords:"home popular recommended updates", type:"Page" },
  { title:"Main Quest - Chapter 1: Into the Blue Hole", url:"main-quest.html#ch1", keywords:"main quest chapter 1 blue hole beginner", type:"Guide" },
  { title:"Main Quest - Chapter 2: Deep Sea Mystery", url:"main-quest.html#ch2", keywords:"main quest chapter 2 deep sea beluga", type:"Guide" },
  { title:"Main Quest - Chapter 3: Sushi Master", url:"main-quest.html#ch3", keywords:"main quest chapter 3 sushi restaurant", type:"Guide" },
  { title:"Main Quest - Chapter 4: Ocean Legends", url:"main-quest.html#ch4", keywords:"main quest chapter 4 legend sea dragon", type:"Guide" },
  { title:"Main Quest - Chapter 5: Final Challenge", url:"main-quest.html#ch5", keywords:"main quest chapter 5 final boss", type:"Guide" },
  { title:"Side Quests", url:"side-quest.html", keywords:"side quest hidden trigger reward", type:"Guide" },
  { title:"Fish Guide", url:"fish-guide.html", keywords:"fish guide capture price depth", type:"Database" },
  { title:"Items & Ingredients", url:"items-guide.html", keywords:"items ingredients weapons tools recipes", type:"Database" },
  { title:"Restaurant Management", url:"restaurant.html", keywords:"management sushi shop staff menu farm", type:"Guide" },
  { title:"Beginner Tutorial", url:"beginner.html", keywords:"beginner tutorial guide controls tips", type:"Tutorial" },
  { title:"FAQ", url:"faq.html", keywords:"questions FAQ help support", type:"Help" }
];

// Combined search index
const SEARCH_INDEX = [
  ...FISH_DATA.map(f => ({ ...f, _type:"Fish", _url:"fish-guide.html" })),
  ...ITEM_DATA.map(i => ({ ...i, _type:"Item", _url:"items-guide.html" })),
  ...RECIPE_DATA.map(r => ({ ...r, _type:"Recipe", _url:"items-guide.html" })),
  ...STAFF_DATA.map(s => ({ ...s, _type:"Staff", _url:"restaurant.html" })),
  ...SIDE_QUEST_DATA.map(q => ({ ...q, _type:"Side Quest", _url:"side-quest.html" })),
  ...PAGE_INDEX.map(p => ({ ...p, _type:"Page", _searchText:`${p.title} ${p.keywords}` }))
];
