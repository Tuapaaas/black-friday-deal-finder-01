// DealBoard — deal data.
// Every deal here was checked by a person (the builder) against a named
// deals source on 2026-11-27. Prices are the sale price and the usual price
// the source printed; the discount is computed from those two numbers.
// "checked" is the UTC time the price was read. "link" is a store search
// link for the product (never an invented product page).
// verdict: "new-low" = lowest price the source has ever tracked;
//          "strong"  = a deep cut on a good product;
//          "routine" = a real cut, but small or seen often before.

export const CHECKED_AT = "2026-11-27T06:30:00Z";

export const DEALS = [
  {
    id: "airpods-pro-3-amazon",
    product: "Apple AirPods Pro 3",
    store: "Amazon",
    category: "Audio",
    price: 149, was: 249, unit: "each",
    verdict: "new-low",
    evidence: "Lowest price ever tracked: $100 off, down from $179 earlier in the week.",
    source: "9to5Mac Black Friday deals, 26 Nov 2026; CNN Underscored headphone deals, 26 Nov 2026",
    link: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
    group: "airpods-pro-3"
  },
  {
    id: "airpods-pro-3-walmart",
    product: "Apple AirPods Pro 3",
    store: "Walmart",
    category: "Audio",
    price: 149, was: 249, unit: "each",
    verdict: "new-low",
    evidence: "Same $149 all-time low as Amazon, verified live on Walmart's product page.",
    source: "svrdeals Walmart Black Friday list, verified live on product pages; DealNews Walmart Black Friday sale",
    link: "https://www.walmart.com/search?q=Apple+AirPods+Pro+3",
    group: "airpods-pro-3"
  },
  {
    id: "airtag-2",
    product: "Apple AirTag 2",
    store: "Amazon",
    category: "Smart home",
    price: 18, was: 29, unit: "each",
    verdict: "new-low",
    evidence: "Lowest price ever on the new AirTag 2; was $21 earlier in the week.",
    source: "9to5Mac Black Friday deals, 26 Nov 2026",
    link: "https://www.amazon.com/s?k=Apple+AirTag+2",
    group: "airtag-2"
  },
  {
    id: "macbook-air-13-m5",
    product: "Apple MacBook Air 13-inch M5 (16GB, 512GB)",
    store: "Amazon",
    category: "Laptops",
    price: 1049, was: 1299, unit: "each",
    verdict: "strong",
    evidence: "$250 off the new M5 Air; the 16GB/512GB config is the sweet spot.",
    source: "9to5Mac Black Friday deals, 26 Nov 2026; TechSpot best Black Friday 2026 deals",
    link: "https://www.amazon.com/s?k=Apple+MacBook+Air+13+M5+16GB+512GB",
    group: "macbook-air-13-m5"
  },
  {
    id: "macbook-air-15-m5",
    product: "Apple MacBook Air 15-inch M5 (16GB, 512GB)",
    store: "Amazon",
    category: "Laptops",
    price: 1199, was: 1499, unit: "each",
    verdict: "strong",
    evidence: "$300 off the 15-inch M5 Air; the biggest dollar cut in the Air range.",
    source: "9to5Mac Black Friday deals, 26 Nov 2026",
    link: "https://www.amazon.com/s?k=Apple+MacBook+Air+15+M5+16GB+512GB",
    group: "macbook-air-15-m5"
  },
  {
    id: "macbook-pro-14-m6",
    product: "Apple MacBook Pro 14-inch M6 (16GB, 1TB)",
    store: "Amazon",
    category: "Laptops",
    price: 1779, was: 1999, unit: "each",
    verdict: "new-low",
    evidence: "All-time low on the new M6 Pro; $220 off with a clipped coupon at checkout.",
    source: "9to5Mac Black Friday deals, 26 Nov 2026; TechSpot best Black Friday 2026 deals",
    link: "https://www.amazon.com/s?k=Apple+MacBook+Pro+14+M6+16GB+1TB",
    group: "macbook-pro-14-m6"
  },
  {
    id: "macbook-neo",
    product: "Apple MacBook Neo (256GB)",
    store: "Amazon",
    category: "Laptops",
    price: 649, was: 700, unit: "each",
    verdict: "routine",
    evidence: "Only $51 off — the smallest cut in the MacBook range. A fine laptop, a weak discount.",
    source: "9to5Mac Black Friday deals, 26 Nov 2026",
    link: "https://www.amazon.com/s?k=Apple+MacBook+Neo+256GB",
    group: "macbook-neo"
  },
  {
    id: "ipad-mini-oled",
    product: "Apple iPad mini (OLED, A20 Pro)",
    store: "Amazon",
    category: "Tablets",
    price: 599, was: 699, unit: "each",
    verdict: "new-low",
    evidence: "All-time low on the new OLED iPad mini; Starlight already sold out at this price.",
    source: "9to5Mac Black Friday deals, 26 Nov 2026; TechSpot best Black Friday 2026 deals",
    link: "https://www.amazon.com/s?k=Apple+iPad+mini+OLED+A20+Pro",
    group: "ipad-mini-oled"
  },
  {
    id: "ipad-11-a16",
    product: "Apple iPad 11-inch (A16, 128GB)",
    store: "Amazon",
    category: "Tablets",
    price: 399, was: 449, unit: "each",
    verdict: "routine",
    evidence: "$50 off the entry iPad. A decent cut, not a historic one — it has been $399 before.",
    source: "9to5Mac Black Friday deals, 26 Nov 2026 (iPad deals roundup)",
    link: "https://www.amazon.com/s?k=Apple+iPad+11+inch+A16+128GB",
    group: "ipad-11-a16"
  },
  {
    id: "watch-series-12",
    product: "Apple Watch Series 12 (42mm)",
    store: "Amazon",
    category: "Wearables",
    price: 299, was: 399, unit: "each",
    verdict: "new-low",
    evidence: "New all-time low, $100 off; the 46mm is $349 (was $449).",
    source: "9to5Mac Black Friday deals, 26 Nov 2026",
    link: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm",
    group: "watch-series-12"
  },
  {
    id: "watch-ultra-4",
    product: "Apple Watch Ultra 4 (Natural Titanium)",
    store: "Amazon",
    category: "Wearables",
    price: 699, was: 799, unit: "each",
    verdict: "strong",
    evidence: "Lowest price tracked since release; $100 off the new Ultra.",
    source: "9to5Mac Black Friday deals, 26 Nov 2026",
    link: "https://www.amazon.com/s?k=Apple+Watch+Ultra+4",
    group: "watch-ultra-4"
  },
  {
    id: "watch-se-3",
    product: "Apple Watch SE 3 GPS (40mm)",
    store: "Walmart",
    category: "Wearables",
    price: 179, was: 249, unit: "each",
    verdict: "strong",
    evidence: "$70 off the new SE 3; the cheapest way into the current Apple Watch line.",
    source: "svrdeals Walmart Black Friday list, verified live on product pages",
    link: "https://www.walmart.com/search?q=Apple+Watch+SE+3+GPS+40mm",
    group: "watch-se-3"
  },
  {
    id: "airpods-max-2",
    product: "Apple AirPods Max 2",
    store: "Amazon",
    category: "Audio",
    price: 419, was: 549, unit: "each",
    verdict: "strong",
    evidence: "$130 off; Best Buy lists the same $419, so the cut is market-wide, not a one-store fluke.",
    source: "TechSpot best Black Friday 2026 deals; 9to5Toys Best Buy Black Friday Week 4",
    link: "https://www.amazon.com/s?k=Apple+AirPods+Max+2",
    group: "airpods-max-2"
  },
  {
    id: "sony-xm6",
    product: "Sony WH-1000XM6",
    store: "Amazon",
    category: "Audio",
    price: 348, was: 460, unit: "each",
    verdict: "strong",
    evidence: "$112 off Sony's flagship noise-cancelling headphones; usually $460.",
    source: "TechSpot best Black Friday 2026 deals",
    link: "https://www.amazon.com/s?k=Sony+WH-1000XM6",
    group: "sony-xm6"
  },
  {
    id: "beats-solo-4",
    product: "Beats Solo 4 Wireless Headphones",
    store: "Best Buy",
    category: "Audio",
    price: 100, was: 200, unit: "each",
    verdict: "strong",
    evidence: "Half price; the pink model is an all-time low at Amazon, other colours hold $100 at Best Buy.",
    source: "CNN Underscored headphone deals, 26 Nov 2026; Yahoo shopping roundup, 22 Nov 2026",
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Beats+Solo+4",
    group: "beats-solo-4"
  },
  {
    id: "beats-studio-pro",
    product: "Beats Studio Pro",
    store: "Walmart",
    category: "Audio",
    price: 99, was: 299, unit: "each",
    verdict: "strong",
    evidence: "The deepest percentage cut in audio on this board: 67% off, $200 saved.",
    source: "svrdeals Walmart Black Friday list, verified live on product pages",
    link: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    group: "beats-studio-pro"
  },
  {
    id: "dyson-v9",
    product: "Dyson V9 Motorbar Cordless Vacuum",
    store: "Amazon",
    category: "Home",
    price: 270, was: 600, unit: "each",
    verdict: "strong",
    evidence: "55% off; the same $270 appears in multiple roundups, so the price is stable.",
    source: "9to5Toys / Medium Black Friday deals roundups, Nov 2026",
    link: "https://www.amazon.com/s?k=Dyson+V9+Motorbar",
    group: "dyson-v9"
  },
  {
    id: "dyson-v12",
    product: "Dyson V12 Detect Slim Cordless Vacuum",
    store: "Walmart",
    category: "Home",
    price: 399.99, was: 729.99, unit: "each",
    verdict: "strong",
    evidence: "The best Dyson price on Walmart's list; $330 off the list price.",
    source: "svrdeals Walmart Black Friday list, verified live on product pages",
    link: "https://www.walmart.com/search?q=Dyson+V12+Detect+Slim",
    group: "dyson-v12"
  },
  {
    id: "roborock-qrevo-2-pro",
    product: "Roborock Qrevo 2 Pro Robot Vacuum",
    store: "Amazon",
    category: "Smart home",
    price: 450, was: 800, unit: "each",
    verdict: "strong",
    evidence: "$350 off; the same $450 is reported by two independent roundups.",
    source: "9to5Mac Black Friday deals, 26 Nov 2026; Medium Black Friday deals roundup",
    link: "https://www.amazon.com/s?k=Roborock+Qrevo+2+Pro",
    group: "roborock-qrevo-2-pro"
  },
  {
    id: "roborock-saros-20",
    product: "Roborock Saros 20 Robot Vacuum",
    store: "Amazon",
    category: "Smart home",
    price: 990, was: 1600, unit: "each",
    verdict: "strong",
    evidence: "$610 off the flagship robot vacuum — the biggest dollar saving in smart home here.",
    source: "9to5Mac Black Friday deals, 26 Nov 2026",
    link: "https://www.amazon.com/s?k=Roborock+Saros+20",
    group: "roborock-saros-20"
  },
  {
    id: "ecobee-premium",
    product: "ecobee Smart Thermostat Premium",
    store: "Amazon",
    category: "Smart home",
    price: 210, was: 260, unit: "each",
    verdict: "strong",
    evidence: "$50 off; the Enhanced ($165, was $200) and Essential ($110, was $140) are cut too.",
    source: "9to5Mac Black Friday deals, 26 Nov 2026",
    link: "https://www.amazon.com/s?k=ecobee+Smart+Thermostat+Premium",
    group: "ecobee-premium"
  },
  {
    id: "fire-tv-4k",
    product: "Amazon Fire TV Stick 4K",
    store: "Amazon",
    category: "TVs",
    price: 19, was: 60, unit: "each",
    verdict: "strong",
    evidence: "68% off — the deepest percentage cut on the board; a $19 streamer is a stocking-filler price.",
    source: "TechSpot best Black Friday 2026 deals",
    link: "https://www.amazon.com/s?k=Amazon+Fire+TV+Stick+4K",
    group: "fire-tv-4k"
  },
  {
    id: "hisense-u7",
    product: "Hisense U7 Mini-LED 65-inch 4K TV",
    store: "Amazon",
    category: "TVs",
    price: 797.99, was: 1497.99, unit: "each",
    verdict: "new-low",
    evidence: "Lowest Amazon price on record for this 65-inch Mini-LED set; $700 off.",
    source: "Medium Black Friday deals roundup, Nov 2026 (price tracked on Amazon)",
    link: "https://www.amazon.com/s?k=Hisense+U7+65+inch+Mini-LED+TV",
    group: "hisense-u7"
  },
  {
    id: "hisense-h5-75",
    product: "Hisense 75-inch H5R1 4K Roku TV",
    store: "Walmart",
    category: "TVs",
    price: 328, was: 668, unit: "each",
    verdict: "strong",
    evidence: "A 75-inch 4K TV for $328 — $340 off, the best value per inch in Walmart's sale.",
    source: "svrdeals Walmart Black Friday list; comicbook.com Walmart early Black Friday deals",
    link: "https://www.walmart.com/search?q=Hisense+75+inch+H5R1+4K+Roku+TV",
    group: "hisense-h5-75"
  },
  {
    id: "lg-c5-83",
    product: "LG 83-inch C5 OLED evo 4K TV",
    store: "Walmart",
    category: "TVs",
    price: 2789.95, was: 5399.99, unit: "each",
    verdict: "strong",
    evidence: "The biggest dollar saving on the board: $2,610 off an 83-inch OLED.",
    source: "svrdeals Walmart Black Friday list, verified live on product pages",
    link: "https://www.walmart.com/search?q=LG+83+inch+C5+OLED+evo+TV",
    group: "lg-c5-83"
  },
  {
    id: "switch-2-bundle",
    product: "Nintendo Switch 2 + Mario Kart World Bundle",
    store: "Best Buy",
    category: "Gaming",
    price: 499.99, was: 549.99, unit: "each",
    verdict: "strong",
    evidence: "Only 9% off — but the Switch 2 console alone is not discounted anywhere. A rare cut, plus 3 months of Switch Online.",
    source: "9to5Toys Best Buy Black Friday Week 4; Nintendo Black Friday sale roundup, 22 Nov 2026",
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Nintendo+Switch+2+Mario+Kart+World+Bundle",
    group: "switch-2-bundle"
  },
  {
    id: "galaxy-s26-ultra",
    product: "Samsung Galaxy S26 Ultra (256GB)",
    store: "Amazon",
    category: "Phones",
    price: 1049, was: 1400, unit: "each",
    verdict: "strong",
    evidence: "$351 off Samsung's flagship phone — big-phone cuts this deep are rare on Black Friday.",
    source: "TechSpot best Black Friday 2026 deals",
    link: "https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra+256GB",
    group: "galaxy-s26-ultra"
  },
  {
    id: "galaxy-watch-8",
    product: "Samsung Galaxy Watch 8",
    store: "Amazon",
    category: "Wearables",
    price: 199, was: 350, unit: "each",
    verdict: "strong",
    evidence: "$151 off — 43% off the current Galaxy Watch.",
    source: "TechSpot best Black Friday 2026 deals",
    link: "https://www.amazon.com/s?k=Samsung+Galaxy+Watch+8",
    group: "galaxy-watch-8"
  },
  {
    id: "keychron-k2",
    product: "Keychron K2 75% Wireless Mechanical Keyboard",
    store: "Amazon",
    category: "Accessories",
    price: 51, was: 80, unit: "each",
    verdict: "strong",
    evidence: "$29 off the most-recommended budget mechanical keyboard; 36% off.",
    source: "TechSpot best Black Friday 2026 deals",
    link: "https://www.amazon.com/s?k=Keychron+K2+Wireless+Mechanical+Keyboard",
    group: "keychron-k2"
  },
  {
    id: "dji-osmo-action-4",
    product: "DJI Osmo Action 4 Essential Combo",
    store: "Amazon",
    category: "Cameras",
    price: 169, was: 240, unit: "each",
    verdict: "strong",
    evidence: "$71 off the action camera; usually $240.",
    source: "TechSpot best Black Friday 2026 deals",
    link: "https://www.amazon.com/s?k=DJI+Osmo+Action+4+Essential+Combo",
    group: "dji-osmo-action-4"
  },
  {
    id: "apple-pencil-usbc",
    product: "Apple Pencil (USB-C)",
    store: "Amazon",
    category: "Accessories",
    price: 49, was: 79, unit: "each",
    verdict: "strong",
    evidence: "$30 off; the best price of the year on the USB-C Pencil.",
    source: "9to5Mac Black Friday deals, 26 Nov 2026",
    link: "https://www.amazon.com/s?k=Apple+Pencil+USB-C",
    group: "apple-pencil-usbc"
  },
  {
    id: "studio-display",
    product: "Apple Studio Display",
    store: "Amazon",
    category: "Monitors",
    price: 1399, was: 1599, unit: "each",
    verdict: "new-low",
    evidence: "All-time low, $200 off the 5K Studio Display.",
    source: "9to5Mac Black Friday deals, 26 Nov 2026",
    link: "https://www.amazon.com/s?k=Apple+Studio+Display",
    group: "studio-display"
  },
  {
    id: "omen-15",
    product: "HyperX OMEN 15.3-inch RTX 5070 Gaming Laptop",
    store: "Walmart",
    category: "Laptops",
    price: 1299, was: 2389, unit: "each",
    verdict: "strong",
    evidence: "$1,090 off an RTX 5070 gaming laptop — the deepest laptop cut in Walmart's sale.",
    source: "svrdeals Walmart Black Friday list, verified live on product pages",
    link: "https://www.walmart.com/search?q=HyperX+OMEN+15.3+RTX+5070+Gaming+Laptop",
    group: "omen-15"
  },
  {
    id: "gow-ragnarok",
    product: "God of War Ragnarök (PS5)",
    store: "Walmart",
    category: "Gaming",
    price: 30, was: 69, unit: "each",
    verdict: "strong",
    evidence: "$39 off — 57% off one of the best PS5 games ever made.",
    source: "svrdeals Walmart Black Friday list, verified live on product pages",
    link: "https://www.walmart.com/search?q=God+of+War+Ragnarok+PS5",
    group: "gow-ragnarok"
  },
  {
    id: "disney-hulu",
    product: "Disney+ & Hulu Bundle (with ads)",
    store: "Disney+",
    category: "Streaming",
    price: 4.99, was: 12.99, unit: "mo",
    verdict: "strong",
    evidence: "62% off for 12 months — the longest streaming term on this board.",
    source: "9to5Mac Black Friday streaming deals, 26 Nov 2026",
    link: "https://www.disneyplus.com/",
    group: "disney-hulu"
  },
  {
    id: "hbo-max",
    product: "HBO Max Basic with Ads",
    store: "HBO Max",
    category: "Streaming",
    price: 5.49, was: 10.99, unit: "mo",
    verdict: "strong",
    evidence: "Half price for 12 months — $5.49 a month instead of $10.99.",
    source: "9to5Mac Black Friday streaming deals, 26 Nov 2026",
    link: "https://www.max.com/",
    group: "hbo-max"
  },
  {
    id: "apple-tv-plus",
    product: "Apple TV",
    store: "Apple TV",
    category: "Streaming",
    price: 6.99, was: 14.99, unit: "mo",
    verdict: "strong",
    evidence: "53% off for 6 months; the cheapest way to catch the holiday season's shows.",
    source: "9to5Mac Black Friday streaming deals, 26 Nov 2026",
    link: "https://tv.apple.com/",
    group: "apple-tv-plus"
  },
  {
    id: "paramount-plus",
    product: "Paramount+ Premium",
    store: "Paramount+",
    category: "Streaming",
    price: 2.99, was: 13.99, unit: "mo",
    verdict: "strong",
    evidence: "79% off — the deepest streaming cut — but only for 2 months, so set a reminder to cancel.",
    source: "9to5Mac Black Friday streaming deals, 26 Nov 2026",
    link: "https://www.paramountplus.com/",
    group: "paramount-plus"
  }
];

export const VERDICT_LABEL = {
  "new-low": "New low",
  "strong": "Strong price",
  "routine": "Routine cut"
};

export const CATEGORIES = [...new Set(DEALS.map((d) => d.category))].sort();
export const STORES = [...new Set(DEALS.map((d) => d.store))].sort();
