// Transcribed from photos of the printed menu. The photos are cut off at the
// bottom, so Silong Bowls, Non-Coffee and Filter Beans may be missing items.
export type MenuItem = {
  name: string;
  price: number;
  description?: string;
  note?: string;
  allergens?: string;
  starred?: boolean;
};
export type MenuSection = { id: string; title: string; items: MenuItem[] };

export const drinks: MenuSection[] = [
  {
    id: "sets",
    title: "Slow Bar Sets",
    items: [
      { name: "Silong Experience", note: "4oz", price: 535, description: "Single origin served three ways (Better Americano, Latte, Signature). Choose your beans.", starred: true },
      { name: "Silong Plate Course", note: "12oz", price: 400, description: "Barista curated drink + 1 Silong Bao. Choose your beans.", starred: true },
      { name: "Silong Duet", note: "4oz", price: 260, description: "Silong origin served two ways (Better Americano and Dirty/Latte). Choose your beans." },
    ],
  },
  {
    id: "signatures",
    title: "Silong Signatures",
    items: [
      { name: "Tagaytay Fog", note: "6oz", price: 245, description: "Cascara tea, heavy cream, agave", starred: true },
      { name: "Silong Blanc", note: "12oz, iced only", price: 245, description: "Espresso, water, Silong signature cream" },
      { name: "Bibingka Latte", note: "6oz, iced only", price: 235, description: "Espresso, bibingka milk blend", starred: true },
      { name: "Lahar Latte", note: "12oz", price: 215, description: "Espresso, breve, condensed milk, activated charcoal", starred: true },
      { name: "Mocacao", note: "12oz", price: 215, description: "Espresso, milk, chocolate syrup" },
      { name: "Spanish Latte", note: "12oz", price: 195, description: "Espresso, condensed milk, milk" },
    ],
  },
  {
    id: "non-coffee",
    title: "Non-Coffee",
    items: [
      { name: "Matcha Oat Latte", note: "12oz", price: 285, description: "Matcha, oat milk, agave" },
      { name: "Honey Yuzu Matcha Fizz", note: "12oz, iced only", price: 275, description: "Matcha, soda water, yuzu, agave" },
      { name: "Silong Cacao Latte", note: "12oz", price: 205, description: "70% Sevio chocolate, milk, agave" },
    ],
  },
];

export const espressoBeans = [
  { name: "Brazil", black: 160, white: 190 },
  { name: "Silong Blend", black: 160, white: 190 },
  { name: "Bukidnon", black: 200, white: 250 },
  { name: "Ethiopia", black: 170, white: 230 },
  { name: "Nebula Blend", black: 170, white: 230 },
];

export const filterBeans: MenuSection = {
  id: "filter",
  title: "Filter Beans",
  items: [
    { name: "Colombia CGLex17", price: 650, description: "Fried Hats Coffee · Melon, pomelo, oolong tea" },
    { name: "Colombia SL28", price: 360, description: "Henry & Sons · White flower, peach, bergamot" },
    { name: "Philippine Or. Mindoro", price: 350, description: "tcdcoffeeroastery · Dark choco, brown spice, caramelized coconut, jackfruit, raisins" },
    { name: "Peru Finca Los Santos", price: 320, description: "tcdcoffeeroastery · Lavender, orange, berries, black honey" },
    { name: "Philippine Kalsada Catimor", price: 300, description: "South City Coffee Roasters · Pineapple, jackfruit, orange, honey" },
    { name: "Ethiopia Yirgacheffe Kochere", price: 300, description: "Moch Coffee Roasters · Skittles, strawberry, raspberry, honey" },
    { name: "Ethiopia Landrace", price: 280, description: "Terraform Coffee Roasters · White flower, peach, bergamot" },
    { name: "Philippine Candy Craze", price: 280, description: "Good Cup Coffee · Peach, mixed berry jam, kiwi, passionfruit" },
    { name: "Philippine Tresrosas", price: 250, description: "Bahay ni Joms · Red apple, pineapple, raisin, fruity sweetness" },
    { name: "Philippine Atok Benguet", price: 250, description: "tcdcoffeeroastery · Lavender, orange, berries, black honey" },
    { name: "Philippine Adelina Tarino", price: 250, description: "Fried Hats Coffee · Melon, pomelo, oolong tea" },
  ],
};

export const food: MenuSection[] = [
  {
    id: "bao",
    title: "Silong Bao Series",
    items: [
      { name: "Creamy Adobo Bao", price: 320, description: "Chicken adobo, coconut cream, mushroom, pickled onions, homemade potato chips", allergens: "Soy, coconut" },
      { name: "Crispy Kare-kare Bao", price: 300, description: "Pork belly, kare-kare sauce, bagoong mayo, homemade potato chips", allergens: "Soy, gluten, peanut, seafood", starred: true },
      { name: "Crunchy Binagoongan Bao", price: 290, description: "Fried chicken, bagoong honey garlic sauce, gochujang mayo, pickled carrots & cucumber, homemade potato chips", allergens: "Seafood, gluten, soy" },
    ],
  },
  {
    id: "meryenda",
    title: "Meryenda",
    items: [
      { name: "Whipped Kasilyo (Kesong Puti) with Sourdough Toast", price: 435, description: "Pesto, candied cashews, pickled onions, annatto oil, cherry tomatoes, prosciutto, seasonal greens", allergens: "Dairy, nuts, gluten", starred: true },
      { name: "Chichirya sa Silong", price: 390, description: "Homemade potato chips, salted egg cheese sauce, fried basil, pickled onions, pesto", allergens: "Dairy, nuts" },
      { name: "Bibingka on Brioche", price: 330, description: "Brioche, salted egg custard, whipped kesong puti, desiccated coconut", allergens: "Dairy, gluten", starred: true },
    ],
  },
  {
    id: "bowls",
    title: "Silong Bowls",
    items: [
      { name: "Silong Tapa Bowl", price: 490, description: "Garlic rice, homemade tapa, pickled carrots & cucumber, sous-vide egg, fried basil", allergens: "Soy" },
      { name: "House Ado-bowl", price: 450, description: "Chicken, adobo rice, pickled onions, fried egg, homemade potato chips", allergens: "Soy", starred: true },
    ],
  },
];
