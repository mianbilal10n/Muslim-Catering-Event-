// ============================================================================
// SINGLE SOURCE OF TRUTH — BUSINESS & MEDIA CONFIGURATION
// Edit business details, image URLs, menus, packages, placeholders, and copy here.
// ============================================================================

export type Language = 'en' | 'ur';

export interface BilingualText {
  en: string;
  ur: string;
}

export interface MediaAsset {
  id: string;
  url: string;
  alt: BilingualText;
}

/**
 * MEDIA_CONFIG
 * All photography URLs live here in one place so you can easily replace them
 * with real event photos from your Karachi shoots.
 */
export const MEDIA_CONFIG: Record<
  'heroStage' | 'biryaniFeast' | 'liveBbq' | 'mehndiDecor' | 'walimaTable' | 'entranceArch',
  MediaAsset
> = {
  heroStage: {
    id: 'hero-stage',
    url: '/src/assets/images/hero_royal_stage_1796574914917.jpg',
    alt: {
      en: 'Grand Mughal-inspired wedding stage with ivory silk drapery, burgundy roses, and crystal chandeliers',
      ur: 'شاہی مغل طرز کا ویڈنگ اسٹیج، سفید ریشمی پردے، گہرے سرخ گلاب اور کرسٹل فانوس',
    },
  },
  biryaniFeast: {
    id: 'biryani-feast',
    url: '/src/assets/images/catering_biryani_feast_1796574916401.jpg',
    alt: {
      en: 'Aromatic saffron mutton biryani served in hammered brass handi with candlelight',
      ur: 'پیتل کی دیگ میں زعفرانی مٹن بریانی اور روایتی پاکستانی دعوت کا اہتمام',
    },
  },
  liveBbq: {
    id: 'live-bbq',
    url: '/src/assets/images/live_bbq_charcoal_1796574916261.jpg',
    alt: {
      en: 'Live charcoal BBQ station grilling seekh kababs and malai boti for wedding guests',
      ur: 'کوئلوں پر لائیو بی بی کیو اسٹیشن، گرما گرم سیخ کباب اور ملائی بوٹی',
    },
  },
  mehndiDecor: {
    id: 'mehndi-decor',
    url: '/src/assets/images/mehndi_dholki_decor_1796574916663.jpg',
    alt: {
      en: 'Festive Mehndi and Dholki lounge with marigold garlands, brass lanterns, and fairy lights',
      ur: 'مہندی اور ڈھولکی کی رنگین سجاوٹ، گیندے کے پھول اور پیتل کے فانوس',
    },
  },
  walimaTable: {
    id: 'walima-table',
    url: '/src/assets/images/walima_table_setting_1796574917301.jpg',
    alt: {
      en: 'Walima reception banquet table with white orchids, gold charger plates, and taper candles',
      ur: 'ولیمہ استقبالیہ کی میز، سفید پھول، سنہری پلیٹیں اور شمعوں کی روشنی',
    },
  },
  entranceArch: {
    id: 'entrance-arch',
    url: '/src/assets/images/entrance_lighting_chandelier_1796574916704.jpg',
    alt: {
      en: 'Illuminated Mughal entrance walkway lined with jasmine, blush roses, and chandeliers',
      ur: 'موتیا اور گلابوں سے سجی شاہی داخلی گزرگاہ اور روشنیوں کا جھومر',
    },
  },
};

export interface ServiceItem {
  id: string;
  index: string;
  title: BilingualText;
  kicker: BilingualText;
  description: BilingualText;
  image: MediaAsset;
  whatsappContext: string;
  spanClass: string;
}

export interface DishItem {
  id: string;
  name: BilingualText;
  urduScript: string;
  description: BilingualText;
  priceLabel: BilingualText;
}

export type MenuCategoryKey = 'bbq' | 'biryani' | 'karahi' | 'desserts' | 'hitea';

export interface MenuCategory {
  key: MenuCategoryKey;
  label: BilingualText;
  subtitle: BilingualText;
  items: DishItem[];
}

export interface PackageTier {
  id: string;
  name: BilingualText;
  subtitle: BilingualText;
  highlighted?: boolean;
  highlightNote?: BilingualText;
  priceNote: BilingualText;
  features: BilingualText[];
  whatsappContext: string;
}

export type GalleryFilterKey = 'all' | 'stage' | 'entrance' | 'table' | 'lighting';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryFilterKey, 'all'>;
  categoryLabel: BilingualText;
  title: BilingualText;
  caption: BilingualText;
  image: MediaAsset;
  aspectClass: string;
}

export interface TestimonialSlot {
  id: string;
  quote: BilingualText;
  clientName: BilingualText;
  eventDetail: BilingualText;
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface EditableStat {
  id: string;
  /** Keep null until owner enters a verified number; renders clearly marked placeholder otherwise */
  verifiedCount: number | null;
  suffix?: string;
  label: BilingualText;
  placeholderNote: BilingualText;
}

export const BUSINESS_CONFIG = {
  name: 'Muslim Caterers & Decorators Services',
  shortName: 'Muslim Caterers',
  taglineUrdu: 'جہاں ہر دعوت ایک یادگار جشن بن جائے',
  address: 'W52V+MCQ, Liaquat Ali Khan Rd, Model Colony, Malir Cantonment, Karachi 75080',
  addressShort: 'Model Colony, Malir Cantonment, Karachi',
  phoneDisplay: '0346 2727982',
  phoneHref: 'tel:+923462727982',
  landlineDisplay: '(021) 34400719',
  landlineHref: 'tel:+922134400719',
  whatsappNumber: '923462727982',
  whatsappBaseUrl: 'https://wa.me/923462727982',
  hoursPlaceholder: {
    en: '[Edit Opening Hours — e.g., Daily 10:00 AM – 10:00 PM]',
    ur: '[اوقاتِ کار شامل کریں — مثلاً روزانہ صبح 10 بجے تا رات 10 بجے]',
  },
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=W52V%2BMCQ,+Liaquat+Ali+Khan+Rd,+Model+Colony,+Malir+Cantonment,+Karachi+75080&output=embed',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=W52V%2BMCQ,+Liaquat+Ali+Khan+Rd,+Model+Colony,+Malir+Cantonment,+Karachi+75080',

  // Editable counter placeholders — NO invented statistics.
  // Replace `verifiedCount: null` with a real verified integer when ready.
  editableStats: [
    {
      id: 'events-placeholder',
      verifiedCount: null,
      suffix: '+',
      label: {
        en: 'Celebrations Hosted',
        ur: 'تقریبات کا اہتمام',
      },
      placeholderNote: {
        en: '[Add verified count]',
        ur: '[تعداد درج کریں]',
      },
    },
    {
      id: 'dishes-placeholder',
      verifiedCount: null,
      suffix: '+',
      label: {
        en: 'Signature Dawat Dishes',
        ur: 'روایتی پکوان',
      },
      placeholderNote: {
        en: '[Add menu count]',
        ur: '[پکوان کی تعداد درج کریں]',
      },
    },
    {
      id: 'areas-placeholder',
      verifiedCount: null,
      suffix: '',
      label: {
        en: 'Karachi Venues Covered',
        ur: 'کراچی کے ہالز اور لانز',
      },
      placeholderNote: {
        en: '[Add venue count]',
        ur: '[مقامات کی تعداد درج کریں]',
      },
    },
  ] as EditableStat[],

  trustPillars: [
    {
      id: 'halal',
      title: { en: 'Halal-Friendly Kitchen', ur: 'حلال اور پاکیزہ کچن' },
      note: {
        en: 'Prepared with verified halal ingredients and hygienic standards',
        ur: 'مکمل حلال اجزاء اور صفائی کے اعلیٰ معیار کے مطابق تیاری',
      },
    },
    {
      id: 'fresh',
      title: { en: 'Fresh Daily Preparation', ur: 'روزانہ تازہ پکوان' },
      note: {
        en: 'Every deg, handi, and live grill station is cooked fresh for your dawat',
        ur: 'ہر دیگ، ہانڈی اور باربی کیو آپ کی تقریب کے دن تازہ تیار کیا جاتا ہے',
      },
    },
    {
      id: 'full-service',
      title: { en: 'Full-Service Setup & Cleanup', ur: 'مکمل سیٹ اپ اور صفائی' },
      note: {
        en: 'From floral staging and crockery to post-event clearance',
        ur: 'اسٹیج کی سجاوٹ، کراکری اور تقریب کے بعد مکمل صفائی تک کی ذمہ داری',
      },
    },
    {
      id: 'karachi',
      title: { en: 'Serving All Karachi', ur: 'پورے کراچی میں خدمات' },
      note: {
        en: 'Based in Model Colony, serving Malir Cantt, DHA, Clifton, and citywide',
        ur: 'ماڈل کالونی و ملیر کینٹ سے ڈی ایچ اے، کلفٹن اور پورے کراچی تک',
      },
    },
  ],

  services: [
    {
      id: 'wedding-catering',
      index: '01',
      title: { en: 'Wedding & Baraat Catering', ur: 'شادی اور بارات کی کیٹرنگ' },
      kicker: { en: 'Bespoke Dawat', ur: 'شاہی دعوت' },
      description: {
        en: 'Slow-cooked saffron biryanis, charcoal live grills, and uniformed hospitality tailored to your Baraat guest list.',
        ur: 'زعفرانی بریانی، لائیو باربی کیو اور بارات کے مہمانوں کے لیے باوقار میزبانی کا مکمل اہتمام۔',
      },
      image: MEDIA_CONFIG.biryaniFeast,
      whatsappContext: 'Wedding and Baraat Catering',
      spanClass: 'lg:col-span-7',
    },
    {
      id: 'walima-receptions',
      index: '02',
      title: { en: 'Walima Receptions', ur: 'ولیمہ استقبالیہ' },
      kicker: { en: 'Refined Banquets', ur: 'پروقار ضیافت' },
      description: {
        en: 'Graceful ivory and champagne table styling paired with delicate Mughlai handis and formal sit-down or buffet service.',
        ur: 'نفیس دسترخوان، سفید و سنہری میز سجاوٹ اور روایتی مغلئی ہانڈی کے ساتھ شاندار ولیمہ۔',
      },
      image: MEDIA_CONFIG.walimaTable,
      whatsappContext: 'Walima Reception Catering & Decor',
      spanClass: 'lg:col-span-5',
    },
    {
      id: 'mehndi-dholki',
      index: '03',
      title: { en: 'Mehndi & Dholki Nights', ur: 'مہندی اور ڈھولکی کی راتیں' },
      kicker: { en: 'Festive Lounges', ur: 'رنگا رنگ محفل' },
      description: {
        en: 'Marigold garlands, diwan floor seating, brass lanterns, and live chaat, tandoor, and Kashmiri chai stations.',
        ur: 'گیندے کے پھول، دیوان نشستیں، پیتل کے فانوس اور لائیو چاٹ و کشمیری چائے اسٹیشن۔',
      },
      image: MEDIA_CONFIG.mehndiDecor,
      whatsappContext: 'Mehndi and Dholki Setup',
      spanClass: 'lg:col-span-5',
    },
    {
      id: 'stage-floral',
      index: '04',
      title: { en: 'Stage, Mandap & Floral Decor', ur: 'اسٹیج، منڈپ اور پھولوں کی سجاوٹ' },
      kicker: { en: 'Custom Architecture', ur: 'نفیس آرائش' },
      description: {
        en: 'Mughal-inspired arched backdrops, fresh rose and jasmine arrangements, and custom bridal seating.',
        ur: 'مغل طرز کے محرابی اسٹیج، تازہ گلاب و موتیا کے گجرے اور دلہن کے لیے خاص نشست۔',
      },
      image: MEDIA_CONFIG.heroStage,
      whatsappContext: 'Stage and Floral Decor',
      spanClass: 'lg:col-span-7',
    },
    {
      id: 'lighting-sound',
      index: '05',
      title: { en: 'Lighting, Chandeliers & Sound', ur: 'لائٹنگ، فانوس اور ساؤنڈ سسٹم' },
      kicker: { en: 'Atmospheric Glow', ur: 'سحر انگیز روشنیاں' },
      description: {
        en: 'Crystal chandeliers, warm fairy-light canopies, architectural uplighting, and balanced acoustic coverage.',
        ur: 'کرسٹل فانوس، فیری لائٹس کی چھت، وارم اسپاٹ لائٹنگ اور معیاری ساؤنڈ سسٹم۔',
      },
      image: MEDIA_CONFIG.entranceArch,
      whatsappContext: 'Lighting and Sound Setup',
      spanClass: 'lg:col-span-6',
    },
    {
      id: 'corporate-family',
      index: '06',
      title: { en: 'Corporate, Engagement, Milad & Family Events', ur: 'کارپوریٹ، منگنی، میلاد اور خاندانی تقریبات' },
      kicker: { en: 'Every Milestone', ur: 'ہر خاص موقع' },
      description: {
        en: 'Dedicated catering and serene decor for engagements, birthdays, Milad-un-Nabi gatherings, and corporate dinners.',
        ur: 'منگنی، سالگرہ، محفلِ میلاد اور کارپوریٹ عشائیوں کے لیے باوقار انتظامات اور ذائقہ دار کھانا۔',
      },
      image: MEDIA_CONFIG.liveBbq,
      whatsappContext: 'Corporate or Family Event',
      spanClass: 'lg:col-span-6',
    },
  ] as ServiceItem[],

  menuCategories: [
    {
      key: 'bbq',
      label: { en: 'Live Charcoal BBQ', ur: 'لائیو باربی کیو' },
      subtitle: {
        en: 'Grilled fresh over glowing embers right at your venue.',
        ur: 'آپ کی تقریب میں کوئلوں پر تازہ تیار کردہ۔',
      },
      items: [
        {
          id: 'seekh-kabab',
          name: { en: 'Reshmi Beef & Mutton Seekh Kabab', ur: 'ریشمی بیف و مٹن سیخ کباب' },
          urduScript: 'ریشمی سیخ کباب',
          description: {
            en: 'Hand-minced spiced skewers charred over live coals, finished with fresh coriander and butter.',
            ur: 'تازہ مصالحوں اور مکھن کے ساتھ کوئلوں پر سینکے گئے نرم سیخ کباب۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
        {
          id: 'malai-boti',
          name: { en: 'Chicken Malai Boti', ur: 'چکن ملائی بوٹی' },
          urduScript: 'چکن ملائی بوٹی',
          description: {
            en: 'Velvety cream, green chili, and white pepper marinade grilled until tender and smoky.',
            ur: 'کریم، سبز مرچ اور سفید مرچ میں میرینیٹ کی گئی نرم ملائی بوٹی۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
        {
          id: 'tikka-bihari',
          name: { en: 'Karachi Bihari Boti & Tikka', ur: 'کراچی بہاری بوٹی اور تکہ' },
          urduScript: 'بہاری بوٹی',
          description: {
            en: 'Traditional fried-onion and mustard-oil spice crust, served with tamarind chutney and parathas.',
            ur: 'تلی پیاز اور روایتی مصالحوں سے تیار بہاری بوٹی، املی کی چٹنی اور پراٹھوں کے ساتھ۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
        {
          id: 'gola-kabab',
          name: { en: 'Sizzling Gola Kabab', ur: 'سزلنگ گولا کباب' },
          urduScript: 'گولا کباب',
          description: {
            en: 'Smoked minced beef medallions basted with clarified butter and plated on warm copper.',
            ur: 'دیسی گھی اور کوئلے کے دھوئیں سے مہکتے ہوئے ذائقہ دار گولا کباب۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
      ],
    },
    {
      key: 'biryani',
      label: { en: 'Biryani & Pulao', ur: 'بریانی اور پلاؤ' },
      subtitle: {
        en: 'Long-grain basmati layered in traditional copper and brass degs.',
        ur: 'روایتی دیگوں میں باسمتی چاول اور خالص مصالحوں کا امتزاج۔',
      },
      items: [
        {
          id: 'sindhi-biryani',
          name: { en: 'Karachi Special Mutton Biryani', ur: 'کراچی اسپیشل مٹن بریانی' },
          urduScript: 'مٹن بریانی',
          description: {
            en: 'Aged basmati, tender mutton cuts, dried plums, caramelized onions, and pure saffron steam.',
            ur: 'باسمتی چاول، نرم مٹن، آلو بخارہ اور زعفران کی خوشبو سے بھرپور روایتی بریانی۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
        {
          id: 'zafrani-pulao',
          name: { en: 'Shahi Yakhni Mutton Pulao', ur: 'شاہی یخنی مٹن پلاؤ' },
          urduScript: 'یخنی پلاؤ',
          description: {
            en: 'Slow-simmered bone broth infused with whole garam masala, ideal for formal Walima banquets.',
            ur: 'ہلکی آنچ پر تیار یخنی اور ثابت گرم مصالحوں سے مزین شاہی پلاؤ۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
        {
          id: 'chicken-tikka-biryani',
          name: { en: 'Smoked Chicken Tikka Biryani', ur: 'اسموکڈ چکن تکہ بریانی' },
          urduScript: 'چکن تکہ بریانی',
          description: {
            en: 'Char-grilled chicken quarters folded into spiced biryani rice with mint and kewra essence.',
            ur: 'کوئلوں پر بنے تکے، پودینے اور کیوڑے کی مہک کے ساتھ خاص بریانی۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
        {
          id: 'kabuli-pulao',
          name: { en: 'Dry-Fruit Zafrani Pulao', ur: 'زعفرانی میوہ پلاؤ' },
          urduScript: 'زعفرانی پلاؤ',
          description: {
            en: 'Delicate saffron rice crowned with toasted almonds, golden raisins, and julienned carrots.',
            ur: 'بادام، کشمش اور زعفران سے سجا ہوا خوشبودار شاہی پلاؤ۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
      ],
    },
    {
      key: 'karahi',
      label: { en: 'Karahi & Handi', ur: 'کڑاہی اور ہانڈی' },
      subtitle: {
        en: 'Rich gravies prepared to order in traditional woks and clay pots.',
        ur: 'خالص مصالحوں، مکھن اور تازہ گوشت سے تیار روایتی سالن۔',
      },
      items: [
        {
          id: 'mutton-karahi',
          name: { en: 'Mutton Shinwari & Peshawari Karahi', ur: 'مٹن شنواری و پشاوری کڑاہی' },
          urduScript: 'مٹن کڑاہی',
          description: {
            en: 'Vine-ripened tomatoes, crushed black pepper, ginger juliennes, and green chilies cooked over high flame.',
            ur: 'تازہ ٹماٹر، کالی مرچ، ادرک اور سبز مرچ کے ساتھ تیز آنچ پر تیار کڑاہی۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
        {
          id: 'makhni-handi',
          name: { en: 'Chicken Makhni Mughlai Handi', ur: 'چکن مکھنی مغلئی ہانڈی' },
          urduScript: 'مغلئی ہانڈی',
          description: {
            en: 'Boneless chicken simmered in cashew, roasted almond, and velvety butter-cream gravy.',
            ur: 'کاجو، بادام اور مکھن کی کریم میں پکی ہوئی نرم و ملائم مغلئی ہانڈی۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
        {
          id: 'badami-qorma',
          name: { en: 'Dawat-e-Khas Badami Qorma', ur: 'دعوتِ خاص بادامی قورمہ' },
          urduScript: 'بادامی قورمہ',
          description: {
            en: 'Karachi wedding classic slow-braised with browned onions, cardamom, yogurt, and blanched almonds.',
            ur: 'تلی پیاز، الائچی، دہی اور بادام کے ساتھ روایتی شادیوں کا خاص قورمہ۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
        {
          id: 'nalli-nihari',
          name: { en: 'Overnight Slow-Cooked Beef Nihari', ur: 'اسپیشل بیف نہاری' },
          urduScript: 'بیف نہاری',
          description: {
            en: 'Marrow-rich shank simmered gently with aromatic spices, served with fresh ginger and lime.',
            ur: 'نرم ہڈی والے گوشت کی خوشبودار نہاری، ادرک اور لیموں کے لوازمات کے ساتھ۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
      ],
    },
    {
      key: 'desserts',
      label: { en: 'Desserts & Mithai', ur: 'میٹھے اور شیرینی' },
      subtitle: {
        en: 'Royal South Asian sweets to close every dawat on a graceful note.',
        ur: 'ہر تقریب کے اختتام کو یادگار بنانے والے روایتی میٹھے۔',
      },
      items: [
        {
          id: 'shahi-tukray',
          name: { en: 'Zafrani Shahi Tukray', ur: 'زعفرانی شاہی ٹکڑے' },
          urduScript: 'شاہی ٹکڑے',
          description: {
            en: 'Ghee-toasted brioche soaked in saffron rabri, finished with pistachios and edible silver leaf.',
            ur: 'گاڑھی زعفرانی ربڑی، پستے اور چاندی کے ورق سے سجے شاہی ٹکڑے۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
        {
          id: 'rabri-kheer',
          name: { en: 'Matka Zafrani Kheer', ur: 'مٹکا زعفرانی کھیر' },
          urduScript: 'مٹکا کھیر',
          description: {
            en: 'Slow-reduced milk and crushed basmati rice chilled in earthen bowls with rose petals.',
            ur: 'مٹی کے پیالوں میں گلاب کی پتیوں اور بادام پستے سے سجی ٹھنڈی کھیر۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
        {
          id: 'gulab-jamun',
          name: { en: 'Warm Khoya Gulab Jamun', ur: 'گرما گرم کھویا گلاب جامن' },
          urduScript: 'گلاب جامن',
          description: {
            en: 'Melt-in-the-mouth khoya dumplings served warm in cardamom and rosewater syrup.',
            ur: 'الائچی اور عرقِ گلاب کے شیرے میں ڈوبے گرما گرم خالص کھوئے کے گلاب جامن۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
        {
          id: 'gajar-halwa',
          name: { en: 'Seasonal Desi Ghee Halwa', ur: 'دیسی گھی گاجر و اخروٹ حلوہ' },
          urduScript: 'دیسی گھی حلوہ',
          description: {
            en: 'Rich winter halwa slow-cooked with pure khoya, roasted cashews, and crushed walnuts.',
            ur: 'خالص کھوئے، کاجو اور اخروٹ کے ساتھ دیسی گھی میں بھنا ہوا لذیذ حلوہ۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
      ],
    },
    {
      key: 'hitea',
      label: { en: 'Hi-Tea & Live Stations', ur: 'ہائی ٹی اور لائیو اسٹیشنز' },
      subtitle: {
        en: 'Curated afternoon platters, Mehndi chaat counters, and artisanal teas.',
        ur: 'منگنی، ڈھولکی اور کارپوریٹ ایونٹس کے لیے ہائی ٹی اور چائے کا اہتمام۔',
      },
      items: [
        {
          id: 'kashmiri-chai',
          name: { en: 'Live Kashmiri Pink Chai & Peshawari Qahwa', ur: 'لائیو کشمیری چائے اور قہوہ' },
          urduScript: 'کشمیری چائے',
          description: {
            en: 'Copper samovar service topped with crushed pistachios, almonds, and fresh clotted cream.',
            ur: 'پیتل کے سماوار میں پستے بادام اور بالائی کے ساتھ گرم کشمیری گلابی چائے۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
        {
          id: 'chaat-station',
          name: { en: 'Karachi Live Chaat & Gol Gappay Bar', ur: 'لائیو چاٹ اور گول گپے اسٹیشن' },
          urduScript: 'لائیو چاٹ اسٹیشن',
          description: {
            en: 'Crispy puris, spiced tamarind water, dahi baray, and chana chaat assembled fresh.',
            ur: 'تازہ پاپڑی، املی کا پانی، دہی بڑے اور چنا چاٹ کا لائیو کاؤنٹر۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
        {
          id: 'savoury-hitea',
          name: { en: 'Club Sandwiches, Patties & Spring Rolls', ur: 'ہائی ٹی سنیکس اور سینڈوچز' },
          urduScript: 'ہائی ٹی سنیکس',
          description: {
            en: 'Layered chicken clubs, flaky puff-pastry patties, and crisp vegetable rolls for receptions.',
            ur: 'چکن کلب سینڈوچ، پیٹیز اور کرسپی رولز کی خوبصورت پیشکش۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
        {
          id: 'live-jalebi',
          name: { en: 'Hot Live Jalebi & Rabri', ur: 'لائیو گرما گرم جلیبی اور ربڑی' },
          urduScript: 'جلیبی ربڑی',
          description: {
            en: 'Crisp golden spirals fried live before guests and paired with chilled sweetened milk rabri.',
            ur: 'مہمانوں کے سامنے تلی جانے والی خستہ جلیبی اور ٹھنڈی ربڑی۔',
          },
          priceLabel: { en: 'Per head price on request', ur: 'فی کس قیمت واٹس ایپ پر معلوم کریں' },
        },
      ],
    },
  ] as MenuCategory[],

  packages: [
    {
      id: 'intimate',
      name: { en: 'Intimate Gathering', ur: 'خاندانی تقریب پیکیج' },
      subtitle: {
        en: 'Tailored for home dholkis, engagements, nikah ceremonies, and Milad events.',
        ur: 'گھریلو ڈھولکی، منگنی، نکاح اور محفلِ میلاد کے لیے بہترین انتخاب۔',
      },
      priceNote: { en: 'Custom quote on WhatsApp', ur: 'واٹس ایپ پر حسبِ ضرورت قیمت' },
      features: [
        { en: '[Editable] Select signature main dish & rice course', ur: '[قابلِ ترمیم] پسندیدہ مین ڈش اور بریانی یا پلاؤ' },
        { en: '[Editable] One classic dessert & traditional beverages', ur: '[قابلِ ترمیم] ایک روایتی میٹھا اور مشروبات' },
        { en: '[Editable] Intimate floral backdrop & warm fairy lighting', ur: '[قابلِ ترمیم] نفیس پھولوں کا بیک ڈراپ اور لائٹنگ' },
        { en: '[Editable] Clean crockery, chafing dishes & service staff', ur: '[قابلِ ترمیم] صاف کراکری، شیفنگ ڈشز اور ویٹرز' },
      ],
      whatsappContext: 'Intimate Gathering Package',
    },
    {
      id: 'classic',
      name: { en: 'Classic Celebration', ur: 'کلاسک ویڈنگ پیکیج' },
      subtitle: {
        en: 'Balanced full-course catering and stage artistry for Mehndi, Baraat, or Walima.',
        ur: 'مہندی، بارات اور ولیمہ کے لیے مکمل کھانے اور اسٹیج کی سجاوٹ کا متوازن پیکیج۔',
      },
      highlighted: true,
      highlightNote: { en: 'Signature Choice', ur: 'سب سے زیادہ پسندیدہ' },
      priceNote: { en: 'Custom quote on WhatsApp', ur: 'واٹس ایپ پر حسبِ ضرورت قیمت' },
      features: [
        { en: '[Editable] Multi-course menu: Live BBQ, Biryani & Karahi/Handi', ur: '[قابلِ ترمیم] مکمل مینیو: لائیو بی بی کیو، بریانی اور کڑاہی' },
        { en: '[Editable] Dual dessert selection, raita, fresh naan & salad bar', ur: '[قابلِ ترمیم] دو میٹھے، تازہ نان، رائتہ اور سلاد بار' },
        { en: '[Editable] Custom floral wedding stage & bridal seating', ur: '[قابلِ ترمیم] پھولوں سے سجا ویڈنگ اسٹیج اور صوفہ' },
        { en: '[Editable] Table centerpieces, walkway decor & ambient lighting', ur: '[قابلِ ترمیم] میزوں کی سجاوٹ، واک وے اور لائٹنگ' },
        { en: '[Editable] Dedicated uniformed hospitality & cleanup crew', ur: '[قابلِ ترمیم] تربیت یافتہ یونیفارم اسٹاف اور مکمل صفائی' },
      ],
      whatsappContext: 'Classic Celebration Package',
    },
    {
      id: 'royal',
      name: { en: 'Royal Grandeur', ur: 'شاہی گرینڈ پیکیج' },
      subtitle: {
        en: 'End-to-end luxury culinary stations and grand Mughal architectural staging.',
        ur: 'بڑے پیمانے کی شاہی شادیوں کے لیے مکمل لائیو اسٹیشنز اور عالیشان مغل اسٹیج۔',
      },
      priceNote: { en: 'Custom quote on WhatsApp', ur: 'واٹس ایپ پر حسبِ ضرورت قیمت' },
      features: [
        { en: '[Editable] Expansive royal dawat + live BBQ, chaat & chai bars', ur: '[قابلِ ترمیم] شاہی دعوت مع لائیو بی بی کیو، چاٹ اور چائے اسٹیشن' },
        { en: '[Editable] Bespoke Mughal arched stage, mandap & fresh floral canopy', ur: '[قابلِ ترمیم] عالیشان مغل محرابی اسٹیج اور تازہ پھولوں کی چھت' },
        { en: '[Editable] Crystal chandeliers, grand entrance walkway & uplighting', ur: '[قابلِ ترمیم] کرسٹل فانوس، داخلی گزرگاہ اور خاص روشنیوں کا نظام' },
        { en: '[Editable] Luxury charger plates, brassware & VIP guest service', ur: '[قابلِ ترمیم] وی آئی پی ٹیبل سیٹنگ، پیتل کے برتن اور خاص میزبانی' },
        { en: '[Editable] On-site event supervisor & female serving staff option', ur: '[قابلِ ترمیم] موقع پر سپروائزر اور خواتین ویٹرز کی سہولت' },
      ],
      whatsappContext: 'Royal Grandeur Package',
    },
  ] as PackageTier[],

  galleryItems: [
    {
      id: 'gal-stage-1',
      category: 'stage',
      categoryLabel: { en: 'Stage', ur: 'اسٹیج' },
      title: { en: 'Mughal Arch Ivory & Burgundy Stage', ur: 'مغل محرابی سفید و سرخ اسٹیج' },
      caption: {
        en: 'Hand-draped champagne silk beneath floral arches and crystal chandeliers.',
        ur: 'تازہ گلابوں اور کرسٹل فانوس کے ساتھ شاہی مغل اسٹیج۔',
      },
      image: MEDIA_CONFIG.heroStage,
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'gal-entrance-1',
      category: 'entrance',
      categoryLabel: { en: 'Entrance', ur: 'داخلی راستہ' },
      title: { en: 'Jasmine & Rose Canopy Walkway', ur: 'موتیا اور گلابوں کی داخلی گزرگاہ' },
      caption: {
        en: 'Layered floral arches framing an illuminated grand arrival corridor.',
        ur: 'پھولوں اور فانوس سے سجی روشنیوں بھری داخلی گزرگاہ۔',
      },
      image: MEDIA_CONFIG.entranceArch,
      aspectClass: 'aspect-[3/4]',
    },
    {
      id: 'gal-table-1',
      category: 'table',
      categoryLabel: { en: 'Table Settings', ur: 'ٹیبل سیٹنگ' },
      title: { en: 'Champagne Gold Walima Banqueting', ur: 'شیمپین گولڈ ولیمہ ٹیبل سیٹنگ' },
      caption: {
        en: 'Orchid centerpieces, gold-rimmed chargers, and warm taper candlelight.',
        ur: 'آرکڈ پھول، سنہری پلیٹیں اور شمعوں کی مدھم روشنی۔',
      },
      image: MEDIA_CONFIG.walimaTable,
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gal-lighting-1',
      category: 'lighting',
      categoryLabel: { en: 'Lighting', ur: 'لائٹنگ' },
      title: { en: 'Twilight Lantern & Fairy-Light Courtyard', ur: 'فانوس اور فیری لائٹس کا منظر' },
      caption: {
        en: 'Warm brass hanging lanterns and overhead string-light canopies for Mehndi.',
        ur: 'مہندی کی رات کے لیے پیتل کے فانوس اور فیری لائٹس کی چھت۔',
      },
      image: MEDIA_CONFIG.mehndiDecor,
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gal-table-2',
      category: 'table',
      categoryLabel: { en: 'Table Settings', ur: 'ٹیبل سیٹنگ' },
      title: { en: 'Hammered Brass Royal Dawat Presentation', ur: 'پیتل کے برتنوں میں شاہی دعوت' },
      caption: {
        en: 'Traditional brass handis, copper chafers, and rose-petal table accents.',
        ur: 'پیتل کی دیگوں اور تانبے کے برتنوں میں شاہی دسترخوان۔',
      },
      image: MEDIA_CONFIG.biryaniFeast,
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gal-lighting-2',
      category: 'lighting',
      categoryLabel: { en: 'Lighting', ur: 'لائٹنگ' },
      title: { en: 'Evening Charcoal & Warm Rim Glow', ur: 'شام کی روشنیاں اور لائیو باربی کیو' },
      caption: {
        en: 'Ambient bistro bulbs framing live culinary stations under the night sky.',
        ur: 'رات کے کھلے آسمان تلے لائیو کچن اور مدھم روشنیوں کا امتزاج۔',
      },
      image: MEDIA_CONFIG.liveBbq,
      aspectClass: 'aspect-[4/3]',
    },
  ] as GalleryItem[],

  howItWorks: [
    {
      step: '01',
      title: { en: 'Message Us', ur: 'واٹس ایپ پر رابطہ' },
      description: {
        en: 'Share your event date, Karachi venue or neighborhood, and approximate guest count via WhatsApp or phone.',
        ur: 'واٹس ایپ یا فون پر اپنی تقریب کی تاریخ، علاقہ اور مہمانوں کی تعداد بتائیں۔',
      },
    },
    {
      step: '02',
      title: { en: 'Menu Tasting & Plan', ur: 'مینیو اور ڈیزائن پلان' },
      description: {
        en: 'Finalize your custom menu dishes, floral color palette, stage architecture, and transparent quote.',
        ur: 'اپنی پسند کے پکوان، پھولوں کے رنگ، اسٹیج ڈیزائن اور پیکیج کی تفصیلات طے کریں۔',
      },
    },
    {
      step: '03',
      title: { en: 'Setup & Decor', ur: 'سیٹ اپ اور سجاوٹ' },
      description: {
        en: 'Our kitchen and decor teams arrive early at your venue to build the stage, lighting, and fresh buffet.',
        ur: 'ہماری ٹیم وقت سے پہلے پہنچ کر اسٹیج، روشنیوں اور دسترخوان کی مکمل تیاری کرتی ہے۔',
      },
    },
    {
      step: '04',
      title: { en: 'Enjoy Your Event', ur: 'تقریب سے لطف اندوز ہوں' },
      description: {
        en: 'Welcome your guests with effortless grace while our staff manages service, refills, and final cleanup.',
        ur: 'آپ بے فکر ہو کر مہمانوں کی تواضع کریں، تمام سروس اور صفائی ہماری ذمہ داری ہے۔',
      },
    },
  ],

  // Editable placeholder testimonials — NO fake names or invented claims.
  testimonials: [
    {
      id: 'review-1',
      quote: {
        en: '[Add real client review here — e.g., share feedback on your Baraat biryani, live BBQ quality, and stage floral arrangement.]',
        ur: '[یہاں حقیقی گاہک کا تبصرہ شامل کریں — مثلاً بارات کے کھانے اور اسٹیج کی سجاوٹ کے بارے میں رائے۔]',
      },
      clientName: {
        en: '[Add Client / Family Name]',
        ur: '[کلائنٹ / خاندان کا نام شامل کریں]',
      },
      eventDetail: {
        en: '[Event Type & Area — e.g., Walima in Malir Cantt]',
        ur: '[تقریب اور علاقہ — مثلاً ملیر کینٹ میں ولیمہ]',
      },
    },
    {
      id: 'review-2',
      quote: {
        en: '[Add real client review here — e.g., highlight punctuality, attentive uniformed waiters, and guest satisfaction.]',
        ur: '[یہاں حقیقی گاہک کا تبصرہ شامل کریں — مثلاً وقت کی پابندی اور اسٹاف کی سروس۔]',
      },
      clientName: {
        en: '[Add Client / Family Name]',
        ur: '[کلائنٹ / خاندان کا نام شامل کریں]',
      },
      eventDetail: {
        en: '[Event Type & Area — e.g., Mehndi in Model Colony]',
        ur: '[تقریب اور علاقہ — مثلاً ماڈل کالونی میں مہندی]',
      },
    },
    {
      id: 'review-3',
      quote: {
        en: '[Add real client review here — e.g., note corporate dinner hospitality or custom family dawat presentation.]',
        ur: '[یہاں حقیقی گاہک کا تبصرہ شامل کریں — مثلاً کارپوریٹ عشائیہ یا خاندانی تقریب۔]',
      },
      clientName: {
        en: '[Add Client / Family Name]',
        ur: '[کلائنٹ / خاندان کا نام شامل کریں]',
      },
      eventDetail: {
        en: '[Event Type & Area — e.g., Engagement in DHA Karachi]',
        ur: '[تقریب اور علاقہ — مثلاً ڈی ایچ اے کراچی میں منگنی]',
      },
    },
  ] as TestimonialSlot[],

  faqs: [
    {
      id: 'faq-advance',
      question: {
        en: 'How far in advance should we book our wedding or event?',
        ur: 'شادی یا کسی تقریب کی بکنگ کتنے عرصے پہلے کرانی چاہیے؟',
      },
      answer: {
        en: '[Editable] We recommend reaching out as early as your venue date is confirmed—especially during peak Karachi wedding seasons—though we also accommodate short-notice family gatherings based on availability. Message us on WhatsApp to check your date.',
        ur: '[قابلِ ترمیم] جیسے ہی آپ کے ہال یا لان کی تاریخ طے ہو جائے رابطہ کرنا بہتر ہے، خاص طور پر شادیوں کے سیزن میں۔ مختصر نوٹس پر دستیابی معلوم کرنے کے لیے واٹس ایپ پر پیغام بھیجیں۔',
      },
    },
    {
      id: 'faq-minimum',
      question: {
        en: 'Is there a minimum guest count for catering and decor bookings?',
        ur: 'کیٹرنگ اور سجاوٹ کے لیے مہمانوں کی کم از کم تعداد کتنی ہونی چاہیے؟',
      },
      answer: {
        en: '[Editable] We cater both intimate home gatherings (dholkis, milads, engagements) and large-scale weddings. Tell us your expected headcount on WhatsApp and we will tailor an appropriate setup and menu.',
        ur: '[قابلِ ترمیم] ہم چھوٹی گھریلو تقریبات (ڈھولکی، میلاد، منگنی) اور بڑی شادیوں دونوں کے لیے خدمات فراہم کرتے ہیں۔ واٹس ایپ پر مہمانوں کی تعداد بتائیں تاکہ مناسب پیکیج بنایا جا سکے۔',
      },
    },
    {
      id: 'faq-venues',
      question: {
        en: 'Do you serve outside Model Colony and Malir Cantonment?',
        ur: 'کیا آپ ماڈل کالونی اور ملیر کینٹ کے علاوہ پورے کراچی میں سروس دیتے ہیں؟',
      },
      answer: {
        en: '[Editable] Yes. While our base is in Model Colony, Malir Cantonment, our catering kitchen and decor teams regularly set up at halls, marquees, lawns, and private residences across all areas of Karachi.',
        ur: '[قابلِ ترمیم] جی ہاں۔ ہمارا مرکز ماڈل کالونی، ملیر کینٹ میں ہے لیکن ہماری ٹیمیں پورے کراچی کے شادی ہالز، مارکیز، لانز اور گھروں میں خدمات انجام دیتی ہیں۔',
      },
    },
    {
      id: 'faq-female-staff',
      question: {
        en: 'Can you arrange female serving staff for segregated or ladies-only events?',
        ur: 'کیا پردے والی یا صرف خواتین کی تقریبات کے لیے لیڈیز اسٹاف دستیاب ہے؟',
      },
      answer: {
        en: '[Editable] Yes, upon advance request we can arrange dedicated female serving staff for Mehndi, Dholki, Milad, or segregated bridal seating sections. Please mention this requirement when requesting your quote.',
        ur: '[قابلِ ترمیم] جی ہاں، پیشگی درخواست پر مہندی، ڈھولکی، میلاد یا خواتین کے حصے کے لیے خواتین ویٹرز کا انتظام کیا جا سکتا ہے۔ بکنگ کے وقت اس کا ذکر ضرور کریں۔',
      },
    },
    {
      id: 'faq-custom-menu',
      question: {
        en: 'Can we customize the menu dishes and decor color palette?',
        ur: 'کیا ہم مینیو کے پکوان اور سجاوٹ کے رنگ اپنی مرضی سے تبدیل کر سکتے ہیں؟',
      },
      answer: {
        en: '[Editable] Every dawat is planned around your preferences. You can mix and match dishes across our BBQ, Biryani, Karahi, and Hi-Tea menus, adjust spice levels, and choose custom stage florals and linens.',
        ur: '[قابلِ ترمیم] ہر تقریب آپ کی پسند کے مطابق ترتیب دی جاتی ہے۔ آپ بی بی کیو، بریانی، کڑاہی اور ہائی ٹی سے اپنی مرضی کے پکوان منتخب کر سکتے ہیں اور اسٹیج کے رنگ بھی طے کر سکتے ہیں۔',
      },
    },
  ] as FaqItem[],

  karachiAreas: [
    'Model Colony / Malir Cantt',
    'Gulshan-e-Iqbal / Gulistan-e-Jauhar',
    'Shahrah-e-Faisal / Karsaz',
    'DHA / Clifton',
    'PECHS / Bahadurabad',
    'North Nazimabad / Federal B Area',
    'Other Area in Karachi',
  ],
};

export function buildWhatsAppLink(message: string): string {
  return `${BUSINESS_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
