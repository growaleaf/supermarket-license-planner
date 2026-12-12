const LICENSES = [
  {
    "id": 1,
    "name": "Product License 1",
    "description": "Adds bottled water, cheese, dark-roast coffee, eggs, milk, and black tea.",
    "required_store_level": 3,
    "license_price": 200,
    "products_unlocked": [
      "Bottled Water (Aotte)",
      "Cheese (Comt\u00e9)",
      "Coffee Dark Roast (Narvalo)",
      "Eggs 8-Pack (Bio)",
      "Milk (Bourlait)",
      "Tea Black (TeaPalace)"
    ]
  },
  {
    "id": 2,
    "name": "Product License 2",
    "description": "Adds peanut butter, flour, olive oil, spaghetti, basmati rice, and salt.",
    "required_store_level": 6,
    "license_price": 400,
    "products_unlocked": [
      "Peanut Butter (PB's)",
      "Flour (Farine)",
      "Olive Oil (Tupiges)",
      "Pasta Spaghetti (Elo)",
      "Rice Basmati (Lustupacru)",
      "Salt (Laba)"
    ]
  },
  {
    "id": 3,
    "name": "Product License 3",
    "description": "Adds orange and apple juice, three sodas, and a six-pack of milk.",
    "required_store_level": 9,
    "license_price": 550,
    "products_unlocked": [
      "Orange Juice (Bio Juice)",
      "Soda (Cola)",
      "Soda (Zap)",
      "Apple Juice (Bio Juice)",
      "Milk 6-Pack (Labol)",
      "Soda (Turko)"
    ]
  },
  {
    "id": 4,
    "name": "Product License 4",
    "description": "Adds two cakes, candy, cereal, a chocolate bar, and yoghurt.",
    "required_store_level": 9,
    "license_price": 550,
    "products_unlocked": [
      "Cake (Bon Papa)",
      "Cake (P\u00e9pites)",
      "Candy (Bonbek)",
      "Cereal (Crispy Chibli)",
      "Chocolate Bar (Chocotte)",
      "Yoghurt (Fr\u00fcgen)"
    ]
  },
  {
    "id": 5,
    "name": "Product License 5",
    "description": "Adds bleach, cleaner, dishwasher tablets, hand soap, shampoo, and toilet paper.",
    "required_store_level": 12,
    "license_price": 750,
    "products_unlocked": [
      "Bleach (Jaja Vevel)",
      "Cleaner (Touprop)",
      "Dishwasher Tablet (Cleandish)",
      "Hand Soap (Savion)",
      "Shampoo (Kaya)",
      "Toilet Paper (Poudou)"
    ]
  },
  {
    "id": 6,
    "name": "Product License 6",
    "description": "Adds two cheeses, honey, tuna, four-pack eggs, and powdered sugar.",
    "required_store_level": 12,
    "license_price": 750,
    "products_unlocked": [
      "Cheese Mozzarella (Don Bernardo)",
      "Cheese Parmesan (Don Bernardo)",
      "Honey (Hone)",
      "Tuna (Stark)",
      "Eggs 4-Pack (Bio)",
      "Sugar Powdered (Pablo)"
    ]
  },
  {
    "id": 7,
    "name": "Product License 7",
    "description": "Adds apples, tomatoes, carrots, garlic, kiwi, lemons, mangoes, and mushrooms.",
    "required_store_level": 12,
    "license_price": 750,
    "products_unlocked": [
      "Apple",
      "Tomato",
      "Carrot",
      "Garlic",
      "Kiwi",
      "Lemon",
      "Mango",
      "Mushroom"
    ]
  },
  {
    "id": 8,
    "name": "Product License 8",
    "description": "Adds butter, cereal, chicken, French fries, mixed pizza, and potatoes.",
    "required_store_level": 13,
    "license_price": 1100,
    "products_unlocked": [
      "Butter (Paysans)",
      "Cereal (Honey Bees)",
      "Chicken (Mwef)",
      "French Fries (Vandame's)",
      "Pizza Mixed (DeNiro)",
      "Potato Bag (Miam)"
    ]
  },
  {
    "id": 9,
    "name": "Product License 9",
    "description": "Adds Mimolette cheese, light-roast coffee, bottled water, eggs, elbow pasta, brown sugar, and green tea.",
    "required_store_level": 16,
    "license_price": 1950,
    "products_unlocked": [
      "Cheese (Mimolette)",
      "Coffee Light Roast (Narvalo)",
      "Bottled Water (Montcuq)",
      "Eggs 12-Pack (Bio)",
      "Pasta Elbows (Lustupacru)",
      "Sugar Brown (Susu)",
      "Tea Green (TeaPalace)"
    ]
  },
  {
    "id": 10,
    "name": "Product License 10",
    "description": "Adds moussaka, salmon, scallop gratin, steak, two sushi sizes, and veal chops.",
    "required_store_level": 16,
    "license_price": 1950,
    "products_unlocked": [
      "Moussaka (Ronpoint)",
      "Salmon (NordicHarbor)",
      "Scallop Gratin (Prypiat)",
      "Steak (Bovora)",
      "Sushi Large (Ulego)",
      "Sushi Small (Ulego)",
      "Veal Chop (Bovora)"
    ]
  },
  {
    "id": 11,
    "name": "Product License 11",
    "description": "Adds crab sticks, hot sauce, chocolate ice cream, ketchup, mayonnaise, and cheddar pizza.",
    "required_store_level": 20,
    "license_price": 2800,
    "products_unlocked": [
      "Crab Stick (Sans)",
      "Hot Sauce (Hothot)",
      "Icecream Chocolate (MaxiCone)",
      "Ketchup (Kekette)",
      "Mayonnaise (Yoyo)",
      "Pizza Cheddar (ChezzyPizz)"
    ]
  },
  {
    "id": 12,
    "name": "Product License 12",
    "description": "Adds melons, onions, pears, pineapples, potatoes, squash, zucchini, watermelons, and artichokes.",
    "required_store_level": 25,
    "license_price": 3000,
    "products_unlocked": [
      "Melon",
      "Onion",
      "Pear",
      "Pineapple",
      "Potato",
      "Squash",
      "Zucchini",
      "Watermelon",
      "Artichoke"
    ]
  },
  {
    "id": 13,
    "name": "Product License 13",
    "description": "Adds blonde ale in three forms, lager, chips, houmous, and vodka.",
    "required_store_level": 30,
    "license_price": 3500,
    "products_unlocked": [
      "Beer Blonde Ale 6-Pack (Fess)",
      "Beer Blonde Ale - Keg (Fess)",
      "Beer Blonde Ale (Fess)",
      "Beer Lager (Teochew)",
      "Chips (Covidos)",
      "Houmous (Bibi)",
      "Vodka (Eay)"
    ]
  },
  {
    "id": 14,
    "name": "Product License 14",
    "description": "Adds chips, flour, mashed potatoes, pepper, rice, sandwich bread, and powdered sugar.",
    "required_store_level": 30,
    "license_price": 3500,
    "products_unlocked": [
      "Chips (Chipos)",
      "Flour (Sublett's)",
      "Mashed Potatoes (Puray)",
      "Pepper (Afyon)",
      "Rice (Elo)",
      "Sandwich Bread (Ron's)",
      "Sugar Powdered (Boully)"
    ]
  },
  {
    "id": 15,
    "name": "Product License 15",
    "description": "Adds bleach, two cleaners, dishwasher tablets, durian dish soap, and toilet paper.",
    "required_store_level": 42,
    "license_price": 5000,
    "products_unlocked": [
      "Bleach (WC Boeff)",
      "Cleaner (Kilemol)",
      "Dishwasher Tablet (Boum)",
      "Cleaner (Yamo)",
      "Dish Soap Durian (Sapu)",
      "Toilet Paper (Bidet)"
    ]
  },
  {
    "id": 16,
    "name": "Product License 16",
    "description": "Adds a ham-and-cheese galette, ground beef, ham pastry, ham, lasagna, proscuito, and chicken legs.",
    "required_store_level": 42,
    "license_price": 5000,
    "products_unlocked": [
      "Galette Ham & Cheese (Prypiat)",
      "Ground Beef (Bovora)",
      "Ham Pastry (Ronpoint)",
      "Ham (B&K)",
      "Lasagna (Ronpoint)",
      "Proscuito (Sapore)",
      "Chicken Leg (Bovora)"
    ]
  },
  {
    "id": 17,
    "name": "Product License 17",
    "description": "Adds medium-roast coffee, four sodas, and light brown sugar.",
    "required_store_level": 42,
    "license_price": 5000,
    "products_unlocked": [
      "Coffee Medium Roast (Narvalo)",
      "Soda (JusTsistu)",
      "Soda (Kouje)",
      "Soda (Pulp)",
      "Soda (Ropico)",
      "Sugar Light Brown (Daron)"
    ]
  },
  {
    "id": 18,
    "name": "Product License 18",
    "description": "Adds green beans, two ice creams, pizza, potato pops, and a vegetable mix.",
    "required_store_level": 56,
    "license_price": 9500,
    "products_unlocked": [
      "Green Beans (MrBean)",
      "Icecream Vanilla (MaxiCone)",
      "Icecream (Bonbek)",
      "Pizza (Bigtony)",
      "Potato Pops (Spok)",
      "Veggie Mix (Ege)"
    ]
  },
  {
    "id": 19,
    "name": "Product License 19",
    "description": "Adds blonde ale, lager in two forms, vodka, whiskey, and wine.",
    "required_store_level": 56,
    "license_price": 9500,
    "products_unlocked": [
      "Beer Blonde Ale (BK)",
      "Beer Lager 6-Pack (Teochew)",
      "Beer Lager - Keg (Teochew)",
      "Vodka (Magnat)",
      "Whiskey (Grand Marnier)",
      "Wine (Chebon)"
    ]
  },
  {
    "id": 20,
    "name": "Product License 20",
    "description": "Adds parmesan and gruyere cheeses, clotted cream, penne, rice, sugar cane, and yoghurt.",
    "required_store_level": 56,
    "license_price": 9500,
    "products_unlocked": [
      "Cheese Parmesan (Eros)",
      "Cheese (Gruyere)",
      "Clotted Cream (Etron)",
      "Pasta Penne (Parillo)",
      "Rice (Uncle Tony's)",
      "Sugar Cane (Daron)",
      "Yoghurt (Madone)"
    ]
  },
  {
    "id": 21,
    "name": "Product License 21",
    "description": "Adds avocados, bananas, grapefruit, pumpkins, papayas, and clementines.",
    "required_store_level": 63,
    "license_price": 12000,
    "products_unlocked": [
      "Avocado",
      "Banana",
      "Grapefruit",
      "Pumpkin",
      "Papaya",
      "Clementine"
    ]
  },
  {
    "id": 22,
    "name": "Product License 22",
    "description": "Adds cleaner, dishwasher tablets, lemon dish soap, and fabric softener.",
    "required_store_level": 70,
    "license_price": 16000,
    "products_unlocked": [
      "Cleaner (Wesh)",
      "Dishwasher Tablet (Cemagik)",
      "Dish Soap Lemon (Mouss)",
      "Fabric Softener (Souplesse)"
    ]
  },
  {
    "id": 23,
    "name": "Product License 23",
    "description": "Adds six books, from ABC to Mother and Child.",
    "required_store_level": 70,
    "license_price": 16000,
    "products_unlocked": [
      "Book (ABC)",
      "Book (Colors)",
      "Book (Donnine)",
      "Book (Electromagnetic Field)",
      "Book (I Won't Share)",
      "Book (Mother and Child)"
    ]
  },
  {
    "id": 24,
    "name": "Product License 24",
    "description": "Adds a cleaner, two cat foods, and dog food.",
    "required_store_level": 70,
    "license_price": 16000,
    "products_unlocked": [
      "Cleaner (Le Triangle)",
      "Cat Food (Miaoumiam)",
      "Cat Food (Patpat)",
      "Dog Food (Patpat)"
    ]
  },
  {
    "id": 25,
    "name": "Product License 25",
    "description": "Adds cakes, chips, chocolate spread, two soda multipacks, and bottled water.",
    "required_store_level": 81,
    "license_price": 22000,
    "products_unlocked": [
      "Cake (Gerbe)",
      "Cake (Marbr\u00e9)",
      "Chips (Vin's)",
      "Chocolate Spread (Patatartine)",
      "Soda Can 6-Pack (Cola)",
      "Soda Can 6-Pack (Zap)",
      "Bottled Water (Fort-Lacs)"
    ]
  },
  {
    "id": 26,
    "name": "Product License 26",
    "description": "Adds fabric softener, paper towels, toilet paper, and toothpaste.",
    "required_store_level": 81,
    "license_price": 22000,
    "products_unlocked": [
      "Fabric Softener (Toudou)",
      "Paper Towel (Compact)",
      "Toilet Paper (Petus)",
      "Toothpaste (Signoulos)"
    ]
  },
  {
    "id": 27,
    "name": "Product License 27",
    "description": "Adds six more books, including Once Upon a Time and Vintage Storybook.",
    "required_store_level": 81,
    "license_price": 22000,
    "products_unlocked": [
      "Book (Krok)",
      "Book (Once Upon a Time)",
      "Book (Piticha)",
      "Book (The Surprise)",
      "Book (Vintage Storybook)",
      "Book (Wombat)"
    ]
  },
  {
    "id": 28,
    "name": "Product License 28",
    "description": "Adds two cakes, a chocolate bar, chocolate powder, sugar, and yoghurt.",
    "required_store_level": 81,
    "license_price": 22000,
    "products_unlocked": [
      "Cake (Prairie)",
      "Cake (St Michmich)",
      "Chocolate Bar (Denorme)",
      "Chocolate Powder (Boudain)",
      "Sugar (Daron)",
      "Yoghurt (Yowp)"
    ]
  },
  {
    "id": 29,
    "name": "Product License 29",
    "description": "Adds blonde ale in two forms, two whiskeys, and two wines.",
    "required_store_level": 90,
    "license_price": 30000,
    "products_unlocked": [
      "Beer Blonde Ale 6-Pack (BK)",
      "Beer Blonde Ale - Keg (Dehl)",
      "Whiskey (Jack Sublett)",
      "Whisky (Japanese)",
      "Wine (Heng)",
      "Wine (Pouilleux)"
    ]
  }
];

const SOURCE_META = {
  "source_url": "https://bloxodes.com/wiki/supermarket-simulator/licenses",
  "fetched_date": "2026-12-11",
  "page_updated": "November 1, 2026",
  "total_licenses": 29
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { LICENSES, SOURCE_META };
}
