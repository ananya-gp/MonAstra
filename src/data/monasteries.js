export const SIKKIM_MEDIA = {
  heroBackground: {
    src: '/images/pemayangtse-hero.jpg',
    alt: 'Main shrine of Pemayangtse Monastery framed by Himalayan prayer flags in Sikkim',
    credit: 'Kothanda Srinivasan',
    license: 'CC BY 2.0',
    sourceTitle: 'File:Main Shrine of Pemangytse Gompa with prayer flags.jpg',
  },
  introEditorial: {
    src: '/images/sikkim-prayer-flags.jpg',
    alt: 'Colorful Tibetan Buddhist prayer flags strung across misty Himalayan ridges in Sikkim',
    credit: 'Rohan Mahanta',
    license: 'CC BY-SA 4.0',
    sourceTitle: 'File:Ask, and You Shall Receive.jpg',
  },
  exploreSikkim: {
    src: '/images/sikkim-kangchenjunga.jpg',
    alt: 'High Himalayan glacial peaks of the Kangchenjunga massif rising above Sikkim',
    credit: 'Laluttam',
    license: 'CC BY-SA 4.0',
    sourceTitle: 'File:Glacial field at the foot of the Kanchenjunga.jpg',
  },
  heritagePreservation: {
    src: '/images/sikkim-heritage-detail.jpg',
    alt: 'Intricately carved traditional timber and painted temple facade in Sikkim',
    credit: 'flowcomm',
    license: 'CC BY 2.0',
    sourceTitle: 'File:Detail - Pemayangtse Temple, Sikkim, India (8064111965).jpg',
  },
};

export const DISTRICTS = ['All Districts', 'Gangtok District', 'Gyalshing District'];

export const MONASTERIES = [
  {
    id: 'rumtek-monastery',
    slug: 'rumtek-monastery',
    name: 'Rumtek Monastery',
    tibetanName: 'Dharma Chakra Centre',
    district: 'Gangtok District',
    regionLabel: 'East Sikkim · Near Gangtok',
    location: 'Rumtek, Gangtok District, Sikkim',
    founded: '1734 CE (Rebuilt 1966)',
    lineage: 'Karma Kagyu',
    altitude: 'Approx. 1,500–1,780 m',
    coordinates: [27.2887, 88.5614],
    heroImage: '/images/rumtek-hero.jpg',
    shortDescription:
      'Seat-in-exile of the Gyalwang Karmapa, renowned for its Dharma Chakra Centre, golden stupa, and classical Tibetan monastic architecture.',
    introduction:
      'Set on a forested hillock roughly 24 kilometres southwest of Gangtok, Rumtek Monastery—also known as the Dharma Chakra Centre—stands as one of the largest and most prominent Buddhist monasteries in Sikkim and a major living centre of the Karma Kagyu lineage.',
    historicalOverview:
      'The original monastery at Rumtek was established around 1734 CE under the direction of Changchub Dorje, the 12th Karmapa Lama, before gradually falling into ruin over the generations. In 1959, after leaving Tibet, the 16th Gyalwa Karmapa (Rangjung Rigpe Dorje) settled at the old site in Sikkim. With support from the Chogyal royal family of Sikkim and devotees, construction of the grand new Dharma Chakra Centre was completed in 1966, establishing Rumtek as the primary seat of the Karmapa outside Tibet. The older monastery remains preserved a short walk downhill.',
    culturalSignificance:
      'Rumtek is a vibrant conservatory of Karma Kagyu scholarship, ritual music, and sacred dance. Its courtyard hosts major monastic festivals and Cham dances, while the Karma Shri Nalanda Institute for Higher Buddhist Studies continues classical philosophical training. Inside, the Golden Stupa enshrines the relics of the 16th Gyalwa Karmapa.',
    architecture:
      'Modelled after the traditional Tsurphu Monastery in Tibet, the multi-storey main complex follows classical Tibetan monastic proportions. Expansive prayer halls are supported by tall painted crimson pillars and surrounded by monk quarters around a stone-paved courtyard. Interior walls carry hand-painted murals and thangkas depicting the Karma Kagyu lineage, the Eight Bodhisattvas, and a 10-foot statue of Shakyamuni Buddha flanked by Sariputra and Moggallana.',
    highlights: [
      'Modelled after Tsurphu Monastery in Tibet',
      'Golden Stupa housing relics of the 16th Gyalwa Karmapa',
      'Karma Shri Nalanda Institute for Higher Buddhist Studies',
    ],
    gallery: [
      {
        src: '/images/rumtek-hero.jpg',
        alt: 'Main facade of Rumtek Monastery (Dharma Chakra Centre) in Gangtok district',
        caption: 'The Dharma Chakra Centre rising above terraced gardens near Gangtok.',
        credit: 'Anjan Kumar Kundu',
        license: 'CC BY 4.0',
        sourceTitle: 'File:Rumtek Monastery alias Dharma Chakra Centre near Gangtok, East Sikkim 09.jpg',
      },
      {
        src: '/images/rumtek-courtyard.jpg',
        alt: 'Traditional timber courtyard facade inside Rumtek Monastery',
        caption: 'Painted woodwork, banners, and ceremonial courtyard galleries.',
        credit: 'flowcomm',
        license: 'CC BY 2.0',
        sourceTitle: 'File:Courtyard, Rumtek Temple (8083821399).jpg',
      },
      {
        src: '/images/rumtek-facade.jpg',
        alt: 'Golden rooftop finial and entrance pavilion of Rumtek Monastery',
        caption: 'Gilded roof ornaments and traditional Tibetan timber eaves.',
        credit: 'Sujay25',
        license: 'CC BY-SA 4.0',
        sourceTitle: 'File:Dharmachakra Centre, Rumtek Monastery.jpg',
      },
    ],
  },
  {
    id: 'pemayangtse-monastery',
    slug: 'pemayangtse-monastery',
    name: 'Pemayangtse Monastery',
    tibetanName: 'Perfect Sublime Lotus',
    district: 'Gyalshing District',
    regionLabel: 'West Sikkim · Near Pelling',
    location: 'Pelling, Gyalshing District, Sikkim',
    founded: '1705 CE (Origins c. 1647–1650)',
    lineage: 'Nyingma',
    altitude: 'Hilltop ridge near Pelling (verified elevation unrecorded in archive)',
    coordinates: [27.3044, 88.2528],
    heroImage: '/images/pemayangtse-hero.jpg',
    shortDescription:
      'Premier Nyingma monastery of Sikkim perched above Pelling, celebrated for its seven-tiered wooden Zangdokpalri sculpture and royal lineage.',
    introduction:
      'Meaning "Perfect Sublime Lotus," Pemayangtse Monastery occupies a dramatic ridge near Pelling in Gyalshing District. Historically the foremost Nyingmapa monastery of Sikkim, it overlooks deep river valleys and the historic ruins of Rabdantse.',
    historicalOverview:
      'Pemayangtse traces its origins to a modest shrine known as Tsangkhang, founded around 1647–1650 by Lama Lhatsun Chempo—one of the three revered Tibetan lamas who consecrated Phuntsog Namgyal as the first Chogyal (monarch) of Sikkim at Yuksom in 1642. In 1705, during the reign of the third Chogyal, Chakdor Namgyal, and under the monastery’s first head lama, Khenchen Rolpai Dorje, the shrine was expanded and established on its present hilltop site.',
    culturalSignificance:
      'Built exclusively for the celibate ta-tshang monks of pure Tibetan lineage, Pemayangtse held supreme authority over all other Nyingma monasteries in Sikkim. Its head lama traditionally held the sacred privilege of anointing and crowning the Chogyals of Sikkim. Each winter, its courtyard comes alive during Cham masked dances.',
    architecture:
      'The multi-tiered Tibetan monastic complex features carved timber windows, polychrome guardian murals, and vast collections of antique scriptures, thangkas, and representations of Guru Padmasambhava’s eight manifestations. Its crowning treasure on the top floor is the Zangdokpalri—an intricate seven-tiered painted wooden model of Guru Padmasambhava’s celestial palace, crafted single-handedly over several years by the late Serdup Dungzin Rinpoche and completed in the early 1970s.',
    highlights: [
      'Seven-tiered hand-carved wooden Zangdokpalri palace sculpture',
      'Historic seat that crowned the Chogyals of Sikkim',
      'Premier monastery overseeing the Nyingma order in Sikkim',
    ],
    gallery: [
      {
        src: '/images/pemayangtse-hero.jpg',
        alt: 'Main shrine of Pemayangtse Monastery framed by prayer flags',
        caption: 'The main prayer hall flanked by fluttering prayer flags above Pelling.',
        credit: 'Kothanda Srinivasan',
        license: 'CC BY 2.0',
        sourceTitle: 'File:Main Shrine of Pemangytse Gompa with prayer flags.jpg',
      },
      {
        src: '/images/pemayangtse-entrance.jpg',
        alt: 'Entrance portico of Pemayangtse Gompa',
        caption: 'Ceremonial timber portico and painted lintels of the entrance hall.',
        credit: 'Kothanda Srinivasan',
        license: 'CC BY 2.0',
        sourceTitle: 'File:Entrance to Pemangytse Gompa.jpg',
      },
      {
        src: '/images/pemayangtse-detail.jpg',
        alt: 'Exterior architectural carvings and painted motifs at Pemayangtse Monastery',
        caption: 'Richly polychromed woodwork and auspicious symbols along the upper eaves.',
        credit: 'Amitabha Gupta',
        license: 'CC BY 4.0',
        sourceTitle: 'File:Exterior decorations of Pemayangtse Monastery, Pelling, West Sikkim 01.jpg',
      },
    ],
  },
  {
    id: 'enchey-monastery',
    slug: 'enchey-monastery',
    name: 'Enchey Monastery',
    tibetanName: 'The Solitary Monastery',
    district: 'Gangtok District',
    regionLabel: 'East Sikkim · Gangtok Ridge',
    location: 'Chandmari Ridge, Gangtok, Sikkim',
    founded: 'c. 1840 (Rebuilt 1909–1910)',
    lineage: 'Nyingma (under Pemayangtse)',
    altitude: 'Forested ridge above Gangtok (approx. 3 km northeast of city centre)',
    coordinates: [27.3359, 88.6191],
    heroImage: '/images/enchey-hero.jpg',
    shortDescription:
      'Meaning "Solitary Monastery," this serene pagoda-roofed Nyingma sanctuary stands on a pine-clad ridge overlooking Gangtok and Kangchenjunga.',
    introduction:
      'Perched on a forested ridge roughly three kilometres northeast of central Gangtok, Enchey Monastery—literally "The Solitary Monastery"—was once an isolated hermitage above a quiet mountain hamlet long before Gangtok grew into Sikkim’s capital.',
    historicalOverview:
      'Sacred tradition links the site to Lama Drupthob Karpo, a tantric master famed for his spiritual attainments who established a small hermitage on the ridge after arriving from Maenam Hill in South Sikkim. A modest monastery was founded around 1840, and the present structure was rebuilt between 1909 and 1910 during the reign of Chogyal Sidkeong Tulku Namgyal.',
    culturalSignificance:
      'Affiliated with the Nyingma order under the spiritual jurisdiction of Pemayangtse Monastery, Enchey is revered as a dwelling place of protective deities including Mount Khangchendzonga and Yabdean, subdued by Guru Padmasambhava. Around ninety resident monks maintain its daily liturgy, and each winter (January–February) the monastery hosts the celebrated Chaam masked dance festival.',
    architecture:
      'Enchey blends traditional Tibetan Buddhist monastic architecture with graceful Chinese pagoda-inspired roof tiers crowned by a gleaming golden cupola. Carved wooden lattice windows, vibrant pillars, and inner wall murals of Mahayana and tantric deities illuminate the central prayer hall, while rows of brass prayer wheels line the tranquil perimeter.',
    highlights: [
      'Distinctive tiered pagoda-style golden roof cupola',
      'Annual Chaam masked dance festival on the 18th–19th days of the 12th Tibetan lunar month',
      'Panoramic ridge sightlines toward the Kangchenjunga range',
    ],
    gallery: [
      {
        src: '/images/enchey-hero.jpg',
        alt: 'Enchey Monastery pavilion and golden roof in Gangtok',
        caption: 'The tiered golden cupola and painted facade rising along Gangtok ridge.',
        credit: 'Amitabha Gupta',
        license: 'CC BY 4.0',
        sourceTitle: 'File:Enchey Monastery in Gangtok district, East Sikkim.jpg',
      },
      {
        src: '/images/enchey-courtyard.jpg',
        alt: 'Courtyard and prayer hall entrance of Enchey Gompa',
        caption: 'Stone-paved courtyard where annual Chaam masked dances take place.',
        credit: 'Kothanda Srinivasan',
        license: 'CC BY 2.0',
        sourceTitle: 'File:Courtyard of Enchey Gompa in Gangtok.jpg',
      },
      {
        src: '/images/enchey-chorten.jpg',
        alt: 'Sacred whitewashed chorten on the grounds of Enchey Monastery',
        caption: 'A traditional chorten overlooking the pine slopes of Gangtok.',
        credit: 'Kothanda Srinivasan',
        license: 'CC BY 2.0',
        sourceTitle: 'File:Chorten in Enchey Gompa in Gangtok.jpg',
      },
    ],
  },
  {
    id: 'tashiding-monastery',
    slug: 'tashiding-monastery',
    name: 'Tashiding Monastery',
    tibetanName: 'The Devoted Central Glory',
    district: 'Gyalshing District',
    regionLabel: 'West Sikkim · River Confluence Hill',
    location: 'Tashiding, Gyalshing District, Sikkim',
    founded: '1641 CE',
    lineage: 'Nyingma (Jhang-Ter)',
    altitude: 'Approx. 1,500 m',
    coordinates: [27.3086, 88.2980],
    heroImage: '/images/tashiding-hero.jpg',
    shortDescription:
      'Sikkim’s most revered pilgrimage shrine, crowned atop a heart-shaped hill between the Rathong Chu and Rangeet rivers and lined with sacred Mani stones.',
    introduction:
      'Translating to "The Devoted Central Glory," Tashiding Monastery rests atop a sacred heart-shaped hill rising between the confluence of the Rathong Chu and Rangeet rivers, with Mount Khangchendzonga looming to the north.',
    historicalOverview:
      'Widely revered as the most sacred monastery in Sikkim, Tashiding was founded in 1641 CE by Ngadak Sempa Chempo Phunshok Rigzing—one of the three Tibetan lamas who crowned Sikkim’s first Chogyal at Yuksom—and was later expanded under the third Chogyal, Chakdor Namgyal. Local lore recounts that Guru Padmasambhava blessed the hill in the eighth century as the spiritual navel of Sikkim, choosing the meditation site where an arrow he loosed came to rest.',
    culturalSignificance:
      'Tashiding serves as a parent monastery of the Jhang-Ter lineage of the Nyingma school. Devotees revere the Thonwa-Rang-Drol Chorten ("Saviour by Mere Sight"), believing its sight purifies negative karma. Each spring (February–March), thousands gather for the sacred Bhumchu Festival, when a sealed vessel of holy water is opened to divine the year’s blessings and harvests.',
    architecture:
      'The monastic hilltop brings together the primary Chogyal Lhakhang, the Guru Lhakhang, Tsenkhang Lhakhang, a butter lamp house, and an array of ancient chortens. Long stone pathways are lined with hundreds of weathered Mani stone slabs intricately carved with the mantra "Om Mani Padme Hum." Following Himalayan earthquakes, careful restoration has preserved its traditional load-bearing stone masonry and mud-mortar vernacular craft.',
    highlights: [
      'Home to the sacred Thonwa-Rang-Drol ("Saviour by Mere Sight") Stupa',
      'Annual Bhumchu sacred water ceremony held every spring',
      'Perimeter pathways lined with intricately carved Mani stone slabs',
    ],
    gallery: [
      {
        src: '/images/tashiding-hero.jpg',
        alt: 'Carved Mani stone slabs outside Tashiding Monastery',
        caption: 'Centuries-old Mani stones inscribed with prayers lining the hilltop approach.',
        credit: 'walter callens',
        license: 'CC BY 2.0',
        sourceTitle: 'File:Mani stone slabs outside Tashiding Monastery.jpg',
      },
      {
        src: '/images/tashiding-guru.jpg',
        alt: 'Guru Lhakhang shrine inside Tashiding Monastery complex',
        caption: 'The Guru Lhakhang temple of Guru Padmasambhava within the monastic precinct.',
        credit: 'Anjan Kumar Kundu',
        license: 'CC BY 4.0',
        sourceTitle: 'File:Guru Lhakhang alias the temple of Guru Rinpoche inside Tashiding Monastery premises in West Sikkim 01.jpg',
      },
      {
        src: '/images/tashiding-chorten.jpg',
        alt: 'Sacred chortens and carved inscription slabs at Tashiding Monastery',
        caption: 'Cluster of whitewashed chortens beside carved stone prayer tablets.',
        credit: 'walter callens',
        license: 'CC BY 2.0',
        sourceTitle: 'File:Chorten and inscriptions slabs outside the Tashiding Monastery..jpg',
      },
    ],
  },
  {
    id: 'dubdi-monastery',
    slug: 'dubdi-monastery',
    name: 'Dubdi Monastery',
    tibetanName: 'The Hermit’s Cell (Yuksom Monastery)',
    district: 'Gyalshing District',
    regionLabel: 'West Sikkim · Above Yuksom',
    location: 'Yuksom, Gyalshing District, Sikkim',
    founded: '1701 CE (Ascetic origins mid-17th c.)',
    lineage: 'Nyingma',
    altitude: 'Approx. 2,100 m',
    coordinates: [27.3666, 88.2298],
    heroImage: '/images/dubdi-hero.jpg',
    shortDescription:
      'Oldest monastery in Sikkim, hidden amidst chestnut forests above Yuksom and built as a quiet stone sanctuary for the founding lama Lhatsun Namkha Jigme.',
    introduction:
      'Reaching Dubdi Monastery requires an uphill forest walk through dense chestnut and magnolia groves above historic Yuksom. Known locally as "The Retreat" or "The Hermit’s Cell," Dubdi is widely recognized as the oldest surviving monastery in Sikkim.',
    historicalOverview:
      'Established around 1701 CE during the reign of Sikkim’s second Chogyal, Chakdor Namgyal—with ascetic origins reaching back to the mid-17th century founding of the kingdom—Dubdi was named after its spiritual progenitor, Lhatsun Namkha Jigme. He was one of the three venerable lamas who met at Norbugang in Yuksom in 1642 to consecrate Phuntsog Namgyal as Sikkim’s first monarch.',
    culturalSignificance:
      'Dubdi occupies the quiet origin point of Sikkim’s Buddhist pilgrimage circuit, linking Norbugang Chorten, Pemayangtse, Tashiding, and Khecheopalri Lake. Preserved with conservation support from the Archaeological Survey of India, the secluded hilltop retains an unhurried, contemplative atmosphere.',
    architecture:
      'Unlike larger multi-winged monasteries, Dubdi is an intimate, square-planned two-storey stone structure facing south, crowned by a flat roof and a distinctive tapering bell-shaped tower. Its interior walls preserve traditional murals of saints, Mahasiddhas, and protecting deities, alongside rare manuscripts, statues of the three founding lamas, and the Kangso Lhakhang shrine dedicated to Vajra Varahi.',
    highlights: [
      'Widely recognized as the oldest monastery in Sikkim (est. 1701 CE)',
      'Square-plan two-storey stone tower tucked in Yuksom forest ridge',
      'Houses rare early manuscripts and statues of Sikkim’s three founding lamas',
    ],
    gallery: [
      {
        src: '/images/dubdi-hero.jpg',
        alt: 'Dubdi Monastery standing atop a forested clearing in Yuksom',
        caption: 'The two-storey stone sanctuary encircled by Yuksom’s mountain forests.',
        credit: 'Amitabha Gupta',
        license: 'CC BY 4.0',
        sourceTitle: 'File:Dubde alias Dubdi Monastery, Yuksom, West Sikkim 01.jpg',
      },
      {
        src: '/images/dubdi-facade.jpg',
        alt: 'Close architectural view of Dubdi Monastery timber balcony and stone masonry',
        caption: 'Stone masonry and carved upper timber gallery under the tapering roof.',
        credit: 'Amitabha Gupta',
        license: 'CC BY 4.0',
        sourceTitle: 'File:Dubde alias Dubdi Monastery, Yuksom, West Sikkim 02.jpg',
      },
      {
        src: '/images/dubdi-shrine.jpg',
        alt: 'Detail of Dubdi Monastery exterior and shrine doorway',
        caption: 'Muted mountain light across the ancient stone walls and painted portals.',
        credit: 'Amitabha Gupta',
        license: 'CC BY 4.0',
        sourceTitle: 'File:Dubde alias Dubdi Monastery, Yuksom, West Sikkim 03.jpg',
      },
    ],
  },
];

export const IMAGE_ATTRIBUTIONS = [
  {
    subject: 'Rumtek Monastery',
    credits: 'Anjan Kumar Kundu (CC BY 4.0), flowcomm (CC BY 2.0), Sujay25 (CC BY-SA 4.0) via Wikimedia Commons',
  },
  {
    subject: 'Pemayangtse Monastery',
    credits: 'Kothanda Srinivasan (CC BY 2.0), Amitabha Gupta (CC BY 4.0), flowcomm (CC BY 2.0), Prof Ranga Sai (CC BY-SA 4.0) via Wikimedia Commons',
  },
  {
    subject: 'Enchey Monastery',
    credits: 'Amitabha Gupta (CC BY 4.0), Kothanda Srinivasan (CC BY 2.0), Didier Trécherel (CC BY-SA 4.0) via Wikimedia Commons',
  },
  {
    subject: 'Tashiding Monastery',
    credits: 'walter callens (CC BY 2.0), Anjan Kumar Kundu (CC BY 4.0), Kothanda Srinivasan (CC BY 2.0) via Wikimedia Commons',
  },
  {
    subject: 'Dubdi Monastery',
    credits: 'Amitabha Gupta (CC BY 4.0) via Wikimedia Commons',
  },
  {
    subject: 'Sikkim Historical & Landscape Plates',
    credits: 'Joseph Dalton Hooker 1854 (Public Domain), 1930s Sikkim Collection (Public Domain), Rohan Mahanta (CC BY-SA 4.0), Laluttam (CC BY-SA 4.0) via Wikimedia Commons',
  },
];
