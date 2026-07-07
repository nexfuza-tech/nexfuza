import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Section, Badge, GradientText, Card3D, Button } from "../components/UI";
import {
  Coffee,
  Activity,
  GraduationCap,
  Building2,
  ShoppingBag,
  Car,
  Briefcase,
  Factory,
  Heart,
  Sprout,
  Wrench,
  Search,
  Globe,
  ArrowRight,
  Sparkles,
  Zap,
} from "lucide-react";

// Robust, comprehensive dataset containing all 75 niches specified by the user, categorized elegantly.
const INDUSTRIES_DATA = [
  {
    category: "hospitality",
    label: "Food & Hospitality",
    icon: Coffee,
    desc: "Digital solutions for dine-in, accommodation, and food delivery systems with high visual appeal.",
    items: [
      { name: "Restaurant", tag: "Reservation & Ordering", features: ["Digital QR Menus", "Dine-in Reservations", "Indian UPI & POS Sync"] },
      { name: "Cafe", tag: "Specialty Cafe Portals", features: ["Fast ordering", "Loyalty Rewards", "Aesthetic visual showcases"] },
      { name: "Hotel", tag: "Hotel Stay Engines", features: ["Room booking systems", "Amenity checklists", "Multi-language portals"] },
      { name: "Resort", tag: "Luxury Resort Guides", features: ["Package customizers", "Virtual resort tours", "Booking diaries"] },
      { name: "Bakery", tag: "Pre-order Ordering", features: ["Custom cake builders", "Pick-up timers", "Fresh stock notifications"] },
      { name: "Cloud Kitchen", tag: "Delivery Only", features: ["Direct dispatch webhooks", "Live status track", "Multi-brand portals"] },
      { name: "Catering Service", tag: "Event Meal Planning", features: ["Platter estimators", "Date-availability blocks", "Quote calculators"] },
    ]
  },
  {
    category: "healthcare",
    label: "Health & Wellness",
    icon: Activity,
    desc: "HIPAA-compliant, highly secure web interfaces for patient portals and booking schedules.",
    items: [
      { name: "Hospital", tag: "Integrated Medical Center", features: ["Emergency triage info", "Department rosters", "Patient database"] },
      { name: "Clinic", tag: "SaaS Appointment Suite", features: ["Doctor slot schedulers", "Digital intake sheets", "SMS/WA notifications"] },
      { name: "Dental Clinic", tag: "Orthodontic Booking", features: ["Visual treatment charts", "Consultation books", "Smile gallery sliders"] },
      { name: "Diagnostic Lab", tag: "Pathology Reports Portal", features: ["Direct PDF reports", "Home sample schedules", "Secure logins"] },
      { name: "Pharmacy", tag: "Direct E-Pharmacy", features: ["Rx prescription uploads", "OTC stock orders", "Local delivery routing"] },
      { name: "Gym", tag: "Fitness Membership Portals", features: ["Subscription checkout", "Trainer slots scheduler", "Workout log tracker"] },
      { name: "Yoga Studio", tag: "Mindful Space Portals", features: ["Class calendar grids", "Membership cards", "Instructor profiles"] },
      { name: "Salon", tag: "Grooming Reservation", features: ["Stylist selector tabs", "Instant dynamic billing", "Before/after sliders"] },
      { name: "Spa", tag: "Therapy & Wellness Guides", features: ["Treatment selectors", "Couples packages booking", "Calming background layouts"] },
      { name: "Barber Shop", tag: "Quick Salon Booking", features: ["Barber seat selectors", "Walk-in wait estimators", "Grooming galleries"] },
      { name: "Beauty Parlour", tag: "Bridal & Grooming Studio", features: ["Bridal package blocks", "Stylist portfolios", "Advanced CRM integration"] },
    ]
  },
  {
    category: "education",
    label: "EdTech & Education",
    icon: GraduationCap,
    desc: "Interactive databases, learning portals, and structured enrollment systems.",
    items: [
      { name: "School", tag: "K-12 Digital Portals", features: ["Academic event alerts", "Admissions forms", "Virtual class galleries"] },
      { name: "College", tag: "Higher Ed Web Systems", features: ["Department brochures", "Campus map networks", "Student dashboard logs"] },
      { name: "Coaching Institute", tag: "Competitive Prep Tech", features: ["Batch calendars", "Mock test series boards", "Syllabus trackers"] },
      { name: "Tuition Classes", tag: "Private Learning Schedulers", features: ["Teacher slot books", "Fee payment receipts", "Student updates logs"] },
      { name: "Computer Institute", tag: "Tech Training Portals", features: ["Course outline decks", "Direct registration", "Certificate verifiers"] },
      { name: "Dance Academy", tag: "Studio Choreography Portals", features: ["Class videos stream", "Batch bookings", "Instructor showcase"] },
      { name: "Sports Academy", tag: "Athletic Coaching Tech", features: ["Coach slot schedulers", "Tournament trackers", "Performance stats"] },
    ]
  },
  {
    category: "realestate",
    label: "Real Estate & Design",
    icon: Building2,
    desc: "Stunning portfolio grids, property mapping, and lead capture systems.",
    items: [
      { name: "Real Estate Agency", tag: "Property Search Engines", features: ["Advanced map search", "Dynamic filter panels", "Lead agent triggers"] },
      { name: "Builders & Developers", tag: "RERA Project Showcases", features: ["Active project tracks", "Brochure PDFs download", "3D layout views"] },
      { name: "Architects", tag: "High-End Design Portfolios", features: ["Full-screen blueprints", "Interactive SOW cards", "Client testimony logs"] },
      { name: "Interior Designers", tag: "Aesthetic Spatial Decks", features: ["Before/after galleries", "Material catalogs", "Consultation books"] },
      { name: "Furniture Store", tag: "Direct Commerce Suites", features: ["Fabric/color selectors", "AR size guides", "Local delivery checks"] },
    ]
  },
  {
    category: "retail",
    label: "Retail & E-Commerce",
    icon: ShoppingBag,
    desc: "Lightning-fast commerce interfaces optimized for conversion and local payment apps.",
    items: [
      { name: "Clothing Store", tag: "Premium Fashion Hubs", features: ["Size customizers", "Direct Instagram links", "Multi-currency gates"] },
      { name: "Jewellery Store", tag: "Luxury Showrooms Portal", features: ["Gold rate calculations", "Insured courier track", "Premium zoom grids"] },
      { name: "Electronics Store", tag: "Specs Catalog Hubs", features: ["Side-by-side spec filters", "Warranty checker logs", "EMI calculators"] },
      { name: "Mobile Shop", tag: "Smart Devices Portal", features: ["Live stock checks", "Exchange value charts", "Accessory bundles"] },
      { name: "Grocery Store", tag: "Fresh Grocery Deliveries", features: ["Quick list search", "Local delivery radius", "Indian UPI checkouts"] },
      { name: "Supermarket", tag: "Bulk Household Sourcing", features: ["Multi-category grids", "Weekly discount deals", "Fast direct checkouts"] },
    ]
  },
  {
    category: "travel",
    label: "Travel & Automotive",
    icon: Car,
    desc: "Interactive route maps, booking engines, and vehicle listings.",
    items: [
      { name: "Travel Agency", tag: "Tour Package Booking", features: ["Itinerary timelines", "Visa guidelines index", "Payment installments"] },
      { name: "Tour Operator", tag: "Adventure Booking Guides", features: ["Dynamic slot checkers", "Group size pricing", "Review boards"] },
      { name: "Car Rental", tag: "Self-Drive Booking Hubs", features: ["Vehicle rent calendars", "Deposit payment gates", "License document logs"] },
      { name: "Taxi Service", tag: "Instant Ride Dispatching", features: ["Fair rate estimators", "Direct driver dial", "Route maps integration"] },
      { name: "Car Showroom", tag: "Premium Auto Showcases", features: ["New model test-books", "Financing calculators", "Spec comparators"] },
      { name: "Bike Showroom", tag: "Two-Wheeler Catalog", features: ["Color selector previews", "On-road price lists", "EMI planners"] },
      { name: "Automobile Garage", tag: "Vehicle Service Schedulers", features: ["Service logs tracking", "Diagnostic estimate", "Indian UPI integrations"] },
      { name: "Car Wash", tag: "Express Detailing Books", features: ["Service package grids", "Appointment schedulers", "Before/after logs"] },
      { name: "Driving School", tag: "License Training Portals", features: ["Batch slot selections", "Theory exam mockups", "Instructor logs"] },
    ]
  },
  {
    category: "professional",
    label: "Professional Services",
    icon: Briefcase,
    desc: "High-credibility profiles with advanced lead pipelines and secure client document handling.",
    items: [
      { name: "Law Firm", tag: "Elite Practice Portals", features: ["Practice sector grids", "Case study dossiers", "Consultation calendars"] },
      { name: "Chartered Accountant (CA) Firm", tag: "Financial Compliance Tech", features: ["Tax calculators index", "Document upload gates", "GST/ITR advice boards"] },
      { name: "Insurance Agency", tag: "Policy Advisory Hubs", features: ["Dynamic quote grids", "Claims guidance index", "Policy comparisons"] },
      { name: "Financial Consultancy", tag: "Wealth Management Portals", features: ["ROI estimators", "Risk profiling tests", "Adviser slot books"] },
      { name: "Digital Marketing Agency", tag: "Modern Portfolio Decks", features: ["Active client stats", "Interactive mock grids", "Service rate planners"] },
      { name: "IT Company", tag: "Enterprise Software Hubs", features: ["Client SLA guidelines", "Niche capabilities decks", "Technical case logs"] },
      { name: "Software Company", tag: "Product / SaaS Platforms", features: ["Interactive demo files", "SaaS pricing grids", "Docs API pages"] },
      { name: "Startup", tag: "Pitch & Innovation Decks", features: ["Vision roadmaps", "Interactive demos", "Investor contact triggers"] },
      { name: "Event Management Company", tag: "Production Portfolio Hubs", features: ["Immersive image grids", "Package pricing desks", "Availability checks"] },
      { name: "Wedding Planner", tag: "Bespoke Ceremony Portals", features: ["Interactive theme decks", "Budget calculators", "Planning roadmap calendars"] },
      { name: "Photography Studio", tag: "High-Resolution Portfolios", features: ["Masonry image grids", "Client download vaults", "Event booking plans"] },
      { name: "Videography Studio", tag: "Cinema Portfolio Reels", features: ["Vimeo/YouTube sliders", "SOW rate calculators", "Equipment checklists"] },
    ]
  },
  {
    category: "industrial",
    label: "Industrial & Export",
    icon: Factory,
    desc: "Supply chain visualizers, bulk quotation matrices, and international trade portfolios.",
    items: [
      { name: "Manufacturing Company", tag: "Enterprise Factory Hubs", features: ["ISO compliance indexes", "Plant machinery views", "B2B client portals"] },
      { name: "Factory", tag: "Industrial Production Logs", features: ["Product catalogs B2B", "Custom orders forms", "Capacity indicators"] },
      { name: "Wholesaler", tag: "B2B Bulk Sourcing Ports", features: ["Volume discount grids", "Dealer application cards", "Order trackers"] },
      { name: "Distributor", tag: "Supply Chain Log Portals", features: ["Territory mapping charts", "Inventory syncer portals", "SLA contract logs"] },
      { name: "Export Company", tag: "International Trade Decks", features: ["Customs certificate files", "Logistics partner cards", "Multi-currency quotes"] },
    ]
  },
  {
    category: "social",
    label: "NGO & Trust",
    icon: Heart,
    desc: "Transparent non-profit profiles with direct donation portals and campaign updates.",
    items: [
      { name: "NGO", tag: "Non-Profit Campaign Tech", features: ["Direct donation gateways", "Active campaign grids", "Tax exemption files"] },
      { name: "Trust", tag: "Philanthropy Portals", features: ["Audit report archives", "Trustee bios grid", "Project timeline charts"] },
      { name: "Religious Organization", tag: "Community & Event Hubs", features: ["Ceremony event calendars", "Community donation gates", "Live video streams"] },
    ]
  },
  {
    category: "agriculture",
    label: "Agriculture & Farms",
    icon: Sprout,
    desc: "Farm-to-consumer portals, wholesale catalogs, and nursery schedulers.",
    items: [
      { name: "Dairy Farm", tag: "Fresh Milk Sourcing Tech", features: ["Direct product portals", "Subscription daily orders", "Farm-origin transparency"] },
      { name: "Poultry Farm", tag: "Farming Supply Portals", features: ["Bulk wholesale pricing", "Supply partner indexes", "Hatch date trackers"] },
      { name: "Organic Farm", tag: "Farm-to-Table Stores", features: ["Seasonal box orders", "Soil certificate files", "Direct shipping maps"] },
      { name: "Nursery", tag: "Botanical Catalog Sites", features: ["Plant care guides", "Home landscaping quote", "Direct seedling shop"] },
    ]
  },
  {
    category: "homeservices",
    label: "Local Maintenance",
    icon: Wrench,
    desc: "Rapid response service booking forms, geographic coverage maps, and instant price calculators.",
    items: [
      { name: "Electrician Service", tag: "Express Electrical Booking", features: ["Emergency dial buttons", "SLA timing estimates", "Service price calculators"] },
      { name: "Plumbing Service", tag: "On-Call Plumbers Hub", features: ["Direct plumber routing", "Common service lists", "Area coverage tools"] },
      { name: "AC Repair Service", tag: "Appliance Detailing Books", features: ["Seasonal package selectors", "Technician slots", "Indian UPI checkout"] },
      { name: "Cleaning Service", tag: "Home & Commercial Schedulers", features: ["Sq.ft area pricing calculators", "Frequency planners", "Trust reviews cards"] },
      { name: "Pest Control Service", tag: "Hygiene SOW Portals", features: ["Pest diagnostic tables", "Guarantee warranty checks", "Safe chemical docs"] },
      { name: "Laundry Service", tag: "Garment Pick & Drop", features: ["Weight-based cost checks", "Pick-up time selections", "Live laundry status tracking"] },
    ]
  }
];

export default function Industries() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  // Flat list of all 75 niches to make search seamless
  const allFlatNiches = useMemo(() => {
    const list: { name: string; tag: string; features: string[]; categoryLabel: string; categoryId: string; parentIcon: any }[] = [];
    INDUSTRIES_DATA.forEach((group) => {
      group.items.forEach((item) => {
        list.push({
          ...item,
          categoryLabel: group.label,
          categoryId: group.category,
          parentIcon: group.icon,
        });
      });
    });
    return list;
  }, []);

  // Filter items based on active category and search text
  const filteredNiches = useMemo(() => {
    return allFlatNiches.filter((niche) => {
      const matchesCategory = activeCategory === "all" || niche.categoryId === activeCategory;
      const matchesSearch =
        niche.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        niche.tag.toLowerCase().includes(searchTerm.toLowerCase()) ||
        niche.categoryLabel.toLowerCase().includes(searchTerm.toLowerCase()) ||
        niche.features.some((f) => f.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [allFlatNiches, activeCategory, searchTerm]);

  return (
    <div className="relative pt-16">
      {/* 1. HERO HEADER */}
      <section className="relative py-20 bg-slate-950 overflow-hidden text-center border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />
        
        <div className="max-w-5xl mx-auto px-6 relative z-10 flex flex-col items-center gap-6">
          <Badge>Aesthetic Custom Web Solutions</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-sans">
            Websites Built For <br />
            <GradientText from="from-teal-400" via="via-emerald-400" to="to-purple-500">
              75+ Startup Verticals
            </GradientText>
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl leading-relaxed">
            We engineer high-performance, responsive websites and operational digital platforms customized for 
            practically every business sector. <strong>Empowering local startups in India and expanding global enterprises worldwide.</strong>
          </p>
        </div>
      </section>

      {/* 2. GEOGRAPHIC FOOTPRINT SECTION */}
      <Section id="geographic-reach" className="py-12 bg-slate-900/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* India Card */}
          <div className="relative p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/80 hover:border-teal-500/30 transition-all text-left flex flex-col gap-4">
            <div className="absolute top-4 right-6 text-3xl opacity-20 font-bold font-mono">🇮🇳</div>
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-pulse" />
              <h3 className="text-lg font-bold text-white tracking-wide">India-Wide Digital Growth</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              We design robust websites and cloud architectures matching local business standards. Includes seamless integration with 
              <strong> Indian UPI checkouts (Paytm, Razorpay, PhonePe)</strong>, local WhatsApp communication APIs, and optimized layouts tailored for fast loading speeds on mobile networks in Mumbai, Bangalore, Delhi, Pune, and tier-2/3 cities.
            </p>
            <div className="mt-2 flex flex-wrap gap-2 text-[10px] font-mono text-teal-400">
              <span className="bg-teal-500/5 border border-teal-500/10 px-2.5 py-1 rounded-full">UPI QR Integration</span>
              <span className="bg-teal-500/5 border border-teal-500/10 px-2.5 py-1 rounded-full">WhatsApp Dispatchers</span>
              <span className="bg-teal-500/5 border border-teal-500/10 px-2.5 py-1 rounded-full">Local SEO Packs</span>
            </div>
          </div>

          {/* Global Card */}
          <div className="relative p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/80 hover:border-purple-500/30 transition-all text-left flex flex-col gap-4">
            <div className="absolute top-4 right-6 text-3xl opacity-20 font-bold font-mono">🌐</div>
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-purple-400" />
              <h3 className="text-lg font-bold text-white tracking-wide">Global Enterprise Deployment</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              We scale startups globally with multi-language setups, localized multi-currency booking portals, compliance-ready layouts 
              (GDPR, CCPA), and high-availability worldwide distribution through <strong>Cloud Run & Cloudflare CDN nodes</strong> for instant worldwide load times.
            </p>
            <div className="mt-2 flex flex-wrap gap-2 text-[10px] font-mono text-purple-400">
              <span className="bg-purple-500/5 border border-purple-500/10 px-2.5 py-1 rounded-full">Multi-Currency (USD/EUR/INR)</span>
              <span className="bg-purple-500/5 border border-purple-500/10 px-2.5 py-1 rounded-full">Multilingual Setup</span>
              <span className="bg-purple-500/5 border border-purple-500/10 px-2.5 py-1 rounded-full">GDPR Compliance</span>
            </div>
          </div>
        </div>
      </Section>

      {/* 3. INTERACTIVE DIRECTORY & WORKBENCH */}
      <Section id="verticals-directory" backgroundGlow="both" className="!pt-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          
          {/* SEARCH & FILTERS CONTROLS */}
          <div className="flex flex-col gap-6 p-6 rounded-2xl bg-slate-900/30 border border-slate-900 backdrop-blur-md">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search your business or startup niche (e.g. Cafe, Hospital, Builder, Digital Marketing)..."
                className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500/50 rounded-xl pl-12 pr-6 py-4 text-xs text-white placeholder-slate-500 focus:outline-none transition-all"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-mono text-teal-400 hover:text-teal-300"
                >
                  Clear Clear
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2.5 items-center">
              <button
                onClick={() => setActiveCategory("all")}
                className={`px-4 py-2 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer border ${
                  activeCategory === "all"
                    ? "bg-teal-400 text-slate-950 border-teal-400 font-bold"
                    : "bg-slate-950 text-slate-400 border-slate-800/80 hover:border-slate-700"
                }`}
              >
                All Industries ({allFlatNiches.length})
              </button>
              {INDUSTRIES_DATA.map((cat) => (
                <button
                  key={cat.category}
                  onClick={() => setActiveCategory(cat.category)}
                  className={`px-4 py-2 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer border flex items-center gap-1.5 ${
                    activeCategory === cat.category
                      ? "bg-teal-400 text-slate-950 border-teal-400 font-bold"
                      : "bg-slate-950 text-slate-400 border-slate-800/80 hover:border-slate-700"
                  }`}
                >
                  <cat.icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* COUNT INDICATOR */}
          <div className="text-left flex items-center justify-between border-b border-slate-900 pb-4">
            <span className="text-xs text-slate-500 font-mono uppercase tracking-widest">
              Showing {filteredNiches.length} Custom Startup Channels
            </span>
            {searchTerm && (
              <span className="text-[10px] font-mono text-teal-400 bg-teal-500/5 border border-teal-500/10 px-2 py-0.5 rounded-full animate-pulse">
                Refining for "{searchTerm}"
              </span>
            )}
          </div>

          {/* DYNAMIC RESULTS GRID WITH ANIMATION */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            <AnimatePresence mode="popLayout">
              {filteredNiches.map((niche, idx) => {
                const Icon = niche.parentIcon;
                return (
                  <motion.div
                    key={niche.name}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card3D glowColor="teal" className="flex flex-col gap-5 h-full p-6 justify-between border border-slate-900/80 hover:border-teal-500/30">
                      <div>
                        {/* Top niche badge */}
                        <div className="flex items-center justify-between gap-2 mb-3.5">
                          <span className="text-[9px] font-mono uppercase tracking-wider text-teal-400 bg-teal-500/5 px-2.5 py-0.5 rounded-full border border-teal-500/10">
                            {niche.categoryLabel}
                          </span>
                          <span className="text-[9px] font-mono text-slate-500">
                            India & Global Support
                          </span>
                        </div>

                        {/* Title & Icon */}
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800/80 flex items-center justify-center text-teal-400 shrink-0">
                            <Icon className="w-4.5 h-4.5" />
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-white tracking-wide">{niche.name}</h3>
                            <p className="text-[10px] font-mono text-slate-500">{niche.tag}</p>
                          </div>
                        </div>

                        {/* Features listing */}
                        <div className="border-t border-slate-900/60 pt-3 flex flex-col gap-2 mt-2">
                          <span className="text-[8px] font-mono tracking-widest text-slate-500 uppercase">
                            Engineered Site Features:
                          </span>
                          {niche.features.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-center gap-1.5 text-[10px] text-slate-300 font-mono">
                              <Zap className="w-3 h-3 text-teal-400 shrink-0" />
                              <span className="truncate">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Direct CTA Link to contact pre-filled form */}
                      <Link
                        to={`/contact?type=${encodeURIComponent(niche.name)}`}
                        className="mt-4 pt-3 border-t border-slate-900/60 flex items-center justify-between text-[11px] font-bold text-teal-400 hover:text-teal-300 transition-colors group cursor-pointer"
                      >
                        <span>Request {niche.name} Website Blueprint</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Card3D>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {filteredNiches.length === 0 && (
              <div className="col-span-full py-16 text-center rounded-2xl border border-slate-900 bg-slate-950 flex flex-col items-center justify-center gap-3">
                <Search className="w-8 h-8 text-slate-700 animate-pulse" />
                <h3 className="text-sm font-bold text-slate-400">No matching business categories found</h3>
                <p className="text-xs text-slate-600 max-w-sm">
                  Try clearing your search term or selecting "All Industries" to see all 75+ startups and local businesses we support.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setActiveCategory("all");
                  }}
                  className="mt-2 text-xs text-teal-400 hover:text-teal-300 font-bold underline"
                >
                  Reset Search & Filters
                </button>
              </div>
            )}
          </div>

        </div>
      </Section>

      {/* 4. CTA FOOTER SECTION */}
      <section className="relative py-20 overflow-hidden bg-slate-950 border-t border-slate-900">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 via-transparent to-purple-600/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full bg-teal-500/5 blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-6 relative z-10">
          <Badge>Custom Scope Blueprint</Badge>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-sans">
            Ready to Build Your Website in India or Globally?
          </h2>
          <p className="text-slate-400 text-xs md:text-sm max-w-xl leading-relaxed">
            Choose your specific startup model above or submit your unique blueprints. Our AI engine generates detailed, transparent 4-phase roadmaps and complexity ratings within seconds.
          </p>
          <Link to="/contact" className="mt-4">
            <Button variant="primary" withArrow>
              Create SOW Website Blueprint &rarr;
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
