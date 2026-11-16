export interface TourItineraryDay {
  day: number;
  title: string;
  activities: string[];
  description?: string;
  nightStay?: string;
}

export interface TourPackage {
  slug: string;
  name: string;
  duration: string;
  durationBadge: string;
  startingPrice: string;
  originalPrice: string;
  discount: string;
  category: "himalayan" | "coastal" | "weekend" | "heritage";
  categoryLabel: string;
  destination: string;
  location: string;
  badge: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  rating: number;
  reviewsCount: number;
  highlights: string[];
  itinerary: TourItineraryDay[];
  optionalNotes?: string[];
  featuredOrder?: number;
  /**
   * Flagged for client confirmation:
   * Client-provided itinerary activities that mention cross-border/border regions
   * (e.g., India-Bangladesh border, Indo-Bhutan border, Pashupati Market, Nepal border).
   * Note: Moving Mania remains 100% domestic focused per client brief.
   */
  borderNoticeFlag?: boolean;
}

export const TOURS: TourPackage[] = [
  // =========================================================================
  // CLIENT'S FRONT / FEATURED 10 TOURS (MUST APPEAR IN THIS EXACT 1..10 ORDER)
  // =========================================================================

  // 1. Kashmir
  {
    slug: "kashmir-5n-6d",
    name: "Kashmir",
    duration: "5 Nights / 6 Days",
    durationBadge: "5N / 6D",
    startingPrice: "₹9,999",
    originalPrice: "₹13,999",
    discount: "₹4,000 Off",
    category: "himalayan",
    categoryLabel: "Paradise on Earth",
    destination: "Kashmir",
    location: "Pahalgam, Srinagar, Sonmarg & Gulmarg",
    badge: "Paradise on Earth ❄️",
    featuredOrder: 1,
    shortDescription:
      "A Kashmir journey covering Pahalgam, Srinagar, Sonmarg and Gulmarg with valleys, gardens and a Shikara ride.",
    longDescription:
      "Discover why Mughal emperors called Kashmir paradise on earth. Traverse the pine forests and roaring rivers of Betaab Valley and Aru Valley in Pahalgam, walk across the golden meadows of Sonmarg, take the world's second-highest cable car Gondola in snow-capped Gulmarg, stroll through historic Shalimar and Nishat Mughal Gardens, and drift away on a dreamy Dal Lake Shikara ride.",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
    rating: 4.9,
    reviewsCount: 210,
    highlights: [
      "Pahalgam",
      "Aru Valley",
      "Chandanwari",
      "Betaab Valley",
      "Baisaran",
      "Srinagar",
      "Sonmarg",
      "Gulmarg",
      "Mughal Gardens",
      "Shikara Ride",
    ],
    itinerary: [
      {
        day: 1,
        title: "Jammu → Pahalgam Scenic Drive",
        activities: [
          "Approx. 10–12 hour scenic drive from Jammu.",
          "Visit en route: Cricket Bat Factory, Kashmiri Dry Fruit Shops, Lidder River landscapes.",
          "Night stay Pahalgam.",
        ],
        nightStay: "Pahalgam",
      },
      {
        day: 2,
        title: "Pahalgam Valleys → Srinagar",
        activities: [
          "Visit: Aru Valley, Chandanwari, Betaab Valley, Baisaran (Mini Switzerland), Amarnath Yatra starting point.",
          "Scenic drive to Srinagar.",
          "Night stay Srinagar.",
        ],
        nightStay: "Srinagar",
      },
      {
        day: 3,
        title: "Sonmarg Glacier Valley + Lal Chowk",
        activities: [
          "Excursion to Sonmarg (Meadow of Gold).",
          "Possible seasonal activities: Snow views, optional pony ride.",
          "Evening walk at historic Lal Chowk Srinagar.",
          "Night stay Srinagar.",
        ],
        nightStay: "Srinagar",
      },
      {
        day: 4,
        title: "Gulmarg Gondola & Snow Meadows",
        activities: [
          "Excursion to Gulmarg.",
          "Visit: Seasonal snow activities, optional Gondola cable car ride, Himalayan panoramas, seasonal skiing.",
          "Return to Srinagar.",
          "Night stay Srinagar.",
        ],
        nightStay: "Srinagar",
      },
      {
        day: 5,
        title: "Srinagar Mughal Gardens & Shikara Ride",
        activities: [
          "Visit: Shalimar Bagh, Nishat Bagh, Pari Mahal, Indira Gandhi Memorial Tulip Garden (seasonal), Shankaracharya Temple.",
          "Evening sunset Shikara Ride on Dal Lake.",
          "Night stay Srinagar.",
        ],
        nightStay: "Srinagar",
      },
      {
        day: 6,
        title: "Srinagar → Jammu Drop",
        activities: [
          "Breakfast at hotel.",
          "Checkout.",
          "Drive to Jammu.",
          "Drop at Jammu Tawi Railway Station. Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Gondola cable car phase tickets in Gulmarg must be pre-booked online.",
      "Warm woollens are recommended during Sonmarg and Gulmarg excursions.",
    ],
  },

  // 2. Shimla + Manali + Kasol
  {
    slug: "shimla-manali-kasol-5n-6d",
    name: "Shimla + Manali + Kasol",
    duration: "5 Nights / 6 Days",
    durationBadge: "5N / 6D",
    startingPrice: "₹10,790",
    originalPrice: "₹14,990",
    discount: "₹4,200 Off",
    category: "himalayan",
    categoryLabel: "Himachal Mountain Trio",
    destination: "Himachal",
    location: "Shimla, Kufri, Kasol, Manikaran, Manali & Solang",
    badge: "Himachal Trio 🏔️",
    featuredOrder: 2,
    shortDescription:
      "A Himachal adventure covering Shimla, Kasol and Manali with mountain sightseeing and outdoor experiences.",
    longDescription:
      "The quintessential Himachal backpacker and squad getaway. Stroll the historic colonial Ridge and Mall Road in Shimla, experience the hippie cafe culture, Parvati River vibes, and Manikaran hot springs in Kasol, and plunge into adrenaline adventures in Manali with Solang Valley, Atal Tunnel to Sissu, and ancient Himalayan wooden temples.",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    rating: 4.9,
    reviewsCount: 184,
    highlights: [
      "Shimla",
      "Kufri",
      "Kasol",
      "Manikaran",
      "Manali",
      "Solang Valley",
      "Sissu",
      "Atal Tunnel",
      "Mall Road",
    ],
    itinerary: [
      {
        day: 1,
        title: "Shimla Colonial Heritage & Ridge",
        activities: [
          "Visit: The Ridge, Viceregal Lodge, Jakhu Temple, Christ Church, Shimla Kali Bari, Wood Market, Mall Road, Scandal Point.",
          "Night stay Shimla.",
        ],
        nightStay: "Shimla",
      },
      {
        day: 2,
        title: "Shimla & Kufri Mountain Excursion",
        activities: [
          "Visit: Kufri, Mini Zoo, Green Valley.",
          "Night stay Shimla.",
        ],
        nightStay: "Shimla",
      },
      {
        day: 3,
        title: "Shimla → Kasol & Manikaran",
        activities: [
          "Drive towards Parvati Valley via Sundar Nagar & Pandoh Dam.",
          "Visit: Banglamukhi Temple Ropeway, Vaishno Devi Temple, Manikaran Gurudwara, Manikaran Shiv Mandir, Kasol Market.",
          "Bonfire and music night at camp.",
          "Night stay Kasol.",
        ],
        nightStay: "Kasol",
      },
      {
        day: 4,
        title: "Kasol → Manali Sightseeing",
        activities: [
          "Drive to Manali.",
          "Manali sightseeing: Tibetan Monastery, Buddhist Monastery, Hidimba Devi Temple, Ghatotkach Temple, Jogini Waterfalls, Vashisht Temple.",
          "Evening Mall Road exploration.",
          "Night stay Manali.",
        ],
        nightStay: "Manali",
      },
      {
        day: 5,
        title: "Manali: Solang Valley & Atal Tunnel",
        activities: [
          "Visit: Palchan Bridge, Solang Valley, Paragliding Point, Sissu (depending on weather), Atal Tunnel.",
          "Night stay Manali.",
        ],
        nightStay: "Manali",
      },
      {
        day: 6,
        title: "Manali → Kalka Drop",
        activities: [
          "Breakfast and checkout.",
          "Return drive towards Kalka.",
          "Possible activities en route: River Rafting, Paragliding.",
          "Drop at Kalka. Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Atal Tunnel visit to Sissu is subject to local weather and road clearance.",
      "Adventure sports like paragliding and river rafting are available at personal expense.",
    ],
  },

  // 3. Goa
  {
    slug: "goa-4n-5d",
    name: "Goa",
    duration: "4 Nights / 5 Days",
    durationBadge: "4N / 5D",
    startingPrice: "₹8,880",
    originalPrice: "₹11,999",
    discount: "₹3,119 Off",
    category: "coastal",
    categoryLabel: "Beach & Coastal",
    destination: "Goa",
    location: "North Goa, South Goa & Mandovi Cruise",
    badge: "Beach Fiesta 🌊",
    featuredOrder: 3,
    shortDescription:
      "Sun-soaked beaches, historic Portuguese forts, coastal markets, water activities, and an electrifying evening cruise party.",
    longDescription:
      "Unwind in India's sunshine state with the quintessential Goa holiday experience. Explore the bustling beaches and iconic fort vantage points of North Goa, discover colonial heritage churches and tranquil shores in South Goa, enjoy free leisure time for thrilling water activities, and celebrate with an evening cruise party featuring a live DJ, drinks, and unlimited buffet dinner.",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    rating: 4.8,
    reviewsCount: 168,
    highlights: [
      "North Goa beach hopping: Baga, Calangute, Anjuna, Candolim & Vagator",
      "Historic Fort Aguada overlooking the Arabian Sea",
      "Old Goa heritage: Basilica of Bom Jesus & Se Cathedral",
      "Miramar Beach & scenic Dona Paula viewpoint",
      "Evening cruise party with live DJ music, cocktail/mocktail & buffet dinner",
      "Dedicated free leisure day for beach water activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival and Pickup in Goa",
        activities: [
          "Arrival and pickup from preferred location (airport/station).",
          "Hotel check-in and relaxation.",
          "Beach/local market exploration at your own pace.",
          "Dinner at hotel.",
        ],
        nightStay: "Goa Hotel",
      },
      {
        day: 2,
        title: "North Goa Beaches & Fort Aguada",
        activities: [
          "Fort Aguada historical exploration.",
          "SinQ / Candolim Beach.",
          "Calangute Beach & lively Baga Beach.",
          "Anjuna Beach & scenic cliffs of Vagator Beach.",
          "Return to hotel.",
          "Dinner.",
        ],
        nightStay: "Goa Hotel",
      },
      {
        day: 3,
        title: "South Goa Heritage & Churches",
        activities: [
          "Miramar Beach & Dona Paula viewpoint.",
          "Basilica of Bom Jesus & Se Cathedral.",
          "Mangueshi / Shantadurga Temple.",
          "Return to hotel.",
          "Dinner.",
        ],
        nightStay: "Goa Hotel",
      },
      {
        day: 4,
        title: "Free Day & Evening Party Cruise",
        activities: [
          "Free day for relaxation or self-guided exploration.",
          "Optional water sports activities at own cost.",
          "Evening cruise party: DJ music, cocktail / mocktail, unlimited buffet dinner.",
          "Return to hotel.",
        ],
        nightStay: "Goa Hotel",
      },
      {
        day: 5,
        title: "Breakfast & Departure",
        activities: [
          "Breakfast at hotel.",
          "Hotel check-out.",
          "Departure transfer with fond coastal memories.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Water sports activities on Day 4 are optional and can be booked directly at the beach.",
      "Cruise party includes music, entertainment, welcome drinks, and unlimited buffet dinner.",
    ],
  },

  // 4. Benaras / Varanasi
  {
    slug: "varanasi-2n-3d",
    name: "Benaras / Varanasi",
    duration: "2 Nights / 3 Days",
    durationBadge: "2N / 3D",
    startingPrice: "₹6,499",
    originalPrice: "₹8,999",
    discount: "₹2,500 Off",
    category: "weekend",
    categoryLabel: "Spiritual & Ghats",
    destination: "Uttar Pradesh",
    location: "Varanasi Ghats, Kashi Vishwanath & Sarnath",
    badge: "Spiritual Soul 🪔",
    featuredOrder: 4,
    shortDescription:
      "Experience the spiritual heart of Varanasi through temples, ghats, Ganga Aarti, boat rides and local culture.",
    longDescription:
      "Immerse yourself in the eternal city of Light. Walk along the historic stone ghats of the Holy Ganga, witness the mesmerizing evening Ganga Aarti with thousands of floating lamps, glide across the river on a dawn boat ride, offer prayers at the sacred Kashi Vishwanath and Sankat Mochan temples, and savor legendary street flavors like Banarasi paan and Kashi chaat.",
    image:
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80",
    rating: 4.9,
    reviewsCount: 172,
    highlights: [
      "Ganga Ghats",
      "Ganga Aarti",
      "Boat Ride",
      "Sankat Mochan Temple",
      "Kal Bhairav Temple",
      "Kashi Vishwanath Temple",
      "Annapurna Temple",
      "Manikarnika Ghat",
      "Local markets",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Varanasi & Evening Ganga Aarti",
        activities: [
          "Arrival at Varanasi Junction.",
          "Hotel check-in.",
          "Visit: Ganga, Sankat Mochan Temple, Kal Bhairav Temple, Durga Temple.",
          "Ganga Aarti evening spectacle.",
          "Boat ride across the ghats.",
          "Kashi Chaat Bhandar tasting & local market walk.",
          "Night stay Varanasi.",
        ],
        nightStay: "Varanasi",
      },
      {
        day: 2,
        title: "Kashi Vishwanath Darshan & Ghat Exploration",
        activities: [
          "Visit: Kashi Vishwanath Temple, Annapurna Temple, Manikarnika Ghat.",
          "Free time at the ghats soaking in the spiritual ambiance.",
          "Night stay Varanasi.",
        ],
        nightStay: "Varanasi",
      },
      {
        day: 3,
        title: "Market Exploration & Departure",
        activities: [
          "Breakfast.",
          "Market exploration for Banarasi silk & handicrafts.",
          "Checkout.",
          "Transfer to Varanasi station. Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Morning boat rides offer the best sunrise views over the ghats.",
      "Modest attire is requested when visiting temple shrines.",
    ],
  },

  // 5. East Sikkim with Gangtok
  {
    slug: "east-sikkim-gangtok-4d",
    name: "East Sikkim + Gangtok",
    duration: "3 Nights / 4 Days",
    durationBadge: "3N / 4D",
    startingPrice: "₹6,480",
    originalPrice: "₹8,990",
    discount: "₹2,510 Off",
    category: "himalayan",
    categoryLabel: "Himalayas & Silk Route",
    destination: "Sikkim",
    location: "Aritar, Zuluk, Old Silk Route & Gangtok",
    badge: "Old Silk Route 🏔️",
    featuredOrder: 5,
    shortDescription:
      "Traverse the legendary Old Silk Route via Aritar and Zuluk's hairpin bends, sacred high-altitude lakes, and Gangtok.",
    longDescription:
      "An offbeat Himalayan expedition along the ancient trade paths of the Old Silk Route. Discover the emerald waters of Lampokhri Lake in Aritar, brave the breathtaking hairpin bends of Zuluk and Thambi View Point, pass through Nathang Valley, witness high-altitude Changu Lake (Tsomgo Lake) and Baba Mandir, before soaking in the vibrant pedestrian vibe of Gangtok's MG Marg.",
    image:
      "https://images.unsplash.com/photo-1616190419596-e2839e7380d7?auto=format&fit=crop&w=1200&q=80",
    rating: 4.9,
    reviewsCount: 88,
    highlights: [
      "Emerald Lampokhri Lake & Biswa Vinayak Mandir in Aritar",
      "Historic Old Silk Route, Rongli Market & Hanging Bridge",
      "Thrilling 32 hairpin turns of Zuluk Zig Zag Road & Thambi View Point",
      "High-altitude wonderland of Nathang Valley & Elephant Lake",
      "Sacred Changu (Tsomgo) Lake & Baba Harbhajan Singh Mandir",
      "Evening leisure and cafe culture at Gangtok's MG Marg",
    ],
    itinerary: [
      {
        day: 1,
        title: "Pickup from NJP to Aritar",
        activities: [
          "Pickup from NJP.",
          "Drive towards Aritar.",
          "Sightseeing: Biswa Vinayak Mandir, Namkim View Point, Lampokhri Lake.",
          "Night stay Aritar.",
        ],
        nightStay: "Aritar",
      },
      {
        day: 2,
        title: "Aritar to Padamchen / Zuluk",
        activities: [
          "Aritar checkout.",
          "Drive towards Padamchen / Zuluk.",
          "Sightseeing: Rongli Market, Hanging Bridge, Que Khola Waterfalls, Zuluk Eco Park.",
          "Night stay Padamchen / Zuluk.",
        ],
        nightStay: "Padamchen / Zuluk",
      },
      {
        day: 3,
        title: "Zuluk to Gangtok via Silk Route & Tsomgo",
        activities: [
          "Checkout and drive towards Gangtok.",
          "Sightseeing: Thambi View Point, Zig Zag Road, Nathang Valley, Changu Lake, Tsomgo Ropeway, Elephant Lake, Baba Mandir.",
          "Evening at MG Marg.",
          "Night stay Gangtok.",
        ],
        nightStay: "Gangtok",
      },
      {
        day: 4,
        title: "Gangtok to NJP Drop",
        activities: [
          "Breakfast at hotel.",
          "Scenic drive towards NJP.",
          "Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Sikkim Inner Line permits require 4 passport-size photographs and a government-issued photo ID (Voter ID or Passport preferred; Aadhaar may have restrictions in certain border areas).",
    ],
  },

  // 6. Darjeeling
  {
    slug: "darjeeling-2n-3d",
    name: "Darjeeling",
    duration: "2 Nights / 3 Days",
    durationBadge: "2N / 3D",
    startingPrice: "₹3,880",
    originalPrice: "₹5,499",
    discount: "₹1,619 Off",
    category: "weekend",
    categoryLabel: "Himalayas & Hills",
    destination: "Darjeeling",
    location: "NJP, Darjeeling, Tiger Hill & Mirik Lake",
    badge: "Queen of Hills ☕",
    featuredOrder: 6,
    shortDescription:
      "Witness Tiger Hill's golden sunrise over Kanchenjunga, heritage tea gardens, Mall Road, and peaceful Mirik Lake.",
    longDescription:
      "The quintessential Himalayan getaway to the Queen of the Hills. Catch the legendary early morning dawn illuminating Mount Kanchenjunga from Tiger Hill, explore historic monasteries, Himalayan mountaineering heritage, and aromatic tea estates. Conclude your mountain holiday winding past pine-forested Lepchajagat, Pashupati Market, and tranquil Mirik Lake.",
    image:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
    rating: 4.8,
    reviewsCount: 110,
    highlights: [
      "Legendary early morning sunrise at Tiger Hill over Kanchenjunga",
      "Batasia Loop & historic Ghum Monastery",
      "Himalayan Mountaineering Institute (HMI) & Darjeeling Zoo",
      "Darjeeling Ropeway & Peace Pagoda",
      "Evening strolls and hot momos at Chowrasta / Mall Road",
      "Scenic drive via Lepchajagat, Pashupati Market & Mirik Lake",
    ],
    itinerary: [
      {
        day: 1,
        title: "Pickup from NJP to Darjeeling",
        activities: [
          "Pickup from NJP railway station.",
          "Scenic drive towards Darjeeling with mountain sightseeing.",
          "Hotel check-in.",
          "Evening visit: Observatory Hill, Mahakal Mandir, Mall Road, local market and authentic mountain food.",
          "Night stay Darjeeling.",
        ],
        nightStay: "Darjeeling",
      },
      {
        day: 2,
        title: "Tiger Hill Sunrise & Darjeeling Sightseeing",
        activities: [
          "Early morning trip: Tiger Hill sunrise, Batasia Loop, Ghum Monastery, Ghum Station.",
          "Return to hotel for breakfast.",
          "Later visit: Tea Estate, Himalayan Mountaineering Institute, Darjeeling Ropeway, Darjeeling Zoo, Peace Pagoda, Japanese Temple.",
          "Evening leisurely time at Mall Road.",
          "Night stay Darjeeling.",
        ],
        nightStay: "Darjeeling",
      },
      {
        day: 3,
        title: "Darjeeling to NJP via Mirik",
        activities: [
          "Breakfast and hotel checkout.",
          "Drive towards NJP.",
          "En-route stops: Lepchajagat, Simana View Point, Pashupati Market, Gopal Dhara Tea Estate, Mirik Lake.",
          "Drop at NJP station. Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Tiger Hill departure is typically at 4:00 AM; warm woollens are advised.",
      "Client Note: Pashupati Market is located near the Indo-Nepal border area. Valid Government photo ID is required for access.",
    ],
    borderNoticeFlag: true,
  },

  // 7. Dooars Nature Escape
  {
    slug: "dooars-nature-escape-2n-3d",
    name: "Dooars Nature Escape",
    duration: "2 Nights / 3 Days",
    durationBadge: "2N / 3D",
    startingPrice: "₹4,690",
    originalPrice: "₹6,490",
    discount: "₹1,800 Off",
    category: "weekend",
    categoryLabel: "Forests, Rivers & Foothills",
    destination: "West Bengal",
    location: "Samsing, Suntalekhola, Rocky Island, Jhalong & Bindu",
    badge: "Nature Escape 🍃",
    featuredOrder: 7,
    shortDescription:
      "A peaceful nature escape through Dooars' forests, tea gardens, rivers and scenic border landscapes.",
    longDescription:
      "Escape to the lush subtropical foothills of the Eastern Himalayas in the Dooars. Wind through endless emerald tea gardens and dense forest reserves, walk the iconic Suntalekhola suspension bridge over mountain streams, relax by the boulder-strewn banks of Murti River and Rocky Island, and visit the serene riverside border hamlets of Jhalong and Bindu overlooking Bhutan.",
    image:
      "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1200&q=80",
    rating: 4.8,
    reviewsCount: 94,
    highlights: [
      "Samsing Valley",
      "Tea Gardens",
      "Suntalekhola",
      "Rocky Island",
      "Murti River",
      "Jhalong",
      "Jaldhaka",
      "Bindu",
      "Tista Barrage",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival at Mal Junction → Samsing & Suntalekhola",
        activities: [
          "Arrival at Mal Junction.",
          "Scenic drive through tea gardens and forests.",
          "Hotel check-in.",
          "Visit: Samsing Valley & Tea Gardens, Suntalekhola Hanging Bridge, Rocky Island, Murti River.",
          "Evening tea and snacks.",
          "Dinner and overnight stay.",
        ],
        nightStay: "Dooars Homestay / Resort",
      },
      {
        day: 2,
        title: "Jhalong, Jaldhaka & Bindu",
        activities: [
          "Visit: Jhalong, Jaldhaka Hydel Project, Bindu / Indo-Bhutan Border.",
          "Return to homestay.",
          "Dinner and overnight stay.",
        ],
        nightStay: "Dooars Homestay / Resort",
      },
      {
        day: 3,
        title: "Dooars → New Mal Junction / NJP Drop",
        activities: [
          "Breakfast and checkout.",
          "Scenic drive through forests and tea gardens.",
          "Transfer to New Mal Junction / NJP via Tista Barrage.",
          "Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Client Note: Bindu is located on the Indo-Bhutan border area. Government photo ID required.",
    ],
    borderNoticeFlag: true,
  },

  // 8. Meghalaya + Kamakhya
  {
    slug: "meghalaya-kamakhya-6d",
    name: "Meghalaya + Kamakhya",
    duration: "5 Nights / 6 Days",
    durationBadge: "5N / 6D",
    startingPrice: "₹11,990",
    originalPrice: "₹15,990",
    discount: "₹4,000 Off",
    category: "himalayan",
    categoryLabel: "North East & Waterfalls",
    destination: "Meghalaya",
    location: "Shillong, Cherrapunjee, Dawki & Kamakhya",
    badge: "Abode of Clouds 🌧️",
    featuredOrder: 8,
    shortDescription:
      "Roaring waterfalls of Cherrapunjee, living root bridges, crystal-clear Dawki River waters, and sacred Kamakhya Temple.",
    longDescription:
      "Immerse yourself in the Abode of Clouds on this spellbinding North East India adventure. Marvel at the dramatic cascades of Nohkalikai, Wei Sawdong, and Krangsuri, trek across mystical single living root bridges in Mawlynnong (Asia's cleanest village), glide over the transparent waters of Dawki River, gaze into the dizzying depths of Laitlum Canyon, and receive sacred blessings at Kamakhya Temple.",
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80",
    rating: 4.9,
    reviewsCount: 153,
    highlights: [
      "Scenic Umiam Lake and Elephant Falls",
      "Cherrapunjee's Wei Sawdong, Nohkalikai, and Seven Sisters Falls",
      "Arwah and Mawsmai limestone cave explorations",
      "Living Root Bridge and Mawlynnong Cleanest Village",
      "Crystal clear Umngot River at Dawki & Indo-Bangladesh Border",
      "Turquoise waters of Krangsuri and Phe Phe Falls",
      "Grand vistas at Laitlum Canyon & Kamakhya Temple darshan",
    ],
    itinerary: [
      {
        day: 1,
        title: "Pickup from Kamakhya to Cherrapunjee",
        activities: [
          "Pickup from Kamakhya Railway Station.",
          "Drive towards Shillong / Cherrapunjee.",
          "En-route: Umiam Lake, Borapani View Point, Elephant Falls.",
          "Night stay Cherrapunjee.",
        ],
        nightStay: "Cherrapunjee",
      },
      {
        day: 2,
        title: "Cherrapunjee Waterfalls & Caves",
        activities: [
          "Arwah Cave & Garden of Caves.",
          "Wei Sawdong Falls & Nohkalikai Falls.",
          "Seven Sisters Falls & Eco Park.",
          "Mawsmai Cave, Wakaba Falls & Lyngkasiar Waterfalls.",
          "Night stay Cherrapunjee.",
        ],
        nightStay: "Cherrapunjee",
      },
      {
        day: 3,
        title: "Mawlynnong Clean Village & Dawki River",
        activities: [
          "Drive towards Mawlynnong.",
          "Sightseeing: Mawlynnong Village, Single Root Bridge.",
          "Dawki River (crystal clear boating) & Indo-Bangladesh Border.",
          "Night stay Mawlynnong.",
        ],
        nightStay: "Mawlynnong",
      },
      {
        day: 4,
        title: "Phe Phe & Krangsuri Falls to Shillong",
        activities: [
          "Start early.",
          "En-route: Phe Phe Falls, Krangsuri Falls.",
          "Night stay Shillong.",
        ],
        nightStay: "Shillong",
      },
      {
        day: 5,
        title: "Laitlum Canyon to Kamakhya",
        activities: [
          "Laitlum Canyon panoramic viewpoints.",
          "Umananda Balaji Temple.",
          "Night stay Kamakhya.",
        ],
        nightStay: "Kamakhya",
      },
      {
        day: 6,
        title: "Kamakhya Temple Darshan & Departure",
        activities: [
          "Early morning: Kamakhya Temple darshan.",
          "Breakfast.",
          "Checkout by 12 PM.",
          "Drop at Kamakhya Station. Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Boating at Dawki is subject to seasonal river flow and weather.",
      "Good grip footwear is recommended for waterfall walks and cave exploring.",
      "Client Note: Dawki includes a visit to the India-Bangladesh border outpost.",
    ],
    borderNoticeFlag: true,
  },

  // 9. Pelling + Chayataal (West Sikkim Package)
  {
    slug: "pelling-chayataal-west-sikkim-4d",
    name: "Pelling + Chayataal (West Sikkim)",
    duration: "3 Nights / 4 Days",
    durationBadge: "3N / 4D",
    startingPrice: "₹6,980",
    originalPrice: "₹9,490",
    discount: "₹2,510 Off",
    category: "himalayan",
    categoryLabel: "West Sikkim Mountain Retreat",
    destination: "Sikkim",
    location: "Pelling, Chayataal, Kaluk & Hee-Patal",
    badge: "West Sikkim 🌄",
    featuredOrder: 9,
    shortDescription:
      "A West Sikkim escape covering Pelling, Chayataal, waterfalls, monasteries and mountain viewpoints.",
    longDescription:
      "The client's official West Sikkim package connecting the majestic viewpoints of Pelling with the tranquil offbeat hamlet of Chayataal. Marvel at cascading Kanchenjunga Falls, make a wish at sacred Khecheopalri Lake, walk the thrilling glass-bottom Pelling Sky Walk, cross India's second-highest suspension bridge at Singshore, and absorb silent mountain views amidst the heritage monasteries of Kaluk and Rinchenpong.",
    image:
      "https://images.unsplash.com/photo-1588714477688-cf28a50e94f7?auto=format&fit=crop&w=1200&q=80",
    rating: 4.8,
    reviewsCount: 78,
    highlights: [
      "Kanchenjunga Falls",
      "Khecheopalri Lake",
      "Rimbi Orange Garden",
      "Rabdentse Ruins",
      "Pemayangtse Monastery",
      "Pelling Sky Walk",
      "Changey Waterfall",
      "Singshore Suspension Bridge",
      "Chayataal Lake",
      "Kaluk Village",
      "Rinchenpong Monastery",
    ],
    itinerary: [
      {
        day: 1,
        title: "NJP / Siliguri / Bagdogra → Pelling",
        activities: [
          "Pickup from NJP / Siliguri Bus Stand / Bagdogra Airport.",
          "Transfer to Pelling.",
          "Leisure time and local bazaar exploration.",
          "Night stay Pelling.",
        ],
        nightStay: "Pelling",
      },
      {
        day: 2,
        title: "Pelling Local Sightseeing",
        activities: [
          "Visit: Kanchenjunga Falls, Khecheopalri Lake, Rimbi Orange Garden, Rimbi River, Rabdentse Ruins, Pemayangtse Monastery.",
          "Night stay Pelling.",
        ],
        nightStay: "Pelling",
      },
      {
        day: 3,
        title: "Pelling → Chayataal / Hee-Patal",
        activities: [
          "Visit: Pelling Sky Walk, Changey Waterfall, Singshore Suspension Bridge, Chayataal Lake, Chayataal Mahatma Teyongsi Sirijunga Statue Complex.",
          "Night stay Chayataal.",
        ],
        nightStay: "Chayataal",
      },
      {
        day: 4,
        title: "Chayataal → NJP / Siliguri Drop",
        activities: [
          "Visit: Kaluk Village, Rinchenpong Monastery.",
          "Drop at NJP / Siliguri. Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Pelling + Chayataal is Moving Mania's official West Sikkim tour package.",
      "Clear mountain views of Kanchenjunga are best experienced in the early morning.",
    ],
  },

  // 10. Arunachal + Kaziranga
  {
    slug: "arunachal-kaziranga-8n-9d",
    name: "Arunachal + Kaziranga",
    duration: "8 Nights / 9 Days",
    durationBadge: "8N / 9D",
    startingPrice: "₹22,480",
    originalPrice: "₹27,990",
    discount: "₹5,510 Off",
    category: "himalayan",
    categoryLabel: "Wild North East & Monasteries",
    destination: "Arunachal",
    location: "Guwahati, Bhalukpong, Dirang, Tawang & Kaziranga",
    badge: "Land of Dawn 🦏",
    featuredOrder: 10,
    shortDescription:
      "An Arunachal Pradesh adventure through Tawang combined with a Kaziranga jungle experience.",
    longDescription:
      "A legendary expedition uniting the mystical Buddhist heights of Arunachal Pradesh with the untamed wilderness of Kaziranga National Park. Cross towering Sela Pass at 13,700 feet, seek solace at India's largest monastery in Tawang, visit high-altitude Madhuri Lake and Bum La Pass near the border, marvel at Nuranang Falls, and conclude with a morning wildlife safari in Kaziranga tracking the endangered one-horned rhinoceros.",
    image:
      "https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=1200&q=80",
    rating: 4.9,
    reviewsCount: 126,
    highlights: [
      "Kamakhya Temple",
      "Bhalukpong",
      "Tipi Orchid Sanctuary",
      "Dirang",
      "Sela Pass",
      "Sela Lake",
      "Tawang",
      "Tawang Monastery",
      "Bum La Pass",
      "Madhuri Lake",
      "Nuranang Falls",
      "Kaziranga",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival at Guwahati",
        activities: [
          "Arrival at Guwahati Station.",
          "Visit Kamakhya Temple.",
          "Night stay Guwahati.",
        ],
        nightStay: "Guwahati",
      },
      {
        day: 2,
        title: "Guwahati → Bhalukpong",
        activities: [
          "Drive towards Arunachal border.",
          "Visit: Mahamrityunjay Shiva Mandir.",
          "Night stay Bhalukpong.",
        ],
        nightStay: "Bhalukpong",
      },
      {
        day: 3,
        title: "Bhalukpong → Dirang",
        activities: [
          "Visit: Tipi Orchid Sanctuary, Nag Temple, Dirang Monastery.",
          "Night stay Dirang.",
        ],
        nightStay: "Dirang",
      },
      {
        day: 4,
        title: "Dirang → Tawang via Sela Pass",
        activities: [
          "Visit: Sela Pass (13,700 ft), Sela Lake, Jaswant Garh War Memorial.",
          "Night stay Tawang.",
        ],
        nightStay: "Tawang",
      },
      {
        day: 5,
        title: "Tawang Local Sightseeing",
        activities: [
          "Visit: Tawang Monastery, Giant Buddha Statue, War Memorial.",
          "Night stay Tawang.",
        ],
        nightStay: "Tawang",
      },
      {
        day: 6,
        title: "Tawang: Bum La & Madhuri Lake",
        activities: [
          "Visit: Madhuri Lake (Sangetsar Tso), Bum La Pass, PTSo Lake.",
          "Night stay Tawang.",
        ],
        nightStay: "Tawang",
      },
      {
        day: 7,
        title: "Tawang → Bomdila",
        activities: [
          "Visit: Bomdila Monastery, Nuranang Falls (Jang Falls).",
          "Night stay Bomdila.",
        ],
        nightStay: "Bomdila",
      },
      {
        day: 8,
        title: "Bomdila → Kaziranga",
        activities: [
          "Early departure towards Assam plains.",
          "Night stay Kaziranga.",
        ],
        nightStay: "Kaziranga",
      },
      {
        day: 9,
        title: "Kaziranga Jungle Safari → Guwahati Drop",
        activities: [
          "Morning Kaziranga Jungle Safari.",
          "Lunch.",
          "Depart for Guwahati.",
          "Return train / flight drop. Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Inner Line Permit (ILP) is required for Arunachal Pradesh.",
      "Bum La Pass visit is subject to Indian Army clearance and local weather.",
    ],
  },

  // =========================================================================
  // REMAINING 10 TOURS (APPEAR AFTER THE FEATURED 10)
  // =========================================================================

  // 11. Rajasthan
  {
    slug: "rajasthan-6n-7d",
    name: "Rajasthan",
    duration: "6 Nights / 7 Days",
    durationBadge: "6N / 7D",
    startingPrice: "₹14,990",
    originalPrice: "₹18,990",
    discount: "₹4,000 Off",
    category: "heritage",
    categoryLabel: "Heritage & Desert",
    destination: "Rajasthan",
    location: "Jaipur, Udaipur, Jodhpur & Jaisalmer",
    badge: "Royal Heritage 🏰",
    shortDescription:
      "Explore royal palaces, majestic hill forts, serene lakes, and an authentic desert camp night under starlit skies at Sam Sand Dunes.",
    longDescription:
      "Journey across Rajasthan's most iconic royal cities. Start in the Pink City of Jaipur exploring historic forts and bustling bazaars, travel to the romantic City of Lakes Udaipur, witness the blue panorama from Mehrangarh Fort in Jodhpur, and conclude in the golden desert oasis of Jaisalmer with camel safaris, cultural folk performances, and overnight desert camping.",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
    rating: 4.9,
    reviewsCount: 142,
    highlights: [
      "Jaipur's iconic Amber Fort, Nahargarh Fort, and City Palace",
      "Scenic drive and boat ride across Udaipur's Lake Pichola",
      "Grand Mehrangarh Fort and Jaswant Thada in Jodhpur",
      "Living Jaisalmer Fort (Sonar Killa) and historic Havelis",
      "Sunset Camel Safari and luxury desert camp night at Sam Sand Dunes",
      "Traditional Rajasthani folk dance, bonfire & authentic buffet dinner",
    ],
    itinerary: [
      {
        day: 1,
        title: "Pickup from Jaipur Station & Local Sightseeing",
        activities: [
          "Pickup from Jaipur railway station.",
          "Hotel check-in and refresh.",
          "Sightseeing: Birla Mandir, Albert Hall Museum, Hawa Mahal (outside view).",
          "Evening leisure at local markets.",
          "Night stay in Jaipur.",
        ],
        nightStay: "Jaipur",
      },
      {
        day: 2,
        title: "Jaipur Heritage Forts & Shopping",
        activities: [
          "Amber Fort (elephant ride optional).",
          "City Palace & Jantar Mantar observatory.",
          "Nahargarh Fort & Jaigarh Fort panoramic viewpoints.",
          "Evening shopping at Bapu Bazaar and Johari Bazaar.",
          "Night stay in Jaipur.",
        ],
        nightStay: "Jaipur",
      },
      {
        day: 3,
        title: "Jaipur to Udaipur via Chittorgarh",
        activities: [
          "After breakfast, scenic drive to Udaipur.",
          "Optional en-route stop at Chittorgarh Fort.",
          "Arrive in Udaipur and hotel check-in.",
          "Evening boat ride at Lake Pichola & visit to Fateh Sagar Lake.",
          "Night stay in Udaipur.",
        ],
        nightStay: "Udaipur",
      },
      {
        day: 4,
        title: "Udaipur Sightseeing & Drive to Jodhpur",
        activities: [
          "Udaipur sightseeing: City Palace, Jagdish Temple, Saheliyon Ki Bari.",
          "After lunch, drive to Jodhpur.",
          "Hotel check-in and relax.",
          "Evening walk through the Clock Tower Market.",
          "Night stay in Jodhpur.",
        ],
        nightStay: "Jodhpur",
      },
      {
        day: 5,
        title: "Jodhpur Sightseeing to Jaisalmer",
        activities: [
          "After breakfast: Mehrangarh Fort and Jaswant Thada.",
          "Later drive towards Jaisalmer.",
          "Evening sunset experience at Gadisar Lake.",
          "Night stay in Jaisalmer.",
        ],
        nightStay: "Jaisalmer",
      },
      {
        day: 6,
        title: "Jaisalmer Forts & Sam Sand Dunes Desert Camp",
        activities: [
          "Jaisalmer sightseeing: Jaisalmer Fort (Sonar Killa), Patwon Ki Haveli, Salim Singh Ki Haveli.",
          "Afternoon transfer to Sam Sand Dunes.",
          "Camel Safari across the dunes.",
          "Cultural folk dance show, bonfire & Rajasthani dinner.",
          "Night stay at luxury desert camp.",
        ],
        nightStay: "Sam Sand Dunes Camp",
      },
      {
        day: 7,
        title: "Jaisalmer to Jaipur Drop",
        activities: [
          "Drive from Jaisalmer to Jaipur (approx. 9 hour drive).",
          "Drop at Jaipur Airport / Railway Station.",
          "Tour ends with unforgettable memories.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Comfortable walking shoes are recommended for exploring forts and palaces.",
      "Camel safari, cultural performances, and desert dinner are included at Sam Sand Dunes camp.",
    ],
  },

  // 12. Kerala – Kanyakumari Special Group Tour
  {
    slug: "kerala-kanyakumari-9d",
    name: "Kerala – Kanyakumari Special Group Tour",
    duration: "8 Nights / 9 Days",
    durationBadge: "8N / 9D",
    startingPrice: "₹17,980",
    originalPrice: "₹22,999",
    discount: "₹5,019 Off",
    category: "coastal",
    categoryLabel: "Beach & Backwaters",
    destination: "Kerala",
    location: "Kochi, Munnar, Thekkady, Alleppey, Kanyakumari & Kovalam",
    badge: "Special Group Tour 🌴",
    shortDescription:
      "A grand South India circuit spanning Munnar's tea hills, Alleppey backwaters, Kanyakumari sunrise, and Kovalam beaches.",
    longDescription:
      "Experience the full kaleidoscope of God's Own Country and the southern tip of the Indian subcontinent. Journey from the spice-scented hills and tea plantations of Munnar to the wildlife corridors of Thekkady and serene backwaters of Alleppey. Cap your grand expedition at Kanyakumari witnessing sunrise where three oceans converge, then relax on the golden shores of Kovalam.",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    rating: 4.9,
    reviewsCount: 195,
    highlights: [
      "Scenic mountain drive through misty tea gardens to Munnar",
      "Mattupetty Dam, Kundala Lake & Echo Point",
      "Spice plantations and nature trails in Thekkady",
      "Tranquil backwaters and natural serenity in Alleppey",
      "Sunrise at Kanyakumari, Vivekananda Rock Memorial & Thiruvalluvar Statue",
      "Idyllic palm-fringed beaches of Kovalam",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival at Kochi",
        activities: [
          "Arrival at Kochi.",
          "Hotel check-in.",
          "Kochi local sightseeing and leisure.",
          "Night stay Kochi.",
        ],
        nightStay: "Kochi",
      },
      {
        day: 2,
        title: "Kochi to Munnar Scenic Drive",
        activities: [
          "Drive to Munnar through scenic mountain roads and tea gardens.",
          "Visit viewpoints and waterfalls en-route.",
          "Night stay Munnar.",
        ],
        nightStay: "Munnar",
      },
      {
        day: 3,
        title: "Munnar Tea Gardens & Lakes",
        activities: [
          "Tea Garden walks.",
          "Echo Point.",
          "Mattupetty Dam.",
          "Kundala Lake.",
          "Night stay Munnar.",
        ],
        nightStay: "Munnar",
      },
      {
        day: 4,
        title: "Munnar to Thekkady",
        activities: [
          "Drive to Thekkady.",
          "Local sightseeing and spice plantation experience.",
          "Night stay Thekkady.",
        ],
        nightStay: "Thekkady",
      },
      {
        day: 5,
        title: "Thekkady to Alleppey Backwaters",
        activities: [
          "Drive to Alleppey.",
          "Enjoy backwaters and natural scenery.",
          "Night stay Alleppey.",
        ],
        nightStay: "Alleppey",
      },
      {
        day: 6,
        title: "Alleppey to Kanyakumari",
        activities: [
          "Drive towards Kanyakumari.",
          "Evening seaside experience at the southern tip.",
          "Night stay Kanyakumari.",
        ],
        nightStay: "Kanyakumari",
      },
      {
        day: 7,
        title: "Kanyakumari Sightseeing & Sunrise",
        activities: [
          "Early morning sunrise over the ocean confluence.",
          "Vivekananda Rock Memorial & Thiruvalluvar Statue.",
          "Local coastal sightseeing.",
          "Night stay Kanyakumari.",
        ],
        nightStay: "Kanyakumari",
      },
      {
        day: 8,
        title: "Kanyakumari to Kovalam Beach",
        activities: [
          "Drive to Kovalam.",
          "Beach and sea experience.",
          "Night stay Kovalam.",
        ],
        nightStay: "Kovalam",
      },
      {
        day: 9,
        title: "Kovalam to Thiruvananthapuram Drop",
        activities: [
          "Kovalam local sightseeing.",
          "Drop at Thiruvananthapuram station.",
          "Tour concludes.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Ferry tickets to Vivekananda Rock Memorial are subject to sea weather conditions on the day.",
    ],
  },

  // 13. Haridwar + Rishikesh + Dehradun + Mussoorie
  {
    slug: "haridwar-rishikesh-dehradun-mussoorie-5d",
    name: "Haridwar + Rishikesh + Dehradun + Mussoorie",
    duration: "4 Nights / 5 Days",
    durationBadge: "4N / 5D",
    startingPrice: "₹9,990",
    originalPrice: "₹13,500",
    discount: "₹3,510 Off",
    category: "himalayan",
    categoryLabel: "Spiritual & Foothills",
    destination: "Uttarakhand",
    location: "Haridwar, Rishikesh, Dehradun & Mussoorie",
    badge: "Devbhoomi Trail ✨",
    shortDescription:
      "Divine evening Ganga Aarti, iconic suspension bridges, colonial Dehradun landmarks, and misty Mussoorie waterfalls.",
    longDescription:
      "A complete Uttarakhand journey encompassing the spiritual heartlands of Haridwar and Rishikesh with the charming Himalayan hill retreat of Mussoorie. Witness celestial Ganga Aartis, cross the sacred Ram and Laxman Jhulas, explore Beatles Ashram and Dehradun's Robber's Cave, and soak in cascading mountain views at Kempty Falls and Dalai Hills.",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    rating: 4.9,
    reviewsCount: 134,
    highlights: [
      "Haridwar sacred temples & evening Ganga Aarti",
      "Rishikesh jhulas, Beatles Ashram & Triveni Ghat evening Aarti",
      "Dehradun's Robber's Cave (Gucchu Pani) & Sahastradhara springs",
      "Forest Research Institute (FRI) colonial architecture",
      "Mussoorie's Kempty Falls, Dalai Hills & Company Garden",
      "Cool mountain air and sunset vistas across the Doon Valley",
    ],
    itinerary: [
      {
        day: 1,
        title: "Haridwar Spiritual Tour & Ganga Aarti",
        activities: [
          "Haridwar: Mansa Devi Mandir, Chandi Mandir, Daksheshwar Shiv Mandir, Soti Kund, Pilot Baba Mandir, Paradeshwar Mandir / Harihar Ashram, Rudraksha Tree, Pawan Dham, Vaishno Devi Temple, Bharat Mata Mandir.",
          "Evening Ganga Aarti.",
          "Night stay Haridwar.",
        ],
        nightStay: "Haridwar",
      },
      {
        day: 2,
        title: "Rishikesh Exploration & Triveni Ghat Aarti",
        activities: [
          "Rishikesh: Laxman Jhula, Tera Manzil Temple, Byaasi Beach, Ram Jhula, Parmarth Niketan, Beatles Ashram / Chaurasi Kutiya, Janki Jhula, Bharat Mandir.",
          "Evening Ganga Aarti at Triveni Ghat.",
          "Night stay Rishikesh.",
        ],
        nightStay: "Rishikesh",
      },
      {
        day: 3,
        title: "Dehradun Sightseeing",
        activities: [
          "Drive to Dehradun.",
          "Gucchu Pani / Robber's Cave.",
          "Tapkeshwar Mahadev Mandir.",
          "Sahastradhara natural springs.",
          "Forest Research Institute (FRI).",
          "Night stay Dehradun.",
        ],
        nightStay: "Dehradun",
      },
      {
        day: 4,
        title: "Mussoorie Queen of the Hills",
        activities: [
          "Mussoorie: Prakasheshwar Mahadev Mandir, Bhatta Falls, Mussoorie Lake, Company Garden, Dalai Hills, Dalai Hills Buddha Temple, Kempty Falls.",
          "Night stay Mussoorie.",
        ],
        nightStay: "Mussoorie",
      },
      {
        day: 5,
        title: "Mussoorie to Haridwar Station Drop",
        activities: [
          "Breakfast.",
          "Checkout around 12 PM.",
          "Drive to Haridwar station (expected arrival around evening).",
          "Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Modest attire is requested when visiting temple shrines in Haridwar and Rishikesh.",
    ],
  },

  // 14. Adi Kailash + Om Parvat + Panchachulli
  {
    slug: "adi-kailash-om-parvat-panchachulli-7d",
    name: "Adi Kailash + Om Parvat + Panchachulli",
    duration: "6 Nights / 7 Days",
    durationBadge: "6N / 7D",
    startingPrice: "₹24,980",
    originalPrice: "₹29,990",
    discount: "₹5,010 Off",
    category: "himalayan",
    categoryLabel: "High Altitude Sacred Himalayas",
    destination: "Uttarakhand",
    location: "Dharchula, Gunji, Adi Kailash, Om Parvat & Panchachulli",
    badge: "Sacred Expedition 🕉️",
    shortDescription:
      "Sacred Himalayan yatra to miraculous Om Parvat, holy Adi Kailash, Narayan Swami Ashram, and Panchachulli Base Camp.",
    longDescription:
      "A once-in-a-lifetime high altitude pilgrimage to the deeply sacred frontiers of the Kumaon Himalayas. Pay homage at Kainchi Dham, gaze in awe at the natural snow-formation of 'Om' on Om Parvat, perform parikrama near sacred Adi Kailash, soak in spiritual peace at Narayan Swami Ashram, and witness the towering majesty of the five peaks of Panchachulli at Duktu Zero Point.",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    rating: 5.0,
    reviewsCount: 76,
    highlights: [
      "Blessings at Neem Karoli Baba Mandir (Kainchi Dham)",
      "Darshan of the miraculous sacred snow-inscribed Om Parvat",
      "Pilgrimage to holy Adi Kailash and high altitude Himalayan shrines",
      "Peaceful meditation at historic Narayan Swami Ashram",
      "Panchachulli Base Camp and Zero Point trek at Duktu / Dantu",
      "Cultural immersion in remote Kumaon border villages",
    ],
    itinerary: [
      {
        day: 1,
        title: "Lalkuan to Dharchula via Kainchi Dham",
        activities: [
          "Lalkuan to Dharchula journey.",
          "En-route: Neem Karoli Baba Mandir (Kainchi Dham) & Debu Ganesh Mandir.",
          "Night stay Dharchula.",
        ],
        nightStay: "Dharchula",
      },
      {
        day: 2,
        title: "Dharchula to Gunji & Om Parvat Darshan",
        activities: [
          "Early morning departure.",
          "Visit sacred Om Parvat.",
          "Night stay Gunji.",
        ],
        nightStay: "Gunji",
      },
      {
        day: 3,
        title: "Gunji to Adi Kailash & Narayan Ashram",
        activities: [
          "Gunji checkout.",
          "Visit: Adi Kailash, Narayan Swami Ashram.",
          "Night stay Narayan Ashram / Siso Village.",
        ],
        nightStay: "Narayan Ashram / Siso Village",
      },
      {
        day: 4,
        title: "Panchachulli Base Camp & Zero Point",
        activities: [
          "Early morning departure.",
          "Visit: Panchachulli Base Camp / Duktu, Panchachulli Zero Point.",
          "Night stay Dantu Village.",
        ],
        nightStay: "Dantu Village",
      },
      {
        day: 5,
        title: "Acclimatization & Rest Day at Dantu",
        activities: [
          "Rest day for acclimatization and village walk.",
          "Night stay Dantu.",
        ],
        nightStay: "Dantu Village",
      },
      {
        day: 6,
        title: "Dantu to Dharchula & Nepal Border Visit",
        activities: [
          "Checkout from Dantu.",
          "Drive towards Dharchula.",
          "Cross Nepal border and visit local Nepali market/temple as specified by client itinerary.",
          "Night stay Dharchula.",
        ],
        nightStay: "Dharchula",
      },
      {
        day: 7,
        title: "Dharchula to Lalkuan Drop",
        activities: [
          "Checkout.",
          "Drive Dharchula to Lalkuan.",
          "Train departure at night.",
          "Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "High altitude tour: Inner Line Permit and medical fitness certificate are required for Indian citizens.",
      "Client Note: Cross border visit to Nepali market/temple is subject to local border gate regulations and valid Government photo ID.",
    ],
    borderNoticeFlag: true,
  },

  // 15. Meghalaya (3N / 4D)
  {
    slug: "meghalaya-3n-4d",
    name: "Meghalaya",
    duration: "3 Nights / 4 Days",
    durationBadge: "3N / 4D",
    startingPrice: "₹9,490",
    originalPrice: "₹12,490",
    discount: "₹3,000 Off",
    category: "himalayan",
    categoryLabel: "North East & Waterfalls",
    destination: "Meghalaya",
    location: "Shillong, Dawki, Mawlynnong & Cherrapunji",
    badge: "Waterfalls & Caves 🌧️",
    shortDescription:
      "A scenic Meghalaya group tour covering Shillong, Dawki, Mawlynnong and Cherrapunji.",
    longDescription:
      "Experience the breathtaking beauty of Meghalaya on this compact 4-day group journey. From sacred hill temples and tranquil Umiam Lake in Shillong, to the crystal-clear waters of Dawki River and the living root bridges of Asia's cleanest village Mawlynnong, before immersing in the majestic waterfalls and limestone caves of Cherrapunji.",
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80",
    rating: 4.8,
    reviewsCount: 89,
    highlights: [
      "Kamakhya Temple",
      "Umananda Temple",
      "Umiam Lake",
      "Dawki River",
      "India-Bangladesh Border",
      "Mawlynnong",
      "Living Root Bridge",
      "Balancing Rock",
      "Seven Sisters Waterfalls",
      "Mawsmai Cave",
      "Nohkalikai Waterfalls",
      "Elephant Falls",
      "Shillong Peak",
    ],
    itinerary: [
      {
        day: 1,
        title: "Guwahati / Kamakhya → Shillong",
        activities: [
          "Arrival at Guwahati / Kamakhya Railway Station.",
          "Visit: Kamakhya Temple, Umananda Temple, Umiam Lake.",
          "Night stay Shillong.",
        ],
        nightStay: "Shillong",
      },
      {
        day: 2,
        title: "Shillong → Cherrapunji",
        activities: [
          "Visit: Dawki River, India-Bangladesh Border, Mawlynnong, Living Root Bridge, Balancing Rock.",
          "Night stay Cherrapunji.",
        ],
        nightStay: "Cherrapunji",
      },
      {
        day: 3,
        title: "Cherrapunji Sightseeing",
        activities: [
          "Visit: Garden of Caves, Seven Sisters Waterfalls, Mawsmai Cave, Eco Park, Arwah Caves, Nohkalikai Waterfalls.",
          "Night stay Cherrapunji.",
        ],
        nightStay: "Cherrapunji",
      },
      {
        day: 4,
        title: "Cherrapunji → Guwahati / Kamakhya Drop",
        activities: [
          "Visit: Elephant Falls, Air Force Museum, Shillong Peak, Lady Hydari Park.",
          "Drop at Guwahati / Kamakhya.",
          "Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Client Note: Includes a visit to the India-Bangladesh border area at Dawki.",
    ],
    borderNoticeFlag: true,
  },

  // 16. Kumaon Himalaya
  {
    slug: "kumaon-himalaya-6n-7d",
    name: "Kumaon Himalaya",
    duration: "6 Nights / 7 Days",
    durationBadge: "6N / 7D",
    startingPrice: "₹14,780",
    originalPrice: "₹18,990",
    discount: "₹4,210 Off",
    category: "himalayan",
    categoryLabel: "Himalayas & Hill Stations",
    destination: "Uttarakhand",
    location: "Nainital, Kausani, Munsiyari & Patal Bhuvaneshwar",
    badge: "Himalayan Vista 🏔️",
    shortDescription:
      "A Himalayan journey through Nainital, Kausani, Munsiyari and Patal Bhuvaneshwar.",
    longDescription:
      "Journey deep into the heart of the Kumaon Himalayas on this 7-day mountain circuit. Experience the serene emerald lakes and colonial charm of Nainital, seek spiritual serenity at Kainchi Dham, gaze upon panoramic Himalayan peaks from Kausani, explore the rugged high-altitude beauty and waterfalls of Munsiyari, and venture into the mystical subterranean caves of Patal Bhuvaneshwar.",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    rating: 4.8,
    reviewsCount: 104,
    highlights: [
      "Nainital",
      "Naukuchiatal",
      "Bhimtal",
      "Sattal",
      "Kainchi Dham",
      "Ranikhet",
      "Kausani",
      "Munsiyari",
      "Birthi Waterfalls",
      "Patal Bhuvaneshwar",
      "Almora",
    ],
    itinerary: [
      {
        day: 1,
        title: "Kathgodam / Haldwani → Nainital Lake Tour & Sightseeing",
        activities: [
          "Lake tour: Naukuchiatal, Bhimtal, Sattal.",
          "Nainital sightseeing: Ropeway Point, Snow View Point, Dinosaur Park, Lake View Point, Tiffin Top, Sherwood College, Camel's Back, St. Joseph's College, Sunset Point, Naini Lake View, Naina Devi Temple, Mall Road.",
          "Night stay Nainital.",
        ],
        nightStay: "Nainital",
      },
      {
        day: 2,
        title: "Nainital → Kausani via Ranikhet",
        activities: [
          "Visit: Selfie Point, Kainchi Dham, Jhula Devi Temple, Haidakhan Babaji Temple, Maa Kalika Devi Temple, Golf Course.",
          "Night stay Kausani.",
        ],
        nightStay: "Kausani",
      },
      {
        day: 3,
        title: "Kausani → Munsiyari",
        activities: [
          "Visit: Anasakti Ashram, Kausani Shawl Factory, Kausani Tea Factory, Baijnath Temple, Bageshwar Temple, Birthi Waterfalls.",
          "Night stay Munsiyari.",
        ],
        nightStay: "Munsiyari",
      },
      {
        day: 4,
        title: "Munsiyari Local Sightseeing",
        activities: [
          "Visit: Khalia Top Base Point, Thamrikund, Darkot Maa Durga Mandir, Nanda Devi Mandir.",
          "Night stay Munsiyari.",
        ],
        nightStay: "Munsiyari",
      },
      {
        day: 5,
        title: "Munsiyari → Gangolihat / Patal Bhuvaneshwar",
        activities: [
          "Visit: Kalamuni Top, Ramganga, Chaukori, Patal Bhuvaneshwar Temple.",
          "Night stay Patal Bhuvaneshwar / Gangolihat.",
        ],
        nightStay: "Patal Bhuvaneshwar / Gangolihat",
      },
      {
        day: 6,
        title: "Return towards Nainital",
        activities: [
          "Visit: Gangolihat Kali Temple, Jageshwar Temple, Golu Devta Temple, Baherinag Temple, Almora.",
          "Return to Nainital.",
          "Spend time at Mall Road.",
          "Night stay Nainital.",
        ],
        nightStay: "Nainital",
      },
      {
        day: 7,
        title: "Nainital → Kathgodam Drop",
        activities: [
          "Visit: Thandi Sadak, Eco Cave Garden, Nainital Zoo, Naini Lake boating.",
          "Transfer to Kathgodam.",
          "Train departure at night. Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Patal Bhuvaneshwar cave descent requires basic fitness and flat comfortable footwear.",
    ],
  },

  // 17. Ladakh
  {
    slug: "ladakh-8n-9d",
    name: "Ladakh",
    duration: "8 Nights / 9 Days",
    durationBadge: "8N / 9D",
    startingPrice: "₹22,790",
    originalPrice: "₹27,990",
    discount: "₹5,200 Off",
    category: "himalayan",
    categoryLabel: "High Altitude Himalayan Expedition",
    destination: "Ladakh",
    location: "Leh, Nubra Valley, Pangong, Hanle & Tso Moriri",
    badge: "High Altitude 🏔️",
    shortDescription:
      "A high-altitude Ladakh adventure covering Leh, Nubra Valley, Pangong, Hanle and Tso Moriri.",
    longDescription:
      "The ultimate high-altitude road expedition across Ladakh's iconic mountain passes, cold deserts, and sacred high-altitude lakes. Cross world-famous Khardung La and the world's highest motorable pass Umling La, ride double-humped camels at Hunder Sand Dunes, marvel at the azure blues of Pangong Lake and Tso Moriri, explore remote Turtuk and Hanle dark sky sanctuary, and discover ancient Buddhist monasteries.",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    rating: 4.9,
    reviewsCount: 165,
    highlights: [
      "Leh",
      "Shanti Stupa",
      "Leh Palace",
      "Magnetic Hill",
      "Khardung La",
      "Nubra Valley",
      "Hunder Sand Dunes",
      "Pangong Lake",
      "Umling La",
      "Hanle",
      "Tso Moriri",
      "Chang La",
      "Thiksey Monastery",
    ],
    itinerary: [
      {
        day: 1,
        title: "Leh Local Sightseeing & Acclimatization",
        activities: [
          "Arrival and check-in.",
          "Visit: Shanti Stupa, Leh Palace, Shey Palace, Hall of Fame.",
          "Night stay Leh.",
        ],
        nightStay: "Leh",
      },
      {
        day: 2,
        title: "Leh Sightseeing & Monasteries",
        activities: [
          "Visit: Magnetic Hill, Sangam (confluence), Lamayuru Monastery, Moonland, Alchi Monastery, Pathar Sahib Gurudwara.",
          "Night stay Leh.",
        ],
        nightStay: "Leh",
      },
      {
        day: 3,
        title: "Leh → Nubra Valley via Khardung La",
        activities: [
          "Drive across Khardung La Pass.",
          "Visit: Diskit Monastery, Hunder Sand Dunes.",
          "Night stay Nubra Valley.",
        ],
        nightStay: "Nubra Valley",
      },
      {
        day: 4,
        title: "Nubra Valley: Turtuk & Thang",
        activities: [
          "Visit: Turtuk Village, Thang Village, Balti Museum.",
          "Night stay Nubra Valley.",
        ],
        nightStay: "Nubra Valley",
      },
      {
        day: 5,
        title: "Nubra → Pangong Lake",
        activities: [
          "Transfer to Pangong Lake.",
          "Sunset views over Pangong.",
          "Night stay Pangong.",
        ],
        nightStay: "Pangong",
      },
      {
        day: 6,
        title: "Pangong → Hanle via Umling La",
        activities: [
          "Travel via Umling La Pass.",
          "Night stay Hanle.",
        ],
        nightStay: "Hanle",
      },
      {
        day: 7,
        title: "Hanle → Tso Moriri",
        activities: [
          "Visit Tso Moriri and natural hot spring.",
          "Night stay Tso Moriri.",
        ],
        nightStay: "Tso Moriri",
      },
      {
        day: 8,
        title: "Tso Moriri → Leh via Chang La",
        activities: [
          "Drive via Chang La Pass.",
          "Visit: Thiksey Monastery, 3 Idiots School.",
          "Drop at Leh hotel.",
          "Night stay Leh.",
        ],
        nightStay: "Leh",
      },
      {
        day: 9,
        title: "Leh Departure",
        activities: [
          "Breakfast.",
          "Checkout.",
          "Transfer to Leh Airport. Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Acclimatization day is essential upon landing in Leh.",
      "Postpaid mobile networks (Jio and Airtel) work best in Ladakh.",
    ],
  },

  // 18. Kinnaur Kalpa
  {
    slug: "kinnaur-kalpa-6n-7d",
    name: "Kinnaur Kalpa",
    duration: "6 Nights / 7 Days",
    durationBadge: "6N / 7D",
    startingPrice: "₹15,480",
    originalPrice: "₹19,990",
    discount: "₹4,510 Off",
    category: "himalayan",
    categoryLabel: "Himachal Mountain Circuit",
    destination: "Himachal",
    location: "Narkanda, Kalpa, Sangla, Chitkul, Sarahan & Shimla",
    badge: "Tribal Circuit 🏔️",
    shortDescription:
      "A mountain journey through Narkanda, Kalpa, Sangla, Chitkul, Sarahan and Shimla.",
    longDescription:
      "Traverse the enchanting valleys of Kinnaur on this breathtaking Himachal expedition. From the pine-scented heights of Narkanda and Hatu Peak to the sacred apple orchards of Kalpa with close-up views of the Kinner Kailash range. Explore Chitkul—the last inhabited village near the Indo-Tibetan border in the Baspa Valley, visit centuries-old Bhimakali Temple in Sarahan, and conclude amidst the colonial nostalgia of Shimla.",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    rating: 4.8,
    reviewsCount: 92,
    highlights: [
      "Hatu Peak",
      "Narkanda",
      "Kalpa",
      "Reckong Peo",
      "Roghi Village",
      "Sangla",
      "Chitkul",
      "Sarahan",
      "Shimla",
    ],
    itinerary: [
      {
        day: 1,
        title: "Chandigarh → Narkanda",
        activities: [
          "Drive from Chandigarh to Narkanda.",
          "Visit: Hatu Peak, Tani Jubbar Lake.",
          "Night stay Narkanda.",
        ],
        nightStay: "Narkanda",
      },
      {
        day: 2,
        title: "Narkanda → Kalpa",
        activities: [
          "Drive along the mountain gorge.",
          "Visit: Padam Palace, Reckong Peo Monastery.",
          "Night stay Kalpa.",
        ],
        nightStay: "Kalpa",
      },
      {
        day: 3,
        title: "Kalpa Sightseeing",
        activities: [
          "Visit: Lochawa La Khang Monastery, Narayan Nagin Temple, Chandika Mata Mandir, Roghi Village, Suicide Point.",
          "Night stay Kalpa.",
        ],
        nightStay: "Kalpa",
      },
      {
        day: 4,
        title: "Kalpa → Sangla / Chitkul",
        activities: [
          "Drive to Baspa Valley.",
          "Visit: Kamru Fort, Chitkul village.",
          "Night stay Sangla / Chitkul.",
        ],
        nightStay: "Sangla / Chitkul",
      },
      {
        day: 5,
        title: "Sangla → Sarahan",
        activities: [
          "Drive to Sarahan.",
          "Visit: Bhimakali Temple, King Palace.",
          "Night stay Sarahan.",
        ],
        nightStay: "Sarahan",
      },
      {
        day: 6,
        title: "Sarahan → Shimla",
        activities: [
          "Drive towards Shimla.",
          "Visit: Kufri, Mini Zoo, Fagu / Green Valley, Jakhu Temple.",
          "Night stay Shimla.",
        ],
        nightStay: "Shimla",
      },
      {
        day: 7,
        title: "Shimla → Chandigarh Drop",
        activities: [
          "Visit: Mall Road, Christ Church, Shimla Kali Bari.",
          "Drop at Chandigarh / Kalka.",
          "Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Warm layered clothing is recommended for Kalpa and Chitkul evenings.",
    ],
  },

  // 19. Sandakphu
  {
    slug: "sandakphu-3n-4d",
    name: "Sandakphu",
    duration: "3 Nights / 4 Days",
    durationBadge: "3N / 4D",
    startingPrice: "₹9,990",
    originalPrice: "₹13,500",
    discount: "₹3,510 Off",
    category: "weekend",
    categoryLabel: "Himalayan Ridge Trek & Jeep Safari",
    destination: "Darjeeling",
    location: "Manebhanjan, Tungling, Sandakphu & Phalut",
    badge: "Sleeping Buddha 🏔️",
    shortDescription:
      "A mountain adventure through Tungling, Sandakphu and Phalut with spectacular Himalayan views.",
    longDescription:
      "Embark on the iconic Singalila ridge journey to the highest peak in West Bengal. Experience unforgettable panoramic views of the famous Sleeping Buddha formation and four of the world's five highest peaks (Everest, Kanchenjunga, Lhotse, and Makalu). Ride vintage Land Rovers along rugged mountain border tracks through Tungling, Sandakphu, and Phalut.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    rating: 4.9,
    reviewsCount: 96,
    highlights: [
      "Manebhanjan",
      "Tungling",
      "Sandakphu",
      "Sleeping Buddha views",
      "Kanchenjunga views",
      "Phalut",
    ],
    itinerary: [
      {
        day: 1,
        title: "NJP → Manebhanjan → Tungling",
        activities: [
          "NJP → Manebhanjan → Tungling.",
          "Lunch at Tungling.",
          "Night stay Tungling.",
        ],
        nightStay: "Tungling",
      },
      {
        day: 2,
        title: "Tungling → Sandakphu",
        activities: [
          "Morning sunrise viewpoint.",
          "Visit Aahl View Point.",
          "Scenic transfer to Sandakphu.",
          "Night stay Sandakphu.",
        ],
        nightStay: "Sandakphu",
      },
      {
        day: 3,
        title: "Sandakphu → Phalut",
        activities: [
          "Morning Kanchenjunga / Sleeping Buddha views.",
          "Sandakphu → Phalut ridge route.",
          "Sightseeing at Phalut.",
          "Night stay Phalut.",
        ],
        nightStay: "Phalut",
      },
      {
        day: 4,
        title: "Phalut → Manebhanjan → NJP Drop",
        activities: [
          "Phalut → Manebhanjan.",
          "Lunch at Manebhanjan.",
          "Transfer to NJP.",
          "Drop at NJP. Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Singalila National Park entry fees and permits are arranged on ground.",
      "Heavy woollens and windproof jackets are required on the ridge.",
    ],
  },

  // 20. Varanasi + Ayodhya
  {
    slug: "varanasi-ayodhya-3n-4d",
    name: "Varanasi + Ayodhya",
    duration: "3 Nights / 4 Days",
    durationBadge: "3N / 4D",
    startingPrice: "₹6,499",
    originalPrice: "₹9,999",
    discount: "₹3,500 Off",
    category: "weekend",
    categoryLabel: "Sacred Pilgrimage Circuit",
    destination: "Uttar Pradesh",
    location: "Varanasi Ghats & Ayodhya Ram Janmabhoomi",
    badge: "Sacred Yatra 🪔",
    shortDescription:
      "A spiritual journey through Varanasi and Ayodhya covering temples, ghats, cultural landmarks and sacred sites.",
    longDescription:
      "A sacred pilgrimage uniting two of India's most venerated holy cities. Experience the ancient riverfront spirituality, evening Aarti, and Kashi Vishwanath corridors in Varanasi, followed by the newly consecrated Ram Janmabhoomi, Hanuman Garhi, Kanak Bhavan, and the serene evening waters of Saryu River and Ram Ki Paidi in Ayodhya.",
    image:
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80",
    rating: 4.9,
    reviewsCount: 145,
    highlights: [
      "Ganga Aarti",
      "Kashi Vishwanath Temple",
      "Boat Ride",
      "Manikarnika Ghat",
      "Ram Janmabhoomi",
      "Hanuman Garhi",
      "Kanak Bhavan",
      "Saryu River",
      "Ram Ki Paidi",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival at Varanasi & Evening Ganga Aarti",
        activities: [
          "Arrival at Varanasi.",
          "Visit: Sankat Mochan Temple, Kal Bhairav Temple, Durga Temple.",
          "Ganga Aarti and evening boat ride across the Ghats.",
          "Kashi Chaat Bhandar and local market exploration.",
          "Night stay Varanasi.",
        ],
        nightStay: "Varanasi",
      },
      {
        day: 2,
        title: "Kashi Vishwanath Temple & Sacred Ghats",
        activities: [
          "Visit: Kashi Vishwanath Temple, Annapurna Temple, Manikarnika Ghat.",
          "Free time along the ghats.",
          "Night stay Varanasi.",
        ],
        nightStay: "Varanasi",
      },
      {
        day: 3,
        title: "Varanasi → Ayodhya Holy Sites",
        activities: [
          "Travel to Ayodhya.",
          "Visit: Ram Janmabhoomi, Hanuman Garhi, Dashrath Mahal, Kanak Bhavan, Lata Mangeshkar Chowk, Sita Ki Rasoi, Nageshwar Nath Temple, Saryu River, Ram Ki Paidi, Tulsi Smarak Bhawan.",
          "Local market walk.",
          "Night stay Ayodhya.",
        ],
        nightStay: "Ayodhya",
      },
      {
        day: 4,
        title: "Ayodhya Market & Departure",
        activities: [
          "Breakfast.",
          "Market exploration.",
          "Checkout.",
          "Transfer to Ayodhya railway station. Tour ends.",
        ],
        nightStay: "Tour Ends",
      },
    ],
    optionalNotes: [
      "Special VIP darshan booking at Kashi Vishwanath and Ram Janmabhoomi can be arranged upon request.",
    ],
  },
];

export function getAllTours(): TourPackage[] {
  return TOURS;
}

export function getTourBySlug(slug: string): TourPackage | undefined {
  return TOURS.find((tour) => tour.slug === slug);
}

export interface BirthdayOffer {
  originalPrice: string;
  birthdayPrice: string;
}

export const BIRTHDAY_OFFERS: Record<string, BirthdayOffer> = {
  "kashmir-5n-6d": { originalPrice: "₹13,999", birthdayPrice: "₹8,890" },
  "shimla-manali-kasol-5n-6d": { originalPrice: "₹14,990", birthdayPrice: "₹8,890" },
  "east-sikkim-gangtok-4d": { originalPrice: "₹8,990", birthdayPrice: "₹6,490" },
};

export interface ConfirmedDeparture {
  id: string;
  tourSlug: string;
  tripName: string;
  destination: string;
  location: string;
  duration: string;
  durationBadge: string;
  dates: string;
  shortDates: string;
  month: "January" | "February" | "March";
  year: number;
  originalPrice: string;
  birthdayPrice: string;
  image: string;
  badge: string;
  shortDescription: string;
  rating: number;
}

export const UPCOMING_DEPARTURES: ConfirmedDeparture[] = [
  // January
  {
    id: "shimla-jan-24",
    tourSlug: "shimla-manali-kasol-5n-6d",
    tripName: "Shimla – Kullu – Manali – Kasol",
    destination: "Himachal",
    location: "Shimla, Kullu, Manali, Kasol & Manikaran",
    duration: "5 Nights / 6 Days",
    durationBadge: "5N / 6D",
    dates: "24th–29th January 2027",
    shortDates: "24th–29th Jan 2027",
    month: "January",
    year: 2027,
    originalPrice: "₹14,990",
    birthdayPrice: "₹8,890",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    badge: "🎂 Birthday Special Offer",
    shortDescription: "Experience snow-clad pine ridges, Solang Valley, hot sulphur springs of Manikaran, and vibrant cafes of Old Manali & Kasol.",
    rating: 4.9,
  },
  // February
  {
    id: "sikkim-feb-05",
    tourSlug: "east-sikkim-gangtok-4d",
    tripName: "East Sikkim with Gangtok",
    destination: "Sikkim",
    location: "Gangtok, Tsomgo Lake, Baba Mandir & MG Marg",
    duration: "3 Nights / 4 Days",
    durationBadge: "3N / 4D",
    dates: "5th–8th February 2027",
    shortDates: "5th–8th Feb 2027",
    month: "February",
    year: 2027,
    originalPrice: "₹8,990",
    birthdayPrice: "₹6,490",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    badge: "🎂 Birthday Special Offer",
    shortDescription: "Explore glacial Tsomgo Lake, sacred Baba Mandir shrine at 13,123 ft, and the scenic Himalayan charm of Gangtok.",
    rating: 4.8,
  },
  {
    id: "kashmir-feb-14",
    tourSlug: "kashmir-5n-6d",
    tripName: "Kashmir",
    destination: "Kashmir",
    location: "Pahalgam, Srinagar, Sonmarg & Gulmarg",
    duration: "5 Nights / 6 Days",
    durationBadge: "5N / 6D",
    dates: "14th–19th February 2027",
    shortDates: "14th–19th Feb 2027",
    month: "February",
    year: 2027,
    originalPrice: "₹13,999",
    birthdayPrice: "₹8,890",
    image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
    badge: "🎂 Birthday Special Offer",
    shortDescription: "Immerse in winter paradise across Srinagar Dal Lake shikara rides, snowfields of Gulmarg, and scenic pine valleys of Pahalgam.",
    rating: 4.9,
  },
  {
    id: "shimla-feb-26",
    tourSlug: "shimla-manali-kasol-5n-6d",
    tripName: "Shimla – Kullu – Manali – Kasol",
    destination: "Himachal",
    location: "Shimla, Kullu, Manali, Kasol & Manikaran",
    duration: "5 Nights / 6 Days",
    durationBadge: "5N / 6D",
    dates: "26th February–3rd March 2027",
    shortDates: "26th Feb–3rd Mar 2027",
    month: "February",
    year: 2027,
    originalPrice: "₹14,990",
    birthdayPrice: "₹8,890",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    badge: "🎂 Birthday Special Offer",
    shortDescription: "Experience snow-clad pine ridges, Solang Valley, hot sulphur springs of Manikaran, and vibrant cafes of Old Manali & Kasol.",
    rating: 4.9,
  },
  // March
  {
    id: "shimla-mar-13",
    tourSlug: "shimla-manali-kasol-5n-6d",
    tripName: "Shimla – Kullu – Manali – Kasol",
    destination: "Himachal",
    location: "Shimla, Kullu, Manali, Kasol & Manikaran",
    duration: "5 Nights / 6 Days",
    durationBadge: "5N / 6D",
    dates: "13th–18th March 2027",
    shortDates: "13th–18th Mar 2027",
    month: "March",
    year: 2027,
    originalPrice: "₹14,990",
    birthdayPrice: "₹8,890",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    badge: "🎂 Birthday Special Offer",
    shortDescription: "Experience snow-clad pine ridges, Solang Valley, hot sulphur springs of Manikaran, and vibrant cafes of Old Manali & Kasol.",
    rating: 4.9,
  },
  {
    id: "sikkim-mar-20",
    tourSlug: "east-sikkim-gangtok-4d",
    tripName: "East Sikkim with Gangtok",
    destination: "Sikkim",
    location: "Gangtok, Tsomgo Lake, Baba Mandir & MG Marg",
    duration: "3 Nights / 4 Days",
    durationBadge: "3N / 4D",
    dates: "20th–23rd March 2027",
    shortDates: "20th–23rd Mar 2027",
    month: "March",
    year: 2027,
    originalPrice: "₹8,990",
    birthdayPrice: "₹6,490",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    badge: "🎂 Birthday Special Offer",
    shortDescription: "Explore glacial Tsomgo Lake, sacred Baba Mandir shrine at 13,123 ft, and the scenic Himalayan charm of Gangtok.",
    rating: 4.8,
  },
  {
    id: "kashmir-mar-28",
    tourSlug: "kashmir-5n-6d",
    tripName: "Kashmir Tulip Festival",
    destination: "Kashmir",
    location: "Srinagar, Asia's Largest Tulip Garden, Gulmarg & Pahalgam",
    duration: "5 Nights / 6 Days",
    durationBadge: "5N / 6D",
    dates: "28th March–2nd April 2027",
    shortDates: "28th Mar–2nd Apr 2027",
    month: "March",
    year: 2027,
    originalPrice: "₹13,999",
    birthdayPrice: "₹8,890",
    image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
    badge: "🎂 Birthday Special Offer",
    shortDescription: "Witness millions of blooming tulips at the foothills of Zabarwan range alongside Srinagar, Gulmarg, and Pahalgam.",
    rating: 4.9,
  },
];

export function getDeparturesForTour(slug: string): ConfirmedDeparture[] {
  return UPCOMING_DEPARTURES.filter((d) => d.tourSlug === slug);
}
