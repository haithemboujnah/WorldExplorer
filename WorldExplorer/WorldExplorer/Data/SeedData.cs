using WorldExplorer.API.Entities;

namespace WorldExplorer.API.Data;

public static class SeedData
{
    public static void SeedCountriesAndContinents(ApplicationDbContext db)
    {
        // ============================================================
        // CONTINENTS
        // ============================================================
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

        if (db.Countries.Any()) return; // déjà seedé

        var continents = db.Continents.ToDictionary(c => c.Code);

        // ============================================================
        // PAYS (30 pays)
        // ============================================================
        var countries = new List<Country>
        {
            // ---------- EUROPE ----------
            new() { Name = "France", Code = "FRA", Capital = "Paris", FlagUrl = "🇫🇷", Language = "Français", Currency = "Euro", ContinentId = continents["EU"].Id, Latitude = 46.2276, Longitude = 2.2137,
                Description = "La France est un pays d'Europe de l'Ouest célèbre pour sa cuisine, sa mode, son art et son patrimoine historique. Sa capitale, Paris, abrite la tour Eiffel et le musée du Louvre." },
            new() { Name = "Belgique", Code = "BEL", Capital = "Bruxelles", FlagUrl = "🇧🇪", Language = "Français & Néerlandais", Currency = "Euro", ContinentId = continents["EU"].Id, Latitude = 50.5039, Longitude = 4.4699,
                Description = "La Belgique est un pays d'Europe de l'Ouest réputé pour son chocolat, ses bandes dessinées et ses institutions européennes." },
            new() { Name = "Espagne", Code = "ESP", Capital = "Madrid", FlagUrl = "🇪🇸", Language = "Espagnol", Currency = "Euro", ContinentId = continents["EU"].Id, Latitude = 40.4637, Longitude = -3.7492,
                Description = "L'Espagne est connue pour la paella, le flamenco, la Sagrada Familia et ses plages méditerranéennes." },
            new() { Name = "Italie", Code = "ITA", Capital = "Rome", FlagUrl = "🇮🇹", Language = "Italien", Currency = "Euro", ContinentId = continents["EU"].Id, Latitude = 41.8719, Longitude = 12.5674,
                Description = "L'Italie est le berceau de la Renaissance, célèbre pour sa cuisine, le Colisée et la tour de Pise." },
            new() { Name = "Allemagne", Code = "DEU", Capital = "Berlin", FlagUrl = "🇩🇪", Language = "Allemand", Currency = "Euro", ContinentId = continents["EU"].Id, Latitude = 51.1657, Longitude = 10.4515,
                Description = "L'Allemagne est réputée pour son ingénierie, sa bière, ses châteaux et la porte de Brandebourg." },
            new() { Name = "Portugal", Code = "PRT", Capital = "Lisbonne", FlagUrl = "🇵🇹", Language = "Portugais", Currency = "Euro", ContinentId = continents["EU"].Id, Latitude = 39.3999, Longitude = -8.2245,
                Description = "Le Portugal est célèbre pour ses explorateurs, son fado et ses azulejos." },
            new() { Name = "Royaume-Uni", Code = "GBR", Capital = "Londres", FlagUrl = "🇬🇧", Language = "Anglais", Currency = "Livre sterling", ContinentId = continents["EU"].Id, Latitude = 55.3781, Longitude = -3.4360,
                Description = "Le Royaume-Uni est connu pour Big Ben, le thé, Shakespeare et la monarchie britannique." },

            // ---------- AFRIQUE ----------
            new() { Name = "Tunisie", Code = "TUN", Capital = "Tunis", FlagUrl = "🇹🇳", Language = "Arabe", Currency = "Dinar", ContinentId = continents["AF"].Id, Latitude = 33.8869, Longitude = 9.5375,
                Description = "La Tunisie est un pays d'Afrique du Nord bordé par la Méditerranée. Célèbre pour ses plages, son artisanat et son patrimoine antique comme Carthage." },
            new() { Name = "Maroc", Code = "MAR", Capital = "Rabat", FlagUrl = "🇲🇦", Language = "Arabe", Currency = "Dirham", ContinentId = continents["AF"].Id, Latitude = 31.7917, Longitude = -7.0926,
                Description = "Le Maroc est un pays d'Afrique du Nord aux influences arabes, berbères et européennes, célèbre pour ses médinas et son désert." },
            new() { Name = "Algérie", Code = "DZA", Capital = "Alger", FlagUrl = "🇩🇿", Language = "Arabe", Currency = "Dinar", ContinentId = continents["AF"].Id, Latitude = 28.0339, Longitude = 1.6596,
                Description = "L'Algérie est le plus grand pays d'Afrique, riche en déserts, en histoire et en culture méditerranéenne." },
            new() { Name = "Égypte", Code = "EGY", Capital = "Le Caire", FlagUrl = "🇪🇬", Language = "Arabe", Currency = "Livre égyptienne", ContinentId = continents["AF"].Id, Latitude = 26.8206, Longitude = 30.8025,
                Description = "L'Égypte est célèbre pour ses pyramides, le Nil et les pharaons." },
            new() { Name = "Sénégal", Code = "SEN", Capital = "Dakar", FlagUrl = "🇸🇳", Language = "Français", Currency = "Franc CFA", ContinentId = continents["AF"].Id, Latitude = 14.4974, Longitude = -14.4524,
                Description = "Le Sénégal est connu pour sa musique mbalax, l'île de Gorée et sa teranga (hospitalité)." },
            new() { Name = "Afrique du Sud", Code = "ZAF", Capital = "Pretoria", FlagUrl = "🇿🇦", Language = "Anglais & Afrikaans", Currency = "Rand", ContinentId = continents["AF"].Id, Latitude = -30.5595, Longitude = 22.9375,
                Description = "L'Afrique du Sud est célèbre pour Nelson Mandela, le Cap de Bonne-Espérance et les safaris." },
            new() { Name = "Nigeria", Code = "NGA", Capital = "Abuja", FlagUrl = "🇳🇬", Language = "Anglais", Currency = "Naira", ContinentId = continents["AF"].Id, Latitude = 9.0820, Longitude = 8.6753,
                Description = "Le Nigeria est le pays le plus peuplé d'Afrique, célèbre pour sa musique afrobeat et son cinéma Nollywood." },
            new() { Name = "Kenya", Code = "KEN", Capital = "Nairobi", FlagUrl = "🇰🇪", Language = "Swahili & Anglais", Currency = "Shilling", ContinentId = continents["AF"].Id, Latitude = -0.0236, Longitude = 37.9062,
                Description = "Le Kenya est réputé pour ses safaris, le Kilimandjaro et ses coureurs de marathon." },

            // ---------- ASIE ----------
            new() { Name = "Japon", Code = "JPN", Capital = "Tokyo", FlagUrl = "🇯🇵", Language = "Japonais", Currency = "Yen", ContinentId = continents["AS"].Id, Latitude = 36.2048, Longitude = 138.2529,
                Description = "Le Japon est célèbre pour ses temples, le mont Fuji, ses sushis et sa technologie." },
            new() { Name = "Chine", Code = "CHN", Capital = "Pékin", FlagUrl = "🇨🇳", Language = "Mandarin", Currency = "Yuan", ContinentId = continents["AS"].Id, Latitude = 35.8617, Longitude = 104.1954,
                Description = "La Chine est célèbre pour la Grande Muraille, les pandas et sa cuisine variée." },
            new() { Name = "Inde", Code = "IND", Capital = "New Delhi", FlagUrl = "🇮🇳", Language = "Hindi & Anglais", Currency = "Roupie", ContinentId = continents["AS"].Id, Latitude = 20.5937, Longitude = 78.9629,
                Description = "L'Inde est célèbre pour le Taj Mahal, le yoga, les épices et Bollywood." },
            new() { Name = "Corée du Sud", Code = "KOR", Capital = "Séoul", FlagUrl = "🇰🇷", Language = "Coréen", Currency = "Won", ContinentId = continents["AS"].Id, Latitude = 35.9078, Longitude = 127.7669,
                Description = "La Corée du Sud est connue pour K-pop, kimchi et sa technologie avancée." },
            new() { Name = "Thaïlande", Code = "THA", Capital = "Bangkok", FlagUrl = "🇹🇭", Language = "Thaï", Currency = "Baht", ContinentId = continents["AS"].Id, Latitude = 15.8700, Longitude = 100.9925,
                Description = "La Thaïlande est le pays des temples bouddhistes, des plages et de la cuisine épicée." },
            new() { Name = "Turquie", Code = "TUR", Capital = "Ankara", FlagUrl = "🇹🇷", Language = "Turc", Currency = "Livre turque", ContinentId = continents["AS"].Id, Latitude = 38.9637, Longitude = 35.2433,
                Description = "La Turquie est célèbre pour Istanbul, la Cappadoce et les kebabs." },

            // ---------- AMÉRIQUE DU NORD ----------
            new() { Name = "Canada", Code = "CAN", Capital = "Ottawa", FlagUrl = "🇨🇦", Language = "Anglais & Français", Currency = "Dollar canadien", ContinentId = continents["NA"].Id, Latitude = 56.1304, Longitude = -106.3468,
                Description = "Le Canada est réputé pour ses forêts, le sirop d'érable, le hockey et ses grands espaces." },
            new() { Name = "États-Unis", Code = "USA", Capital = "Washington D.C.", FlagUrl = "🇺🇸", Language = "Anglais", Currency = "Dollar", ContinentId = continents["NA"].Id, Latitude = 37.0902, Longitude = -95.7129,
                Description = "Les États-Unis sont célèbres pour Hollywood, la Statue de la Liberté et le Grand Canyon." },
            new() { Name = "Mexique", Code = "MEX", Capital = "Mexico", FlagUrl = "🇲🇽", Language = "Espagnol", Currency = "Peso", ContinentId = continents["NA"].Id, Latitude = 23.6345, Longitude = -102.5528,
                Description = "Le Mexique est connu pour ses tacos, ses pyramides mayas et sa fête des morts." },

            // ---------- AMÉRIQUE DU SUD ----------
            new() { Name = "Brésil", Code = "BRA", Capital = "Brasília", FlagUrl = "🇧🇷", Language = "Portugais", Currency = "Real", ContinentId = continents["SA"].Id, Latitude = -14.2350, Longitude = -51.9253,
                Description = "Le Brésil est célèbre pour le carnaval de Rio, la forêt amazonienne et le football." },
            new() { Name = "Argentine", Code = "ARG", Capital = "Buenos Aires", FlagUrl = "🇦🇷", Language = "Espagnol", Currency = "Peso argentin", ContinentId = continents["SA"].Id, Latitude = -38.4161, Longitude = -63.6167,
                Description = "L'Argentine est le pays du tango, du football et de la Patagonie." },
            new() { Name = "Pérou", Code = "PER", Capital = "Lima", FlagUrl = "🇵🇪", Language = "Espagnol", Currency = "Sol", ContinentId = continents["SA"].Id, Latitude = -9.1900, Longitude = -75.0152,
                Description = "Le Pérou abrite le Machu Picchu, les Incas et la forêt amazonienne." },

            // ---------- OCÉANIE ----------
            new() { Name = "Australie", Code = "AUS", Capital = "Canberra", FlagUrl = "🇦🇺", Language = "Anglais", Currency = "Dollar australien", ContinentId = continents["OC"].Id, Latitude = -25.2744, Longitude = 133.7751,
                Description = "L'Australie est célèbre pour les kangourous, l'Opéra de Sydney et la Grande Barrière de Corail." },
            new() { Name = "Nouvelle-Zélande", Code = "NZL", Capital = "Wellington", FlagUrl = "🇳🇿", Language = "Anglais & Maori", Currency = "Dollar néo-zélandais", ContinentId = continents["OC"].Id, Latitude = -40.9006, Longitude = 174.8860,
                Description = "La Nouvelle-Zélande est connue pour ses paysages du Seigneur des Anneaux et les Maoris." },
        };

        db.Countries.AddRange(countries);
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
    // QUESTIONS DE QUIZ (5-6 par pays)
    // ============================================================
    public static void SeedQuestions(ApplicationDbContext db)
    {
        if (db.Questions.Any()) return;

        var countries = db.Countries.ToDictionary(c => c.Code);
        var questions = new List<Question>();

        void Add(string code, string text, string type, string a, string b, string c, string d, char correct)
        {
            if (!countries.TryGetValue(code, out var country)) return;
            questions.Add(new Question
            {
                CountryId = country.Id,
                Text = text,
                Type = type,
                OptionA = a,
                OptionB = b,
                OptionC = c,
                OptionD = d,
                CorrectOption = correct,
            });
        }

        // FRANCE
        Add("FRA", "Quelle est la capitale de la France ?", "Capital", "Lyon", "Paris", "Marseille", "Nice", 'B');
        Add("FRA", "Quel est le continent de la France ?", "Continent", "Afrique", "Asie", "Europe", "Amérique", 'C');
        Add("FRA", "Quelle est la langue officielle de la France ?", "Language", "Anglais", "Français", "Espagnol", "Allemand", 'B');
        Add("FRA", "Quel monument célèbre se trouve à Paris ?", "Monument", "Big Ben", "Tour Eiffel", "Colisée", "Statue de la Liberté", 'B');
        Add("FRA", "Quelle est la monnaie de la France ?", "Culture", "Euro", "Dollar", "Livre", "Franc", 'A');
        Add("FRA", "Quelles sont les couleurs du drapeau français ?", "Flag", "Rouge-Blanc-Bleu", "Bleu-Blanc-Rouge", "Vert-Blanc-Rouge", "Bleu-Jaune-Rouge", 'B');

        // TUNISIE
        Add("TUN", "Quelle est la capitale de la Tunisie ?", "Capital", "Sousse", "Tunis", "Sfax", "Bizerte", 'B');
        Add("TUN", "Quel est le continent de la Tunisie ?", "Continent", "Europe", "Asie", "Afrique", "Océanie", 'C');
        Add("TUN", "Quelle est la langue officielle de la Tunisie ?", "Language", "Français", "Arabe", "Berbère", "Anglais", 'B');
        Add("TUN", "Quel amphithéâtre romain célèbre se trouve en Tunisie ?", "Monument", "Colisée", "El Jem", "Carthage", "Dougga", 'B');
        Add("TUN", "Quelle est la monnaie de la Tunisie ?", "Culture", "Dinar", "Euro", "Dirham", "Livre", 'A');
        Add("TUN", "Quelles sont les couleurs du drapeau tunisien ?", "Flag", "Rouge-Blanc", "Vert-Blanc", "Bleu-Blanc", "Rouge-Noir", 'A');

        // BELGIQUE
        Add("BEL", "Quelle est la capitale de la Belgique ?", "Capital", "Anvers", "Bruxelles", "Gand", "Liège", 'B');
        Add("BEL", "Quel est le continent de la Belgique ?", "Continent", "Amérique", "Europe", "Asie", "Afrique", 'B');
        Add("BEL", "Quel monument célèbre de Bruxelles représente des atomes ?", "Monument", "Atomium", "Big Ben", "Tour Eiffel", "Sagrada Familia", 'A');
        Add("BEL", "Quelle est la monnaie de la Belgique ?", "Culture", "Euro", "Dollar", "Livre", "Franc", 'A');
        Add("BEL", "Quelles sont les couleurs du drapeau belge ?", "Flag", "Noir-Jaune-Rouge", "Rouge-Blanc-Bleu", "Vert-Blanc-Rouge", "Bleu-Noir-Jaune", 'A');
        Add("BEL", "Quelle spécialité culinaire est belge ?", "Culture", "Gaufre", "Pizza", "Sushi", "Tacos", 'A');

        // MAROC
        Add("MAR", "Quelle est la capitale du Maroc ?", "Capital", "Casablanca", "Marrakech", "Rabat", "Fès", 'C');
        Add("MAR", "Quel est le continent du Maroc ?", "Continent", "Asie", "Afrique", "Europe", "Amérique", 'B');
        Add("MAR", "Quelle est la langue officielle du Maroc ?", "Language", "Arabe", "Français", "Espagnol", "Anglais", 'A');
        Add("MAR", "Quelle grande mosquée se trouve à Casablanca ?", "Monument", "Mosquée Hassan II", "Mosquée Bleue", "Al-Aqsa", "Koutoubia", 'A');
        Add("MAR", "Quelle est la monnaie du Maroc ?", "Culture", "Dirham", "Dinar", "Euro", "Livre", 'A');
        Add("MAR", "Quelles sont les couleurs du drapeau marocain ?", "Flag", "Rouge-Vert", "Vert-Blanc", "Rouge-Noir", "Bleu-Blanc", 'A');

        // ALGÉRIE
        Add("DZA", "Quelle est la capitale de l'Algérie ?", "Capital", "Oran", "Alger", "Constantine", "Annaba", 'B');
        Add("DZA", "Quel est le continent de l'Algérie ?", "Continent", "Asie", "Europe", "Afrique", "Océanie", 'C');
        Add("DZA", "Quelle est la langue officielle de l'Algérie ?", "Language", "Arabe", "Français", "Berbère", "Anglais", 'A');
        Add("DZA", "Quel est le plus grand désert d'Algérie ?", "Culture", "Sahara", "Gobi", "Kalahari", "Mojave", 'A');
        Add("DZA", "Quelle est la monnaie de l'Algérie ?", "Culture", "Dinar", "Dirham", "Euro", "Livre", 'A');
        Add("DZA", "Quelles sont les couleurs du drapeau algérien ?", "Flag", "Vert-Blanc-Rouge", "Rouge-Blanc-Vert", "Vert-Blanc", "Rouge-Vert", 'A');

        // ESPAGNE
        Add("ESP", "Quelle est la capitale de l'Espagne ?", "Capital", "Barcelone", "Madrid", "Séville", "Valence", 'B');
        Add("ESP", "Quel est le continent de l'Espagne ?", "Continent", "Afrique", "Europe", "Asie", "Amérique", 'B');
        Add("ESP", "Quelle est la langue officielle de l'Espagne ?", "Language", "Espagnol", "Français", "Portugais", "Italien", 'A');
        Add("ESP", "Quel monument célèbre se trouve à Barcelone ?", "Monument", "Sagrada Familia", "Tour Eiffel", "Colisée", "Big Ben", 'A');
        Add("ESP", "Quelle est la monnaie de l'Espagne ?", "Culture", "Euro", "Peso", "Livre", "Franc", 'A');
        Add("ESP", "Quel plat est emblématique de l'Espagne ?", "Culture", "Paella", "Pizza", "Sushi", "Couscous", 'A');

        // ITALIE
        Add("ITA", "Quelle est la capitale de l'Italie ?", "Capital", "Milan", "Rome", "Naples", "Venise", 'B');
        Add("ITA", "Quel est le continent de l'Italie ?", "Continent", "Afrique", "Asie", "Europe", "Amérique", 'C');
        Add("ITA", "Quelle est la langue officielle de l'Italie ?", "Language", "Italien", "Espagnol", "Français", "Portugais", 'A');
        Add("ITA", "Quel monument romain se trouve à Rome ?", "Monument", "Colisée", "Tour de Pise", "Big Ben", "Sagrada Familia", 'A');
        Add("ITA", "Quelle est la monnaie de l'Italie ?", "Culture", "Euro", "Livre", "Dollar", "Franc", 'A');
        Add("ITA", "Quel plat est emblématique de l'Italie ?", "Culture", "Pizza", "Tacos", "Curry", "Sushi", 'A');

        // ALLEMAGNE
        Add("DEU", "Quelle est la capitale de l'Allemagne ?", "Capital", "Munich", "Berlin", "Hambourg", "Francfort", 'B');
        Add("DEU", "Quel est le continent de l'Allemagne ?", "Continent", "Asie", "Europe", "Afrique", "Amérique", 'B');
        Add("DEU", "Quelle est la langue officielle de l'Allemagne ?", "Language", "Allemand", "Français", "Anglais", "Italien", 'A');
        Add("DEU", "Quel monument célèbre se trouve à Berlin ?", "Monument", "Porte de Brandebourg", "Tour Eiffel", "Big Ben", "Colisée", 'A');
        Add("DEU", "Quelle est la monnaie de l'Allemagne ?", "Culture", "Euro", "Mark", "Livre", "Dollar", 'A');
        Add("DEU", "Quel château féerique est en Allemagne ?", "Monument", "Neuschwanstein", "Versailles", "Chambord", "Windsor", 'A');

        // PORTUGAL
        Add("PRT", "Quelle est la capitale du Portugal ?", "Capital", "Porto", "Lisbonne", "Faro", "Coimbra", 'B');
        Add("PRT", "Quel est le continent du Portugal ?", "Continent", "Afrique", "Europe", "Asie", "Amérique", 'B');
        Add("PRT", "Quelle est la langue officielle du Portugal ?", "Language", "Portugais", "Espagnol", "Français", "Italien", 'A');
        Add("PRT", "Quelle est la monnaie du Portugal ?", "Culture", "Euro", "Escudo", "Livre", "Real", 'A');
        Add("PRT", "Quel monument célèbre se trouve à Lisbonne ?", "Monument", "Tour de Belém", "Big Ben", "Tour Eiffel", "Colisée", 'A');

        // ROYAUME-UNI
        Add("GBR", "Quelle est la capitale du Royaume-Uni ?", "Capital", "Manchester", "Londres", "Édimbourg", "Liverpool", 'B');
        Add("GBR", "Quel est le continent du Royaume-Uni ?", "Continent", "Amérique", "Europe", "Asie", "Océanie", 'B');
        Add("GBR", "Quelle est la langue officielle du Royaume-Uni ?", "Language", "Anglais", "Français", "Allemand", "Espagnol", 'A');
        Add("GBR", "Quel monument célèbre se trouve à Londres ?", "Monument", "Big Ben", "Tour Eiffel", "Colisée", "Sagrada Familia", 'A');
        Add("GBR", "Quelle est la monnaie du Royaume-Uni ?", "Culture", "Livre sterling", "Euro", "Dollar", "Franc", 'A');

        // ÉGYPTE
        Add("EGY", "Quelle est la capitale de l'Égypte ?", "Capital", "Alexandrie", "Le Caire", "Louxor", "Assouan", 'B');
        Add("EGY", "Quel est le continent de l'Égypte ?", "Continent", "Asie", "Afrique", "Europe", "Océanie", 'B');
        Add("EGY", "Quelle est la langue officielle de l'Égypte ?", "Language", "Arabe", "Français", "Anglais", "Copte", 'A');
        Add("EGY", "Quel monument célèbre est en Égypte ?", "Monument", "Pyramides de Gizeh", "Colisée", "Taj Mahal", "Tour Eiffel", 'A');
        Add("EGY", "Quelle est la monnaie de l'Égypte ?", "Culture", "Livre égyptienne", "Dinar", "Euro", "Dollar", 'A');

        // SÉNÉGAL
        Add("SEN", "Quelle est la capitale du Sénégal ?", "Capital", "Thiès", "Dakar", "Saint-Louis", "Touba", 'B');
        Add("SEN", "Quel est le continent du Sénégal ?", "Continent", "Europe", "Afrique", "Asie", "Amérique", 'B');
        Add("SEN", "Quelle est la langue officielle du Sénégal ?", "Language", "Français", "Anglais", "Arabe", "Wolof", 'A');
        Add("SEN", "Quel plat est emblématique du Sénégal ?", "Culture", "Thieboudienne", "Couscous", "Tajine", "Paella", 'A');
        Add("SEN", "Quelle est la monnaie du Sénégal ?", "Culture", "Franc CFA", "Euro", "Dinar", "Dollar", 'A');

        // AFRIQUE DU SUD
        Add("ZAF", "Quelle est la capitale de l'Afrique du Sud ?", "Capital", "Le Cap", "Pretoria", "Durban", "Johannesburg", 'B');
        Add("ZAF", "Quel est le continent de l'Afrique du Sud ?", "Continent", "Asie", "Europe", "Afrique", "Océanie", 'C');
        Add("ZAF", "Quel célèbre leader a lutté contre l'apartheid ?", "Culture", "Nelson Mandela", "Mahatma Gandhi", "Martin Luther King", "Barack Obama", 'A');
        Add("ZAF", "Quelle est la monnaie de l'Afrique du Sud ?", "Culture", "Rand", "Dinar", "Euro", "Dollar", 'A');
        Add("ZAF", "Quelle langue est la plus parlée en Afrique du Sud ?", "Language", "Zoulou", "Afrikaans", "Anglais", "Xhosa", 'A');

        // NIGERIA
        Add("NGA", "Quelle est la capitale du Nigeria ?", "Capital", "Lagos", "Abuja", "Kano", "Ibadan", 'B');
        Add("NGA", "Quel est le continent du Nigeria ?", "Continent", "Europe", "Afrique", "Asie", "Amérique", 'B');
        Add("NGA", "Quelle est la langue officielle du Nigeria ?", "Language", "Anglais", "Français", "Arabe", "Swahili", 'A');
        Add("NGA", "Quel fleuve traverse le Nigeria ?", "NaturalWonder", "Niger", "Nil", "Congo", "Zambèze", 'A');
        Add("NGA", "Quelle est la monnaie du Nigeria ?", "Culture", "Naira", "Dinar", "Euro", "Rand", 'A');

        // KENYA
        Add("KEN", "Quelle est la capitale du Kenya ?", "Capital", "Mombasa", "Nairobi", "Kisumu", "Nakuru", 'B');
        Add("KEN", "Quel est le continent du Kenya ?", "Continent", "Afrique", "Asie", "Europe", "Océanie", 'A');
        Add("KEN", "Quel animal est célèbre au Kenya ?", "NaturalWonder", "Lion", "Panda", "Kangourou", "Tigre", 'A');
        Add("KEN", "Quelle est la langue officielle du Kenya ?", "Language", "Swahili & Anglais", "Français", "Arabe", "Portugais", 'A');
        Add("KEN", "Quelle est la monnaie du Kenya ?", "Culture", "Shilling", "Naira", "Rand", "Dinar", 'A');

        // JAPON
        Add("JPN", "Quelle est la capitale du Japon ?", "Capital", "Kyoto", "Tokyo", "Osaka", "Hiroshima", 'B');
        Add("JPN", "Quel est le continent du Japon ?", "Continent", "Europe", "Asie", "Afrique", "Amérique", 'B');
        Add("JPN", "Quelle est la langue officielle du Japon ?", "Language", "Japonais", "Chinois", "Coréen", "Anglais", 'A');
        Add("JPN", "Quel volcan célèbre est au Japon ?", "NaturalWonder", "Mont Fuji", "Vésuve", "Etna", "Kilimandjaro", 'A');
        Add("JPN", "Quel plat est emblématique du Japon ?", "Culture", "Sushi", "Pizza", "Tacos", "Curry", 'A');

        // CHINE
        Add("CHN", "Quelle est la capitale de la Chine ?", "Capital", "Shanghai", "Pékin", "Hong Kong", "Canton", 'B');
        Add("CHN", "Quel est le continent de la Chine ?", "Continent", "Europe", "Asie", "Afrique", "Amérique", 'B');
        Add("CHN", "Quel monument célèbre est en Chine ?", "Monument", "Grande Muraille", "Tour Eiffel", "Colisée", "Big Ben", 'A');
        Add("CHN", "Quel animal emblématique vit en Chine ?", "NaturalWonder", "Panda", "Kangourou", "Lion", "Éléphant", 'A');
        Add("CHN", "Quelle est la monnaie de la Chine ?", "Culture", "Yuan", "Yen", "Won", "Baht", 'A');

        // INDE
        Add("IND", "Quelle est la capitale de l'Inde ?", "Capital", "Mumbai", "New Delhi", "Bangalore", "Kolkata", 'B');
        Add("IND", "Quel est le continent de l'Inde ?", "Continent", "Asie", "Europe", "Afrique", "Océanie", 'A');
        Add("IND", "Quel monument célèbre est en Inde ?", "Monument", "Taj Mahal", "Pyramides", "Colisée", "Sagrada Familia", 'A');
        Add("IND", "Quelle est la monnaie de l'Inde ?", "Culture", "Roupie", "Dinar", "Euro", "Dollar", 'A');
        Add("IND", "Quelle est la langue la plus parlée en Inde ?", "Language", "Hindi", "Anglais", "Tamoul", "Bengali", 'A');

        // CORÉE DU SUD
        Add("KOR", "Quelle est la capitale de la Corée du Sud ?", "Capital", "Busan", "Séoul", "Incheon", "Daegu", 'B');
        Add("KOR", "Quel est le continent de la Corée du Sud ?", "Continent", "Europe", "Asie", "Afrique", "Amérique", 'B');
        Add("KOR", "Quelle est la langue officielle de la Corée du Sud ?", "Language", "Coréen", "Japonais", "Chinois", "Anglais", 'A');
        Add("KOR", "Quelle est la monnaie de la Corée du Sud ?", "Culture", "Won", "Yen", "Yuan", "Baht", 'A');
        Add("KOR", "Quel plat est emblématique de la Corée du Sud ?", "Culture", "Kimchi", "Sushi", "Pad Thaï", "Nems", 'A');

        // THAÏLANDE
        Add("THA", "Quelle est la capitale de la Thaïlande ?", "Capital", "Phuket", "Bangkok", "Chiang Mai", "Pattaya", 'B');
        Add("THA", "Quel est le continent de la Thaïlande ?", "Continent", "Asie", "Afrique", "Europe", "Océanie", 'A');
        Add("THA", "Quelle est la langue officielle de la Thaïlande ?", "Language","Thaï", "Vietnamien", "Chinois", "Malais", 'A');
        Add("THA", "Quel plat est emblématique de la Thaïlande ?", "Culture","Pad Thaï", "Sushi", "Pizza", "Tacos", 'A');
        Add("THA", "Quelle est la monnaie de la Thaïlande ?", "Culture","Baht", "Yen", "Won", "Ringgit", 'A');

        // TURQUIE
        Add("TUR", "Quelle est la capitale de la Turquie ?", "Capital", "Istanbul", "Ankara", "Izmir", "Antalya", 'B');
        Add("TUR", "Quel monument célèbre est à Istanbul ?", "Monument", "Sainte-Sophie", "Colisée", "Tour Eiffel", "Big Ben", 'A');
        Add("TUR", "Quel est le continent de la Turquie ?", "Continent","Asie & Europe", "Asie", "Europe", "Afrique", 'A');
        Add("TUR", "Quelle est la langue officielle de la Turquie ?", "Language", "Turc", "Arabe", "Grec", "Persan", 'A');
        Add("TUR", "Quelle région célèbre est en Turquie ?", "NaturalWonder","Cappadoce", "Sahara", "Alpes", "Andes", 'A');

        // CANADA
        Add("CAN", "Quelle est la capitale du Canada ?", "Capital", "Toronto", "Ottawa", "Montréal", "Vancouver", 'B');
        Add("CAN", "Quel est le continent du Canada ?", "Continent", "Amérique du Nord", "Europe", "Asie", "Afrique", 'A');
        Add("CAN", "Quelles sont les langues officielles du Canada ?", "Language", "Anglais & Français", "Anglais", "Français", "Espagnol", 'A');
        Add("CAN", "Quelle chute célèbre est au Canada ?", "NaturalWonder", "Niagara", "Victoria", "Iguazú", "Angel", 'A');
        Add("CAN", "Quelle est la monnaie du Canada ?", "Culture", "Dollar canadien", "Euro", "Livre", "Peso", 'A');

        // USA
        Add("USA", "Quelle est la capitale des États-Unis ?", "Capital", "New York", "Washington D.C.", "Los Angeles", "Chicago", 'B');
        Add("USA", "Quel est le continent des États-Unis ?", "Continent", "Amérique du Nord", "Europe", "Asie", "Afrique", 'A');
        Add("USA", "Quel monument est à New York ?", "Monument", "Statue de la Liberté", "Tour Eiffel", "Big Ben", "Colisée", 'A');
        Add("USA", "Quel canyon célèbre est aux USA ?", "NaturalWonder", "Grand Canyon", "Gorges du Verdon", "Fish River", "Colca", 'A');
        Add("USA", "Quelle est la monnaie des USA ?", "Culture", "Dollar", "Euro", "Livre", "Peso", 'A');

        // MEXIQUE
        Add("MEX", "Quelle est la capitale du Mexique ?", "Capital", "Guadalajara", "Mexico", "Monterrey", "Cancún", 'B');
        Add("MEX", "Quel est le continent du Mexique ?", "Continent", "Amérique du Sud", "Amérique du Nord", "Europe", "Asie", 'B');
        Add("MEX", "Quelle civilisation antique est mexicaine ?", "Culture", "Maya", "Inca", "Égyptienne", "Romaine", 'A');
        Add("MEX", "Quel plat est emblématique du Mexique ?", "Culture", "Tacos", "Pizza", "Sushi", "Curry", 'A');
        Add("MEX", "Quelle est la langue officielle du Mexique ?", "Language","Espagnol", "Portugais", "Anglais", "Français", 'A');

        // BRÉSIL
        Add("BRA", "Quelle est la capitale du Brésil ?", "Capital", "Rio de Janeiro", "Brasília", "São Paulo", "Salvador", 'B');
        Add("BRA", "Quel est le continent du Brésil ?", "Continent", "Amérique du Nord", "Amérique du Sud", "Europe", "Afrique", 'B');
        Add("BRA", "Quelle est la langue officielle du Brésil ?", "Language", "Portugais", "Espagnol", "Français", "Anglais", 'A');
        Add("BRA", "Quelle forêt est au Brésil ?", "NaturalWonder", "Amazonie", "Forêt Noire", "Taïga", "Congo", 'A');
        Add("BRA", "Quel festival est célèbre au Brésil ?", "Culture", "Carnaval", "Fête des morts", "Noël", "Thanksgiving", 'A');

        // ARGENTINE
        Add("ARG", "Quelle est la capitale de l'Argentine ?", "Capital", "Córdoba", "Buenos Aires", "Rosario", "Mendoza", 'B');
        Add("ARG", "Quelle danse est emblématique de l'Argentine ?", "Culture", "Tango", "Salsa", "Flamenco", "Samba", 'A');
        Add("ARG", "Quel est le continent de l'Argentine ?", "Continent","Amérique du Sud", "Amérique du Nord", "Europe", "Afrique", 'A');
        Add("ARG", "Quelle est la langue officielle de l'Argentine ?", "Language", "Espagnol", "Portugais", "Français", "Anglais", 'A');
        Add("ARG", "Quel sport est très populaire en Argentine ?", "Culture", "Football", "Cricket", "Rugby", "Baseball", 'A');

        // PÉROU
        Add("PER", "Quelle est la capitale du Pérou ?", "Capital", "Cusco", "Lima", "Arequipa", "Trujillo", 'B');
        Add("PER", "Quelle cité inca est au Pérou ?", "Monument", "Machu Picchu", "Chichén Itzá", "Tikal", "Teotihuacan", 'A');
        Add("PER", "Quel est le continent du Pérou ?", "Continent","Amérique du Sud", "Amérique du Nord", "Europe", "Asie", 'A');
        Add("PER", "Quelle est la langue officielle du Pérou ?", "Language",    "Espagnol", "Portugais", "Français", "Anglais", 'A');
        Add("PER", "Quelle civilisation antique est péruvienne ?", "Culture","Inca", "Maya", "Aztèque", "Égyptienne", 'A');

        // AUSTRALIE
        Add("AUS", "Quelle est la capitale de l'Australie ?", "Capital", "Sydney", "Canberra", "Melbourne", "Brisbane", 'B');
        Add("AUS", "Quel est le continent de l'Australie ?", "Continent", "Océanie", "Asie", "Afrique", "Europe", 'A');
        Add("AUS", "Quel animal est emblématique d'Australie ?", "NaturalWonder", "Kangourou", "Panda", "Lion", "Tigre", 'A');
        Add("AUS", "Quelle merveille naturelle est en Australie ?", "NaturalWonder", "Grande Barrière de Corail", "Grand Canyon", "Niagara", "Amazonie", 'A');
        Add("AUS", "Quelle est la monnaie de l'Australie ?", "Culture", "Dollar australien", "Euro", "Livre", "Yen", 'A');

        // NOUVELLE-ZÉLANDE
        Add("NZL", "Quelle est la capitale de la Nouvelle-Zélande ?", "Capital", "Auckland", "Wellington", "Christchurch", "Dunedin", 'B');
        Add("NZL", "Quel oiseau est emblématique de Nouvelle-Zélande ?", "NaturalWonder", "Kiwi", "Panda", "Aigle", "Pingouin", 'A');
        Add("NZL", "Quel est le continent de la Nouvelle-Zélande ?", "Continent","Océanie", "Asie", "Afrique", "Europe", 'A');
        Add("NZL", "Quelle est la langue officielle de la Nouvelle-Zélande ?", "Language","Anglais & Maori", "Français", "Espagnol", "Japonais", 'A');
        Add("NZL", "Quel film célèbre a été tourné en Nouvelle-Zélande ?", "Culture","Le Seigneur des Anneaux", "Harry Potter", "Star Wars", "Avatar", 'A');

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