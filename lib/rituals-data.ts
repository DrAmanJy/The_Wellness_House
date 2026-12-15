import type { RitualFormulation, BlogPost } from './types.ts';

export const RITUAL_FORMULATIONS: RitualFormulation[] = [
  {
    id: 'form-metabolic-01',
    slug: 'metabolic-balance-protocol',
    title: 'The Daily Metabolic & Balance Protocol',
    subtitle: 'A botanically grounded 30-day rhythm for digestive harmony, cellular antioxidant defense, and steady vitality.',
    category: 'metabolic-balance',
    categoryLabel: 'Metabolic & Digestive',
    circadianTime: '07:30 Morning & 20:30 Post-Dinner',
    badge: 'Signature Protocol',
    imageUrl: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71',
    galleryImages: [
      'https://images.unsplash.com/photo-1505576399279-565b52d4ac71',
      'https://images.unsplash.com/photo-1514733670139-4d87a1941d55',
      'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1200&q=80'
    ],
    sensoryProfile: {
      aroma: 'Crushed fennel seeds, warm ginger root, and Darjeeling green leaf',
      texture: 'Smooth plant-cellulose tablet & warm golden brewed liquor',
      finish: 'Refreshing, gently warming digestive comfort without acidity'
    },
    duration: 'Structured 30-Day Protocol',
    overview: 'Developed as a holistic alternative to aggressive diet supplements and dehydrating stimulants. This protocol pairs standardized botanical bio-actives (60% HCA Garcinia and 50% EGCG Green Tea) with an evening digestive infusion of whole-seed fennel, ginger, and cumin to support balanced gut comfort, nutrient absorption, and circadian insulin composure.',
    theScience: 'Human metabolism is an intricate circadian clock governed by liver clock genes, gut microbiota, and cellular redox states. When stress and irregular meal timing disrupt digestive enzymes, the body experiences post-prandial lethargy and bloating. By providing standardized polyphenols alongside time-honored digestive carminatives, this protocol gently supports lipid utilization and gut motility without irritating the gastric lining.',
    keyPillars: [
      'Standardized 60% HCA Garcinia Cambogia and 50% EGCG Green Tea polyphenols',
      'Zero synthetic caffeine, dehydrating laxatives, or artificial food dyes',
      'Includes evening loose-leaf digestive tea with Kerala fennel & ginger root',
      'Accompanied by an unbleached linen 30-day habit journal and brass measuring scoop'
    ],
    components: [
      {
        title: 'Metabolic Herbal Tablets (60 Tablets)',
        format: 'Amber Glass Jar with Brass Cap',
        dailyTiming: 'Twice daily, 30 minutes before breakfast and lunch',
        purpose: 'Provides standardized green tea polyphenols and Garcinia for active metabolic composure.'
      },
      {
        title: 'Evening Digestive Infusion Tea (100g Loose Leaf)',
        format: 'Airtight Recyclable Metal Tin',
        dailyTiming: 'Every evening, 30 minutes after dinner',
        purpose: 'Steeped warm to soothe digestive spasms and calm post-meal stomach distension.'
      },
      {
        title: 'Engraved Brass Measuring Scoop (5g)',
        format: 'Handcrafted Solid Brass',
        dailyTiming: 'Used with every tea preparation',
        purpose: 'Exact volumetric measurement for optimal botanical extraction.'
      },
      {
        title: 'Mindful Circadian Protocol Journal',
        format: 'Unbleached Recycled Linen Booklet',
        dailyTiming: 'Morning and evening journaling',
        purpose: 'Habit tracking for hydration (2.5L), meal intervals, and movement consistency.'
      }
    ],
    botanicalActives: [
      {
        name: 'Garcinia Cambogia',
        scientificName: 'Garcinia gummi-gutta (Fruit Rind)',
        sourceRegion: 'Western Ghats Rainforest, Karnataka',
        activeCompound: '60% Hydroxycitric Acid (HCA)',
        therapeuticFunction: 'Gently modulates ATP-citrate lyase enzyme activity to support balanced lipid metabolism.'
      },
      {
        name: 'Darjeeling Green Tea Leaf',
        scientificName: 'Camellia sinensis (Leaf Extract)',
        sourceRegion: 'High-Altitude Estates, Darjeeling, West Bengal',
        activeCompound: '50% Epigallocatechin Gallate (EGCG)',
        therapeuticFunction: 'Delivers cellular antioxidant defense and supports normal thermogenic metabolic rates.'
      },
      {
        name: 'Black Pepper Bio-Enhancer',
        scientificName: 'Piper nigrum (Fruit Extract)',
        sourceRegion: 'Malabar Coast, Kerala',
        activeCompound: '95% Piperine',
        therapeuticFunction: 'Significantly enhances intestinal permeability and bioavailability of botanical catechins.'
      },
      {
        name: 'Whole Seed Fennel & Ginger Root',
        scientificName: 'Foeniculum vulgare & Zingiber officinale',
        sourceRegion: 'Organic Cooperative Growers, Kerala',
        activeCompound: 'Volatile Essential Oils (Anethole & Gingerols)',
        therapeuticFunction: 'Soothes gastrointestinal smooth muscle spasms and encourages enzymatic breakdown.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Morning Awakening & Hydration',
        timing: '07:30 AM (Upon Rising)',
        instruction: 'Drink 300ml of room-temperature or lukewarm water. Take 1 Metabolic Balance tablet 30 minutes before your morning meal.'
      },
      {
        step: 2,
        title: 'Midday Nutrient Grounding',
        timing: '13:00 PM (Before Lunch)',
        instruction: 'Take 1 Metabolic Balance tablet with water 30 minutes before lunch. Take 5 deep mindful breaths before your meal.'
      },
      {
        step: 3,
        title: 'The Evening Digestive Tea Ceremony',
        timing: '20:45 PM (Post Dinner)',
        instruction: 'Using your brass scoop, measure 1 level scoop (approx. 4g) of loose infusion into freshly boiled water. Steep for 5 minutes. Sip slowly without screens.'
      }
    ],
    lifestyleSynergies: [
      'Maintain 2.5 to 3 liters of clean room-temperature water daily',
      'Engage in 20 minutes of brisk outdoor walking during morning sunlight',
      'Avoid heavy refined sugar or deep-fried foods within 3 hours of sleep'
    ],
    fssaiLicense: 'FSSAI Central Lic. No. 10021064000318',
    precautions: [
      'Dietary supplement formulation. Not intended for medicinal diagnosis or disease treatment.',
      'Not suitable for pregnant or nursing individuals.',
      'Consult your physician prior to use if taking hypertensive or thyroid medication.'
    ],
    artVariant: 'weight_kit'
  },
  {
    id: 'form-sleep-01',
    slug: 'evening-restoration-ritual',
    title: 'Sleep & Restore Botanical Nectar Chews',
    subtitle: 'Plant pectin chews infused with calming Chamomile, L-Theanine, and micro-dosed Melatonin for deep restorative sleep.',
    category: 'evening-restoration',
    categoryLabel: 'Evening Restoration',
    circadianTime: '22:00 Nighttime Wind-Down',
    badge: 'Atelier Favorite',
    imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=80'
    ],
    sensoryProfile: {
      aroma: 'Sweet wild elderberry and floral apple blossom',
      texture: 'Velvety, plant-pectin chew with zero rubberiness',
      finish: 'Subtle herbal chamomile note and calming sensory finish'
    },
    duration: '60 Chews (30 Evening Rituals)',
    overview: 'Formulated with pectin from Himalayan apple peels rather than animal gelatin. This gentle evening nectar blends 3mg micro-dosed Melatonin with calming German Chamomile blossoms, Passionflower, and green-tea derived L-Theanine to prepare the nervous system for natural, restorative circadian sleep without morning brain fog.',
    theScience: 'Modern artificial blue light suppresses natural pineal gland melatonin production by up to 85%, causing delayed sleep latency and elevated nocturnal cortisol. By pairing low-dose physiological melatonin with L-Theanine (which induces calming alpha brainwave frequencies), this formulation encourages smooth parasympathetic transition into deep NREM slow-wave sleep cycles.',
    keyPillars: [
      '100% Plant-based pectin base (Gelatin-free, 100% Vegetarian)',
      'Subtle 3mg micro-dosed Melatonin to respect endogenous receptor sensitivity',
      'Infused with bioactive calming Chamomile and Passionflower',
      'Naturally flavored with elderberry puree; zero high-fructose corn syrup'
    ],
    components: [
      {
        title: 'Botanical Sleep Chews (60 Chews)',
        format: 'Amber Pharmaceutical Glass Jar',
        dailyTiming: 'Every night, 35 to 45 minutes before sleep',
        purpose: 'Chewed thoroughly to release bio-active L-Theanine and calming floral extracts.'
      }
    ],
    botanicalActives: [
      {
        name: 'German Chamomile Extract',
        scientificName: 'Matricaria recutita (Blossom)',
        sourceRegion: 'Temperate Himalayan Foothills, Himachal Pradesh',
        activeCompound: 'Apigenin Flavonoid',
        therapeuticFunction: 'Binds with affinity to GABA-A receptors to relieve neurological tension and soothe overthinking.'
      },
      {
        name: 'Pure L-Theanine',
        scientificName: 'Gamma-glutamylethylamide (Green Tea)',
        sourceRegion: 'Plant Fermentation',
        activeCompound: 'Bioactive Amino Acid',
        therapeuticFunction: 'Promotes alpha-band brain wave activity associated with alert yet serene relaxation.'
      },
      {
        name: 'Micro-Dosed Melatonin',
        scientificName: 'N-acetyl-5-methoxytryptamine',
        sourceRegion: 'Precision Botanical Synthesis',
        activeCompound: '3mg Circadian Signal',
        therapeuticFunction: 'Provides a clean physiological timing signal to help regulate the body clock.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Digital Disconnect',
        timing: '21:45 PM',
        instruction: 'Dim overhead bright lights and stow phones, laptops, and illuminated screens.'
      },
      {
        step: 2,
        title: 'The Nectar Chew',
        timing: '22:00 PM',
        instruction: 'Take 2 chews. Chew slowly and mindfully, allowing the herbal elderberry aromatics to coat the palate.'
      },
      {
        step: 3,
        title: 'Sensory Breathwork',
        timing: '22:15 PM',
        instruction: 'Practice 4-7-8 breathing in bed (inhale 4 counts, hold 7, exhale through mouth 8 counts) to settle into sleep.'
      }
    ],
    lifestyleSynergies: [
      'Keep bedroom temperature cool (around 19–21°C)',
      'Avoid caffeine or dark chocolate past 14:00 in the afternoon',
      'Use amber lighting or candlelight during the final 45 minutes of evening'
    ],
    fssaiLicense: 'FSSAI Central Lic. No. 10021064000318',
    precautions: [
      'For adult use (18+ years) only.',
      'Do not consume before operating a motor vehicle or heavy machinery.',
      'Consult your doctor if taking prescription sedatives.'
    ],
    artVariant: 'gummies'
  },
  {
    id: 'form-soap-01',
    slug: 'botanical-cleansing-ritual',
    title: 'Artisan Neem & Wild Tea Tree Cleansing Bar',
    subtitle: 'Cold-processed with virgin Kerala coconut oil, French green clay, and organic wild neem for clear, balanced skin.',
    category: 'bath-and-body',
    categoryLabel: 'Bath & Body Care',
    circadianTime: 'Daily Morning Shower Ritual',
    badge: 'Cold-Process Batch',
    imageUrl: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d',
    galleryImages: [
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80'
    ],
    sensoryProfile: {
      aroma: 'Freshly crushed eucalyptus, raw forest neem, and tea tree leaf',
      texture: 'Dense, cushiony botanical lather with subtle mineral slip',
      finish: 'Deeply cleansed, refreshed skin with zero tightness or dryness'
    },
    duration: '125g Artisan Cured Bar (35–45 Showers)',
    overview: 'Slowly cured for six weeks in our Kerala coastal atelier. Hand-cut and stamped, this cold-process bar combines pure virgin cold-pressed coconut oil with organic neem oil and Australian tea tree to purify congested skin without stripping the protective epidermal barrier.',
    theScience: 'Commercial synthetic cleansing bars use harsh detergent surfactants (SLS/SLES) that dissolve the stratum corneum intercellular lipids, leaving skin dehydrated and prone to rebound oil production. True cold-process saponification produces rich natural vegetable glycerin, maintaining healthy cutaneous moisture and natural pH balance.',
    keyPillars: [
      '100% Free of synthetic surfactants (SLS/SLES), parabens, and phthalates',
      'Six-week cold-process cure preserving natural moisturizing plant glycerin',
      'French Green Montmorillonite clay gently draws out micro-pollutants',
      'Wrapped in biodegradable unbleached seed paper'
    ],
    components: [
      {
        title: 'Artisan Cleansing Bar (125g)',
        format: 'Hand-Cut Botanical Soap Bar',
        dailyTiming: 'Daily shower ritual',
        purpose: 'Deep purification and sensory awakening for face and body.'
      }
    ],
    botanicalActives: [
      {
        name: 'Organic Cold-Pressed Neem Seed Oil',
        scientificName: 'Azadirachta indica (Seed Oil)',
        sourceRegion: 'Certified Organic Groves, Rajasthan',
        activeCompound: 'Nimbin & Azadirachtin',
        therapeuticFunction: 'Ayurvedic botanical with clarifying, antimicrobial, and soothing dermal properties.'
      },
      {
        name: 'Wild Australian Tea Tree Leaf Oil',
        scientificName: 'Melaleuca alternifolia (Leaf Oil)',
        sourceRegion: 'Sustainable Co-operative Plantation',
        activeCompound: 'Terpinen-4-ol (minimum 40%)',
        therapeuticFunction: 'Clears clogged skin pores and provides clean, invigorating forest aromatics.'
      },
      {
        name: 'French Montmorillonite Green Clay',
        scientificName: 'Illite / Montmorillonite Mineral',
        sourceRegion: 'Southern France Quarries',
        activeCompound: 'Micro-nutrient Silicates & Copper',
        therapeuticFunction: 'Gently absorbs dermal sebum and environmental impurities without mechanical abrasion.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Lather Generation',
        timing: 'Morning Shower',
        instruction: 'Work the bar between wet palms to generate a thick, cream-like lather.'
      },
      {
        step: 2,
        title: 'Botanical Inhalation',
        timing: 'During Application',
        instruction: 'Massage across the skin while taking two deep breaths of the herbal eucalyptus steam.'
      },
      {
        step: 3,
        title: 'Clean Rinsing & Bar Resting',
        timing: 'Shower Conclusion',
        instruction: 'Rinse with tepid water. Rest the soap on a draining wooden or ceramic dish to prolong bar life.'
      }
    ],
    lifestyleSynergies: [
      'Avoid scalding hot water which dehydrates skin lipid barriers',
      'Follow with light cold-pressed almond or jojoba oil while skin remains damp'
    ],
    precautions: [
      'For external dermal cleansing only. Avoid direct contact with eyes.',
      'Conduct patch test on inner forearm if prone to botanical sensitivities.'
    ],
    artVariant: 'soap_botanical'
  },
  {
    id: 'form-adaptogen-01',
    slug: 'adaptogenic-resilience-protocol',
    title: 'KSM-66® Organic Ashwagandha & Brahmi Nootropic Brew',
    subtitle: 'Standardized full-spectrum root adaptogens for nervous system calm, cognitive clarity, and sustained midday focus.',
    category: 'adaptogenic-resilience',
    categoryLabel: 'Adaptogens & Stress',
    circadianTime: '11:00 Midday Clarity Pause',
    badge: 'Clinical Grade',
    imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505576399279-565b52d4ac71'
    ],
    sensoryProfile: {
      aroma: 'Earthy toasted roots, raw cacao husk, and wild mountain nutmeg',
      texture: 'Silky micro-milled elixir powder that suspends cleanly in warm plant milk',
      finish: 'Comforting, grounding warmth with a delicate sweet herbal resonance'
    },
    duration: '30 Daily Midday Servings (150g Jar)',
    overview: 'Crafted for high-performing individuals experiencing mental fatigue and sensory overwhelm. We pair gold-standard KSM-66® Ashwagandha (extracted exclusively from organic roots using traditional aqueous extraction) with whole-plant Brahmi and Gotu Kola to support hypothalamic-pituitary-adrenal (HPA) axis balance and sustained neuro-cognitive resilience.',
    theScience: 'Prolonged cognitive demands elevate baseline cortisol and deplete acetylcholine neurotransmitters, manifesting as the familiar 3 PM brain slump. Standardized withanolides modulate adrenocortical hormone synthesis, while bacosides enhance synaptic transmission and cerebral blood flow, maintaining clear concentration without stimulant crashes.',
    keyPillars: [
      'Certified Organic KSM-66® Ashwagandha with verified 5% Withanolides',
      'Contains Gotu Kola and Bacopa Monnieri for neuro-protective balance',
      'Zero refined sugar, synthetic flavors, or stimulant guarana',
      'Micro-micronized for instant suspension in oat milk, water, or matcha'
    ],
    components: [
      {
        title: 'Adaptogenic Nootropic Powder (150g)',
        format: 'Heavy Fluted Amber Glass Jar',
        dailyTiming: 'Mid-morning or early afternoon (11:00 AM – 14:00 PM)',
        purpose: 'Provides standardized root adaptogens during peak mental workload.'
      }
    ],
    botanicalActives: [
      {
        name: 'KSM-66® Organic Ashwagandha Root',
        scientificName: 'Withania somnifera (Root)',
        sourceRegion: 'Rajasthan Certified Organic Estates',
        activeCompound: '5% Withanolides via HPLC',
        therapeuticFunction: 'Clinically proven to attenuate perceived psychological stress and serum cortisol.'
      },
      {
        name: 'Whole Plant Brahmi',
        scientificName: 'Bacopa monnieri',
        sourceRegion: 'Wetland Reserves, West Bengal',
        activeCompound: 'Bacosides A & B (20%)',
        therapeuticFunction: 'Enhances synaptic transmission and short-term working memory consolidation.'
      },
      {
        name: 'Pure Ceylon Cinnamon Bark',
        scientificName: 'Cinnamomum verum',
        sourceRegion: 'Southern Coastal Groves',
        activeCompound: 'Cinnamaldehyde & Proanthocyanidins',
        therapeuticFunction: 'Assists in maintaining steady post-prandial blood glucose homeostasis.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Thermal Preparation',
        timing: '11:00 AM',
        instruction: 'Warm 200ml of water or preferred plant milk to 70°C (steaming, not boiling).'
      },
      {
        step: 2,
        title: 'Micro-Whisking',
        timing: '11:02 AM',
        instruction: 'Add 1 level scoop (5g) and whisk in a circular motion until a velvety micro-foam develops.'
      },
      {
        step: 3,
        title: 'Mindful Somatic Pause',
        timing: '11:05 AM',
        instruction: 'Step away from computer screens for 5 minutes. Sip slowly and notice the physical tension releasing from your shoulders.'
      }
    ],
    lifestyleSynergies: [
      'Pair with a 5-minute outdoor eye break gazing at distant horizons',
      'Limit afternoon caffeine intake to prevent adenosine receptor disruption'
    ],
    fssaiLicense: 'FSSAI Central Lic. No. 10021064000318',
    precautions: [
      'Consult physician if taking immunosuppressive or thyroid medications.',
      'Not recommended during pregnancy.'
    ],
    artVariant: 'daily_supplement'
  },
  {
    id: 'form-bath-02',
    slug: 'sovereign-bath-soak-ritual',
    title: 'Himalayan Pink Salt & Vetiver Hydro-Therapy Soak',
    subtitle: 'Ancient mineral crystal salts scented with wild Karnataka vetiver, Mysore sandalwood, and French lavender for somatic decompression.',
    category: 'bath-and-body',
    categoryLabel: 'Bath & Body Care',
    circadianTime: '21:00 Twilight Somatic Immersion',
    badge: 'Artisanal Compounding',
    imageUrl: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80'
    ],
    sensoryProfile: {
      aroma: 'Smoky cooling vetiver roots, raw mineral sea brine, and sweet alpine lavender',
      texture: 'Coarse, glistening crystalline salts dissolving smoothly into warm water',
      finish: 'Total musculoskeletal ease, skin softens with a velvety protective barrier'
    },
    duration: '450g Apothecary Jar (6 Immersive Soaks)',
    overview: 'Inspired by traditional hydro-therapy spas of the Himalayas. This bath soak combines unrefined pink crystal salts harvested from ancient marine deposits with Epsom magnesium sulfate and wild-distilled Vetiver root essential oil. When dissolved in warm water, it creates a therapeutic mineral bath that eases physical muscular fatigue and gently drops core body temperature upon exiting, preparing the nervous system for sleep.',
    theScience: 'Immersion in a 38°C mineral bath stimulates peripheral cutaneous vasodilation. When you step out of the bath into a cooler room, heat radiates rapidly from hands and feet, precipitating a 0.5°C drop in internal core body temperature—the biological catalyst required by the hypothalamus to trigger deep slow-wave delta sleep.',
    keyPillars: [
      'Unrefined fossil salt crystals containing 84 natural trace minerals',
      'Pharmaceutical grade Magnesium Sulfate to relieve somatic muscle tension',
      'Distilled with pure whole-root Vetiver from Karnataka farmers',
      'No artificial perfumes, synthetic dyes, or petroleum foaming agents'
    ],
    components: [
      {
        title: 'Himalayan Mineral Bath Crystals (450g)',
        format: 'Heavy Apothecary Jar with Cork Seal',
        dailyTiming: 'Twice weekly, before evening sleep',
        purpose: 'Deep musculoskeletal decompression and parasympathetic nervous activation.'
      }
    ],
    botanicalActives: [
      {
        name: 'Wild Khus (Vetiver) Root Oil',
        scientificName: 'Chrysopogon zizanioides',
        sourceRegion: 'Karnataka River Basin',
        activeCompound: 'Khusimol & Isovalencenol',
        therapeuticFunction: 'Ancient grounding botanical known in Ayurveda as the "oil of tranquility" for nervous exhaustion.'
      },
      {
        name: 'True Lavender Blossom Essence',
        scientificName: 'Lavandula angustifolia',
        sourceRegion: 'Kashmir Valley Organic Terraces',
        activeCompound: 'Linalool & Linalyl Acetate',
        therapeuticFunction: 'Clinically shown to lower sympathetic nervous arousal and reduce arterial heart rate variability.'
      },
      {
        name: 'Natural Epsom Magnesium',
        scientificName: 'Magnesium Sulfate Heptahydrate',
        sourceRegion: 'Natural Mineral Springs',
        activeCompound: 'Bio-available Magnesium Ions',
        therapeuticFunction: 'Relaxes smooth muscle fibers and aids in cellular electrolyte equilibrium.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'The Water Sanctuary',
        timing: '21:00 PM',
        instruction: 'Fill a bath (or foot soak basin) with warm water (37–39°C). Add 3 generous handfuls (approx. 75g) of crystals.'
      },
      {
        step: 2,
        title: 'Aromatic Dissolution',
        timing: '21:05 PM',
        instruction: 'Swirl the water with your hand to release the grounding vetiver and lavender terpenes.'
      },
      {
        step: 3,
        title: '20-Minute Immersion',
        timing: '21:10 PM',
        instruction: 'Soak quietly for 20 minutes with eyes closed. Pat skin dry gently with unbleached cotton and dress in loose linen.'
      }
    ],
    lifestyleSynergies: [
      'Sip room-temperature filtered water before and after your bath',
      'Move directly from bath to a darkened bedroom to capitalize on core temperature cooldown'
    ],
    precautions: [
      'For external hydro-therapy only.',
      'Persons with cardiovascular conditions should consult their doctor regarding prolonged warm baths.'
    ],
    artVariant: 'soap_lavender'
  },
  {
    id: 'form-master-suite-01',
    slug: 'complete-everyday-sanctuary-suite',
    title: 'The Master Circadian Protocol & Ritual Suite',
    subtitle: 'A harmonious curation uniting morning metabolic tablets, midday adaptogen pause, evening bath therapy, and sleep chews.',
    category: 'metabolic-balance',
    categoryLabel: 'Comprehensive Suite',
    circadianTime: 'Full 24-Hour Circadian Architecture',
    badge: 'Atelier Archive',
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80'
    ],
    sensoryProfile: {
      aroma: 'Botanical fennel, crisp elderberry, earthen vetiver, and soothing lavender',
      texture: 'Full multisensory suite spanning tablets, loose leaf, chews, and mineral salts',
      finish: 'Deep, sustained physiological harmony throughout the daylight and twilight hours'
    },
    duration: 'Comprehensive 30-Day Protocol',
    overview: 'Our master circadian suite represents the complete philosophical vision of The Wellness House: uniting morning digestive awakening, midday metabolic composure, twilight hydro-therapy, and nighttime deep restorative sleep into an effortless daily choreography.',
    theScience: 'Human physiology does not operate in fragmented isolation. Gut motility directly impacts sleep architecture via the vagus nerve, while nocturnal sleep quality determines morning insulin sensitivity and appetite hormone regulation. Unifying all circadian touchpoints provides systemic resilience against chronic modern stress.',
    keyPillars: [
      'Includes The Daily Metabolic Kit, Evening Sleep Chews, and Artisan Soap',
      'Engraved brass measuring scoop and botanical tea steep infuser',
      'Printed 64-page hardbound Circadian Living Compendium & Habit Log',
      'Includes 1 complimentary 45-minute virtual consultation with an atelier herbalist'
    ],
    components: [
      {
        title: 'The Daily Metabolic & Balance Kit',
        format: 'Tablets, Tea & Brass Scoop',
        dailyTiming: '07:30 Morning & 20:30 Post-Dinner',
        purpose: 'Regulates digestive harmony and active metabolic rate.'
      },
      {
        title: 'Botanical Sleep & Restore Chews',
        format: 'Amber Glass Jar (60 Chews)',
        dailyTiming: '22:00 Nightly',
        purpose: 'Induces calm alpha brainwaves and supports deep sleep onset.'
      },
      {
        title: 'Cold-Process Artisan Cleansing Bar',
        format: 'Hand-Cut Cured Bar (125g)',
        dailyTiming: 'Morning Shower',
        purpose: 'Gentle dermal barrier purification with neem and coconut oil.'
      },
      {
        title: 'Circadian Living Hardbound Compendium',
        format: 'Linen Bound Book',
        dailyTiming: 'Daily habit tracking',
        purpose: 'Provides chronobiology essays, daily logs, and herbal brewing guides.'
      }
    ],
    botanicalActives: [
      {
        name: 'Standardized Garcinia & Green Tea',
        scientificName: 'Garcinia gummi-gutta & Camellia sinensis',
        sourceRegion: 'Western Ghats & Darjeeling',
        activeCompound: '60% HCA & 50% EGCG',
        therapeuticFunction: 'Active daytime cellular metabolic balance.'
      },
      {
        name: 'Micro-Dosed Melatonin & Chamomile',
        scientificName: 'Matricaria recutita',
        sourceRegion: 'Himachal Pradesh',
        activeCompound: 'Apigenin & 3mg Melatonin',
        therapeuticFunction: 'Circadian timing synchronization and gentle sleep onset.'
      },
      {
        name: 'Cold-Pressed Wild Neem & Tea Tree',
        scientificName: 'Azadirachta indica',
        sourceRegion: 'Rajasthan & Australia',
        activeCompound: 'Nimbin & Terpinen-4-ol',
        therapeuticFunction: 'Skin barrier nourishment and botanical purification.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Morning Awakening & Shower',
        timing: '07:00 AM',
        instruction: 'Awaken with room-temperature water. Bathe with the cold-process neem bar, then take your morning Metabolic Tablet.'
      },
      {
        step: 2,
        title: 'Midday Grounding',
        timing: '13:00 PM',
        instruction: 'Take your second Metabolic Tablet before lunch.'
      },
      {
        step: 3,
        title: 'Evening Restoration',
        timing: '21:00 PM',
        instruction: 'Brew your warm digestive infusion after dinner and enjoy 2 Sleep Chews 40 minutes before turning off bedroom lights.'
      }
    ],
    lifestyleSynergies: [
      'Track your 30-day consistency in the provided linen habit journal',
      'Schedule a virtual consultation with our atelier team for custom protocol tuning'
    ],
    precautions: [
      'Refer to individual product panels for full botanical breakdowns and safety notes.'
    ],
    artVariant: 'bundle_ritual'
  },
  {
    id: 'form-kids-multi-01',
    slug: 'kids-multivitamin-gummies',
    title: 'Kids Multivitamin Gummies',
    subtitle: 'Strawberry-flavoured daily essential vitamins & minerals crafted for growing immunity, bone strength, and active focus.',
    category: 'evening-restoration',
    categoryLabel: 'Daily Gummies & Vitamins',
    circadianTime: '08:30 Post-Breakfast',
    badge: 'Strawberry Flavour',
    imageUrl: '/images/products/kids-multivitamin-gummies/front.webp',
    galleryImages: [
      '/images/products/kids-multivitamin-gummies/front.webp',
      '/images/products/kids-multivitamin-gummies/jars.webp'
    ],
    sensoryProfile: {
      aroma: 'Natural ripe strawberry',
      texture: 'Soft pectin chew',
      finish: 'Light berry sweetness without artificial aftertaste'
    },
    duration: '30-Day Daily Supply',
    overview: 'A gentle, pectin-based strawberry multivitamin gummy formulated to bridge everyday nutritional gaps in growing children with essential vitamins A, C, D3, E, and B-complex.',
    theScience: 'Balanced micronutrient availability supports immune cell maturation, calcium absorption, and steady cognitive energy throughout the school day.',
    keyPillars: [
      'Natural strawberry flavour with plant-based pectin',
      'Essential Vitamins A, C, D3, E & B-Complex',
      'Zero gelatin or synthetic food dyes'
    ],
    components: [
      {
        title: 'Kids Multivitamin Gummies — Strawberry (30 Gummies)',
        format: 'Child-Safe Amber Jar',
        dailyTiming: '1 gummy daily after breakfast',
        purpose: 'Supports daily immune resilience, healthy vision, and active growth.'
      }
    ],
    botanicalActives: [
      {
        name: 'Vitamin D3 & Calcium Cofactors',
        scientificName: 'Cholecalciferol',
        sourceRegion: 'Plant-Derived Lichen Source',
        activeCompound: '400 IU Vitamin D3',
        therapeuticFunction: 'Supports healthy bone mineralization and immune regulation.'
      },
      {
        name: 'Vitamin C & Zinc',
        scientificName: 'Ascorbic Acid & Zinc Citrate',
        sourceRegion: 'Standardized Nutritional Grade',
        activeCompound: '40 mg Vitamin C',
        therapeuticFunction: 'Maintains antioxidant defense and everyday cellular recovery.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Morning Meal Pairing',
        timing: '08:30 AM (After Breakfast)',
        instruction: 'Chew 1 strawberry gummy thoroughly after breakfast for optimal fat-soluble vitamin absorption.'
      },
      {
        step: 2,
        title: 'Hydration Follow-Up',
        timing: 'Morning',
        instruction: 'Follow with a glass of water to keep daily micronutrient routines consistent.'
      }
    ],
    lifestyleSynergies: [
      'Pair with outdoor morning sunlight and a balanced whole-food breakfast'
    ],
    precautions: [
      'Recommended for children 4 years and above under adult supervision. Do not exceed the suggested daily serving.'
    ],
    artVariant: 'gummies'
  },
  {
    id: 'form-woman-multi-02',
    slug: 'woman-multivitamin-gummies',
    title: 'Woman Multivitamin Gummies',
    subtitle: 'Orange-flavoured daily micronutrient blend supporting hormonal balance, skin radiance, bone density, and sustained energy.',
    category: 'evening-restoration',
    categoryLabel: 'Daily Gummies & Vitamins',
    circadianTime: '08:30 Morning',
    badge: 'Orange Flavour',
    imageUrl: '/images/products/woman-multivitamin-gummies/front.webp',
    galleryImages: [
      '/images/products/woman-multivitamin-gummies/front.webp',
      '/images/products/woman-multivitamin-gummies/jars.webp'
    ],
    sensoryProfile: {
      aroma: 'Zesty Nagpur orange',
      texture: 'Smooth fruit-pectin gummy',
      finish: 'Crisp citrus note'
    },
    duration: '30-Day Daily Supply',
    overview: 'Formulated for women’s daily physiological demands, combining biotin, folate, vitamin D3, iron cofactors, and antioxidants in a bright orange gummy.',
    theScience: 'Targeted B-vitamins, folate, and trace minerals assist cellular energy metabolism, collagen synthesis, and red blood cell formation.',
    keyPillars: [
      'Refreshing orange flavour with zero artificial sweeteners',
      'Enriched with Biotin, Folate, Vitamin D3 & Vitamin E',
      'Supports hair, skin, nails, and bone health'
    ],
    components: [
      {
        title: 'Woman Multivitamin Gummies — Orange (30 Gummies)',
        format: 'Recyclable Amber Jar',
        dailyTiming: '1–2 gummies daily after breakfast',
        purpose: 'Replenishes essential micronutrients for daily vitality and radiance.'
      }
    ],
    botanicalActives: [
      {
        name: 'Biotin & Folic Acid Complex',
        scientificName: 'D-Biotin & L-Methylfolate',
        sourceRegion: 'Bioavailable Nutritional Grade',
        activeCompound: '30 mcg Biotin + Folate',
        therapeuticFunction: 'Supports keratin infrastructure, cellular renewal, and energy metabolism.'
      },
      {
        name: 'Vitamin C & Citrus Bioflavonoids',
        scientificName: 'Citrus sinensis Extract',
        sourceRegion: 'Standardized Citrus Source',
        activeCompound: 'Natural Vitamin C Complex',
        therapeuticFunction: 'Promotes collagen synthesis and antioxidant protection.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Daily Post-Breakfast Serving',
        timing: '08:30 AM',
        instruction: 'Take 1 orange gummy after breakfast to support steady daytime energy.'
      },
      {
        step: 2,
        title: 'Consistent 30-Day Rhythm',
        timing: 'Daily',
        instruction: 'Maintain consistent daily intake for cumulative skin, hair, and vitality benefits.'
      }
    ],
    lifestyleSynergies: [
      'Combine with adequate daily hydration and iron-rich whole foods'
    ],
    precautions: [
      'Consult a healthcare professional if pregnant, nursing, or taking prescription medication.'
    ],
    artVariant: 'gummies'
  },
  {
    id: 'form-man-multi-03',
    slug: 'man-multivitamin-gummies',
    title: 'Man Multivitamin Gummies',
    subtitle: 'Blueberry-flavoured daily multivitamin crafted for muscle recovery, stamina, heart health, and cognitive clarity.',
    category: 'evening-restoration',
    categoryLabel: 'Daily Gummies & Vitamins',
    circadianTime: '08:30 Morning',
    badge: 'Blueberry Flavour',
    imageUrl: '/images/products/man-multivitamin-gummies/front.webp',
    galleryImages: [
      '/images/products/man-multivitamin-gummies/front.webp',
      '/images/products/man-multivitamin-gummies/jars.webp'
    ],
    sensoryProfile: {
      aroma: 'Wild blueberry',
      texture: 'Firm, clean-bite pectin gummy',
      finish: 'Rich dark-berry finish'
    },
    duration: '30-Day Daily Supply',
    overview: 'A comprehensive men’s daily multivitamin in a wild blueberry gummy, delivering zinc, selenium, B-vitamins, and vitamin D3 for active performance and resilience.',
    theScience: 'Zinc and B-complex coenzymes play a direct role in mitochondrial ATP generation, neuromuscular recovery, and immune defense.',
    keyPillars: [
      'Wild blueberry flavour',
      'Formulated with Zinc, Vitamin D3, B12 & Selenium',
      'Supports energy metabolism, muscle function, and immunity'
    ],
    components: [
      {
        title: 'Man Multivitamin Gummies — Blueberry (30 Gummies)',
        format: 'Recyclable Amber Jar',
        dailyTiming: '1–2 gummies daily after a meal',
        purpose: 'Supports daily stamina, immune function, and active recovery.'
      }
    ],
    botanicalActives: [
      {
        name: 'Zinc & Selenium Complex',
        scientificName: 'Zinc Citrate & Selenomethionine',
        sourceRegion: 'Chelated Mineral Grade',
        activeCompound: '11 mg Elemental Zinc',
        therapeuticFunction: 'Supports cellular immunity, protein synthesis, and metabolic vitality.'
      },
      {
        name: 'Vitamin B12 & D3',
        scientificName: 'Methylcobalamin & Cholecalciferol',
        sourceRegion: 'Bioactive Nutritional Grade',
        activeCompound: 'Active B12 + D3',
        therapeuticFunction: 'Aids red blood cell formation, nerve health, and muscular strength.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Morning Activation',
        timing: '08:30 AM (After Breakfast)',
        instruction: 'Chew 1 blueberry gummy after your morning meal.'
      },
      {
        step: 2,
        title: 'Active Recovery Support',
        timing: 'Daily',
        instruction: 'Maintain daily intake alongside resistance or cardiovascular movement.'
      }
    ],
    lifestyleSynergies: [
      'Pair with resistance training and 7–8 hours of restorative sleep'
    ],
    precautions: [
      'Do not exceed recommended daily dosage. Keep out of reach of children.'
    ],
    artVariant: 'gummies'
  },
  {
    id: 'form-shilajit-gummies-04',
    slug: 'shilajit-gummies',
    title: 'Shilajit Gummies',
    subtitle: 'Tangy imli-flavoured Himalayan Shilajit gummies standardized for fulvic acid, cellular stamina, and adaptogenic vitality.',
    category: 'adaptogenic-resilience',
    categoryLabel: 'Adaptogenic & Vitality',
    circadianTime: '09:00 Morning',
    badge: 'Imli Flavour',
    imageUrl: '/images/products/shilajit-gummies/front.webp',
    galleryImages: [
      '/images/products/shilajit-gummies/front.webp',
      '/images/products/shilajit-gummies/jars.webp'
    ],
    sensoryProfile: {
      aroma: 'Tangy roasted tamarind (imli)',
      texture: 'Soft resin-infused pectin gummy',
      finish: 'Sweet-tangy tamarind without mineral bitterness'
    },
    duration: '30-Day Daily Supply',
    overview: 'Purified Himalayan Shilajit standardized for fulvic acid and trace minerals, reimagined in an enjoyable imli-flavoured gummy for effortless daily endurance.',
    theScience: 'Fulvic acid acts as a cellular mineral transporter, supporting mitochondrial CoQ10 efficiency, ATP synthesis, and physical recovery under stress.',
    keyPillars: [
      'Authentic tangy imli (tamarind) flavour',
      'Purified Himalayan Shilajit rich in Fulvic Acid',
      'Supports stamina, mitochondrial energy, and recovery'
    ],
    components: [
      {
        title: 'Shilajit Gummies — Imli (30 Gummies)',
        format: 'UV-Protected Amber Jar',
        dailyTiming: '1–2 gummies daily after breakfast',
        purpose: 'Delivers purified Shilajit bio-actives without raw resin preparation.'
      }
    ],
    botanicalActives: [
      {
        name: 'Purified Himalayan Shilajit',
        scientificName: 'Asphaltum punjabianum',
        sourceRegion: 'High-Altitude Himalayan Ranges',
        activeCompound: 'Standardized Fulvic Acid & Trace Minerals',
        therapeuticFunction: 'Supports mitochondrial energy output and physical endurance.'
      },
      {
        name: 'Tamarind Botanical Base',
        scientificName: 'Tamarindus indica',
        sourceRegion: 'Southern India Orchards',
        activeCompound: 'Natural Polyphenols & Tartaric Acid',
        therapeuticFunction: 'Provides authentic imli flavour and antioxidant synergy.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Morning Vitality Dose',
        timing: '09:00 AM',
        instruction: 'Chew 1 imli gummy after breakfast or 30 minutes prior to physical training.'
      },
      {
        step: 2,
        title: 'Hydration Pairing',
        timing: 'Mid-Morning',
        instruction: 'Drink 250ml of water to support trace mineral transport.'
      }
    ],
    lifestyleSynergies: [
      'Ideal alongside morning strength training or high-focus workdays'
    ],
    precautions: [
      'Not recommended during pregnancy or for individuals with elevated uric acid without physician advice.'
    ],
    artVariant: 'gummies'
  },
  {
    id: 'form-eye-care-05',
    slug: 'eye-care-gummies',
    title: 'Eye Care Gummies',
    subtitle: 'Orange-flavoured ocular nutrition with Lutein, Zeaxanthin, and Vitamin A to shield against digital blue-light strain.',
    category: 'evening-restoration',
    categoryLabel: 'Daily Gummies & Vitamins',
    circadianTime: '13:30 Post-Lunch',
    badge: 'Orange Flavour',
    imageUrl: '/images/products/eye-care-gummies/front.webp',
    galleryImages: [
      '/images/products/eye-care-gummies/front.webp',
      '/images/products/eye-care-gummies/jars.webp'
    ],
    sensoryProfile: {
      aroma: 'Sweet Valencia orange',
      texture: 'Tender pectin gummy',
      finish: 'Clean citrus note'
    },
    duration: '30-Day Daily Supply',
    overview: 'Designed for screen-intensive lifestyles, pairing macular carotenoids (Lutein & Zeaxanthin) with Vitamin A and Bilberry in a bright orange gummy.',
    theScience: 'Lutein and zeaxanthin selectively accumulate in the retinal macula, filtering high-energy blue light and reducing oxidative photoreceptor fatigue.',
    keyPillars: [
      'Natural orange flavour',
      'Lutein & Zeaxanthin macular carotenoid complex',
      'Helps ease digital eye fatigue and glare sensitivity'
    ],
    components: [
      {
        title: 'Eye Care Gummies — Orange (30 Gummies)',
        format: 'Amber Glass Jar',
        dailyTiming: '1 gummy daily with lunch',
        purpose: 'Supports macular pigment density and visual comfort during screen hours.'
      }
    ],
    botanicalActives: [
      {
        name: 'Marigold Carotenoids (Lutein & Zeaxanthin)',
        scientificName: 'Tagetes erecta (Flower Extract)',
        sourceRegion: 'Organic Farms, Karnataka',
        activeCompound: 'Lutein & Zeaxanthin Isomers',
        therapeuticFunction: 'Filters blue-light wavelengths and protects retinal tissue.'
      },
      {
        name: 'Bilberry & Vitamin A',
        scientificName: 'Vaccinium myrtillus',
        sourceRegion: 'Standardized Botanical Extract',
        activeCompound: 'Anthocyanins & Retinyl Palmitate',
        therapeuticFunction: 'Supports ocular microcirculation and low-light visual adaptation.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Midday Screen Defense',
        timing: '13:30 PM (With Lunch)',
        instruction: 'Chew 1 orange gummy with a meal containing healthy fats for optimal carotenoid uptake.'
      },
      {
        step: 2,
        title: '20-20-20 Visual Break',
        timing: 'Afternoon Work Hours',
        instruction: 'Every 20 minutes of screen work, look 20 feet away for 20 seconds.'
      }
    ],
    lifestyleSynergies: [
      'Enable warm night-shift display filters after sunset'
    ],
    precautions: [
      'Keep out of reach of children. Consult a doctor if you have pre-existing ocular conditions.'
    ],
    artVariant: 'gummies'
  },
  {
    id: 'form-kids-protein-06',
    slug: 'kids-protein-powder',
    title: 'Kids Protein Powder',
    subtitle: 'Chocolate-flavoured clean protein & growth nutrition blend with essential amino acids, calcium, and micronutrients for growing kids.',
    category: 'metabolic-balance',
    categoryLabel: 'Protein & Daily Nutrition',
    circadianTime: '08:00 Breakfast or 17:00 Playtime',
    badge: 'Chocolate Flavour',
    sensoryProfile: {
      aroma: 'Rich Dutch cocoa',
      texture: 'Silky micro-milled powder',
      finish: 'Smooth chocolate milk finish without chalkiness'
    },
    duration: '30-Day Supply',
    overview: 'A balanced, easily digestible chocolate protein powder tailored for growing children, combining clean protein with calcium, vitamin D, and B-vitamins.',
    theScience: 'Complete amino acid profiles support lean tissue growth, immune antibody synthesis, and steady energy during active learning and play.',
    keyPillars: [
      'Kid-approved natural chocolate flavour',
      'Complete amino acids with Calcium & Vitamin D',
      'No refined sugar, artificial colours, or preservatives'
    ],
    components: [
      {
        title: 'Kids Protein Powder — Chocolate',
        format: 'Airtight Food-Grade Tin with Scoop',
        dailyTiming: '1 scoop daily in warm or chilled milk',
        purpose: 'Supports healthy physical growth, muscle tone, and active energy.'
      }
    ],
    botanicalActives: [
      {
        name: 'Clean Protein & Amino Matrix',
        scientificName: 'Milk & Plant Protein Isolate',
        sourceRegion: 'Certified Dairy & Botanical Sources',
        activeCompound: 'Complete Essential Amino Acids',
        therapeuticFunction: 'Provides building blocks for growing muscle and connective tissue.'
      },
      {
        name: 'Natural Cocoa & Micronutrient Blend',
        scientificName: 'Theobroma cacao',
        sourceRegion: 'Single-Origin Cocoa',
        activeCompound: 'Cocoa Polyphenols + Calcium',
        therapeuticFunction: 'Delivers rich chocolate taste alongside bone-supporting minerals.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Prepare the Chocolate Shake',
        timing: '08:00 AM or 17:00 PM',
        instruction: 'Mix 1 level scoop into 200ml of warm or cold milk (or plant milk) and stir or shake well.'
      },
      {
        step: 2,
        title: 'Daily Growth Consistency',
        timing: 'Daily',
        instruction: 'Serve once daily alongside breakfast or after evening sports.'
      }
    ],
    lifestyleSynergies: [
      'Pair with active outdoor play and whole-fruit snacks'
    ],
    precautions: [
      'Contains dairy/milk derivatives unless prepared with plant milk. Check allergen label if sensitive.'
    ],
    artVariant: 'daily_supplement'
  },
  {
    id: 'form-moms-dha-protein-07',
    slug: 'moms-dha-protein-powder',
    title: "Mom's DHA Protein Powder",
    subtitle: 'Vanilla-flavoured maternal nutrition powder enriched with DHA, protein, iron, folic acid, and calcium for pregnancy and lactation.',
    category: 'metabolic-balance',
    categoryLabel: 'Protein & Daily Nutrition',
    circadianTime: '09:00 Mid-Morning or 16:30',
    badge: 'Vanilla Flavour',
    sensoryProfile: {
      aroma: 'Warm Madagascar vanilla bean',
      texture: 'Ultra-fine instant-dissolve powder',
      finish: 'Creamy, gentle vanilla comfort'
    },
    duration: '30-Day Maternal Supply',
    overview: 'Specially crafted vanilla protein powder fortified with algal/vegetarian DHA, folic acid, iron, and calcium to nourish expectant and nursing mothers.',
    theScience: 'Docosahexaenoic acid (DHA) is a primary structural fatty acid for fetal brain and retinal development, while higher protein intake supports maternal tissue resilience.',
    keyPillars: [
      'Gentle, soothing vanilla flavour',
      'Fortified with DHA, Folate, Iron & Calcium',
      'Easy on digestion with zero artificial sweeteners'
    ],
    components: [
      {
        title: "Mom's DHA Protein Powder — Vanilla",
        format: 'Sealed Nutritional Tin with Scoop',
        dailyTiming: '1–2 servings daily in milk or smoothies',
        purpose: 'Supports maternal strength, energy, and fetal/infant neural nutrition.'
      }
    ],
    botanicalActives: [
      {
        name: 'Vegetarian DHA Complex',
        scientificName: 'Docosahexaenoic Acid (Algal Source)',
        sourceRegion: 'Purified Marine-Free Microalgae',
        activeCompound: 'Standardized Omega-3 DHA',
        therapeuticFunction: 'Supports healthy cognitive and visual development.'
      },
      {
        name: 'Maternal Protein & Folate Matrix',
        scientificName: 'Whey/Casein & L-Methylfolate',
        sourceRegion: 'Clinical Nutritional Grade',
        activeCompound: 'High-Biological-Value Protein + Iron',
        therapeuticFunction: 'Maintains maternal hemoglobin, bone density, and tissue repair.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Nourishing Vanilla Blend',
        timing: 'Morning or Afternoon',
        instruction: 'Whisk 1 scoop into 200ml of lukewarm milk or water until smooth.'
      },
      {
        step: 2,
        title: 'Consistent Maternal Support',
        timing: 'Daily',
        instruction: 'Enjoy 1 serving daily or as advised by your obstetrician.'
      }
    ],
    lifestyleSynergies: [
      'Pair with gentle prenatal stretching and balanced iron-rich meals'
    ],
    precautions: [
      'Use under the guidance of your gynecologist or healthcare provider during pregnancy and lactation.'
    ],
    artVariant: 'daily_supplement'
  },
  {
    id: 'form-liver-detox-08',
    slug: 'liver-detox-tablet',
    title: 'Liver Detox Tablet',
    subtitle: 'Unflavoured botanical hepatoprotective tablet with Milk Thistle (Silymarin), Kutki, and Dandelion for liver cleansing.',
    category: 'metabolic-balance',
    categoryLabel: 'Metabolic & Liver Care',
    circadianTime: '20:30 Post-Dinner',
    badge: 'Unflavoured Tablet',
    sensoryProfile: {
      aroma: 'Neutral herbal tablet',
      texture: 'Smooth film-coated tablet',
      finish: 'Clean swallow, no flavour'
    },
    duration: '30-Day Supply',
    overview: 'A targeted hepatoprotective formulation pairing standardized Milk Thistle (80% Silymarin) with Kutki and Bhumi Amla to support healthy liver enzyme balance and bile flow.',
    theScience: 'Silymarin and kutkin glycosides help stabilize hepatocyte cell membranes, upregulate intracellular glutathione, and support Phase I & II hepatic detoxification.',
    keyPillars: [
      'Unflavoured, easy-to-swallow coated tablet',
      'Standardized 80% Silymarin Milk Thistle & Kutki',
      'Supports healthy liver enzymes and lipid metabolism'
    ],
    components: [
      {
        title: 'Liver Detox Tablets (60 Tablets)',
        format: 'Amber Glass Bottle',
        dailyTiming: '1 tablet twice daily after meals',
        purpose: 'Supports hepatic regeneration, bile secretion, and metabolic detoxification.'
      }
    ],
    botanicalActives: [
      {
        name: 'Milk Thistle Extract',
        scientificName: 'Silybum marianum',
        sourceRegion: 'Standardized Botanical Extract',
        activeCompound: '80% Silymarin',
        therapeuticFunction: 'Protects liver cells from oxidative stress and supports regeneration.'
      },
      {
        name: 'Kutki & Bhumi Amla',
        scientificName: 'Picrorhiza kurroa & Phyllanthus niruri',
        sourceRegion: 'Himalayan & Central Indian Foothills',
        activeCompound: 'Kutkin & Phyllanthin',
        therapeuticFunction: 'Promotes healthy bile flow and balanced liver enzyme activity.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Post-Meal Support',
        timing: 'After Lunch & Dinner',
        instruction: 'Take 1 tablet with lukewarm water 15 minutes after meals.'
      },
      {
        step: 2,
        title: 'Hydration & Clean Eating',
        timing: 'Daily',
        instruction: 'Maintain 2.5L daily water intake and limit ultra-processed fried foods.'
      }
    ],
    lifestyleSynergies: [
      'Best paired with early dinners and regular brisk walking'
    ],
    precautions: [
      'Consult a physician if you have chronic liver disease, gallstones, or are taking prescription medications.'
    ],
    artVariant: 'daily_supplement'
  },
  {
    id: 'form-after-alcohol-09',
    slug: 'after-alcohol-tablet',
    title: 'After Alcohol Tablet',
    subtitle: 'Unflavoured rapid-recovery tablet formulated with DHM, NAC, Milk Thistle, and electrolytes for clear mornings.',
    category: 'metabolic-balance',
    categoryLabel: 'Metabolic & Recovery',
    circadianTime: 'Evening / Post-Social',
    badge: 'Unflavoured Tablet',
    sensoryProfile: {
      aroma: 'Neutral',
      texture: 'Compact coated tablet',
      finish: 'Clean, unflavoured swallow'
    },
    duration: 'Multi-Occasion Pack',
    overview: 'An unflavoured recovery tablet combining Dihydromyricetin (DHM), N-Acetyl Cysteine (NAC), and B-vitamins to support acetaldehyde clearance and next-morning clarity.',
    theScience: 'NAC replenishes hepatic glutathione stores needed to neutralize acetaldehyde, while DHM supports alcohol dehydrogenase and aldehyde dehydrogenase enzyme pathways.',
    keyPillars: [
      'Unflavoured tablet — quick and discreet',
      'Formulated with DHM, NAC, Milk Thistle & B-Complex',
      'Supports acetaldehyde breakdown and hydration recovery'
    ],
    components: [
      {
        title: 'After Alcohol Tablets',
        format: 'Travel-Ready Blister / Bottle',
        dailyTiming: 'Take with water after social drinks or before sleep',
        purpose: 'Supports liver metabolism and reduces next-day sluggishness.'
      }
    ],
    botanicalActives: [
      {
        name: 'Hovenia Dulcis (DHM)',
        scientificName: 'Hovenia dulcis',
        sourceRegion: 'Standardized Botanical Extract',
        activeCompound: 'Dihydromyricetin (DHM)',
        therapeuticFunction: 'Supports rapid enzymatic clearance of alcohol metabolites.'
      },
      {
        name: 'NAC & B-Vitamin Complex',
        scientificName: 'N-Acetyl L-Cysteine',
        sourceRegion: 'Pharmaceutical Amino Grade',
        activeCompound: 'Glutathione Precursor + B1/B6/B12',
        therapeuticFunction: 'Replenishes antioxidant reserves and restores cellular energy.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Post-Evening Serving',
        timing: 'Before Bed',
        instruction: 'Take 1–2 tablets with a full 300ml glass of water before going to sleep.'
      },
      {
        step: 2,
        title: 'Morning Rehydration',
        timing: 'Upon Waking',
        instruction: 'Drink 300ml of water with a pinch of mineral salt or lemon.'
      }
    ],
    lifestyleSynergies: [
      'Alternate alcoholic beverages with plain water throughout the evening'
    ],
    precautions: [
      'Does not prevent intoxication or impair the effects of alcohol on driving. Always drink responsibly.'
    ],
    artVariant: 'daily_supplement'
  },
  {
    id: 'form-pantonex-dsr-10',
    slug: 'pantonex-dsr',
    title: 'Pantonex DSR',
    subtitle: 'Unflavoured sustained-release gastro-care capsule combining Pantoprazole & Domperidone for acid reflux and motility support.',
    category: 'metabolic-balance',
    categoryLabel: 'Gastro & Digestive Care',
    circadianTime: '07:30 Pre-Breakfast',
    badge: 'Gastro-Care Capsule',
    sensoryProfile: {
      aroma: 'Neutral',
      texture: 'Sustained-release hard gelatin capsule',
      finish: 'Unflavoured, swallow whole'
    },
    duration: '30-Day Pack',
    overview: 'Pantonex DSR is a dual-action sustained-release formulation designed to manage hyperacidity, heartburn, GERD, and delayed gastric emptying.',
    theScience: 'Pantoprazole selectively inhibits the gastric H+/K+-ATPase proton pump to reduce acid secretion, while sustained-release Domperidone promotes coordinated upper-GI motility.',
    keyPillars: [
      'Unflavoured sustained-release capsule',
      'Dual-action acid suppression and prokinetic relief',
      'Targets morning acidity, bloating, and reflux'
    ],
    components: [
      {
        title: 'Pantonex DSR Capsules',
        format: 'Alu-Alu Moisture-Lock Strip',
        dailyTiming: '1 capsule daily 30–45 minutes before breakfast',
        purpose: 'Provides 24-hour acid balance and relief from reflux discomfort.'
      }
    ],
    botanicalActives: [
      {
        name: 'Pantoprazole Sodium (Enteric Coated)',
        scientificName: 'Proton Pump Inhibitor (40mg)',
        sourceRegion: 'GMP Certified Pharmaceutical Grade',
        activeCompound: '40mg Pantoprazole',
        therapeuticFunction: 'Reduces excess gastric acid production at the parietal cell level.'
      },
      {
        name: 'Domperidone (Sustained Release)',
        scientificName: 'Prokinetic Agent (30mg SR)',
        sourceRegion: 'GMP Certified Pharmaceutical Grade',
        activeCompound: '30mg Domperidone SR',
        therapeuticFunction: 'Enhances gastric emptying and prevents acid regurgitation.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Empty-Stomach Timing',
        timing: '07:30 AM (Before Breakfast)',
        instruction: 'Swallow 1 capsule whole with water 30–45 minutes before your first meal. Do not crush or chew.'
      },
      {
        step: 2,
        title: 'Dietary Support',
        timing: 'Throughout the Day',
        instruction: 'Avoid lying down immediately after meals and limit very spicy or acidic foods.'
      }
    ],
    lifestyleSynergies: [
      'Keep at least a 2-hour gap between dinner and bedtime'
    ],
    precautions: [
      'To be taken as directed by a qualified physician. Not intended for self-medication in severe cardiac or hepatic conditions.'
    ],
    artVariant: 'daily_supplement'
  },
  {
    id: 'form-rabnex-dsr-11',
    slug: 'rabnex-dsr',
    title: 'Rabnex DSR',
    subtitle: 'Unflavoured sustained-release gastro capsule with Rabeprazole & Domperidone for fast-acting acidity and indigestion relief.',
    category: 'metabolic-balance',
    categoryLabel: 'Gastro & Digestive Care',
    circadianTime: '07:30 Pre-Breakfast',
    badge: 'Gastro-Care Capsule',
    sensoryProfile: {
      aroma: 'Neutral',
      texture: 'Sustained-release capsule',
      finish: 'Unflavoured, swallow whole'
    },
    duration: '30-Day Pack',
    overview: 'Rabnex DSR pairs fast-onset Rabeprazole (20mg) with sustained-release Domperidone (30mg) to relieve acid reflux, gastritis, and post-meal fullness.',
    theScience: 'Rabeprazole exhibits a rapid pKa activation profile for prompt proton-pump inhibition, complemented by sustained prokinetic support from Domperidone.',
    keyPillars: [
      'Unflavoured sustained-release capsule',
      'Fast-acting Rabeprazole 20mg + Domperidone 30mg SR',
      'Relieves heartburn, sour eructation, and nausea'
    ],
    components: [
      {
        title: 'Rabnex DSR Capsules',
        format: 'Alu-Alu Strip Pack',
        dailyTiming: '1 capsule daily before breakfast',
        purpose: 'Rapidly calms gastric hyperacidity and improves upper digestive motility.'
      }
    ],
    botanicalActives: [
      {
        name: 'Rabeprazole Sodium',
        scientificName: 'Proton Pump Inhibitor (20mg)',
        sourceRegion: 'GMP Certified Pharmaceutical Grade',
        activeCompound: '20mg Rabeprazole',
        therapeuticFunction: 'Delivers fast, sustained suppression of gastric acid.'
      },
      {
        name: 'Domperidone SR',
        scientificName: 'Prokinetic Agent (30mg)',
        sourceRegion: 'GMP Certified Pharmaceutical Grade',
        activeCompound: '30mg Domperidone SR',
        therapeuticFunction: 'Reduces bloating, nausea, and acid reflux episodes.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Pre-Breakfast Administration',
        timing: '07:30 AM',
        instruction: 'Swallow 1 capsule whole with a glass of water 30 minutes before breakfast.'
      },
      {
        step: 2,
        title: 'Consistent Course',
        timing: 'Daily',
        instruction: 'Take at the same time each morning for the duration prescribed by your doctor.'
      }
    ],
    lifestyleSynergies: [
      'Pair with smaller, unhurried meals and upright posture after eating'
    ],
    precautions: [
      'Use strictly under medical supervision. Inform your doctor if you have cardiac rhythm or liver conditions.'
    ],
    artVariant: 'daily_supplement'
  },
  {
    id: 'form-cifnex-200mg-12',
    slug: 'cifnex-200mg',
    title: 'Cifnex 200mg',
    subtitle: 'Unflavoured 200mg Cefixime film-coated tablet for physician-guided broad-spectrum bacterial care.',
    category: 'adaptogenic-resilience',
    categoryLabel: 'Clinical Formulations',
    circadianTime: 'As Prescribed (Morning & Evening)',
    badge: '200mg Tablet',
    sensoryProfile: {
      aroma: 'Neutral',
      texture: 'Film-coated tablet',
      finish: 'Unflavoured'
    },
    duration: 'Prescribed Course',
    overview: 'Cifnex 200mg contains Cefixime 200mg, a third-generation oral cephalosporin formulated for physician-directed management of respiratory, urinary, and ENT bacterial infections.',
    theScience: 'Cefixime inhibits bacterial cell wall synthesis by binding to penicillin-binding proteins (PBPs), providing broad-spectrum bactericidal activity.',
    keyPillars: [
      'Unflavoured 200mg film-coated tablet',
      'Standardized Cefixime 200mg formulation',
      'Manufactured under strict GMP quality controls'
    ],
    components: [
      {
        title: 'Cifnex 200mg Tablets',
        format: 'Blister Strip Pack',
        dailyTiming: 'As directed by a qualified physician',
        purpose: 'Targeted antibacterial therapy for prescribed clinical courses.'
      }
    ],
    botanicalActives: [
      {
        name: 'Cefixime Trihydrate',
        scientificName: 'Cephalosporin Antibacterial (200mg)',
        sourceRegion: 'WHO-GMP Certified Facility',
        activeCompound: '200mg Cefixime',
        therapeuticFunction: 'Disrupts bacterial cell wall integrity.'
      },
      {
        name: 'Pharmaceutical Stabilizers',
        scientificName: 'Excipients q.s.',
        sourceRegion: 'Pharmacopeial Grade',
        activeCompound: 'Film-Coating Matrix',
        therapeuticFunction: 'Ensures tablet stability and consistent oral dissolution.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Follow Physician Schedule',
        timing: 'Fixed Intervals',
        instruction: 'Take the prescribed dose at evenly spaced intervals with or after food to minimize stomach upset.'
      },
      {
        step: 2,
        title: 'Complete Full Course',
        timing: 'Full Duration',
        instruction: 'Finish the entire prescribed course even if symptoms improve early, to prevent resistance.'
      }
    ],
    lifestyleSynergies: [
      'Stay well-hydrated and consider probiotic-rich foods as advised by your doctor'
    ],
    precautions: [
      'Prescription medicine: use only under the supervision of a registered medical practitioner. Inform your doctor of any penicillin or cephalosporin allergies.'
    ],
    artVariant: 'daily_supplement'
  },
  {
    id: 'form-nexclav-cv-625mg-13',
    slug: 'nexclav-cv-625mg',
    title: 'Nexclav CV 625mg',
    subtitle: 'Unflavoured 625mg Amoxicillin & Clavulanic Acid tablet for physician-prescribed broad-spectrum infection care.',
    category: 'adaptogenic-resilience',
    categoryLabel: 'Clinical Formulations',
    circadianTime: 'As Prescribed (With Meals)',
    badge: '625mg Tablet',
    sensoryProfile: {
      aroma: 'Neutral',
      texture: 'Film-coated oblong tablet',
      finish: 'Unflavoured'
    },
    duration: 'Prescribed Course',
    overview: 'Nexclav CV 625mg combines Amoxicillin (500mg) and Clavulanic Acid (125mg) to address beta-lactamase-producing bacterial strains under medical supervision.',
    theScience: 'Clavulanic acid irreversibly inhibits beta-lactamase enzymes, protecting Amoxicillin from degradation and extending its antibacterial spectrum.',
    keyPillars: [
      'Unflavoured 625mg film-coated tablet',
      'Amoxicillin 500mg + Clavulanic Acid 125mg',
      'Moisture-barrier strip packaging for potency'
    ],
    components: [
      {
        title: 'Nexclav CV 625mg Tablets',
        format: 'Alu-Alu Strip Pack',
        dailyTiming: 'At the start of a meal, as prescribed',
        purpose: 'Dual-component antibacterial protection against resistant strains.'
      }
    ],
    botanicalActives: [
      {
        name: 'Amoxicillin Trihydrate',
        scientificName: 'Aminopenicillin (500mg)',
        sourceRegion: 'WHO-GMP Certified Facility',
        activeCompound: '500mg Amoxicillin',
        therapeuticFunction: 'Inhibits bacterial mucopeptide cell wall synthesis.'
      },
      {
        name: 'Potassium Clavulanate',
        scientificName: 'Beta-Lactamase Inhibitor (125mg)',
        sourceRegion: 'WHO-GMP Certified Facility',
        activeCompound: '125mg Clavulanic Acid',
        therapeuticFunction: 'Prevents enzymatic inactivation of Amoxicillin.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Take With Food',
        timing: 'Start of Meal',
        instruction: 'Swallow whole with water at the beginning of a meal to optimize absorption and reduce gastric irritation.'
      },
      {
        step: 2,
        title: 'Complete Prescribed Course',
        timing: 'Full Duration',
        instruction: 'Complete all doses as directed by your physician.'
      }
    ],
    lifestyleSynergies: [
      'Pair with adequate rest and hydration during recovery'
    ],
    precautions: [
      'Prescription-only medicine. Do not use if allergic to penicillins or beta-lactam antibiotics.'
    ],
    artVariant: 'daily_supplement'
  },
  {
    id: 'form-zithnex-500mg-14',
    slug: 'zithnex-500mg',
    title: 'Zithnex 500mg',
    subtitle: 'Unflavoured 500mg Azithromycin once-daily tablet for physician-guided respiratory and soft-tissue care.',
    category: 'adaptogenic-resilience',
    categoryLabel: 'Clinical Formulations',
    circadianTime: 'Once Daily (Fixed Time)',
    badge: '500mg Tablet',
    sensoryProfile: {
      aroma: 'Neutral',
      texture: 'Film-coated tablet',
      finish: 'Unflavoured'
    },
    duration: 'Prescribed Course',
    overview: 'Zithnex 500mg provides Azithromycin 500mg in a convenient once-daily unflavoured tablet, offering high tissue penetration for prescribed clinical courses.',
    theScience: 'Azithromycin binds to the 50S ribosomal subunit of susceptible microorganisms, halting bacterial protein synthesis with an extended tissue half-life.',
    keyPillars: [
      'Unflavoured 500mg tablet',
      'Convenient once-daily dosing schedule',
      'Strong tissue penetration and stability'
    ],
    components: [
      {
        title: 'Zithnex 500mg Tablets',
        format: 'Blister Strip Pack',
        dailyTiming: 'Once daily at the same time each day',
        purpose: 'Short-course macrolide antibacterial support as prescribed.'
      }
    ],
    botanicalActives: [
      {
        name: 'Azithromycin Dihydrate',
        scientificName: 'Macrolide Antibacterial (500mg)',
        sourceRegion: 'WHO-GMP Certified Facility',
        activeCompound: '500mg Azithromycin',
        therapeuticFunction: 'Inhibits bacterial 50S ribosomal protein synthesis.'
      },
      {
        name: 'Tablet Coating Matrix',
        scientificName: 'Pharmacopeial Excipients',
        sourceRegion: 'Pharmacopeial Grade',
        activeCompound: 'Film Coat',
        therapeuticFunction: 'Masks bitter taste for an unflavoured swallow.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Consistent Daily Timing',
        timing: 'Same Time Daily',
        instruction: 'Take 1 tablet once daily with water, with or without food, as advised by your doctor.'
      },
      {
        step: 2,
        title: 'Avoid Antacid Overlap',
        timing: '2-Hour Gap',
        instruction: 'Avoid taking aluminum- or magnesium-containing antacids within 2 hours of this tablet.'
      }
    ],
    lifestyleSynergies: [
      'Prioritize rest and warm fluids during respiratory recovery'
    ],
    precautions: [
      'Prescription medicine: use only as directed by a physician. Inform your doctor of any macrolide allergy or liver condition.'
    ],
    artVariant: 'daily_supplement'
  },
  {
    id: 'form-acenex-sp-15',
    slug: 'acenex-sp',
    title: 'Acenex SP',
    subtitle: 'Unflavoured triple-action tablet combining Aceclofenac, Paracetamol, and Serratiopeptidase for musculoskeletal relief.',
    category: 'adaptogenic-resilience',
    categoryLabel: 'Clinical Formulations',
    circadianTime: 'Post-Meal (As Prescribed)',
    badge: 'Relief Tablet',
    sensoryProfile: {
      aroma: 'Neutral',
      texture: 'Film-coated tablet',
      finish: 'Unflavoured'
    },
    duration: 'Prescribed Course',
    overview: 'Acenex SP integrates Aceclofenac, Paracetamol, and Serratiopeptidase to address joint discomfort, soft-tissue swelling, and post-injury inflammation.',
    theScience: 'Aceclofenac and Paracetamol modulate prostaglandin-mediated pain signaling, while the proteolytic enzyme Serratiopeptidase assists in clearing inflammatory exudates.',
    keyPillars: [
      'Unflavoured triple-action tablet',
      'Aceclofenac + Paracetamol + Serratiopeptidase',
      'Targets joint stiffness, swelling, and recovery discomfort'
    ],
    components: [
      {
        title: 'Acenex SP Tablets',
        format: 'Alu-Alu / Blister Strip',
        dailyTiming: 'After meals as directed by your physician',
        purpose: 'Supports anti-inflammatory and analgesic relief during recovery.'
      }
    ],
    botanicalActives: [
      {
        name: 'Aceclofenac & Paracetamol',
        scientificName: 'Analgesic & Anti-Inflammatory Complex',
        sourceRegion: 'WHO-GMP Certified Facility',
        activeCompound: 'Aceclofenac 100mg + Paracetamol 325mg',
        therapeuticFunction: 'Inhibits inflammatory mediators to ease pain and fever.'
      },
      {
        name: 'Serratiopeptidase',
        scientificName: 'Proteolytic Enzyme (15mg)',
        sourceRegion: 'Standardized Enzyme Grade',
        activeCompound: '15mg Serratiopeptidase',
        therapeuticFunction: 'Supports breakdown of abnormal proteins at sites of swelling.'
      }
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: 'Take After Food',
        timing: 'Post-Meal',
        instruction: 'Swallow 1 tablet whole with water after a meal to protect the stomach lining.'
      },
      {
        step: 2,
        title: 'Gentle Recovery',
        timing: 'As Directed',
        instruction: 'Use the lowest effective duration advised by your physician and avoid alcohol.'
      }
    ],
    lifestyleSynergies: [
      'Support joint recovery with gentle mobility exercises once swelling subsides'
    ],
    precautions: [
      'Prescription medicine. Avoid in active peptic ulcer disease, severe kidney/liver impairment, or NSAID sensitivity.'
    ],
    artVariant: 'daily_supplement'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-01',
    slug: 'creating-a-consistent-self-care-routine',
    title: 'The Architecture of an Everyday Wellness Ritual',
    excerpt: 'Why sustainable wellness is never about extreme overhauls, but rather the quiet micro-habits repeated morning and night.',
    category: 'Rituals & Living',
    readTime: '4 min read',
    publishedDate: 'October 12, 2026',
    author: 'Aanya Sharma, Formulations Lead',
    tags: ['Mindfulness', 'Habits', 'Daily Care'],
    content: `
True wellness rarely arrives in a sudden weekend reset or a rigid 14-day restrictive plan. In our fast-moving urban spaces, the human endocrine system responds best not to abrupt shocks, but to deep, steady signals of consistency.

### 1. Anchor to Existing Movements
When building a new ritual—whether taking your metabolic herbal tablet or setting aside 5 minutes for warm botanical tea—anchor it directly to an established routine:
- Boiling water for your morning tea.
- The 10 minutes right after shutting your laptop.
- The warm water running before your evening shower.

### 2. The Power of Tactile Objects
Objects ground us. A hefty amber glass jar, an engraved brass measuring scoop, or the botanical aroma of cedar and lavender create sensory cues that prompt the parasympathetic nervous system to relax. When a ritual feels beautiful to touch and behold, it naturally ceases to be a chore.

### 3. Consistency Over Perfection
If you miss a dose or skip an evening meditation, there is zero room for guilt. Wellness is a lifelong companion, not a pass/fail examination. Return gently to your routine at the next meal.
    `
  },
  {
    id: 'post-02',
    slug: 'understanding-supplement-labels',
    title: 'How to Read a Botanical Label with Discerning Eyes',
    excerpt: 'A practical, science-first guide to cutting through supplement buzzwords and identifying honest botanical standardization.',
    category: 'Formulation & Science',
    readTime: '6 min read',
    publishedDate: 'September 28, 2026',
    author: 'Dr. Vikram Sen, Botanical Research Director',
    tags: ['Transparency', 'Ingredients', 'FSSAI Guide'],
    content: `
Walk down any modern health aisle and you will find bottles competing with aggressive claims: "100% instant fat incinerator", "miracle cure", or "secret ancient powder". At The Wellness House, we believe real wellness requires transparent honesty.

### Look for Standardized Active Biomarkers
A label that simply states "Green Tea Powder 500mg" tells you very little. Was it dried leaf dust, or was it an extract with verified polyphenols? Look for specific percentages such as **50% EGCG** or **60% HCA in Garcinia**. Standardization ensures every batch contains verified therapeutic concentrations.

### Gelatin vs. Fruit Pectin
Many commercial gummies use bovine or porcine gelatin, which melts easily in Indian tropical heat and excludes vegetarian diets. Pectin derived from citrus or apple peels provides a cleaner chew, remains heat-stable, and is 100% plant-based.

### Check the FSSAI License & Lab Testing
In India, reputable food supplements must clearly display their 14-digit FSSAI license number and batch identification. Always look for clarity on manufacturer origin and allergen warnings.
    `
  },
  {
    id: 'post-03',
    slug: 'the-science-of-everyday-weight-balance',
    title: 'Metabolic Balance vs Quick-Fix Diets: What Science Says',
    excerpt: 'Why healthy weight management is fundamentally about circadian rhythm, gut microbiome health, and steady insulin sensitivity.',
    category: 'Metabolic Health',
    readTime: '5 min read',
    publishedDate: 'September 14, 2026',
    author: 'Pooja Iyer, Clinical Nutritionist',
    tags: ['Weight Management', 'Metabolism', 'Gut Health'],
    content: `
We reject the outdated 1990s narrative that weight management is merely an exercise in self-punishment or crash starvation. The human endocrine system is an intricate biological web governed by sleep, stress, gut flora, and nutrient timing.

### The Role of Cortisol and Sleep
When you are chronically sleep-deprived, levels of the satiety hormone leptin plummet while ghrelin (the hunger hormone) surges. Concurrently, elevated cortisol encourages the body to store visceral fat. Supporting restorative sleep with calming botanicals is therefore one of the most effective, yet overlooked, metabolic interventions.

### Gentle Botanical Support
Botanicals like Green Tea catechins and Garcinia work by gently supporting lipid metabolism and mitigating post-prandial oxidative stress. Paired with adequate daily protein, fiber, and 2.5 liters of hydration, they help create a supportive physiological environment for steady body composition goals.
    `
  },
  {
    id: 'post-04',
    slug: 'circadian-chronobiology-and-vitality',
    title: 'The 24-Hour Circadian Chronobiology Guide',
    excerpt: 'How aligning light exposure, meal timing, and botanical protocols with the master suprachiasmatic nucleus transforms daily vitality.',
    category: 'Chronobiology',
    readTime: '7 min read',
    publishedDate: 'August 30, 2026',
    author: 'Dr. Alistair Thorne, Chronobiology Research Associate',
    tags: ['Circadian', 'Sleep Science', 'Light Protocol'],
    content: `
At the core of human vitality lies a cluster of approximately 20,000 neurons in the hypothalamus known as the Suprachiasmatic Nucleus (SCN). This master biological clock orchestrates core body temperature, hormone cascades, digestive enzyme secretion, and cellular autophagy over every 24-hour solar cycle.

### Morning Photoperiodic Calibration (06:30 – 08:30)
Within 60 minutes of waking, exposing the eyes to natural morning photons triggers melanopsin-containing retinal ganglion cells. This suppresses residual melatonin and initiates a healthy Cortisol Awakening Response (CAR), elevating body temperature and sharpening cognitive clarity.

### The Digestive Window & Post-Prandial Motility
Human insulin sensitivity peaks in the late morning and early afternoon. Consuming larger nutrient-dense meals earlier in the day aligns with natural bile production and pancreatic enzymes. Conversely, late-night snacking overtaxes hepatic clock genes and disrupts sleep quality.

### Evening Lux De-escalation
When twilight arrives, minimizing artificial blue-green light spectrums preserves natural pineal melatonin synthesis. Introducing calming botanical infusions such as Chamomile and whole-root Vetiver signals the autonomic nervous system to shift from sympathetic fight-or-flight into parasympathetic restorative digestion.
    `
  }
];

export function getRitualBySlug(slug: string): RitualFormulation | undefined {
  return RITUAL_FORMULATIONS.find((r) => r.slug === slug);
}

export function getRitualsByCategory(category: string): RitualFormulation[] {
  if (!category || category === 'all') return RITUAL_FORMULATIONS;
  return RITUAL_FORMULATIONS.filter((r) => r.category === category);
}

export function searchRituals(query: string): RitualFormulation[] {
  if (!query || query.trim() === '') return RITUAL_FORMULATIONS;
  const q = query.toLowerCase().trim();
  return RITUAL_FORMULATIONS.filter((r) => {
    return (
      r.title.toLowerCase().includes(q) ||
      r.subtitle.toLowerCase().includes(q) ||
      r.overview.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q) ||
      r.botanicalActives.some((b) => b.name.toLowerCase().includes(q))
    );
  });
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
