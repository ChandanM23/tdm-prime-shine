export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  priceLabel: string;
  badge?: string;
  shortDescription: string;
  iconName: string;
  imageUrl: string;
  ctaLabel: string;
  whatsappUrl: string;
  includedItems: string[];
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  shortAction: string;
  imageUrl: string;
}

export interface BeforeAfterPair {
  id: string;
  label: string;
  beforeImageUrl: string;
  afterImageUrl: string;
}

export interface RecentWorkItem {
  id: string;
  title: string;
  mediaType?: "image" | "video";
  imageUrl?: string;
  imageUrls?: string[];
  videoUrl?: string;
  placement:
    | "tall-left"
    | "wide-right"
    | "center-wide"
    | "bottom-left"
    | "bottom-right";
}

export interface ComparisonRow {
  feature: string;
  brandHas: boolean;
  othersHave: boolean;
}

export interface ProblemCostCard {
  title: string;
  points: string[];
}

export interface ReviewItem {
  id: string;
  author: string;
  locationOrService: string;
  rating: number;
  quote: string;
  dateLabel: string;
  avatarUrl: string;
  carImageUrl?: string;
  carImageUrls?: string[];
}

export interface FaqItem {
  question: string;
  shortAnswer: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface BusinessConfig {
  brand: {
    name: string;
    shortWordmark: string;
    tagline: string;
    city: string;
    regionOrCountry: string;
    logoText: string;
    logoImageUrl?: string;
    accentColor: string;
    accentHoverColor: string;
  };
  contact: {
    phoneDisplay: string;
    phoneRaw: string;
    whatsappNumber: string;
    whatsappPrefillMessage: string;
    email: string;
    address: string;
    operatingHours: string;
    responseTimePromise: string;
  };
  navbar: {
    links: FooterLink[];
    ctaLabel: string;
  };
  socialProof: {
    googleRating: string;
    reviewCount: number;
    ratingLabel: string;
    reviewsBasisPrefix: string;
  };
  hero: {
    locationLabel: string;
    headline: string;
    primaryCtaLabel: string;
    primaryCtaWhatsappUrl: string;
    heroVideoUrl: string;
    heroImageUrl: string;
  };
  trustedTestimonials: {
    heading: string;
    googleReviewsLabel: string;
    clientCountLabel: string;
    verifiedBadgeLabel: string;
  };
  reviews: ReviewItem[];
  about: {
    eyebrow: string;
    leadStatement: string;
    bodyCopy: string;
    leftImageUrl: string;
    centerImageUrl: string;
    stats: {
      value: string;
      label: string;
    }[];
  };
  servicesSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    includedLabel: string;
  };
  services: ServiceItem[];
  howItWorks: {
    eyebrow: string;
    mobileEyebrow: string;
    heading: string;
    caption: string;
    stickyImageUrl: string;
    steps: ProcessStep[];
  };
  problemCostSection: {
    eyebrow: string;
    heading: string;
    leftCard: ProblemCostCard;
    rightCard: ProblemCostCard;
  };
  beforeAfter: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    pairs: BeforeAfterPair[];
    scrollCards: BeforeAfterPair[];
    fullWidthComparison: {
      heading: string;
      beforeImageUrl: string;
      afterImageUrl: string;
    };
  };
  recentWork: {
    eyebrow: string;
    heading: string;
    items: RecentWorkItem[];
  };
  comparison: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    featuresColumnLabel: string;
    competitorLabel: string;
    rows: ComparisonRow[];
  };
  faqSection: {
    eyebrow: string;
    heading: string;
  };
  faqItems: FaqItem[];
  bookingSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    directPrompt: string;
    backgroundImageUrl: string;
    serviceOptions: string[];
    submitLabel: string;
  };
  mobileStickyBar: {
    callLabel: string;
    whatsappLabel: string;
    whatsappUrl: string;
  };
  footer: {
    teamImageUrl: string;
    teamBadge: string;
    visitHeading: string;
    visitDescription: string;
    hoursPrimaryLabel: string;
    hoursPrimaryValue: string;
    hoursSecondaryLabel: string;
    hoursSecondaryValue: string;
    googleMapsEmbedUrl: string;
    brandSummary: string;
    navTitle: string;
    bookLinkLabel: string;
    utilitiesTitle: string;
    utilityLinks: FooterLink[];
    contactTitle: string;
    shopTitle: string;
    addressLine1: string;
    hoursLine: string;
    serviceAreaLine: string;
    brandSubtitle: string;
    copyrightText: string;
    instagramHandle: string;
    instagramUrl: string;
    mapLabels: [string, string, string];
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
  };
}

export const businessData: BusinessConfig = {
  /* -------------------------------------------------------------------------- */
  /* BRAND & CONTACT DETAILS                                                    */
  /* -------------------------------------------------------------------------- */
  brand: {
    name: "T.D.M Prime Shine",
    shortWordmark: "tdm prime shine",
    tagline:
      "Mobile Valeting • Deep Clean Valets • Machine Polish & Ceramic Coatings",
    city: "Manchester",
    regionOrCountry: "UK",
    logoText: "T.D.M PRIME SHINE",
    logoImageUrl: "https://res.cloudinary.com/weraac7q/image/upload/v1796975935/TDM_PRIME_SHINE_mobile_Valeting_services.jpg",
    accentColor: "#089FF2",
    accentHoverColor: "#089FF2",
  },
  contact: {
    phoneDisplay: "07511 202472",
    phoneRaw: "+447511202472",
    whatsappNumber: "447511202472",
    whatsappPrefillMessage:
      "Hi T.D.M Prime Shine, I'd like a quote to book a valet for my vehicle.",
    email: "tdmprimeshine@gmail.com",
    address: "Based in Sale • Mobile Across Trafford & Greater Manchester",
    operatingHours: "Mon–Sat: 9:00 AM – 6:00 PM (Sun: Closed)",
    responseTimePromise: "Fast WhatsApp reply & easy doorstep booking",
  },

  /* -------------------------------------------------------------------------- */
  /* NAVBAR                                                                     */
  /* -------------------------------------------------------------------------- */
  navbar: {
    links: [
      { label: "Services", href: "#services" },
      { label: "Results", href: "#results" },
      { label: "Reviews", href: "#reviews" },
      { label: "FAQ", href: "#faq" },
    ],
    ctaLabel: "WhatsApp",
  },

  /* -------------------------------------------------------------------------- */
  /* HERO SECTION (VIDEO + FALLBACK IMAGE + WHATSAPP CTA + GOOGLE RATING)       */
  /* -------------------------------------------------------------------------- */
  socialProof: {
    googleRating: "5.0",
    reviewCount: 81,
    ratingLabel: "Excellent",
    reviewsBasisPrefix: "Based on",
  },
  hero: {
    locationLabel: "SERVING TRAFFORD & GREATER MANCHESTER, UK",
    headline:
      "Showroom-standard valeting and detailing—delivered straight to your home or workplace.",
    primaryCtaLabel: "Get Instant WhatsApp Quote",
    primaryCtaWhatsappUrl:
      "https://wa.me/447511202472?text=Hi%20T.D.M%20Prime%20Shine%2C%20I%27d%20like%20a%20quote%20to%20book%20a%20valet%20for%20my%20vehicle.",
    heroVideoUrl: "https://res.cloudinary.com/dxr3pcmsa/video/upload/v1796899777/AUUbXhbNMSV3RpHIcecMIGpws_q9gaby.mp4",
    heroImageUrl: "/images/hero-detailing.jpg",
  },

  /* -------------------------------------------------------------------------- */
  /* TRUSTED TESTIMONIALS SECTION (AFTER HERO)                                  */
  /* -------------------------------------------------------------------------- */
  trustedTestimonials: {
    heading: "Trusted Across Trafford & Manchester.",
    googleReviewsLabel: "Google Reviews",
    clientCountLabel: "80+ Verified 5★ Reviews",
    verifiedBadgeLabel: "Google Verified",
  },
  reviews: [
    {
      id: "rev-1",
      author: "Kyle Layland",
      locationOrService: "Deep Clean Valet",
      rating: 5,
      quote:
        '"WOW! I’d tried a few mobile valets before but Tom is by far the best. The attention to detail is insane and he was even able to buff out a few marks for me before the vehicle goes back. Smells incredible inside. Honestly can’t recommend him enough - the trolley keyring was a lovely touch."',
      dateLabel: "Verified Google Review",
      avatarUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      carImageUrl:
        "https://res.cloudinary.com/weraac7q/image/upload/v1796984041/unnamed_3.webp",
      carImageUrls: [
        "https://res.cloudinary.com/weraac7q/image/upload/v1796984041/unnamed_3.webp",
        "https://res.cloudinary.com/weraac7q/image/upload/v1796984042/unnamed.webp",
        "https://res.cloudinary.com/weraac7q/image/upload/v1796984041/unnamed_1.webp",
      ],
    },
    {
      id: "rev-2",
      author: "Lucy Warburton",
      locationOrService: "Full Valet",
      rating: 5,
      quote:
        '"We had our Range Rover treated to a full valet, and we couldn’t be happier with the results. Tom has done an outstanding job, both inside and out. The exterior is gleaming, and the interior looks immaculate, with incredible attention to detail throughout. If you’re looking for someone reliable who takes pride in what they do and delivers top-quality results, I couldn’t recommend T.D.M Prime Shine enough. Thanks again Tom! Will definitely be using your services again! Thank 🚘✨."',
      dateLabel: "Verified Google Review",
      avatarUrl:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      carImageUrl:
        "https://res.cloudinary.com/weraac7q/image/upload/v1796984041/unnamed_2.webp",
      carImageUrls: [
        "https://res.cloudinary.com/weraac7q/image/upload/v1796984041/unnamed_2.webp",
        "https://res.cloudinary.com/weraac7q/image/upload/v1796984040/unnamed_6.webp",
        "https://res.cloudinary.com/weraac7q/image/upload/v1796984040/unnamed_4.webp",
      ],
    },
    {
      id: "rev-3",
      author: "Jake Mclellan",
      locationOrService: "Prime Maintenance Valet",
      rating: 5,
      quote:
        '"Best valet I have had in a long long time, thank you."',
      dateLabel: "Verified Google Review",
      avatarUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      carImageUrl:
        "https://res.cloudinary.com/weraac7q/image/upload/v1796984040/unnamed_7.webp",
      carImageUrls: [
        "https://res.cloudinary.com/weraac7q/image/upload/v1796984040/unnamed_7.webp",
        "https://res.cloudinary.com/weraac7q/image/upload/v1796984039/unnamed_8.webp",
      ],
    },
  ],

  /* -------------------------------------------------------------------------- */
  /* ABOUT SECTION                                                              */
  /* -------------------------------------------------------------------------- */
  about: {
    eyebrow: "ABOUT T.D.M PRIME SHINE",
    leadStatement:
      "T.D.M Prime Shine is a fully insured mobile valeting and detailing service based in Sale, bringing showroom-quality care straight to your home or workplace across Trafford and Manchester.",
    bodyCopy:
      "Our mobile unit carries its own onboard water and electricity supply—meaning we don't need access to your taps or power sockets. Just sit back while we restore your vehicle inside and out.",
    leftImageUrl: "https://res.cloudinary.com/weraac7q/image/upload/v1796975935/TDM_PRIME_SHINE_mobile_Valeting_services.jpg",
    centerImageUrl:
      "https://i.pinimg.com/1200x/96/93/ae/9693ae82f38cac4055b91bfd32d2e339.jpg",
    stats: [
      { value: "98%", label: "Facebook Recommended" },
      { value: "5.0★", label: "81+ Google Reviews" },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* SERVICES SECTION (4 REAL TDM PRIME SHINE PACKAGES + WHATSAPP LINKS)        */
  /* -------------------------------------------------------------------------- */
  servicesSection: {
    eyebrow: "SERVICES & PRICING",
    heading: "Valeting & Detailing Packages.",
    subtitle:
      "Whether your vehicle needs a regular freshen-up or a full showroom reset, we come to your door with our own water and electricity.",
    includedLabel: "What's Included",
  },
  services: [
    {
      id: "prime-valet",
      number: "01",
      title: "Prime Valet (Maintenance Plan)",
      priceLabel: "From £45",
      shortDescription:
        "Ideal every 2 to 4 weeks to keep your vehicle spotless. Safe exterior wash, wheel clean, full vacuum, trim wipe-down, and protective wax sealant.",
      iconName: "Droplets",
      imageUrl:
        "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80",
      ctaLabel: "Book Prime Valet",
      whatsappUrl:
        "https://wa.me/447511202472?text=Hi%20T.D.M%20Prime%20Shine%2C%20I%27d%20like%20to%20book%20a%20Prime%20Valet%20(from%20%C2%A345).%20My%20vehicle%20and%20postcode%20are%3A%20",
      includedItems: [
        "Safe Snow Foam & Hand Wash",
        "Alloy Wheels & Tyres Dressed",
        "Full Interior & Boot Vacuum",
        "Dashboard & Console Sanitised",
        "Streak-Free Windows Inside & Out",
        "Protective Wax Sealant & Scent",
      ],
    },
    {
      id: "full-valet",
      number: "02",
      title: "Full Valet",
      priceLabel: "From £60",
      badge: "POPULAR",
      shortDescription:
        "A comprehensive inside-and-out clean designed to refresh tired interiors, remove road grime, and leave your paintwork gleaming.",
      iconName: "Sparkles",
      imageUrl:
        "https://i.pinimg.com/736x/52/18/5a/52185a7990d2170e0e2977ff5782af18.jpg",
      ctaLabel: "Book Full Valet",
      whatsappUrl:
        "https://wa.me/447511202472?text=Hi%20T.D.M%20Prime%20Shine%2C%20I%27d%20like%20to%20book%20a%20Full%20Valet%20(from%20%C2%A360).%20My%20vehicle%20and%20postcode%20are%3A%20",
      includedItems: [
        "Full Exterior Pre-Wash & Hand Wash",
        "Door Shuts, Fuel Cap & Sills Cleaned",
        "Deep Interior Vacuum & Dusting",
        "Upholstery & Mat Freshen-Up",
        "Glass & Trim Detailing",
        "Hydrophobic Wax Protection",
      ],
    },
    {
      id: "deep-clean-valet",
      number: "03",
      title: "Deep Clean Valet (Showroom Standard)",
      priceLabel: "From £100",
      badge: "BEST VALUE",
      shortDescription:
        "Our flagship showroom restoration for family cars, vans, and heavily soiled interiors. Includes seat shampooing, sanitising, and full decontamination.",
      iconName: "ShieldCheck",
      imageUrl:
        "https://i.pinimg.com/736x/11/8b/6a/118b6ac0e8c8639f4a1a0410d3a495e4.jpg",
      ctaLabel: "Book Deep Clean Valet",
      whatsappUrl:
        "https://wa.me/447511202472?text=Hi%20T.D.M%20Prime%20Shine%2C%20I%27d%20like%20to%20book%20a%20Deep%20Clean%20Valet%20(from%20%C2%A3100).%20My%20vehicle%20and%20postcode%20are%3A%20",
      includedItems: [
        "Seats & Carpets Shampooed & Extracted",
        "Full Interior Sanitisation & Luxury Scent",
        "Tar, Bug & Iron Fallout Removal",
        "Intricate Vents, Crevices & Trim Detail",
        "Deep Wheel Barrel & Arch Clean",
        "Long-Lasting Wax Sealant Finish",
      ],
    },
    {
      id: "polish-ceramic-coating",
      number: "04",
      title: "Machine Polish & Ceramic Coatings",
      priceLabel: "Custom Quote",
      shortDescription:
        "Enhance paint clarity, remove light swirl marks, and lock in a durable hydrophobic shield against UV rays, road salt, and bird droppings.",
      iconName: "Layers",
      imageUrl:
        "https://i.pinimg.com/736x/21/c4/cc/21c4cc9101895fb2e1fb96124e3253ae.jpg",
      ctaLabel: "Enquire About Polish & Ceramic",
      whatsappUrl:
        "https://wa.me/447511202472?text=Hi%20T.D.M%20Prime%20Shine%2C%20I%27d%20like%20a%20quote%20for%20Machine%20Polish%20or%20Ceramic%20Coating.%20My%20vehicle%20and%20postcode%20are%3A%20",
      includedItems: [
        "Full Paint Decontamination & Clay",
        "Machine Gloss Enhancement Polish",
        "Swirl & Oxidation Reduction",
        "Durable Ceramic Coating Application",
        "Extreme Water Beading & Dirt Repellency",
        "Cars, SUVs & Commercial Vans Covered",
      ],
    },
  ],

  /* -------------------------------------------------------------------------- */
  /* HOW IT WORKS / PROCESS SECTION                                             */
  /* -------------------------------------------------------------------------- */
  howItWorks: {
    eyebrow: "HOW IT WORKS",
    mobileEyebrow: "PROCESS",
    heading: "Showroom Results At Your Doorstep In Three Easy Steps.",
    caption:
      "No hoses, no extension leads, and no waiting at a car wash—we bring everything needed straight to you.",
    stickyImageUrl:
      "https://res.cloudinary.com/dxr3pcmsa/image/upload/v1796903224/6a29b2ff307d16e3fb2a9a54_729829758e4685b1b7e5ad5c1ea8f3c1_lorenzo-hamers-YmbLpmhOTy4-unsplash_qz9pen.webp",
    steps: [
      {
        stepNumber: "01",
        title: "MESSAGE OR BOOK ONLINE",
        shortAction:
          "Send your vehicle type, postcode, and preferred valet package via WhatsApp, phone, or our online booking link.",
        imageUrl:
          "https://res.cloudinary.com/dxr3pcmsa/image/upload/v1796903238/6a29a9a7307d16e3fb269c34_79965e42c085b8496142250419c7e06f_ChatGPT_Image_Jun_11_2026_02_14_49_AM-p-800_bylvqz.webp",
      },
      {
        stepNumber: "02",
        title: "WE ARRIVE FULLY SELF-SUFFICIENT",
        shortAction:
          "We pull up to your home or workplace in Trafford or Manchester with our own onboard water tank and electricity.",
        imageUrl:
          "https://res.cloudinary.com/dxr3pcmsa/image/upload/v1796903256/6a29acfc25a9744db8141b57_8c811c01e81f3f4e3caf58af215d077b_ChatGPT_Image_Jun_11_2026_02_29_01_AM_oocyhj.webp",
      },
      {
        stepNumber: "03",
        title: "ENJOY YOUR SHOWROOM FINISH",
        shortAction:
          "Step back into a fresh, sanitised cabin and gleaming exterior protected with our signature wax sealant.",
        imageUrl:
          "https://res.cloudinary.com/dxr3pcmsa/image/upload/v1796903268/6a29ae0f712fee2f306f689c_2dfa056a3cec122bddb4db4e2bfe27f8_ChatGPT_Image_Jun_11_2026_02_33_34_AM-p-800_gd9wnr.webp",
      },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* PROBLEM & REAL COST COMPARISON SECTION (RIGHT ABOVE BEFORE & AFTER)        */
  /* -------------------------------------------------------------------------- */
  problemCostSection: {
    eyebrow: "WHY MOBILE VALETING MATTERS",
    heading: "Skip The Roadside Scratch-and-Shine.",
    leftCard: {
      title: "Quick Roadside Car Washes",
      points: [
        "Reused sponges and gritty brushes inflict swirl marks",
        "Harsh traffic film removers dull trim and strip protection",
        "Wastes your weekend queuing in traffic",
      ],
    },
    rightCard: {
      title: "The T.D.M Prime Shine Standard",
      points: [
        "Safe snow foam and clean microfibre wash methods",
        "Deep interior shampooing, sanitising, and luxury scent",
        "100% mobile with onboard water & electric at your door",
      ],
    },
  },

  /* -------------------------------------------------------------------------- */
  /* BEFORE & AFTER SECTION                                                     */
  /* -------------------------------------------------------------------------- */
  beforeAfter: {
    eyebrow: "BEFORE & AFTER",
    heading: "From Dirty To Dazzling.",
    subtitle:
      "See how our Deep Clean Valets, shampoo extraction, and protective sealants bring daily drivers back to showroom condition.",
    pairs: [
      {
        id: "first-image",
        label: "First Image — Full Exterior Wash & Wax Sealant",
        beforeImageUrl: "/images/ba-before-1.jpg",
        afterImageUrl: "/images/ba-after-1.jpg",
      },
      {
        id: "second-image",
        label: "Second Image — Showroom Deep Clean Restoration",
        beforeImageUrl:
          "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1200&q=80",
        afterImageUrl:
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      },
    ],
    scrollCards: [
      {
        id: "scroll-card-1",
        label: "Scroll Card 1 — Exterior Gloss & Protection",
        beforeImageUrl: "/images/ba-before-1.jpg",
        afterImageUrl: "/images/ba-after-1.jpg",
      },
      {
        id: "scroll-card-2",
        label: "Scroll Card 2 — Full Showroom Reset",
        beforeImageUrl:
          "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=900&q=80",
        afterImageUrl:
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      },
    ],
    fullWidthComparison: {
      heading: "Slide to compare before & after",
      beforeImageUrl: "/images/ba-before-1.jpg",
      afterImageUrl: "/images/ba-after-1.jpg",
    },
  },

  /* -------------------------------------------------------------------------- */
  /* RECENT WORK GALLERY SECTION                                                */
  /* -------------------------------------------------------------------------- */
  recentWork: {
    eyebrow: "RECENT WORK",
    heading: "Vehicles Recently Transformed.",
    items: [
      {
        id: "work-valet",
        title: "Full Valet",
        mediaType: "video",
        imageUrl: "",
        imageUrls: [],
        videoUrl:
          "https://res.cloudinary.com/weraac7q/video/upload/v1796987835/Video-35708.mp4",
        placement: "tall-left",
      },
      {
        id: "work-correction",
        title: "GOLD PACKAGE + POLISH",
        mediaType: "image",
        imageUrl:
          "https://res.cloudinary.com/weraac7q/image/upload/v1796986982/SaveVid.Net_656755336_18134754841520882_2965116172623475361_n.jpg",
        imageUrls: [
          "https://res.cloudinary.com/weraac7q/image/upload/v1796986982/SaveVid.Net_656755336_18134754841520882_2965116172623475361_n.jpg",
          "https://res.cloudinary.com/weraac7q/image/upload/v1796986979/SaveVid.Net_649701906_17965398894018192_8749824195902063389_n.jpg",
          "https://res.cloudinary.com/weraac7q/image/upload/v1796986981/SaveVid.Net_651444318_18082834595368355_2635980011362848392_n.jpg",
          "https://res.cloudinary.com/weraac7q/image/upload/v1796986979/SaveVid.Net_670559646_18455934034128147_2026493808310974460_n.jpg",
        ],
        videoUrl: "",
        placement: "wide-right",
      },
      {
        id: "work-ceramic",
        title: "Mobile valet - Silver package",
        mediaType: "image",
        imageUrl:
          "https://res.cloudinary.com/weraac7q/image/upload/v1796987239/SaveVid.Net_651223578_18034541480717239_347583299251375192_n.jpg",
        imageUrls: [
          "https://res.cloudinary.com/weraac7q/image/upload/v1796987239/SaveVid.Net_651223578_18034541480717239_347583299251375192_n.jpg",
          "https://res.cloudinary.com/weraac7q/image/upload/v1796987237/SaveVid.Net_651328979_18050271167723361_2679112994450164547_n.jpg",
          "https://res.cloudinary.com/weraac7q/image/upload/v1796987235/SaveVid.Net_662368436_18370593085160898_4469446339870489500_n.jpg",
        ],
        videoUrl: "",
        placement: "center-wide",
      },
      {
        id: "work-interior",
        title: "Deep Clean Valet & Seat Shampoo",
        mediaType: "image",
        imageUrl:
          "https://res.cloudinary.com/weraac7q/image/upload/v1796988055/SaveVid.Net_640956536_17962657440023909_3722608081038681050_n.webp",
        imageUrls: [
          "https://res.cloudinary.com/weraac7q/image/upload/v1796988055/SaveVid.Net_640956536_17962657440023909_3722608081038681050_n.webp",
          "https://res.cloudinary.com/weraac7q/image/upload/v1796988054/SaveVid.Net_656139185_18112797601708267_3844328893361472036_n.webp",
          "https://res.cloudinary.com/weraac7q/image/upload/v1796988056/SaveVid.Net_654298706_18222854551314418_6456885891660030794_n.webp",
        ],
        videoUrl: "",
        placement: "bottom-left",
      },
      {
        id: "work-vans",
        title: "Full Valeting",
        mediaType: "video",
        imageUrl:
          "",
        imageUrls: [],
        videoUrl: "https://res.cloudinary.com/weraac7q/video/upload/v1796987873/Video-14570.mp4",
        placement: "bottom-right",
      },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* COMPARISON TABLE SECTION                                                   */
  /* -------------------------------------------------------------------------- */
  comparison: {
    eyebrow: "EXPERIENCE THE DIFFERENCE",
    heading: "Why Choose T.D.M Prime Shine",
    subtitle:
      "Fully insured, reliable doorstep valeting across Trafford & Manchester with zero hassle.",
    featuresColumnLabel: "Features",
    competitorLabel: "Standard Car Washes",
    rows: [
      { feature: "Onboard Water & Electricity Supply", brandHas: true, othersHave: false },
      { feature: "Home & Workplace Mobile Visits", brandHas: true, othersHave: false },
      { feature: "Fully Insured Valeting Specialist", brandHas: true, othersHave: false },
      { feature: "Seats Shampooed & Sanitised", brandHas: true, othersHave: false },
      { feature: "Protective Wax Sealant Included", brandHas: true, othersHave: false },
      { feature: "Machine Polish & Ceramic Coatings", brandHas: true, othersHave: false },
      { feature: "2 & 4-Week Maintenance Valet Plans", brandHas: true, othersHave: false },
      { feature: "5.0★ Rated on Google (80+ Reviews)", brandHas: true, othersHave: false },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* FAQ SECTION                                                                */
  /* -------------------------------------------------------------------------- */
  faqSection: {
    eyebrow: "FAQ",
    heading: "Frequently Asked Questions.",
  },
  faqItems: [
    {
      question: "Do I Need To Provide Water Or Electricity?",
      shortAnswer:
        "No! Our mobile valeting van is fully self-sufficient with its own onboard water supply and electricity, so we can clean your vehicle at home, work, or even in an apartment car park.",
    },
    {
      question: "Which Areas Do You Cover?",
      shortAnswer:
        "We are based in Sale and cover all of Trafford and Greater Manchester, including Altrincham, Hale, Timperley, Stretford, Urmston, Didsbury, Chorlton, Stockport, and Manchester City Centre.",
    },
    {
      question: "What Is The Difference Between A Full Valet And A Deep Clean Valet?",
      shortAnswer:
        "Our Full Valet (from £60) gives your vehicle a thorough interior and exterior refresh, while our Showroom Deep Clean Valet (from £100) goes deeper with full seat and carpet shampoo extraction, sanitising, and intensive decontamination.",
    },
    {
      question: "Do You Offer Regular Maintenance Plans?",
      shortAnswer:
        "Yes—our Prime Valet maintenance plan (from £45) is designed for every 2 or 4 weeks to keep your vehicle consistently looking showroom fresh.",
    },
    {
      question: "Do You Clean SUVs And Commercial Vans?",
      shortAnswer:
        "Yes, we valet all vehicle sizes including hatchbacks, saloons, 4x4s/SUVs, and commercial vans (such as VW Transporters and work vans).",
    },
    {
      question: "Are You Insured?",
      shortAnswer:
        "Yes, T.D.M Prime Shine is a fully insured mobile valeting and detailing business for complete peace of mind while working on your vehicle.",
    },
    {
      question: "What Are Your Opening Hours?",
      shortAnswer:
        "We operate Monday to Saturday from 9:00 AM to 6:00 PM (9:30 AM – 6:00 PM Mon/Tue/Thu, 9:30 AM – 5:00 PM Wed/Fri, and 9:00 AM – 5:00 PM Saturday). Closed Sundays.",
    },
    {
      question: "How Do I Book An Appointment?",
      shortAnswer:
        "You can message us directly on WhatsApp or call 07511 202472, use the instant quote builder below, or book a slot online via our HeyGoldie booking page.",
    },
  ],

  /* -------------------------------------------------------------------------- */
  /* 2-CLICK WHATSAPP QUOTE BUILDER SECTION                                     */
  /* -------------------------------------------------------------------------- */
  bookingSection: {
    eyebrow: "INSTANT QUOTE",
    heading: "Instant WhatsApp Quote Builder.",
    subtitle:
      "Enter your vehicle, choose your valet package, and add your Trafford or Manchester postcode—send straight to our WhatsApp in two clicks.",
    directPrompt: "Prefer calling, texting, or booking online directly?",
    backgroundImageUrl: "/images/book-foam-bg.jpg",
    serviceOptions: [
      "Prime Valet (Maintenance)",
      "Full Valet",
      "Deep Clean Valet",
      "Polish & Ceramic Coating",
    ],
    submitLabel: "Send to WhatsApp for Instant Quote",
  },

  /* -------------------------------------------------------------------------- */
  /* MOBILE STICKY BAR                                                          */
  /* -------------------------------------------------------------------------- */
  mobileStickyBar: {
    callLabel: "Call ",
    whatsappLabel: "WhatsApp Quote",
    whatsappUrl: "https://wa.me/447511202472",
  },

  /* -------------------------------------------------------------------------- */
  /* FOOTER SECTION                                                             */
  /* -------------------------------------------------------------------------- */
  footer: {
    teamImageUrl:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1000&q=80",
    teamBadge: "WE SUPPLY WATER & ELECTRIC",
    visitHeading: "Service Area",
    visitDescription:
      "Based in Sale, Trafford—we bring fully insured mobile valeting and detailing straight to your home or workplace across Greater Manchester.",
    hoursPrimaryLabel: "Monday – Saturday",
    hoursPrimaryValue: "9:00 AM – 6:00 PM",
    hoursSecondaryLabel: "Sunday",
    hoursSecondaryValue: "Closed",
    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d76082.69885238176!2d-2.23532205!3d53.42225955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4be0dcb666cdeb35%3A0x88e2e6bbd0a4816c!2sTDM%20PRIME%20SHINE%20(mobile%20Valeting%20services)!5e0!3m2!1sen!2sin!4v1796988477261!5m2!1sen!2sin",
    brandSummary:
      "T.D.M Prime Shine provides fully insured mobile car valeting, deep cleans, machine polishing, and ceramic coatings across Trafford & Manchester.",
    navTitle: "QUICK LINKS",
    bookLinkLabel: "WhatsApp Quote",
    utilitiesTitle: "AREAS COVERED",
    utilityLinks: [
      { label: "Sale & Trafford", href: "#quote-form" },
      { label: "Altrincham & Hale", href: "#quote-form" },
      { label: "Manchester City Centre", href: "#quote-form" },
      { label: "Stretford & Urmston", href: "#quote-form" },
      { label: "Didsbury & Stockport", href: "#quote-form" },
    ],
    contactTitle: "CONTACT & HOURS",
    shopTitle: "T.D.M Prime Shine",
    addressLine1: "Sale, Trafford & Greater Manchester",
    hoursLine: "Mon–Sat: 9:00 AM – 6:00 PM",
    serviceAreaLine: "100% Mobile • Own Water & Electric",
    brandSubtitle: "Mobile Valeting • Deep Cleans • Ceramic",
    copyrightText: "© 2026 T.D.M Prime Shine. All Rights Reserved.",
    instagramHandle: "@tdmprimeshine",
    instagramUrl: "https://www.instagram.com/tdmprimeshine/",
    mapLabels: ["SALE", "TRAFFORD", "MANCHESTER"],
  },

  /* -------------------------------------------------------------------------- */
  /* SEO METADATA                                                               */
  /* -------------------------------------------------------------------------- */
  seo: {
    metaTitle:
      "T.D.M Prime Shine | Mobile Car Valeting & Detailing in Trafford & Manchester",
    metaDescription:
      "5.0★ rated mobile valeting in Sale, Trafford & Manchester. Prime valets from £45, Full valets from £60, Deep cleans from £100, polish & ceramic coatings. Own water & electric.",
  },
};
