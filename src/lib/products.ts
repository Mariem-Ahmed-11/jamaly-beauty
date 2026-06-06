import lipstick from "@/assets/p-lipstick.jpg";
import foundation from "@/assets/p-foundation.jpg";
import palette from "@/assets/p-palette.jpg";
import serum from "@/assets/p-serum.jpg";
import perfume from "@/assets/p-perfume.jpg";
import brushes from "@/assets/p-brushes.jpg";
import mascara from "@/assets/p-mascara.jpg";

export type CategorySlug =
  | "makeup" | "skincare" | "haircare" | "perfumes" | "brushes" | "nails" | "accessories";

export const CATEGORIES: { slug: CategorySlug; en: string; ar: string; tagline_en: string; tagline_ar: string; tone: string }[] = [
  { slug: "makeup", en: "Makeup", ar: "مكياج", tagline_en: "Lips, eyes, complexion", tagline_ar: "شفاه، عيون، بشرة", tone: "from-[#F8EDEB] to-[#F4D6CC]" },
  { slug: "skincare", en: "Skincare", ar: "العناية بالبشرة", tagline_en: "Rituals for radiance", tagline_ar: "طقوس الإشراق", tone: "from-[#FBF4EE] to-[#F0E2D2]" },
  { slug: "haircare", en: "Haircare", ar: "العناية بالشعر", tagline_en: "Salon-grade at home", tagline_ar: "صالون في المنزل", tone: "from-[#F3E8E0] to-[#E8CFC0]" },
  { slug: "perfumes", en: "Perfumes", ar: "عطور", tagline_en: "Signatures & secrets", tagline_ar: "توقيعات وأسرار", tone: "from-[#F8E6E1] to-[#EDC9BD]" },
  { slug: "brushes", en: "Brushes & Tools", ar: "فرش وأدوات", tagline_en: "Precision in every stroke", tagline_ar: "دقة في كل ضربة", tone: "from-[#FBEFE7] to-[#F0D6C2]" },
  { slug: "nails", en: "Nails", ar: "أظافر", tagline_en: "Couture color", tagline_ar: "ألوان راقية", tone: "from-[#F9E7E3] to-[#EFC9BE]" },
  { slug: "accessories", en: "Accessories", ar: "إكسسوارات", tagline_en: "Finishing touches", tagline_ar: "لمسات أخيرة", tone: "from-[#F5EDE5] to-[#E6CFB8]" },
];

export type Product = {
  id: string;
  name_en: string;
  name_ar: string;
  tagline_en: string;
  tagline_ar: string;
  description_en: string;
  description_ar: string;
  benefits_en: string[];
  benefits_ar: string[];
  ingredients_en: string;
  ingredients_ar: string;
  usage_en: string;
  usage_ar: string;
  price: number; // USD
  compareAt?: number;
  category: CategorySlug;
  image: string;
  rating: number;
  reviewCount: number;
  badge_en?: string;
  badge_ar?: string;
  trending?: boolean;
  bestseller?: boolean;
  newArrival?: boolean;
  flash?: boolean;
  stock: number;
};

export const PRODUCTS: Product[] = [
  {
    id: "rose-velvet-lipstick",
    name_en: "Rose Velvet Lipstick",
    name_ar: "أحمر شفاه روز فيلفيت",
    tagline_en: "Satin matte, 12-hour wear",
    tagline_ar: "ساتان مات يدوم 12 ساعة",
    description_en: "A weightless cream that drapes the lips in a couture rose. Hydrating peptides keep color comfortable from morning meetings to midnight dinners.",
    description_ar: "تركيبة كريمية خفيفة تكسو الشفاه بلون وردي راقٍ، مع ببتيدات مرطّبة تبقي اللون مريحاً طوال اليوم.",
    benefits_en: ["12-hour comfort wear", "Plumping peptide complex", "Buildable satin matte finish"],
    benefits_ar: ["ثبات 12 ساعة", "مركّب ببتيدات منفّخ", "لمسة ساتان قابلة للتكثيف"],
    ingredients_en: "Caprylic/Capric Triglyceride, Hydrogenated Polyisobutene, Peptide Complex, Vitamin E.",
    ingredients_ar: "ترايجليسيريد كابريليك/كابريك، بولي إيزوبوتين مهدرج، مركّب الببتيد، فيتامين E.",
    usage_en: "Apply directly to clean, exfoliated lips. Layer for deeper intensity.",
    usage_ar: "ضعيه مباشرة على شفاه نظيفة. ضاعفي الطبقة لمزيد من الكثافة.",
    price: 38, compareAt: 48,
    category: "makeup", image: lipstick,
    rating: 4.9, reviewCount: 1284,
    badge_en: "Bestseller", badge_ar: "الأكثر مبيعاً",
    trending: true, bestseller: true, flash: true,
    stock: 24,
  },
  {
    id: "silk-veil-foundation",
    name_en: "Silk Veil Foundation",
    name_ar: "فاونديشن سيلك فيل",
    tagline_en: "Second-skin coverage, 40 shades",
    tagline_ar: "تغطية كالبشرة الثانية، 40 درجة لون",
    description_en: "Featherlight liquid foundation that blurs imperfections while letting your skin breathe. Infused with hyaluronic acid and niacinamide.",
    description_ar: "فاونديشن سائل خفيف يخفي العيوب مع ترك البشرة تتنفس، غني بحمض الهيالورونيك والنياسيناميد.",
    benefits_en: ["Buildable medium to full coverage", "Niacinamide for even tone", "16-hour transfer-resistant wear"],
    benefits_ar: ["تغطية متوسطة إلى كاملة", "نياسيناميد لتوحيد لون البشرة", "ثبات 16 ساعة"],
    ingredients_en: "Aqua, Glycerin, Hyaluronic Acid, Niacinamide, SPF blend.",
    ingredients_ar: "ماء، جلسرين، حمض الهيالورونيك، نياسيناميد، مزيج SPF.",
    usage_en: "Warm a pump on the back of your hand and press into skin with a damp sponge.",
    usage_ar: "ضعي قطرة على ظهر اليد ثم اضغطيها على البشرة بإسفنجة مبللة.",
    price: 56,
    category: "makeup", image: foundation,
    rating: 4.8, reviewCount: 942,
    bestseller: true, newArrival: true,
    stock: 80,
  },
  {
    id: "atelier-eyeshadow-palette",
    name_en: "Atelier Eyeshadow Palette",
    name_ar: "باليت ظلال أتيليه",
    tagline_en: "12 couture shades",
    tagline_ar: "12 درجة راقية",
    description_en: "A curated wardrobe of mattes, satins and foiled metallics inspired by the ateliers of Paris.",
    description_ar: "خزانة مدروسة من المات والساتان والمعدني، مستوحاة من أتيليهات باريس.",
    benefits_en: ["Buttery, blendable formula", "High-pigment payoff", "Crease-resistant 10h wear"],
    benefits_ar: ["تركيبة زبدية قابلة للدمج", "تصبّغ عالٍ", "مقاوم للتجاعيد لـ10 ساعات"],
    ingredients_en: "Mica, Talc, Magnesium Stearate, Pigment Blend.",
    ingredients_ar: "ميكا، تالك، ستيرات المغنيسيوم، خليط الأصباغ.",
    usage_en: "Build from light to dark. Wet the brush for foiled finish.",
    usage_ar: "ابدئي من الفاتح إلى الغامق. بللي الفرشاة للحصول على لمسة معدنية.",
    price: 72,
    category: "makeup", image: palette,
    rating: 4.9, reviewCount: 612,
    trending: true, newArrival: true,
    stock: 40,
  },
  {
    id: "midnight-mascara",
    name_en: "Midnight Volume Mascara",
    name_ar: "ماسكارا ميدنايت فوليوم",
    tagline_en: "Volumize · Lift · Lengthen",
    tagline_ar: "كثافة · رفع · إطالة",
    description_en: "Inky black mascara with a sculpting brush that builds drama without clumps.",
    description_ar: "ماسكارا سوداء كثيفة بفرشاة مُنحوتة تمنح كثافة دون تكتلات.",
    benefits_en: ["Smudge-proof", "Conditioning castor oil", "No flake formula"],
    benefits_ar: ["مقاومة للتلطخ", "زيت الخروع المغذي", "تركيبة لا تتقشر"],
    ingredients_en: "Aqua, Beeswax, Castor Oil, Vitamin B5.",
    ingredients_ar: "ماء، شمع العسل، زيت الخروع، فيتامين B5.",
    usage_en: "Zig-zag from root to tip. Repeat for added volume.",
    usage_ar: "حركيها زيغزاغ من الجذر للأطراف. كرّري للحصول على كثافة أكبر.",
    price: 32,
    category: "makeup", image: mascara,
    rating: 4.7, reviewCount: 521,
    trending: true,
    stock: 100,
  },
  {
    id: "radiance-serum",
    name_en: "Radiance Glow Serum",
    name_ar: "سيروم الإشراق",
    tagline_en: "Vitamin C + Bakuchiol",
    tagline_ar: "فيتامين C + باكوشيول",
    description_en: "A daily luminizing serum that reveals visibly brighter, smoother skin in 14 days.",
    description_ar: "سيروم يومي مضيء يكشف عن بشرة أكثر إشراقاً ونعومة خلال 14 يوماً.",
    benefits_en: ["Brightens dull skin", "Smooths fine lines", "Antioxidant defense"],
    benefits_ar: ["يضيء البشرة الباهتة", "ينعّم الخطوط الدقيقة", "حماية مضادة للأكسدة"],
    ingredients_en: "15% Vitamin C, Bakuchiol, Hyaluronic Acid, Squalane.",
    ingredients_ar: "15% فيتامين C، باكوشيول، حمض الهيالورونيك، سكوالين.",
    usage_en: "AM: 3 drops on clean skin before moisturizer. Follow with SPF.",
    usage_ar: "صباحاً: 3 قطرات على بشرة نظيفة قبل المرطب. أتبعيه بواقي الشمس.",
    price: 68,
    category: "skincare", image: serum,
    rating: 4.9, reviewCount: 2104,
    bestseller: true, trending: true,
    stock: 60,
  },
  {
    id: "rose-eau-de-parfum",
    name_en: "Jamaly Rose Eau de Parfum",
    name_ar: "عطر جمالي روز",
    tagline_en: "Rose · Oud · Amber",
    tagline_ar: "ورد · عود · عنبر",
    description_en: "A modern oriental fragrance — Damask rose meets velvet oud and warm amber.",
    description_ar: "عطر شرقي عصري — ورد دمشقي يلتقي بالعود المخملي والعنبر الدافئ.",
    benefits_en: ["12+ hour longevity", "Eau de Parfum concentration", "Crystal-cut flacon"],
    benefits_ar: ["ثبات +12 ساعة", "تركيز Eau de Parfum", "قارورة كريستالية"],
    ingredients_en: "Alcohol Denat., Parfum, Aqua, Linalool, Geraniol.",
    ingredients_ar: "كحول، عطر، ماء، لينالول، جيرانيول.",
    usage_en: "Spray on pulse points: wrists, neck, behind the ears.",
    usage_ar: "رشّيه على نقاط النبض: المعصمين، الرقبة، خلف الأذنين.",
    price: 145, compareAt: 175,
    category: "perfumes", image: perfume,
    rating: 4.9, reviewCount: 738,
    newArrival: true, flash: true,
    stock: 18,
  },
  {
    id: "couture-brush-set",
    name_en: "Couture 12-Piece Brush Set",
    name_ar: "طقم فرش كوتور 12 قطعة",
    tagline_en: "Rose-gold artisan handles",
    tagline_ar: "مقابض ذهبي وردي حرفية",
    description_en: "A complete artistry kit with vegan synthetic bristles and weighted handles.",
    description_ar: "طقم متكامل بشعيرات نباتية صناعية ومقابض موزونة.",
    benefits_en: ["Vegan & cruelty-free", "Ultra-soft synthetic bristles", "Includes luxe pouch"],
    benefits_ar: ["نباتي وخالٍ من القسوة", "شعيرات صناعية فائقة النعومة", "يشمل حقيبة فاخرة"],
    ingredients_en: "Synthetic taklon fibers, anodized aluminum ferrule, FSC-certified wood.",
    ingredients_ar: "ألياف تاكلون صناعية، حلقة ألمنيوم، خشب معتمد FSC.",
    usage_en: "Wash with gentle shampoo weekly. Reshape and air-dry flat.",
    usage_ar: "اغسليها بشامبو لطيف أسبوعياً. أعيدي تشكيلها وجففيها مسطحة.",
    price: 128,
    category: "brushes", image: brushes,
    rating: 4.8, reviewCount: 412,
    bestseller: true,
    stock: 30,
  },
  {
    id: "silk-press-conditioner",
    name_en: "Silk Press Conditioning Mask",
    name_ar: "ماسك سيلك بريس المرطب",
    tagline_en: "Argan & keratin treatment",
    tagline_ar: "علاج الأرغان والكيراتين",
    description_en: "An intensive weekly mask that restores silky shine and softness to dry, damaged hair.",
    description_ar: "ماسك أسبوعي مكثف يعيد اللمعان والنعومة للشعر الجاف والتالف.",
    benefits_en: ["Deep hydration in 10 min", "Frizz control up to 72 hrs", "Heat protection"],
    benefits_ar: ["ترطيب عميق خلال 10 دقائق", "تحكم بالهيشان حتى 72 ساعة", "حماية من الحرارة"],
    ingredients_en: "Argan Oil, Hydrolyzed Keratin, Shea Butter.",
    ingredients_ar: "زيت الأرغان، كيراتين متحلل، زبدة الشيا.",
    usage_en: "Apply to damp hair, leave 10 minutes, rinse thoroughly.",
    usage_ar: "ضعيه على شعر مبلل لمدة 10 دقائق ثم اشطفي جيداً.",
    price: 42,
    category: "haircare", image: serum,
    rating: 4.7, reviewCount: 318,
    newArrival: true,
    stock: 55,
  },
];

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);
export const productsByCategory = (slug: CategorySlug) => PRODUCTS.filter((p) => p.category === slug);
