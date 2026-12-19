// Private /affiliate-products reference. Shopping rows keep a quantity when the
// source list had one. Longer notes from the same doc live in affiliate-doc.ts.

export type ProductLink = {
  label: string;
  url: string;
};

export type AffiliateProduct = {
  name: string;
  /** Preferred quantity when noted on the list; omit when unspecified. */
  amount?: string;
  /** Product URLs from the source doc. The first one is the main link. */
  links?: ProductLink[];
};

export type ListItem = string | { text: string; href: string; more?: ProductLink[] };

export type TableCell = string | { text: string; href: string; more?: ProductLink[] };

export type RecipeBlock = {
  title: string;
  intro?: string;
  ingredients?: string[];
  steps?: string[];
  note?: string;
};

export type Block =
  | { type: "list"; items: ListItem[] }
  | { type: "paragraphs"; text: string[] }
  | { type: "subhead"; text: string }
  | { type: "table"; headers: string[]; rows: TableCell[][] }
  | { type: "recipe"; recipe: RecipeBlock };

export type DocProductLink = {
  name: string;
  links: ProductLink[];
};

export type AffiliateSection = {
  id: string;
  title: string;
  intro?: string;
  products?: AffiliateProduct[];
  blocks?: Block[];
  /** Doc links that belong in the prose or lists of this section. */
  textLinks?: DocProductLink[];
};

export function sectionProducts(section: AffiliateSection): AffiliateProduct[] {
  return section.products ?? [];
}

import { AFTER_STORE_SECTIONS, BEFORE_STORE_SECTIONS } from "./affiliate-doc";

function p(name: string, amount?: string): AffiliateProduct {
  return amount ? { name, amount } : { name };
}

const SHOPPING_AND_STORES: AffiliateSection[] = [
  {
    id: "shopping",
    title: "Shopping List",
    products: [
      p("Alfredo"),
      p("Almond Butter"),
      p("Almond Flour Tortilla"),
      p("Almond Milk"),
      p("Almonds"),
      p("Arugula"),
      p("Avocado"),
      p("Avocado Oil"),
      p("Wheatgrass Pineapple Drink"),
      p("Good Belly Probiotic Drink"),
      p("Basil Pesto Packets", "2"),
      p("Bean Chips", "2"),
      p("Beef Bone Broth"),
      p("Beans", "2"),
      p("Berry Fit", "2–3"),
      p("Bread", "1"),
      p("Brown Rice Thin Stackers"),
      p("Bananas"),
      p("Blackberries"),
      p("Blueberries"),
      p("Brazil Nuts"),
      p("Butternut Squash Soup"),
      p("Carrots"),
      p("Chicken", "2–3"),
      p("Coconut Chips"),
      p("Coconut Oil"),
      p("Coconut Aminos"),
      p("Coconut Wraps"),
      p("Crackers"),
      p("Cranberries"),
      p("Crepini"),
      p("Dragon Fruit"),
      p("Dragon Fruit Juice"),
      p("Dressing", "2"),
      p("Dr. Praeger Burgers"),
      p("Eggs"),
      p("Garlic"),
      p("Ghee"),
      p("Greek Yogurt"),
      p("Green Beans"),
      p("Granola"),
      p("Honey"),
      p("Hummus", "2"),
      p("Kale", "2"),
      p("Lamb"),
      p("Lettuce"),
      p("Mayo"),
      p("Nutzoo"),
      p("Oats", "2"),
      p("Oat Milk", "2"),
      p("Pancakes"),
      p("Pasta", "2–12"),
      p("Peaches", "2"),
      p("Pecans"),
      p("Peppermint"),
      p("Pesto", "2"),
      p("Pistachios"),
      p("Primal Kitchen Avocado Oil, Salad Dressing, Mayo"),
      p("Probiotic Juice"),
      p("Pomegranate"),
      p("Pumpkin Seeds"),
      p("Raisins"),
      p("Raspberries"),
      p("Rice", "2"),
      p("Rice Cakes"),
      p("Salmon", "2"),
      p("Sauerkraut", "2"),
      p("Spinach"),
      p("Soup", "2"),
      p("Strawberries"),
      p("Sweet Potato Fries"),
      p("Tuna"),
      p("Turkey"),
      p("Turkey Bacon"),
      p("Water"),
      p("Zen Basil"),
    ],
  },
  {
    id: "secondary",
    title: "Secondary Shopping List",
    products: [
      p("Apricots"),
      p("Asparagus"),
      p("Anise Seed"),
      p("Beet Greens"),
      p("Bee Pollen"),
      p("Bok Choy"),
      p("Broccoli"),
      p("Brussels Sprouts"),
      p("Cabbage"),
      p("Cantaloupe"),
      p("Cauliflower"),
      p("Celery"),
      p("Chips"),
      p("Collard Greens"),
      p("Dill"),
      p("Dulse", "2"),
      p("Fennel"),
      p("Grapefruit"),
      p("Green Beans"),
      p("Kiwi"),
      p("Lobster"),
      p("Leeks"),
      p("Lemon"),
      p("Lime"),
      p("Sea Moss"),
      p("Shrimp"),
      p("Squash", "2"),
      p("Mango", "2"),
      p("Microgreens"),
      p("Mulberries"),
      p("Mustard Greens", "2"),
      p("Orange"),
      p("Parsley", "2"),
      p("Papaya"),
      p("Pecans"),
      p("Pineapple"),
      p("Plum"),
      p("Sweet Potato"),
      p("Swiss Chard"),
      p("Smoothie Premade"),
      p("Thyme"),
      p("Turnip"),
      p("Walnuts"),
      p("Watermelon"),
      p("Yams"),
    ],
  },
  {
    id: "trader-joes",
    title: "Trader Joe's",
    intro: "Aim for organic.",
    products: [
      p("Jicama Wraps"),
      p("Kidney Beans"),
      p("Black Beans"),
      p("Turkey Bacon"),
      p("Rosemary Chicken"),
      p("Turkey Organic (no nitrates or nitrites)"),
      p("Rx Vanilla Almond Butter"),
      p("Avocado Oil (cook in)"),
      p("Olive Oil (not cooked)"),
      p("Amy's Split Pea Soup"),
      p("Bone Broth"),
      p("Almonds"),
      p("Brazil Nuts"),
      p("Walnuts"),
      p("Spinach (cooked)"),
      p("Kale (cooked)"),
      p("Carrots"),
      p("Micro Greens Organic (Gourmet Restaurant Greens)"),
      p("Peas"),
      p("Celery"),
      p("Cauliflower"),
      p("Asparagus"),
      p("Bean Chips"),
      p("Off the Eaten Path Chips"),
      p("Hummus (Heaven Farmers Market)"),
      p("Sweet Potato Fries"),
      p("Pancakes"),
      p("Beans"),
      p("Brown Rice"),
      p("Pasta (gluten free)"),
      p("Oats"),
      p("Honey"),
      p("Eggs (large grade A)"),
      p("Chicken"),
      p("Salmon"),
      p("Crab"),
      p("Lobster"),
      p("Shrimp"),
      p("Pineapple"),
      p("Blueberries"),
      p("Grapes"),
      p("Roasted Seaweed Snack"),
    ],
  },
  {
    id: "farmers-market",
    title: "Farmers Market",
    products: [
      p("Hummus Heaven Farmers Market"),
      p("Pluots"),
      p("Peaches"),
      p("Nectarines"),
      p("Romaine Lettuce"),
    ],
  },
  {
    id: "whole-foods",
    title: "Whole Foods",
    products: [
      p("Matcha or another protein powder bag for water everyday, with a new healthy mix to add to water"),
    ],
  },
  {
    id: "extra",
    title: "Extra",
    products: [
      p("Chobani Probiotic Tea Drink"),
      p("Lifeway Probiotic Oat Milk"),
      p("Casa"),
      p("Kale"),
      p("Oats"),
      p("Pomegranates"),
      p("Casa Giulia Black Cherry Jam"),
      p("Black Pepper"),
      p("Off the Eaten Path Chips"),
      p("Turkey — organic, no nitrates, no hormones, no antibiotics, not cornfed"),
      p("Chicken"),
      p("Fish"),
      p("Edamame (organic)"),
      p("Carrots"),
      p("Vegetables"),
      p("Fruits"),
      p("Avocado"),
      p("Nuts"),
      p("Seeds"),
      p("Beans"),
      p("Sweet Potatoes"),
      p("Quinoa"),
      p("Amy's Split Pea Soup — 20 Ile in Safeway"),
      p("Brown & Red Rice with Chia and Kale, also with flaxseed"),
      p("Rice"),
      p("Non-grain Pasta"),
    ],
    blocks: [
      {
        type: "list",
        items: [
          "Only organic fruits",
          "Look for the green (dark green)",
          "No raw vegetables",
          "Cooked greens only",
        ],
      },
    ],
  },
  {
    id: "potential",
    title: "Items to Purchase Potentially",
    products: [
      p("Oura Ring for sleep"),
      p("Blue Light Goggles for nighttime"),
      p("Travel WiFi for internet access"),
    ],
  },
];

const RAW_SECTIONS: AffiliateSection[] = [
  SHOPPING_AND_STORES[0],
  SHOPPING_AND_STORES[1],
  ...BEFORE_STORE_SECTIONS,
  ...SHOPPING_AND_STORES.slice(2, 6),
  ...AFTER_STORE_SECTIONS,
  SHOPPING_AND_STORES[6],
];

import docLinksJson from "./affiliate-urls.json";

const DOC_LINKS = docLinksJson as Record<string, DocProductLink[]>;

function cleanDocLinks(items: DocProductLink[]): DocProductLink[] {
  const primaryUrls = new Set(items.map((item) => item.links[0]?.url));
  return items.map((item) => {
    const own = item.links[0]?.url;
    const links = item.links
      .map((link) => ({ ...link, url: link.url.replace(/\s+/g, "") }))
      .filter((link, index, all) => all.findIndex((other) => other.url === link.url) === index)
      .filter((link) => link.url === own || !primaryUrls.has(link.url));
    return { ...item, links };
  });
}

const LINKS_BY_SECTION: Record<string, DocProductLink[]> = {};
for (const [id, items] of Object.entries(DOC_LINKS)) {
  const sectionId = id === "breakfast" || id === "lunch" || id === "dinner" ? "meals" : id;
  LINKS_BY_SECTION[sectionId] = [...(LINKS_BY_SECTION[sectionId] ?? []), ...cleanDocLinks(items)];
}

function attachDocLinks(section: AffiliateSection): AffiliateSection {
  const links = LINKS_BY_SECTION[section.id];
  if (!links?.length) return section;

  if (section.products && section.products.length === links.length) {
    return {
      ...section,
      products: section.products.map((product, index) => ({ ...product, links: links[index].links })),
    };
  }

  const tableIndex = section.blocks?.findIndex(
    (block) => block.type === "table" && block.rows.length === links.length,
  );
  if (section.blocks && tableIndex !== undefined && tableIndex >= 0) {
    return {
      ...section,
      blocks: section.blocks.map((block, index) => {
        if (index !== tableIndex || block.type !== "table") return block;
        return {
          ...block,
          rows: block.rows.map((row, rowIndex) => {
            const [first, ...rest] = row;
            const text = typeof first === "string" ? first : first.text;
            const [primary, ...more] = links[rowIndex].links;
            return [{ text, href: primary.url, more }, ...rest];
          }),
        };
      }),
    };
  }

  return { ...section, textLinks: links };
}

export const AFFILIATE_SECTIONS: AffiliateSection[] = RAW_SECTIONS.map(attachDocLinks);

export function countDocUrls(): number {
  return Object.values(DOC_LINKS).reduce(
    (total, items) => total + items.reduce((sum, item) => sum + item.links.length, 0),
    0,
  );
}

export function countAffiliateProducts(sections: AffiliateSection[] = AFFILIATE_SECTIONS): number {
  return sections.reduce((total, section) => total + sectionProducts(section).length, 0);
}

export function countProductsWithAmount(sections: AffiliateSection[] = AFFILIATE_SECTIONS): number {
  return sections.reduce(
    (total, section) => total + sectionProducts(section).filter((product) => product.amount).length,
    0,
  );
}
