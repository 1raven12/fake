// The "Sahte Yemek Pazarı" (fake food marketplace) taxonomy. Every node here
// is a fictional cuisine/region grouping used to generate fictional
// restaurants and menus (see restaurantGenerator.ts) — no real restaurants,
// brands, or delivery data are represented anywhere in this file.

export type ComplexityProfile = "quick" | "standard" | "hearty" | "complex" | "feast";

export type FoodAtlasNodeType =
  | "continent"
  | "macroRegion"
  | "country"
  | "territory"
  | "region"
  | "city"
  | "diaspora"
  | "cuisineStyle"
  | "restaurantType";

export type FoodAtlasNode = {
  id: string;
  labelTR: string;
  labelEN?: string;
  type: FoodAtlasNodeType;
  parentId?: string;
  tags: string[];
  signatureItems: string[];
  restaurantNameParts: string[];
  menuSections: string[];
  typicalPriceRangeTL: [number, number];
  complexityProfile: ComplexityProfile;
};

type Row = [
  id: string,
  labelTR: string,
  type: FoodAtlasNodeType,
  parentId: string | undefined,
  tags: string[],
  signatureItems: string[],
  nameParts: string[],
  price: [number, number],
  complexity: ComplexityProfile,
];

function fromRow([id, labelTR, type, parentId, tags, signatureItems, restaurantNameParts, typicalPriceRangeTL, complexityProfile]: Row): FoodAtlasNode {
  return {
    id,
    labelTR,
    type,
    parentId,
    tags,
    signatureItems,
    restaurantNameParts,
    menuSections: ["Popüler", "Ana Yemekler", "Yan Ürünler", "Tatlılar", "İçecekler"],
    typicalPriceRangeTL,
    complexityProfile,
  };
}

function fromRows(rows: Row[]): FoodAtlasNode[] {
  return rows.map(fromRow);
}

// ---------------------------------------------------------------------------
// Roots (continents / continental groupings). Türkiye is kept as its own
// root, distinct from Avrupa/Asya, matching the umbrella browse list.
// ---------------------------------------------------------------------------

const ROOTS: Row[] = [
  ["turkiye", "Türkiye", "continent", undefined, ["türk mutfağı"], [], [], [80, 600], "hearty"],
  ["avrupa", "Avrupa", "continent", undefined, ["avrupa"], [], [], [100, 700], "standard"],
  ["orta-dogu", "Orta Doğu", "continent", undefined, ["orta doğu"], [], [], [90, 650], "hearty"],
  ["afrika", "Afrika", "continent", undefined, ["afrika"], [], [], [70, 550], "hearty"],
  ["asya", "Asya", "continent", undefined, ["asya"], [], [], [80, 600], "standard"],
  ["amerika", "Kuzey Amerika", "continent", undefined, ["amerika"], [], [], [90, 650], "hearty"],
  ["latin-amerika", "Latin Amerika", "continent", undefined, ["latin amerika"], [], [], [80, 600], "hearty"],
  ["karayipler", "Karayipler", "continent", undefined, ["karayip"], [], [], [90, 600], "hearty"],
  ["okyanusya", "Okyanusya", "continent", undefined, ["okyanusya"], [], [], [100, 650], "standard"],
  ["kuzey-arktik", "Kuzey / Arktik", "continent", undefined, ["arktik", "kuzey"], [], [], [150, 850], "complex"],
  ["antarktika", "Antarktika", "continent", undefined, ["antarktika", "expedition"], [], [], [80, 420], "standard"],
];

// ---------------------------------------------------------------------------
// Macro-regions
// ---------------------------------------------------------------------------

const MACRO_REGIONS: Row[] = [
  ["bati-avrupa", "Batı Avrupa", "macroRegion", "avrupa", ["batı avrupa"], [], [], [120, 750], "standard"],
  ["guney-avrupa", "Güney Avrupa", "macroRegion", "avrupa", ["akdeniz", "güney avrupa"], [], [], [110, 700], "standard"],
  ["dogu-avrupa", "Doğu Avrupa", "macroRegion", "avrupa", ["doğu avrupa"], [], [], [90, 550], "hearty"],
  ["balkanlar", "Balkanlar", "macroRegion", "avrupa", ["balkan"], [], [], [90, 550], "hearty"],
  ["baltik", "Baltık", "macroRegion", "avrupa", ["baltık"], [], [], [100, 550], "standard"],
  ["kafkasya", "Kafkasya", "macroRegion", "avrupa", ["kafkas"], [], [], [100, 600], "hearty"],
  ["iskandinavya", "İskandinavya", "macroRegion", "avrupa", ["i̇skandinav", "nordic"], [], [], [150, 800], "standard"],
  ["korfez", "Körfez Ülkeleri", "macroRegion", "orta-dogu", ["körfez"], [], [], [120, 800], "complex"],
  ["levant", "Levant", "macroRegion", "orta-dogu", ["levant", "doğu akdeniz"], [], [], [90, 600], "hearty"],
  ["kuzey-afrika", "Kuzey Afrika", "macroRegion", "afrika", ["kuzey afrika", "mağrip"], [], [], [80, 550], "hearty"],
  ["bati-afrika", "Batı Afrika", "macroRegion", "afrika", ["batı afrika"], [], [], [70, 500], "hearty"],
  ["dogu-afrika", "Doğu Afrika", "macroRegion", "afrika", ["doğu afrika"], [], [], [70, 500], "feast"],
  ["guney-afrika-bolgesi", "Güney Afrika Bölgesi", "macroRegion", "afrika", ["güney afrika"], [], [], [80, 550], "hearty"],
  ["orta-afrika", "Orta Afrika", "macroRegion", "afrika", ["orta afrika"], [], [], [70, 500], "hearty"],
  ["guneydogu-asya", "Güneydoğu Asya", "macroRegion", "asya", ["güneydoğu asya"], [], [], [80, 550], "standard"],
  ["dogu-asya", "Doğu Asya", "macroRegion", "asya", ["doğu asya"], [], [], [90, 650], "standard"],
  ["guney-asya", "Güney Asya", "macroRegion", "asya", ["güney asya"], [], [], [80, 600], "hearty"],
  ["orta-asya", "Orta Asya", "macroRegion", "asya", ["orta asya"], [], [], [90, 550], "hearty"],
  ["abd-kanada", "ABD & Kanada", "macroRegion", "amerika", ["kuzey amerika"], [], [], [120, 750], "hearty"],
  ["orta-amerika", "Orta Amerika", "macroRegion", "latin-amerika", ["orta amerika"], [], [], [80, 550], "standard"],
  ["guney-amerika", "Güney Amerika", "macroRegion", "latin-amerika", ["güney amerika"], [], [], [90, 650], "hearty"],
  ["avustralasya", "Avustralasya", "macroRegion", "okyanusya", ["avustralasya"], [], [], [120, 700], "standard"],
  ["pasifik-adalari", "Pasifik Adaları", "macroRegion", "okyanusya", ["pasifik adaları"], [], [], [100, 650], "standard"],
  ["kuzey-atlantik", "Kuzey Atlantik", "macroRegion", "kuzey-arktik", ["kuzey atlantik", "arktik"], [], [], [180, 900], "complex"],
  ["kutup-bolgesi", "Kutup Bölgesi", "macroRegion", "kuzey-arktik", ["kutup", "arktik"], [], [], [150, 800], "complex"],
  ["marmara", "Marmara", "region", "turkiye", ["marmara"], [], [], [90, 600], "standard"],
  ["ege", "Ege", "region", "turkiye", ["ege"], [], [], [90, 600], "standard"],
  ["akdeniz-bolgesi", "Akdeniz Bölgesi", "region", "turkiye", ["akdeniz"], [], [], [90, 650], "hearty"],
  ["ic-anadolu", "İç Anadolu", "region", "turkiye", ["iç anadolu"], [], [], [80, 550], "hearty"],
  ["karadeniz", "Karadeniz", "region", "turkiye", ["karadeniz"], [], [], [80, 550], "standard"],
  ["guneydogu-anadolu", "Güneydoğu Anadolu", "region", "turkiye", ["güneydoğu anadolu"], [], [], [100, 700], "hearty"],
  ["dogu-anadolu", "Doğu Anadolu", "region", "turkiye", ["doğu anadolu"], [], [], [80, 550], "hearty"],
];

// ---------------------------------------------------------------------------
// Countries / territories / cultural regions
// ---------------------------------------------------------------------------

const COUNTRIES: Row[] = [
  // Batı Avrupa
  ["almanya", "Almanya", "country", "bati-avrupa", ["alman", "ekmek", "sosis"], ["Currywurst", "Pretzel", "Schnitzel", "Sauerkraut", "Alman Ekmeği"], ["Berlin Fırın", "Bavyera Sofrası", "Rhein Mutfağı"], [90, 500], "standard"],
  ["fransa", "Fransa", "country", "bati-avrupa", ["fransız", "bistro"], ["Kruvasan", "Baget", "Quiche", "Ratatouille", "Crème Brûlée"], ["Paris Bistrosu", "Provence Sofrası", "Sen Nehri Kahvesi"], [110, 650], "complex"],
  ["hollanda", "Hollanda", "country", "bati-avrupa", ["hollanda", "peynir"], ["Stroopwafel", "Hollanda Peyniri", "Patates Kroket", "Frikandel"], ["Amsterdam Kanal Mutfağı", "Delft Sofrası"], [90, 480], "standard"],
  ["belcika", "Belçika", "country", "bati-avrupa", ["belçika", "waffle"], ["Belçika Waffle", "Midye Tencere", "Belçika Çikolatası", "Patates Kızartması"], ["Brüksel Waffle Evi", "Flaman Sofrası"], [90, 500], "standard"],
  ["isvicre", "İsviçre", "country", "bati-avrupa", ["i̇sviçre", "peynir"], ["Peynir Fondü", "Röşti", "İsviçre Çikolatası", "Raclette"], ["Alp Sofrası", "Zürih Kahvesi"], [140, 750], "complex"],
  ["avusturya", "Avusturya", "country", "bati-avrupa", ["avusturya", "pastane"], ["Wiener Schnitzel", "Sachertorte", "Strudel", "Goulash"], ["Viyana Pastanesi", "Alp Sofrası"], [110, 600], "complex"],
  ["ingiltere", "İngiltere", "country", "bati-avrupa", ["i̇ngiliz", "pub", "kahvaltı"], ["Fish and Chips", "İngiliz Kahvaltısı", "Shepherd's Pie", "Scone"], ["Londra Pub Mutfağı", "Thames Sofrası"], [90, 550], "hearty"],
  ["iskocya", "İskoçya", "country", "bati-avrupa", ["i̇skoç", "pastane"], ["Haggis", "İskoç Somonu", "Shortbread", "Scotch Broth"], ["İskoç Fırını", "Highland Sofrası"], [90, 550], "hearty"],
  ["irlanda", "İrlanda", "country", "bati-avrupa", ["i̇rlanda", "kahvaltı"], ["İrlanda Güveci", "İrlanda Kahvaltısı", "Soda Ekmeği", "Colcannon"], ["Dublin Meyhanesi", "Yeşil Ada Sofrası"], [90, 520], "hearty"],
  // Güney Avrupa
  ["italya", "İtalya", "country", "guney-avrupa", ["i̇talyan", "pasta"], ["Margherita Pizza", "Spagetti Carbonara", "Tiramisu", "Risotto", "Lazanya"], ["Napoli Fırını", "Toskana Sofrası", "Sicilya Mutfağı"], [110, 650], "complex"],
  ["ispanya", "İspanya", "country", "guney-avrupa", ["i̇spanyol", "tapas"], ["Paella", "Tapas Tabağı", "Churros", "Tortilla Española"], ["Madrid Tapas Evi", "Barselona Sofrası"], [110, 650], "complex"],
  ["portekiz", "Portekiz", "country", "guney-avrupa", ["portekiz", "deniz ürünleri"], ["Pastel de Nata", "Bacalhau", "Portekiz Balık Tabağı", "Francesinha"], ["Lizbon Balıkçısı", "Porto Sofrası"], [100, 600], "hearty"],
  ["yunanistan", "Yunanistan", "country", "guney-avrupa", ["yunan", "meze"], ["Gyros", "Musakka", "Yunan Salatası", "Baklava"], ["Ege Meyhanesi", "Akropol Sofrası"], [90, 550], "hearty"],
  ["malta", "Malta", "country", "guney-avrupa", ["malta", "akdeniz"], ["Malta Böreği", "Fenkata Güveç", "Malta Ekmeği"], ["Valletta Sofrası"], [90, 500], "standard"],
  // Doğu Avrupa
  ["polonya", "Polonya", "country", "dogu-avrupa", ["polonya", "pierogi"], ["Pierogi", "Bigos", "Kielbasa", "Paczki"], ["Varşova Pierogi Evi", "Krakow Sofrası"], [80, 480], "hearty"],
  ["ukrayna", "Ukrayna", "country", "dogu-avrupa", ["ukrayna", "borscht"], ["Borscht Çorbası", "Vareniki", "Holubtsi", "Ukrayna Ekmeği"], ["Kiev Vareniki Evi", "Dinyeper Sofrası"], [80, 480], "hearty"],
  ["macaristan", "Macaristan", "country", "dogu-avrupa", ["macar", "güveç"], ["Gulaş", "Langos", "Macar Simidi", "Paprikash"], ["Budapeşte Sofrası", "Tuna Kıyısı Mutfağı"], [80, 480], "hearty"],
  ["cek-cumhuriyeti", "Çekya", "country", "dogu-avrupa", ["çek", "bira"], ["Trdelník", "Çek Gulaşı", "Knedlíky"], ["Prag Sofrası", "Bohemya Mutfağı"], [80, 480], "hearty"],
  ["slovakya", "Slovakya", "country", "dogu-avrupa", ["slovak"], ["Bryndzové Halušky", "Slovak Çorbası"], ["Tatra Sofrası"], [80, 460], "standard"],
  ["romanya", "Romanya", "country", "dogu-avrupa", ["romen", "güveç"], ["Sarmale", "Mici Köfte", "Papanași"], ["Bükreş Sofrası", "Transilvanya Mutfağı"], [80, 480], "hearty"],
  ["rusya", "Rusya", "country", "dogu-avrupa", ["rus", "çorba"], ["Borscht", "Pelmeni", "Blini", "Rus Salatası"], ["Moskova Sofrası", "Ural Mutfağı"], [90, 550], "hearty"],
  // Balkanlar
  ["sirbistan", "Sırbistan", "country", "balkanlar", ["balkan", "ızgara"], ["Ćevapi", "Sırp Salatası", "Pljeskavica"], ["Belgrad Izgara Evi"], [80, 480], "hearty"],
  ["hirvatistan", "Hırvatistan", "country", "balkanlar", ["balkan", "deniz ürünleri"], ["Hırvat Balık Tabağı", "Štrukli", "Ćevapi"], ["Adriyatik Sofrası"], [90, 500], "standard"],
  ["bosna-hersek", "Bosna Hersek", "country", "balkanlar", ["balkan"], ["Burek", "Ćevapi", "Bosna Kahvesi"], ["Saraybosna Börekçisi"], [80, 480], "hearty"],
  ["arnavutluk", "Arnavutluk", "country", "balkanlar", ["balkan"], ["Arnavut Böreği", "Tavë Kosi"], ["Tiran Sofrası"], [80, 460], "standard"],
  ["bulgaristan", "Bulgaristan", "country", "balkanlar", ["balkan", "yoğurt"], ["Şopska Salata", "Banitsa", "Bulgar Yoğurdu"], ["Sofya Sofrası"], [80, 460], "standard"],
  ["kuzey-makedonya", "Kuzey Makedonya", "country", "balkanlar", ["balkan"], ["Makedon Güveci", "Ajvar"], ["Üsküp Sofrası"], [80, 460], "standard"],
  ["slovenya", "Slovenya", "country", "balkanlar", ["balkan", "alp"], ["Potica", "Slovenya Güveci"], ["Ljubljana Sofrası"], [90, 500], "standard"],
  ["karadag", "Karadağ", "country", "balkanlar", ["balkan", "deniz ürünleri"], ["Karadağ Balık Tabağı", "Njeguški Pršut"], ["Kotor Sofrası"], [90, 500], "standard"],
  ["kosova", "Kosova", "country", "balkanlar", ["balkan"], ["Flija", "Kosova Izgarası"], ["Priştine Sofrası"], [80, 460], "hearty"],
  // Baltık
  ["estonya", "Estonya", "country", "baltik", ["baltık"], ["Estonya Çavdar Ekmeği", "Kama"], ["Tallinn Sofrası"], [90, 480], "standard"],
  ["letonya", "Letonya", "country", "baltik", ["baltık"], ["Letonya Çorbası", "Piragi"], ["Riga Sofrası"], [90, 480], "standard"],
  ["litvanya", "Litvanya", "country", "baltik", ["baltık"], ["Cepelinai", "Litvanya Çorbası"], ["Vilnius Sofrası"], [90, 480], "standard"],
  // Kafkasya
  ["gurcistan", "Gürcistan", "country", "kafkasya", ["gürcü", "khachapuri"], ["Khachapuri", "Khinkali", "Gürcü Çorbası", "Churchkhela"], ["Tiflis Khachapuri Evi", "Kafkas Sofrası"], [90, 550], "hearty"],
  ["ermenistan", "Ermenistan", "country", "kafkasya", ["ermeni", "kafkas"], ["Ermeni Lahmacunu", "Dolma", "Gata"], ["Erivan Sofrası"], [90, 500], "hearty"],
  ["azerbaycan", "Azerbaycan", "country", "kafkasya", ["azeri", "kebap"], ["Azeri Plov", "Azeri Kebabı", "Dolma"], ["Bakü Sofrası"], [90, 550], "hearty"],
  // İskandinavya
  ["isvec", "İsveç", "country", "iskandinavya", ["i̇sveç", "nordic"], ["İsveç Köftesi", "Gravlax", "Kanelbulle"], ["Stockholm Sofrası", "Nordic Mutfağı"], [140, 750], "standard"],
  ["norvec", "Norveç", "country", "iskandinavya", ["norveç", "balık"], ["Norveç Somonu", "Fårikål", "Lefse"], ["Fiyort Balıkçısı"], [150, 800], "hearty"],
  ["danimarka", "Danimarka", "country", "iskandinavya", ["danimarka", "açık sandviç"], ["Smørrebrød", "Danimarka Pastası", "Frikadeller"], ["Kopenhag Sandviç Evi"], [130, 700], "standard"],
  ["finlandiya", "Finlandiya", "country", "iskandinavya", ["fin", "nordic"], ["Karjalanpiirakka", "Fin Somon Çorbası"], ["Helsinki Sofrası"], [130, 700], "standard"],
  ["izlanda", "İzlanda", "country", "iskandinavya", ["i̇zlanda", "balık"], ["İzlanda Balık Çorbası", "Skyr", "İzlanda Ekmeği"], ["Reykjavik Sofrası"], [150, 800], "hearty"],
  // Körfez
  ["suudi-arabistan", "Suudi Arabistan", "country", "korfez", ["körfez", "kebap"], ["Kabsa", "Şevarma", "Hurma Tatlısı"], ["Riyad Sofrası", "Hicaz Mutfağı"], [110, 700], "complex"],
  ["birlesik-arap-emirlikleri", "BAE", "country", "korfez", ["körfez"], ["Machboos", "Luqaimat", "Şevarma"], ["Dubai Sofrası", "Körfez Mutfağı"], [120, 750], "complex"],
  ["kuveyt", "Kuveyt", "country", "korfez", ["körfez"], ["Kuveyt Machboos", "Kuveyt Pilavı"], ["Kuveyt Sofrası"], [110, 700], "complex"],
  ["katar", "Katar", "country", "korfez", ["körfez"], ["Katar Machboos", "Balaleet"], ["Doha Sofrası"], [120, 750], "complex"],
  ["umman", "Umman", "country", "korfez", ["körfez"], ["Umman Şuvası", "Umman Halvası"], ["Maskat Sofrası"], [110, 700], "complex"],
  ["bahreyn", "Bahreyn", "country", "korfez", ["körfez"], ["Bahreyn Machboos", "Bahreyn Balık Tabağı"], ["Manama Sofrası"], [110, 700], "complex"],
  ["yemen", "Yemen", "country", "korfez", ["yemen", "kebap"], ["Yemen Mandi", "Yemen Fahsası"], ["Sana Sofrası"], [90, 550], "hearty"],
  // Levant
  ["lubnan", "Lübnan", "country", "levant", ["lübnan", "meze"], ["Humus", "Tabbule", "Şevarma", "Baklava"], ["Beyrut Meze Evi", "Sedir Sofrası"], [90, 550], "hearty"],
  ["suriye", "Suriye", "country", "levant", ["suriye", "kebap"], ["Şam Tatlısı", "Suriye Kebabı", "Humus"], ["Şam Sofrası"], [80, 500], "hearty"],
  ["urdun", "Ürdün", "country", "levant", ["ürdün", "kebap"], ["Mansaf", "Ürdün Falafeli"], ["Amman Sofrası"], [90, 550], "hearty"],
  ["dogu-akdeniz-mutfagi", "Doğu Akdeniz Mutfağı", "region", "levant", ["doğu akdeniz", "meze"], ["Falafel", "Humus", "Zeytinyağlı Sarma", "Baklava"], ["Doğu Akdeniz Sofrası"], [90, 550], "hearty"],
  ["irak", "Irak", "country", "orta-dogu", ["ırak", "kebap"], ["Irak Kebabı", "Masgouf", "Irak Pilavı"], ["Bağdat Sofrası"], [90, 550], "hearty"],
  ["iran", "İran", "country", "orta-dogu", ["i̇ran", "kebap"], ["Çelo Kebap", "İran Pilavı", "Fesenjan"], ["Tahran Sofrası", "Pers Mutfağı"], [100, 600], "hearty"],
  // Kuzey Afrika
  ["fas", "Fas", "country", "kuzey-afrika", ["fas", "tajine"], ["Tajine", "Kuskus", "Fas Çayı", "Pastilla"], ["Marakeş Sofrası", "Fas Tajine Evi"], [90, 550], "complex"],
  ["cezayir", "Cezayir", "country", "kuzey-afrika", ["cezayir", "kuskus"], ["Cezayir Kuskusu", "Şakşuka", "Cezayir Böreği"], ["Cezayir Sofrası"], [80, 500], "hearty"],
  ["tunus", "Tunus", "country", "kuzey-afrika", ["tunus", "acı"], ["Tunus Kuskusu", "Brik", "Şakşuka"], ["Tunus Sofrası"], [80, 500], "hearty"],
  ["libya", "Libya", "country", "kuzey-afrika", ["libya"], ["Libya Çorbası", "Libya Kuskusu"], ["Trablus Sofrası"], [80, 480], "standard"],
  ["misir", "Mısır", "country", "kuzey-afrika", ["mısır", "sokak"], ["Koşarî", "Falafel", "Mısır Güveci"], ["Kahire Sokak Mutfağı", "Nil Sofrası"], [70, 450], "standard"],
  ["sudan", "Sudan", "country", "kuzey-afrika", ["sudan"], ["Sudan Güveci", "Ful Medames"], ["Hartum Sofrası"], [70, 450], "standard"],
  // Batı Afrika
  ["nijerya", "Nijerya", "country", "bati-afrika", ["nijerya", "jollof"], ["Jollof Pilav", "Suya", "Egusi Çorbası"], ["Lagos Jollof Evi", "Batı Afrika Sofrası"], [70, 480], "hearty"],
  ["gana", "Gana", "country", "bati-afrika", ["gana", "jollof"], ["Gana Jollof", "Waakye", "Kelewele"], ["Accra Sofrası"], [70, 480], "hearty"],
  ["senegal", "Senegal", "country", "bati-afrika", ["senegal"], ["Thieboudienne", "Yassa Tavuk"], ["Dakar Sofrası"], [70, 480], "hearty"],
  ["fildisi-sahili", "Fildişi Sahili", "country", "bati-afrika", ["batı afrika"], ["Attiéké", "Fildişi Güveci"], ["Abidjan Sofrası"], [70, 460], "standard"],
  ["mali", "Mali", "country", "bati-afrika", ["batı afrika"], ["Mali Pilavı", "Mafé Güveci"], ["Bamako Sofrası"], [70, 450], "standard"],
  // Doğu Afrika
  ["etiyopya", "Etiyopya", "country", "dogu-afrika", ["etiyopya", "injera"], ["Injera", "Doro Wat", "Etiyopya Kahvesi"], ["Addis Ababa İnjera Evi", "Etiyopya Sofrası"], [80, 500], "feast"],
  ["eritre", "Eritre", "country", "dogu-afrika", ["eritre", "injera"], ["Eritre İnjerası", "Zigni Güveç"], ["Asmara Sofrası"], [80, 480], "feast"],
  ["kenya", "Kenya", "country", "dogu-afrika", ["kenya"], ["Ugali", "Nyama Choma", "Kenya Çayı"], ["Nairobi Sofrası"], [70, 460], "hearty"],
  ["tanzanya", "Tanzanya", "country", "dogu-afrika", ["tanzanya"], ["Tanzanya Pilavı", "Nyama Choma"], ["Zanzibar Sofrası"], [70, 460], "hearty"],
  ["uganda", "Uganda", "country", "dogu-afrika", ["uganda"], ["Matoke", "Uganda Güveci"], ["Kampala Sofrası"], [70, 450], "standard"],
  ["somali", "Somali", "country", "dogu-afrika", ["somali"], ["Somali Pilavı", "Sambusa"], ["Mogadişu Sofrası"], [70, 460], "hearty"],
  // Güney Afrika
  ["guney-afrika-cumhuriyeti", "Güney Afrika", "country", "guney-afrika-bolgesi", ["güney afrika", "ızgara"], ["Braai Izgara", "Bobotie", "Biltong"], ["Cape Town Izgara Evi"], [90, 550], "hearty"],
  ["zambiya", "Zambiya", "country", "guney-afrika-bolgesi", ["güney afrika"], ["Nshima", "Zambiya Güveci"], ["Lusaka Sofrası"], [70, 450], "standard"],
  ["zimbabve", "Zimbabve", "country", "guney-afrika-bolgesi", ["güney afrika"], ["Sadza", "Zimbabve Güveci"], ["Harare Sofrası"], [70, 450], "standard"],
  // Orta Afrika
  ["kongo", "Kongo", "country", "orta-afrika", ["orta afrika"], ["Kongo Güveci", "Fufu"], ["Kinşasa Sofrası"], [70, 450], "standard"],
  ["kamerun", "Kamerun", "country", "orta-afrika", ["orta afrika"], ["Ndolé Güveci", "Kamerun Pilavı"], ["Yaunde Sofrası"], [70, 450], "standard"],
  ["ruanda", "Ruanda", "country", "orta-afrika", ["orta afrika"], ["Ruanda Güveci", "Ugali"], ["Kigali Sofrası"], [70, 450], "standard"],
  // Güneydoğu Asya
  ["tayland", "Tayland", "country", "guneydogu-asya", ["tay", "curry", "acı"], ["Pad Thai", "Yeşil Tay Curry", "Tom Yum Çorbası", "Mango Sticky Rice"], ["Bangkok Sokak Mutfağı", "Tay Curry Evi"], [80, 500], "hearty"],
  ["vietnam", "Vietnam", "country", "guneydogu-asya", ["vietnam", "pho"], ["Pho Çorbası", "Bánh Mì", "Vietnam Baharatlı Rulo"], ["Hanoi Pho Evi", "Saygon Sokak Mutfağı"], [70, 450], "standard"],
  ["filipinler", "Filipinler", "country", "guneydogu-asya", ["filipin"], ["Adobo", "Lumpia", "Halo-Halo"], ["Manila Sofrası"], [70, 450], "standard"],
  ["endonezya", "Endonezya", "country", "guneydogu-asya", ["endonezya", "acı"], ["Nasi Goreng", "Rendang", "Satay"], ["Bali Sofrası", "Cakarta Mutfağı"], [70, 460], "hearty"],
  ["malezya", "Malezya", "country", "guneydogu-asya", ["malezya"], ["Nasi Lemak", "Laksa", "Satay"], ["Kuala Lumpur Sofrası"], [70, 460], "hearty"],
  ["singapur", "Singapur", "country", "guneydogu-asya", ["singapur", "fusion"], ["Hainan Tavuklu Pilav", "Laksa", "Singapur Noodle"], ["Singapur Sokak Mutfağı"], [90, 550], "standard"],
  ["myanmar", "Myanmar", "country", "guneydogu-asya", ["myanmar"], ["Mohinga", "Myanmar Salatası"], ["Yangon Sofrası"], [70, 440], "standard"],
  ["kamboçya", "Kamboçya", "country", "guneydogu-asya", ["kamboçya"], ["Amok Balık", "Kamboçya Çorbası"], ["Phnom Penh Sofrası"], [70, 440], "standard"],
  ["laos", "Laos", "country", "guneydogu-asya", ["laos"], ["Laos Salatası", "Laos Pilavı"], ["Vientiane Sofrası"], [70, 440], "standard"],
  ["brunei", "Brunei", "country", "guneydogu-asya", ["brunei"], ["Brunei Pilavı", "Ambuyat"], ["Bandar Sofrası"], [80, 480], "standard"],
  ["dogu-timor", "Doğu Timor", "country", "guneydogu-asya", ["doğu timor"], ["Timor Güveci", "Timor Balığı"], ["Dili Sofrası"], [70, 440], "standard"],
  // Doğu Asya
  ["japonya", "Japonya", "country", "dogu-asya", ["japon", "ramen", "sushi"], ["Ramen", "Sushi", "Gyoza", "Tempura", "Onigiri"], ["Tokyo Ramen Evi", "Osaka Sokak Mutfağı", "Kyoto Suşi Barı"], [90, 600], "hearty"],
  ["kore", "Kore", "country", "dogu-asya", ["kore", "acı"], ["Bibimbap", "Kore Fırın Tavuğu", "Kimchi", "Tteokbokki"], ["Seul Sokak Mutfağı", "Kore Izgara Evi"], [90, 550], "hearty"],
  ["cin", "Çin", "country", "dogu-asya", ["çin", "noodle"], ["Sichuan Noodle", "Dim Sum", "Pekin Ördeği", "Kung Pao Tavuk"], ["Pekin Sofrası", "Sichuan Mutfağı", "Şanghay Noodle Evi"], [80, 550], "hearty"],
  ["mogolistan", "Moğolistan", "country", "dogu-asya", ["moğol", "ızgara"], ["Moğol Izgarası", "Buuz Mantı"], ["Ulan Batur Sofrası"], [90, 500], "hearty"],
  ["tayvan", "Tayvan", "country", "dogu-asya", ["tayvan"], ["Beef Noodle", "Bubble Tea", "Tayvan Tavuğu"], ["Taipei Sokak Mutfağı"], [80, 480], "standard"],
  ["hong-kong", "Hong Kong", "territory", "dogu-asya", ["hong kong", "dim sum"], ["Dim Sum", "Hong Kong Waffle", "Wonton Çorbası"], ["Victoria Limanı Sofrası"], [90, 550], "standard"],
  // Güney Asya
  ["hindistan", "Hindistan", "country", "guney-asya", ["hint", "curry", "baharat"], ["Butter Chicken", "Biryani", "Naan", "Samosa", "Dal"], ["Delhi Curry Evi", "Bombay Sokak Mutfağı", "Pencap Sofrası"], [80, 550], "hearty"],
  ["pakistan", "Pakistan", "country", "guney-asya", ["pakistan", "kebap"], ["Pakistan Biryani", "Seekh Kebab", "Nihari"], ["Lahor Sofrası"], [80, 500], "hearty"],
  ["banglades", "Bangladeş", "country", "guney-asya", ["banglades", "balık"], ["Bangladeş Balık Curry", "Biryani"], ["Dakka Sofrası"], [70, 460], "hearty"],
  ["sri-lanka", "Sri Lanka", "country", "guney-asya", ["sri lanka", "curry"], ["Sri Lanka Curry", "Hoppers", "Kottu"], ["Kolombo Sofrası"], [70, 460], "hearty"],
  ["nepal", "Nepal", "country", "guney-asya", ["nepal", "mantı"], ["Momo Mantı", "Dal Bhat", "Nepal Çorbası"], ["Katmandu Momo Evi"], [70, 460], "standard"],
  ["butan", "Bhutan", "country", "guney-asya", ["bhutan"], ["Ema Datshi", "Bhutan Pilavı"], ["Thimphu Sofrası"], [80, 480], "standard"],
  ["maldivler", "Maldivler", "country", "guney-asya", ["maldiv", "deniz ürünleri"], ["Maldiv Balık Curry", "Mas Huni"], ["Male Sofrası"], [100, 600], "hearty"],
  ["tibet-esintili", "Tibet Esintili Mutfak", "region", "guney-asya", ["tibet", "mantı"], ["Tibet Momo", "Thukpa Çorbası"], ["Himalaya Sofrası"], [70, 460], "standard"],
  // Orta Asya
  ["kazakistan", "Kazakistan", "country", "orta-asya", ["orta asya", "et"], ["Beşbarmak", "Kazakistan Mantısı", "Kazan Kebabı"], ["Almatı Sofrası"], [90, 550], "hearty"],
  ["ozbekistan", "Özbekistan", "country", "orta-asya", ["orta asya", "pilav"], ["Özbek Plov", "Somsa", "Laghman"], ["Semerkant Sofrası", "Taşkent Plov Evi"], [80, 500], "hearty"],
  ["turkmenistan", "Türkmenistan", "country", "orta-asya", ["orta asya"], ["Türkmen Pilavı", "Çekdirme"], ["Aşkabat Sofrası"], [80, 480], "hearty"],
  ["kirgizistan", "Kırgızistan", "country", "orta-asya", ["orta asya"], ["Beşbarmak", "Kırgız Mantısı"], ["Bişkek Sofrası"], [80, 480], "hearty"],
  ["tacikistan", "Tacikistan", "country", "orta-asya", ["orta asya"], ["Taciki Plov", "Taciki Çorbası"], ["Duşanbe Sofrası"], [80, 480], "hearty"],
  // ABD & Kanada
  ["abd", "ABD", "country", "abd-kanada", ["amerikan", "burger", "bbq"], ["Cheeseburger", "BBQ Kaburga", "Mac and Cheese", "Cheesecake"], ["New York Slice Evi", "Teksas BBQ Durağı", "Route 66 Diner"], [90, 600], "hearty"],
  ["kanada", "Kanada", "country", "abd-kanada", ["kanada", "poutine"], ["Poutine", "Kanada Akçaağaç Şurubu Tatlısı", "Kanada Sosisi"], ["Toronto Poutine Evi", "Montreal Sofrası"], [90, 550], "hearty"],
  // Orta Amerika (+Meksika)
  ["meksika", "Meksika", "country", "orta-amerika", ["meksika", "taco", "acı"], ["Taco", "Tamale", "Burrito", "Guacamole", "Quesadilla"], ["Meksika Sokak Mutfağı", "Oaxaca Taco Evi"], [70, 480], "hearty"],
  ["guatemala", "Guatemala", "country", "orta-amerika", ["orta amerika"], ["Guatemala Tamalesi", "Pepián Güveç"], ["Antigua Sofrası"], [70, 450], "standard"],
  ["honduras", "Honduras", "country", "orta-amerika", ["orta amerika"], ["Baleada", "Honduras Güveci"], ["Tegucigalpa Sofrası"], [70, 450], "standard"],
  ["el-salvador", "El Salvador", "country", "orta-amerika", ["orta amerika"], ["Pupusa", "El Salvador Salatası"], ["San Salvador Sofrası"], [70, 450], "standard"],
  ["nikaragua", "Nikaragua", "country", "orta-amerika", ["orta amerika"], ["Gallo Pinto", "Nikaragua Güveci"], ["Managua Sofrası"], [70, 450], "standard"],
  ["kosta-rika", "Kosta Rika", "country", "orta-amerika", ["orta amerika"], ["Casado Tabağı", "Kosta Rika Kahvesi"], ["San Jose Sofrası"], [80, 480], "standard"],
  ["panama", "Panama", "country", "orta-amerika", ["orta amerika"], ["Sancocho", "Panama Ceviche"], ["Panama Sofrası"], [80, 480], "standard"],
  // Güney Amerika
  ["brezilya", "Brezilya", "country", "guney-amerika", ["brezilya", "açaí"], ["Feijoada", "Açaí Kase", "Pão de Queijo", "Brezilya Izgarası"], ["Rio Churrasco Evi", "São Paulo Açaí Bar"], [80, 550], "feast"],
  ["arjantin", "Arjantin", "country", "guney-amerika", ["arjantin", "et"], ["Arjantin Bifteği", "Empanada", "Alfajor"], ["Buenos Aires Izgara Evi"], [100, 650], "hearty"],
  ["sili", "Şili", "country", "guney-amerika", ["şili"], ["Şili Ekmek Sandviçi", "Şili Empanadası"], ["Santiago Sofrası"], [80, 500], "standard"],
  ["peru", "Peru", "country", "guney-amerika", ["peru", "ceviche"], ["Ceviche", "Peru Kızarmış Patatesi", "Lomo Saltado"], ["Lima Deniz Mutfağı", "Peru Ceviche Evi"], [90, 600], "standard"],
  ["kolombiya", "Kolombiya", "country", "guney-amerika", ["kolombiya"], ["Bandeja Paisa", "Arepa", "Kolombiya Kahvesi"], ["Bogota Sofrası"], [80, 500], "hearty"],
  ["venezuela", "Venezuela", "country", "guney-amerika", ["venezuela"], ["Arepa", "Venezuela Pilavı"], ["Karakas Sofrası"], [80, 480], "standard"],
  ["ekvador", "Ekvador", "country", "guney-amerika", ["ekvador", "deniz ürünleri"], ["Ekvador Ceviche", "Llapingacho"], ["Quito Sofrası"], [80, 500], "standard"],
  ["bolivya", "Bolivya", "country", "guney-amerika", ["bolivya"], ["Salteña", "Bolivya Güveci"], ["La Paz Sofrası"], [70, 460], "standard"],
  ["paraguay", "Paraguay", "country", "guney-amerika", ["paraguay"], ["Paraguay Sopası", "Chipa"], ["Asuncion Sofrası"], [70, 460], "standard"],
  ["uruguay", "Uruguay", "country", "guney-amerika", ["uruguay", "et"], ["Uruguay Izgarası", "Chivito"], ["Montevideo Izgara Evi"], [90, 550], "hearty"],
  // Karayipler
  ["kuba", "Küba", "country", "karayipler", ["küba", "karayip"], ["Ropa Vieja", "Küba Sandviçi", "Tostones"], ["Havana Sofrası"], [80, 500], "hearty"],
  ["dominik-cumhuriyeti", "Dominik Cumhuriyeti", "country", "karayipler", ["karayip"], ["Sancocho", "Dominik Pilavı"], ["Santo Domingo Sofrası"], [80, 500], "hearty"],
  ["haiti", "Haiti", "country", "karayipler", ["karayip"], ["Griot", "Haiti Pilavı"], ["Port-au-Prince Sofrası"], [70, 460], "standard"],
  ["jamaika", "Jamaika", "country", "karayipler", ["jamaika", "baharatlı"], ["Jerk Tavuk", "Patty", "Jamaika Pilavı"], ["Kingston Jerk Evi"], [80, 500], "hearty"],
  ["porto-riko", "Porto Riko", "country", "karayipler", ["karayip"], ["Mofongo", "Porto Riko Pilavı"], ["San Juan Sofrası"], [80, 500], "standard"],
  ["trinidad-tobago", "Trinidad ve Tobago", "country", "karayipler", ["karayip"], ["Doubles", "Trinidad Pilavı"], ["Port of Spain Sofrası"], [80, 480], "standard"],
  ["bahamalar", "Bahamalar", "country", "karayipler", ["karayip", "deniz ürünleri"], ["Conch Salatası", "Bahama Balık Tabağı"], ["Nassau Sofrası"], [90, 550], "standard"],
  ["barbados", "Barbados", "country", "karayipler", ["karayip", "deniz ürünleri"], ["Flying Fish", "Barbados Güveci"], ["Bridgetown Sofrası"], [90, 550], "standard"],
  // Okyanusya
  ["avustralya", "Avustralya", "country", "avustralasya", ["avustralya", "kahve"], ["Avustralya Kahvaltısı", "Meat Pie", "Flat White", "Pavlova"], ["Sidney Kahve Evi", "Melbourne Kafesi"], [110, 650], "standard"],
  ["yeni-zelanda", "Yeni Zelanda", "country", "avustralasya", ["yeni zelanda", "pastane"], ["Yeni Zelanda Pastası", "Hangi Güveç", "Pavlova"], ["Auckland Fırını"], [100, 600], "standard"],
  ["fiji", "Fiji", "territory", "pasifik-adalari", ["pasifik", "deniz ürünleri"], ["Kokoda Balık Salatası", "Fiji Pilavı"], ["Suva Sofrası"], [90, 550], "standard"],
  ["samoa", "Samoa", "territory", "pasifik-adalari", ["pasifik"], ["Samoa Güveci", "Palusami"], ["Apia Sofrası"], [90, 550], "standard"],
  ["tonga", "Tonga", "territory", "pasifik-adalari", ["pasifik"], ["Tonga Güveci", "Ota Ika"], ["Nukualofa Sofrası"], [90, 550], "standard"],
  ["papua-yeni-gine", "Papua Yeni Gine", "territory", "pasifik-adalari", ["pasifik"], ["Mumu Güveç", "Papua Pilavı"], ["Port Moresby Sofrası"], [90, 550], "standard"],
  ["hawaii-esintili", "Hawaii Esintili Mutfak", "territory", "pasifik-adalari", ["hawaii", "pasifik", "kase"], ["Poke Kase", "Hawaii Pizza", "Spam Musubi"], ["Honolulu Poke Bar", "Pasifik Kase Evi"], [100, 600], "standard"],
  // Kuzey Atlantik / Kutup
  ["gronland", "Grönland", "territory", "kuzey-atlantik", ["arktik", "balık", "deniz ürünleri", "kuzey"], ["Kuzey Balık Çorbası", "Arktik Deniz Tabağı", "Sıcak Ekmek", "Yaban Mersinli Tatlı"], ["Kuzey Işığı Sofrası", "Arktik Tabak", "Fiyort Mutfağı"], [180, 850], "complex"],
  ["svalbard-esintili", "Svalbard Esintili Mutfak", "territory", "kutup-bolgesi", ["arktik", "kutup"], ["Kutup Çorbası", "Sıcak Kakao", "Buzul Ekmeği"], ["Kutup Işıkları Sofrası"], [150, 800], "complex"],
  ["kuzey-yerli-mutfagi-esintili", "Kuzey Yerli Halkları Esintili Mutfak", "territory", "kutup-bolgesi", ["arktik", "geleneksel", "balık"], ["Kurutulmuş Balık Tabağı", "Geleneksel Et Güveci", "Yaban Mersini Tatlısı"], ["Kutup Dairesi Sofrası"], [150, 800], "complex"],
];

// ---------------------------------------------------------------------------
// Türkiye — cities (deliberately the most detailed part of the atlas)
// ---------------------------------------------------------------------------

const TURKEY_CITIES: Row[] = [
  ["istanbul", "İstanbul Mutfağı", "city", "marmara", ["sokak", "balık ekmek", "kokoreç"], ["Balık Ekmek", "Islak Hamburger", "Kokoreç", "Midye Dolma", "Simit"], ["Kadıköy Sokak Mutfağı", "Boğaz Balıkçısı", "Eminönü Durağı"], [60, 420], "quick"],
  ["istanbul-pastane", "İstanbul Pastane Kültürü", "city", "marmara", ["pastane", "tatlı"], ["Profiterol", "Kazandibi", "Şekerpare", "Cevizli Sütlaç"], ["Nişantaşı Pastanesi", "Beyoğlu Vitrin Fırın"], [70, 400], "standard"],
  ["bursa", "Bursa Mutfağı", "city", "marmara", ["i̇skender", "kebap"], ["İskender Kebap", "Bursa Kestanesi", "İnegöl Köfte"], ["Bursa İskender Salonu", "Uludağ Sofrası"], [110, 550], "hearty"],
  ["edirne", "Edirne Mutfağı", "city", "marmara", ["tava ciğer", "badem"], ["Edirne Tava Ciğeri", "Badem Ezmesi", "Ciğer Şiş"], ["Edirne Ciğerci", "Sarayiçi Sofrası"], [90, 480], "hearty"],
  ["canakkale", "Çanakkale Mutfağı", "city", "marmara", ["deniz ürünleri", "peynir"], ["Çanakkale Peyniri", "Midye Tava", "Boğaz Balığı"], ["Çanakkale Boğazı Sofrası"], [100, 550], "standard"],
  ["izmir-kumru", "İzmir Kumru Kültürü", "city", "ege", ["kumru", "sokak"], ["Kumru", "İzmir Tostu", "Ayran"], ["İzmir Kumru Durağı", "Kordon Sokak Mutfağı"], [50, 260], "quick"],
  ["izmir-boyoz", "İzmir Boyoz Kültürü", "city", "ege", ["boyoz", "kahvaltı"], ["Boyoz", "Gevrek", "İzmir Kahvaltısı"], ["Kemeraltı Boyoz Fırını", "Konak Sabah Sofrası"], [40, 220], "quick"],
  ["izmir-deniz", "İzmir Deniz Ürünleri", "city", "ege", ["deniz ürünleri", "meze"], ["Midye Dolma", "Izgara Balık", "Ege Mezeleri"], ["Alsancak Balık Evi", "Ege Kıyısı Meyhanesi"], [130, 650], "complex"],
  ["mugla-bodrum", "Bodrum Mutfağı", "city", "ege", ["deniz ürünleri", "ege otları"], ["Bodrum Mantısı", "Ege Otlu Böreği", "Izgara Ahtapot"], ["Bodrum Koy Sofrası"], [140, 700], "complex"],
  ["aydin", "Aydın Mutfağı", "city", "ege", ["incir", "zeytinyağlı"], ["Aydın İnciri", "Zeytinyağlı Enginar", "Çökertme Kebabı"], ["Aydın Bahçe Sofrası"], [90, 480], "standard"],
  ["denizli", "Denizli Mutfağı", "city", "ege", ["horoz şekerleme", "kebap"], ["Denizli Kebabı", "Horoz Şekerlemesi"], ["Denizli Sofrası"], [90, 480], "hearty"],
  ["antalya", "Antalya Mutfağı", "city", "akdeniz-bolgesi", ["hibeş", "piyaz"], ["Antalya Piyazı", "Hibeş", "Şiş Köfte"], ["Kaleiçi Sofrası", "Antalya Piyaz Evi"], [90, 500], "hearty"],
  ["mersin", "Mersin Tantuni Kültürü", "city", "akdeniz-bolgesi", ["tantuni", "sokak"], ["Tantuni", "Mersin Kebabı", "Şalgam"], ["Mersin Tantuni Köşesi"], [60, 320], "quick"],
  ["adana", "Adana Mutfağı", "city", "akdeniz-bolgesi", ["kebap", "acı", "şalgam", "ocakbaşı"], ["Adana Kebap", "Şalgam", "Lahmacun", "Ezme", "Közlenmiş Biber"], ["Adana Ocakbaşı", "Seyhan Kebap", "Taşköprü Sofrası"], [120, 650], "hearty"],
  ["hatay-kunefe", "Hatay Künefe Kültürü", "city", "akdeniz-bolgesi", ["künefe", "tatlı"], ["Hatay Künefesi", "Peynirli Kadayıf"], ["Hatay Künefe Bahçesi", "Antakya Tatlı Sofrası"], [70, 380], "standard"],
  ["hatay-doner", "Hatay Döner Kültürü", "city", "akdeniz-bolgesi", ["döner", "sokak"], ["Hatay Dürümü", "Kağıt Kebabı", "Humus"], ["Antakya Döner Evi"], [70, 400], "hearty"],
  ["ankara", "Ankara Mutfağı", "city", "ic-anadolu", ["döner", "pilav"], ["Ankara Tava", "Beypazarı Kurusu", "Ankara Döneri"], ["Kızılay Sofrası", "Beypazarı Fırını"], [90, 480], "hearty"],
  ["konya", "Konya Mutfağı", "city", "ic-anadolu", ["etli ekmek", "fırın"], ["Etli Ekmek", "Konya Fırın Kebabı", "Bamya Çorbası"], ["Mevlana Sofrası", "Konya Etli Ekmek Fırını"], [90, 500], "hearty"],
  ["kayseri", "Kayseri Mantı Kültürü", "city", "ic-anadolu", ["mantı", "pastırma"], ["Kayseri Mantısı", "Pastırma", "Yağlama"], ["Kayseri Mantı Odası", "Erciyes Sofrası"], [90, 480], "hearty"],
  ["eskisehir", "Eskişehir Mutfağı", "city", "ic-anadolu", ["çibörek", "lületaşı"], ["Çibörek", "Eskişehir Çiğ Böreği"], ["Odunpazarı Sofrası"], [80, 460], "standard"],
  ["trabzon", "Trabzon Pide Kültürü", "city", "karadeniz", ["pide", "hamsi"], ["Trabzon Pidesi", "Hamsi Tava", "Kuymak"], ["Karadeniz Pide Fırını", "Trabzon Sahil Sofrası"], [80, 450], "hearty"],
  ["rize", "Rize Mutfağı", "city", "karadeniz", ["çay", "mıhlama"], ["Karadeniz Mıhlaması", "Rize Çayı", "Laz Böreği"], ["Rize Çay Bahçesi", "Karadeniz Mıhlama Evi"], [80, 450], "hearty"],
  ["samsun", "Samsun Mutfağı", "city", "karadeniz", ["pide", "bakla"], ["Samsun Pidesi", "Bafra Pidesi", "Bakla Dolması"], ["Samsun Sahil Sofrası"], [80, 440], "standard"],
  ["ordu", "Ordu Mutfağı", "city", "karadeniz", ["fındık", "kuymak"], ["Ordu Fındıklı Tatlısı", "Kuymak", "Karadeniz Pidesi"], ["Ordu Fındık Fırını"], [70, 420], "standard"],
  ["gaziantep-kebap", "Gaziantep Kebap Kültürü", "city", "guneydogu-anadolu", ["kebap", "acı"], ["Antep Kebabı", "Beyran Çorbası", "Ali Nazik"], ["Antep Ocakbaşı", "Gaziantep Beyran Evi"], [120, 650], "hearty"],
  ["gaziantep-baklava", "Gaziantep Baklava Kültürü", "city", "guneydogu-anadolu", ["baklava", "tatlı"], ["Antep Baklavası", "Antep Fıstıklı Künefe", "Şöbiyet"], ["Antep Tatlı Hanesi"], [80, 420], "standard"],
  ["sanliurfa", "Şanlıurfa Mutfağı", "city", "guneydogu-anadolu", ["kebap", "acı", "çiğ köfte"], ["Urfa Kebabı", "Çiğ Köfte", "Isot Biberli Ezme"], ["Urfa Sofrası", "Balıklıgöl Ocakbaşı"], [110, 600], "hearty"],
  ["mardin", "Mardin Mutfağı", "city", "guneydogu-anadolu", ["kaburga dolması", "i̇kbebet"], ["Mardin Kaburga Dolması", "İkbebet", "Sembusek"], ["Mardin Taş Konak Sofrası"], [100, 580], "hearty"],
  ["diyarbakir", "Diyarbakır Mutfağı", "city", "guneydogu-anadolu", ["kaburga", "karpuz"], ["Diyarbakır Kaburga Dolması", "Meftune", "Kaburga Tandır"], ["Diyarbakır Sofrası"], [100, 580], "hearty"],
  ["van", "Van Kahvaltı Kültürü", "city", "dogu-anadolu", ["kahvaltı", "otlu peynir"], ["Van Kahvaltısı", "Otlu Peynir", "Murtuğa"], ["Van Kahvaltı Sofrası", "İpek Yolu Kahvaltı Evi"], [90, 480], "feast"],
  ["erzurum", "Erzurum Mutfağı", "city", "dogu-anadolu", ["cağ kebabı", "kadayıf"], ["Cağ Kebabı", "Erzurum Kadayıf Dolması"], ["Erzurum Cağ Kebap Evi"], [100, 550], "hearty"],
  ["kars", "Kars Mutfağı", "city", "dogu-anadolu", ["kaşar peyniri", "kaz"], ["Kars Kaşarı", "Kars Kazı", "Bal-Kaymak Kahvaltısı"], ["Kars Sofrası"], [90, 500], "hearty"],
];

// ---------------------------------------------------------------------------
// Türkiye — cross-cutting cuisine styles / restaurant types
// ---------------------------------------------------------------------------

const TURKEY_STYLES: Row[] = [
  ["kumpirciler", "Kumpirciler", "restaurantType", "turkiye", ["kumpir", "sokak"], ["Klasik Kumpir", "Karışık Kumpir", "Vejetaryen Kumpir"], ["Kadıköy Kumpir Evi", "Ortaköy Kumpir Durağı"], [60, 240], "quick"],
  ["borekciler", "Börekçiler", "restaurantType", "turkiye", ["börek", "hamur işi"], ["Su Böreği", "Sigara Böreği", "Kol Böreği", "Peynirli Börek"], ["Anadolu Börekçisi", "Sabah Börek Fırını"], [50, 220], "quick"],
  ["pideciler", "Pideciler", "restaurantType", "turkiye", ["pide", "lahmacun"], ["Kaşarlı Pide", "Kıymalı Pide", "Karışık Pide", "Lahmacun"], ["Karadeniz Pide Fırını", "Anadolu Pide Salonu"], [70, 340], "hearty"],
  ["manticilar", "Mantıcılar", "restaurantType", "turkiye", ["mantı", "yoğurt"], ["Kayseri Usulü Mantı", "Sac Mantısı", "Fırın Mantı"], ["Anadolu Mantı Odası"], [80, 350], "hearty"],
  ["tatlicilar", "Tatlıcılar", "restaurantType", "turkiye", ["tatlı", "şerbetli"], ["Baklava", "Künefe", "Kazandibi", "Sütlaç"], ["Anadolu Tatlı Evi", "Şehir Tatlı Sarayı"], [60, 320], "standard"],
  ["cig-kofteciler", "Çiğ Köfteciler", "restaurantType", "turkiye", ["çiğ köfte", "sokak"], ["Çiğ Köfte Dürüm", "Çiğ Köfte Tabağı", "Ayran"], ["Anadolu Çiğ Köfte Evi"], [50, 220], "quick"],
  ["kokorec-usulu", "Kokoreç Usulü Sokak Lezzetleri", "restaurantType", "turkiye", ["kokoreç", "sokak"], ["Kokoreç Ekmek Arası", "Kokoreç Tabağı"], ["Gece Kokoreç Durağı"], [60, 260], "quick"],
  ["turk-ev-yemekleri", "Türk Ev Yemekleri", "restaurantType", "turkiye", ["ev yemeği", "günlük"], ["Kuru Fasulye", "Nohutlu Pilav", "Zeytinyağlı Taze Fasulye", "Karnıyarık"], ["Anne Usulü Sofra", "Mahalle Ev Yemekleri"], [70, 320], "standard"],
  ["turk-tatli-evleri", "Türk Tatlı Evleri", "restaurantType", "turkiye", ["tatlı", "şerbetli"], ["Şekerpare", "Revani", "Tulumba Tatlısı"], ["Şehir Tatlı Kutusu"], [60, 300], "standard"],
  ["turk-cay-evleri", "Türk Çay Evleri", "restaurantType", "turkiye", ["çay", "kahve"], ["Türk Çayı", "Türk Kahvesi", "Poğaça", "Simit"], ["Mahalle Çay Bahçesi", "Nostalji Çay Evi"], [30, 160], "quick"],
];

// ---------------------------------------------------------------------------
// Cross-cutting global restaurant types (dessert/bakery/drink-only shops,
// famous single-dish shop formats explicitly requested in the brief, plus
// Antarctica's fictional expedition canteen).
// ---------------------------------------------------------------------------

const GLOBAL_STYLES: Row[] = [
  ["ramen-shops", "Ramen Dükkanları", "restaurantType", "japonya", ["ramen", "noodle"], ["Tonkotsu Ramen", "Miso Ramen", "Shoyu Ramen", "Gyoza"], ["Tokyo Ramen Bar", "Noodle Sokağı"], [90, 480], "hearty"],
  ["sushi-shops", "Suşi Dükkanları", "restaurantType", "japonya", ["suşi", "deniz ürünleri"], ["California Roll", "Nigiri Suşi", "Sashimi Tabağı"], ["Kyoto Suşi Barı", "Umi Suşi Evi"], [110, 650], "complex"],
  ["thai-curry-shops", "Tay Curry Dükkanları", "restaurantType", "tayland", ["curry", "acı"], ["Kırmızı Tay Curry", "Yeşil Tay Curry", "Panang Curry"], ["Bangkok Curry Kâsesi"], [80, 460], "hearty"],
  ["vietnam-shops", "Pho & Bánh Mì Dükkanları", "restaurantType", "vietnam", ["pho", "bánh mì"], ["Pho Bo", "Bánh Mì Sandviç", "Vietnam Baharatlı Salata"], ["Saygon Sokak Tezgahı"], [70, 420], "standard"],
  ["khachapuri-shops", "Khachapuri Dükkanları", "restaurantType", "gurcistan", ["khachapuri", "peynir"], ["Acaruli Khachapuri", "İmeruli Khachapuri", "Khinkali"], ["Tiflis Khachapuri Fırını"], [90, 480], "hearty"],
  ["pierogi-shops", "Pierogi Dükkanları", "restaurantType", "polonya", ["pierogi", "hamur işi"], ["Peynirli Pierogi", "Etli Pierogi", "Meyveli Pierogi"], ["Varşova Pierogi Tezgahı"], [70, 400], "standard"],
  ["borscht-shops", "Borscht & Vareniki Dükkanları", "restaurantType", "ukrayna", ["borscht", "vareniki"], ["Klasik Borscht", "Patatesli Vareniki", "Kayısılı Vareniki"], ["Kiev Vareniki Tezgahı"], [70, 400], "standard"],
  ["injera-shops", "İnjera Dükkanları", "restaurantType", "etiyopya", ["injera", "paylaşımlı"], ["Karışık İnjera Tabağı", "Doro Wat İnjera", "Vejetaryen İnjera"], ["Addis İnjera Sofrası"], [90, 480], "feast"],
  ["jollof-shops", "Jollof Dükkanları", "restaurantType", "nijerya", ["jollof", "pilav"], ["Nijerya Jollofu", "Gana Jollofu", "Suya Şiş"], ["Lagos Jollof Tezgahı"], [70, 420], "hearty"],
  ["taco-shops", "Taco & Tamale Dükkanları", "restaurantType", "meksika", ["taco", "tamale"], ["Carne Asada Taco", "Al Pastor Taco", "Tamale", "Guacamole"], ["Meksika Sokak Taco Tezgahı"], [60, 380], "hearty"],
  ["ceviche-shops", "Ceviche Dükkanları", "restaurantType", "peru", ["ceviche", "deniz ürünleri"], ["Klasik Ceviche", "Karışık Deniz Ürünlü Ceviche"], ["Lima Ceviche Barı"], [90, 550], "standard"],
  ["acai-shops", "Açaí & Feijoada Dükkanları", "restaurantType", "brezilya", ["açaí", "feijoada"], ["Açaí Kase", "Feijoada Tabağı", "Pão de Queijo"], ["Rio Açaí Bar", "São Paulo Feijoada Evi"], [80, 480], "feast"],
  ["poutine-shops", "Poutine Dükkanları", "restaurantType", "kanada", ["poutine"], ["Klasik Poutine", "Pulled Pork Poutine"], ["Montreal Poutine Tezgahı"], [80, 400], "hearty"],
  ["american-diner", "Amerikan Diner", "restaurantType", "abd", ["diner", "burger"], ["Klasik Cheeseburger", "Milkshake", "Onion Ring", "Pankek"], ["Route 66 Diner", "Ana Cadde Diner"], [80, 480], "hearty"],
  ["southern-bbq", "Güney BBQ & Soul Food", "restaurantType", "abd", ["bbq", "soul food"], ["Pulled Pork", "Mac and Cheese", "Cornbread", "Kaburga"], ["Teksas BBQ Durağı", "Louisiana Soul Kitchen"], [100, 600], "feast"],
  ["tex-mex-shops", "Tex-Mex Dükkanları", "restaurantType", "abd", ["tex-mex"], ["Nachos", "Fajita", "Quesadilla"], ["Sınır Hattı Tex-Mex"], [90, 500], "hearty"],
  ["ny-slice", "New York Slice Dükkanları", "restaurantType", "abd", ["pizza", "slice"], ["New York Slice", "Pepperoni Dilim", "Garlic Knot"], ["Brooklyn Slice Evi"], [60, 320], "quick"],
  ["scandinavian-sandwich", "İskandinav Açık Sandviç Dükkanları", "restaurantType", "iskandinavya", ["açık sandviç", "balık"], ["Somonlu Smørrebrød", "İskandinav Ringa Tabağı"], ["Kopenhag Açık Sandviç Evi"], [110, 600], "standard"],
  ["fusion-restaurants", "Fusion Restoranlar", "restaurantType", undefined, ["fusion", "modern"], ["Sushi Burrito", "Kimchi Taco", "Ramen Burger", "Fusion Mezze Tabağı"], ["Şehir Fusion Mutfağı", "Meridyen Fusion Sofrası"], [120, 700], "complex"],
  ["dessert-only-shops", "Sadece Tatlı Dükkanları", "restaurantType", undefined, ["tatlı", "dessert"], ["Cheesecake", "Kurabiye", "Waffle", "Dondurma", "Brownie"], ["Şeker Kutusu Tatlı Evi", "Vitrin Pastanesi"], [50, 280], "standard"],
  ["bakery-only-shops", "Sadece Fırın Dükkanları", "restaurantType", undefined, ["fırın", "ekmek"], ["Ekşi Maya Ekmek", "Kruvasan", "Poğaça", "Çörek"], ["Sabah Fırını", "Un ve Tuz Fırın"], [30, 220], "quick"],
  ["drink-only-shops", "Sadece İçecek Dükkanları", "restaurantType", undefined, ["içecek", "smoothie"], ["Taze Sıkılmış Meyve Suyu", "Smoothie", "Milkshake", "Soğuk Çay"], ["Vitamin Bar", "Meyve Köşesi"], [30, 180], "quick"],
  ["coffee-tea-houses", "Kahve & Çay Evleri", "restaurantType", undefined, ["kahve", "çay"], ["Filtre Kahve", "Cappuccino", "Türk Kahvesi", "Chai Latte"], ["Köşe Kahve Evi", "Aromalı Çay Durağı"], [30, 200], "quick"],
  ["ice-cream-shops", "Dondurma Dükkanları", "restaurantType", undefined, ["dondurma"], ["Meyveli Dondurma", "Çikolatalı Dondurma", "Dondurma Sandviç"], ["Soğuk Vitrin Dondurmacısı"], [40, 200], "quick"],
  ["vegan-vejetaryen-shops", "Vegan & Vejetaryen Dükkanlar", "restaurantType", undefined, ["vegan", "vejetaryen"], ["Vegan Burger", "Nohut Köftesi", "Sebzeli Bowl", "Vegan Tatlı"], ["Yeşil Mutfak", "Bitkisel Sofra"], [70, 380], "standard"],
  ["seafood-shops", "Deniz Ürünleri Restoranları", "restaurantType", undefined, ["deniz ürünleri", "balık"], ["Izgara Levrek", "Karides Güveç", "Kalamar Tava", "Midye Dolma"], ["Liman Balıkçısı", "Kıyı Deniz Sofrası"], [130, 750], "complex"],
  ["antarctica-research-canteen", "Antarktika Araştırma Kantini", "restaurantType", "antarktika", ["sıcak yemek", "konserve", "expedition", "kantin", "çorba"], ["Araştırma İstasyonu Çorbası", "Sıcak Kakao", "Enerji Barı", "Kantin Güveci"], ["Güney Kutbu Kantini", "Aurora Station Kitchen", "Penguen Değil Kantin"], [80, 420], "standard"],
];

// ---------------------------------------------------------------------------
// A handful of diaspora nodes — cuisines shaped by migration, common in real
// food-delivery marketplaces, still entirely fictional restaurants here.
// ---------------------------------------------------------------------------

const DIASPORA: Row[] = [
  ["almanya-turk-diasporasi", "Almanya Türk Diasporası Mutfağı", "diaspora", "almanya", ["diaspora", "döner"], ["Berlin Usulü Döner", "Alman-Türk Füzyon Dürüm"], ["Kreuzberg Döner Evi"], [70, 380], "hearty"],
  ["abd-italyan-diasporasi", "ABD İtalyan Diasporası Mutfağı", "diaspora", "abd", ["diaspora", "pizza", "pasta"], ["New York Usulü Pizza", "İtalyan-Amerikan Köfte"], ["Little Italy Sofrası"], [90, 500], "hearty"],
  ["uk-hint-diasporasi", "İngiltere Hint Diasporası Mutfağı", "diaspora", "ingiltere", ["diaspora", "curry"], ["İngiliz Usulü Curry", "Chicken Tikka Masala"], ["Brick Lane Curry Evi"], [90, 500], "hearty"],
  ["fransa-magrip-diasporasi", "Fransa Mağrip Diasporası Mutfağı", "diaspora", "fransa", ["diaspora", "kuskus"], ["Fransız-Mağrip Kuskusu", "Merguez Sandviç"], ["Barbès Sofrası"], [80, 480], "hearty"],
  ["arjantin-italyan-diasporasi", "Arjantin İtalyan Diasporası Mutfağı", "diaspora", "arjantin", ["diaspora", "pasta"], ["Arjantin Usulü Milanesa", "Ñoquis"], ["Buenos Aires İtalyan Sofrası"], [90, 550], "hearty"],
];

// ---------------------------------------------------------------------------
// Derived nodes — every country/territory/diaspora node automatically gets a
// home-cooking and street-food sibling. This both fills out the "Ev
// Yemekleri" / "Sokak Lezzetleri" umbrella categories and comfortably clears
// the 250+ regional/style node coverage target without hand-authoring
// hundreds of near-duplicate entries.
// ---------------------------------------------------------------------------

function deriveHomeAndStreetNodes(base: FoodAtlasNode[]): FoodAtlasNode[] {
  const derived: FoodAtlasNode[] = [];
  for (const node of base) {
    if (node.type !== "country" && node.type !== "territory" && node.type !== "diaspora") continue;

    derived.push({
      id: `${node.id}-ev-yemekleri`,
      labelTR: `${node.labelTR} Ev Yemekleri`,
      type: "cuisineStyle",
      parentId: node.id,
      tags: [...node.tags, "ev yemeği", "günlük"],
      signatureItems: node.signatureItems.map((item) => `Ev Usulü ${item}`),
      restaurantNameParts: node.restaurantNameParts.map((name) => `${name} Ev Sofrası`),
      menuSections: ["Ev Yemekleri", "Çorbalar", "Ana Yemekler", "Tatlılar", "İçecekler"],
      typicalPriceRangeTL: node.typicalPriceRangeTL,
      complexityProfile: "standard",
    });

    derived.push({
      id: `${node.id}-sokak-lezzetleri`,
      labelTR: `${node.labelTR} Sokak Lezzetleri`,
      type: "cuisineStyle",
      parentId: node.id,
      tags: [...node.tags, "sokak", "hızlı"],
      signatureItems: node.signatureItems.map((item) => `Sokak Usulü ${item}`),
      restaurantNameParts: node.restaurantNameParts.map((name) => `${name} Sokak Durağı`),
      menuSections: ["Sokak Lezzetleri", "Atıştırmalıklar", "İçecekler"],
      typicalPriceRangeTL: [Math.max(30, node.typicalPriceRangeTL[0] - 30), Math.round(node.typicalPriceRangeTL[1] * 0.55)],
      complexityProfile: "quick",
    });
  }
  return derived;
}

// ---------------------------------------------------------------------------
// Assemble
// ---------------------------------------------------------------------------

const HAND_AUTHORED: FoodAtlasNode[] = [
  ...fromRows(ROOTS),
  ...fromRows(MACRO_REGIONS),
  ...fromRows(COUNTRIES),
  ...fromRows(TURKEY_CITIES),
  ...fromRows(TURKEY_STYLES),
  ...fromRows(GLOBAL_STYLES),
  ...fromRows(DIASPORA),
];

export const FOOD_ATLAS_NODES: FoodAtlasNode[] = [...HAND_AUTHORED, ...deriveHomeAndStreetNodes(HAND_AUTHORED)];

const NODE_BY_ID: Map<string, FoodAtlasNode> = new Map(FOOD_ATLAS_NODES.map((node) => [node.id, node]));

export function getNode(id: string): FoodAtlasNode | undefined {
  return NODE_BY_ID.get(id);
}

export function getChildren(id: string): FoodAtlasNode[] {
  return FOOD_ATLAS_NODES.filter((node) => node.parentId === id);
}

export function getAncestorIds(id: string): string[] {
  const ancestors: string[] = [];
  let current = getNode(id);
  const guard = new Set<string>();
  while (current?.parentId && !guard.has(current.parentId)) {
    guard.add(current.parentId);
    ancestors.push(current.parentId);
    current = getNode(current.parentId);
  }
  return ancestors;
}

export function nodeHasAncestor(node: FoodAtlasNode, ancestorId: string): boolean {
  if (node.id === ancestorId) return true;
  return getAncestorIds(node.id).includes(ancestorId);
}

export function getRootId(id: string): string {
  const ancestors = getAncestorIds(id);
  return ancestors.length > 0 ? ancestors[ancestors.length - 1] : id;
}

export function getBreadcrumbTR(id: string): string {
  const chain = [id, ...getAncestorIds(id)].reverse();
  return chain
    .map((nodeId) => getNode(nodeId)?.labelTR)
    .filter((label): label is string => Boolean(label))
    .join(" > ");
}

// Leaf-ish nodes are what restaurants actually get generated from: pure
// geographic groupings (continents, macro-regions, and Turkish geographic
// regions) carry no signature items of their own and are browse-only.
export function isGeneratable(node: FoodAtlasNode): boolean {
  return node.signatureItems.length > 0;
}

export const GENERATABLE_NODES: FoodAtlasNode[] = FOOD_ATLAS_NODES.filter(isGeneratable);
