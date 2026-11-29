let toastTimer;
// =========================================================================
    // 1. SUPABASE CONFIGURATION & LOCALIZED PHILIPPINE PESO CATALOG
    // =========================================================================
        const THEME_STORAGE_KEY = 'reviewsync_theme_mode_v2';
    const INITIAL_PRODUCTS = [
      {
        id: 'p1',
        title: 'GlowRecipe Watermelon Glow Niacinamide Dew Drops',
        shortTitle: 'GlowRecipe Dew Drops',
        brand: 'Glow Recipe Official',
        storeBadge: 'Mall',
        category: 'Skincare',
        price: 1299.00,
        originalPrice: 1850.00,
        soldCount: '48.2K sold',
        repurchasesCount: '12.4K+ shop repurchases',
        sold30Days: '4.1K+ sold in last 30 days',
        responseRate: '99% responds within 24h',
        shipRate: '96% ships within 24h',
        publicRating: 4.7,
        publicReviewCount: 3420,
        visualGradient: 'from-rose-500/25 via-pink-500/15 to-rose-100/40 dark:to-zinc-900',
        gallery: [
          { label: '40ml Serum Bottle', icon: '🧴', bg: 'from-pink-500/35 via-rose-500/20 to-zinc-900', caption: 'Lightweight gel-serum texture with niacinamide' },
          { label: 'Dewy Skin Swatch', icon: '✨', bg: 'from-rose-400/35 via-amber-500/15 to-zinc-900', caption: 'Instant glass-skin highlight without mica or glitter' },
          { label: 'Friend Routine Shot', icon: '📸', bg: 'from-emerald-500/25 via-pink-500/20 to-zinc-900', caption: 'Uploaded by Maya Lin • Morning SPF Layering' }
        ],
        smartDecision: {
          verdictType: 'high',
          headline: 'High Confidence Buy',
          summary: 'The serum is often described as lightweight, hydrating, and zero-pilling under SPF. 2 of your active peers repurchased this item.',
          strengths: [
            'Zero pilling under sunscreen & skin tints (confirmed by Maya & Chloe)',
            'Noticeable hydration & glow within 3 days of daily use',
            '96% of PeerCircle buyers rated texture 5/5'
          ],
          weaknesses: [
            'Sweet watermelon scent may bother fragrance-sensitive skin',
            'Pump dispenses generously—1 pump is plenty for full face'
          ]
        },
        peerKeywords: ['No pilling', 'Glass skin', 'Worth the hype', 'Repurchased'],
        publicKeywords: ['Smells amazing', 'Hydrating', 'Legit Mall', 'Fast shipping'],
        peerReviews: [
          {
            id: 'pr1',
            friendId: 'f1',
            rating: 5,
            date: '2 days ago',
            verified: true,
            variant: '40ml Full Size',
            text: 'On my second bottle! I mix one pump into my skin tint every morning and it gives the cleanest dewy finish without looking greasy in Manila weather.',
            photos: [{ icon: '🧴', label: 'Vanity Shelf' }, { icon: '✨', label: 'Cheek Glow' }],
            helpful: 14
          },
          {
            id: 'pr2',
            friendId: 'f3',
            rating: 5,
            date: '1 week ago',
            verified: true,
            variant: '40ml Full Size',
            text: 'Bought this after Maya recommended it in our circle. Calmed down my redness around my nose in less than a week!',
            photos: [{ icon: '💧', label: 'Texture Drop' }],
            helpful: 9
          }
        ],
        publicReviews: [
          {
            id: 'pub1',
            author: 'S**h M.',
            rating: 5,
            date: '3 days ago',
            verified: true,
            variant: '40ml Full Size',
            text: 'Arrived sealed in 2 days! Makes my makeup sit so smoothly.',
            hasPhoto: true
          },
          {
            id: 'pub2',
            author: 'tiktok_shopper99',
            rating: 3,
            date: '5 days ago',
            verified: false,
            variant: '40ml Full Size',
            text: 'Smaller bottle than I expected for the price.',
            hasPhoto: false
          }
        ]
      },
      {
        id: 'p4',
        title: 'In stock University Series: Chasing in the Wild, Safe Skies, Archer, The Rain in España',
        shortTitle: 'University Series Books',
        brand: 'evelynnnn shop',
        storeBadge: 'Star Shop',
        category: 'Books & Lifestyle',
        price: 139.00,
        originalPrice: 219.00,
        soldCount: '23.5K sold',
        repurchasesCount: '8.4K+ shop repurchases',
        sold30Days: '1.5K+ sold in last 30 days',
        responseRate: '98% responds within 24h',
        shipRate: '73% ships within 48h',
        publicRating: 4.7,
        publicReviewCount: 2600,
        visualGradient: 'from-amber-400/25 via-orange-400/15 to-amber-100/40 dark:to-zinc-900',
        gallery: [
          { label: 'Chasing in the Wild', icon: '📚', bg: 'from-amber-500/35 via-orange-500/20 to-zinc-900', caption: 'In stock University Series by 4reuminct • Cream paper' },
          { label: 'Safe Skies, Archer', icon: '✈️', bg: 'from-rose-500/30 via-amber-500/20 to-zinc-900', caption: 'Complete matte laminated cover with bookmark freebie' },
          { label: 'The Rain in España', icon: '🌧️', bg: 'from-cyan-500/30 via-blue-500/20 to-zinc-900', caption: 'Verified bundle pack with thick bubble wrap' }
        ],
        smartDecision: {
          verdictType: 'high',
          headline: 'High Confidence Buy',
          summary: 'The book is often described as affordable, visually appealing, and worth adding to a collection. Many mention clear printing, readable pages, and a thick format.',
          strengths: [
            'Clear printing, readable pages, and thick quality format (Chloe & 2.6K buyers)',
            'Includes freebies and secure bubble-wrap packaging',
            'Next-day delivery eligible within Metro Manila'
          ],
          weaknesses: [
            'Minor spine denting can occur if courier handles roughly',
            'Popular titles sell out quickly during Payday & Mega Sales'
          ]
        },
        peerKeywords: ['Clear printing', 'Thick pages', 'Worth collecting', 'Fast ship'],
        publicKeywords: ['Affordable', 'Visually appealing', 'Readable pages', 'Well packed'],
        peerReviews: [
          {
            id: 'pr6',
            friendId: 'f3',
            rating: 5,
            date: '3 days ago',
            verified: true,
            variant: 'Chasing in the Wild',
            text: 'Super crisp print and thick pages! Arrived in Valenzuela in 2 days with zero dents and cute bookmarks.',
            photos: [{ icon: '📚', label: 'Book Stack' }],
            helpful: 18
          }
        ],
        publicReviews: [
          {
            id: 'pub9',
            author: 'K** L**n',
            rating: 4,
            date: '4 days ago',
            verified: true,
            variant: 'Chasing in the Wild',
            text: 'Although may mga ibang sira but the quality is good. And pantay siya nung pagdating ko...',
            hasPhoto: true
          },
          {
            id: 'pub10',
            author: 'N**a W.',
            rating: 5,
            date: '6 days ago',
            verified: true,
            variant: 'Safe Skies, Archer',
            text: 'Legit Star Shop! Will definitely complete the whole University Series here.',
            hasPhoto: true
          }
        ]
      },
      {
        id: 'p2',
        title: 'Sony WH-CH720N Wireless Noise Canceling Headphones',
        shortTitle: 'Sony WH-CH720N ANC',
        brand: 'Sony Philippines Mall',
        storeBadge: 'Mall',
        category: 'Tech',
        price: 4899.00,
        originalPrice: 7499.00,
        soldCount: '19.4K sold',
        repurchasesCount: '3.2K+ shop repurchases',
        sold30Days: '940+ sold in last 30 days',
        responseRate: '99% responds within 24h',
        shipRate: '98% ships within 24h',
        publicRating: 4.5,
        publicReviewCount: 1890,
        visualGradient: 'from-cyan-500/25 via-blue-500/15 to-cyan-100/40 dark:to-zinc-900',
        gallery: [
          { label: 'Matte Black Over-Ear', icon: '🎧', bg: 'from-cyan-500/35 via-blue-600/20 to-zinc-900', caption: 'Ultra-lightweight 192g ergonomic frame' },
          { label: 'Dual Noise Sensor', icon: '🔊', bg: 'from-indigo-500/35 via-cyan-500/15 to-zinc-900', caption: 'Integrated Processor V1 with 35-hour battery' }
        ],
        smartDecision: {
          verdictType: 'high',
          headline: 'High Confidence Buy',
          summary: 'Your tech-savvy peers rate these +0.5★ higher than the public due to all-day comfort and multi-point pairing.',
          strengths: [
            'Featherlight 192g clamp force—zero ear fatigue after 5+ hours (Liam & Marcus)',
            '35-hour battery with 3-minute quick charge for 1 hour playback'
          ],
          weaknesses: [
            'Does not fold flat into a compact hard case'
          ]
        },
        peerKeywords: ['Featherlight', '35h battery', 'No ear fatigue', 'Great mic'],
        publicKeywords: ['Good bass', 'Legit Sony', 'Comfortable', 'Fast pairing'],
        peerReviews: [
          {
            id: 'pr3',
            friendId: 'f2',
            rating: 5,
            date: '4 days ago',
            verified: true,
            variant: 'Matte Black',
            text: 'Best value ANC headphones under ₱5K. Way lighter than my XM4s so I actually wear these all day at my desk.',
            photos: [{ icon: '🎧', label: 'Desk Setup' }],
            helpful: 21
          }
        ],
        publicReviews: [
          {
            id: 'pub4',
            author: 'J**n K.',
            rating: 5,
            date: '2 days ago',
            verified: true,
            variant: 'Matte Black',
            text: 'Insane battery life, haven’t charged them since last Tuesday.',
            hasPhoto: true
          }
        ]
      },
      {
        id: 'p3',
        title: 'NanoPress Mini Portable Electric Espresso Maker',
        shortTitle: 'NanoPress Espresso',
        brand: 'BrewGo Gadgets PH',
        storeBadge: 'Star Shop',
        category: 'Appliances',
        price: 1699.00,
        originalPrice: 2890.00,
        soldCount: '62.8K sold',
        repurchasesCount: '2.1K+ shop repurchases',
        sold30Days: '5.8K+ sold in last 30 days',
        responseRate: '91% responds within 24h',
        shipRate: '84% ships within 48h',
        publicRating: 4.8,
        publicReviewCount: 5120,
        visualGradient: 'from-amber-500/25 via-orange-600/15 to-amber-100/40 dark:to-zinc-900',
        gallery: [
          { label: 'Portable Travel Brewer', icon: '☕', bg: 'from-amber-500/35 via-orange-600/20 to-zinc-900', caption: 'USB-C rechargeable 18-bar extraction' },
          { label: 'Nespresso Pod Adapter', icon: '⚡', bg: 'from-yellow-500/30 via-amber-600/20 to-zinc-900', caption: 'Works with ground coffee or capsules' }
        ],
        smartDecision: {
          verdictType: 'caution',
          headline: 'PeerCircle Caution: Hype Divergence',
          summary: 'Public viral reviews average 4.8★, but your PeerCircle rated it 3.0★ due to lukewarm extraction temperature and slow heating.',
          strengths: [
            'Compact USB-C design fits standard car cup holders',
            'Produces decent crema when pre-filled with boiling water'
          ],
          weaknesses: [
            'Self-heating mode takes 8+ minutes and only reaches ~74°C (Marcus)',
            'High rate of unverified viral promo reviews in public feed'
          ]
        },
        peerKeywords: ['Lukewarm shots', 'Slow heat-up', 'Needs boiling water', 'Overhyped'],
        publicKeywords: ['So cute!', 'Viral gadget', 'Love it', 'Great gift'],
        peerReviews: [
          {
            id: 'pr5',
            friendId: 'f4',
            rating: 3,
            date: '6 days ago',
            verified: true,
            variant: 'Matte Espresso Black',
            text: 'Honest check before you buy from viral TikToks: if you start with cold water, it takes forever and the espresso comes out lukewarm.',
            photos: [{ icon: '🌡️', label: 'Temp Check' }],
            helpful: 32
          }
        ],
        publicReviews: [
          {
            id: 'pub6',
            author: 'coffee_lover_xo',
            rating: 5,
            date: '1 day ago',
            verified: false,
            variant: 'Black',
            text: 'OMG obsessed!! Best purchase on TikTok Shop ever!!',
            hasPhoto: false
          }
        ]
      }
    ];

    const ORDER_STATUS_STEPS = [
      'Order Placed',
      'Packed by Seller',
      'In Transit',
      'Delivered'
    ];

const extraProducts = [
  ['p5','Weekender Fleece Hoodie','Fashion',799,999,'Charcoal fleece with a relaxed fit.'],
  ['p6','Trail Insulated Bottle','Home & Living',449,599,'A 600 ml stainless steel bottle in sage green.'],
  ['p7','Halo Rechargeable Desk Lamp','Home & Living',699,899,'A compact cordless lamp with touch controls.'],
  ['p8','Pocket USB-C Power Bank','Tech',999,1299,'A travel-size 10,000 mAh power bank with USB-C.']
].map(([id,title,category,price,originalPrice,description]) => ({
  id,title,shortTitle:title,brand:'ReviewSync Catalog',category,price,originalPrice,description,
  storeBadge:'',gallery:[{label:title,icon:'',bg:'from-zinc-200 to-zinc-100',caption:description}],peerReviews:[],publicReviews:[]
}));
INITIAL_PRODUCTS.push(...extraProducts);


    const newCatalogProducts = [
      ['p9','Cloud Buds Wireless Earbuds','Tech',1099,1399,'Pocket-size earbuds with a USB-C charging case.'],
      ['p10','Everyday Canvas Tote','Fashion',349,449,'A thick cotton tote with an inside pocket and long straps.'],
      ['p11','Studio Grip Yoga Mat','Sports & Outdoors',649,849,'A textured 6 mm yoga mat in matcha green.'],
      ['p12','Metro Foldable Umbrella','Accessories',479,599,'A compact umbrella with a wrist loop and carry sleeve.'],
      ['p13','Brew At Home Glass Pitcher','Home & Living',599,749,'A one-litre glass pitcher with a removable mesh filter.'],
      ['p14','Studio 68 Mechanical Keyboard','Tech',1899,2399,'A compact wired keyboard with tactile switches and USB-C.']
    ].map(([id,title,category,price,originalPrice,description])=>({
      id,title,shortTitle:title,brand:'Shop catalog',category,price,originalPrice,description,storeBadge:'',
      gallery:[{label:title,icon:'',bg:'from-zinc-200 to-zinc-100',caption:description}],peerReviews:[],publicReviews:[]
    }));
    INITIAL_PRODUCTS.push(...newCatalogProducts);

    const sampleProductReviews = {
      p1:[[5,'The serum spread easily and sat well under sunscreen. One pump was enough for my face.'],[3,'It gave a nice glow, but the fragrance was stronger than I expected.']],
      p2:[[5,'Light enough to wear for a full work session. The noise cancellation helped on my commute.'],[4,'Pairing was simple, but I wish the box included a padded case.']],
      p3:[[4,'Useful at camp when I wanted a quick shot. Warming the water first gave me better results.'],[3,'Compact enough for travel, but it took longer to clean than my usual brewer.']],
      p4:[[5,'The printing was sharp, and the pages opened comfortably without bending the spine too much.'],[4,'The story was an easy weekend read. The paperback cover picked up a small crease in my bag.']],
      p5:[[5,'Soft inside and roomy enough to layer over a shirt. The cuffs held their shape after washing.'],[4,'Warm on cool mornings. The sleeves ran long on me, so I rolled them once.']],
      p6:[[5,'Kept my water cool through a full day out. The cap stayed dry in my backpack.'],[3,'Sturdy bottle, but a little wide for the cup holder in my car.']],
      p7:[[5,'The dimmest setting works well for reading at night, and I can move it around without a cable.'],[4,'The touch button is easy to use. I charge it more often when I leave it on full brightness.']],
      p8:[[5,'Small enough for a jacket pocket and charged my phone quickly on a day trip.'],[4,'Works well for an extra charge. The included cable is short, so I bring a longer one.']],
      p9:[[4,'They paired quickly and stayed comfortable on my train ride. Speech in podcasts sounded clear.'],[3,'Good indoors, but the mic picked up a lot of wind during my outdoor call.']],
      p10:[[5,'The straps sit comfortably on my shoulder. The inner pocket fits my keys and transit card.'],[4,'Fits my groceries without sagging. Light fabric shows marks quickly, so I spot-clean it.']],
      p11:[[5,'The surface held my grip during stretches, and the padding felt good on my knees.'],[4,'Comfortable for floor work. It took a couple of sessions for the ends to lie flat.']],
      p12:[[4,'Fits in the side pocket of my work bag and opens without fuss.'],[3,'Fine for a quick walk in light rain. The canopy felt small when I carried a backpack.']],
      p13:[[5,'The filter lifted out cleanly, and the pitcher fit on my fridge door.'],[4,'Pours neatly. I give the filter a second rinse when I use a finer grind.']],
      p14:[[5,'The tactile keys feel consistent, and the smaller layout frees up room for my mouse.'],[4,'Works right away over USB. Take a minute to learn the shortcut layer if you use function keys often.']]
    };

    function renderSampleReviews(productId,hasLiveReviews) {
      const examples=sampleProductReviews[productId] || [];
      if(!examples.length || state.reviewVerifiedOnly) return '';
      return `<section class="sample-reviews" aria-labelledby="sample-reviews-title">
        <div class="sample-reviews-heading"><h3 id="sample-reviews-title">Sample reviews</h3><span>Example content</span></div>
        <p>Illustrative reviews. Customer ratings and summaries use submitted reviews.</p>
        <details ${hasLiveReviews?'':'open'}>
          <summary>${examples.length} example reviews</summary>
          ${examples.map(([rating,body])=>`<article class="review-entry"><strong>Sample shopper</strong><span class="review-stars">${rating} ★ / 5</span><p>${escapeHtml(body)}</p></article>`).join('')}
        </details>
      </section>`;
    }


    const expandedCatalog = [
  [
    "p15",
    "Mint Clear Phone Case",
    "Tech",
    289,
    389,
    "A transparent case with a flexible mint bumper and raised camera edges."
  ],
  [
    "p16",
    "Compact USB-C Wall Charger",
    "Tech",
    549,
    699,
    "A travel-size USB-C wall charger with a matching cable."
  ],
  [
    "p17",
    "Pocket Bluetooth Speaker",
    "Tech",
    849,
    1099,
    "A small rechargeable speaker for a desk or picnic."
  ],
  [
    "p18",
    "Felt Laptop Sleeve 13 inch",
    "Tech",
    459,
    599,
    "A soft gray sleeve for a 13-inch laptop."
  ],
  [
    "p19",
    "Tinted Rose Lip Balm",
    "Skincare",
    249,
    329,
    "A rose-tinted everyday lip balm in a twist-up tube."
  ],
  [
    "p20",
    "Daily Sun Gel SPF 50",
    "Skincare",
    459,
    599,
    "A lightweight face sunscreen in a compact tube."
  ],
  [
    "p21",
    "Gentle Daily Face Wash",
    "Skincare",
    329,
    429,
    "A sage green tube of gentle everyday facial cleanser."
  ],
  [
    "p22",
    "Matte Claw Clip",
    "Fashion",
    129,
    199,
    "A neutral hair clip with a matte finish."
  ],
  [
    "p23",
    "Bamboo Spice Rack Set",
    "Home & Living",
    699,
    899,
    "A bamboo countertop rack with small glass spice jars."
  ],
  [
    "p24",
    "Digital Kitchen Scale",
    "Home & Living",
    499,
    649,
    "A slim kitchen scale for measuring baking and coffee ingredients."
  ],
  [
    "p25",
    "Terracotta Enamel Mug",
    "Home & Living",
    279,
    379,
    "A lightweight enamel mug in a warm terracotta shade."
  ],
  [
    "p26",
    "Compact Digital Alarm Clock",
    "Home & Living",
    589,
    759,
    "A small ivory bedside clock with a clear display."
  ],
  [
    "p27",
    "Compact Running Belt",
    "Sports & Outdoors",
    359,
    479,
    "A zippered running pouch for keys and a phone."
  ],
  [
    "p28",
    "Resistance Band Set",
    "Sports & Outdoors",
    399,
    549,
    "A compact set of loop bands for at-home exercise."
  ],
  [
    "p29",
    "Everyday Canvas Bucket Hat",
    "Fashion",
    349,
    469,
    "A tan cotton bucket hat with a soft brim."
  ],
  [
    "p30",
    "Travel Packing Cube Set",
    "Accessories",
    599,
    799,
    "Stackable cream and olive organizers for a carry-on."
  ]
].map(([id,title,category,price,originalPrice,description])=>({
      id,title,shortTitle:title,brand:"Shop catalog",category,price,originalPrice,description,storeBadge:"",
      gallery:[{label:title,icon:"",bg:"from-zinc-200 to-zinc-100",caption:description}],peerReviews:[],publicReviews:[]
    }));
    INITIAL_PRODUCTS.push(...expandedCatalog);

    function getProductVariants(product) {
      const map = {
        p1: [
          { label: '40ml Full Size', priceDelta: 0, baseStock: 24 },
          { label: '15ml Travel Mini', priceDelta: -550, baseStock: 42 },
          { label: '80ml Value Refill', priceDelta: 650, baseStock: 9 }
        ],
        p4: [
          { label: 'Chasing in the Wild', priceDelta: 0, baseStock: 34 },
          { label: 'Safe Skies, Archer', priceDelta: 0, baseStock: 28 },
          { label: 'The Rain in España', priceDelta: 10, baseStock: 19 },
          { label: 'Complete 3-Book Set', priceDelta: 260, baseStock: 11 }
        ],
        p2: [
          { label: 'Matte Black', priceDelta: 0, baseStock: 14 },
          { label: 'Navy Blue', priceDelta: 0, baseStock: 11 },
          { label: 'Cloud White', priceDelta: 200, baseStock: 6 }
        ],
        p3: [
          { label: 'Matte Espresso Black', priceDelta: 0, baseStock: 19 },
          { label: 'Brushed Silver + Case', priceDelta: 350, baseStock: 8 }
        ]
      };
      return map[product.id] || [{ label: 'Standard', priceDelta: 0, baseStock: 20 }];
    }

    function formatPeso(amount) {
      return '₱' + Number(amount || 0).toLocaleString('en-PH', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    }

    // =========================================================================
    // 2. PERSISTENT APPLICATION STATE & DEFAULT DELIVERED ORDERS ("TO REVIEW")
    // =========================================================================
    const initialTheme = 'light';
    function applyThemeClass(mode) {
      const root = document.documentElement;
      if (mode === 'dark') {
        root.classList.add('dark');
        root.classList.remove('light');
      } else {
        root.classList.add('light');
        root.classList.remove('dark');
      }
      localStorage.setItem(THEME_STORAGE_KEY, mode);
    }

    applyThemeClass(initialTheme);

    const state = {
      themeMode: initialTheme,

      accountProfile: null,
      authMode: 'login',
      authName: '',
      authEmail: '',
      authPassword: '',
      authError: '',

      // Navigation & Active Modals
      activeTab: 'shop', // 'foryou' | 'shop' | 'peercircle' | 'inbox' | 'profile'
      selectedProductId: null,
      cartOpen: false,
      checkoutOpen: false,
      checkoutItems: [],
      orderSuccessModal: null,
      selectedOrderForDetail: null,
      storyFriend: null,
      recommendModalProduct: null,
      recommendOrderContext: null,
      recommendNote: '',
      recommendRating: 5,
      taggedFriendIds: [],
      photoPreview: null,
      toastMessage: null,

      // Friend System
      friends: [],
      suggestedMutuals: [],
      pendingRequests: [],
      addFriendModalOpen: false,
      newFriendName: '',
      newFriendHandle: '',
      newFriendTag: 'Close Friend',
      editingFriendId: null,
      friendSearchQuery: '',

      // Shop System
      products: JSON.parse(JSON.stringify(INITIAL_PRODUCTS)),
      cartItems: [],
      wishlistIds: [],
      claimedVouchers: [],
      appliedPromoCode: '',
      promoInput: '',
      shopSortBy: 'bestselling',
      selectedCategory: 'All',
      searchQuery: '',
      selectedVariantIdx: 0,
      pdpQuantity: 1,
      sellerStoreBrand: null,
      productOverrides: {},

      // Orders & Profile Sub-Tabs
      orders: [],
      circlePurchases: [],
      profileSubTab: 'saved', // 'orders' | 'saved' | 'about'
      orderFilterTab: 'All', // 'All' | 'To pay' | 'To ship' | 'To receive' | 'To review'

      // Checkout Form
      shippingAddress: 'Malanday, Valenzuela, Metro Manila 1444',
      editingAddress: false,
      shippingMethod: 'standard',
      paymentMethod: 'TikTok Pay / GCash',
      sharePurchaseToCircle: true,

      // PDP Feature Toggles
      selectedGalleryIdx: 0,
      smartDecisionExpanded: true,
      showReviewMatch: true,
      verifiedOnly: true
    };

    let accountRevision = 0;
    let accountWrites = Promise.resolve();
    let authClient;
    const privateFields = ['friends','cartItems','wishlistIds'];
    let accountReady = false;

    function resetPrivateState() {
      for (const field of privateFields) state[field] = [];
      state.recommendations = {};
      state.orders = [];
      state.circlePurchases = [];
      state.claimedVouchers = [];
      state.products = JSON.parse(JSON.stringify(INITIAL_PRODUCTS));
      state.products.forEach(product => {
        product.peerReviews = [];
        product.publicRating = 0;
        product.publicReviewCount = 0;
        product.soldCount = '';
        product.repurchasesCount = '';
        product.sold30Days = '';
        product.publicReviews = [];
        product.smartDecision = {
          headline: 'No reviews yet', verdictType: 'neutral',
          summary: 'A buying summary will be available when there are enough reviews.',
          strengths: [], weaknesses: [], pros: [], cons: []
        };
      });
      state.shippingAddress = '';
      state.suggestedMutuals = [];
      state.pendingRequests = [];
      state.productOverrides = {};
      state.selectedProductId = null;
      state.activeTab = 'shop';
      state.cartOpen = false;
      state.checkoutOpen = false;
      state.checkoutBusy = false;
      tutorialStep = -1;
      state.connections=[];
      state.forYouItems=[];
      state.peopleQuery="";
      state.peopleResults=[];
      state.peopleError="";
      state.profileDetailsDraft=null;
      state.profileDetailsBusy=false;
      state.profileDetailsError="";
      state.forYouLoading=false;
      state.forYouError="";
      state.profileConnectionList="";
      state.profilePhoto="";
      state.profilePhotoEditor=false;
      state.profilePhotoFile=null;
      state.profilePhotoPreview="";
      state.profilePhotoReading=false;
      state.profilePhotoBusy=false;
      state.profilePhotoError="";
      state.peerRecommendations=[];
      state.chatList=[];
      state.chatListError="";
      state.peerCircleOpen=false;
      state.chatPeer=null;
      state.chatMessages=[];
      state.chatDraft="";
      state.peerError="";
      state.peerActionError="";
      state.peerBusy=false;
      state.shareProductId=null;
      state.reviewFeed=null;
      state.reviewEditor=null;
      state.reviewError="";
      state.addFriendModalOpen=false;
      state.orderLoadError = false;
      state.recommendModalProduct = null;
      state.storyFriend = null;
      state.adminOpen = false;
    }

    function persistState() {
      const id = state.accountProfile?.id;
      if (!id) return Promise.resolve(false);
      if (!accountReady) { showToast(state.accountStorageError || 'Account storage is unavailable.'); return Promise.resolve(false); }
      const payload = JSON.parse(JSON.stringify(Object.fromEntries(privateFields.map(field => [field,state[field]]).concat([['recommendations',state.recommendations],['profilePhoto',state.profilePhoto]]))));
      const revision = accountRevision;
      accountWrites = accountWrites.then(async () => {
        if (revision !== accountRevision) return;
        const {error} = await authClient.from('reviewsync_account_state').upsert({user_id:id,payload});
        if (error && revision === accountRevision) showToast(connectionHelp(error,'Changes could not be saved. Try again.'));
        return !error && revision === accountRevision;
      }).catch(() => {
        if (revision === accountRevision) showToast('Changes could not be saved. Check your connection.');
        return false;
      });
      return accountWrites;
    }

    async function useSession(user) {
      const revision = ++accountRevision;
      accountReady = false;
      resetPrivateState();
      state.accountProfile = null;
      if (!user) return;
      const [{data,error},orderResult,handleResult] = await Promise.all([
        authClient.from('reviewsync_account_state').select('payload').eq('user_id',user.id).maybeSingle(),
        authClient.from('reviewsync_orders').select('id,placed_at,items,subtotal').order('placed_at',{ascending:false}).limit(100),
        authClient.rpc('reviewsync_my_handle')
      ]);
      if (revision !== accountRevision) return;
      state.accountStorageError = error ? connectionHelp(error,"Account data could not be loaded.") : "";
      state.orderLoadError = orderResult.error ? connectionHelp(orderResult.error,"Orders could not be loaded.") : "";
      state.orders = orderResult.data || [];
      state.recommendations = data?.payload?.recommendations || {};
      state.profilePhoto=profilePhoto(data?.payload?.profilePhoto);
      for (const product of state.products) if (Array.isArray(state.recommendations[product.id])) product.peerReviews = state.recommendations[product.id];
      for (const field of privateFields) {
        if (Array.isArray(data?.payload?.[field])) state[field] = data.payload[field];
      }
      const name = user.user_metadata?.display_name || user.email.split('@')[0];
      state.accountProfile = {
        id:user.id, name, email:user.email, initials:name.trim().split(/\s+/).map(word=>word[0]).join('').slice(0,2).toUpperCase(),
        handle:handleResult.data || '', role:'member', provider:'Email'
      };
      accountReady = !error;
      await refreshPeerCircle(false);
    }

    async function initializeAccount() {
      const config = window.REVIEWSYNC_CONFIG;
      if (!config?.url || !config?.publishableKey || !window.supabase) {
        state.authError = 'This installation needs a Supabase connection.';
        render();
        return;
      }
      try {
        const projectUrl = new URL(config.url);
        if (projectUrl.protocol !== 'https:') throw Error('The Supabase project URL must use HTTPS.');
        const key = config.publishableKey;
        const legacyAnon = key.split('.').length === 3 && JSON.parse(atob(key.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).role === 'anon';
        if (!key.startsWith('sb_publishable_') && !legacyAnon) throw Error('Use a Supabase publishable key or legacy anon key.');
        authClient = window.supabase.createClient(projectUrl.origin, key);
        const {data,error} = await authClient.auth.getUser();
        if (error && error.name !== 'AuthSessionMissingError') state.authError = 'Your session expired. Please sign in.';
        if (data?.user) await useSession(data.user);
        authClient.auth.onAuthStateChange((event) => {
          if (event !== 'SIGNED_OUT') return;
          void useSession(null);
          render();
        });
      } catch (error) {
        state.authError = error.message;
      }
      render();
    }

    async function handleEmailAuthSubmit(event) {
      event.preventDefault();
      if (!authClient || state.authBusy) return;
      const form = new FormData(event.currentTarget);
      const email = String(form.get('email')).trim();
      state.authEmail=email;
      const password = String(form.get('password'));
      const name = String(form.get('name') || '').trim();
      if (state.authMode === 'signup' && !name) {
        state.authError = 'Enter your name.';
        render();
        return;
      }
      state.authBusy = true;
      state.authError = '';
      state.authNotice = '';
      render();
      try {
        const result = state.authMode === 'signup'
          ? await authClient.auth.signUp({email,password,options:{data:{display_name:name}}})
          : await authClient.auth.signInWithPassword({email,password});
        if (result.error) throw result.error;
        if (result.data.session) await useSession(result.data.session.user);
        else {
          state.authMode = 'login';
          state.authNotice = 'This Supabase project still requires email confirmation. Confirm your email before signing in.';
        }
      } catch (error) {
        state.authError = error.code==='invalid_credentials' ? 'That email and password did not match. Check them and try again.'
          : error.code==='email_not_confirmed' ? 'This account has not confirmed its email yet. Contact your ReviewSync administrator if you need help.'
          : error.message || 'Account access failed. Please try again.';
      } finally {
        state.authBusy = false;
        render();
      }
    }

    async function handleLogout() {
      if (!authClient) return;
      await accountWrites;
      const {error} = await authClient.auth.signOut({scope:'local'});
      if (error) return showToast('Could not sign out. Try again.');
      await useSession(null);
      state.authMode = 'login';
      render();
    }

    function connectionHelp(error, fallback) {
      if (['PGRST202','PGRST205','42883'].includes(error?.code)) return 'Supabase could not find the database feature ('+error.code+'). Confirm the migration ran in the configured project.';
      if (error?.code==='42501') return 'Supabase refused this account access (42501). Sign out and sign back in, then retry.';
      if (error?.status===0 || /fetch|network/i.test(error?.message || '')) return 'Could not reach Supabase. Check your internet connection, then retry.';
      return fallback+(error?.code ? ' ('+error.code+').' : '');
    }

    function renderAuthScreen() {
      const signup = state.authMode === 'signup';
      const disabled = state.authBusy || !authClient ? 'disabled' : '';
      return `<main class="account-layout"><section class="account-card">
        <div class="shop-brand">${shopWordmark()}</div>
        <h1>${signup ? 'Create your account' : 'Sign in'}</h1>
        <form onsubmit="handleEmailAuthSubmit(event)">
          ${signup ? '<label>Full name<input name="name" autocomplete="name" maxlength="80" required></label>' : ''}
          <label>Email<input type="email" name="email" autocomplete="email" required value="${escapeHtml(state.authEmail || '')}"></label>
          <label>Password<input type="password" name="password" autocomplete="${signup ? 'new-password' : 'current-password'}" ${signup ? 'minlength="8"' : ''} required></label>
          ${state.authError ? '<p role="alert">' + escapeHtml(state.authError) + '</p>' : ''}
          ${state.authNotice ? '<p role="status">' + escapeHtml(state.authNotice) + '</p>' : ''}
          <button class="account-submit" ${disabled}>${state.authBusy ? 'Working…' : signup ? 'Create account' : 'Sign in'}</button>
        </form>
        <button class="account-switch" ${state.authBusy ? 'disabled' : ''} onclick="state.authMode='${signup ? 'login' : 'signup'}';state.authNotice='';if(authClient)state.authError='';render()">${signup ? 'Already have an account? Sign in' : 'New to ReviewSync? Create an account'}</button>
      <button id="signin-guide" class="account-switch" onclick="showTutorial(0,this)">Take the walkthrough</button></section></main>`;
    }


    function showToast(msg) {
      state.toastMessage = msg;
      render();
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        state.toastMessage = null;
        render();
      }, 2700);
    }

    function escapeHtml(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    // =========================================================================
    // 3. HELPER COMPUTATIONS
    // =========================================================================
    function computePeerStats(product) {
      const activeIds = new Set(state.friends.filter((f) => f.active).map((f) => f.id));
      activeIds.add('you');
      const activePeerReviews = product.peerReviews.filter((r) => activeIds.has(r.friendId));
      const count = activePeerReviews.length;
      const avgRating =
        count > 0
          ? Number((activePeerReviews.reduce((acc, r) => acc + r.rating, 0) / count).toFixed(1))
          : null;
      const delta =
        avgRating !== null && product.publicReviewCount ? Number((avgRating - product.publicRating).toFixed(1)) : null;

      return { activePeerReviews, count, avgRating, delta };
    }

    function getLiveInventory(product) {
      const ov = state.productOverrides[product.id] || { stockDelta: 0, soldDelta: 0 };
      const baseSoldNum = parseFloat(product.soldCount) || 30;
      const displaySold =
        ov.soldDelta > 0
          ? `${baseSoldNum.toFixed(1)}K + ${ov.soldDelta} sold`
          : product.soldCount;
      return {
        stockDelta: ov.stockDelta || 0,
        soldDelta: ov.soldDelta || 0,
        displaySold
      };
    }

    function getUserPurchasedProductIds() {
      const ids = new Set();
      state.orders.forEach((ord) => {
        (ord.items || []).forEach((it) => ids.add(it.productId));
      });
      return ids;
    }

    function renderFriendAvatar(friend, sizeClass = 'w-10 h-10 text-xs') {
      return `
        <div class="${sizeClass} rounded-full bg-gradient-to-tr ${escapeHtml(friend.avatarBg)} flex items-center justify-center font-bold text-white shrink-0 shadow-sm">
          ${escapeHtml(friend.initials)}
        </div>
      `;
    }

    function renderStoreBadge(badgeType = 'Star Shop') {
      if (badgeType === 'Mall') {
        return `<span class="inline-flex items-center px-1.5 py-0.5 rounded bg-[#161823] text-white text-[9px] font-black tracking-tight">Mall</span>`;
      }
      return `<span class="inline-flex items-center px-1.5 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] text-[9px] font-extrabold">Star Shop</span>`;
    }

    function renderStarRow(rating, size = 12) {
      let html = '<div class="flex items-center gap-0.5">';
      for (let star = 1; star <= 5; star++) {
        const filled = star <= Math.round(rating);
        html += `<i data-lucide="star" style="width:${size}px;height:${size}px" class="${
          filled ? 'text-amber-400 fill-amber-400' : 'text-zinc-300 dark:text-zinc-600'
        }"></i>`;
      }
      html += '</div>';
      return html;
    }

    // =========================================================================
    // 4. AUTH, ADMIN DB & SHOP ACTIONS
    // =========================================================================
    function openProductDetail(productId) {
      state.selectedProductId = productId;
      state.selectedGalleryIdx = 0;
      state.selectedVariantIdx = 0;
      state.pdpQuantity = 1;
      state.smartDecisionExpanded = true;
      state.showReviewMatch = true;
      state.reviewFeed=null;
      state.reviewEditor=null;
      state.reviewError='';
      state.reviewVerifiedOnly=false;
      render();
      void loadProductReviews(productId);
    }

    function openProductNote(productId) {
      state.recommendNote='';
      state.recommendRating=5;
      state.recommendModalProduct=state.products.find(product=>product.id===productId);
      render();
    }

    function toggleFriendActive(friendId) {
      state.friends = state.friends.map((f) => {
        if (f.id === friendId) {
          const next = !f.active;
          showToast(next ? `Included ${f.name}'s reviews in your feed` : `Paused ${f.name}'s recommendations`);
          return { ...f, active: next };
        }
        return f;
      });
      persistState();
      render();
    }

    function inviteMutualToCircle(mutualId) {
      const mutual = state.suggestedMutuals.find((m) => m.id === mutualId);
      if (!mutual) return;
      state.suggestedMutuals = state.suggestedMutuals.filter((m) => m.id !== mutualId);
      state.friends.push({
        id: mutual.id,
        name: mutual.name,
        handle: mutual.handle,
        tag: mutual.tag,
        avatarBg: mutual.avatarBg,
        initials: mutual.initials,
        active: true,
        verifiedCount: mutual.verifiedCount,
        hasNewStory: true,
        storyProductId: 'p4',
        storyNote: `Excited to share verified TikTok Shop finds with ${state.accountProfile?.name?.split(' ')[0] || 'Ashtie'}!`
      });
      persistState();
      showToast(`${mutual.name} added to your PeerCircle!`);
    }


    function handleAddCustomFriend(event) {
      event.preventDefault();
      const name = state.newFriendName.trim();
      const handle = state.newFriendHandle.trim().replace(/^@+/,'');
      if (!name) return;
      if (handle && !/^[a-z0-9._]{1,40}$/i.test(handle)) return showToast('Enter a valid handle or leave it blank.');
      if (handle && state.friends.some(friend => friend.handle.toLowerCase() === '@'+handle.toLowerCase())) return showToast('That contact is already in PeerCircle.');
      const revision=accountRevision;
      const contactId=crypto.randomUUID();
      state.friends.unshift({
        id:contactId, name, handle:handle?'@'+handle:'Manual contact',
        tag:state.newFriendTag, avatarBg:'from-zinc-600 to-zinc-700',
        initials:name.split(/\s+/).map(word=>word[0]).join('').slice(0,2).toUpperCase(), active:true
      });
      state.newFriendName = '';
      state.newFriendHandle = '';
      state.addFriendModalOpen = false;
      render();
      void persistState().then(saved=>{
        if(revision!==accountRevision) return;
        if(saved) {
          showToast('Contact saved to PeerCircle.');
          return;
        }
        state.friends=state.friends.filter(friend=>friend.id!==contactId);
        state.newFriendName=name;
        state.newFriendHandle=handle;
        state.addFriendModalOpen=true;
        render();
      });
    }

    function handleAcceptFriendRequest(reqId) {
      const req = state.pendingRequests.find((r) => r.id === reqId);
      if (!req) return;
      state.pendingRequests = state.pendingRequests.filter((r) => r.id !== reqId);
      state.friends.unshift({
        id: req.id,
        name: req.name,
        handle: req.handle,
        tag: req.tag,
        avatarBg: req.avatarBg,
        initials: req.initials,
        active: true,
        verifiedCount: req.verifiedCount,
        hasNewStory: true,
        storyProductId: 'p2',
        storyNote: req.note || 'Happy to connect on ReviewSync!'
      });
      persistState();
      showToast(`Accepted ${req.name}'s friend request!`);
    }

    function handleDeclineFriendRequest(reqId) {
      state.pendingRequests = state.pendingRequests.filter((r) => r.id !== reqId);
      persistState();
      showToast('Friend request declined');
    }

    function handleUpdateFriendTag(friendId, nextTag) {
      state.friends = state.friends.map((f) => (f.id === friendId ? { ...f, tag: nextTag } : f));
      state.editingFriendId = null;
      persistState();
      showToast(`Updated relationship tag to ${nextTag}`);
    }

    function handleRemoveFriend(friendId) {
      const friend = state.friends.find((f) => f.id === friendId);
      state.friends = state.friends.filter((f) => f.id !== friendId);
      state.editingFriendId = null;
      persistState();
      showToast(`Removed ${friend?.name || 'friend'} from PeerCircle`);
    }

    function toggleWishlist(productId) {
      const exists = state.wishlistIds.includes(productId);
      state.wishlistIds = exists
        ? state.wishlistIds.filter((id) => id !== productId)
        : [productId, ...state.wishlistIds];
      persistState();
      const prod = state.products.find((p) => p.id === productId);
      showToast(exists ? `Removed ${prod?.shortTitle || 'item'} from Saved` : `Saved ${prod?.shortTitle || 'item'} to Wishlist`);
    }

    function handleClaimVoucher(code) {
      if (state.claimedVouchers.includes(code)) {
        state.appliedPromoCode = code;
        state.promoInput = code;
        showToast(`Voucher ${code} is already claimed & ready!`);
        return;
      }
      state.claimedVouchers.push(code);
      state.appliedPromoCode = code;
      state.promoInput = code;
      persistState();
      showToast(`Congratulations! You got coupon ${code}`);
    }

    function handleApplyPromoCode(e) {
      if (e) e.preventDefault();
      const normalized = state.promoInput.trim().toUpperCase();
      if (!normalized) {
        state.appliedPromoCode = '';
        render();
        return;
      }
      if (normalized === 'REVIEWSYNC15' || normalized === 'FREESHIP') {
        state.appliedPromoCode = normalized;
        if (!state.claimedVouchers.includes(normalized)) {
          state.claimedVouchers.push(normalized);
          persistState();
        }
        showToast(`Voucher ${normalized} applied!`);
      } else {
        showToast('Invalid code. Try REVIEWSYNC15 or FREESHIP');
      }
    }

    function addToCart(productId, openCheckoutImmediately = false, variantLabel = null, qtyToAdd = 1, customUnitPrice = null) {
      const prod = state.products.find((p) => p.id === productId);
      if (!prod) return;
      const variants = getProductVariants(prod);
      const chosenVariant = variantLabel || variants[0]?.label || 'Standard';
      const matchedVarObj = variants.find((v) => v.label === chosenVariant);
      const resolvedPrice =
        typeof customUnitPrice === 'number'
          ? customUnitPrice
          : prod.price + (matchedVarObj?.priceDelta || 0);

      if (openCheckoutImmediately) {
        state.checkoutItems = [
          { productId, qty: qtyToAdd, variant: chosenVariant, unitPrice: resolvedPrice, selected: true }
        ];
        state.cartOpen = false;
        showToast('This sample catalog has no connected merchant.');
        return;
        render();
        return;
      }

      const existing = state.cartItems.find(
        (item) => item.productId === productId && (item.variant || 'Standard') === chosenVariant
      );
      if (existing) {
        existing.qty += qtyToAdd;
        existing.selected = true;
      } else {
        state.cartItems.push({
          productId,
          qty: qtyToAdd,
          variant: chosenVariant,
          unitPrice: resolvedPrice,
          selected: true
        });
      }
      persistState();
      showToast(`Added ${qtyToAdd}× ${prod.shortTitle} to Cart`);
    }

    function updateCartQty(productId, delta, variantLabel = 'Standard') {
      state.cartItems = state.cartItems
        .map((item) =>
          item.productId === productId && (item.variant || 'Standard') === variantLabel
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0);
      persistState();
      render();
    }

    function toggleCartItemSelected(productId, variantLabel = 'Standard') {
      state.cartItems = state.cartItems.map((item) =>
        item.productId === productId && (item.variant || 'Standard') === variantLabel
          ? { ...item, selected: item.selected === false ? true : false }
          : item
      );
      persistState();
      render();
    }

    function toggleSelectAllCartItems() {
      const allSelected = state.cartItems.length > 0 && state.cartItems.every((i) => i.selected !== false);
      state.cartItems = state.cartItems.map((i) => ({ ...i, selected: !allSelected }));
      persistState();
      render();
    }

    function getCheckoutTotals() {
      const subtotal = state.checkoutItems.reduce((sum, item) => {
        const prod = state.products.find((p) => p.id === item.productId);
        const unitPrice = typeof item.unitPrice === 'number' ? item.unitPrice : prod?.price || 0;
        return sum + unitPrice * item.qty;
      }, 0);

      const rawShipping = state.shippingMethod === 'express' ? 43.00 : 3.00;
      let promoDiscount = 0;
      if (state.appliedPromoCode === 'REVIEWSYNC15') {
        promoDiscount = Number((subtotal * 0.15).toFixed(2));
      } else if (state.appliedPromoCode === 'FREESHIP') {
        promoDiscount = rawShipping;
      }
      const shippingFee = state.appliedPromoCode === 'FREESHIP' ? 0 : rawShipping;
      const total = Math.max(0, Number((subtotal + rawShipping - promoDiscount).toFixed(2)));
      return { subtotal, shippingFee, promoDiscount, total };
    }

    function beginCheckout(productId) {
      const product = state.products.find(item=>item.id===productId);
      state.checkoutFromCart = !product;
      state.checkoutItems = product
        ? [{productId,variant:getProductVariants(product)[state.selectedVariantIdx].label,qty:state.pdpQuantity,unitPrice:product.price+(getProductVariants(product)[state.selectedVariantIdx].priceDelta || 0)}]
        : state.cartItems.filter(item=>item.selected).map(item=>({...item}));
      if (!state.checkoutItems.length) return showToast('Select items to check out.');
      if (state.checkoutItems.length>20 || state.checkoutItems.some(item=>item.qty>20)) return showToast('Checkout supports up to 20 units per item and 20 lines.');
      state.checkoutRequestId=crypto.randomUUID();
      state.checkoutError='';
      state.checkoutRecipient=state.accountProfile.name;
      state.checkoutAddress='';
      state.checkoutOpen=true;
      state.cartOpen=false;
      render();
    }

    async function handlePlaceOrder(event) {
      event.preventDefault();
      if (state.checkoutBusy) return;
      const form = new FormData(event.currentTarget);
      state.checkoutRecipient=String(form.get('recipient')).trim();
      state.checkoutAddress=String(form.get('address')).trim();
      const items=state.checkoutItems;
      const revision=accountRevision;
      state.checkoutBusy=true;
      state.checkoutError='';
      render();
      try {
        await accountWrites;
        if (accountRevision!==revision) return;
        const {data,error}=await authClient.rpc('reviewsync_place_order',{
          request_id:state.checkoutRequestId,
          order_lines:items.map(item=>({product_id:item.productId,variant:item.variant,qty:item.qty})),
          recipient_name:state.checkoutRecipient,address_text:state.checkoutAddress,remove_from_cart:state.checkoutFromCart
        });
        if (accountRevision!==revision) return;
        if (error) throw error;
        if (!data?.id) throw Error('Order confirmation was unavailable. Try again.');
        if(state.checkoutFromCart) state.cartItems=state.cartItems.map(item=>{
          const purchased=items.find(line=>line.productId===item.productId && line.variant===item.variant);
          return purchased ? {...item,qty:item.qty-purchased.qty} : item;
        }).filter(item=>item.qty>0);
        state.orderLoadError=false;
        state.orders=[data,...state.orders.filter(order=>order.id!==data.id)];
        state.checkoutOpen=false;
        state.checkoutItems=[];
        state.checkoutAddress='';
        state.selectedProductId=null;
        state.activeTab='profile';
        state.profileSubTab='orders';
        window.scrollTo(0,0);
        showToast('Order recorded.');
      } catch (error) {
        if (accountRevision===revision) state.checkoutError=
          ['PGRST202','PGRST205','42883'].includes(error.code)
            ? 'Checkout is unavailable until the database migration is applied.'
            : error.code==='P0001' ? error.message : connectionHelp(error,'Could not confirm the order. Try again.');
      } finally {
        if (accountRevision===revision) {
          state.checkoutBusy=false;
          render();
        }
      }
    }

    function renderCheckout() {
      const subtotal=state.checkoutItems.reduce((total,item)=>total+item.qty*item.unitPrice,0);
      const disabled=state.checkoutBusy?'disabled':'';
      return `<div class="overlay-backdrop anim-fade-in">
        <form class="responsive-modal-card polish-cart anim-slide-up order-checkout" role="dialog" aria-modal="true" aria-labelledby="checkout-title" onsubmit="handlePlaceOrder(event)">
          <header><button type="button" class="shop-icon" aria-label="Close checkout" ${disabled} onclick="state.checkoutOpen=false;render()"><i data-lucide="chevron-left"></i></button><h2 id="checkout-title">Checkout</h2></header>
          <div class="polish-cart-items">
            <section class="order-block">
              <h3>Delivery details</h3>
              <label>Recipient<input ${disabled} name="recipient" autocomplete="name" required minlength="2" maxlength="100" value="${escapeHtml(state.checkoutRecipient)}"></label>
              <label>Delivery address<textarea ${disabled} name="address" autocomplete="street-address" required minlength="8" maxlength="300" rows="3" placeholder="Street, barangay, city and postal code">${escapeHtml(state.checkoutAddress)}</textarea></label>
            </section>
            <section class="order-block">
              <h3>Items</h3>
              ${state.checkoutItems.map(item=>`<div class="order-line"><span>${escapeHtml(state.products.find(product=>product.id===item.productId).shortTitle)}<small>${escapeHtml(item.variant)} · Qty ${item.qty}</small></span><strong>${formatPeso(item.unitPrice*item.qty)}</strong></div>`).join('')}
            </section>
            <section class="order-block"><h3>Payment and delivery</h3><p>This records an order request in ReviewSync. No payment is collected and no shipment is arranged.</p></section>
            ${state.checkoutError?`<p class="order-error" role="alert">${escapeHtml(state.checkoutError)}</p>`:''}
          </div>
          <footer><div><span>Order subtotal</span><strong>${formatPeso(subtotal)}</strong></div><button data-guide="place-order" class="account-submit" ${disabled}>${state.checkoutBusy?'Placing order…':'Place order'}</button></footer>
        </form>
      </div>`;
    }

    function renderOrders() {
      if (state.orderLoadError) return '<div class="profile-empty"><h2>Orders are unavailable</h2><p>' + escapeHtml(state.orderLoadError) + '</p></div>';
      if (!state.orders.length) return '<div class="profile-empty"><i data-lucide="receipt-text"></i><h2>No orders yet</h2><p>Orders you place will appear here.</p><button class="profile-action" onclick="state.activeTab=\'shop\';render()">Browse Shop</button></div>';
      return state.orders.map(order=>`<article class="order-history">
        <div class="order-line"><strong>Order #${escapeHtml(order.id.slice(0,8).toUpperCase())}</strong><span class="shop-peer">Recorded</span></div>
        <p>${new Date(order.placed_at).toLocaleDateString('en-PH',{dateStyle:'medium'})}</p>
        ${order.items.map(item=>`<div class="order-line"><span>${escapeHtml(item.title)}<small>${escapeHtml(item.variant)} · Qty ${item.qty}</small></span><strong>${formatPeso(item.unit_price*item.qty)}</strong></div>`).join('')}
        <div class="order-line"><span>Total</span><strong>${formatPeso(order.subtotal)}</strong></div>
      </article>`).join('');
    }




    function handleAdvanceOrderStatus(orderDocId) {
      const ord = state.orders.find((o) => o.docId === orderDocId);
      if (!ord) return;
      const nextIdx = Math.min(ORDER_STATUS_STEPS.length - 1, (ord.stepIndex || 0) + 1);
      ord.stepIndex = nextIdx;
      ord.status = nextIdx === 3 ? 'Order delivered' : ORDER_STATUS_STEPS[nextIdx];
      if (state.selectedOrderForDetail?.docId === orderDocId) state.selectedOrderForDetail = ord;
      persistState();
      showToast(`Order ${ord.orderNumber}: ${ord.status}`);
    }

    function openQuickStarReview(orderDocId, productId, starRating) {
      const prod = state.products.find((p) => p.id === productId);
      if (!prod) return;
      state.recommendOrderContext = { orderDocId, productId };
      state.recommendModalProduct = prod;
      state.recommendRating = starRating;
      render();
    }


    function handleSubmitRecommendation(event) {
      event.preventDefault();
      const product = state.products.find(item => item.id === state.recommendModalProduct?.id);
      const note = state.recommendNote.trim();
      if (!product || !note) return showToast('Write a note first.');
      product.peerReviews.unshift({
        id: crypto.randomUUID(), friendId: 'you', rating: Number(state.recommendRating),
        customAuthor: {name:state.accountProfile.name,tag:'Private note',initials:state.accountProfile.initials,avatarBg:'from-zinc-600 to-zinc-700'},
        date:'Just now', verified:false, variant:'Private note', text:note, photos:[]
      });
      state.recommendations[product.id] = product.peerReviews;
      state.recommendModalProduct = null;
      state.recommendNote = '';
      state.verifiedOnly = false;
      persistState();
      showToast('Private product note saved.');
    }

    function toggleThemeMode() {
      state.themeMode = state.themeMode === 'dark' ? 'light' : 'dark';
      applyThemeClass(state.themeMode);
      render();
      showToast(`Switched to ${state.themeMode === 'dark' ? 'Dark' : 'Light'} Mode`);
    }

    function renderThemeToggleButton(compact = false) {
      const isDark = state.themeMode === 'dark';
      return `
        <button
          onclick="toggleThemeMode()"
          class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full theme-surface-2 border theme-border theme-text-primary text-[11px] font-bold hover:opacity-90 transition active:scale-95"
          title="Switch between Light and Dark mode"
        >
          <i data-lucide="${isDark ? 'sun' : 'moon'}" class="w-3.5 h-3.5 ${
        isDark ? 'text-amber-400' : 'text-indigo-600'
      }"></i>
          ${compact ? '' : `<span>${isDark ? 'Light' : 'Dark'}</span>`}
        </button>
      `;
    }

    // =========================================================================
    // 5. VIEW RENDERERS (AUTHENTIC TIKTOK & TIKTOK SHOP UI)
    // =========================================================================
    function shopWordmark() { return '<span class="shop-wordmark"><img alt="TikTok Shop" src="assets/shop-logo.png"></span>'; }

    function renderDesktopSidebar() {
      const navItems = [
        { id: 'foryou', label: 'Home', icon: 'home' },
        { id: 'shop', label: 'Shop', icon: 'shopping-bag' },
        { id: 'inbox', label: 'Inbox', icon: 'message-square' },
        { id: 'profile', label: 'Profile', icon: 'user' }
      ];

      return `
        <aside class="desktop-sidebar">
          <div class="space-y-5">
            <div class="flex items-center gap-2 px-2 cursor-pointer" onclick="state.activeTab='shop'; state.selectedProductId=null; render();">
              ${shopWordmark()}
            </div>

            <nav class="space-y-1">
              ${navItems
                .map((item) => {
                  const isActive = state.activeTab === item.id;
                  return `
                    <button
                      onclick="state.activeTab='${item.id}'; state.selectedProductId=null; render(); if(state.activeTab==='foryou')void loadForYou();else if(['inbox','profile'].includes(state.activeTab))void refreshPeerCircle();"
                      class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold transition ${
                        isActive
                          ? 'bg-[#FE2C55]/10 text-[#FE2C55]'
                          : 'theme-text-secondary hover:bg-black/5 dark:hover:bg-white/5'
                      }"
                    >
                      <span class="flex items-center gap-3">
                        <i data-lucide="${item.icon}" class="w-5 h-5"></i>
                        <span>${item.label}</span>
                      </span>
                      ${
                        item.badge > 0
                          ? `<span class="min-w-[22px] h-[18px] px-1.5 rounded-full bg-[#FE2C55] text-white text-[10px] font-extrabold flex items-center justify-center">${item.badge}</span>`
                          : ''
                      }
                    </button>
                  `;
                })
                .join('')}
            </nav>

            <div class="pt-4 border-t theme-border space-y-1.5">
              <p class="px-3 text-[10px] font-extrabold uppercase tracking-wider theme-text-muted"></p>


            </div>
          </div>

          <div class="space-y-3 pt-4 border-t theme-border">
            <div class="flex items-center justify-between px-2">
              <span class="text-xs font-bold theme-text-muted">Theme</span>
              ${renderThemeToggleButton(false)}
            </div>
            <div class="px-2 space-y-0.5 text-[11px] theme-text-muted">
              <p class="font-bold theme-text-primary">${escapeHtml(state.accountProfile?.name || '')}</p>
              <p>${escapeHtml(state.accountProfile?.handle || '')}</p>
              <p class="pt-1 text-[10px]"></p>
            </div>
          </div>
        </aside>
      `;
    }

    const productPhotos = {
  "p4": [
    "assets/p4-1.jpg",
    "assets/p4-2.jpg"
  ],
  "p2": [
    "assets/p2-1.jpg",
    "assets/p2-2.jpg"
  ],
  "p1": [
    "assets/p1-1.jpg",
    "assets/p1-2.jpg"
  ],
  "p3": [
    "assets/p3-1.jpg",
    "assets/p3-2.jpg"
  ],
  "p5": [
    "assets/p5-1.jpg"
  ],
  "p6": [
    "assets/p6-1.jpg"
  ],
  "p7": [
    "assets/p7-1.jpg"
  ],
  "p8": [
    "assets/p8-1.jpg"
  ],
  "p9": [
    "assets/p9-1.jpg"
  ],
  "p11": [
    "assets/p11-1.jpg"
  ],
  "p13": [
    "assets/p13-1.jpg"
  ],
  "p12": [
    "assets/p12-1.jpg"
  ],
  "p10": [
    "assets/p10-1.jpg"
  ],
  "p14": [
    "assets/p14-1.jpg"
  ],
  "p15": [
    "assets/p15-1.jpg"
  ],
  "p16": [
    "assets/p16-1.jpg"
  ],
  "p17": [
    "assets/p17-1.jpg"
  ],
  "p18": [
    "assets/p18-1.jpg"
  ],
  "p19": [
    "assets/p19-1.jpg"
  ],
  "p20": [
    "assets/p20-1.jpg"
  ],
  "p21": [
    "assets/p21-1.jpg"
  ],
  "p22": [
    "assets/p22-1.jpg"
  ],
  "p23": [
    "assets/p23-1.jpg"
  ],
  "p24": [
    "assets/p24-1.jpg"
  ],
  "p25": [
    "assets/p25-1.jpg"
  ],
  "p26": [
    "assets/p26-1.jpg"
  ],
  "p27": [
    "assets/p27-1.jpg"
  ],
  "p28": [
    "assets/p28-1.jpg"
  ],
  "p29": [
    "assets/p29-1.jpg"
  ],
  "p30": [
    "assets/p30-1.jpg"
  ]
};
;

    function productPhoto(product, index = 0) {
      const photo = productPhotos[product.id]?.[index];
      return photo ? '<img src="' + photo + '" alt="" decoding="sync">' : '';
    }

    function renderShopTab() {
      const cartCount = state.cartItems.reduce((sum, item) => sum + item.qty, 0);
      const query = state.searchQuery.trim().toLowerCase();
      const category = state.selectedCategory;
      const categories = [...new Set(['All','Fashion','Tech','Skincare','Home & Living', ...state.products.map(product => product.category)])];
      const entries = state.products.map(product => ({product, stats: computePeerStats(product)}));
      const recommended = entries.filter(({stats}) => stats.avgRating >= 4).sort((a,b) => b.stats.avgRating - a.stats.avgRating);
      const sold = product => (parseFloat(product.soldCount) || 0) * (/k/i.test(product.soldCount) ? 1000 : 1);
      const filtered = entries.filter(({product}) =>
        (category === 'All' || category === product.category || (category === 'Mall' && product.storeBadge === 'Mall')) &&
        [product.title, product.brand, product.category].some(value => value.toLowerCase().includes(query))
      ).sort((a,b) => {
        if (state.shopSortBy === 'price_asc') return a.product.price - b.product.price;
        if (state.shopSortBy === 'price_desc') return b.product.price - a.product.price;
        if (state.shopSortBy === 'bestselling') return sold(b.product) - sold(a.product);
        return (b.stats.avgRating || 0) - (a.stats.avgRating || 0);
      });

      function card({product, stats}) {
        const friends = [...new Set(stats.activePeerReviews.map(review => review.friendId))]
          .map(id => state.friends.find(friend => friend.id === id)).filter(Boolean);
        const names = friends.slice(0, 2).map(friend => friend.name.split(' ')[0]).join(' & ');
        return `<button class="shop-card" data-id="${escapeHtml(product.id)}" onclick="openProductDetail(this.dataset.id)">
          <span class="shop-img">${productPhoto(product) || escapeHtml(product.gallery[0].icon)}</span>
          <span class="shop-meta">
            <span class="shop-title">${escapeHtml(product.shortTitle)}</span>
            <span class="shop-price">${formatPeso(product.price)}</span>
            <span class="shop-rating">${stats.count ? '★ ' + stats.avgRating.toFixed(1) + ' from your notes' : escapeHtml(product.category)}</span>
            ${friends.length ? `<span class="shop-byline"><span class="shop-stack" aria-hidden="true">${friends.slice(0,3).map(friend => renderFriendAvatar(friend,'w-4 h-4 text-[7px]')).join('')}</span><span>${escapeHtml(names)}${friends.length > 2 ? ' +' + (friends.length - 2) : ''}</span></span>` : ''}
          </span>
        </button>`;
      }

      return `<main class="main-workspace">
        <header class="sticky top-0 z-20 theme-header border-b theme-border">
          <div class="shop-wrap">
          ${state.accountStorageError ? '<p role="status" class="px-3 py-2 text-xs theme-text-secondary">' + escapeHtml(state.accountStorageError) + '</p>' : ""}
            <div class="shop-top">
              <h1 class="shop-brand">${shopWordmark()}</h1>
              <div class="flex gap-1">
                <button id="shop-guide" class="shop-icon" aria-label="ReviewSync tutorial" onclick="showTutorial(0,this)"><i data-lucide="circle-help" class="w-5 h-5"></i></button>
                <button class="shop-icon" aria-label="Orders" onclick="state.activeTab='profile';state.profileSubTab='orders';window.scrollTo(0,0);render()"><i data-lucide="receipt-text" class="w-5 h-5"></i></button>
                <button class="shop-icon" aria-label="Shopping cart" onclick="state.cartOpen=true;render()"><i data-lucide="shopping-cart" class="w-5 h-5"></i>${cartCount ? `<span class="absolute right-0 top-0 bg-[#FE2C55] text-white text-[10px] font-bold rounded-full px-1.5">${cartCount}</span>` : ''}</button>
              </div>
            </div>
            <label class="shop-search"><i data-lucide="search" class="w-4 h-4 theme-text-muted"></i>
              <input id="shop-search" aria-label="Search products" autocomplete="off" placeholder="Search products or brands" value="${escapeHtml(state.searchQuery)}" oninput="state.searchQuery=this.value;render()">
            </label>
            <div class="shop-cats" aria-label="Product categories">${categories.map(name => `<button data-category="${escapeHtml(name)}" aria-pressed="${category===name}" onclick="state.selectedCategory=this.dataset.category;render()">${escapeHtml(name)}</button>`).join('')}</div>
          </div>
        </header>
        <div class="shop-wrap">
          ${!query && category === 'All' ? `<section class="shop-section">
            <div class="shop-heading"><h2>PeerCircle</h2><button class="flex items-center gap-1 text-xs font-semibold theme-text-secondary" id="shop-circle" onclick="openPeerCircle()">View circle <i data-lucide="chevron-right" class="w-4 h-4"></i></button></div>
            <div class="shop-people">${peers().length ? peers().map(person=>peerRow(person.name,"Connected")).join("") : '<p class="text-sm theme-text-muted">Find people to follow.</p>'}</div>
          </section>
          ${recommended.length ? `<section class="shop-section"><div class="shop-heading"><h2>Your product notes</h2></div><div class="shop-rail">${recommended.map(item => card(item)).join('')}</div></section>` : ''}` : ''}
            ${!query && category==='All' ? `<section class="shop-section shop-featured"><div class="shop-heading"><h2>New in Shop</h2></div><div class="shop-rail">${entries.slice(-6).map(item=>card(item)).join('')}</div></section>` : ''}
          <section class="shop-section">
            <div class="shop-heading"><h2>${query ? 'Search results' : category === 'All' ? 'Shop all' : escapeHtml(category)}</h2>
              <select class="shop-sort" aria-label="Sort products" onchange="state.shopSortBy=this.value;render()">${Object.entries({peer:'Top rated by friends',bestselling:'Featured',price_asc:'Price: low to high',price_desc:'Price: high to low'}).map(([value,label]) => `<option value="${value}" ${state.shopSortBy===value ? 'selected' : ''}>${label}</option>`).join('')}</select>
            </div>
            <div class="shop-grid">${filtered.map(item=>card(item)).join('')}</div>
            ${filtered.length ? '' : '<p class="text-sm theme-text-secondary">No products found.</p>'}
          </section>
        </div>
      </main>`;
    }




    const reviewTopics=['Quality','Value','Fit and usability','Packaging','Delivery','Durability'];
    const verificationLabels={tiktok_shop:'Verified TikTok Shop purchase',connected_merchant:'Verified merchant purchase'};

    async function loadProductReviews(id) {
      const revision=accountRevision;
      const {data,error}=await authClient.rpc('reviewsync_product_review_feed',{item_id:id});
      if(revision!==accountRevision || state.selectedProductId!==id) return;
      state.reviewFeed=error?null:data;
      state.reviewError=error?connectionHelp(error,'Reviews could not load. Try again.'):'';
      if(!state.reviewEditor) render();
    }

    function openReviewEditor() {
      const own=state.reviewFeed?.reviews?.find(review=>review.own);
      state.reviewEditor={rating:own?.rating || 5,body:own?.body || '',strength:own?.strength || '',weakness:own?.weakness || '',photo:own?.photo || null,error:'',busy:false};
      render();
    }

    async function encodeReviewPhoto(file) {
      if(!file || !/^image\/(jpeg|png|webp)$/.test(file.type) || file.size>8000000) throw Error('Choose a JPEG, PNG, or WebP image under 8 MB.');
      return encodePhoto(file,720);
    }

    async function encodePhoto(file,maxSize) {
      const url=URL.createObjectURL(file);
      const picture=new Image();
      try {
        await new Promise((resolve,reject)=>{
          picture.onload=resolve;
          picture.onerror=()=>reject(Error('This browser could not read the picture. Try saving it as a JPG or PNG first.'));
          picture.src=url;
        });
        const scale=Math.min(1,maxSize/Math.max(picture.naturalWidth,picture.naturalHeight));
        const canvas=document.createElement('canvas');
        canvas.width=Math.max(1,Math.round(picture.naturalWidth*scale));
        canvas.height=Math.max(1,Math.round(picture.naturalHeight*scale));
        const context=canvas.getContext('2d');
        context.fillStyle='#fff';
        context.fillRect(0,0,canvas.width,canvas.height);
        context.drawImage(picture,0,0,canvas.width,canvas.height);
        for(const quality of [.8,.65,.5,.35]) {
          const photo=canvas.toDataURL('image/jpeg',quality);
          if(photo.length<=170000) return photo;
        }
        throw Error('This photo is too detailed. Try another image.');
      } finally {URL.revokeObjectURL(url);}
    }

    async function saveProductReview(event) {
      event.preventDefault();
      const draft=state.reviewEditor;
      const id=state.selectedProductId;
      if(!draft || draft.busy || !id) return;
      const values=new FormData(event.currentTarget);
      const revision=accountRevision;
      Object.assign(draft,{rating:Number(values.get('rating')),body:String(values.get('body')).trim(),strength:String(values.get('strength')),weakness:String(values.get('weakness')),busy:true,error:''});
      render();
      try {
        const file=values.get('photo');
        draft.photo=file?.size?await encodeReviewPhoto(file):values.get('remove-photo')?null:draft.photo;
        if(revision!==accountRevision || state.reviewEditor!==draft) return;
        const {error}=await authClient.rpc('reviewsync_save_review',{
          item_id:id,stars:draft.rating,review_body:draft.body,strength_topic:draft.strength,weakness_topic:draft.weakness,review_photo:draft.photo
        });
        if(error) throw Error(connectionHelp(error,error.code==='23514'?'Enter a review between 10 and 1,500 characters.':'Review could not be published. Try again.'));
        if(revision!==accountRevision || state.reviewEditor!==draft) return;
        state.reviewEditor=null;
        await loadProductReviews(id);
        if(revision===accountRevision) showToast('Review published.');
      } catch(error) {
        if(revision!==accountRevision || state.reviewEditor!==draft) return;
        draft.error=error.message;
        draft.busy=false;
        render();
      }
    }

    function renderReviewEditor() {
      const draft=state.reviewEditor;
      const locked=draft.busy?'disabled':'';
      function topic(field,label) {
        return `<label>${label}<select name="${field}" ${locked}><option value="">None</option>${reviewTopics.map(name=>`<option ${draft[field]===name?'selected':''}>${name}</option>`).join('')}</select></label>`;
      }
      return `<div class="overlay-backdrop"><form role="dialog" aria-modal="true" aria-labelledby="review-editor-title" class="responsive-modal-card theme-surface rounded-t-2xl w-full p-5 peer-sheet review-editor" onsubmit="saveProductReview(event)">
        <div class="shop-heading"><h2 id="review-editor-title">Your public review</h2><button type="button" class="shop-icon" aria-label="Close review" ${locked} onclick="state.reviewEditor=null;render()"><i data-lucide="x" class="w-5 h-5"></i></button></div>
        <p>Other ReviewSync shoppers can see your rating, review, and photo. A verified badge appears only when a trusted purchase record matches.</p>
        <label>Rating<select name="rating" aria-label="Rating" ${locked}>${[5,4,3,2,1].map(value=>`<option value="${value}" ${draft.rating===value?'selected':''}>${value} / 5</option>`).join('')}</select></label>
        <label>Review<textarea name="body" rows="4" required minlength="10" maxlength="1500" ${locked}>${escapeHtml(draft.body)}</textarea></label>
        ${topic('strength','What went well?')}${topic('weakness','What could be better?')}
        <label>Product photo (optional)<input name="photo" type="file" accept="image/jpeg,image/png,image/webp" ${locked}></label>
        ${draft.photo?'<label><input name="remove-photo" type="checkbox" style="display:inline;width:auto"> Remove attached photo</label>':''}
        ${draft.error?`<p role="alert">${escapeHtml(draft.error)}</p>`:''}
        <button class="account-submit" ${locked}>${draft.busy?'Publishing…':'Publish review'}</button>
      </form></div>`;
    }

    function renderReviewTools(product) {
      const feed=state.reviewFeed;
      const filter=Boolean(state.reviewVerifiedOnly);
      const visible=feed?.reviews.filter(review=>!filter || review.verified_source) || [];
      function group(peer) {
        const entries=(feed?.stats||[]).filter(item=>item.peer===peer && (!filter || item.verified));
        const total=entries.reduce((sum,item)=>sum+Number(item.total),0);
        const points=entries.reduce((sum,item)=>sum+Number(item.points),0);
        return {total,average:total?(points/total).toFixed(1):null};
      }
      const publicGroup=group(false);
      const peerGroup=group(true);
      function groupCard(label,stats) {
        return `<div><strong>${label}</strong><p>${stats.total?`<b>${stats.average} ★</b> <span>· ${stats.total} ${stats.total===1?'review':'reviews'}</span>`:'No reviews yet'}</p></div>`;
      }
      function topics(kind,peer) {
        const totals=new Map();
        for(const topic of feed?.topics||[]) {
          if(topic.kind===kind && topic.peer===peer && (!filter || topic.verified)) totals.set(topic.topic,(totals.get(topic.topic)||0)+Number(topic.total));
        }
        const top=[...totals.entries()].sort((a,b)=>b[1]-a[1] || a[0].localeCompare(b[0])).slice(0,3);
        return top.length?top.map(([name,count])=>escapeHtml(name)+' ('+count+')').join(', '):'None reported yet';
      }
      return `<section class="review-tools" aria-labelledby="product-reviews">
        <div class="shop-heading"><h2 id="product-reviews">Customer reviews</h2><button class="profile-action" onclick="openReviewEditor()">${feed?.reviews.some(review=>review.own)?'Edit your review':'Write a review'}</button></div>
        <label class="review-filter"><input type="checkbox" ${filter?'checked':''} onchange="state.reviewVerifiedOnly=this.checked;render()"> Verified purchases only</label>
        ${state.reviewError?`<p role="alert">${escapeHtml(state.reviewError)} <button class="profile-action" onclick="loadProductReviews(state.selectedProductId)">Retry</button></p>`:''}
        ${feed?`<div class="review-panel"><h3>ReviewMatch</h3><div class="review-compare">${groupCard('PeerCircle',peerGroup)}${groupCard('Other shoppers',publicGroup)}</div></div>
          <div class="review-panel"><h3>SmartDecision</h3>
            <div class="review-compare">${[true,false].map(peer=>`<div><strong>${peer?'PeerCircle':'Other shoppers'}</strong><p><b>Strengths</b><br>${topics('strength',peer)}</p><p><b>Weaknesses</b><br>${topics('weakness',peer)}</p></div>`).join('')}</div>
            <small>Based on topics reviewers selected. Counts reflect ${filter?'verified purchases only':'all reviews in each group'}.</small>
          </div>
          ${visible.length?visible.map(review=>`<article class="review-entry">
            <strong>${escapeHtml(review.author)}${review.own?' · You':review.peer?' · PeerCircle':''}</strong><span class="review-stars">${review.rating} ★ / 5</span>
            <small class="${review.verified_source?'review-verified':''}">${verificationLabels[review.verified_source] || 'Unverified purchase'}</small><p>${escapeHtml(review.body)}</p>
            ${review.photo?`<img src="${escapeHtml(review.photo)}" alt="Photo submitted with this review" loading="lazy">`:''}
          </article>`).join(''):`<p>${filter?'No verified reviews for this item.':'No reviews yet.'}</p>`}` : !state.reviewError?'<p role="status">Loading reviews…</p>':''}
        ${renderSampleReviews(product.id,visible.length>0)}
      </section>`;
    }


    function renderProductDetailModal() {
      const product = state.products.find((p) => p.id === state.selectedProductId);
      if (!product) return '';

      const stats = computePeerStats(product);
      const isNegativeDivergence = stats.delta !== null && stats.delta <= -1.0;
      const isPositiveDivergence = stats.delta !== null && stats.delta >= 0.3;
      const userHasPurchased = getUserPurchasedProductIds().has(product.id);
      const totalCartCount = state.cartItems.reduce((sum, item) => sum + item.qty, 0);

      const displayedPeerReviews = state.verifiedOnly
        ? stats.activePeerReviews.filter((r) => r.verified)
        : stats.activePeerReviews;
      const displayedPublicReviews = state.verifiedOnly
        ? product.publicReviews.filter((r) => r.verified)
        : product.publicReviews;

      const gallery = productPhotos[product.id]?.length ? product.gallery.slice(0, productPhotos[product.id].length) : product.gallery;
      const activeSlide = gallery[state.selectedGalleryIdx] || gallery[0];
      const variants = getProductVariants(product);
      const activeVariant = variants[state.selectedVariantIdx] || variants[0];
      const inv = getLiveInventory(product);
      const liveVariantStock = Math.max(1, (activeVariant?.baseStock || 15) + inv.stockDelta);
      const liveUnitPrice = Number((product.price + (activeVariant?.priceDelta || 0)).toFixed(2));
      const discountPct = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
      const isSaved = state.wishlistIds.includes(product.id);

      return `
        <div class="overlay-backdrop anim-fade-in" onclick="if(event.target===this){state.selectedProductId=null; render();}">
          <div class="w-full h-[95dvh] responsive-pdp-card theme-surface flex flex-col overflow-hidden rounded-t-3xl anim-slide-up">
            <!-- Native TikTok PDP Top Search/Nav Bar -->
            <div class="px-3.5 py-2.5 theme-header flex items-center gap-2 shrink-0">
              <button
                onclick="state.selectedProductId=null; render();"
                class="p-1.5 rounded-full theme-surface-2 theme-text-primary transition shrink-0"
              >
                <i data-lucide="chevron-left" class="w-5 h-5"></i>
              </button>

              <div class="flex-1 flex items-center theme-surface-2 rounded-full px-3 py-1.5 text-xs theme-text-muted truncate">
                <i data-lucide="search" class="w-3.5 h-3.5 mr-1.5 shrink-0"></i>
                <span class="truncate">${escapeHtml(product.shortTitle)}...</span>
              </div>

              <button
                data-id="${escapeHtml(product.id)}" onclick="openProductNote(this.dataset.id)"
                class="p-1.5 rounded-full theme-surface-2 theme-text-primary transition shrink-0"
                title="Add a private note" aria-label="Add a private note"
              >
                <i data-lucide="share-2" class="w-4 h-4"></i>
              </button>

              <button
                onclick="state.cartOpen=true; render();"
                class="relative p-1.5 rounded-full theme-surface-2 theme-text-primary transition shrink-0"
              >
                <i data-lucide="shopping-cart" class="w-4 h-4"></i>
                ${
                  totalCartCount > 0
                    ? `<span class="absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#FE2C55] text-white text-[9px] font-bold flex items-center justify-center">${totalCartCount}</span>`
                    : ''
                }
              </button>
            </div>

            <!-- Scrollable PDP Body -->
            <div data-product-scroll="${escapeHtml(product.id)}" class="flex-1 overflow-y-auto pb-6 no-scrollbar">
              <div class="grid grid-cols-1 md:grid-cols-2">
                <!-- Left Column: Product Gallery, Price Ribbon, Next-Day Delivery & Storefront -->
                <div class="md:border-r theme-border">
                  <div class="shop-pdp h-72 sm:h-80 bg-gradient-to-br ${activeSlide.bg} p-4 flex flex-col justify-between relative">
                    <div aria-hidden="true"></div>
                    ${productPhoto(product, state.selectedGalleryIdx) || '<div class="text-6xl self-center my-auto">' + activeSlide.icon + '</div>'}

                    <div class="flex items-center justify-between">
                      <div class="flex gap-1.5" aria-label="Product gallery">
                        ${gallery
                          .map(
                            (_, idx) => `
                            <button
                              aria-label="Product image ${idx+1}" aria-pressed="${state.selectedGalleryIdx===idx}" onclick="state.selectedGalleryIdx=${idx}; render();"
                              class="h-1.5 rounded-full transition-all ${
                                state.selectedGalleryIdx === idx ? 'w-5 bg-[#FE2C55]' : 'w-2 bg-white/50'
                              }"
                            ></button>
                          `
                          )
                          .join('')}
                      </div>
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/65 text-white">
                        ${state.selectedGalleryIdx + 1}/${gallery.length}
                      </span>
                    </div>
                  </div>

                  <!-- Price, Bonus Badge, Title & Bookmark -->
                  <div class="p-4 border-b theme-border">
                    <div class="flex items-center gap-2 mb-1.5">
                      <span class="px-1.5 py-0.5 rounded bg-[#FE2C55] text-white text-[11px] font-black">-${discountPct}%</span>

                      <span class="text-2xl font-black text-[#FE2C55]">${formatPeso(liveUnitPrice)}</span>
                      <span class="text-xs theme-text-muted line-through">
                        ${formatPeso(product.originalPrice + (activeVariant?.priceDelta || 0))}
                      </span>
                    </div>



                    <div class="flex items-start justify-between gap-2">
                      <h1 class="text-sm sm:text-base font-extrabold theme-text-primary leading-snug">
                        ${renderStoreBadge(product.storeBadge)}
                        <span class="ml-1">${escapeHtml(product.title)}</span>
                      </h1>
                      <button
                        onclick="toggleWishlist('${product.id}')"
                        class="p-1.5 theme-text-primary shrink-0"
                        title="Save item" aria-pressed="${isSaved}"
                      >
                        <i data-lucide="bookmark" class="w-5 h-5 ${isSaved ? 'text-[#FE2C55] fill-[#FE2C55]' : ''}"></i>
                      </button>
                    </div>

                    <div class="flex items-center gap-1.5 mt-1.5 text-xs">

                      <button type="button" onclick="document.getElementById('product-reviews').scrollIntoView({block:'start'})" class="font-semibold underline underline-offset-2">${product.publicReviewCount.toLocaleString()} reviews</button>

                    </div>

                    ${product.description ? `<p class="mt-3 text-sm theme-text-secondary">${escapeHtml(product.description)}</p>` : ''}
                    <!-- Variant Selector -->
                    <div class="mt-3 pt-3 border-t theme-border">
                      <div class="flex items-center justify-between mb-1.5">
                        <span class="text-[11px] font-bold theme-text-secondary">
                          Variation: <span class="theme-text-primary">${escapeHtml(activeVariant.label)}</span>
                        </span>

                      </div>
                      <div class="flex flex-wrap gap-1.5">
                        ${variants
                          .map(
                            (v, idx) => `
                            <button
                              onclick="state.selectedVariantIdx=${idx}; state.pdpQuantity=1; render();"
                              class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${
                                state.selectedVariantIdx === idx
                                  ? 'bg-[#FE2C55]/10 border-[#FE2C55] text-[#FE2C55]'
                                  : 'theme-surface-2 theme-border theme-text-secondary'
                              }"
                            >
                              ${escapeHtml(v.label)}
                            </button>
                          `
                          )
                          .join('')}
                      </div>

                      <div class="flex items-center justify-between mt-3">
                        <span class="text-xs font-bold theme-text-secondary">Quantity</span>
                        <div class="flex items-center gap-2 theme-surface-2 border theme-border rounded-lg px-2 py-1">
                          <button onclick="state.pdpQuantity=Math.max(1, state.pdpQuantity-1); render();" class="w-5 h-5 flex items-center justify-center theme-text-primary">
                            <i data-lucide="minus" class="w-3 h-3"></i>
                          </button>
                          <span class="text-xs font-extrabold theme-text-primary w-5 text-center">${state.pdpQuantity}</span>
                          <button onclick="state.pdpQuantity=Math.min(${liveVariantStock}, state.pdpQuantity+1); render();" class="w-5 h-5 flex items-center justify-center theme-text-primary">
                            <i data-lucide="plus" class="w-3 h-3"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                <div class="p-4 space-y-4">
                  ${renderReviewTools(product)}
                  <section aria-labelledby="private-notes" class="space-y-2">
                    <button class="profile-action" data-id="${escapeHtml(product.id)}" onclick="openPeerSheet(this.dataset.id)"><i data-lucide="send"></i> Recommend to a friend</button>
                    <h2 id="private-notes" class="text-base font-bold">Your product notes</h2>
                    ${(state.recommendations[product.id] || []).map(note=>`<article class="theme-surface-2 rounded-md p-3 text-sm"><span class="text-amber-600 font-bold">★ ${note.rating}/5</span><p class="mt-1 whitespace-pre-wrap" style="overflow-wrap:anywhere">${escapeHtml(note.text)}</p></article>`).join('') || '<p class="text-sm theme-text-secondary">Keep a private note about this item.</p>'}
                    <button class="profile-action" data-id="${escapeHtml(product.id)}" onclick="openProductNote(this.dataset.id)"><i data-lucide="notebook-pen"></i> Add a note</button>
                  </section>
                </div>

              </div>
            </div>


            <div class="px-4 py-3 theme-header border-t theme-border flex items-center gap-3 shrink-0">
              <button class="profile-action" onclick="state.cartOpen=true;render()"><i data-lucide="shopping-cart"></i> Cart</button>
              <button data-product="${escapeHtml(product.id)}" data-variant="${escapeHtml(activeVariant.label)}" data-quantity="${state.pdpQuantity}" data-price="${liveUnitPrice}" title="Add to Cart" class="account-submit flex-1" style="margin:0" onclick="addToCart(this.dataset.product,false,this.dataset.variant,Number(this.dataset.quantity),Number(this.dataset.price))">Add to cart</button>
              <button data-id="${escapeHtml(product.id)}" class="account-submit flex-1" style="margin:0" onclick="beginCheckout(this.dataset.id)">Buy now</button>
            </div>
          </div>
        </div>
      `;
    }

    const tutorialSteps = [
      {icon:'search',title:'Search the Shop',description:'Tap the search box and type a product name, like “hoodie.” The catalog updates as you type.',label:'Search products or brands',tab:'shop',selector:'#shop-search'},
      {icon:'shopping-bag',title:'Open a product',description:'Tap a product card to see its photos, price, and options.',label:'Weekender Fleece Hoodie',tab:'shop',selector:'.shop-grid .shop-card'},
      {icon:'bookmark',title:'Save an item',description:'Tap the bookmark to save the item. You can find it later under Profile → Saved.',label:'Save item',tab:'shop',product:true,selector:'[title="Save item"]'},
      {icon:'notebook-pen',title:'Write a private note',description:'Tap the note icon. Pick a star rating, type your note, and tap Save private note. Find your notes in Profile → Product notes.',label:'Add a private note',tab:'shop',product:true,selector:'[aria-label="Add a private note"]'},
      {icon:'user-plus',title:'Find someone to follow',description:'In PeerCircle, tap Find people and search for their full name.',label:'Find people',tab:'peercircle',selector:'[data-guide="add-contact"]'},
      {icon:'users',title:'Follow each other',description:'Select a name and tap Follow. When the other person follows you back, both of you appear in PeerCircle and can chat.',label:'Follow',tab:'peercircle',contact:true,selector:'[data-guide="save-contact"]'},
      {icon:'shopping-cart',title:'Add an item to your cart',description:'Choose a variant and quantity, then tap Add to cart. Use Buy now for an order with just this item.',label:'Add to cart',tab:'shop',product:true,selector:'[title="Add to Cart"]'},
      {icon:'credit-card',title:'Complete checkout',description:'Select your items in Cart and tap Checkout. Enter the recipient and delivery address, then tap Place order to record the request. ReviewSync does not charge you or arrange delivery.',label:'Place order',tab:'shop',product:true,checkout:true,selector:'[data-guide="place-order"]'},
      {icon:'star',title:'Compare customer reviews',description:'Open a product’s Customer reviews. Use Verified purchases only to see verified feedback. ReviewMatch compares PeerCircle ratings with other shoppers, and SmartDecision lists the strengths and weaknesses they selected.',label:'Verified purchases only',tab:'shop',product:true,selector:'.review-filter'},
      {icon:'receipt-text',title:'Find your order',description:'Open Profile, then Orders. Look for your order number, items, and total.',label:'Orders',tab:'profile',selector:'[data-guide="orders-tab"]'}
    ];

    let tutorialStep = -1;
    let tutorialTrigger = '';
    let tutorialOrigin = null;
    let tutorialPlacement = 'bottom';

    function showTutorial(step, trigger) {
      if (trigger) {
        tutorialTrigger = trigger.id;
        tutorialOrigin = {
          tab:state.activeTab, circle:state.peerCircleOpen, product:state.selectedProductId, category:state.selectedCategory,
          search:state.searchQuery, profile:state.profileSubTab, scroll:window.scrollY,
          gallery:state.selectedGalleryIdx, variant:state.selectedVariantIdx, quantity:state.pdpQuantity
        };
      }
      if (!tutorialSteps[step]) return;
      tutorialStep=step;
      const item=tutorialSteps[step];
      if (state.accountProfile) {
        state.activeTab=item.tab==='peercircle'?'shop':item.tab;
        state.peerCircleOpen=item.tab==='peercircle';
        state.selectedProductId=item.product ? state.products.find(product=>product.id==='p5').id : null;
        state.selectedCategory='All';
        state.searchQuery='';
        state.profileSubTab=item.tab==='profile'?'orders':'saved';
        state.reviewFeed=null;
        state.reviewError="";
        state.selectedGalleryIdx=0;
        state.selectedVariantIdx=0;
        state.pdpQuantity=1;
        state.addFriendModalOpen=Boolean(item.contact);
        state.checkoutOpen=Boolean(item.checkout);
        if(item.checkout) {
          const product=state.products.find(entry=>entry.id===state.selectedProductId);
          const variant=getProductVariants(product)[0];
          state.checkoutItems=[{productId:product.id,variant:variant.label,qty:1,unitPrice:product.price}];
          state.checkoutRecipient='Example Name';
          state.checkoutAddress='123 Example Street, Manila';
          state.checkoutError='';
        }
        window.scrollTo(0,0);
      }
      render();
      const dialog=document.querySelector('.tutorial-dialog');
      dialog.querySelector('h2').focus({preventScroll:true});
    }

    function closeTutorial() {
      tutorialStep=-1;
      const before=tutorialOrigin;
      const trigger=tutorialTrigger;
      tutorialOrigin=null;
      tutorialTrigger='';
      if(before && state.accountProfile) {
        state.activeTab=before.tab;
        state.peerCircleOpen=before.circle;
        state.selectedProductId=before.product;
        state.selectedCategory=before.category;
        state.searchQuery=before.search;
        state.profileSubTab=before.profile;
        state.selectedGalleryIdx=before.gallery;
        state.selectedVariantIdx=before.variant;
        state.pdpQuantity=before.quantity;
        state.addFriendModalOpen=false; state.checkoutOpen=false; state.checkoutItems=[]; state.checkoutRecipient=''; state.checkoutAddress='';
      }
      render();
      if(before?.product) void loadProductReviews(before.product);
      if(before) window.scrollTo(0,before.scroll);
      document.getElementById(trigger)?.focus({preventScroll:true});
    }

    function placeTutorial() {
      const dialog=document.querySelector('.tutorial-dialog');
      if(!dialog || tutorialStep<0) return;
      const step=tutorialSteps[tutorialStep];
      const target=state.accountProfile ? document.querySelector(step.selector) : null;
      const spotlight=document.querySelector('.tutorial-spotlight');
      if(target && spotlight) {
        const rect=target.getBoundingClientRect();
        if(rect.bottom>innerHeight-64 || rect.top<12) {
          target.scrollIntoView({block:'center',inline:'nearest'});
        }
        const bounds=target.getBoundingClientRect();
        const padding=4;
        const left=Math.max(4,bounds.left-padding);
        const top=Math.max(4,bounds.top-padding);
        const right=Math.min(innerWidth-4,bounds.right+padding);
        const bottom=Math.min(innerHeight-4,bounds.bottom+padding);
        if(right>left && bottom>top) {
          Object.assign(spotlight.style,{left:left+'px',top:top+'px',width:(right-left)+'px',height:(bottom-top)+'px'});
          spotlight.hidden=false;
          dialog.classList.add('tutorial-has-spotlight');
          tutorialPlacement=(top+bottom)/2>innerHeight/2?'top':'bottom';
          dialog.dataset.side=tutorialPlacement;
        }
      }
      if(!dialog.open) dialog.showModal();
    }

    function renderTutorial() {
      if(tutorialStep<0) return '';
      const step=tutorialSteps[tutorialStep];
      const last=tutorialStep===tutorialSteps.length-1;
      return `<div class="tutorial-spotlight" hidden aria-hidden="true"></div>
      <dialog class="tutorial-dialog theme-surface" aria-labelledby="tutorial-title" oncancel="event.preventDefault();closeTutorial()" onclick="if(event.target===this)closeTutorial()">
        <section class="tutorial-content">
          <div class="tutorial-top"><span>ReviewSync walkthrough</span><button class="shop-icon" aria-label="Close tutorial" onclick="closeTutorial()"><i data-lucide="x"></i></button></div>
          <p class="tutorial-progress">Step ${tutorialStep+1} of ${tutorialSteps.length}</p>
          <h2 id="tutorial-title" tabindex="-1">${step.title}</h2>
          <p class="tutorial-copy">${step.description}</p>
          <div class="tutorial-example" aria-label="Control to look for"><i data-lucide="${step.icon}"></i><span>${step.label}</span></div>
          <footer class="tutorial-actions">
            <button class="profile-action" ${tutorialStep===0?'disabled':''} onclick="showTutorial(tutorialStep-1)">Back</button>
            <button class="account-submit" onclick="${last?'closeTutorial()':'showTutorial(tutorialStep+1)'}">${last?'Done':'Next'}</button>
          </footer>
        </section>
      </dialog>`;
    }



    async function refreshChatList(shouldRender=true) {
      if (!state.accountProfile) return;
      const revision=accountRevision;
      const {data,error}=await authClient.rpc('reviewsync_chat_list');
      if(revision!==accountRevision) return;
      state.chatList=data || [];
      state.chatListError=error ? connectionHelp(error,'Chats could not load. Try refreshing.') : '';
      if(shouldRender && state.activeTab==='inbox' && !state.chatPeer) render();
    }

    function openPeerChat(peerId) {
      const peer=peers().find(connection=>connection.peer_id===peerId) || state.chatList.find(chat=>chat.peer_id===peerId);
      if(!peer) return;
      state.activeTab='inbox';
      state.peerCircleOpen=false;
      state.addFriendModalOpen=false;
      state.selectedProductId=null;
      state.chatPeer={id:peerId,name:peer.name};
      state.chatMessages=[];
      state.chatError='';
      state.chatDraft='';
      state.chatRetry=null;
      state.chatSending=false;
      state.chatLoading=true;
      window.scrollTo(0,0);
      render();
      void refreshChatThread();
    }

    function closePeerChat() {
      state.chatPeer=null;
      render();
      void refreshChatList();
    }

    function renderChatMessages() {
      if(state.chatLoading) return '<p class="chat-status" role="status">Loading messages…</p>';
      if(!state.chatMessages.length) return '<p class="chat-status">Say hello to start the conversation.</p>';
      return state.chatMessages.map(message=>`<div class="chat-line ${message.mine?'chat-mine':''}"><div><p>${escapeHtml(message.body)}</p><time datetime="${escapeHtml(message.sent_at)}">${new Date(message.sent_at).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}</time></div></div>`).join('');
    }

    async function refreshChatThread(forceScroll=false) {
      const peer=state.chatPeer;
      if(!peer || state.activeTab!=='inbox') return;
      const version=++chatReadVersion;
      const {data,error}=await authClient.rpc('reviewsync_chat_thread',{peer_id:peer.id});
      if(state.chatPeer!==peer || version!==chatReadVersion || state.activeTab!=='inbox') return;
      const before=state.chatMessages.at(-1)?.id;
      state.chatLoading=false;
      state.chatError=error ? connectionHelp(error,'Messages could not load. Try refreshing.') : '';
      if(!error) state.chatMessages=data || [];
      const thread=document.getElementById('peer-chat-messages');
      const status=document.getElementById('peer-chat-load-error');
      if(status) {status.textContent=state.chatError; status.hidden=!state.chatError;}
      if(thread) {
        const nearBottom=thread.scrollHeight-thread.scrollTop-thread.clientHeight<60;
        thread.innerHTML=renderChatMessages();
        if(forceScroll || nearBottom || !before) thread.scrollTop=thread.scrollHeight;
      }
    }

    let chatReadVersion=0;
    async function sendPeerMessage(event) {
      event.preventDefault();
      const peer=state.chatPeer;
      const body=state.chatDraft.trim();
      if(!peer || state.chatSending || !body) return;
      const attempt=state.chatRetry?.body===body ? state.chatRetry : {id:crypto.randomUUID(),body};
      state.chatRetry=attempt;
      state.chatSending=true;
      const form=event.currentTarget;
      form.querySelector('button[type=submit]').disabled=true;
      const {error}=await authClient.rpc('reviewsync_send_message',{message_id:attempt.id,peer_id:peer.id,message_text:body});
      if(state.chatPeer!==peer) return;
      state.chatSending=false;
      const report=document.getElementById('peer-chat-send-error');
      if(error) {
        if(report) { report.hidden=false; report.textContent=connectionHelp(error,'Message could not be sent. Try again.'); }
      } else {
        if(state.chatDraft.trim()===body) {
          state.chatDraft='';
          const composer=document.getElementById('peer-chat-draft');
          if(composer) composer.value='';
        }
        state.chatRetry=null;
        if(report) report.hidden=true;
        await refreshChatThread(true);
      }
      const send=document.getElementById('peer-chat-send');
      if(send) send.disabled=false;
    }

    function renderChatThread() {
      return `<main class="main-workspace chat-workspace">
        <header class="theme-header border-b theme-border"><div class="shop-wrap shop-top chat-heading">
          <button class="shop-icon" aria-label="Back to Inbox" onclick="closePeerChat()"><i data-lucide="chevron-left"></i></button>
          <h1 class="shop-brand">${escapeHtml(state.chatPeer.name)}</h1>
          <button class="shop-icon" aria-label="Refresh chat" onclick="refreshChatThread()"><i data-lucide="refresh-cw"></i></button>
        </div></header>
        <div class="shop-wrap chat-body">
          <p id="peer-chat-load-error" class="chat-error" role="alert" ${state.chatError?'':'hidden'}>${escapeHtml(state.chatError)}</p>
          <div id="peer-chat-messages" class="chat-messages" role="log" aria-label="Messages">${renderChatMessages()}</div>
          <form class="chat-compose" onsubmit="sendPeerMessage(event)">
            <p id="peer-chat-send-error" class="chat-error" role="alert" hidden></p>
            <div><input id="peer-chat-draft" aria-label="Message" autocomplete="off" placeholder="Write a message" maxlength="2000" required value="${escapeHtml(state.chatDraft)}" oninput="state.chatDraft=this.value">
            <button id="peer-chat-send" class="profile-action" type="submit" ${state.chatSending?'disabled':''}>Send</button></div>
          </form>
        </div>
      </main>`;
    }

    function renderInboxChats() {
      const chats=state.chatList.length ? state.chatList : peers();
      return `<section class="shop-section">
        <div class="shop-heading"><h2>Chats</h2></div>
        ${state.chatListError?`<p role="alert" class="chat-error">${escapeHtml(state.chatListError)}</p>`:''}
        ${chats.length ? chats.map(chat=>`<button class="chat-contact" data-id="${escapeHtml(chat.peer_id)}" onclick="openPeerChat(this.dataset.id)">
          <span class="peer-avatar" aria-hidden="true">${escapeHtml(chat.name.trim().slice(0,1).toUpperCase())}</span>
          <span><strong>${escapeHtml(chat.name)}</strong><small>${escapeHtml(chat.body || 'Start a chat')}</small></span>
          <i data-lucide="chevron-right" aria-hidden="true"></i></button>`).join('') : '<p class="text-sm theme-text-secondary">Connect with a friend in PeerCircle to start chatting.</p>'}
      </section>`;
    }


    function peers() { return (state.connections || []).filter(connection=>connection.status==='accepted'); }
    function followPeer(id,enabled) {
      return runPeerAction('reviewsync_follow_member',{member_id:id,follow_enabled:enabled},enabled?'Following. Mutuals appear in PeerCircle.':'Unfollowed.');
    }

    function followButton(id,enabled,label) {
      return '<button type="button" class="profile-action mt-2" data-id="'+escapeHtml(id)+'" onclick="followPeer(this.dataset.id,'+enabled+')">'+label+'</button>';
    }

    async function refreshPeerCircle(shouldRender=true) {
      if(!state.accountProfile) return;
      const revision=accountRevision;
      const {data,error}=await authClient.rpc('reviewsync_peer_feed');
      if(revision!==accountRevision) return;
      state.peerError=error ? connectionHelp(error,'PeerCircle could not load. Try refreshing.') : '';
      if(!error) {
        state.connections=data.connections;
        state.peerRecommendations=data.recommendations;
      }
      if(state.activeTab==="inbox") {
        if(state.chatPeer) await refreshChatThread();
        else await refreshChatList(false);
      }
      if(shouldRender && !state.chatPeer && !state.profilePhotoEditor && !state.profileDetailsDraft) render();
    }

    async function runPeerAction(method,values,success) {
      if(state.peerBusy) return;
      const revision=accountRevision;
      state.peerBusy=true;
      state.peerActionError='';
      try {
        const {error}=await authClient.rpc(method,values);
        if(revision!==accountRevision) return;
        if(error) throw error;
        state.addFriendModalOpen=false;
        state.shareProductId=null;
        await refreshPeerCircle(false);
        if(revision===accountRevision) showToast(success);
      } catch(error) {
        if(revision===accountRevision) {
          state.peerActionError=error.code==='P0001' ? error.message : connectionHelp(error,'The request could not be completed. Try again.');
          if(!state.addFriendModalOpen && !state.shareProductId) showToast(state.peerActionError);
        }
      } finally {
        if(revision===accountRevision) {
          state.peerBusy=false;
          render();
        }
      }
    }

    async function sendPeerInvite(event) {
      event.preventDefault();
      if(state.peerBusy || state.inviteSearchBusy) return;
      const query=String(new FormData(event.currentTarget).get('friend-query') || '').trim();

      state.inviteQuery=query;
      if(state.inviteMember) {
        await followPeer(state.inviteMember.member_id,true);
        return;
      }
      if(query.length<3 || query.length>80) {
        state.peerActionError='Enter between 3 and 80 characters to search by name.';
        render();
        document.getElementById('peer-invite-query')?.focus();
        return;
      }
      const revision=accountRevision;
      const sequence=(state.inviteSearchSequence || 0)+1;
      state.inviteSearchSequence=sequence;
      state.inviteSearchBusy=true;
      state.peerActionError='';
      state.inviteResults=null;
      render();
      const {data,error}=await authClient.rpc('reviewsync_find_members',{search_text:query});
      if(revision!==accountRevision || sequence!==state.inviteSearchSequence || !state.addFriendModalOpen) return;
      state.inviteSearchBusy=false;
      if(error) state.peerActionError=connectionHelp(error,'Name search could not load. Try again or use an email address.');
      else state.inviteResults=data || [];
      render();
      (document.querySelector('.invite-result') || document.getElementById('peer-invite-query'))?.focus();
    }

    function changeInviteQuery(input) {
      if(state.inviteSearchBusy) return;
      state.inviteQuery=input.value;
      state.inviteResults=null;
      state.inviteMember=null;
      document.getElementById('peer-invite-results')?.replaceChildren();
      document.getElementById('peer-invite-submit').textContent=inviteButtonLabel();
    }

    function selectInviteMember(id) {
      state.inviteMember=state.inviteResults?.find(member=>member.member_id===id) || null;
      if(state.inviteMember) {
        state.inviteQuery=state.inviteMember.display_name;
        state.peerActionError='';
      }
      render();
      document.getElementById('peer-invite-submit')?.focus();
    }

    function inviteButtonLabel() {
      if(state.inviteSearchBusy) return 'Searching…';
      return state.inviteMember || tutorialStep>=0 ? 'Follow' : 'Search by name';
    }

    function renderInviteSearch() {
      const results=state.inviteResults;
      return `<p>Search for someone by their ReviewSync display name. Your circle includes mutual follows.</p>
        <label>Full name<input id="peer-invite-query" name="friend-query" type="text" maxlength="254" required autocomplete="off" ${state.inviteSearchBusy?'readonly':''} value="${escapeHtml(state.inviteQuery || '')}" oninput="changeInviteQuery(this)"></label>
        <div id="peer-invite-results" aria-live="polite">
          ${state.inviteMember ? `<p>Selected ${escapeHtml(state.inviteMember.display_name)}</p>` :
            results?.length ? results.map(member=>`<button class="invite-result profile-action" type="button" data-id="${escapeHtml(member.member_id)}" onclick="selectInviteMember(this.dataset.id)">
              ${escapeHtml(member.display_name)}${results.some(other=>other.member_id!==member.member_id && other.display_name.toLowerCase()===member.display_name.toLowerCase()) ? `<small>Member ${escapeHtml(member.member_id.slice(-8))}</small>` : ''}
            </button>`).join('') :
            Array.isArray(results) ? '<p>No matching members. Try another name.</p>' : ''}
        </div>`;
    }


    function sendProductRecommendation(event) {
      event.preventDefault();
      const form=new FormData(event.currentTarget);
      state.shareNote=String(form.get('message'));
      state.sharePeer=String(form.get('peer'));
      void runPeerAction('reviewsync_share_product',{peer_id:state.sharePeer,item_id:state.shareProductId,message_text:state.shareNote},'Recommendation sent.');
    }

    function openPeerSheet(productId) {
      state.peerActionError='';
      if(productId) {
        state.shareProductId=productId;
        state.shareNote='';
        state.sharePeer='';
      } else {
        state.inviteQuery='';
        state.inviteMember=null;
        state.inviteResults=null;
        state.inviteSearchBusy=false;
        state.inviteSearchSequence=(state.inviteSearchSequence || 0)+1;
        state.addFriendModalOpen=true;
      }
      render();
    }

    function renderPeerSheet() {
      const share=Boolean(state.shareProductId);
      const sending=state.peerBusy?'disabled':'';
      return `<div class="overlay-backdrop">
        <form role="dialog" aria-modal="true" aria-labelledby="peer-sheet-title" class="responsive-modal-card theme-surface w-full rounded-t-2xl p-5 peer-sheet" onsubmit="${share?'sendProductRecommendation':'sendPeerInvite'}(event)">
          <div class="shop-heading"><h2 id="peer-sheet-title">${share?'Recommend to a friend':'Find people'}</h2>
          <button type="button" class="shop-icon" aria-label="Close" ${sending} onclick="state.addFriendModalOpen=false;state.shareProductId=null;render()"><i data-lucide="x" class="w-5 h-5"></i></button></div>
          ${share ? (peers().length ? `<label>Friend<select name="peer" aria-label="Friend" required><option value="">Choose a friend</option>${peers().map(peer=>`<option value="${escapeHtml(peer.peer_id)}" ${peer.peer_id===state.sharePeer?'selected':''}>${escapeHtml(peer.name)}</option>`).join('')}</select></label><label>Recommendation<textarea name="message" required maxlength="600" rows="3">${escapeHtml(state.shareNote)}</textarea></label>` : '<p>Follow each other in PeerCircle before sharing a recommendation.</p>')
          : renderInviteSearch()}
          ${state.peerActionError?`<p role="alert">${escapeHtml(state.peerActionError)}</p>`:''}
          <button class="account-submit" id="peer-invite-submit" data-guide="save-contact" ${sending} ${share && !peers().length?'disabled':''}>${share?'Send recommendation':inviteButtonLabel()}</button>
        </form>
      </div>`;
    }

    function openPeerCircle() {
      if(state.activeTab!=='shop') return;
      state.peerCircleOpen=true;
      render();
      document.getElementById('close-peer-circle')?.focus();
      void refreshPeerCircle();
    }

    function closePeerCircle() {
      state.peerCircleOpen=false;
      state.addFriendModalOpen=false;
      render();
      document.getElementById('shop-circle')?.focus();
    }

    function renderPeerCircleOverlay() {
      const people=peers();
      const follows=(state.connections||[]).filter(entry=>entry.status==='following');
      return `<div class="overlay-backdrop peer-circle-overlay" onclick="if(event.target===this)closePeerCircle()"><section class="peer-circle-drawer" role="dialog" aria-modal="true" aria-labelledby="peer-circle-title" ${state.addFriendModalOpen?'inert':''}>
        <header class="peer-circle-header">
          <h2 id="peer-circle-title">PeerCircle</h2><div class="peer-circle-controls"><button id="circle-guide" class="shop-icon" aria-label="PeerCircle tutorial" onclick="showTutorial(4,this)"><i data-lucide="circle-help" class="w-5 h-5"></i></button>
          <button class="profile-action" data-guide="add-contact" onclick="openPeerSheet()"><i data-lucide="user-plus"></i> Find people</button><button id="close-peer-circle" class="shop-icon" aria-label="Close PeerCircle" onclick="closePeerCircle()"><i data-lucide="x" class="w-5 h-5"></i></button></div>
        </header>
        <div class="shop-wrap">
          <section class="shop-section">
            <div class="shop-heading"><h2>Your circle</h2><button class="profile-action" onclick="refreshPeerCircle()">Refresh</button></div>
            ${state.peerError?`<p role="alert" class="text-sm theme-text-secondary">${escapeHtml(state.peerError)}</p>`:''}
            ${people.length?people.map(person=>peerRow(person.name,'Mutual',chatAction(person.peer_id)+followButton(person.peer_id,false,'Unfollow'))).join(''):'<div class="profile-empty"><i data-lucide="users"></i><h2>Your circle is empty</h2><p>When you and another member follow each other, you appear in each other’s circle.</p></div>'}
          </section>
          ${follows.length?`<section class="shop-section"><div class="shop-heading"><h2>Following and followers</h2></div>${follows.map(person=>peerRow(person.name,person.incoming?'Follows you':'You follow them',followButton(person.peer_id,person.incoming,person.incoming?'Follow back':'Unfollow'))).join('')}</section>`:''}
        </div>
      </section></div>`;
    }

    function chatAction(id) { return '<button class="profile-action mt-2" data-id="'+escapeHtml(id)+'" onclick="openPeerChat(this.dataset.id)"><i data-lucide="message-circle"></i> Chat</button>'; }

    function peerRow(name,summary,actions='') {
      return `<article class="peer-row"><div class="peer-avatar" aria-hidden="true">${escapeHtml(name.trim().slice(0,1).toUpperCase())}</div><div><strong>${escapeHtml(name)}</strong><p>${escapeHtml(summary)}</p>${actions}</div></article>`;
    }

    function renderInboxTab() {
      if(state.chatPeer) return renderChatThread();
      const recommendations=state.peerRecommendations||[];
      return `<main class="main-workspace"><header class="sticky top-0 z-20 theme-header border-b theme-border"><div class="shop-wrap shop-top"><h1 class="shop-brand">Inbox</h1><button class="shop-icon" aria-label="Refresh inbox" onclick="refreshPeerCircle()"><i data-lucide="refresh-cw" class="w-5 h-5"></i></button></div></header>
      <div class="shop-wrap">${renderInboxChats()}<section class="shop-section"><div class="shop-heading"><h2>Product recommendations</h2></div>
        ${recommendations.length?recommendations.map(message=>peerRow(message.sender_name,message.note,`<button class="profile-action mt-2" data-id="${escapeHtml(message.product_id)}" onclick="openProductDetail(this.dataset.id)">View product</button>`)).join(''):'<p class="text-sm theme-text-secondary">Products shared with you appear here.</p>'}
      </section></div></main>`;
    }



    async function loadForYou() {
      if(!state.accountProfile || state.forYouLoading || state.activeTab!=='foryou') return;
      const revision=accountRevision;
      state.forYouLoading=true;
      state.forYouError='';
      render();
      try {
        const {data,error}=await authClient.rpc('reviewsync_mutual_recommendations');
        if(revision!==accountRevision) return;
        if(error) throw error;
        state.forYouItems=data || [];
      } catch(error) {
        if(revision===accountRevision) state.forYouError=connectionHelp(error,'Recommendations could not load. Try again.');
      } finally {
        if(revision===accountRevision) {
          state.forYouLoading=false;
          if(state.activeTab==='foryou' && !state.selectedProductId) render();
        }
      }
    }

    let peopleSearchTimer;
    function searchPeople(input) {
      const query=input.value.trim();
      state.peopleQuery=input.value;
      state.peopleResults=[];
      state.peopleError='';
      clearTimeout(peopleSearchTimer);
      const results=document.getElementById('fyp-people');
      if(!results) return;
      if(query.length<3) {
        results.innerHTML=renderPeopleResults();
        return;
      }
      results.innerHTML='<p role="status">Searching people…</p>';
      const revision=accountRevision;
      peopleSearchTimer=setTimeout(async()=>{
        const {data,error}=await authClient.rpc('reviewsync_search_profiles',{search_text:query});
        if(revision!==accountRevision || state.peopleQuery.trim()!==query) return;
        state.peopleResults=data || [];
        state.peopleError=error?connectionHelp(error,'People search could not load. Try again.'):'';
        const panel=document.getElementById('fyp-people');
        if(panel) panel.innerHTML=renderPeopleResults();
      },220);
    }

    function renderPeopleResults() {
      if(state.peopleQuery.trim().length<3) return state.peopleQuery?'<p>Enter at least 3 characters.</p>':'';
      if(state.peopleError) return `<p role="alert">${escapeHtml(state.peopleError)}</p>`;
      if(!state.peopleResults.length) return '<p>No people found.</p>';
      return state.peopleResults.map(person=>{
        const connection=(state.connections||[]).find(item=>item.peer_id===person.member_id);
        const following=connection?.status==='accepted'||(connection?.status==='following'&&!connection.incoming);
        const label=following?'Unfollow':connection?.status==='following'?'Follow back':'Follow';
        return `<div class="fyp-person"><div class="peer-avatar" aria-hidden="true">${escapeHtml(person.display_name[0].toUpperCase())}</div>
          <span><strong>${escapeHtml(person.display_name)}</strong><small>${escapeHtml(person.handle || '')}</small></span>
          <button type="button" class="profile-action" data-id="${escapeHtml(person.member_id)}" onclick="followPeer(this.dataset.id,${!following})">${label}</button>
        </div>`;
      }).join('');
    }

    function renderForYouTab() {
      const reviewed=(state.forYouItems||[]).map(review=>({review,product:state.products.find(item=>item.id===review.product_id)})).filter(entry=>entry.product);
      const entries=reviewed.length?reviewed:state.products.slice(-6).map(product=>({product,review:null}));
      return `<main class="main-workspace fyp-workspace">
        <header class="fyp-header"><div class="shop-wrap">
          <div class="fyp-headline"><h1>For You</h1><button class="shop-icon" aria-label="Refresh recommendations" onclick="loadForYou()"><i data-lucide="refresh-cw" class="w-5 h-5"></i></button></div>
          <label class="fyp-search"><i data-lucide="search" class="w-4 h-4"></i><input id="fyp-people-query" aria-label="Search people" type="search" maxlength="80" placeholder="Search people by name or @handle" oninput="searchPeople(this)" value="${escapeHtml(state.peopleQuery)}"></label>
          <div id="fyp-people" class="fyp-people" aria-live="polite">${renderPeopleResults()}</div>
        </div></header>
                  ${state.forYouError?`<p class="fyp-feed-status" role="alert">${escapeHtml(state.forYouError)}</p>`:''}
          <p class="fyp-feed-status">${state.forYouLoading?'Finding recommendations…':reviewed.length?'Recommended by your mutuals':'Discover products · Mutual reviews appear here once available'}</p>
        <div class="fyp-feed">
          ${entries.map(({review,product})=>`<article class="fyp-product">
            <div class="fyp-picture">${productPhoto(product)}</div>
            <div class="fyp-product-info"><div class="fyp-price">${formatPeso(product.price)}</div><h2>${escapeHtml(product.shortTitle)}</h2>
              ${review?`<p>★ ${Number(review.average_rating).toFixed(1)} · ${Number(review.review_count)} mutual ${Number(review.review_count)===1?'review':'reviews'}</p><blockquote>“${escapeHtml(review.review_excerpt)}”<cite>${escapeHtml(review.reviewer_name)} · PeerCircle</cite></blockquote>`:`<p>${escapeHtml(product.category)}</p>`}
              <button class="fyp-view" data-id="${escapeHtml(product.id)}" onclick="openProductDetail(this.dataset.id)">View product</button>
            </div>
          </article>`).join('')}
        </div>
      </main>`;
    }

    function renderProfileDetailsEditor() {
      const busy=state.profileDetailsBusy?'disabled':'';
      const data=state.profileDetailsDraft;
      return `<div class="overlay-backdrop"><form role="dialog" aria-modal="true" aria-labelledby="profile-details-title" class="responsive-modal-card theme-surface w-full rounded-t-2xl p-5 peer-sheet" onsubmit="saveProfileDetails(event)">
        <div class="shop-heading"><h2 id="profile-details-title">Edit profile</h2><button class="shop-icon" type="button" aria-label="Close profile editor" ${busy} onclick="state.profileDetailsDraft=null;render()">×</button></div>
        <label>Display name<input name="name" value="${escapeHtml(data.name)}" required minlength="2" maxlength="80" ${busy}></label>
        <label>Unique @handle<input name="handle" value="${escapeHtml(data.handle)}" placeholder="@yourname" required maxlength="25" autocapitalize="none" autocomplete="off" spellcheck="false" ${busy}></label>
        <p>Use 3 to 24 letters, numbers, or underscores. People can search for you by name or @handle.</p>
        ${state.profileDetailsError?`<p role="alert">${escapeHtml(state.profileDetailsError)}</p>`:''}
        <button class="account-submit" ${busy}>${busy?'Saving…':'Save profile'}</button>
      </form></div>`;
    }

    function openProfileDetailsEditor() {
      state.profileDetailsError='';
      state.profileDetailsDraft={name:state.accountProfile.name,handle:state.accountProfile.handle};
      render();
    }

    async function saveProfileDetails(event) {
      event.preventDefault();
      if(state.profileDetailsBusy) return;
      const form=new FormData(event.currentTarget);
      const revision=accountRevision;
      const name=String(form.get('name')).trim();
      const handle=String(form.get('handle')).trim();
      state.profileDetailsDraft={name,handle};
      state.profileDetailsBusy=true;
      state.profileDetailsError='';
      render();
      try {
        const {data,error}=await authClient.rpc('reviewsync_save_profile',{full_name:name,requested_handle:handle});
        if(revision!==accountRevision) return;
        if(error) throw error;
        Object.assign(state.accountProfile,{name,handle:data,initials:name.split(/\s+/).map(word=>word[0]).join('').slice(0,2).toUpperCase()});
        state.profileDetailsDraft=null;
        showToast('Profile updated.');
      } catch(error) {
        if(revision===accountRevision) state.profileDetailsError=error.code==='P0001'?error.message:connectionHelp(error,'Profile could not be saved.');
      } finally {
        if(revision===accountRevision) {
          state.profileDetailsBusy=false;
          render();
        }
      }
    }

    function profilePhoto(value) {
      return typeof value==='string' && value.length<=170000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(value) ? value : '';
    }

    async function chooseProfilePhoto(input) {
      const file=input.files?.[0] || null;
      const revision=accountRevision;
      state.profilePhotoFile=file;
      state.profilePhotoPreview='';
      state.profilePhotoError='';
      state.profilePhotoReading=Boolean(file);
      render();
      if(!file) return;
      try {
        if(file.size>20000000) throw Error('Choose a picture under 20 MB.');
        if(file.type && !file.type.startsWith('image/')) throw Error('Choose an image file.');
        const preview=await encodePhoto(file,360);
        if(revision===accountRevision && state.profilePhotoFile===file) state.profilePhotoPreview=preview;
      } catch(error) {
        if(revision===accountRevision && state.profilePhotoFile===file) state.profilePhotoError=error.message;
      } finally {
        if(revision===accountRevision && state.profilePhotoFile===file) {
          state.profilePhotoReading=false;
          render();
        }
      }
    }

    async function saveProfilePhoto(event,remove=false) {
      event.preventDefault();
      if(state.profilePhotoBusy || state.profilePhotoReading) return;
      const previous=state.profilePhoto;
      const revision=accountRevision;
      if(!remove && !state.profilePhotoPreview) {
        state.profilePhotoError ||= 'Choose a photo and wait for the preview before saving.';
        render();
        return;
      }
      state.profilePhotoBusy=true;
      state.profilePhotoError='';
      state.profilePhoto=remove?'':state.profilePhotoPreview;
      render();
      try {
        if(!await persistState()) throw Error(state.accountStorageError || 'Could not save your profile photo. Check your connection and tap Save photo again.');
        if(revision!==accountRevision) return;
        state.profilePhotoEditor=false;
        state.profilePhotoFile=null;
        state.profilePhotoPreview='';
        showToast(remove?'Profile photo removed.':'Profile photo updated.');
      } catch(error) {
        if(revision!==accountRevision) return;
        state.profilePhoto=previous;
        state.profilePhotoError=error.message;
      } finally {
        if(revision===accountRevision) {
          state.profilePhotoBusy=false;
          render();
        }
      }
    }

    function renderProfilePhotoEditor() {
      const disabled=state.profilePhotoBusy?'disabled':'';
      const photo=state.profilePhotoPreview || state.profilePhoto;
      return `<div class="overlay-backdrop">
        <form role="dialog" aria-modal="true" aria-labelledby="edit-profile-title" class="responsive-modal-card theme-surface w-full rounded-t-2xl p-5 peer-sheet profile-photo-editor" onsubmit="saveProfilePhoto(event)">
          <div class="shop-heading"><h2 id="edit-profile-title">Change profile photo</h2><button type="button" class="shop-icon" aria-label="Close photo editor" ${disabled} onclick="state.profilePhotoEditor=false;state.profilePhotoFile=null;state.profilePhotoPreview='';render()"><i data-lucide="x" class="w-5 h-5"></i></button></div>
          <label>Choose a photo<input id="profile-photo-input" name="photo" type="file" accept="image/*,.heic,.heif" ${disabled} onchange="chooseProfilePhoto(this)"></label>
          <p>Choose a picture up to 20 MB, then tap Save photo when the preview appears.</p>
          ${photo?`<img class="profile-photo-preview" src="${escapeHtml(photo)}" alt="Profile photo preview">`:''}
          <p id="profile-photo-selection" aria-live="polite">${state.profilePhotoFile?escapeHtml("Selected "+state.profilePhotoFile.name):""}</p>
          ${state.profilePhotoError?`<p role="alert">${escapeHtml(state.profilePhotoError)}</p>`:''}
          <button class="account-submit" ${disabled} ${state.profilePhotoReading?'disabled':''}>${state.profilePhotoBusy?'Saving…':state.profilePhotoReading?'Preparing photo…':'Save photo'}</button>
          ${state.profilePhoto?`<button type="button" class="profile-action mt-2" ${disabled} onclick="saveProfilePhoto(event,true)">Remove photo</button>`:''}
        </form>
      </div>`;
    }

    function renderProfileConnections() {
      const peers=state.connections||[];
      const lists=[
        {label:'Following',people:peers.filter(person=>person.status==='accepted' || (person.status==='following' && !person.incoming))},
        {label:'Followers',people:peers.filter(person=>person.status==='accepted' || (person.status==='following' && person.incoming))},
        {label:'Mutuals',people:peers.filter(person=>person.status==='accepted')}
      ];
      const active=lists.find(list=>list.label===state.profileConnectionList);
      return `<section class="profile-connections" aria-label="Profile connections">
        <div class="profile-counts">${lists.map(list=>`<button data-list="${list.label}" aria-expanded="${active===list}" onclick="state.profileConnectionList=state.profileConnectionList===this.dataset.list?'':this.dataset.list;render()"><strong>${list.people.length}</strong>${list.label}</button>`).join('')}</div>
        ${state.peerError?`<p class="theme-text-secondary text-xs mt-2">${escapeHtml(state.peerError)}</p>`:''}
        ${active?`<div class="profile-connection-list"><h3>${active.label}</h3>${active.people.length?active.people.map(person=>peerRow(person.name,person.status==='accepted'?'Mutual':person.incoming?'Follows you':'You follow them')).join(''):'<p class="theme-text-secondary">No people in this list yet.</p>'}</div>`:''}
      </section>`;
    }


    function renderProfileTab() {
      const profile = state.accountProfile;
      const savedItems = state.products.filter(product => state.wishlistIds.includes(product.id));
      const notedItems = state.products.filter(product => state.recommendations[product.id]?.length);
      const viewingOrders = state.profileSubTab === 'orders';
      const viewingNotes = state.profileSubTab === 'notes';
      const items = viewingNotes ? notedItems : savedItems;

      return `<main class="main-workspace">
        <header class="sticky top-0 z-20 theme-header border-b theme-border">
          <div class="shop-wrap shop-top"><h1 class="shop-brand">Profile</h1>
            <button class="profile-action" onclick="handleLogout()"><i data-lucide="log-out"></i> Log Out</button>
          </div>
        </header>
        <div class="shop-wrap">
          <section class="profile-identity">
            <div class="profile-avatar">${state.profilePhoto ? `<img src="${escapeHtml(state.profilePhoto)}" alt="Your profile photo">` : escapeHtml(profile.initials)}</div>
            <div class="min-w-0"><h2>${escapeHtml(profile.name)}</h2><p>${escapeHtml(profile.handle || "Choose your @handle")}</p></div>
          </section>
          ${renderProfileConnections()}
          <section class="profile-links" aria-label="Profile and shopping shortcuts">
            <button class="profile-action" onclick="openProfileDetailsEditor()"><i data-lucide="user"></i> Edit profile</button>
            <button class="profile-action" onclick="state.profilePhotoError='';state.profilePhotoFile=null;state.profilePhotoPreview='';state.profilePhotoReading=false;state.profilePhotoEditor=true;render()"><i data-lucide="camera"></i> Edit photo</button>
            <button id="profile-guide" class="profile-action" onclick="showTutorial(0,this)"><i data-lucide="circle-help"></i> How to use</button>
            <button class="profile-action" onclick="state.cartOpen=true;render()"><i data-lucide="shopping-cart"></i> Cart</button>
          </section>
          <div class="profile-tabs" aria-label="Shopping library">
            <button aria-pressed="${!viewingNotes && !viewingOrders}" onclick="state.profileSubTab='saved';render()"><i data-lucide="bookmark"></i> Saved</button>
            <button aria-pressed="${viewingOrders}" data-guide="orders-tab" onclick="state.profileSubTab='orders';render()"><i data-lucide="receipt-text"></i> Orders</button>
            <button aria-pressed="${viewingNotes}" onclick="state.profileSubTab='notes';render()"><i data-lucide="notebook-pen"></i> Product notes</button>
          </div>
          <section class="profile-library">
            ${viewingOrders ? renderOrders() : items.length ? items.map(product => `
              <article class="profile-item">
                <button class="profile-item-main" data-id="${escapeHtml(product.id)}" onclick="openProductDetail(this.dataset.id)">
                  <span class="shop-img">${productPhoto(product)}</span>
                  <span><strong>${escapeHtml(product.shortTitle)}</strong><small>${viewingNotes ? escapeHtml(state.recommendations[product.id][0].text) : formatPeso(product.price)}</small></span>
                </button>
                ${viewingNotes ? '' : `<button class="shop-icon" aria-label="Remove from saved" data-id="${escapeHtml(product.id)}" onclick="toggleWishlist(this.dataset.id)"><i data-lucide="bookmark-minus"></i></button>`}
              </article>`).join('') : `
              <div class="profile-empty"><i data-lucide="${viewingNotes ? 'notebook-pen' : 'bookmark'}"></i>
                <h2>${viewingNotes ? 'No product notes yet' : 'No saved items yet'}</h2>
                <p>${viewingNotes ? 'Add a private note from any product page.' : 'Use the bookmark on a product page to save it here.'}</p>
                <button class="profile-action" onclick="state.activeTab='shop';window.scrollTo(0,0);render()">Browse Shop</button>
              </div>`}
          </section>
        </div>
      </main>`;
    }


    function renderCart() {
      const rows = state.cartItems.map(item => ({item,product:state.products.find(product=>product.id===item.productId)})).filter(row=>row.product);
      const count = rows.reduce((total,{item})=>total+item.qty,0);
      const selected = rows.filter(({item})=>item.selected);
      const subtotal = selected.reduce((total,{item})=>total+item.unitPrice*item.qty,0);
      return `<div class="overlay-backdrop anim-fade-in" onclick="if(event.target===this){state.cartOpen=false;render()}">
        <section role="dialog" aria-modal="true" aria-labelledby="cart-title" class="responsive-modal-card polish-cart anim-slide-up">
          <header><button class="shop-icon" aria-label="Close cart" onclick="state.cartOpen=false;render()"><i data-lucide="chevron-left"></i></button><h2 id="cart-title">Shopping cart (${count})</h2></header>
          <div class="polish-cart-items">
            ${rows.length ? rows.map(({item,product})=>`<article class="polish-cart-row" data-id="${escapeHtml(item.productId)}" data-variant="${escapeHtml(item.variant)}">
              <input type="checkbox" aria-label="Select ${escapeHtml(product.shortTitle)}" ${item.selected?'checked':''} onchange="const row=this.closest('article');toggleCartItemSelected(row.dataset.id,row.dataset.variant)">
              <button class="shop-img" aria-label="Open ${escapeHtml(product.shortTitle)}" onclick="const row=this.closest('article');state.cartOpen=false;openProductDetail(row.dataset.id)">${productPhoto(product)}</button>
              <div class="polish-cart-info">
                <strong>${escapeHtml(product.shortTitle)}</strong><small>${escapeHtml(item.variant)}</small>
                <div class="polish-cart-line"><span class="shop-price">${formatPeso(item.unitPrice)}</span>
                  <div class="polish-stepper">
                    <button aria-label="Decrease quantity" onclick="const row=this.closest('article');updateCartQty(row.dataset.id,-1,row.dataset.variant)">−</button>
                    <span>${item.qty}</span>
                    <button aria-label="Increase quantity" onclick="const row=this.closest('article');updateCartQty(row.dataset.id,1,row.dataset.variant)">+</button>
                  </div>
                </div>
              </div>
            </article>`).join('') : '<div class="profile-empty"><i data-lucide="shopping-cart"></i><h2>Your cart is empty</h2><p>Items you add from Shop appear here.</p></div>'}
          </div>
          ${rows.length ? `<footer><div><label><input type="checkbox" ${selected.length===rows.length?'checked':''} onchange="toggleSelectAllCartItems()"> All</label><span>Subtotal <strong>${formatPeso(subtotal)}</strong></span></div><button class="account-submit" onclick="beginCheckout()" ${selected.length?'':'disabled'}>Checkout</button></footer>` : ''}
        </section>
      </div>`;
    }

    function renderNoteSheet() {
      const product = state.recommendModalProduct;
      return `<div class="overlay-backdrop anim-fade-in" onclick="if(event.target===this){state.recommendModalProduct=null;render()}">
        <form role="dialog" aria-modal="true" aria-labelledby="note-title" class="w-full responsive-modal-card theme-surface p-5 rounded-t-2xl space-y-4 anim-slide-up" onsubmit="handleSubmitRecommendation(event)">
          <div class="flex items-center justify-between"><h2 id="note-title" class="text-lg font-bold">Private product note</h2><button type="button" class="shop-icon" aria-label="Close note" onclick="state.recommendModalProduct=null;render()"><i data-lucide="x"></i></button></div>
          <p class="text-sm font-semibold">${escapeHtml(product.shortTitle)}</p>
          <div class="polish-stars" aria-label="Choose a rating">
            ${[1,2,3,4,5].map(rating=>`<button type="button" aria-label="${rating} star${rating===1?'':'s'}" aria-pressed="${rating===state.recommendRating}" onclick="state.recommendRating=${rating};render()"><i data-lucide="star" class="${rating<=state.recommendRating?'fill-amber-400 text-amber-500':'theme-text-muted'}"></i></button>`).join('')}
          </div>
          <label class="block text-sm font-semibold">Note<textarea class="block w-full theme-input rounded-lg p-3 mt-1" rows="4" required maxlength="600" oninput="state.recommendNote=this.value">${escapeHtml(state.recommendNote)}</textarea></label>
          <button type="submit" class="account-submit">Save private note</button>
        </form>
      </div>`;
    }


    function renderModalsAndDrawers() {
      let html = '';

      if (state.recommendModalProduct) html += renderNoteSheet();

      if (state.activeTab === 'shop' && state.peerCircleOpen) html += renderPeerCircleOverlay();
      if (state.addFriendModalOpen || state.shareProductId) html += renderPeerSheet();
      if (state.cartOpen) html += renderCart();
      if (state.checkoutOpen) html += renderCheckout();
      if (state.reviewEditor) html += renderReviewEditor();
      if (state.profilePhotoEditor) html += renderProfilePhotoEditor();
      if (state.profileDetailsDraft) html += renderProfileDetailsEditor();

      return html;
    }

    function renderBottomNav() {
      const tabs = [['foryou','play','For You'],['shop','shopping-bag','Shop'],['inbox','message-square','Inbox'],['profile','user','Profile']];
      return `<nav ${state.peerCircleOpen?'inert':''} aria-label="Main navigation" class="shop-nav mobile-bottom-nav fixed bottom-0 inset-x-0 z-30 theme-header border-t theme-border px-2 py-1.5 items-center justify-around">
        ${tabs.map(([id,icon,label])=>`<button onclick="state.activeTab='${id}';state.selectedProductId=null;window.scrollTo(0,0);render();if(state.activeTab==='foryou')void loadForYou();else if(['inbox','profile'].includes(state.activeTab))void refreshPeerCircle()" ${state.activeTab===id?'aria-current="page"':''} class="flex flex-col items-center justify-center gap-1 ${state.activeTab===id?'theme-text-primary':'theme-text-muted'}"><i data-lucide="${icon}" class="w-5 h-5"></i><span class="text-[10px] font-semibold">${label}</span></button>`).join('')}
      </nav>`;
    }


    function render() {
      const container = document.getElementById('app-viewport');
      if (!container) return;

      let html = '';

      if (state.toastMessage) {
        html += `
          <div class="fixed top-4 left-1/2 -translate-x-1/2 z-[60] max-w-md w-[90%] bg-[#161823] text-white px-4 py-2.5 rounded-full shadow-2xl flex items-center justify-center gap-2 text-xs font-bold anim-fade-in">
            <i data-lucide="check-circle-2" class="w-4 h-4 text-[#10B981] shrink-0"></i>
            <span class="truncate">${escapeHtml(state.toastMessage)}</span>
          </div>
        `;
      }

      if (!state.accountProfile) {
        html += renderAuthScreen();
      } else {
        html += `<div class="app-layout-row" ${state.peerCircleOpen?'inert':''}>`;
        html += renderDesktopSidebar();

        if (state.activeTab === 'shop') html += renderShopTab();
        else if (state.activeTab === 'foryou') html += renderForYouTab();
        else if (state.activeTab === 'inbox') html += renderInboxTab();
        else if (state.activeTab === 'profile') html += renderProfileTab();

        html += `</div>`;

        if (state.selectedProductId) html += renderProductDetailModal();
        html += renderModalsAndDrawers();
        html += renderBottomNav();
      }
      html += renderTutorial();

      const focused = document.activeElement;
      const editingSearch = ['shop-search','circle-search','fyp-people-query'].includes(focused?.id);
      const feedScroll=container.querySelector('.fyp-feed')?.scrollTop || 0;
      const selection = editingSearch ? [focused.selectionStart, focused.selectionEnd] : null;
      const previousPdp = container.querySelector('[data-product-scroll]');
      const pdpScroll = previousPdp?.dataset.productScroll === state.selectedProductId ? previousPdp.scrollTop : 0;
      const railScroll = container.querySelector('.shop-rail')?.scrollLeft || 0;
      const categoryScroll = container.querySelector('.shop-cats')?.scrollLeft || 0;
      container.innerHTML = html;
      const feed=container.querySelector(".fyp-feed");
      if(feed) feed.scrollTop=feedScroll;
      const search = editingSearch ? document.getElementById(focused.id) : null;
      if (editingSearch && search && !state.selectedProductId && !state.cartOpen) {
        search.focus({preventScroll:true});
        search.setSelectionRange(...selection);
      }
      const pdp = container.querySelector('[data-product-scroll]');
      if (pdp) pdp.scrollTop = pdpScroll;
      const rail = container.querySelector('.shop-rail');
      if (rail) rail.scrollLeft = railScroll;
      const categories = container.querySelector('.shop-cats');
      if (categories) categories.scrollLeft = categoryScroll;
      if (window.lucide) window.lucide.createIcons();
      placeTutorial();
    }

    window.addEventListener('focus',()=>{if(tutorialStep<0 && !state.profilePhotoEditor && ['inbox','profile'].includes(state.activeTab)) void refreshPeerCircle();});

    window.setInterval(()=>{if(!document.hidden && tutorialStep<0 && state.activeTab==="inbox" && state.chatPeer) void refreshChatThread();},8000);

    window.addEventListener('keydown',event=>{
      if(event.key!=='Escape'||tutorialStep>=0||!state.peerCircleOpen) return;
      if(state.addFriendModalOpen) {if(!state.peerBusy){state.addFriendModalOpen=false;render();}}
      else closePeerCircle();
    });

    window.addEventListener('DOMContentLoaded', () => {
      resetPrivateState();
      render();
      void initializeAccount();
    });
