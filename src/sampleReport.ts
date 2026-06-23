import { GrowthReport } from './types';

export const sampleReport: GrowthReport = {
  id: "rep-chicago-daily-grind",
  businessDetails: {
    name: "The Daily Grind Cafe",
    industry: "Cafe / Coffee Shop",
    city: "Chicago, IL",
    googleProfileUrl: "https://maps.google.com/?cid=123456789",
    websiteUrl: "https://www.dailygrindcafe-chicago.com",
    instagramHandle: "@dailygrind_chi"
  },
  createdAt: "2026-06-23T12:00:00Z",
  executiveSummary: "The Daily Grind Cafe is a beloved local neighborhood coffee shop in Chicago with great products but a moderate digital presence. While customer feedback is exceptional, visibility in local map packs (Google Business Profile) is limited, and Instagram engagement is underutilized. By optimizing local SEO citations, introducing a SMS/WhatsApp loyalty loop, and streamlining Instagram visual storytelling, the cafe can expect an estimated 22-28% revenue growth over the next 90 days with minimal capital expenditure.",
  scores: {
    overallHealth: 68,
    onlinePresence: {
      score: 64,
      grade: 'C',
      description: "Moderate online visibility. The website is mobile-responsive but lacks clear search engine indexing and localized schema markup. Social links are present but lead to low-activity pages.",
      strengths: ["Clean mobile-friendly website layout", "Menu available online", "Domain authority has positive historical age"],
      weaknesses: ["Missing local business schema markup", "Slow initial page load speeds on mobile", "No active online ordering system"]
    },
    socialMedia: {
      score: 58,
      grade: 'D',
      description: "Low-frequency posting and inconsistent branding. While the product photos are excellent, posts occur less than once a week and interaction rates are below industry average (1.2% vs. 3.5%).",
      strengths: ["High-quality product photography when posted", "Authentic voice and branding tone", "Polished profile bio with location details"],
      weaknesses: ["Irregular posting schedule (1-2 posts per month)", "Minimal utilization of Instagram Reels/Stories", "Negligible community interaction in comments"]
    },
    seo: {
      score: 71,
      grade: 'C',
      description: "Moderate Google Business Profile strength. High ratings are held back by low citation consistency across other local directories (Yelp, Apple Maps, Bing) and sparse keyword usage in review replies.",
      strengths: ["Excellent Google Business rating (4.7 stars)", "High-resolution photos uploaded by owner", "Accurate operating hours and phone details"],
      weaknesses: ["Inconsistent name/address/phone (NAP) across Yelp and Apple Maps", "No Google Business updates or posts", "Review responses do not contain local keywords"]
    },
    customerTrust: {
      score: 89,
      grade: 'B',
      description: "Strong local reputation. Customers speak very highly of food quality and friendly staff. Review velocity is the main limiting factor, as organic feedback only lands every 2-3 weeks.",
      strengths: ["Superb average rating of 4.7/5", "Dozens of high-praise keywords like 'best espresso' and 'cozy seating'", "Fast, positive customer service feedback"],
      weaknesses: ["Low review frequency (velocity) compared to local competitors", "Many older Google reviews without responses", "No active review generation campaign in-store"]
    }
  },
  marketingRecommendations: [
    {
      id: "rec-1",
      category: "Customer Acquisition",
      title: "Local Geo-Targeted Instagram Reel Campaign",
      priority: "High",
      impact: "High",
      difficulty: "Easy",
      action: "Create three 15-second high-energy Instagram Reels showcasing 'Morning Espresso Pours' and 'Warm Croissant Pulls' target-boosted strictly within a 2-mile radius of the cafe.",
      description: "Geo-targeted social ads are extremely cost-effective for brick-and-mortar cafes. Showing mouth-watering closeups during commute hours (7:30 AM - 9:30 AM) captures active local traffic.",
      implementationSteps: [
        "Record 15-second slow-motion aesthetic video of latte art and breaking pastries.",
        "Set up an Instagram Ad targeting Chicago Lincoln Park/Lakeview residents aged 22-45 with 'Coffee' interests.",
        "Add a clean, bold CTA: 'Tap for directions & get 15% off your first morning brew.'"
      ]
    },
    {
      id: "rec-2",
      category: "WhatsApp Marketing",
      title: "VIP WhatsApp Morning Loyalty Circle",
      priority: "High",
      impact: "High",
      difficulty: "Moderate",
      action: "Introduce an interactive WhatsApp/SMS loyalty loop where customers text 'COFFEE' to a local number to join a daily specials list with weekly flash discounts.",
      description: "Email lists have 15-20% open rates, while WhatsApp and SMS average over 95%. A text-based loyalty program fosters direct connection and drives repeat visits on slow weekdays (Tuesdays/Thursdays).",
      implementationSteps: [
        "Create a simple QR-code table tent: 'Text COFFEE to join our VIP Circle & instantly get a free cookie.'",
        "Set up automated broadcast messages via a platform like Twilio or ManyChat.",
        "Send 1 highly enticing text every Thursday morning: 'Sunny day in Chi! ☕ Grab a latte & enjoy a complimentary lemon zest muffin on us today.'"
      ]
    },
    {
      id: "rec-3",
      category: "Referral Marketing",
      title: "Neighboring Business Partner Network",
      priority: "Medium",
      impact: "Medium",
      difficulty: "Easy",
      action: "Partner with adjacent boutiques, gyms, and hair salons to co-distribute physical coffee vouchers.",
      description: "Local partnerships cost nothing and build high-quality community goodwill. Gym-goers and salon clients are perfect morning coffee candidates.",
      implementationSteps: [
        "Print 200 custom high-quality co-branded mini cards: 'Complimentary Midday Brew for friends of [Partner Gym Name].'",
        "Drop cards at the partner front desks with a reciprocal container of pastries for their staff.",
        "Offer partner employees a permanent 10% neighborhood discount at the cafe."
      ]
    },
    {
      id: "rec-4",
      category: "Retention",
      title: "Receipt Feedback Sweepstakes",
      priority: "Medium",
      impact: "High",
      difficulty: "Easy",
      action: "Add a QR code on the bottom of every receipt that redirects customers to a quick review/feedback page for a monthly $50 gift card draw.",
      description: "Boosting review velocity on Google improves organic local search pack ranking while letting you capture private constructive feedback from unhappy guests before they post publicly.",
      implementationSteps: [
        "Configure POS system (Square/Clover) to append a custom footer link on printed and digital receipts.",
        "Direct link to a clean micro-survey asking for rating, email, and Google review optional prompt.",
        "Draw and announce the monthly winner on the 1st of every month on Instagram."
      ]
    },
    {
      id: "rec-5",
      category: "Instagram Growth",
      title: "Weekly 'Behind-the-Counter' Creator Series",
      priority: "Low",
      impact: "Medium",
      difficulty: "Moderate",
      action: "Have the head barista do a weekly 1-minute tutorial on perfect home-brewing, bean sourcing, or latte art tips.",
      description: "Modern consumers buy from people, not logos. Showcasing the expertise and passion of the staff builds authentic brand empathy and converts passive local accounts into brand evangelists.",
      implementationSteps: [
        "Plan 4 simple topics (e.g. 'French Press secrets', 'How to store beans', 'Milk steaming secrets').",
        "Record baristas on a phone with an external mic during a quiet hour.",
        "Publish with engaging captions and a local geo-tag."
      ]
    }
  ],
  socialMedia: {
    postingFrequency: "Underutilized (1-2 posts per month)",
    engagementQuality: "Low-moderate (Avg. 12 likes per post, sparse comments)",
    brandingConsistency: "Decent photo styling, but lacking consistent color palette and graphic templates",
    summary: "The Daily Grind has excellent photography of raw ingredients, but lacks human faces, narrative posts, and modern video layouts (Reels). Creating a structured, community-focused calendar will lift engagement instantly.",
    contentIdeas: [
      {
        title: "Meet the Maker Monday",
        type: "Behind-the-scenes",
        description: "A photo or quick video of a barista crafting their favorite beverage, introducing themselves, and sharing a fun coffee tip.",
        caption: "Meet Sarah, our resident latte art champion! ☕ Her absolute favorite drink is our Maple Pecan Cortado because 'it feels like a warm hug on a breezy Chicago morning.' Slide by today and ask Sarah to draw a custom swan on your brew!",
        hashtags: ["#ChicagoCafe", "#MeetTheBarista", "#LocalCoffeeShop", "#LatteArtChi", "#ChicagoEats"]
      },
      {
        title: "The Weekend Warmup",
        type: "Seasonal offer",
        description: "An enticing Friday afternoon photo of freshly baked artisanal pastries with a warm cup of drip coffee, tempting weekend planners.",
        caption: "Weekend mode: ACTIVATED. ✨🥐 Start your Saturday mornings right with a warm, buttery almond croissant baked fresh in-house daily, paired with our signature single-origin Ethiopian cold brew. Your perfect weekend awaits!",
        hashtags: ["#ChicagoWeekend", "#ArtisanalPastry", "#ChicagoCoffeeCircle", "#LincolnParkEats", "#CoffeeAndCroissant"]
      },
      {
        title: "The Perfect Pour Secret",
        type: "Educational content",
        description: "A macro reel capturing the delicate chemistry of espresso extraction or Chemex brewing, explaining why water temperature matters.",
        caption: "Did you know we steam our milk strictly to 145°F? 🌡️🥛 This is the golden sweet spot where lactose breaks down into natural, sweet sugars—meaning you get a velvety, naturally sweet latte without needing any syrups! Try it unsweetened today.",
        hashtags: ["#CoffeeScience", "#EspressoExtraction", "#BaristaSecrets", "#SpecialtyCoffeeHub", "#DailyGrindChi"]
      }
    ],
    calendar: [
      { day: 1, topic: "Behind-the-scenes team intro", type: "Behind-the-scenes", platform: "Instagram", caption: "Say hello to the crew that keeps Chicago caffeinated! ☕👋", hashtags: ["#DailyGrindCafe", "#ChicagoTeam", "#LincolnParkChi"] },
      { day: 3, topic: "Highlighting our house-made Almond Croissants", type: "Seasonal offer", platform: "Facebook", caption: "Warm, flaky, buttery... the ultimate morning pairing.", hashtags: ["#ChicagoBakery", "#BreakfastGoals", "#LincolnParkEats"] },
      { day: 5, topic: "Interactive Poll: Cold Brew vs. Hot Drip", type: "Educational content", platform: "Instagram", caption: "Chicago summers call for ice, but winters require warmth. Which side are you on today?", hashtags: ["#ChicagoCoffee", "#ColdBrewLovers", "#LincolnParkCafes"] },
      { day: 7, topic: "Showcasing our quiet, cozy remote work booths", type: "Behind-the-scenes", platform: "Google", caption: "Looking for the perfect work-from-cafe spot? Our booths feature high-speed fiber internet and power outlets at every desk.", hashtags: ["#ChicagoCoworking", "#WorkFromCafe", "#LincolnParkChicago"] },
      { day: 10, topic: "Barista Latte Art Slow-mo Video", type: "Behind-the-scenes", platform: "Instagram", caption: "Velvet milk meets golden espresso. Tap if you can smell this video! ✨", hashtags: ["#LatteArtChicago", "#SatisfyingVideos", "#BaristaSkills"] },
      { day: 12, topic: "Weekly Review Spotlight (Customer Shoutout)", type: "Customer testimonial", platform: "Facebook", caption: "'Hands down the best espresso in Chicago. The staff treats everyone like old friends!' - Big thanks to Marcus for the kind words!", hashtags: ["#ChicagoCommunity", "#CustomerLove", "#ChicagoLocalSpots"] },
      { day: 15, topic: "Coffee Chemistry: Single-Origin Sourcing", type: "Educational content", platform: "Instagram", caption: "This month we are brewing with organic beans sourced directly from women-owned cooperatives in Huehuetenango, Guatemala.", hashtags: ["#SingleOriginCoffee", "#EthicalSourcing", "#GuatemalaCoffee"] },
      { day: 18, topic: "Weekend Sweet Treat Special Bundle", type: "Seasonal offer", platform: "Instagram", caption: "Saturday morning special: Buy any large specialty latte and get a freshly baked blueberry scone for just $2! 🫐🧁", hashtags: ["#ChicagoDeals", "#SconeAndLatte", "#ChicagoFoodies"] },
      { day: 21, topic: "Barista Tip: How to store your coffee beans", type: "Educational content", platform: "Email", caption: "Quick Tip: Keep your coffee beans in an airtight, dark canister at room temp. Avoid the freezer—moisture ruins delicate oils!", hashtags: ["#CoffeeTips", "#FreshBrewHome", "#BaristaKnowledge"] },
      { day: 24, topic: "Our signature Avocado Sourdough Toast prep", type: "Behind-the-scenes", platform: "TikTok", caption: "Slicing fresh avocados, drizzling house chili oil, and topping with organic microgreens. 🥑🔥", hashtags: ["#AvocadoToast", "#CafeBrunch", "#ChicagoEats"] },
      { day: 27, topic: "Celebrating a local neighborhood milestone", type: "Behind-the-scenes", platform: "Instagram", caption: "Proud to support Lincoln Park's local art walks! Drop by after the gallery tour for a refreshing iced matcha latte.", hashtags: ["#LincolnParkArt", "#SupportLocalChicago", "#ChicagoMatcha"] },
      { day: 30, topic: "Month-End Community Gratitude & Giveaway", type: "Seasonal offer", platform: "Instagram", caption: "We are incredibly grateful for another month in the neighborhood. Comment your favorite drink to win a $30 gift card! 🎟️❤️", hashtags: ["#ChicagoGiveaway", "#LincolnParkCafe", "#DailyGrindGratitude"] }
    ]
  },
  seo: {
    seoScore: 71,
    checklist: [
      { id: "seo-1", section: "Google Business Profile", task: "Complete the Q&A Section with 5 common customer questions", priority: "High", detail: "Self-populate questions like 'Is there free parking?' or 'Are dog-friendly outdoor seats available?' and answer them officially as the business owner to block competitor ads and assist searchers.", completed: false },
      { id: "seo-2", section: "Google Business Profile", task: "Upload 5 high-res photos of seating and work friendly areas", priority: "Medium", detail: "Local remote workers look for power outlets, cozy corners, and workspace details. Show them your work-conducive setup.", completed: true },
      { id: "seo-3", section: "Local Keywords", task: "Embed 'Best coffee shop in Lincoln Park' in homepage metadata", priority: "High", detail: "Your homepage lacks localized keywords. Updating your H1 tag and Title tag to contain your neighborhood will surge organic search impressions.", completed: false },
      { id: "seo-4", section: "Reviews Strategy", task: "Implement an automated response loop for all 4 & 5-star reviews", priority: "High", detail: "Replying quickly to reviews sends positive signals to Google’s ranking algorithm. Ensure responses contain rich keywords like 'best latte' and 'Chicago brunch'.", completed: false },
      { id: "seo-5", section: "Citation Building", task: "Resolve inconsistent name/address details on Yelp and TripAdvisor", priority: "Medium", detail: "Yelp lists the cafe as 'The Daily Grind' while Apple Maps lists it as 'Daily Grind Cafe Chicago'. Google ranks sites higher when citations across directories match exactly.", completed: false },
      { id: "seo-6", section: "Website Improvements", task: "Optimize background image sizes to reduce mobile load time under 3 seconds", priority: "High", detail: "Current website loads in 6.4 seconds on 4G networks due to uncompressed PNG images. Speed is a vital Google ranking and user retention factor.", completed: false }
    ],
    localKeywords: [
      { keyword: "best coffee shop lincoln park", searchVolume: "1,200/mo", competition: "High" },
      { keyword: "chicago specialty coffee", searchVolume: "950/mo", competition: "Medium" },
      { keyword: "quiet study cafe chicago", searchVolume: "450/mo", competition: "Medium" },
      { keyword: "best espresso chicago north side", searchVolume: "250/mo", competition: "Low" }
    ]
  },
  competitors: {
    summary: "The Daily Grind is sandwiched between two major competitors: a corporate giant and an ultra-niche hipster roastery. To win, you must position yourself as the ultimate 'Warm, community-driven neighborhood living room' that pairs premium specialty brews with comfortable, remote-work friendly spaces.",
    competitors: [
      {
        name: "Heritage Coffeehouse",
        estimatedMarketShare: 35,
        strengths: ["Strong corporate branding", "Expansive interior seating", "High-budget SEO ranking"],
        weaknesses: ["Cold, industrial environment", "High prices", "Impersonal customer service"],
        opportunities: ["Attract remote workers seeking a warmer, friendly atmosphere", "Promote local house-made pastries vs their frozen imported goods"],
        seoRank: 1,
        reviewRating: 4.2
      },
      {
        name: "MicroBrew Coffee Lab",
        estimatedMarketShare: 18,
        strengths: ["In-house micro-roasting quality", "Highly trendy social media presence", "Loyal cult following of coffee purists"],
        weaknesses: ["Very limited seating (10 stools)", "Pretentious atmosphere (no syrups, no decaf)", "Extremely slow service times"],
        opportunities: ["Capture customers who want specialty coffee but with comfortable seats, warm syrups, and friendly staff", "Target weekend breakfast seekees needing family-friendly dining tables"],
        seoRank: 4,
        reviewRating: 4.8
      }
    ]
  },
  roadmap: {
    tasks: [
      { id: "task-1", phase: "30-Day", action: "Execute local directory NAP cleanup & deploy website schema", expectedResult: "Unified directory listing across Yelp, Bing, Apple Maps, lifting SEO index rankings", priority: "High", estimatedCost: "$0 (DIY) / $150 (Yext)", assignedTo: "Owner" },
      { id: "task-2", phase: "30-Day", action: "Launch Receipt feedback QR loop & QR table tents", expectedResult: "Review velocity surges from 2 per month to 15-20 per month, increasing Google Maps visibility", priority: "High", estimatedCost: "$30 (Print materials)", assignedTo: "Staff Lead" },
      { id: "task-3", phase: "30-Day", action: "Publish first 4 Barista Behind-the-Counter Reels", expectedResult: "Social engagement lifts by 40%, generating brand familiarity for online searchers", priority: "Medium", estimatedCost: "$0 (Self-shot)", assignedTo: "Barista Lead" },
      { id: "task-4", phase: "60-Day", action: "Launch VIP WhatsApp Text loyalty list", expectedResult: "Fosters repeat weekday visits, lifting Tuesday/Thursday revenue by an estimated 15%", priority: "High", estimatedCost: "$40/mo (Platform fee)", assignedTo: "Owner" },
      { id: "task-5", phase: "60-Day", action: "Launch first Local Geo-Targeted Instagram Ad campaign", expectedResult: "25k+ impressions to residents, capturing foot-traffic during peak commute", priority: "High", estimatedCost: "$150 ad spend", assignedTo: "Marketing Agency or Owner" },
      { id: "task-6", phase: "90-Day", action: "Implement local boutique reciprocal partner cards", expectedResult: "Drives 50+ fresh neighborhood clients into the store via local B2B channels", priority: "Medium", estimatedCost: "$50 (Voucher prints)", assignedTo: "Owner" },
      { id: "task-7", phase: "90-Day", action: "Upgrade website to allow quick mobile pre-ordering", expectedResult: "Captures high-value hurried commuters, increasing total average basket sizes", priority: "Medium", estimatedCost: "$49/mo (Software integration)", assignedTo: "Web Developer" }
    ]
  }
};
