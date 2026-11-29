using WorldExplorer.API.Entities;

namespace WorldExplorer.API.Data;

public static class SeedData
{
    public static void SeedCountriesAndContinents(ApplicationDbContext db)
    {
        if (!db.Continents.Any())
        {
            db.Continents.AddRange(
                new Continent { Name = "Afrique", Code = "AF", ColorHex = "#F59E0B" },
                new Continent { Name = "Europe", Code = "EU", ColorHex = "#8B5CF6" },
                new Continent { Name = "Asie", Code = "AS", ColorHex = "#EC4899" },
                new Continent { Name = "Amérique du Nord", Code = "NA", ColorHex = "#06B6D4" },
                new Continent { Name = "Amérique du Sud", Code = "SA", ColorHex = "#10B981" },
                new Continent { Name = "Océanie", Code = "OC", ColorHex = "#F43F5E" }
            );
            db.SaveChanges();
        }

        if (db.Countries.Any()) return;

        var continents = db.Continents.ToDictionary(c => c.Code);

        string Flag(string code2) => $"https://flagcdn.com/w320/{code2.ToLower()}.png";

        var countries = new List<Country>
    {
        // ============================================================
        // EUROPE
        // ============================================================
        new()
        {
            Name = "France", Code = "FRA", Code2 = "FR",
            Capital = "Paris", FlagUrl = "🇫🇷", FlagImageUrl = Flag("FR"),
            Language = "Français", Currency = "Euro",
            ContinentId = continents["EU"].Id,
            Latitude = 46.2276, Longitude = 2.2137,
            Area = 551_695, Population = 67_400_000,
            Localization = "Europe de l'Ouest",
            Description = "La France est un pays d'Europe de l'Ouest célèbre pour sa cuisine, sa mode, son art et son patrimoine historique.",
            Culture = "Le pays des Lumières, de la Révolution française et de la culture du vin. On y célèbre la Fête nationale le 14 juillet avec feux d'artifice.",
            Gastronomy = "Baguette, croissants, fromages (camembert, roquefort), escargots, ratatouille, crêpes, macarons. La France est le pays des 365 fromages !",
            FaunaFlora = "Sangliers, cerfs, renards, marmottes dans les Alpes. Lavande en Provence, châtaigniers et chênes dans les forêts.",
            FunFacts = "La France est le pays le plus visité au monde.||La tour Eiffel peut être repeinte tous les 7 ans.||Le français est parlé dans 29 pays.",
        },
        new()
        {
            Name = "Belgique", Code = "BEL", Code2 = "BE",
            Capital = "Bruxelles", FlagUrl = "🇧🇪", FlagImageUrl = Flag("BE"),
            Language = "Français & Néerlandais", Currency = "Euro",
            ContinentId = continents["EU"].Id,
            Latitude = 50.5039, Longitude = 4.4699,
            Area = 30_528, Population = 11_700_000,
            Localization = "Europe de l'Ouest, entre France et Pays-Bas",
            Description = "La Belgique est un pays d'Europe de l'Ouest réputé pour son chocolat, ses bandes dessinées et ses institutions européennes.",
            Culture = "Bruxelles est la capitale de l'Union européenne. Le pays est le berceau de la bande dessinée (Tintin, Spirou, les Schtroumpfs) et du surréalisme (Magritte).",
            Gastronomy = "Chocolat belge, gaufres de Bruxelles et de Liège, frites, moules-frites, bières trappistes (plus de 1 500 bières !).",
            FaunaFlora = "Sangliers, chevreuils, renards dans les Ardennes. Hêtres, chênes, jacinthes des bois.",
            FunFacts = "La Belgique a inventé les frites (controversé avec la France !).||Le Manneken Pis de Bruxelles mesure 61 cm.||L'Atomium représente un cristal de fer agrandi 165 milliards de fois.",
        },
        new()
        {
            Name = "Espagne", Code = "ESP", Code2 = "ES",
            Capital = "Madrid", FlagUrl = "🇪🇸", FlagImageUrl = Flag("ES"),
            Language = "Espagnol", Currency = "Euro",
            ContinentId = continents["EU"].Id,
            Latitude = 40.4637, Longitude = -3.7492,
            Area = 505_990, Population = 47_500_000,
            Localization = "Péninsule Ibérique, Europe du Sud-Ouest",
            Description = "L'Espagne est connue pour la paella, le flamenco, la Sagrada Familia et ses plages méditerranéennes.",
            Culture = "Flamenco andalou, corrida, tapas, sieste, Semaine Sainte, Fallas de Valence. L'Espagne a 49 sites UNESCO.",
            Gastronomy = "Paella, tapas, jamón ibérico, tortilla, gazpacho, churros con chocolate, sangria.",
            FaunaFlora = "Taureaux, lynx ibériques, aigles royaux. Oliviers, chênes-lièges, pins parasols.",
            FunFacts = "L'Espagne est le 2e pays le plus visité au monde.||La Sagrada Familia est en construction depuis 1882.||L'Espagne a 17 régions autonomes.",
        },
        new()
        {
            Name = "Italie", Code = "ITA", Code2 = "IT",
            Capital = "Rome", FlagUrl = "🇮🇹", FlagImageUrl = Flag("IT"),
            Language = "Italien", Currency = "Euro",
            ContinentId = continents["EU"].Id,
            Latitude = 41.8719, Longitude = 12.5674,
            Area = 301_340, Population = 59_000_000,
            Localization = "Europe du Sud, péninsule en forme de botte",
            Description = "L'Italie est le berceau de la Renaissance, célèbre pour sa cuisine, le Colisée et la tour de Pise.",
            Culture = "Rome antique, Renaissance florentine, opéra, Vivaldi, Dante, Léonard de Vinci, Michel-Ange. 60 sites UNESCO, le plus au monde.",
            Gastronomy = "Pizza napolitaine, pâtes, risotto, lasagnes, tiramisu, gelato, espresso, huile d'olive.",
            FaunaFlora = "Loups des Abruzzes, chamois, aigles. Cyprès toscans, oliviers, citronniers.",
            FunFacts = "L'Italie a plus de sites UNESCO que tout autre pays.||Le Colisée pouvait accueillir 50 000 spectateurs.||La tour de Pise penche de 4 degrés.",
        },
        new()
        {
            Name = "Allemagne", Code = "DEU", Code2 = "DE",
            Capital = "Berlin", FlagUrl = "🇩🇪", FlagImageUrl = Flag("DE"),
            Language = "Allemand", Currency = "Euro",
            ContinentId = continents["EU"].Id,
            Latitude = 51.1657, Longitude = 10.4515,
            Area = 357_022, Population = 84_000_000,
            Localization = "Europe centrale",
            Description = "L'Allemagne est réputée pour son ingénierie, sa bière, ses châteaux et la porte de Brandebourg.",
            Culture = "Oktoberfest de Munich, Marché de Noël, contes des frères Grimm, philosophie, musique classique (Bach, Beethoven).",
            Gastronomy = "Bretzels, saucisses (Bratwurst), choucroute, schnitzel, bière, forêt-noire (gâteau).",
            FaunaFlora = "Sangliers, cerfs, renards, cigognes. Forêt-Noire, chênes, sapins.",
            FunFacts = "L'Allemagne a inventé l'imprimerie (Gutenberg).||Le château de Neuschwanstein a inspiré Disney.||Il y a 1 500 sortes de saucisses allemandes.",
        },
        new()
        {
            Name = "Portugal", Code = "PRT", Code2 = "PT",
            Capital = "Lisbonne", FlagUrl = "🇵🇹", FlagImageUrl = Flag("PT"),
            Language = "Portugais", Currency = "Euro",
            ContinentId = continents["EU"].Id,
            Latitude = 39.3999, Longitude = -8.2245,
            Area = 92_212, Population = 10_400_000,
            Localization = "Péninsule Ibérique, Europe du Sud-Ouest",
            Description = "Le Portugal est célèbre pour ses explorateurs, son fado et ses azulejos.",
            Culture = "Fado mélancolique, azulejos bleus, exploration maritime (Vasco de Gama, Magellan). Le Portugal a 17 sites UNESCO.",
            Gastronomy = "Pastel de nata, bacalhau (morue), sardines grillées, caldo verde, porto, vinho verde.",
            FaunaFlora = "Loups ibériques, lynx, dauphins. Chênes-lièges (1er producteur mondial), oliviers.",
            FunFacts = "Le Portugal est le plus ancien pays d'Europe avec les mêmes frontières (depuis 1249).||Lisbonne est plus ancienne que Rome.||Le portugais est parlé par 260 millions de personnes.",
        },
        new()
        {
            Name = "Royaume-Uni", Code = "GBR", Code2 = "GB",
            Capital = "Londres", FlagUrl = "🇬🇧", FlagImageUrl = Flag("GB"),
            Language = "Anglais", Currency = "Livre sterling",
            ContinentId = continents["EU"].Id,
            Latitude = 55.3781, Longitude = -3.4360,
            Area = 243_610, Population = 67_000_000,
            Localization = "Îles Britanniques, Europe de l'Ouest",
            Description = "Le Royaume-Uni est connu pour Big Ben, le thé, Shakespeare et la monarchie britannique.",
            Culture = "Monarchie constitutionnelle, Shakespeare, Beatles, Premier League, pub, afternoon tea. Le pays a 33 sites UNESCO.",
            Gastronomy = "Fish and chips, roast beef, shepherd's pie, scones, thé, pudding.",
            FaunaFlora = "Cerfs, renards, hérissons, écureuils roux. Chênes, bruyères, roses.",
            FunFacts = "Le Royaume-Uni est composé de 4 nations : Angleterre, Écosse, Pays de Galles, Irlande du Nord.||Big Ben est le nom de la cloche, pas de la tour (Elizabeth Tower).||Le métro de Londres est le plus ancien du monde (1863).",
        },

        // ============================================================
        // AFRIQUE
        // ============================================================
        new()
        {
            Name = "Tunisie", Code = "TUN", Code2 = "TN",
            Capital = "Tunis", FlagUrl = "🇹🇳", FlagImageUrl = Flag("TN"),
            Language = "Arabe", Currency = "Dinar tunisien",
            ContinentId = continents["AF"].Id,
            Latitude = 33.8869, Longitude = 9.5375,
            Area = 163_610, Population = 12_000_000,
            Localization = "Afrique du Nord, bordée par la Méditerranée",
            Description = "La Tunisie est un pays d'Afrique du Nord bordé par la Méditerranée, célèbre pour ses plages, son artisanat et son patrimoine antique.",
            Culture = "Influences berbères, arabes, françaises et méditerranéennes. Le pays est réputé pour sa poterie de Nabeul, ses tapis de Kairouan et sa musique malouf.",
            Gastronomy = "Couscous, brik à l'œuf, lablabi, harissa, ojja, makroudh. L'huile d'olive tunisienne est parmi les meilleures au monde !",
            FaunaFlora = "Fennec, dromadaires, flamants roses dans les lagunes. Oliviers millénaires, jasmin, bougainvilliers.",
            FunFacts = "Carthage a été fondée 814 ans avant J.-C.||La Tunisie est le pays du Jasmin.||L'amphithéâtre d'El Jem accueillait 35 000 spectateurs.",
        },
        new()
        {
            Name = "Maroc", Code = "MAR", Code2 = "MA",
            Capital = "Rabat", FlagUrl = "🇲🇦", FlagImageUrl = Flag("MA"),
            Language = "Arabe & Berbère", Currency = "Dirham",
            ContinentId = continents["AF"].Id,
            Latitude = 31.7917, Longitude = -7.0926,
            Area = 446_550, Population = 37_000_000,
            Localization = "Afrique du Nord, entre Atlantique et Méditerranée",
            Description = "Le Maroc est un pays d'Afrique du Nord aux influences arabes, berbères et européennes, célèbre pour ses médinas et son désert.",
            Culture = "Artisanat du cuir à Fès, tapis berbères, musique gnaoua, thé à la menthe. Le Maroc a 9 sites classés UNESCO.",
            Gastronomy = "Tajine, couscous, pastilla, harira, méchoui, cornes de gazelle, thé à la menthe.",
            FaunaFlora = "Dromadaires, fennecs, singes magots dans l'Atlas. Cèdres, arganiers, palmiers dattiers.",
            FunFacts = "La mosquée Hassan II a le plus haut minaret du monde (210 m).||Marrakech est surnommée la ville rouge.||Le Maroc est le 1er exportateur mondial de sardines.",
        },
        new()
        {
            Name = "Algérie", Code = "DZA", Code2 = "DZ",
            Capital = "Alger", FlagUrl = "🇩🇿", FlagImageUrl = Flag("DZ"),
            Language = "Arabe", Currency = "Dinar algérien",
            ContinentId = continents["AF"].Id,
            Latitude = 28.0339, Longitude = 1.6596,
            Area = 2_381_741, Population = 45_000_000,
            Localization = "Afrique du Nord, le plus grand pays d'Afrique",
            Description = "L'Algérie est le plus grand pays d'Afrique, riche en déserts, en histoire et en culture méditerranéenne.",
            Culture = "Mélange arabo-berbère, musique raï et chaoui, artisanat kabyle, fêtes traditionnelles. La Casbah d'Alger est classée UNESCO.",
            Gastronomy = "Couscous, chorba, rechta, mhajeb, tajine, makroud, thé à la menthe.",
            FaunaFlora = "Fennecs, gazelles, dromadaires. Cèdres de l'Atlas, palmiers dattiers, oliviers.",
            FunFacts = "L'Algérie est le plus grand pays d'Afrique (2,4 millions de km²).||Le Sahara couvre 80% du territoire.||Les peintures rupestres du Tassili n'Ajjer ont 12 000 ans.",
        },
        new()
        {
            Name = "Égypte", Code = "EGY", Code2 = "EG",
            Capital = "Le Caire", FlagUrl = "🇪🇬", FlagImageUrl = Flag("EG"),
            Language = "Arabe", Currency = "Livre égyptienne",
            ContinentId = continents["AF"].Id,
            Latitude = 26.8206, Longitude = 30.8025,
            Area = 1_001_450, Population = 105_000_000,
            Localization = "Afrique du Nord-Est, bordée par la Méditerranée et la mer Rouge",
            Description = "L'Égypte est un pays d'Afrique du Nord-Est célèbre pour ses pyramides, le Nil et les pharaons.",
            Culture = "Héritage pharaonique de 5 000 ans, art copte, mosquées du Caire, danse orientale, musique arabe classique.",
            Gastronomy = "Koshari, falafel, ful medames, molokhia, om Ali, thé à la menthe.",
            FaunaFlora = "Chameaux, crocodiles du Nil, faucons. Papyrus, lotus, palmiers dattiers.",
            FunFacts = "La Grande Pyramide de Gizeh est la seule des 7 merveilles du monde antique encore debout.||Le Nil est le plus long fleuve d'Afrique (6 650 km).||Cléopâtre a vécu il y a plus de 2 000 ans.",
        },
        new()
        {
            Name = "Sénégal", Code = "SEN", Code2 = "SN",
            Capital = "Dakar", FlagUrl = "🇸🇳", FlagImageUrl = Flag("SN"),
            Language = "Français", Currency = "Franc CFA",
            ContinentId = continents["AF"].Id,
            Latitude = 14.4974, Longitude = -14.4524,
            Area = 196_722, Population = 17_500_000,
            Localization = "Afrique de l'Ouest, bordée par l'Atlantique",
            Description = "Le Sénégal est connu pour sa musique mbalax, l'île de Gorée et sa teranga (hospitalité).",
            Culture = "Teranga (hospitalité légendaire), musique mbalax de Youssou N'Dour, lutte sénégalaise, île de Gorée (UNESCO), école de Dakar.",
            Gastronomy = "Thieboudienne (riz au poisson), yassa, mafé, thiakry, bissap, café Touba.",
            FaunaFlora = "Lions du parc de Niokolo-Koba, flamants roses, pélicans. Baobabs, acacias, mangrove.",
            FunFacts = "Le Sénégal est le pays de la Teranga (hospitalité).||L'île de Gorée est un lieu de mémoire de l'esclavage.||Le lac Retba est rose à cause d'une algue.",
        },
        new()
        {
            Name = "Afrique du Sud", Code = "ZAF", Code2 = "ZA",
            Capital = "Pretoria", FlagUrl = "🇿🇦", FlagImageUrl = Flag("ZA"),
            Language = "Anglais & Afrikaans", Currency = "Rand",
            ContinentId = continents["AF"].Id,
            Latitude = -30.5595, Longitude = 22.9375,
            Area = 1_221_037, Population = 60_000_000,
            Localization = "Afrique australe, entre Atlantique et Indien",
            Description = "L'Afrique du Sud est célèbre pour Nelson Mandela, le Cap de Bonne-Espérance et les safaris.",
            Culture = "Nation arc-en-ciel avec 11 langues officielles. Héritage de Mandela et de l'apartheid, musique kwaito, rugby, braai (barbecue).",
            Gastronomy = "Braai, biltong, bobotie, chakalaka, potjiekos, vin de Stellenbosch.",
            FaunaFlora = "Big Five (lion, éléphant, rhinocéros, buffle, léopard), pingouins du Cap. Fynbos, protea, aloe.",
            FunFacts = "L'Afrique du Sud a 3 capitales : Pretoria (administrative), Le Cap (législative), Bloemfontein (judiciaire).||Nelson Mandela a été président de 1994 à 1999.||Le Cap de Bonne-Espérance n'est pas le point le plus au sud de l'Afrique.",
        },
        new()
        {
            Name = "Nigeria", Code = "NGA", Code2 = "NG",
            Capital = "Abuja", FlagUrl = "🇳🇬", FlagImageUrl = Flag("NG"),
            Language = "Anglais", Currency = "Naira",
            ContinentId = continents["AF"].Id,
            Latitude = 9.0820, Longitude = 8.6753,
            Area = 923_768, Population = 220_000_000,
            Localization = "Afrique de l'Ouest, bordée par le golfe de Guinée",
            Description = "Le Nigeria est le pays le plus peuplé d'Afrique, célèbre pour sa musique afrobeat et son cinéma Nollywood.",
            Culture = "Nollywood (2e industrie cinématographique mondiale), afrobeat de Fela Kuti, plus de 250 ethnies (Yoruba, Igbo, Haoussa), littérature (Chinua Achebe).",
            Gastronomy = "Jollof rice, egusi soup, suya, pounded yam, moi moi, puff puff.",
            FaunaFlora = "Éléphants, gorilles, chimpanzés. Forêt tropicale, mangrove, savane.",
            FunFacts = "Le Nigeria est le pays le plus peuplé d'Afrique (220 millions).||Nollywood produit plus de films que Hollywood par an.||Le fleuve Niger a donné son nom au pays.",
        },
        new()
        {
            Name = "Kenya", Code = "KEN", Code2 = "KE",
            Capital = "Nairobi", FlagUrl = "🇰🇪", FlagImageUrl = Flag("KE"),
            Language = "Swahili & Anglais", Currency = "Shilling kényan",
            ContinentId = continents["AF"].Id,
            Latitude = -0.0236, Longitude = 37.9062,
            Area = 580_367, Population = 55_000_000,
            Localization = "Afrique de l'Est, bordée par l'océan Indien",
            Description = "Le Kenya est réputé pour ses safaris, le Kilimandjaro et ses coureurs de marathon.",
            Culture = "Peuple massaï, safaris, musique benga, athlétisme (Kipchoge, Kip Keino), Swahili.",
            Gastronomy = "Ugali, nyama choma, sukuma wiki, chapati, mandazi, chai.",
            FaunaFlora = "Big Five, gnous, flamants roses, guépards. Acacias, savane, forêt de Kakamega.",
            FunFacts = "Le Kenya abrite le Masai Mara et la Grande Migration.||Les Kényans dominent le marathon mondial.||Nairobi est la seule capitale avec un parc national.",
        },

        // ============================================================
        // ASIE
        // ============================================================
        new()
        {
            Name = "Japon", Code = "JPN", Code2 = "JP",
            Capital = "Tokyo", FlagUrl = "🇯🇵", FlagImageUrl = Flag("JP"),
            Language = "Japonais", Currency = "Yen",
            ContinentId = continents["AS"].Id,
            Latitude = 36.2048, Longitude = 138.2529,
            Area = 377_975, Population = 125_000_000,
            Localization = "Asie de l'Est, archipel du Pacifique",
            Description = "Le Japon est un archipel d'Asie de l'Est célèbre pour ses temples, sa technologie et sa culture unique.",
            Culture = "Cérémonie du thé, sumo, kimonos, manga, anime, origami. Le Japon mélange tradition millénaire et high-tech.",
            Gastronomy = "Sushi, ramen, tempura, okonomiyaki, onigiri, matcha, mochi.",
            FaunaFlora = "Singes macaques, grues du Japon, daims de Nara. Cerisiers en fleurs (sakura), bambous, bonsaïs.",
            FunFacts = "Le Japon compte plus de 6 800 îles.||Le mont Fuji est un volcan sacré de 3 776 m.||Les trains à grande vitesse (Shinkansen) roulent à 320 km/h.",
        },
        new()
        {
            Name = "Chine", Code = "CHN", Code2 = "CN",
            Capital = "Pékin", FlagUrl = "🇨🇳", FlagImageUrl = Flag("CN"),
            Language = "Mandarin", Currency = "Yuan",
            ContinentId = continents["AS"].Id,
            Latitude = 35.8617, Longitude = 104.1954,
            Area = 9_596_960, Population = 1_410_000_000,
            Localization = "Asie de l'Est, entre Pacifique et Himalaya",
            Description = "La Chine est célèbre pour la Grande Muraille, les pandas et sa cuisine variée.",
            Culture = "Civilisation de 5 000 ans, opéra de Pékin, calligraphie, arts martiaux (kung-fu), fête du Nouvel An, Route de la Soie.",
            Gastronomy = "Pékin duck, dim sum, nouilles, riz, tofu, thé vert, jiaozi.",
            FaunaFlora = "Pandas géants, tigres de Chine, grues. Bambous, ginkgos, pivoines.",
            FunFacts = "La Grande Muraille mesure plus de 21 000 km.||La Chine compte 1,4 milliard d'habitants.||Le papier, la boussole, la poudre à canon et l'imprimerie ont été inventés en Chine.",
        },
        new()
        {
            Name = "Inde", Code = "IND", Code2 = "IN",
            Capital = "New Delhi", FlagUrl = "🇮🇳", FlagImageUrl = Flag("IN"),
            Language = "Hindi & Anglais", Currency = "Roupie indienne",
            ContinentId = continents["AS"].Id,
            Latitude = 20.5937, Longitude = 78.9629,
            Area = 3_287_263, Population = 1_400_000_000,
            Localization = "Asie du Sud",
            Description = "L'Inde est célèbre pour le Taj Mahal, le yoga, les épices et Bollywood.",
            Culture = "Plus de 2 000 langues, 9 religions majeures, yoga, Ayurveda, Bollywood (le plus grand cinéma du monde).",
            Gastronomy = "Curry, naan, biryani, samosas, dal, chai, lassi, gulab jamun.",
            FaunaFlora = "Tigres du Bengale, éléphants, paons, cobras. Lotus sacré, banians, manguiers.",
            FunFacts = "L'Inde est le pays le plus peuplé du monde.||Le Taj Mahal change de couleur selon l'heure.||Les vaches sont sacrées en Inde.",
        },
        new()
        {
            Name = "Corée du Sud", Code = "KOR", Code2 = "KR",
            Capital = "Séoul", FlagUrl = "🇰🇷", FlagImageUrl = Flag("KR"),
            Language = "Coréen", Currency = "Won",
            ContinentId = continents["AS"].Id,
            Latitude = 35.9078, Longitude = 127.7669,
            Area = 100_210, Population = 51_700_000,
            Localization = "Asie de l'Est, péninsule coréenne",
            Description = "La Corée du Sud est connue pour K-pop, kimchi et sa technologie avancée.",
            Culture = "K-pop (BTS, Blackpink), K-dramas, arts martiaux (taekwondo), hanbok, jeux vidéo e-sport, Samsung.",
            Gastronomy = "Kimchi, bibimbap, bulgogi, tteokbokki, ramyeon, soju.",
            FaunaFlora = "Tigres de Sibérie, grues, macaques. Pin rouge, ginkgo, magnolia.",
            FunFacts = "La Corée du Sud a la plus grande pénétration internet au monde.||Le taekwondo est né en Corée.||Séoul a 5 palais royaux.",
        },
        new()
        {
            Name = "Thaïlande", Code = "THA", Code2 = "TH",
            Capital = "Bangkok", FlagUrl = "🇹🇭", FlagImageUrl = Flag("TH"),
            Language = "Thaï", Currency = "Baht",
            ContinentId = continents["AS"].Id,
            Latitude = 15.8700, Longitude = 100.9925,
            Area = 513_120, Population = 70_000_000,
            Localization = "Asie du Sud-Est, péninsule indochinoise",
            Description = "La Thaïlande est le pays des temples bouddhistes, des plages et de la cuisine épicée.",
            Culture = "Bouddhisme theravada, boxe thaïe (muay thai), danses traditionnelles, fête de Songkran (nouvel an), sourires.",
            Gastronomy = "Pad thaï, tom yum, green curry, mango sticky rice, satay, curry massaman.",
            FaunaFlora = "Éléphants, tigres, gibbons. Orchidées, frangipaniers, riz.",
            FunFacts = "La Thaïlande n'a jamais été colonisée.||Bangkok est le nom abrégé de la ville (le vrai nom a 163 caractères).||Il y a plus de 40 000 temples bouddhistes.",
        },
        new()
        {
            Name = "Turquie", Code = "TUR", Code2 = "TR",
            Capital = "Ankara", FlagUrl = "🇹🇷", FlagImageUrl = Flag("TR"),
            Language = "Turc", Currency = "Livre turque",
            ContinentId = continents["AS"].Id,
            Latitude = 38.9637, Longitude = 35.2433,
            Area = 783_562, Population = 85_000_000,
            Localization = "Asie de l'Ouest et Europe du Sud-Est (transcontinental)",
            Description = "La Turquie est célèbre pour Istanbul, la Cappadoce et les kebabs.",
            Culture = "Pont entre Orient et Occident, bains turcs (hammam), danse des derviches tourneurs, tapis, céramiques d'Iznik.",
            Gastronomy = "Kebab, mezzés, baklava, döner, pide, çay (thé), lokum (loukoum).",
            FaunaFlora = "Ours, loups, aigles, flamants roses. Tulipes (originaires de Turquie), pins, oliviers.",
            FunFacts = "Istanbul est la seule ville au monde sur deux continents.||La Cappadoce a des montgolfières et des villes souterraines.||La Turquie a offert les tulipes aux Pays-Bas.",
        },

        // ============================================================
        // AMÉRIQUE DU NORD
        // ============================================================
        new()
        {
            Name = "Canada", Code = "CAN", Code2 = "CA",
            Capital = "Ottawa", FlagUrl = "🇨🇦", FlagImageUrl = Flag("CA"),
            Language = "Anglais & Français", Currency = "Dollar canadien",
            ContinentId = continents["NA"].Id,
            Latitude = 56.1304, Longitude = -106.3468,
            Area = 9_984_670, Population = 39_000_000,
            Localization = "Amérique du Nord, entre Atlantique et Pacifique",
            Description = "Le Canada est réputé pour ses forêts, le sirop d'érable, le hockey et ses grands espaces.",
            Culture = "Bilinguisme, multiculturalisme, hockey sur glace, sirop d'érable, Premières Nations, politesse légendaire.",
            Gastronomy = "Poutine, sirop d'érable, tourtière, butter tarts, bagels de Montréal, pêche de l'Atlantique.",
            FaunaFlora = "Castors, orignaux, ours polaires, caribous, bélugas. Érables, sapins, épinettes.",
            FunFacts = "Le Canada a le plus long littoral du monde (202 080 km).||Le Canada a 2 langues officielles.||Le sirop d'érable est 40 fois plus sucré que le sucre blanc.",
        },
        new()
        {
            Name = "États-Unis", Code = "USA", Code2 = "US",
            Capital = "Washington D.C.", FlagUrl = "🇺🇸", FlagImageUrl = Flag("US"),
            Language = "Anglais", Currency = "Dollar américain",
            ContinentId = continents["NA"].Id,
            Latitude = 37.0902, Longitude = -95.7129,
            Area = 9_833_517, Population = 335_000_000,
            Localization = "Amérique du Nord, entre Atlantique et Pacifique",
            Description = "Les États-Unis sont célèbres pour Hollywood, la Statue de la Liberté, le Grand Canyon et la Silicon Valley.",
            Culture = "Cowboys, jazz, blues, hip-hop, base-ball, Thanksgiving, hamburgers et fast-food.",
            Gastronomy = "Hamburger, hot-dog, barbecue, apple pie, mac & cheese, pancakes.",
            FaunaFlora = "Bisons, grizzlis, aigles à tête blanche, alligators. Séquoias géants, cactus saguaro.",
            FunFacts = "Les USA comptent 63 parcs nationaux.||Le drapeau américain a 50 étoiles pour 50 États.||Le premier homme sur la Lune (Neil Armstrong, 1969) était américain.",
        },
        new()
        {
            Name = "Mexique", Code = "MEX", Code2 = "MX",
            Capital = "Mexico", FlagUrl = "🇲🇽", FlagImageUrl = Flag("MX"),
            Language = "Espagnol", Currency = "Peso mexicain",
            ContinentId = continents["NA"].Id,
            Latitude = 23.6345, Longitude = -102.5528,
            Area = 1_964_375, Population = 130_000_000,
            Localization = "Amérique du Nord, entre USA et Amérique centrale",
            Description = "Le Mexique est connu pour ses tacos, ses pyramides mayas et sa fête des morts.",
            Culture = "Civilisations maya et aztèque, fête des Morts (Día de los Muertos), mariachis, tequila, lucha libre, Frida Kahlo.",
            Gastronomy = "Tacos, enchiladas, mole, guacamole, tamales, tequila, mezcal, churros.",
            FaunaFlora = "Jaguars, singes hurleurs, axolotls, toucans. Cactus, agaves, forêt tropicale.",
            FunFacts = "Mexico est construite sur les ruines de Tenochtitlan (aztèque).||Le Mexique a 35 sites UNESCO.||Le chocolat vient du Mexique (les Mayas l'appelaient 'nourriture des dieux').",
        },

        // ============================================================
        // AMÉRIQUE DU SUD
        // ============================================================
        new()
        {
            Name = "Brésil", Code = "BRA", Code2 = "BR",
            Capital = "Brasília", FlagUrl = "🇧🇷", FlagImageUrl = Flag("BR"),
            Language = "Portugais", Currency = "Real",
            ContinentId = continents["SA"].Id,
            Latitude = -14.2350, Longitude = -51.9253,
            Area = 8_515_767, Population = 215_000_000,
            Localization = "Amérique du Sud, le plus grand pays du continent",
            Description = "Le Brésil est le plus grand pays d'Amérique du Sud, célèbre pour le carnaval, la forêt amazonienne et le football.",
            Culture = "Samba, capoeira, carnaval de Rio, futebol, bossa nova. Le Brésil est un melting-pot de cultures africaines, européennes et amérindiennes.",
            Gastronomy = "Feijoada, açaí, pão de queijo, moqueca, brigadeiro, caipirinha.",
            FaunaFlora = "Jaguars, toucans, paresseux, dauphins roses d'Amazonie. Forêt tropicale, palmiers, orchidées.",
            FunFacts = "L'Amazonie produit 20% de l'oxygène de la planète.||Le Brésil a gagné 5 Coupes du monde de football.||Le Christ Rédempteur de Rio mesure 38 m.",
        },
        new()
        {
            Name = "Argentine", Code = "ARG", Code2 = "AR",
            Capital = "Buenos Aires", FlagUrl = "🇦🇷", FlagImageUrl = Flag("AR"),
            Language = "Espagnol", Currency = "Peso argentin",
            ContinentId = continents["SA"].Id,
            Latitude = -38.4161, Longitude = -63.6167,
            Area = 2_780_400, Population = 46_000_000,
            Localization = "Amérique du Sud, cône sud",
            Description = "L'Argentine est le pays du tango, du football et de la Patagonie.",
            Culture = "Tango de Buenos Aires, gauchos, maté, football (Maradona, Messi), littérature (Borges), théâtre Colón.",
            Gastronomy = "Asado (barbecue), empanadas, mate, dulce de leche, alfajores, vin de Mendoza.",
            FaunaFlora = "Pumas, condors, baleines franches, manchots. Pampa, quebracho, lenga en Patagonie.",
            FunFacts = "L'Argentine a 4 700 km du nord au sud.||Le tango est né dans les quartiers populaires de Buenos Aires.||L'Argentine a remporté 3 Coupes du monde (1978, 1986, 2022).",
        },
        new()
        {
            Name = "Pérou", Code = "PER", Code2 = "PE",
            Capital = "Lima", FlagUrl = "🇵🇪", FlagImageUrl = Flag("PE"),
            Language = "Espagnol", Currency = "Sol",
            ContinentId = continents["SA"].Id,
            Latitude = -9.1900, Longitude = -75.0152,
            Area = 1_285_216, Population = 34_000_000,
            Localization = "Amérique du Sud, côte Pacifique et Andes",
            Description = "Le Pérou abrite le Machu Picchu, les Incas et la forêt amazonienne.",
            Culture = "Empire inca, Machu Picchu, lignes de Nazca, musique andine, tissages traditionnels, fête de l'Inti Raymi (soleil).",
            Gastronomy = "Ceviche, lomo saltado, causa, anticuchos, pisco sour, quinoa.",
            FaunaFlora = "Lamas, alpagas, condors, vigognes. Pommes de terre (plus de 3 000 variétés !), coca, orchidées.",
            FunFacts = "Le Pérou a plus de 3 000 variétés de pommes de terre.||Le Machu Picchu a été redécouvert en 1911 par Hiram Bingham.||L'empire inca s'étendait sur 4 000 km.",
        },

        // ============================================================
        // OCÉANIE
        // ============================================================
        new()
        {
            Name = "Australie", Code = "AUS", Code2 = "AU",
            Capital = "Canberra", FlagUrl = "🇦🇺", FlagImageUrl = Flag("AU"),
            Language = "Anglais", Currency = "Dollar australien",
            ContinentId = continents["OC"].Id,
            Latitude = -25.2744, Longitude = 133.7751,
            Area = 7_692_024, Population = 26_000_000,
            Localization = "Océanie, entre océan Indien et Pacifique",
            Description = "L'Australie est célèbre pour les kangourous, l'Opéra de Sydney et la Grande Barrière de Corail.",
            Culture = "Culture aborigène de 65 000 ans, surfeurs, bushmen, cricket, rugby.",
            Gastronomy = "Barbecue (barbie), meat pie, Vegemite, lamingtons, barramundi.",
            FaunaFlora = "Kangourous, koalas, ornithorynques, diables de Tasmanie. Eucalyptus, wattle (mimosa).",
            FunFacts = "L'Australie est le plus grand pays du monde sans frontière terrestre.||La Grande Barrière de Corail est visible depuis l'espace.||Il y a plus de kangourous que d'habitants.",
        },
        new()
        {
            Name = "Nouvelle-Zélande", Code = "NZL", Code2 = "NZ",
            Capital = "Wellington", FlagUrl = "🇳🇿", FlagImageUrl = Flag("NZ"),
            Language = "Anglais & Maori", Currency = "Dollar néo-zélandais",
            ContinentId = continents["OC"].Id,
            Latitude = -40.9006, Longitude = 174.8860,
            Area = 268_838, Population = 5_200_000,
            Localization = "Océanie, au sud-est de l'Australie",
            Description = "La Nouvelle-Zélande est connue pour ses paysages du Seigneur des Anneaux et les Maoris.",
            Culture = "Culture maorie (haka, tattoo), rugby (All Blacks), cinéma (Peter Jackson), saut à l'élastique, randonnée.",
            Gastronomy = "Pavlova, hangi (cuisson maorie), agneau, fruits de mer, kumara (patate douce), hokey pokey (glace).",
            FaunaFlora = "Kiwi, kakapo, tuatara, dauphins d'Hector. Fougères argentées, kauri, manuka.",
            FunFacts = "La NZ a plus de moutons que d'habitants (5:1).||Le kiwi est un oiseau nocturne qui ne vole pas.||La NZ a été le premier pays à donner le droit de vote aux femmes (1893).",
        },

        new()
        {
            Name = "Libye", Code = "LBY", Code2 = "LY",
            Capital = "Tripoli", FlagUrl = "🇱🇾", FlagImageUrl = Flag("LY"),
            Language = "Arabe", Currency = "Dinar libyen",
            ContinentId = continents["AF"].Id,
            Latitude = 26.3351, Longitude = 17.2283,
            Area = 1_759_540, Population = 7_000_000,
            Localization = "Afrique du Nord, bordée par la Méditerranée",
            Description = "La Libye est un pays d'Afrique du Nord connu pour son désert du Sahara, ses paysages méditerranéens et son patrimoine antique.",
            Culture = "Culture arabo-berbère, traditions touarègues, musique traditionnelle et artisanat du désert.",
            Gastronomy = "Couscous, bazin, shorba, mbakbaka et thé libyen.",
            FaunaFlora = "Fennecs, gazelles, dromadaires et plantes adaptées au désert.",
            FunFacts = "La Libye possède une grande partie du désert du Sahara.||Leptis Magna est l'une des plus belles cités romaines antiques.||La Libye possède une longue côte méditerranéenne."
        },

        new()
        {
            Name = "Russie", Code = "RUS", Code2 = "RU",
            Capital = "Moscou", FlagUrl = "🇷🇺", FlagImageUrl = Flag("RU"),
            Language = "Russe", Currency = "Rouble",
            ContinentId = continents["EU"].Id,
            Latitude = 61.5240, Longitude = 105.3188,
            Area = 17_098_242, Population = 144_000_000,
            Localization = "Europe de l'Est et Asie du Nord (transcontinental)",
            Description = "La Russie est le plus grand pays du monde, célèbre pour la place Rouge, le transsibérien et ses hivers rigoureux.",
            Culture = "Héritage orthodoxe, ballets russes (Bolchoï), littérature (Tolstoï, Dostoïevski), matriochkas, échecs, conquête spatiale.",
            Gastronomy = "Bortsch, pelmeni, blinis, caviar, vodka, pirojki, salade Olivier.",
            FaunaFlora = "Ours bruns, tigres de Sibérie, loups, rennes. Taïga, bouleaux, sapins.",
            FunFacts = "La Russie couvre 11 fuseaux horaires.||Le lac Baïkal est le lac le plus profond du monde (1 642 m).||Le métro de Moscou est l'un des plus beaux du monde.",
        },

        new()
        {
            Name = "Arabie saoudite", Code = "SAU", Code2 = "SA",
            Capital = "Riyad", FlagUrl = "🇸🇦", FlagImageUrl = Flag("SA"),
            Language = "Arabe", Currency = "Riyal saoudien",
            ContinentId = continents["AS"].Id,
            Latitude = 23.8859, Longitude = 45.0792,
            Area = 2_149_690, Population = 36_000_000,
            Localization = "Péninsule arabique, Moyen-Orient",
            Description = "L'Arabie saoudite est le berceau de l'islam, célèbre pour La Mecque, Médine et ses déserts de sable.",
            Culture = "Islam, pèlerinage (Hajj), poésie bédouine, calligraphie arabe, hospitalité du café et des dattes. Sites UNESCO (Hegra/Madain Salih).",
            Gastronomy = "Kabsa, mandi, shawarma, falafel, houmous, dattes, qahwa (café arabe).",
            FaunaFlora = "Dromadaires, oryx d'Arabie, faucons, gazelles. Palmiers dattiers, acacias, plantes du désert.",
            FunFacts = "L'Arabie saoudite n'a pas de fleuve permanent.||La Mecque accueille plus de 2 millions de pèlerins chaque année.||Le pays possède l'un des plus grands déserts de sable du monde (Rub al-Khali).",
        },

        new()
        {
            Name = "Philippines", Code = "PHL", Code2 = "PH",
            Capital = "Manille", FlagUrl = "🇵🇭", FlagImageUrl = Flag("PH"),
            Language = "Filipino & Anglais", Currency = "Peso philippin",
            ContinentId = continents["AS"].Id,
            Latitude = 12.8797, Longitude = 121.7740,
            Area = 300_000, Population = 115_000_000,
            Localization = "Asie du Sud-Est, archipel du Pacifique",
            Description = "Les Philippines sont un archipel de 7 600 îles, célèbres pour leurs plages paradisiaques, les rizières de Banaue et le jeepney.",
            Culture = "Mélange de cultures malaisienne, espagnole et américaine. Fêtes religieuses (Santo Niño), karaoké, boxe (Manny Pacquiao), bayanihan (esprit communautaire).",
            Gastronomy = "Adobo, sinigang, lechón, halo-halo, pancit, lumpia, balut.",
            FaunaFlora = "Tarsier des Philippines, aigle des Philippines (monnaie), carabao. Orchidées, riz, cocotiers.",
            FunFacts = "Les Philippines comptent 7 641 îles.||Le jeepney est un moyen de transport emblématique.||L'aigle des Philippines est l'un des plus grands du monde.",
        },
    };

        db.Countries.AddRange(countries);
        db.SaveChanges();
    }


    public static void SeedFlagQuestions(ApplicationDbContext db)
    {
        // Ne pas dupliquer
        if (db.Questions.Any(q => q.Type == "FlagImage"))
            return;

        var countries = db.Countries
            .Where(c => c.Code2 != null && c.Code2 != "")
            .ToList();

        var random = Random.Shared;

        // Tous les drapeaux disponibles
        var allFlags = countries
            .Select(c => c.Code2.ToUpperInvariant())
            .Where(code => code.Length == 2 &&
                           code.All(c => c >= 'A' && c <= 'Z'))
            .Distinct()
            .ToDictionary(
                code => code,
                code => string.Concat(code.Select(c =>
                    char.ConvertFromUtf32(0x1F1E6 + c - 'A')))
            );

        foreach (var country in countries)
        {
            string code = country.Code2.ToUpperInvariant();

            // Vérifier le code ISO
            if (!allFlags.TryGetValue(code, out var correctFlag))
                continue;

            // Sélectionner 3 mauvais drapeaux
            var wrongFlags = allFlags
                .Where(f => f.Key != code)
                .OrderBy(_ => random.Next())
                .Take(3)
                .Select(f => f.Value)
                .ToList();

            if (wrongFlags.Count < 3)
                continue;

            // Ajouter le bon drapeau
            var options = new List<string>(wrongFlags)
        {
            correctFlag
        };

            // Mélanger les réponses
            for (int i = options.Count - 1; i > 0; i--)
            {
                int j = random.Next(i + 1);
                (options[i], options[j]) = (options[j], options[i]);
            }

            // Position de la bonne réponse
            char correctOption = (char)(
                'A' + options.IndexOf(correctFlag)
            );

            db.Questions.Add(new Question
            {
                CountryId = country.Id,
                Text = $"Quel est le drapeau de {country.Name} ?",
                Type = "FlagImage",
                OptionA = options[0],
                OptionB = options[1],
                OptionC = options[2],
                OptionD = options[3],
                CorrectOption = correctOption,
                Difficulty = 1
            });
        }

        db.SaveChanges();
    }


    // ============================================================
    // COLLECTIBLES (monuments, objets culturels, merveilles)
    // ============================================================
    public static void SeedCollectibles(ApplicationDbContext db)
    {
        if (db.CollectibleItems.Any()) return;

        var countries = db.Countries.ToDictionary(c => c.Code);
        var items = new List<CollectibleItem>();

        void Add(string code, string name, string category, string emoji, string rarity, string desc)
        {
            if (!countries.TryGetValue(code, out var country)) return;
            items.Add(new CollectibleItem
            {
                CountryId = country.Id,
                Name = name,
                Category = category,
                Emoji = emoji,
                Rarity = rarity,
                Description = desc,
            });
        }

        // FRANCE
        Add("FRA", "Tour Eiffel", "Monument", "🗼", "Legendary", "Symbole de Paris construite en 1889.");
        Add("FRA", "Château de Versailles", "Monument", "🏰", "Epic", "Palais royal du XVIIe siècle.");
        Add("FRA", "Notre-Dame", "Monument", "⛪", "Rare", "Cathédrale gothique emblématique.");
        Add("FRA", "Croissant", "CulturalObject", "🥐", "Common", "Viennoiserie française mondiale.");

        // TUNISIE
        Add("TUN", "Amphithéâtre d'El Jem", "Monument", "🏛️", "Epic", "Colisée romain du IIIe siècle.");
        Add("TUN", "Médina de Tunis", "Monument", "🕌", "Rare", "Centre historique classé UNESCO.");
        Add("TUN", "Couscous", "CulturalObject", "🍲", "Common", "Plat national tunisien.");

        // LIBYE
        Add("LBY", "Leptis Magna", "Monument", "🏛️", "Legendary","Ancienne cité romaine située sur la côte libyenne.");
        Add("LBY", "Sabratha", "Monument", "🏛️", "Epic", "Site archéologique romain célèbre pour son théâtre.");
        Add("LBY", "Bazin", "CulturalObject", "🍲", "Common", "Plat traditionnel libyen à base de pâte d'orge.");

        // BELGIQUE
        Add("BEL", "Atomium", "Monument", "⚛️", "Rare", "Monument futuriste de Bruxelles.");
        Add("BEL", "Gaufre", "CulturalObject", "🧇", "Common", "Spécialité belge.");

        // MAROC
        Add("MAR", "Mosquée Hassan II", "Monument", "🕌", "Epic", "Plus grande mosquée du Maroc.");
        Add("MAR", "Tajine", "CulturalObject", "🍲", "Common", "Plat traditionnel marocain.");

        // ALGÉRIE
        Add("DZA", "Casbah d'Alger", "Monument", "🏛️", "Rare", "Vieille ville d'Alger.");
        Add("DZA", "Tassili n'Ajjer", "NaturalWonder", "🏜️", "Epic", "Parc national du Sahara.");

        // ESPAGNE
        Add("ESP", "Sagrada Familia", "Monument", "⛪", "Legendary", "Basilique de Gaudí à Barcelone.");
        Add("ESP", "Paella", "CulturalObject", "🥘", "Common", "Plat emblématique espagnol.");
        Add("ESP", "Flamenco", "CulturalObject", "💃", "Rare", "Danse andalouse.");

        // ITALIE
        Add("ITA", "Colisée", "Monument", "🏛️", "Legendary", "Amphithéâtre romain de Rome.");
        Add("ITA", "Tour de Pise", "Monument", "🗼", "Epic", "Tour penchée célèbre.");
        Add("ITA", "Pizza", "CulturalObject", "🍕", "Common", "Spécialité italienne mondiale.");

        // ALLEMAGNE
        Add("DEU", "Porte de Brandebourg", "Monument", "🚪", "Epic", "Symbole de Berlin.");
        Add("DEU", "Château de Neuschwanstein", "Monument", "🏰", "Legendary", "Château féerique de Bavière.");

        // PORTUGAL
        Add("PRT", "Tour de Belém", "Monument", "🗼", "Rare", "Symbole de Lisbonne.");
        Add("PRT", "Pasteis de Nata", "CulturalObject", "🥧", "Common", "Tarte portugaise.");

        // ROYAUME-UNI
        Add("GBR", "Big Ben", "Monument", "🕰️", "Legendary", "Horloge de Londres.");
        Add("GBR", "Stonehenge", "Monument", "🗿", "Epic", "Mégalithes préhistoriques.");
        Add("GBR", "Thé anglais", "CulturalObject", "🫖", "Common", "Tradition britannique.");

        // ÉGYPTE
        Add("EGY", "Pyramides de Gizeh", "Monument", "🔺", "Legendary", "Tombeaux des pharaons.");
        Add("EGY", "Sphinx", "Monument", "🦁", "Epic", "Statue mythique égyptienne.");

        // SÉNÉGAL
        Add("SEN", "Île de Gorée", "Monument", "🏝️", "Epic", "Site UNESCO de Dakar.");
        Add("SEN", "Djembe", "CulturalObject", "🥁", "Rare", "Instrument traditionnel.");

        // AFRIQUE DU SUD
        Add("ZAF", "Table Mountain", "NaturalWonder", "🏔️", "Epic", "Montagne du Cap.");
        Add("ZAF", "Safari", "CulturalObject", "🦁", "Rare", "Observation d'animaux sauvages.");

        // NIGERIA
        Add("NGA", "Zuma Rock", "NaturalWonder", "🪨", "Rare", "Monolithe sacré du Nigeria.");

        // KENYA
        Add("KEN", "Kilimandjaro", "NaturalWonder", "🏔️", "Legendary", "Plus haut sommet d'Afrique.");

        // RUSSIE
        Add("RUS", "Place Rouge", "Monument", "🏛️", "Legendary", "Cœur historique de Moscou.");
        Add("RUS", "Cathédrale Saint-Basile", "Monument", "⛪", "Epic", "Cathédrale aux coupoles colorées.");
        Add("RUS", "Matriochka", "CulturalObject", "🪆", "Common", "Poupée russe emblématique.");
        Add("RUS", "Lac Baïkal", "NaturalWonder", "💧", "Legendary", "Lac le plus profond du monde.");

        // ARABIE SAOUDITE
        Add("SAU", "La Mecque", "Monument", "🕋", "Legendary", "Ville sainte de l'islam.");
        Add("SAU", "Hegra (Madain Salih)", "Monument", "🏛️", "Epic", "Cité nabatéenne classée UNESCO.");
        Add("SAU", "Dattes", "CulturalObject", "🌴", "Common", "Fruit emblématique du désert.");
        Add("SAU", "Rub al-Khali", "NaturalWonder", "🏜️", "Epic", "Le plus grand désert de sable du monde.");

        // PHILIPPINES
        Add("PHL", "Rizières de Banaue", "NaturalWonder", "🌾", "Legendary", "Rizières en terrasses de 2 000 ans.");
        Add("PHL", "Jeepney", "CulturalObject", "🚌", "Common", "Transport emblématique des Philippines.");
        Add("PHL", "Tarsier", "NaturalWonder", "🐒", "Rare", "Petit primate aux grands yeux.");
        Add("PHL", "Chocolates Hills", "NaturalWonder", "🍫", "Epic", "Collines de Bohol en forme de chocolat.");

        // JAPON
        Add("JPN", "Mont Fuji", "NaturalWonder", "🗻", "Legendary", "Volcan sacré du Japon.");
        Add("JPN", "Temple Senso-ji", "Monument", "⛩️", "Epic", "Temple bouddhiste de Tokyo.");
        Add("JPN", "Sushi", "CulturalObject", "🍣", "Common", "Spécialité japonaise.");

        // CHINE
        Add("CHN", "Grande Muraille", "Monument", "🧱", "Legendary", "Muraille de plus de 2000 ans.");
        Add("CHN", "Cité Interdite", "Monument", "🏯", "Epic", "Palais impérial de Pékin.");
        Add("CHN", "Panda géant", "NaturalWonder", "🐼", "Legendary", "Animal emblématique de Chine.");

        // INDE
        Add("IND", "Taj Mahal", "Monument", "🕌", "Legendary", "Mausolée d'Agra, symbole d'amour.");
        Add("IND", "Taj Mahal", "Monument", "🕌", "Legendary", "Mausolée d'Agra.");
        Add("IND", "Curry", "CulturalObject", "🍛", "Common", "Plat épicé indien.");

        // CORÉE DU SUD
        Add("KOR", "Palais Gyeongbokgung", "Monument", "🏯", "Epic", "Palais royal de Séoul.");
        Add("KOR", "Kimchi", "CulturalObject", "🥬", "Common", "Chou fermenté coréen.");

        // THAÏLANDE
        Add("THA", "Wat Arun", "Monument", "🛕", "Epic", "Temple de l'Aube à Bangkok.");

        // TURQUIE
        Add("TUR", "Sainte-Sophie", "Monument", "🕌", "Legendary", "Monument emblématique d'Istanbul.");
        Add("TUR", "Cappadoce", "NaturalWonder", "🎈", "Epic", "Cheminées de fées et montgolfières.");

        // CANADA
        Add("CAN", "Chutes du Niagara", "NaturalWonder", "💧", "Legendary", "Chutes spectaculaires.");
        Add("CAN", "Feuille d'érable", "CulturalObject", "🍁", "Common", "Symbole du Canada.");

        // USA
        Add("USA", "Statue de la Liberté", "Monument", "🗽", "Legendary", "Symbole de New York.");
        Add("USA", "Grand Canyon", "NaturalWonder", "🏜️", "Legendary", "Canyon mythique de l'Arizona.");
        Add("USA", "Hamburger", "CulturalObject", "🍔", "Common", "Plat emblématique américain.");

        // MEXIQUE
        Add("MEX", "Chichén Itzá", "Monument", "🏛️", "Legendary", "Pyramide maya du Yucatán.");
        Add("MEX", "Tacos", "CulturalObject", "🌮", "Common", "Spécialité mexicaine.");

        // BRÉSIL
        Add("BRA", "Christ Rédempteur", "Monument", "🗿", "Legendary", "Statue de Rio de Janeiro.");
        Add("BRA", "Amazonie", "NaturalWonder", "🌳", "Legendary", "Plus grande forêt tropicale.");
        Add("BRA", "Carnaval", "CulturalObject", "🎭", "Epic", "Fête mondiale de Rio.");

        // ARGENTINE
        Add("ARG", "Tango", "CulturalObject", "💃", "Epic", "Danse emblématique argentine.");
        Add("ARG", "Chutes d'Iguazú", "NaturalWonder", "💧", "Epic", "Chutes spectaculaires.");

        // PÉROU
        Add("PER", "Machu Picchu", "Monument", "🏔️", "Legendary", "Cité perdue des Incas.");

        // AUSTRALIE
        Add("AUS", "Opéra de Sydney", "Monument", "🎭", "Legendary", "Chef-d'œuvre architectural.");
        Add("AUS", "Grande Barrière de Corail", "NaturalWonder", "🐠", "Legendary", "Plus grand récif du monde.");
        Add("AUS", "Kangourou", "NaturalWonder", "🦘", "Rare", "Animal emblématique d'Australie.");

        // NOUVELLE-ZÉLANDE
        Add("NZL", "Milford Sound", "NaturalWonder", "🏔️", "Epic", "Fjord spectaculaire.");
        Add("NZL", "Kiwi", "NaturalWonder", "🥝", "Rare", "Oiseau emblématique.");

        db.CollectibleItems.AddRange(items);
        db.SaveChanges();
    }

    // ============================================================
    // QUESTIONS DE QUIZ (10 par pays)
    // ============================================================
    public static void SeedQuestions(ApplicationDbContext db)
    {
        if (db.Questions.Any()) return;

        var countries = db.Countries.ToDictionary(c => c.Code);
        var questions = new List<Question>();

        void Add(string code, string text, string type,
         string a, string b, string c, string d, char correct)
        {
            if (!countries.TryGetValue(code, out var country)) return;

            var options = new List<string> { a, b, c, d };

            // Récupérer la bonne réponse
            string correctAnswer = options[correct - 'A'];

            // Mélanger les réponses
            var random = Random.Shared;

            for (int i = options.Count - 1; i > 0; i--)
            {
                int j = random.Next(i + 1);
                (options[i], options[j]) = (options[j], options[i]);
            }

            // Trouver la nouvelle position de la bonne réponse
            char newCorrect = (char)('A' + options.IndexOf(correctAnswer));

            questions.Add(new Question
            {
                CountryId = country.Id,
                Text = text,
                Type = type,
                OptionA = options[0],
                OptionB = options[1],
                OptionC = options[2],
                OptionD = options[3],
                CorrectOption = newCorrect
            });
        }

        // ==================== FRANCE ====================
        Add("FRA", "Quelle est la capitale de la France ?", "Capital", "Lyon", "Paris", "Marseille", "Nice", 'B');
        Add("FRA", "Quel est le continent de la France ?", "Continent", "Afrique", "Asie", "Europe", "Amérique", 'C');
        Add("FRA", "Quelle est la langue officielle de la France ?", "Language", "Anglais", "Français", "Espagnol", "Allemand", 'B');
        Add("FRA", "Quel monument célèbre se trouve à Paris ?", "Monument", "Big Ben", "Tour Eiffel", "Colisée", "Statue de la Liberté", 'B');
        Add("FRA", "Quelle est la monnaie de la France ?", "Culture", "Euro", "Dollar", "Livre", "Franc", 'A');
        Add("FRA", "Quelles sont les couleurs du drapeau français ?", "Flag", "Rouge-Blanc-Bleu", "Bleu-Blanc-Rouge", "Vert-Blanc-Rouge", "Bleu-Jaune-Rouge", 'B');
        Add("FRA", "Quel fleuve traverse Paris ?", "NaturalWonder", "La Loire", "La Seine", "Le Rhône", "La Garonne", 'B');
        Add("FRA", "Quel musée parisien abrite la Joconde ?", "Monument", "Le Louvre", "Orsay", "Pompidou", "Versailles", 'A');
        Add("FRA", "Quelle fête nationale est célébrée le 14 juillet ?", "Culture", "La Fête nationale", "Noël", "Pâques", "Toussaint", 'A');
        Add("FRA", "Quelle région est célèbre pour ses châteaux ?", "Culture", "La Provence", "La Bretagne", "Le Val de Loire", "L'Alsace", 'C');

        // ==================== TUNISIE ====================
        Add("TUN", "Quelle est la capitale de la Tunisie ?", "Capital", "Sousse", "Tunis", "Sfax", "Bizerte", 'B');
        Add("TUN", "Quel est le continent de la Tunisie ?", "Continent", "Europe", "Asie", "Afrique", "Océanie", 'C');
        Add("TUN", "Quelle est la langue officielle de la Tunisie ?", "Language", "Français", "Arabe", "Berbère", "Anglais", 'B');
        Add("TUN", "Quel amphithéâtre romain célèbre se trouve en Tunisie ?", "Monument", "Colisée", "El Jem", "Carthage", "Dougga", 'B');
        Add("TUN", "Quelle est la monnaie de la Tunisie ?", "Culture", "Dinar", "Euro", "Dirham", "Livre", 'A');
        Add("TUN", "Quelles sont les couleurs du drapeau tunisien ?", "Flag", "Rouge-Blanc", "Vert-Blanc", "Bleu-Blanc", "Rouge-Noir", 'A');
        Add("TUN", "Quelle ville antique punique se trouve en Tunisie ?", "Monument", "Carthage", "Rome", "Athènes", "Alexandrie", 'A');
        Add("TUN", "Quel désert s'étend au sud de la Tunisie ?", "NaturalWonder", "Le Sahara", "Le Gobi", "Le Kalahari", "Le Mojave", 'A');
        Add("TUN", "Quel plat tunisien est à base de semoule ?", "Culture", "Le couscous", "La paella", "La pizza", "Le sushi", 'A');
        Add("TUN", "Quelle île tunisienne est célèbre pour ses plages ?", "NaturalWonder", "Djerba", "Corse", "Sardaigne", "Malte", 'A');

        // ==================== BELGIQUE ====================
        Add("BEL", "Quelle est la capitale de la Belgique ?", "Capital", "Anvers", "Bruxelles", "Gand", "Liège", 'B');
        Add("BEL", "Quel est le continent de la Belgique ?", "Continent", "Amérique", "Europe", "Asie", "Afrique", 'B');
        Add("BEL", "Quel monument célèbre de Bruxelles représente des atomes ?", "Monument", "Atomium", "Big Ben", "Tour Eiffel", "Sagrada Familia", 'A');
        Add("BEL", "Quelle est la monnaie de la Belgique ?", "Culture", "Euro", "Dollar", "Livre", "Franc", 'A');
        Add("BEL", "Quelles sont les couleurs du drapeau belge ?", "Flag", "Noir-Jaune-Rouge", "Rouge-Blanc-Bleu", "Vert-Blanc-Rouge", "Bleu-Noir-Jaune", 'A');
        Add("BEL", "Quelle spécialité culinaire est belge ?", "Culture", "Gaufre", "Pizza", "Sushi", "Tacos", 'A');
        Add("BEL", "Quelles sont les langues officielles de la Belgique ?", "Language", "Français & Néerlandais", "Anglais", "Allemand", "Espagnol", 'A');
        Add("BEL", "Quel célèbre Manneken Pis se trouve à Bruxelles ?", "Monument", "Une fontaine", "Une cathédrale", "Un château", "Un musée", 'A');
        Add("BEL", "Quelle bande dessinée belge est célèbre ?", "Culture", "Tintin", "Astérix", "Dragon Ball", "Batman", 'A');
        Add("BEL", "Quel port belge est l'un des plus grands d'Europe ?", "Culture", "Anvers", "Bruges", "Namur", "Mons", 'A');

        // ==================== LIBYE ====================
        Add("LBY", "Quelle est la capitale de la Libye ?", "Capital","Benghazi", "Tripoli", "Misrata", "Tobrouk", 'B');
        Add("LBY", "Sur quel continent se trouve la Libye ?", "Continent","Europe", "Asie", "Afrique", "Océanie", 'C');
        Add("LBY", "Quelle est la langue officielle de la Libye ?", "Language","Français", "Arabe", "Anglais", "Italien", 'B');
        Add("LBY", "Quelle mer borde la Libye au nord ?", "NaturalWonder","La mer Rouge", "La mer Noire", "La mer Méditerranée", "La mer Baltique", 'C');
        Add("LBY", "Quelle est la monnaie de la Libye ?", "Culture","Dinar libyen", "Dinar tunisien", "Dirham", "Livre égyptienne", 'A');
        Add("LBY", "Quelles sont les couleurs du drapeau libyen actuel ?", "Flag","Rouge-Noir-Vert avec croissant et étoile","Vert-Blanc-Rouge","Bleu-Blanc-Rouge","Noir-Rouge-Jaune", 'A');
        Add("LBY", "Quel célèbre site archéologique romain se trouve en Libye ?", "Monument","Le Colisée", "Leptis Magna", "Carthage", "Pompéi", 'B');
        Add("LBY", "Quel grand désert couvre une partie importante de la Libye ?", "NaturalWonder","Le désert du Gobi", "Le désert du Sahara", "Le désert du Kalahari", "Le désert de Mojave", 'B');
        Add("LBY", "Quel plat traditionnel est populaire en Libye ?", "Culture","Bazin", "Paella", "Sushi", "Pizza", 'A');
        Add("LBY", "Quel pays partage une frontière terrestre avec la Libye ?", "Culture","Espagne", "Maroc", "Tunisie", "Sénégal", 'C');

        // ==================== MAROC ====================
        Add("MAR", "Quelle est la capitale du Maroc ?", "Capital", "Casablanca", "Marrakech", "Rabat", "Fès", 'C');
        Add("MAR", "Quel est le continent du Maroc ?", "Continent", "Asie", "Afrique", "Europe", "Amérique", 'B');
        Add("MAR", "Quelle est la langue officielle du Maroc ?", "Language", "Arabe", "Français", "Espagnol", "Anglais", 'A');
        Add("MAR", "Quelle grande mosquée se trouve à Casablanca ?", "Monument", "Mosquée Hassan II", "Mosquée Bleue", "Al-Aqsa", "Koutoubia", 'A');
        Add("MAR", "Quelle est la monnaie du Maroc ?", "Culture", "Dirham", "Dinar", "Euro", "Livre", 'A');
        Add("MAR", "Quelles sont les couleurs du drapeau marocain ?", "Flag", "Rouge-Vert", "Vert-Blanc", "Rouge-Noir", "Bleu-Blanc", 'A');
        Add("MAR", "Quelle chaîne de montagnes traverse le Maroc ?", "NaturalWonder", "L'Atlas", "Les Alpes", "Les Andes", "L'Himalaya", 'A');
        Add("MAR", "Quelle ville marocaine est surnommée la ville rouge ?", "Culture", "Marrakech", "Rabat", "Tanger", "Agadir", 'A');
        Add("MAR", "Quel plat marocain est cuit dans un plat conique ?", "Culture", "Le tajine", "La paella", "Le couscous", "La pizza", 'A');
        Add("MAR", "Quel détroit sépare le Maroc de l'Espagne ?", "NaturalWonder", "Le détroit de Gibraltar", "Le Bosphore", "Le détroit de Messine", "Suez", 'A');

        // ==================== ALGÉRIE ====================
        Add("DZA", "Quelle est la capitale de l'Algérie ?", "Capital", "Oran", "Alger", "Constantine", "Annaba", 'B');
        Add("DZA", "Quel est le continent de l'Algérie ?", "Continent", "Asie", "Europe", "Afrique", "Océanie", 'C');
        Add("DZA", "Quelle est la langue officielle de l'Algérie ?", "Language", "Arabe", "Français", "Berbère", "Anglais", 'A');
        Add("DZA", "Quel est le plus grand désert d'Algérie ?", "Culture", "Sahara", "Gobi", "Kalahari", "Mojave", 'A');
        Add("DZA", "Quelle est la monnaie de l'Algérie ?", "Culture", "Dinar", "Dirham", "Euro", "Livre", 'A');
        Add("DZA", "Quelles sont les couleurs du drapeau algérien ?", "Flag", "Vert-Blanc-Rouge", "Rouge-Blanc-Vert", "Vert-Blanc", "Rouge-Vert", 'A');
        Add("DZA", "Quelle ville algérienne est célèbre pour ses ponts ?", "Monument", "Constantine", "Oran", "Alger", "Tlemcen", 'A');
        Add("DZA", "Quelles ruines romaines se trouvent en Algérie ?", "Monument", "Timgad", "Pompéi", "Éphèse", "Baalbek", 'A');
        Add("DZA", "Quel massif montagneux est en Algérie ?", "NaturalWonder", "Le Hoggar", "Les Alpes", "L'Atlas", "L'Oural", 'A');
        Add("DZA", "Quel plat algérien est à base de semoule ?", "Culture", "Le couscous", "Le tajine", "La paella", "Le sushi", 'A');

        // ==================== ESPAGNE ====================
        Add("ESP", "Quelle est la capitale de l'Espagne ?", "Capital", "Barcelone", "Madrid", "Séville", "Valence", 'B');
        Add("ESP", "Quel est le continent de l'Espagne ?", "Continent", "Afrique", "Europe", "Asie", "Amérique", 'B');
        Add("ESP", "Quelle est la langue officielle de l'Espagne ?", "Language", "Espagnol", "Français", "Portugais", "Italien", 'A');
        Add("ESP", "Quel monument célèbre se trouve à Barcelone ?", "Monument", "Sagrada Familia", "Tour Eiffel", "Colisée", "Big Ben", 'A');
        Add("ESP", "Quelle est la monnaie de l'Espagne ?", "Culture", "Euro", "Peso", "Livre", "Franc", 'A');
        Add("ESP", "Quel plat est emblématique de l'Espagne ?", "Culture", "Paella", "Pizza", "Sushi", "Couscous", 'A');
        Add("ESP", "Quelle danse est emblématique de l'Espagne ?", "Culture", "Flamenco", "Tango", "Salsa", "Samba", 'A');
        Add("ESP", "Quelles sont les couleurs du drapeau espagnol ?", "Flag", "Rouge-Jaune-Rouge", "Bleu-Blanc-Rouge", "Vert-Blanc-Rouge", "Noir-Rouge-Or", 'A');
        Add("ESP", "Quel architecte a conçu la Sagrada Familia ?", "Culture", "Gaudí", "Le Corbusier", "Michel-Ange", "Da Vinci", 'A');
        Add("ESP", "Quelle ville espagnole accueille la Tomatina ?", "Culture", "Buñol", "Madrid", "Séville", "Grenade", 'A');

        // ==================== ITALIE ====================
        Add("ITA", "Quelle est la capitale de l'Italie ?", "Capital", "Milan", "Rome", "Naples", "Venise", 'B');
        Add("ITA", "Quel est le continent de l'Italie ?", "Continent", "Afrique", "Asie", "Europe", "Amérique", 'C');
        Add("ITA", "Quelle est la langue officielle de l'Italie ?", "Language", "Italien", "Espagnol", "Français", "Portugais", 'A');
        Add("ITA", "Quel monument romain se trouve à Rome ?", "Monument", "Colisée", "Tour de Pise", "Big Ben", "Sagrada Familia", 'A');
        Add("ITA", "Quelle est la monnaie de l'Italie ?", "Culture", "Euro", "Livre", "Dollar", "Franc", 'A');
        Add("ITA", "Quel plat est emblématique de l'Italie ?", "Culture", "Pizza", "Tacos", "Curry", "Sushi", 'A');
        Add("ITA", "Quelle ville italienne est construite sur des canaux ?", "Monument", "Venise", "Rome", "Milan", "Florence", 'A');
        Add("ITA", "Quel volcan domine Naples ?", "NaturalWonder", "Le Vésuve", "L'Etna", "Le Stromboli", "Le Fuji", 'A');
        Add("ITA", "Quelles sont les couleurs du drapeau italien ?", "Flag", "Vert-Blanc-Rouge", "Bleu-Blanc-Rouge", "Rouge-Jaune-Rouge", "Noir-Rouge-Or", 'A');
        Add("ITA", "Quelle ville italienne est célèbre pour la mode ?", "Culture", "Milan", "Rome", "Naples", "Turin", 'A');

        // ==================== ALLEMAGNE ====================
        Add("DEU", "Quelle est la capitale de l'Allemagne ?", "Capital", "Munich", "Berlin", "Hambourg", "Francfort", 'B');
        Add("DEU", "Quel est le continent de l'Allemagne ?", "Continent", "Asie", "Europe", "Afrique", "Amérique", 'B');
        Add("DEU", "Quelle est la langue officielle de l'Allemagne ?", "Language", "Allemand", "Français", "Anglais", "Italien", 'A');
        Add("DEU", "Quel monument célèbre se trouve à Berlin ?", "Monument", "Porte de Brandebourg", "Tour Eiffel", "Big Ben", "Colisée", 'A');
        Add("DEU", "Quelle est la monnaie de l'Allemagne ?", "Culture", "Euro", "Mark", "Livre", "Dollar", 'A');
        Add("DEU", "Quel château féerique est en Allemagne ?", "Monument", "Neuschwanstein", "Versailles", "Chambord", "Windsor", 'A');
        Add("DEU", "Quelles sont les couleurs du drapeau allemand ?", "Flag", "Noir-Rouge-Or", "Rouge-Blanc-Bleu", "Vert-Blanc-Rouge", "Bleu-Noir-Jaune", 'A');
        Add("DEU", "Quel fleuve traverse l'Allemagne ?", "NaturalWonder", "Le Rhin", "La Seine", "Le Danube", "L'Elbe", 'A');
        Add("DEU", "Quelle fête allemande est célèbre à Munich ?", "Culture", "L'Oktoberfest", "Le Carnaval", "La Tomatina", "Noël", 'A');
        Add("DEU", "Quelle ville allemande est célèbre pour son mur ?", "Monument", "Berlin", "Munich", "Cologne", "Hambourg", 'A');

        // ==================== PORTUGAL ====================
        Add("PRT", "Quelle est la capitale du Portugal ?", "Capital", "Porto", "Lisbonne", "Faro", "Coimbra", 'B');
        Add("PRT", "Quel est le continent du Portugal ?", "Continent", "Afrique", "Europe", "Asie", "Amérique", 'B');
        Add("PRT", "Quelle est la langue officielle du Portugal ?", "Language", "Portugais", "Espagnol", "Français", "Italien", 'A');
        Add("PRT", "Quelle est la monnaie du Portugal ?", "Culture", "Euro", "Escudo", "Livre", "Real", 'A');
        Add("PRT", "Quel monument célèbre se trouve à Lisbonne ?", "Monument", "Tour de Belém", "Big Ben", "Tour Eiffel", "Colisée", 'A');
        Add("PRT", "Quelles sont les couleurs du drapeau portugais ?", "Flag", "Vert-Rouge", "Bleu-Blanc", "Rouge-Jaune", "Noir-Rouge", 'A');
        Add("PRT", "Quel fleuve traverse Lisbonne ?", "NaturalWonder", "Le Tage", "Le Douro", "Le Rhin", "L'Èbre", 'A');
        Add("PRT", "Quelle île portugaise est célèbre pour ses paysages ?", "NaturalWonder", "Madère", "Majorque", "Sicile", "Corse", 'A');
        Add("PRT", "Quel explorateur portugais a découvert la route des Indes ?", "Culture", "Vasco de Gama", "Christophe Colomb", "Magellan", "Marco Polo", 'A');
        Add("PRT", "Quelle spécialité portugaise est une pâtisserie ?", "Culture", "Le Pastel de Nata", "La crêpe", "Le croissant", "La gaufre", 'A');

        // ==================== ROYAUME-UNI ====================
        Add("GBR", "Quelle est la capitale du Royaume-Uni ?", "Capital", "Manchester", "Londres", "Édimbourg", "Liverpool", 'B');
        Add("GBR", "Quel est le continent du Royaume-Uni ?", "Continent", "Amérique", "Europe", "Asie", "Océanie", 'B');
        Add("GBR", "Quelle est la langue officielle du Royaume-Uni ?", "Language", "Anglais", "Français", "Allemand", "Espagnol", 'A');
        Add("GBR", "Quel monument célèbre se trouve à Londres ?", "Monument", "Big Ben", "Tour Eiffel", "Colisée", "Sagrada Familia", 'A');
        Add("GBR", "Quelle est la monnaie du Royaume-Uni ?", "Culture", "Livre sterling", "Euro", "Dollar", "Franc", 'A');
        Add("GBR", "Quelles sont les couleurs du drapeau britannique ?", "Flag", "Rouge-Blanc-Bleu", "Vert-Blanc-Rouge", "Noir-Rouge-Or", "Bleu-Jaune-Rouge", 'A');
        Add("GBR", "Quel fleuve traverse Londres ?", "NaturalWonder", "La Tamise", "La Seine", "Le Rhin", "La Loire", 'A');
        Add("GBR", "Quelle famille royale règne au Royaume-Uni ?", "Culture", "Les Windsor", "Les Bourbons", "Les Habsbourg", "Les Romanov", 'A');
        Add("GBR", "Quel monument mégalithique est en Angleterre ?", "Monument", "Stonehenge", "Les Pyramides", "Le Colisée", "Le Parthénon", 'A');
        Add("GBR", "Quel sport est né en Angleterre ?", "Culture", "Le football", "Le basket", "Le baseball", "Le rugby", 'A');

        // ==================== ÉGYPTE ====================
        Add("EGY", "Quelle est la capitale de l'Égypte ?", "Capital", "Alexandrie", "Le Caire", "Louxor", "Assouan", 'B');
        Add("EGY", "Quel est le continent de l'Égypte ?", "Continent", "Asie", "Afrique", "Europe", "Océanie", 'B');
        Add("EGY", "Quelle est la langue officielle de l'Égypte ?", "Language", "Arabe", "Français", "Anglais", "Copte", 'A');
        Add("EGY", "Quel monument célèbre est en Égypte ?", "Monument", "Pyramides de Gizeh", "Colisée", "Taj Mahal", "Tour Eiffel", 'A');
        Add("EGY", "Quelle est la monnaie de l'Égypte ?", "Culture", "Livre égyptienne", "Dinar", "Euro", "Dollar", 'A');
        Add("EGY", "Quelles sont les couleurs du drapeau égyptien ?", "Flag", "Rouge-Blanc-Noir", "Vert-Blanc-Rouge", "Bleu-Blanc-Rouge", "Noir-Rouge-Or", 'A');
        Add("EGY", "Quel fleuve traverse l'Égypte ?", "NaturalWonder", "Le Nil", "Le Congo", "Le Niger", "L'Amazone", 'A');
        Add("EGY", "Quel pharaon est célèbre pour son tombeau découvert ?", "Culture", "Toutânkhamon", "Ramsès II", "Cléopâtre", "Néfertiti", 'A');
        Add("EGY", "Quelle mer borde l'Égypte à l'est ?", "NaturalWonder", "La mer Rouge", "La mer Noire", "La Méditerranée", "La mer Baltique", 'A');
        Add("EGY", "Quelle ville égyptienne abrite le temple de Karnak ?", "Monument", "Louxor", "Le Caire", "Alexandrie", "Assouan", 'A');

        // ==================== SÉNÉGAL ====================
        Add("SEN", "Quelle est la capitale du Sénégal ?", "Capital", "Thiès", "Dakar", "Saint-Louis", "Touba", 'B');
        Add("SEN", "Quel est le continent du Sénégal ?", "Continent", "Europe", "Afrique", "Asie", "Amérique", 'B');
        Add("SEN", "Quelle est la langue officielle du Sénégal ?", "Language", "Français", "Anglais", "Arabe", "Wolof", 'A');
        Add("SEN", "Quel plat est emblématique du Sénégal ?", "Culture", "Thieboudienne", "Couscous", "Tajine", "Paella", 'A');
        Add("SEN", "Quelle est la monnaie du Sénégal ?", "Culture", "Franc CFA", "Euro", "Dinar", "Dollar", 'A');
        Add("SEN", "Quelles sont les couleurs du drapeau sénégalais ?", "Flag", "Vert-Jaune-Rouge", "Rouge-Blanc-Bleu", "Bleu-Blanc-Rouge", "Noir-Rouge-Or", 'A');
        Add("SEN", "Quelle île sénégalaise est inscrite au patrimoine mondial ?", "Monument", "Gorée", "Djerba", "Zanzibar", "Madère", 'A');
        Add("SEN", "Quel fleuve borde le Sénégal au nord ?", "NaturalWonder", "Le fleuve Sénégal", "Le Nil", "Le Congo", "Le Niger", 'A');
        Add("SEN", "Quelle ville sénégalaise est célèbre pour sa musique ?", "Culture", "Dakar", "Thiès", "Saint-Louis", "Touba", 'A');
        Add("SEN", "Quel lac rose se trouve au Sénégal ?", "NaturalWonder", "Le lac Retba", "Le lac Victoria", "Le lac Tchad", "Le lac Tanganyika", 'A');

        // ==================== AFRIQUE DU SUD ====================
        Add("ZAF", "Quelle est la capitale de l'Afrique du Sud ?", "Capital", "Le Cap", "Pretoria", "Durban", "Johannesburg", 'B');
        Add("ZAF", "Quel est le continent de l'Afrique du Sud ?", "Continent", "Asie", "Europe", "Afrique", "Océanie", 'C');
        Add("ZAF", "Quel célèbre leader a lutté contre l'apartheid ?", "Culture", "Nelson Mandela", "Mahatma Gandhi", "Martin Luther King", "Barack Obama", 'A');
        Add("ZAF", "Quelle est la monnaie de l'Afrique du Sud ?", "Culture", "Rand", "Dinar", "Euro", "Dollar", 'A');
        Add("ZAF", "Quelle langue est la plus parlée en Afrique du Sud ?", "Language", "Zoulou", "Afrikaans", "Anglais", "Xhosa", 'A');
        Add("ZAF", "Quelle montagne domine Le Cap ?", "NaturalWonder", "La montagne de la Table", "Le Kilimandjaro", "L'Everest", "Le Mont Kenya", 'A');
        Add("ZAF", "Quelles sont les couleurs du drapeau sud-africain ?", "Flag", "Noir-Vert-Jaune-Blanc-Rouge-Bleu", "Rouge-Blanc-Bleu", "Vert-Jaune-Noir", "Bleu-Blanc-Rouge", 'A');
        Add("ZAF", "Quel parc national sud-africain est célèbre ?", "NaturalWonder", "Le parc Kruger", "Le Serengeti", "Le Masai Mara", "Le Yellowstone", 'A');
        Add("ZAF", "Quelle ville sud-africaine est surnommée la ville mère ?", "Culture", "Le Cap", "Pretoria", "Durban", "Johannesburg", 'A');
        Add("ZAF", "Quel sport est très populaire en Afrique du Sud ?", "Culture", "Le rugby", "Le cricket", "Le football", "Le baseball", 'A');

        // ==================== NIGERIA ====================
        Add("NGA", "Quelle est la capitale du Nigeria ?", "Capital", "Lagos", "Abuja", "Kano", "Ibadan", 'B');
        Add("NGA", "Quel est le continent du Nigeria ?", "Continent", "Europe", "Afrique", "Asie", "Amérique", 'B');
        Add("NGA", "Quelle est la langue officielle du Nigeria ?", "Language", "Anglais", "Français", "Arabe", "Swahili", 'A');
        Add("NGA", "Quel fleuve traverse le Nigeria ?", "NaturalWonder", "Niger", "Nil", "Congo", "Zambèze", 'A');
        Add("NGA", "Quelle est la monnaie du Nigeria ?", "Culture", "Naira", "Dinar", "Euro", "Rand", 'A');
        Add("NGA", "Quelles sont les couleurs du drapeau nigérian ?", "Flag", "Vert-Blanc-Vert", "Rouge-Blanc-Rouge", "Bleu-Blanc-Bleu", "Noir-Jaune-Rouge", 'A');
        Add("NGA", "Quelle ville nigériane est la plus peuplée ?", "Culture", "Lagos", "Abuja", "Kano", "Ibadan", 'A');
        Add("NGA", "Quel peuple est majoritaire au nord du Nigeria ?", "Culture", "Les Haoussa", "Les Yoruba", "Les Igbo", "Les Zoulous", 'A');
        Add("NGA", "Quelle industrie est importante au Nigeria ?", "Culture", "Le pétrole", "Le tourisme", "Le vin", "L'automobile", 'A');
        Add("NGA", "Quel parc national nigérian est célèbre ?", "NaturalWonder", "Le parc de Yankari", "Le Kruger", "Le Serengeti", "Le Yellowstone", 'A');

        // ==================== KENYA ====================
        Add("KEN", "Quelle est la capitale du Kenya ?", "Capital", "Mombasa", "Nairobi", "Kisumu", "Nakuru", 'B');
        Add("KEN", "Quel est le continent du Kenya ?", "Continent", "Afrique", "Asie", "Europe", "Océanie", 'A');
        Add("KEN", "Quel animal est célèbre au Kenya ?", "NaturalWonder", "Lion", "Panda", "Kangourou", "Tigre", 'A');
        Add("KEN", "Quelle est la langue officielle du Kenya ?", "Language", "Swahili & Anglais", "Français", "Arabe", "Portugais", 'A');
        Add("KEN", "Quelle est la monnaie du Kenya ?", "Culture", "Shilling", "Naira", "Rand", "Dinar", 'A');
        Add("KEN", "Quelles sont les couleurs du drapeau kényan ?", "Flag", "Noir-Rouge-Vert-Blanc", "Rouge-Blanc-Bleu", "Vert-Jaune-Rouge", "Bleu-Blanc-Rouge", 'A');
        Add("KEN", "Quel parc national kényan est célèbre pour ses safaris ?", "NaturalWonder", "Le Masai Mara", "Le Kruger", "Le Serengeti", "Le Yellowstone", 'A');
        Add("KEN", "Quelle montagne se trouve au Kenya ?", "NaturalWonder", "Le Mont Kenya", "Le Kilimandjaro", "L'Everest", "Le Mont Blanc", 'A');
        Add("KEN", "Quel lac kényan est célèbre pour ses flamants roses ?", "NaturalWonder", "Le lac Nakuru", "Le lac Victoria", "Le lac Tchad", "Le lac Tanganyika", 'A');
        Add("KEN", "Quel athlète kényan est célèbre pour la course ?", "Culture", "Eliud Kipchoge", "Usain Bolt", "Carl Lewis", "Mo Farah", 'A');

        // ==================== RUSSIE ====================
        Add("RUS", "Quelle est la capitale de la Russie ?", "Capital", "Saint-Pétersbourg", "Moscou", "Novossibirsk", "Kazan", 'B');
        Add("RUS", "Quel est le continent de la Russie ?", "Continent", "Europe & Asie", "Europe", "Asie", "Afrique", 'A');
        Add("RUS", "Quelle est la langue officielle de la Russie ?", "Language", "Russe", "Ukrainien", "Biélorusse", "Anglais", 'A');
        Add("RUS", "Quelle est la monnaie de la Russie ?", "Culture", "Rouble", "Euro", "Dollar", "Livre", 'A');
        Add("RUS", "Quel lac russe est le plus profond du monde ?", "NaturalWonder", "Le lac Baïkal", "Le lac Ladoga", "La mer Caspienne", "Le lac Onega", 'A');
        Add("RUS", "Quelles sont les couleurs du drapeau russe ?", "Flag", "Blanc-Bleu-Rouge", "Rouge-Blanc-Bleu", "Vert-Blanc-Rouge", "Noir-Rouge-Or", 'A');
        Add("RUS", "Quelle cathédrale colorée se trouve à Moscou ?", "Monument", "Saint-Basile", "Sainte-Sophie", "Notre-Dame", "Sagrada Familia", 'A');
        Add("RUS", "Quel fleuve russe est le plus long d'Europe ?", "NaturalWonder", "La Volga", "Le Danube", "Le Rhin", "La Seine", 'A');
        Add("RUS", "Quel écrivain russe a écrit Guerre et Paix ?", "Culture", "Tolstoï", "Dostoïevski", "Tchekhov", "Pouchkine", 'A');
        Add("RUS", "Quel train traverse la Russie d'ouest en est ?", "Culture", "Le Transsibérien", "L'Orient-Express", "Le Shinkansen", "Le TGV", 'A');

        // ==================== ARABIE SAOUDITE ====================
        Add("SAU", "Quelle est la capitale de l'Arabie saoudite ?", "Capital", "Djeddah", "Riyad", "La Mecque", "Dammam", 'B');
        Add("SAU", "Quel est le continent de l'Arabie saoudite ?", "Continent", "Asie", "Afrique", "Europe", "Océanie", 'A');
        Add("SAU", "Quelle est la langue officielle de l'Arabie saoudite ?", "Language", "Arabe", "Persan", "Turc", "Anglais", 'A');
        Add("SAU", "Quelle est la monnaie de l'Arabie saoudite ?", "Culture", "Riyal saoudien", "Dinar", "Dirham", "Livre", 'A');
        Add("SAU", "Quelle ville sainte de l'islam est en Arabie saoudite ?", "Monument", "La Mecque", "Jérusalem", "Médine", "Bagdad", 'A');
        Add("SAU", "Quelles sont les couleurs du drapeau saoudien ?", "Flag", "Vert-Blanc", "Rouge-Blanc", "Noir-Rouge", "Bleu-Blanc", 'A');
        Add("SAU", "Quel désert saoudien est le plus grand de sable ?", "NaturalWonder", "Le Rub al-Khali", "Le Sahara", "Le Gobi", "Le Kalahari", 'A');
        Add("SAU", "Quel animal est emblématique du désert saoudien ?", "NaturalWonder", "Le dromadaire", "Le cheval", "Le lion", "L'éléphant", 'A');
        Add("SAU", "Quel site nabatéen est en Arabie saoudite ?", "Monument", "Hegra (Madain Salih)", "Pétra", "Palmyre", "Timgad", 'A');
        Add("SAU", "Quel détroit sépare l'Arabie saoudite de l'Égypte ?", "NaturalWonder", "Le détroit de Tiran", "Gibraltar", "Bosphore", "Suez", 'A');

        // ==================== PHILIPPINES ====================
        Add("PHL", "Quelle est la capitale des Philippines ?", "Capital", "Cebu", "Manille", "Davao", "Quezon City", 'B');
        Add("PHL", "Quel est le continent des Philippines ?", "Continent", "Asie", "Océanie", "Afrique", "Europe", 'A');
        Add("PHL", "Quelle est la langue officielle des Philippines ?", "Language", "Filipino & Anglais", "Espagnol", "Malais", "Chinois", 'A');
        Add("PHL", "Quelle est la monnaie des Philippines ?", "Culture", "Peso philippin", "Baht", "Ringgit", "Rupiah", 'A');
        Add("PHL", "Quel animal est emblématique des Philippines ?", "NaturalWonder", "Le tarsier", "Le panda", "Le kangourou", "Le lion", 'A');
        Add("PHL", "Quelles sont les couleurs du drapeau philippin ?", "Flag", "Bleu-Rouge-Blanc-Jaune", "Rouge-Blanc-Bleu", "Vert-Jaune-Rouge", "Noir-Rouge-Or", 'A');
        Add("PHL", "Quelles rizières célèbres sont aux Philippines ?", "NaturalWonder", "Les rizières de Banaue", "Les rizières de Bali", "Les rizières de Sapa", "Les rizières de Longsheng", 'A');
        Add("PHL", "Quel moyen de transport est emblématique des Philippines ?", "Culture", "Le jeepney", "Le tuk-tuk", "Le bus", "Le tramway", 'A');
        Add("PHL", "Combien d'îles composent les Philippines ?", "Culture", "Plus de 7 000", "Environ 500", "Environ 1 000", "Environ 3 000", 'A');
        Add("PHL", "Quel boxeur philippin est célèbre ?", "Culture", "Manny Pacquiao", "Mohamed Ali", "Mike Tyson", "Floyd Mayweather", 'A');

        // ==================== JAPON ====================
        Add("JPN", "Quelle est la capitale du Japon ?", "Capital", "Kyoto", "Tokyo", "Osaka", "Hiroshima", 'B');
        Add("JPN", "Quel est le continent du Japon ?", "Continent", "Europe", "Asie", "Afrique", "Amérique", 'B');
        Add("JPN", "Quelle est la langue officielle du Japon ?", "Language", "Japonais", "Chinois", "Coréen", "Anglais", 'A');
        Add("JPN", "Quel volcan célèbre est au Japon ?", "NaturalWonder", "Mont Fuji", "Vésuve", "Etna", "Kilimandjaro", 'A');
        Add("JPN", "Quel plat est emblématique du Japon ?", "Culture", "Sushi", "Pizza", "Tacos", "Curry", 'A');
        Add("JPN", "Quelles sont les couleurs du drapeau japonais ?", "Flag", "Blanc-Rouge", "Bleu-Blanc", "Vert-Blanc", "Noir-Rouge", 'A');
        Add("JPN", "Quelle fleur est emblématique du Japon ?", "Culture", "Le cerisier en fleurs", "La rose", "Le lys", "La tulipe", 'A');
        Add("JPN", "Quel art martial est né au Japon ?", "Culture", "Le judo", "Le taekwondo", "Le kung-fu", "La boxe", 'A');
        Add("JPN", "Quelle ville japonaise est l'ancienne capitale ?", "Culture", "Kyoto", "Tokyo", "Osaka", "Nagoya", 'A');
        Add("JPN", "Quel train japonais est célèbre pour sa vitesse ?", "Culture", "Le Shinkansen", "Le TGV", "L'ICE", "Le Frecciarossa", 'A');

        // ==================== CHINE ====================
        Add("CHN", "Quelle est la capitale de la Chine ?", "Capital", "Shanghai", "Pékin", "Hong Kong", "Canton", 'B');
        Add("CHN", "Quel est le continent de la Chine ?", "Continent", "Europe", "Asie", "Afrique", "Amérique", 'B');
        Add("CHN", "Quel monument célèbre est en Chine ?", "Monument", "Grande Muraille", "Tour Eiffel", "Colisée", "Big Ben", 'A');
        Add("CHN", "Quel animal emblématique vit en Chine ?", "NaturalWonder", "Panda", "Kangourou", "Lion", "Éléphant", 'A');
        Add("CHN", "Quelle est la monnaie de la Chine ?", "Culture", "Yuan", "Yen", "Won", "Baht", 'A');
        Add("CHN", "Quelles sont les couleurs du drapeau chinois ?", "Flag", "Rouge-Jaune", "Rouge-Blanc", "Vert-Rouge", "Bleu-Blanc", 'A');
        Add("CHN", "Quelle fête chinoise célèbre le nouvel an ?", "Culture", "Le Nouvel An chinois", "Noël", "Thanksgiving", "Pâques", 'A');
        Add("CHN", "Quel fleuve chinois est le plus long ?", "NaturalWonder", "Le Yangtsé", "Le Nil", "L'Amazone", "Le Mékong", 'A');
        Add("CHN", "Quelle ville chinoise est célèbre pour ses gratte-ciel ?", "Culture", "Shanghai", "Pékin", "Xi'an", "Chengdu", 'A');
        Add("CHN", "Quel art martial chinois est célèbre ?", "Culture", "Le kung-fu", "Le judo", "Le karaté", "Le taekwondo", 'A');

        // ==================== INDE ====================
        Add("IND", "Quelle est la capitale de l'Inde ?", "Capital", "Mumbai", "New Delhi", "Bangalore", "Kolkata", 'B');
        Add("IND", "Quel est le continent de l'Inde ?", "Continent", "Asie", "Europe", "Afrique", "Océanie", 'A');
        Add("IND", "Quel monument célèbre est en Inde ?", "Monument", "Taj Mahal", "Pyramides", "Colisée", "Sagrada Familia", 'A');
        Add("IND", "Quelle est la monnaie de l'Inde ?", "Culture", "Roupie", "Dinar", "Euro", "Dollar", 'A');
        Add("IND", "Quelle est la langue la plus parlée en Inde ?", "Language", "Hindi", "Anglais", "Tamoul", "Bengali", 'A');
        Add("IND", "Quelles sont les couleurs du drapeau indien ?", "Flag", "Orange-Blanc-Vert", "Rouge-Blanc-Bleu", "Vert-Jaune-Rouge", "Bleu-Blanc-Rouge", 'A');
        Add("IND", "Quel fleuve sacré traverse l'Inde ?", "NaturalWonder", "Le Gange", "Le Nil", "L'Amazone", "Le Mékong", 'A');
        Add("IND", "Quelle fête indienne célèbre les lumières ?", "Culture", "Diwali", "Noël", "Pâques", "Thanksgiving", 'A');
        Add("IND", "Quel océan borde l'Inde au sud ?", "NaturalWonder", "L'océan Indien", "L'océan Atlantique", "L'océan Pacifique", "L'océan Arctique", 'A');
        Add("IND", "Quel aliment est très consommé en Inde ?", "Culture", "Le riz", "La pomme de terre", "Le pain", "Le maïs", 'A');

        // ==================== CORÉE DU SUD ====================
        Add("KOR", "Quelle est la capitale de la Corée du Sud ?", "Capital", "Busan", "Séoul", "Incheon", "Daegu", 'B');
        Add("KOR", "Quel est le continent de la Corée du Sud ?", "Continent", "Europe", "Asie", "Afrique", "Amérique", 'B');
        Add("KOR", "Quelle est la langue officielle de la Corée du Sud ?", "Language", "Coréen", "Japonais", "Chinois", "Anglais", 'A');
        Add("KOR", "Quelle est la monnaie de la Corée du Sud ?", "Culture", "Won", "Yen", "Yuan", "Baht", 'A');
        Add("KOR", "Quel plat est emblématique de la Corée du Sud ?", "Culture", "Kimchi", "Sushi", "Pad Thaï", "Nems", 'A');
        Add("KOR", "Quelles sont les couleurs du drapeau sud-coréen ?", "Flag", "Blanc-Rouge-Bleu-Noir", "Rouge-Blanc-Bleu", "Vert-Jaune-Rouge", "Noir-Rouge-Or", 'A');
        Add("KOR", "Quel art martial est né en Corée du Sud ?", "Culture", "Le taekwondo", "Le judo", "Le karaté", "Le kung-fu", 'A');
        Add("KOR", "Quelle ville sud-coréenne est célèbre pour ses plages ?", "NaturalWonder", "Busan", "Séoul", "Daegu", "Incheon", 'A');
        Add("KOR", "Quelle technologie est développée en Corée du Sud ?", "Culture", "Les smartphones", "Les voitures", "Les avions", "Les trains", 'A');
        Add("KOR", "Quel genre musical est populaire en Corée du Sud ?", "Culture", "La K-pop", "Le jazz", "Le rock", "Le reggae", 'A');

        // ==================== THAÏLANDE ====================
        Add("THA", "Quelle est la capitale de la Thaïlande ?", "Capital", "Phuket", "Bangkok", "Chiang Mai", "Pattaya", 'B');
        Add("THA", "Quel est le continent de la Thaïlande ?", "Continent", "Asie", "Afrique", "Europe", "Océanie", 'A');
        Add("THA", "Quelle est la langue officielle de la Thaïlande ?", "Language", "Thaï", "Vietnamien", "Chinois", "Malais", 'A');
        Add("THA", "Quel plat est emblématique de la Thaïlande ?", "Culture", "Pad Thaï", "Sushi", "Pizza", "Tacos", 'A');
        Add("THA", "Quelle est la monnaie de la Thaïlande ?", "Culture", "Baht", "Yen", "Won", "Ringgit", 'A');
        Add("THA", "Quelles sont les couleurs du drapeau thaïlandais ?", "Flag", "Rouge-Blanc-Bleu", "Vert-Blanc-Rouge", "Bleu-Blanc-Rouge", "Noir-Rouge-Or", 'A');
        Add("THA", "Quel temple célèbre se trouve à Bangkok ?", "Monument", "Le Wat Arun", "Le Taj Mahal", "Angkor Vat", "Borobudur", 'A');
        Add("THA", "Quelle fête thaïlandaise célèbre l'eau ?", "Culture", "Songkran", "Diwali", "Noël", "Le Nouvel An chinois", 'A');
        Add("THA", "Quelle île thaïlandaise est célèbre pour ses plages ?", "NaturalWonder", "Phuket", "Bali", "Maldives", "Santorini", 'A');
        Add("THA", "Quel animal est emblématique de la Thaïlande ?", "NaturalWonder", "L'éléphant", "Le panda", "Le tigre", "Le lion", 'A');

        // ==================== TURQUIE ====================
        Add("TUR", "Quelle est la capitale de la Turquie ?", "Capital", "Istanbul", "Ankara", "Izmir", "Antalya", 'B');
        Add("TUR", "Quel monument célèbre est à Istanbul ?", "Monument", "Sainte-Sophie", "Colisée", "Tour Eiffel", "Big Ben", 'A');
        Add("TUR", "Quel est le continent de la Turquie ?", "Continent", "Asie & Europe", "Asie", "Europe", "Afrique", 'A');
        Add("TUR", "Quelle est la langue officielle de la Turquie ?", "Language", "Turc", "Arabe", "Grec", "Persan", 'A');
        Add("TUR", "Quelle région célèbre est en Turquie ?", "NaturalWonder", "Cappadoce", "Sahara", "Alpes", "Andes", 'A');
        Add("TUR", "Quelles sont les couleurs du drapeau turc ?", "Flag", "Rouge-Blanc", "Bleu-Blanc", "Vert-Blanc", "Noir-Rouge", 'A');
        Add("TUR", "Quelle mer borde Istanbul ?", "NaturalWonder", "La mer Noire", "La mer Rouge", "La mer Baltique", "La mer du Nord", 'A');
        Add("TUR", "Quel détroit sépare l'Europe de l'Asie en Turquie ?", "NaturalWonder", "Le Bosphore", "Gibraltar", "Messine", "Suez", 'A');
        Add("TUR", "Quelle spécialité turque est une pâtisserie ?", "Culture", "Le baklava", "Le croissant", "La crêpe", "La gaufre", 'A');
        Add("TUR", "Quel bain turc est célèbre ?", "Culture", "Le hammam", "Le sauna", "Le jacuzzi", "La piscine", 'A');

        // ==================== CANADA ====================
        Add("CAN", "Quelle est la capitale du Canada ?", "Capital", "Toronto", "Ottawa", "Montréal", "Vancouver", 'B');
        Add("CAN", "Quel est le continent du Canada ?", "Continent", "Amérique du Nord", "Europe", "Asie", "Afrique", 'A');
        Add("CAN", "Quelles sont les langues officielles du Canada ?", "Language", "Anglais & Français", "Anglais", "Français", "Espagnol", 'A');
        Add("CAN", "Quelle chute célèbre est au Canada ?", "NaturalWonder", "Niagara", "Victoria", "Iguazú", "Angel", 'A');
        Add("CAN", "Quelle est la monnaie du Canada ?", "Culture", "Dollar canadien", "Euro", "Livre", "Peso", 'A');
        Add("CAN", "Quelles sont les couleurs du drapeau canadien ?", "Flag", "Rouge-Blanc-Rouge", "Bleu-Blanc-Rouge", "Vert-Blanc-Rouge", "Noir-Rouge-Or", 'A');
        Add("CAN", "Quel animal est emblématique du Canada ?", "NaturalWonder", "Le castor", "Le kangourou", "Le panda", "Le lion", 'A');
        Add("CAN", "Quelle province canadienne est francophone ?", "Culture", "Le Québec", "L'Ontario", "La Colombie-Britannique", "L'Alberta", 'A');
        Add("CAN", "Quel sport est très populaire au Canada ?", "Culture", "Le hockey sur glace", "Le football", "Le baseball", "Le rugby", 'A');
        Add("CAN", "Quelle ville canadienne est célèbre pour son festival de jazz ?", "Culture", "Montréal", "Toronto", "Vancouver", "Ottawa", 'A');

        // ==================== USA ====================
        Add("USA", "Quelle est la capitale des États-Unis ?", "Capital", "New York", "Washington D.C.", "Los Angeles", "Chicago", 'B');
        Add("USA", "Quel est le continent des États-Unis ?", "Continent", "Amérique du Nord", "Europe", "Asie", "Afrique", 'A');
        Add("USA", "Quel monument est à New York ?", "Monument", "Statue de la Liberté", "Tour Eiffel", "Big Ben", "Colisée", 'A');
        Add("USA", "Quel canyon célèbre est aux USA ?", "NaturalWonder", "Grand Canyon", "Gorges du Verdon", "Fish River", "Colca", 'A');
        Add("USA", "Quelle est la monnaie des USA ?", "Culture", "Dollar", "Euro", "Livre", "Peso", 'A');
        Add("USA", "Quelles sont les couleurs du drapeau américain ?", "Flag", "Rouge-Blanc-Bleu", "Vert-Blanc-Rouge", "Noir-Rouge-Or", "Bleu-Jaune-Rouge", 'A');
        Add("USA", "Quelle est la langue officielle des États-Unis ?", "Language", "Anglais", "Espagnol", "Français", "Allemand", 'A');
        Add("USA", "Quel parc national américain est célèbre ?", "NaturalWonder", "Yellowstone", "Le Kruger", "Le Serengeti", "Le Masai Mara", 'A');
        Add("USA", "Quelle ville américaine est célèbre pour le cinéma ?", "Culture", "Los Angeles", "New York", "Chicago", "Miami", 'A');
        Add("USA", "Quel sport est très populaire aux États-Unis ?", "Culture", "Le football américain", "Le cricket", "Le rugby", "Le handball", 'A');

        // ==================== MEXIQUE ====================
        Add("MEX", "Quelle est la capitale du Mexique ?", "Capital", "Guadalajara", "Mexico", "Monterrey", "Cancún", 'B');
        Add("MEX", "Quel est le continent du Mexique ?", "Continent", "Amérique du Sud", "Amérique du Nord", "Europe", "Asie", 'B');
        Add("MEX", "Quelle civilisation antique est mexicaine ?", "Culture", "Maya", "Inca", "Égyptienne", "Romaine", 'A');
        Add("MEX", "Quel plat est emblématique du Mexique ?", "Culture", "Tacos", "Pizza", "Sushi", "Curry", 'A');
        Add("MEX", "Quelle est la langue officielle du Mexique ?", "Language", "Espagnol", "Portugais", "Anglais", "Français", 'A');
        Add("MEX", "Quelles sont les couleurs du drapeau mexicain ?", "Flag", "Vert-Blanc-Rouge", "Rouge-Blanc-Bleu", "Bleu-Blanc-Rouge", "Noir-Rouge-Or", 'A');
        Add("MEX", "Quelle cité maya célèbre est au Mexique ?", "Monument", "Chichén Itzá", "Machu Picchu", "Tikal", "Teotihuacan", 'A');
        Add("MEX", "Quelle fête mexicaine célèbre les morts ?", "Culture", "Le Jour des Morts", "Noël", "Pâques", "Thanksgiving", 'A');
        Add("MEX", "Quel volcan mexicain est célèbre ?", "NaturalWonder", "Le Popocatépetl", "Le Vésuve", "L'Etna", "Le Fuji", 'A');
        Add("MEX", "Quel peuple précolombien a construit Teotihuacan ?", "Culture", "Les Aztèques", "Les Mayas", "Les Incas", "Les Olmèques", 'A');

        // ==================== BRÉSIL ====================
        Add("BRA", "Quelle est la capitale du Brésil ?", "Capital", "Rio de Janeiro", "Brasília", "São Paulo", "Salvador", 'B');
        Add("BRA", "Quel est le continent du Brésil ?", "Continent", "Amérique du Nord", "Amérique du Sud", "Europe", "Afrique", 'B');
        Add("BRA", "Quelle est la langue officielle du Brésil ?", "Language", "Portugais", "Espagnol", "Français", "Anglais", 'A');
        Add("BRA", "Quelle forêt est au Brésil ?", "NaturalWonder", "Amazonie", "Forêt Noire", "Taïga", "Congo", 'A');
        Add("BRA", "Quel festival est célèbre au Brésil ?", "Culture", "Carnaval", "Fête des morts", "Noël", "Thanksgiving", 'A');
        Add("BRA", "Quelles sont les couleurs du drapeau brésilien ?", "Flag", "Vert-Jaune-Bleu", "Rouge-Blanc-Bleu", "Bleu-Blanc-Rouge", "Noir-Rouge-Or", 'A');
        Add("BRA", "Quel fleuve traverse le Brésil ?", "NaturalWonder", "L'Amazone", "Le Nil", "Le Congo", "Le Mississippi", 'A');
        Add("BRA", "Quelle danse est emblématique du Brésil ?", "Culture", "La samba", "Le tango", "La salsa", "Le flamenco", 'A');
        Add("BRA", "Quel sport est très populaire au Brésil ?", "Culture", "Le football", "Le cricket", "Le rugby", "Le baseball", 'A');
        Add("BRA", "Quelle plage brésilienne est célèbre ?", "NaturalWonder", "Copacabana", "Bondi", "Waikiki", "Miami Beach", 'A');

        // ==================== ARGENTINE ====================
        Add("ARG", "Quelle est la capitale de l'Argentine ?", "Capital", "Córdoba", "Buenos Aires", "Rosario", "Mendoza", 'B');
        Add("ARG", "Quelle danse est emblématique de l'Argentine ?", "Culture", "Tango", "Salsa", "Flamenco", "Samba", 'A');
        Add("ARG", "Quel est le continent de l'Argentine ?", "Continent", "Amérique du Sud", "Amérique du Nord", "Europe", "Afrique", 'A');
        Add("ARG", "Quelle est la langue officielle de l'Argentine ?", "Language", "Espagnol", "Portugais", "Français", "Anglais", 'A');
        Add("ARG", "Quel sport est très populaire en Argentine ?", "Culture", "Football", "Cricket", "Rugby", "Baseball", 'A');
        Add("ARG", "Quelles sont les couleurs du drapeau argentin ?", "Flag", "Bleu-Blanc-Bleu", "Rouge-Blanc-Rouge", "Vert-Jaune-Rouge", "Noir-Rouge-Or", 'A');
        Add("ARG", "Quelle chaîne de montagnes traverse l'Argentine ?", "NaturalWonder", "Les Andes", "Les Alpes", "L'Himalaya", "L'Atlas", 'A');
        Add("ARG", "Quelle chute célèbre est en Argentine ?", "NaturalWonder", "Les chutes d'Iguazú", "Niagara", "Victoria", "Angel", 'A');
        Add("ARG", "Quel plat argentin est célèbre ?", "Culture", "L'asado", "La pizza", "Le sushi", "Le couscous", 'A');
        Add("ARG", "Quel footballeur argentin est célèbre ?", "Culture", "Lionel Messi", "Pelé", "Cristiano Ronaldo", "Diego Maradona", 'A');

        // ==================== PÉROU ====================
        Add("PER", "Quelle est la capitale du Pérou ?", "Capital", "Cusco", "Lima", "Arequipa", "Trujillo", 'B');
        Add("PER", "Quelle cité inca est au Pérou ?", "Monument", "Machu Picchu", "Chichén Itzá", "Tikal", "Teotihuacan", 'A');
        Add("PER", "Quel est le continent du Pérou ?", "Continent", "Amérique du Sud", "Amérique du Nord", "Europe", "Asie", 'A');
        Add("PER", "Quelle est la langue officielle du Pérou ?", "Language", "Espagnol", "Portugais", "Français", "Anglais", 'A');
        Add("PER", "Quelle civilisation antique est péruvienne ?", "Culture", "Inca", "Maya", "Aztèque", "Égyptienne", 'A');
        Add("PER", "Quelles sont les couleurs du drapeau péruvien ?", "Flag", "Rouge-Blanc-Rouge", "Vert-Blanc-Vert", "Bleu-Blanc-Bleu", "Noir-Rouge-Or", 'A');
        Add("PER", "Quelle chaîne de montagnes traverse le Pérou ?", "NaturalWonder", "Les Andes", "Les Alpes", "L'Himalaya", "L'Atlas", 'A');
        Add("PER", "Quel fleuve traverse le Pérou ?", "NaturalWonder", "L'Amazone", "Le Nil", "Le Congo", "Le Mississippi", 'A');
        Add("PER", "Quel plat péruvien est célèbre ?", "Culture", "Le ceviche", "La paella", "La pizza", "Le sushi", 'A');
        Add("PER", "Quel animal est emblématique du Pérou ?", "NaturalWonder", "Le lama", "Le panda", "Le kangourou", "Le lion", 'A');

        // ==================== AUSTRALIE ====================
        Add("AUS", "Quelle est la capitale de l'Australie ?", "Capital", "Sydney", "Canberra", "Melbourne", "Brisbane", 'B');
        Add("AUS", "Quel est le continent de l'Australie ?", "Continent", "Océanie", "Asie", "Afrique", "Europe", 'A');
        Add("AUS", "Quel animal est emblématique d'Australie ?", "NaturalWonder", "Kangourou", "Panda", "Lion", "Tigre", 'A');
        Add("AUS", "Quelle merveille naturelle est en Australie ?", "NaturalWonder", "Grande Barrière de Corail", "Grand Canyon", "Niagara", "Amazonie", 'A');
        Add("AUS", "Quelle est la monnaie de l'Australie ?", "Culture", "Dollar australien", "Euro", "Livre", "Yen", 'A');
        Add("AUS", "Quelles sont les couleurs du drapeau australien ?", "Flag", "Bleu-Blanc-Rouge", "Vert-Jaune-Noir", "Rouge-Blanc-Bleu", "Noir-Rouge-Or", 'A');
        Add("AUS", "Quelle ville australienne est célèbre pour son opéra ?", "Monument", "Sydney", "Melbourne", "Canberra", "Brisbane", 'A');
        Add("AUS", "Quel animal est un mammifère pondant des œufs en Australie ?", "NaturalWonder", "L'ornithorynque", "Le kangourou", "Le koala", "Le dingo", 'A');
        Add("AUS", "Quel désert australien est célèbre ?", "NaturalWonder", "Le désert rouge", "Le Sahara", "Le Gobi", "Le Kalahari", 'A');
        Add("AUS", "Quel sport est très populaire en Australie ?", "Culture", "Le cricket", "Le football", "Le rugby", "Le baseball", 'A');

        // ==================== NOUVELLE-ZÉLANDE ====================
        Add("NZL", "Quelle est la capitale de la Nouvelle-Zélande ?", "Capital", "Auckland", "Wellington", "Christchurch", "Dunedin", 'B');
        Add("NZL", "Quel oiseau est emblématique de Nouvelle-Zélande ?", "NaturalWonder", "Kiwi", "Panda", "Aigle", "Pingouin", 'A');
        Add("NZL", "Quel est le continent de la Nouvelle-Zélande ?", "Continent", "Océanie", "Asie", "Afrique", "Europe", 'A');
        Add("NZL", "Quelle est la langue officielle de la Nouvelle-Zélande ?", "Language", "Anglais & Maori", "Français", "Espagnol", "Japonais", 'A');
        Add("NZL", "Quel film célèbre a été tourné en Nouvelle-Zélande ?", "Culture", "Le Seigneur des Anneaux", "Harry Potter", "Star Wars", "Avatar", 'A');
        Add("NZL", "Quelles sont les couleurs du drapeau néo-zélandais ?", "Flag", "Bleu-Blanc-Rouge", "Vert-Jaune-Noir", "Rouge-Blanc-Bleu", "Noir-Rouge-Or", 'A');
        Add("NZL", "Quel peuple est originaire de Nouvelle-Zélande ?", "Culture", "Les Maoris", "Les Aborigènes", "Les Inuits", "Les Polynésiens", 'A');
        Add("NZL", "Quelle île néo-zélandaise est célèbre pour ses paysages ?", "NaturalWonder", "L'île du Sud", "L'île du Nord", "L'île Stewart", "L'île Chatham", 'A');
        Add("NZL", "Quel sport est très populaire en Nouvelle-Zélande ?", "Culture", "Le rugby", "Le football", "Le cricket", "Le baseball", 'A');
        Add("NZL", "Quelle activité est populaire en Nouvelle-Zélande ?", "Culture", "Le saut à l'élastique", "Le ski", "Le surf", "La randonnée", 'A');

        db.Questions.AddRange(questions);
        db.SaveChanges();
    }

    public static void SeedBadges(ApplicationDbContext db)
    {
        if (db.Badges.Any()) return;

        var badges = new List<Badge>
    {
        new()
        {
            Code = "first_step",
            Name = "Premier pas",
            Description = "Débloque ton premier pays",
            IconUrl = "🥇",
            ConditionType = "CountriesCount",
            ConditionValue = 2,   // origine + 1 débloqué
            Rarity = "Common",
        },
        new()
        {
            Code = "explorer_5",
            Name = "Explorateur",
            Description = "Débloque 5 pays",
            IconUrl = "🧭",
            ConditionType = "CountriesCount",
            ConditionValue = 5,
            Rarity = "Rare",
        },
        new()
        {
            Code = "explorer_10",
            Name = "Grand voyageur",
            Description = "Débloque 10 pays",
            IconUrl = "✈️",
            ConditionType = "CountriesCount",
            ConditionValue = 10,
            Rarity = "Epic",
        },
        new()
        {
            Code = "explorer_20",
            Name = "Globe-trotter",
            Description = "Débloque 20 pays",
            IconUrl = "🌍",
            ConditionType = "CountriesCount",
            ConditionValue = 20,
            Rarity = "Legendary",
        },
        new()
        {
            Code = "quiz_5",
            Name = "Apprenti",
            Description = "Réussis 5 quiz",
            IconUrl = "🎓",
            ConditionType = "QuizCount",
            ConditionValue = 5,
            Rarity = "Common",
        },
        new()
        {
            Code = "quiz_15",
            Name = "Quiz Master",
            Description = "Réussis 15 quiz",
            IconUrl = "🎯",
            ConditionType = "QuizCount",
            ConditionValue = 15,
            Rarity = "Epic",
        },
        new()
        {
            Code = "perfect_1",
            Name = "Sans faute",
            Description = "Obtiens 5/5 à un quiz",
            IconUrl = "🌟",
            ConditionType = "PerfectQuiz",
            ConditionValue = 1,
            Rarity = "Rare",
        },
        new()
        {
            Code = "perfect_3",
            Name = "Perfectionniste",
            Description = "Obtiens 3 quiz parfaits",
            IconUrl = "💎",
            ConditionType = "PerfectQuiz",
            ConditionValue = 3,
            Rarity = "Epic",
        },
        new()
        {
            Code = "perfect_5",
            Name = "Infaillible",
            Description = "Obtiens 5 quiz parfaits",
            IconUrl = "👑",
            ConditionType = "PerfectQuiz",
            ConditionValue = 5,
            Rarity = "Legendary",
        },
        new()
        {
            Code = "collector_10",
            Name = "Collectionneur",
            Description = "Collecte 10 objets",
            IconUrl = "🎒",
            ConditionType = "ItemsCount",
            ConditionValue = 10,
            Rarity = "Rare",
        },
        new()
        {
            Code = "collector_25",
            Name = "Trésorier",
            Description = "Collecte 25 objets",
            IconUrl = "💼",
            ConditionType = "ItemsCount",
            ConditionValue = 25,
            Rarity = "Epic",
        },
        new()
        {
            Code = "stars_10",
            Name = "Étoilé",
            Description = "Gagne 10 étoiles",
            IconUrl = "✨",
            ConditionType = "StarsCount",
            ConditionValue = 10,
            Rarity = "Epic",
        },
    };

        db.Badges.AddRange(badges);
        db.SaveChanges();
    }

    public static void SeedNeighbors(ApplicationDbContext db)
    {
        if (db.CountryNeighbors.Any()) return;

        var countries = db.Countries.ToDictionary(c => c.Code);

        // ✅ HashSet pour éviter les doublons
        var processedPairs = new HashSet<string>();
        var neighbors = new List<CountryNeighbor>();

        void Add(string code1, string code2)
        {
            if (!countries.TryGetValue(code1, out var c1)) return;
            if (!countries.TryGetValue(code2, out var c2)) return;

            // Clé unique indépendante de l'ordre : "FRA-BEL" == "BEL-FRA"
            var pairKey = string.Compare(code1, code2, StringComparison.Ordinal) < 0
                ? $"{code1}-{code2}"
                : $"{code2}-{code1}";

            if (!processedPairs.Add(pairKey))
                return;   // ← doublon, on ignore

            neighbors.Add(new CountryNeighbor { CountryId = c1.Id, NeighborId = c2.Id });
            neighbors.Add(new CountryNeighbor { CountryId = c2.Id, NeighborId = c1.Id });
        }

        // ============================================================
        // AFRIQUE
        // ============================================================
        Add("TUN", "DZA");
        Add("TUN", "MAR");
        Add("MAR", "DZA");
        Add("DZA", "EGY");
        Add("DZA", "SEN");
        Add("SEN", "NGA");
        Add("NGA", "KEN");
        Add("EGY", "KEN");
        Add("KEN", "ZAF");
        Add("NGA", "ZAF");
        Add("TUN", "LBY");
        Add("DZA", "LBY");
        Add("EGY", "LBY");

        // ============================================================
        // EUROPE
        // ============================================================
        Add("FRA", "BEL");
        Add("FRA", "ESP");
        Add("FRA", "ITA");
        Add("FRA", "DEU");
        Add("FRA", "GBR");
        Add("BEL", "DEU");
        Add("BEL", "GBR");
        Add("ESP", "PRT");
        Add("ITA", "DEU");
        Add("DEU", "GBR");

        // ============================================================
        // ASIE
        // ============================================================
        Add("TUR", "EGY");
        Add("TUR", "IND");
        Add("IND", "CHN");
        Add("IND", "THA");
        Add("CHN", "JPN");
        Add("CHN", "KOR");
        Add("CHN", "THA");
        Add("JPN", "KOR");
        Add("THA", "AUS");

        // ============================================================
        // NOUVEAUX PAYS
        // ============================================================
        Add("RUS", "CHN");
        Add("RUS", "JPN");
        Add("RUS", "KOR");
        Add("RUS", "TUR");
        Add("RUS", "DEU");
        Add("SAU", "EGY");
        Add("SAU", "TUR");
        Add("SAU", "IND");
        Add("PHL", "CHN");
        Add("PHL", "THA");
        Add("PHL", "AUS");
        Add("PHL", "JPN");

        // ============================================================
        // AMÉRIQUE DU NORD
        // ============================================================
        Add("CAN", "USA");
        Add("USA", "MEX");
        Add("MEX", "BRA");
        Add("MEX", "PER");

        // ============================================================
        // AMÉRIQUE DU SUD
        // ============================================================
        Add("BRA", "ARG");
        Add("ARG", "PER");

        // ============================================================
        // OCÉANIE
        // ============================================================
        Add("AUS", "NZL");

        // ============================================================
        // PONTS CONTINENTAUX
        // ============================================================
        Add("ESP", "MAR");
        Add("ITA", "TUN");
        Add("FRA", "TUR");
        Add("DEU", "TUR");
        Add("EGY", "TUR");
        Add("IND", "AUS");
        Add("THA", "AUS");
        Add("USA", "GBR");
        Add("CAN", "FRA");

        db.CountryNeighbors.AddRange(neighbors);
        db.SaveChanges();
    }
}