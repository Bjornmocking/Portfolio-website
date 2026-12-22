import type { Sprint } from './types';

export const SPRINTS: Sprint[] = [
  {
    id: 1,
    number: 1,
    title: 'Sprint 1: Oriëntatie & Tools Verkennen',
    period: 'Week 1 t/m 2',
    theme: 'Kick-off van de minor: nieuwe AI-tools en vibe-coden ontdekken.',
    summary:
      'In sprint 1 bouwde ik twee werkende apps en zette ik ze live. Ik leerde daarvoor nieuwe tools kennen, van Perplexity tot vibe-coden met Google AI Studio, GitHub en Vercel. Zo legde ik een stevige basis voor LU4 en LU5.',
    stories: [
      {
        id: 's1-story-1',
        type: 'research',
        title: 'AI-impact op een B2C-salesrol onderzoeken',
        summary:
          'Als commercieel medewerker in B2C-sales, wil ik onderzoeken hoe AI het werk van salesmedewerkers verandert, zodat ik weet welke AI- en digitale vaardigheden ik nodig heb voor mijn toekomstig beroep. Onderzoek gedaan met Perplexity naar AI-impact op klantcontact en leadopvolging, en vertaald naar mijn eigen rol bij JustLease (klanten zonder rijdende auto of met een aflopend contract).',
      },
      {
        id: 's1-story-2',
        type: 'learning',
        title: 'Vibe-coden leren met Google AI Studio, GitHub en Vercel',
        summary:
          'Als beginnende AI-bouwer, wil ik leren vibe-coden, zodat ik zelf kleine AI-applicaties kan bouwen en live kan publiceren zonder te kunnen programmeren. Ik bouwde mijn eerste eigen app, met dagvragen, lokale opslag, een AI-spreuk via Gemini en Excel-export. Ik publiceerde de app via GitHub op Vercel en testte hem op desktop en mobiel. In sprint 2 koppelde ik deze oefenapp aan een eigen database (Supabase). Het was dus mijn eerste app met een eigen database.',
      },
      {
        id: 's1-story-3',
        type: 'learning',
        title: 'Lokale ontwikkelomgeving opzetten',
        summary:
          'Als beginnende AI-bouwer, wil ik een lokale ontwikkelomgeving opzetten, zodat ik ook buiten de browser-tools kan bouwen en met een AI-agent lokaal kan werken. Node.js, Git, VS Code en GitHub Copilot geïnstalleerd, het portfolio-project via Git naar VS Code gehaald en lokaal draaiend gekregen.',
      },
      {
        id: 's1-story-4',
        type: 'user',
        title: 'Portfolio-website bouwen en publiceren',
        summary:
          'Als student wil ik een portfolio-website bouwen die mijn minor-voortgang per sprint laat zien, zodat ik mijn resultaten overzichtelijk kan presenteren aan mijn coach en toekomstige werkgevers. Eerste werkende versie gebouwd met homepage, over-mij sectie, sprintoverzicht per leeruitkomst, en gepubliceerd via GitHub en Vercel.',
      },
    ],
    evidenceLinks: [
      {
        id: 's1-ev-3',
        title: 'Live portfolio-website',
        url: 'https://portfolio-website-azure-psi-52.vercel.app/',
        type: 'app',
        description: 'De live versie van deze portfoliowebsite zelf, gepubliceerd via Vercel.',
      },
      {
        id: 's1-ev-4',
        title: 'GitHub: Portfolio-website',
        url: 'https://github.com/Bjornmocking/Portfolio-website.git',
        type: 'code',
        description: 'GitHub-repository met de broncode, opgehaald en verder ontwikkeld in VS Code.',
      },
    ],
    demonstratedOutcomes: ['LU4', 'LU5'],
    feedback: [
      {
        date: '16-09-2026',
        from: 'Docent (Gert)',
        comment:
          'Veel tools en technieken gebruikt. Zelfstandig werken ook voldoende. AI-impact nog niet op niveau want er is nog geen bewijs.',
        parts: [
          { outcome: 'LU4', text: "Veel tools en technieken gebruikt." },
          { outcome: 'LU5', text: "Zelfstandig werken ook voldoende." },
          { outcome: 'LU1', text: "AI-impact nog niet op niveau want er is nog geen bewijs." },
        ],
        actionOutcome: 'LU1',
        action: 'Ik ga zorgen dat ik bewijsmateriaal krijg voor mijn AI-impact op de beroepspraktijk.',
      },
    ],
    outcomeNotes: {
      LU1: 'Ik deed onderzoek naar AI-impact op B2C-sales via Perplexity en vroeg rond bij collega\'s. Gert waardeerde dat. Het afgeronde bewijsstuk volgde in sprint 2.',
      LU4: 'Meerdere AI-tools en platforms leren gebruiken: Perplexity, Google AI Studio, GitHub, Vercel, Node.js, VS Code, GitHub Copilot. Twee werkende applicaties gebouwd en live gepubliceerd, inclusief het oplossen van een productiefout (API-structuur) en een verkeerd ingestelde API-key. Op 16-09 ook de live chatbot-integratie gedebugd: ontdekt dat een losse Express-server niet draait op Vercel (moest een serverless function worden onder /api), de Gemini API-key correct ingesteld via environment variables in plaats van de gedeelde demo-key uit de collegeslides, en met de browser Network-tab een prestatieprobleem opgespoord waarbij de chatbot 30+ seconden nodig had door een te trage retry-strategie. Opgelost door een harde timeout en minder pogingen toe te voegen.',
      LU5: 'Ik stelde mijn eigen leerroute bij en gebruikte sprint 1 vooral voor het verkennen van tools. Ik loste zelfstandig technische problemen op (lokale opslag vs. database, preview vs. productieomgeving, environment variables) en hield mijn logboek en planning zelf bij.',
    },
    reflection: {
      learned:
        'Ik leerde dat vibe-coden niet in één rechte lijn gaat. Ik leerde dat ik moet controleren of iets echt werkt, ook als een AI-tool zegt dat het gelukt is. Wat lokaal werkt, vraagt in een live omgeving soms een aanpassing: Vercel wil een andere bestandsstructuur voor API\'s dan een lokale server. Ook leerde ik dat environment variables pas actief worden na een nieuwe deploy, en dat een verkeerd ingestelde key stil kan terugvallen op een fallback zonder zichtbare foutmelding.',
      keep: 'De gewoonte om bij een probleem eerst de browserconsole en Network-tab te checken voordat ik opnieuw ga prompten. Ook het testen op mobiel naast desktop, en in het logboek eerlijk opschrijven wat ik echt heb gedaan.',
      change:
        'Volgende keer wil ik bewuster plannen. Ik wil sprint 2 gericht beginnen, met Gert overleggen voordat ik ga bouwen en de kennisvragen bij collega\'s bijhouden.',
    },
  },
  {
    id: 2,
    number: 2,
    title: 'Sprint 2: De eerste praktijkoplossing',
    period: 'Week 3 t/m 4',
    theme: 'Een concreet bewijsstuk voor LU1 maken en de onboarding-assistent voor JustLease bouwen.',
    summary:
      'In sprint 2 rondde ik mijn onderzoek naar AI-impact af en bouwde ik mijn eerste echte praktijkoplossing: een onboarding-assistent voor nieuwe salesmedewerkers bij JustLease. Die draait op openbare documenten van justlease.nl. Ik werkte voor het eerst met een database (Supabase), Claude Code en Make.com.',
    stories: [
      {
        id: 's2-story-1',
        type: 'research',
        title: 'AI-impact op mijn beroepspraktijk: B2C-sales bij JustLease',
        summary:
          'Als toekomstig commercieel professional in B2C-sales onderzocht ik hoe AI mijn vakgebied verandert. Hoofdbevinding: AI verschuift het werk van B2C-salesmedewerkers van veel handmatig contact naar sneller, relevanter en datagedreven klantcontact.',
        details:
          'Als toekomstig commercieel professional in B2C-sales onderzocht ik hoe AI mijn vakgebied verandert. Ik combineerde deskresearch (Perplexity) met gesprekken met collega\'s bij JustLease, om te toetsen of de trends die ik online vond ook herkenbaar zijn in de dagelijkse praktijk.\n\nHoofdbevinding: AI verschuift het werk van B2C-salesmedewerkers van veel handmatig contact naar sneller, relevanter en datagedreven klantcontact. AI neemt de eerste selectie en een deel van de opvolging over, waardoor medewerkers zich meer kunnen richten op advies, vertrouwen, uitzonderingen en het daadwerkelijk sluiten van de verkoop.\n\nTwee gebieden waar AI het werk verandert:\n\nKlantcontact:\n- Chatbots die veelgestelde vragen beantwoorden en contactgegevens verzamelen, ook buiten kantooruren\n- Personalisatie op basis van klikgedrag en eerdere aankopen\n- Gespreksassistentie: relevante klantinformatie tonen tijdens een gesprek, plus automatische samenvattingen achteraf\n- Sentiment- en intentieanalyse: signaleren of een klant informatie zoekt, koopintentie heeft, twijfelt of ontevreden is\n- Slimme doorverwijzing: eenvoudige vragen bij de bot, complexe of emotionele gesprekken naar een medewerker\n\nLeadopvolging:\n- Leads rangschikken op koopkans (websitebezoek, formuliergedrag, eerdere interactie)\n- Automatisch een eerste reactie sturen zodat een klant niet hoeft te wachten\n- AI bepaalt het beste opvolgmoment\n- Berichten (mail, sms, chat) worden aangepast op productinteresse\n- Automatisering stopt of escaleert bij een reactie, klacht of duidelijke koopintentie\n\nVoorheen vs. steeds vaker met AI:\n- Voorheen alle leads gelijk opvolgen, steeds vaker met AI eerst de kansrijkste leads\n- Voorheen zelf standaardmails schrijven, steeds vaker met AI-concepten controleren en aanpassen\n- Voorheen handmatig informatie opzoeken, steeds vaker met AI verschijnt context automatisch tijdens het gesprek\n\nDe kernvaardigheid verschuift van "alleen overtuigen" naar "AI goed aansturen, de output beoordelen, en menselijk contact op het juiste moment inzetten."\n\nRisico\'s en beperkingen: Een foutieve leadscore kan kansrijke klanten onterecht laag prioriteren. Dit is voor mijn eigen werk bij JustLease extra relevant: ik werk met twee scherp afgebakende klantfases (klanten zonder rijdende auto, en klanten met een aflopend contract). Een verkeerd ingesteld model zou iemand in de overgang tussen die fases kunnen missen, met een gemiste lead als gevolg. AI-opvolging moet dus altijd gecontroleerd blijven, niet blind vertrouwd.\n\nGetoetst in de praktijk: Naast deskresearch heb ik dit getoetst bij collega\'s bij JustLease. Hun ervaringen bevestigden de trends uit mijn onderzoek en gaven extra praktijkcontext bij hoe leadopvolging en klantcontact er nu al uitzien.\n\nWelke AI- en digitale vaardigheden heb ik hierdoor nodig? Op basis van deze analyse zie ik voor mezelf drie vaardigheden die ik moet ontwikkelen om hierop voorbereid te zijn:\n1. AI-output kritisch beoordelen: niet blind vertrouwen op een leadscore of een AI-gegenereerde conceptmail, maar leren herkennen wanneer die fout kan zitten (bijvoorbeeld bij klanten die net overgaan tussen mijn twee klantfases).\n2. AI-tools effectief aansturen: weten hoe ik een AI-systeem goede input geef en hoe ik zelf beoordeel of de output klopt, in plaats van AI als black box te gebruiken.\n3. Herkennen wanneer een mens nodig is: AI neemt het standaardwerk over, maar ik moet blijven herkennen wanneer een klant advies, vertrouwen of maatwerk nodig heeft dat AI niet kan bieden.',
      },
      {
        id: 's2-story-2',
        type: 'user',
        title: 'Onboarding-assistent voor nieuwe salesmedewerkers bij JustLease',
        summary:
          'Als nieuwe salesmedewerker bij JustLease, wil ik op één plek vragen kunnen stellen over voorwaarden, verzekeringen, de kredietcheck en het verkoopgesprek, zodat ik sneller zelfstandig klanten te woord kan staan zonder steeds een senior te hoeven storen.',
        details:
          'Het probleem: op de salesafdeling werken veel studenten en stagiairs die snel wisselen. Nieuwe collega\'s leren door mee te luisteren en vragen te stellen aan een senior. Elke vraag kost dan twee mensen tijd, en nieuwe mensen stellen liever geen domme vragen. Er is al een draaiboek, maar niemand bladert daarin tijdens een gesprek.\n\nWat ik heb gebouwd: een eigen webapp, gebouwd met Claude Code en live gezet op Vercel, met vier onderdelen:\n- Een AI-assistent die vragen beantwoordt op basis van de documenten. Bij elk antwoord toont hij de bron met versiedatum en pagina, hij onthoudt het gesprek zodat vervolgvragen werken, en hij zegt eerlijk "dat weet ik niet" als iets niet in de documenten staat. Een fout antwoord kan gemeld worden.\n- Een verkoopdraaiboek: wie doet wat in fase 1 (nog geen rijdende auto) en fase 2 (rijdende auto) tussen sales, financiële afdeling en klantenservice, plus servicepakketten, gespreksargumenten en eerlijke nadelen.\n- Een kennisquiz als eindtoets: 20 vragen zoals klanten ze aan de telefoon stellen, geslaagd bij maximaal 3 fouten.\n- Achtergrond over JustLease.\nVragen waar de assistent geen antwoord op wist, worden opgeslagen in een database (Supabase), zodat ik weet wat er nog in de kennisbank ontbreekt.\n\nWat het verandert: inwerken verschuift van "meeluisteren en een senior storen" naar "eerst zelf opzoeken, met bron, en pas daarna escaleren". Het meeluisteren blijft nodig voor toon en timing; de assistent is voor de feitenvragen tussendoor.\n\nVerantwoord gebouwd: JustLease hoort bij Arval en BNP Paribas, waar AI gevoelig ligt. Ik heb eerst mijn leidinggevende gevraagd welke informatie ik mag gebruiken. Ik gebruik alleen openbare documenten, zonder klant- of persoonsgegevens. De site is gemarkeerd als studentenproject en afgeschermd voor zoekmachines.',
      },
      {
        id: 's2-story-3',
        type: 'learning',
        title: 'Leren door problemen op te lossen: database, Supabase, Claude Code en Make.com',
        summary:
          'Als beginnende AI-bouwer, wil ik vastleggen wat ik deze sprint leer door problemen op te lossen, zodat mijn leerproces zichtbaar is en ik het kan hergebruiken in latere projecten.',
        details:
          'Database en Supabase (oefenproject: mijn oefenapp uit sprint 1, nu met database)\n- Ik koppelde de oefenapp aan een database, zodat de data na een refresh blijft staan. Eerst probeerde ik SQLite, daarna koos ik Supabase omdat dat aansluit bij de lesstof en via MCP vanuit de editor aan te sturen is.\n- Een nieuw project starten zonder mijn portfolio te beschadigen: een aparte lege map in een eigen venster, los van de portfolio-repository.\n- De database laten praten met de app zonder sleutels in Git: API-sleutels in een .env-bestand (buiten Git via .gitignore) en Row Level Security ingesteld.\nWat ik hier leerde, heb ik daarna toegepast in de onboarding-assistent.\n\nClaude Code\n- Overgestapt van VS Code met Copilot naar Claude Code. De onboarding-assistent is daarmee gebouwd.\n- Problemen die ik oploste: Gemini-modellen die niet meer beschikbaar waren (opgelost met herpogingen en een reservemodel), en de assistent die de Keurmerk-voorwaarden voor liet gaan op die van JustLease (opgelost door de JustLease-voorwaarden leidend te maken).\n\nMake.com\n- Eerste scenario gebouwd: productinformatie uit Google Sheets, Claude schrijft een productbeschrijving en zet die terug in de Sheet.\n- Aanpassingen voor Claude: de tutorial was voor OpenAI, ik gebruikte Claude. Dat vroeg een andere module en een andere API-sleutel, en het eerste bericht moet van de "user" komen. Ik leerde ook dat ik een veldkoppeling moet controleren, omdat die soms niet bewaard wordt in het scenario.\n- Daarna begon ik aan een opdracht om leads met AI te classificeren en via een Router te verwerken.',
      },
      {
        id: 's2-story-4',
        type: 'user',
        title: 'Portfolio-chatbot werkend maken',
        summary:
          'Als bezoeker van mijn portfolio-website, wil ik een chatbot kunnen gebruiken die vragen beantwoordt over mij en mijn minor-project, zodat ik snel inzicht krijg zonder alles te hoeven doorlezen. Ik bouwde de chatbot in sprint 1 en maakte hem in sprint 2 af. Hij draait nu live, beantwoordt vragen over mijn portfolio en kan zelf naar een onderdeel van de pagina scrollen.',
      },
      {
        id: 's2-story-5',
        type: 'user',
        title: 'Portfolio-website bijwerken',
        summary:
          'Als bezoeker van mijn portfolio-website, wil ik een actueel overzicht zien van sprint 1 en 2, inclusief mijn projecten, zodat ik een compleet beeld krijg van wat ik heb gebouwd en geleerd. Ik vulde sprint 1 en 2 met stories en bewijslinks en liet lange stories compact tonen.',
      },
    ],
    evidenceLinks: [
      {
        id: 's2-ev-1',
        title: 'Live: JustLease onboarding-assistent',
        url: 'https://justlease-onboarding-assistent.vercel.app/',
        type: 'app',
        description: 'Kennisbank met AI-assistent, verkoopdraaiboek en kennisquiz voor nieuwe salesmedewerkers. Studentenproject op basis van openbare documenten.',
      },
      {
        id: 's2-ev-2',
        title: 'GitHub: Onboarding-assistent',
        url: 'https://github.com/Bjornmocking/justlease-onboarding-assistent',
        type: 'code',
        description: 'Broncode van de onboarding-assistent.',
      },
      {
        id: 's2-ev-3',
        title: 'Live portfolio-website',
        url: 'https://portfolio-website-azure-psi-52.vercel.app/',
        type: 'app',
        description: 'Deze site, met de werkende chatbot rechtsonder.',
      },
      {
        id: 's2-ev-4',
        title: 'GitHub: Portfolio-website',
        url: 'https://github.com/Bjornmocking/Portfolio-website.git',
        type: 'code',
        description: 'Broncode van deze portfoliowebsite.',
      },
    ],
    demonstratedOutcomes: ['LU1', 'LU2', 'LU3', 'LU4', 'LU5'],
    feedback: [
      {
        date: '23-09-2026',
        from: 'Docent (Gert), coaching sprint 2',
        comment:
          'Als ik nog geen toestemming heb voor interne JustLease-documenten, mag ik de onboarding-assistent ook bouwen met demo-data of openbare informatie. Belangrijkste is dat er een werkende oplossing staat.',
        parts: [
          { text: "Als ik nog geen toestemming heb voor interne JustLease-documenten, mag ik de onboarding-assistent ook bouwen met demo-data of openbare informatie. Belangrijkste is dat er een werkende oplossing staat." },
        ],
        action: 'Ik bouwde de assistent op de openbare documenten van justlease.nl.',
      },
      {
        date: '28-09-2026',
        from: 'Docent (Gert), Make.com-opdracht',
        comment: 'Het wegschrijven naar Google Sheets vóór de Router plaatsen in plaats van in elke route apart.',
        parts: [
          { text: "Het wegschrijven naar Google Sheets vóór de Router plaatsen in plaats van in elke route apart." },
        ],
        action: 'Overgenomen. Wel geleerd dat ik de Router-filters dan via de History-tab moet controleren.',
      },
      {
        date: '30-09-2026',
        from: 'Docent (Gert), Show & Grow sprint 2',
        comment:
          'Alle vijf leeruitkomsten voldoende. LU1: dit is inderdaad impact van AI op je eigen beroep. LU2: wat gaaf dat je al aan een praktijkoplossing hebt gewerkt voor onboarding, met veel functies, inclusief AI. LU3: goed proactief al opgepakt. LU4: tools weer op een dieper niveau toegepast en ook op een bedrijfscase. LU5: wow wat een hoge productiviteit, vanuit goede planning en goed uitgevoerd.',
        parts: [
          { text: "Alle vijf leeruitkomsten voldoende. LU1: dit is inderdaad impact van AI op je eigen beroep. LU2: wat gaaf dat je al aan een praktijkoplossing hebt gewerkt voor onboarding, met veel functies, inclusief AI. LU3: goed proactief al opgepakt. LU4: tools weer op een dieper niveau toegepast en ook op een bedrijfscase. LU5: wow wat een hoge productiviteit, vanuit goede planning en goed uitgevoerd." },
        ],
        action: 'Deze aanpak vasthouden en de onboarding-assistent verder uitbreiden.',
      },
    ],
    outcomeNotes: {
      LU1: 'Ik rondde het onderzoek af tot een concreet eindproduct op deze site, met risico\'s voor mijn eigen rol en een conclusie over de drie vaardigheden die ik nodig heb.',
      LU2: 'Ik ontwierp de onboarding-assistent vanuit een probleem uit mijn eigen werk, bouwde hem, zette hem live en presenteerde hem tijdens de Show & Grow.',
      LU3: 'Ik vroeg toestemming voordat ik bedrijfsinformatie gebruikte. Ik gebruikte alleen openbare documenten, liet de assistent bronnen noemen, liet hem "weet ik niet" zeggen in plaats van te verzinnen en zette een disclaimer neer.',
      LU4: 'Ik zette nieuwe tools in: Claude Code, Supabase, Make.com en de Gemini API, met werkende resultaten.',
      LU5: 'Ik plande zelf en stuurde bij waar dat nodig was: ik wachtte niet op toestemming, startte een los project en stapte van SQLite over op Supabase. Ik vroeg eerst om uitleg in plaats van alles te laten bouwen.',
    },
    reflection: {
      learned:
        'Ik leerde dat een AI-oplossing in een bedrijf niet alleen een technische vraag is. Bij JustLease bepaalde de vraag "wat mag ik gebruiken?" meer hoe ik bouwde dan de techniek zelf. Technisch leerde ik werken met een database, met Claude Code en met Make.com, en dat een AI-tool kan zeggen dat iets is opgeslagen terwijl het er niet echt staat: altijd zelf controleren.',
      keep: 'Per story één afgerond, klikbaar bewijsstuk. En niet wachten als iets vastloopt: met wat er wél mag verder bouwen.',
      change:
        'Volgende keer wil ik mijn portfolio eerder in de sprint bijwerken. Ik wil bias meenemen bij de lead-classificatie en de toestemming van JustLease opvolgen, zodat het interne draaiboek kan worden toegevoegd.',
    },
  },
  {
    id: 3,
    number: 3,
    title: 'Sprint 3: JustLease klantchatbot',
    period: 'Week 5 t/m 6',
    theme: 'Een klantchatbot voor JustLease bouwen die vragen over private lease beantwoordt, met bron, en de onboarding-assistent aanvullen.',
    summary:
      'In deze sprint heb ik een klantchatbot gebouwd die vragen over private lease beantwoordt op basis van de officiële documenten en websiteteksten van JustLease, met een bron onder elk antwoord. Daarnaast heb ik de onboarding-assistent uit sprint 2 aangevuld.',
    reflection: {
      learned: "Ik leerde dat één project helemaal afmaken meer oplevert dan veel dingen half doen. Alleen wat echt af is hoort in het logboek.",
      keep: "Eén project goed afmaken, zoals de klantchatbot. Ik koos ervoor om me op de klantchatbot te focussen en die helemaal af te maken.",
      change: "Volgende keer wil ik minder stories plannen en die afmaken.",
    },
    stories: [
      {
        id: 's3-story-1',
        type: 'user',
        outcomes: ['LU2', 'LU4'],
        title: 'JustLease klantchatbot',
        summary:
          'Als klant van JustLease wil ik vragen over private lease kunnen stellen aan een chatbot en direct een antwoord met bron krijgen, zodat ik niet hoef te bellen en de klantenservice en sales meer tijd overhouden.',
        flow: ['Vraag van de klant', 'Zoeken in de bronnen', 'Model (Gemini)', 'Antwoord met bron'],
        details:
          'Hoe het werkt: de klant stelt een vraag, de chatbot zoekt de passende stukken in de officiële documenten en websiteteksten (38 bronbestanden), Gemini formuleert daaruit een antwoord en de bron staat eronder. Dit heet RAG (Retrieval-Augmented Generation). De chatbot verzint niets: staat het antwoord er niet in, dan zegt hij dat eerlijk en verwijst hij door naar de klantenservice of de leaseadviseurs. De code staat op GitHub, de chatbot draait via Vercel en Supabase bewaart de vragen die niet beantwoord kunnen worden.\n\nWat ik niet aan het model heb overgelaten:\n- De Aanvullende Voorwaarden (geldig sinds 1 oktober 2026) gaan voor op oude versies.\n- Een vaste regel voor twijfel, met doorverwijzing.\n- Een filter voor vragen buiten het onderwerp.\n- Een privacyfilter: vragen met een BSN, e-mailadres, telefoonnummer, IBAN, postcode, adres of kenteken worden niet in de log bewaard. Genoemde namen worden ook herkend, maar dat is een vangnet en geen garantie.\n- Een limiet van 20 vragen per uur per IP, zodat niemand het Gemini-tegoed kan leegmaken.\n\nVerbeteringen:\n- Streaming: het antwoord verschijnt woord voor woord.\n- Server van Washington naar Frankfurt.\n- Minder nadenktijd voor het model.\n- Vaak gestelde vragen worden onthouden.\n- Loggen op de achtergrond.\n- Een zoekstap die de vraag eerst omzet naar zoektermen.\n- Alle contactgegevens op één plek.\n- 33 geautomatiseerde tests.\n\nSnelheid: eerst ruim een minuut wachten op een antwoord, nu ongeveer 5 tot 10 seconden (eigen waarneming op de live site).\n\nProblemen en oplossingen:\n- Bronnen die elkaar tegenspraken door nieuwe voorwaarden: voorrangsregel vastgelegd.\n- Niet gokken: twijfelregel en filter.\n- Privacy: niets bewaren met persoonsgegevens.\n- Misbruik: limiet per IP.\n- Trage antwoorden: de server stond in de VS, nu in Frankfurt.\n- Mijn eigen opstelling op een andere laptop: inloggen bij GitHub en Vercel.\n\nVervolg:\n- Ik wil meten of het aantal telefoontjes echt daalt.\n- Vervolgstappen: zoeken op betekenis met embeddings en een vectordatabase, regelmatig testen met echte vragen en een bronnenupdate als de voorwaarden veranderen.',
      },
      {
        id: 's3-story-2',
        type: 'user',
        title: 'Aanvullingen op de onboarding-assistent',
        summary:
          'Verwerkte feedback, extra informatie over toelatingseisen, medecontractant en kilometerbundels, een kortere quiz en een uitgebreidere kennisbank.',
        details:
          'Verwerkte feedback: servicepakketten toegevoegd, het processtuk samengevoegd tot één sectie, quizregels aangepast en afbeeldingen bij Over JustLease. Informatie over toelatingseisen, medecontractant en kilometerbundels toegevoegd. De quiz is ingekort en een gekozen antwoord is te deselecteren. De kennisbank is uitgebreid met meer bronbestanden uit de publieke website. De testset van de chatbot draait nu langzamer en hervatbaar zodat het Gemini-quotum niet opraakt. In de voettekst staat een disclaimer dat dit een studentenproject is.\n\nWat ik oploste: bij het testen raakte het Gemini-quotum op, dus paste ik de runner aan. Feedback van gebruikers leidde tot meerdere aanpassingen na elkaar. Wat een nieuwe medewerker nodig heeft stond deels alleen op de website en niet in de officiële documenten, dus vulde ik de kennisbank daarmee aan.',
      },
    ],
    evidenceLinks: [
      {
        id: 's3-ev-1',
        title: 'Live: JustLease klantchatbot',
        url: 'https://justlease-klantchatbot.vercel.app',
        type: 'app',
        description: 'De klantchatbot voor vragen over private lease.',
      },
      {
        id: 's3-ev-2',
        title: 'GitHub: JustLease klantchatbot',
        url: 'https://github.com/Bjornmocking/justlease-klantchatbot',
        private: true,
        type: 'code',
        description: 'Broncode van de klantchatbot.',
      },
      {
        id: 's3-ev-3',
        title: 'Live: JustLease onboarding-assistent',
        url: 'https://justlease-onboarding-assistent.vercel.app/',
        type: 'app',
        description: 'De onboarding-assistent, met de aanvullingen uit deze sprint.',
      },
      {
        id: 's3-ev-4',
        title: 'GitHub: Onboarding-assistent',
        url: 'https://github.com/Bjornmocking/justlease-onboarding-assistent',
        type: 'code',
        description: 'Broncode van de onboarding-assistent.',
      },
    ],
    demonstratedOutcomes: ['LU2', 'LU3', 'LU4'],
    assessmentNote:
      'Beoordeeld door Gert op 14 oktober: LU2, LU3 en LU4 voldoende.',
  },
  {
    id: 4,
    number: 4,
    title: 'Sprint 4: Onderzoek naar chatbots en eigen projecten',
    period: '15 oktober t/m 4 november 2026',
    theme: 'Onderzoek naar AI-chatbots bij leasebedrijven, twee eigen apps (een persoonlijk dashboard en Potje Padel) en een RAG-chatbot als oefening.',
    summary:
      'In sprint 4 onderzocht ik hoe leasebedrijven AI-chatbots inzetten, bouwde ik een persoonlijk dashboard en Potje Padel en maakte ik in de les een RAG-chatbot. In de herfstvakantie deed ik meer dan gepland, met eigen ideeën die ik belangrijk vond.',
    stories: [
      {
        id: 's4-story-1',
        type: 'research',
        title: 'AI-chatbots in klantcontact bij leasebedrijven',
        outcomes: ['LU1', 'LU3'],
        summary:
          'Onderzoek naar hoe Nederlandse leasebedrijven AI-chatbots inzetten, welke risico\'s dat heeft en wat dat betekent voor mijn werk in sales bij JustLease.',
        details:
          'Onderzoek naar hoe Nederlandse leasebedrijven AI-chatbots inzetten in klantcontact, de risico\'s en wat dat betekent voor mijn werk in sales bij JustLease.\n\nUitkomsten:\n• JustLease, Ayvens, Athlon en ANWB hebben geen chatbot op de private-leasepagina.\n• Arval Spanje, het moederbedrijf van JustLease, heeft wel een voicebot.\n\nRisico\'s:\n• Privacy rond de kredietcheck.\n• De meldplicht uit artikel 50 van de AI Act, sinds 2 augustus 2026.\n• Aansprakelijkheid, zoals in de zaak Moffatt tegen Air Canada.\n\nHet onderzoek levert drie vaardigheden op die ik voor mijn beroep nodig heb en drie verbeteringen voor mijn klantchatbot.\n\nHoe betrouwbaar is het? Het onderzoek gebruikt 15 bronnen. Twee van de vijf belangrijkste claims heb ik zelf nagelopen.',
      },
      {
        id: 's4-story-2',
        type: 'learning',
        title: 'Persoonlijk dashboard (bjorn-dashboard)',
        outcomes: ['LU2', 'LU3', 'LU4', 'LU5'],
        summary:
          'Een persoonlijke app die mijn eigen data van Whoop, Google Agenda, Gmail en Trading 212 combineert, met een ochtendkrant met AI-redactie.',
        details:
          'Een persoonlijke app die mijn eigen data van Whoop, Google Agenda, Gmail en Trading 212 combineert in één overzicht.\n\nOnderdelen:\n• Een ochtendkrant met AI-redactie.\n• Een trainingscockpit.\n• Voeding loggen met AI.\n• Agenda, mail en een weekoverzicht.\n\nHoe het is gebouwd: met Claude Code (49 commits, van 20 oktober tot en met 2 november), Next.js, Supabase en Vercel. Claude Code bouwde, ik was opdrachtgever, product owner en tester.\n\nWat ik leerde: OAuth2 met refresh tokens, webhooks, paginering, cron en de Claude API.\n\nBewuste keuzes over data:\n• Alleen nieuwskoppen en maaltijden gaan naar de AI. Geen gezondheidsdata en geen mail.\n• Trading 212 is alleen lezen.\n\nDe app staat online achter een login en de repository is privé.',
      },
      {
        id: 's4-story-3',
        type: 'user',
        title: 'Potje Padel',
        outcomes: ['LU3', 'LU4', 'LU5'],
        summary:
          'Een web-app die in één overzicht laat zien welke padelbanen in de regio Utrecht nog vrij zijn, over vijf boekingssystemen heen. De app boekt zelf niets.',
        details:
          'Een web-app die in één overzicht laat zien welke padelbanen in de regio Utrecht nog vrij zijn, over vijf boekingssystemen heen: Playtomic, KNLTB Meet & Play, FOYS, Bookaball en BaanReserveren.\n\nFuncties: filters en delen via WhatsApp met een peiling. De app boekt zelf niets.\n\nHoe het is gebouwd: met Claude Code (56 commits, van 15 tot en met 20 oktober). Claude Code bouwde, ik was opdrachtgever, product owner en tester.\n\nEthiek:\n• Er zijn geen officiële API\'s en geen toestemming van de platforms.\n• Ik heb de voorwaarden gelezen en haal zuinig op, met cache en onder de rate limit.\n• Ik heb Sportclub Houten om toestemming gevraagd.\n• Daarom blijft de app besloten achter een toegangscode.\n\nGebruik: 8 unieke apparaten in de week van 19 oktober en 100 zoekopdrachten.',
      },
      {
        id: 's4-story-4',
        type: 'learning',
        title: 'Kloon: een RAG-chatbot bouwen in de les',
        outcomes: ['LU4'],
        summary:
          'Lesopdracht "Bouw je eigen kloon" (26 oktober): een RAG-chatbot met embeddings en een vectordatabase, om te leren hoe zoeken op betekenis werkt.',
        details:
          'In de les "Bouw je eigen kloon" (26 oktober) heb ik een RAG-chatbot gebouwd met embeddings en een vectordatabase (pgvector in Supabase), twee Edge Functions met Gemini en een interface uit Google Stitch, met MCP via Claude Code.\n\nHet is een oefenopdracht om te leren hoe zoeken op betekenis werkt, voor mijn klantchatbot later. De kloon staat niet online, daarom is er geen link.',
      },
    ],
    evidenceLinks: [
      {
        id: 's4-ev-1',
        title: 'Onderzoek: AI-chatbots bij leasebedrijven',
        url: 'https://claude.ai/artifact/CBnr9rZrAfTboH4YuNTiGa',
        type: 'document',
        description: 'Het onderzoeksrapport bij story 1.',
      },
      {
        id: 's4-ev-2',
        title: 'Live: bjorn-dashboard',
        url: 'https://bjorn-dashboard.vercel.app',
        type: 'app',
        description: 'Persoonlijk dashboard. Achter login, dus alleen voor mij te openen.',
      },
      {
        id: 's4-ev-3',
        title: 'GitHub: bjorn-dashboard',
        url: 'https://github.com/Bjornmocking/bjorn-dashboard',
        private: true,
        type: 'code',
        description: 'Broncode van het dashboard. Privé repository.',
      },
      {
        id: 's4-ev-4',
        title: 'Live: Potje Padel',
        url: 'https://potjepadel.vercel.app',
        type: 'app',
        description: 'Overzicht van vrije padelbanen. Achter een toegangscode.',
      },
      {
        id: 's4-ev-5',
        title: 'Potje Padel: statuspagina',
        url: 'https://potjepadel.vercel.app/status',
        type: 'app',
        description: 'Statuspagina van de app.',
      },
      {
        id: 's4-ev-6',
        title: 'GitHub: Potje Padel',
        url: 'https://github.com/Bjornmocking/potje-padel',
        private: true,
        type: 'code',
        description: 'Broncode van Potje Padel. Privé repository.',
      },
    ],
    demonstratedOutcomes: ['LU2', 'LU4', 'LU5'],
    outcomeNotes: {
      LU2: 'Ik bouwde een werkend dashboard dat Whoop, Google en Trading 212 koppelt en met de Claude API twee functies met AI uitvoert.',
    },
    assessmentNote:
      'Beoordeeld door Gert op de Show & Grow van 4 november: LU2, LU4 en LU5 voldoende.',
    reflection: {
      learned:
        'Ik leerde dat ik zelf moet testen, ook op mijn iPhone, want de AI meldde meerdere keren dat iets klaar was. Ook leerde ik dat data die online staat niet automatisch gebruikt mag worden.',
      keep: 'Zelf testen en om bewijs vragen, en bewust kiezen welke data naar een AI-model gaat.',
      change: 'Volgende keer wil ik aan het begin van de sprint een story voor LU2 plannen.',
    },
  },
  {
    id: 5,
    number: 5,
    title: 'Sprint 5: Zoeklijst-app voor een bedrijfsmakelaar en slimmer omgaan met tokens',
    period: '4 t/m 18 november 2026',
    theme: 'Een zoeklijst-app voor een bedrijfsmakelaar in Utrecht, en onderzoek naar hoe ik tokens bespaar zonder dat de kwaliteit omlaag gaat.',
    summary:
      'In sprint 5 maakte ik een zoeklijst-app voor een bedrijfsmakelaar in Utrecht, die de makelaar en zijn collega nu gebruiken. Ik breidde ook mijn persoonlijke dashboard uit. Daarnaast onderzocht ik hoe ik minder tokens gebruik: mijn Opus-aandeel daalde van 96% naar 57%.',
    reflection: {
      learned: "Door bewust lichtere modellen te gebruiken daalde mijn Opus-aandeel van 96% naar 57%.",
      keep: "Bouwen voor een echte klant, dat gaf de meeste energie.",
      change: "Volgende keer wil ik de belvragentest en de biastest eerder inplannen.",
    },
    stories: [
      {
        id: 's5-story-1',
        anchor: 'zoeklijst-app',
        type: 'user',
        title: 'Zoeklijst-app voor een bedrijfsmakelaar',
        outcomes: ['LU2', 'LU4'],
        outcomesPrefix: 'Past bij',
        summary:
          'Als makelaar bij een bedrijfsmakelaar in Utrecht, wil ik bij een vrijgekomen pand direct zien welke zoekende bedrijven erbij passen, met een matchscore, zodat ik sneller de juiste klant bel en geen kansen op de zoeklijst mis.\n\nStatus: testfase. De makelaar en zijn collega testen deze week, hun feedback verwerk ik in sprint 6.',
        screenshotPlaceholder: 'Screenshots volgen. Ik lever ze later aan, met verzonnen data.',
        details:
          'Probleem: de zoeklijst in Excel, het CRM en Mailchimp liepen door elkaar.\n\nWat er staat:\n• Een app met zoekers en panden en een matchscore van 0 tot 100.\n• Bestemming is een harde eis. Daarna tellen oppervlakte, budget en gebied mee, met een marge per kenmerk.\n• De lijst staat op kansscore: de matchscore keer een factor voor hoe recent er contact was.\n• Een zoekformulier waarin klanten zelf hun wensen invullen. De makelaar beoordeelt het eerst.\n• Een overzicht van nieuwe zoekers die nog in Mailchimp moeten.\n• Een klantkaart met status en contactmomenten.\n• Inloggen per gebruiker.\n\nTechniek, in één zin:\n• Next.js: het framework waarmee de app als website is gebouwd.\n• Vercel: de dienst die de app online zet.\n• Supabase (Postgres) in een EU-regio (Frankfurt): de database en het inloggen, met de gegevens in Frankfurt.\n• Row Level Security (RLS): een regel in de database waardoor een gebruiker alleen de gegevens van het eigen kantoor ziet, aan op alle tabellen.\n• Database-functies (RPC): kleine functies in de database die het openbare formulier aanroept, zodat dat formulier niet zelf in de tabellen schrijft.\n• PLAN.md: het plan waarop Claude Code de app in fases bouwde.\n\nHoe: ik deed de intake met de makelaar via een vriend die er werkt. De matchregels hebben we samen afgestemd, daarna is de app gebouwd. Claude Code schreef de code, ik was opdrachtgever, product owner en tester.\n\nVervolg:\n• De AVG afwegingen heb ik in sprint 6 uitgezocht: verwerkersovereenkomst, bewaartermijn, Mailchimp en welke data met AI in aanraking komt.\n\nDe klant blijft anoniem en er staan geen echte klantgegevens op deze site.',
      },
      {
        id: 's5-story-2',
        anchor: 'tokens',
        type: 'learning',
        title: 'Slimmer omgaan met tokens',
        outcomes: ['LU5', 'LU4'],
        outcomesPrefix: 'Past bij',
        summary:
          'Als student die dagelijks met Claude en Claude Code bouwt, wil ik onderzoeken en uitproberen hoe ik tokens bespaar zonder dat de kwaliteit omlaag gaat. Zo kan ik binnen mijn limieten meer bouwen. Ook kies ik dan per taak bewust welk model en welke werkwijze past.\n\nEerste resultaat: Opus ging van 96% naar 57% van mijn tokens.',
        details:
          'Wat ik deed: eerst uitgezocht wat technisch echt kan.\n\nIn Claude chat:\n• Een vaste voorkeur dat Claude waarschuwt bij een lange chat en meteen een overdracht schrijft.\n• Claude meldt wanneer Sonnet of Haiku volstaat.\n• Simpele deeltaken laat Claude doen door lichtere modellen.\n\nIn Claude Code:\n• Een globale CLAUDE.md met mijn voorkeuren.\n• Een /handoff commando voor een overdracht.\n• De modelinstelling opusplan: Opus plant, Sonnet voert uit.\n\nIk heb gemeten met ccusage.\n\nResultaat (ccusage, geschat tegen API-prijzen), 20 oktober tot 10 november (15 dagen) tegenover 11 tot 16 november (4 actieve dagen):\n• Opus: 96% naar 57% van mijn tokens (op 16 november 21%).\n• Sonnet: 4% naar 38%.\n• Haiku: 0% naar 2%.\n• Fable: 0% naar 4%.\n• Tokens per actieve dag: 97 naar 70 miljoen.\n• Geschatte kosten per actieve dag: $33,47 naar $23,68.\n• Kosten per miljoen tokens: gelijk ($0,34), doordat op 16 november een dag met het duurdere Fable model bijkwam. Zonder die dag ongeveer 6% lager, ruim 5 dollar over vier dagen.\n\nZo lees je de cijfers:\n• De periode na de verandering telt vier actieve dagen.\n• Sonnet en Haiku kwamen al eerder voor, dus er is geen schone nulmeting.\n• De kosten zijn schattingen tegen API-prijzen.\n• De waarschuwing in Claude chat is niet te meten.\n\nConclusie: de winst zit vooral in gedrag. Ik herhaal de meting over een paar weken.',
        chart: {
          title: 'Aandeel per model in mijn tokens',
          caption:
            'Bron: ccusage, geschat tegen API-prijzen. Voor: 20 oktober tot 10 november (15 dagen). Na: 11 tot 16 november (4 actieve dagen). Percentages zijn afgerond, daarom telt Na op tot 101%.',
          beforeLabel: 'Voor (20 okt tot 10 nov)',
          afterLabel: 'Na (11 tot 16 nov)',
          rows: [
            { label: 'Opus', before: 96, after: 57 },
            { label: 'Sonnet', before: 4, after: 38 },
            { label: 'Haiku', before: 0, after: 2 },
            { label: 'Fable', before: 0, after: 4 },
          ],
        },
      },
      {
        id: 's5-story-3',
        anchor: 'dashboard',
        type: 'user',
        title: 'Persoonlijk dashboard uitgebreid',
        summary:
          'Als gebruiker van mijn eigen dashboard, wil ik mijn geld, training, school en taken op één plek zien. Ook wil ik elke dag een briefing met een dagbedrag krijgen. Zo weet ik snel wat ik vandaag kan uitgeven en moet doen. En ik heb minder losse apps nodig.',
        details:
          'Acceptatiecriteria:\n1. Tab Geld uitgebreid met een maandoverzicht (Kas en Budget), vaste lasten, uitschieters, een stortadvies met opbouw en een aparte categorie voor contant geld.\n2. Gym en planning verbeterd: kaarten en volgorde slepen, verhoging in verhouding, totaalgewicht met het gewicht per kant, en niet afgevinkte sets blijven bewaard na herladen, ook offline.\n3. Nieuwe tabs voor school, taken en een zondagroutine, naast de bestaande tabs.\n4. Tab Vandaag met een briefingkaart met dagbedrag: als het salaris nog niet binnen is geldt de mediaan van de laatste vier salarissen, de reservering voor beleggen gaat eraf en een uitklap toont hoe het bedrag is berekend.\n5. Bewust opgeschoond: de Agenda-tab en de Whoop-pagina staan niet meer in de navigatie.\n\nKwaliteitscriteria:\n1. Elk bedrag is uitlegbaar: stortadvies en dagbedrag hebben een uitklapbare berekening, zodat ik zie waarom een getal zo is.\n2. Per onderdeel een eigen testset, onder andere geld, bank, chat, taken, school, training en zondag.\n3. Elke wijziging eerst op een eigen branch met een preview, daarna pas naar main.\n4. Ik ben zelf opdrachtgever en gebruiker en de app staat achter login.\n\nDe app staat achter login en de repository is privé. Er staan daarom geen schermafbeeldingen op deze site.',
      },
    ],
    evidenceLinks: [
      {
        id: 's5-ev-4',
        title: 'Live: bjorn-dashboard',
        url: 'https://bjorn-dashboard.vercel.app',
        type: 'app',
        description: 'Persoonlijk dashboard. Achter login, dus alleen voor mij te openen.',
      },
      {
        id: 's5-ev-5',
        title: 'GitHub: bjorn-dashboard',
        url: 'https://github.com/Bjornmocking/bjorn-dashboard',
        private: true,
        type: 'code',
        description: 'Broncode van het dashboard. Privé repository.',
      },
      {
        id: 's5-ev-3',
        title: 'Zoeklijst-app: de zoeklijst van vandaag',
        accessNote: 'Live bij de klant, achter login',
        type: 'app',
        description: 'De zoeklijst in de app, voor de makelaar.',
      },
      {
        id: 's5-ev-1',
        title: 'Slimmer omgaan met tokens: wat ik deed en wat het opleverde',
        url: 'https://claude.ai/artifact/XL6Auz9c9yPhv1Fx7bfR14',
        type: 'document',
        description: 'Het verslag bij de learning story over tokens.',
      },
    ],
    demonstratedOutcomes: ['LU2', 'LU4', 'LU5'],
    adjustment: {
      title: 'Bijgestuurd',
      text: 'Ik gaf voorrang aan de zoeklijst-app voor een echte klant. De onboarding-assistent voor JustLease heb ik bewust geparkeerd.',
      outcomes: ['LU5'],
    },
    feedback: [
      {
        date: '18-11-2026',
        from: 'Docent (Gert), Show & Grow sprint 5',
        comment:
          'LU2: Persoonlijk dashboard verder uitgebreid en zoeklijst app voor een bedrijfsmakelaar gemaakt met CRM functionaliteit. Indrukwekkend wat ik voor de makelaar heb gemaakt, met straten erin en een belapp erop. Beoordeling: voldoende.',
        parts: [
          { outcome: 'LU2', text: "LU2: Persoonlijk dashboard verder uitgebreid en zoeklijst app voor een bedrijfsmakelaar gemaakt met CRM functionaliteit. Indrukwekkend wat ik voor de makelaar heb gemaakt, met straten erin en een belapp erop. Beoordeling: voldoende." },
        ],
        action: 'Ik verwerk de feedback van de makelaar uit de testfase en ga de app verder uitbouwen.',
      },
      {
        date: '18-11-2026',
        from: 'Docent (Gert), Show & Grow sprint 5',
        comment:
          'LU4: Goed geleerd hoe ik beter met tokens omga en mooie resultaten laten zien. Veel nieuwe oplossingen gevonden en gemaakt, met diep gebruik van de mogelijkheden van Claude. Beoordeling: voldoende.',
        parts: [
          { outcome: 'LU4', text: "LU4: Goed geleerd hoe ik beter met tokens omga en mooie resultaten laten zien. Veel nieuwe oplossingen gevonden en gemaakt, met diep gebruik van de mogelijkheden van Claude. Beoordeling: voldoende." },
        ],
        action: 'Ik herhaal de tokenmeting over een paar weken om te zien of het effect blijft staan.',
      },
      {
        date: '18-11-2026',
        from: 'Docent (Gert), Show & Grow sprint 5',
        comment:
          'LU5: Waanzinnig hoge productiviteit. Beoordeling: voldoende.',
        parts: [
          { outcome: 'LU5', text: "LU5: Waanzinnig hoge productiviteit. Beoordeling: voldoende." },
        ],
        action: 'Ik houd deze werkwijze vast en kijk in sprint 6 naar mijn volgende leerdoelen.',
      },
    ],
  },
  {
    id: 6,
    number: 6,
    title: 'Sprint 6: AVG en klantgegevens, AI in mijn werk en een demo van de zoeklijst-app',
    period: '19 november t/m 2 december 2026',
    theme: 'Uitzoeken wat de AVG vraagt voordat er echte klantgegevens in de zoeklijst-app komen, onderzoek naar wat AI betekent voor mijn werk als accountmanager in private lease, en een demo van de app.',
    summary:
      'In sprint 6 deed ik twee onderzoeken: naar de AVG bij de zoeklijst-app en naar wat AI betekent voor mijn werk als accountmanager in private lease. Ik bereidde ook een demo van de zoeklijst-app voor. Er staan alleen testgegevens in. Echte klantgegevens komen er na akkoord van de opdrachtgever en na de maatregelen uit het AVG onderzoek.',
    stories: [
      {
        id: 's6-story-1',
        anchor: 'zoeklijst-demo',
        type: 'user',
        title: 'Zoeklijst-app: demo voor de Show & Grow',
        summary:
          'Als makelaar bij een bedrijfsmakelaar in Utrecht, wil ik de zoeklijst-app kunnen gebruiken om bij elk vrijgekomen pand direct de juiste zoeker te bellen, zodat ik niet meer met losse lijsten werk.\n\nStatus: de app wordt getest met testgegevens. Deze sprint heb ik de demogegevens actueel gemaakt en een demo van vijf minuten voorbereid.',
        details:
          'Ik noem de app nu een soort CRM systeem, want je ziet waar de leads binnenkomen en waar ze zijn.\n\nWat ik deze sprint deed:\n• De demogegevens in de app actueel gemaakt, zodat taken, leads en matchlijsten kloppen op de dag van de Show & Grow.\n• Een demo van vijf minuten voorbereid: het probleem, de lijst van vandaag, de matchlijst bij een vrijgekomen pand met een WhatsApp bericht, bellen, nieuwe leads via een QR code en het zoekformulier, en de export voor Mailchimp.\n• In de demo opgenomen wat er nog komt: echte klantgegevens pas na akkoord van de opdrachtgever en na de maatregelen uit het AVG onderzoek.\n\nVerder:\n• De leadbronnen en de export voor Mailchimp bouwde ik in sprint 5.\n• Er staan alleen testgegevens in.\n• Rijbeveiliging (RLS) staat aan op alle 26 tabellen en de database staat in Frankfurt.\n\nDe app staat achter login.',
      },
      {
        id: 's6-story-2',
        anchor: 'avg',
        type: 'research',
        title: 'AVG en AI bij een zoeklijst-app met klantgegevens',
        outcomes: ['LU3'],
        outcomesPrefix: 'Past bij',
        summary:
          'Als bouwer van de zoeklijst-app voor een bedrijfsmakelaar, wil ik onderzoeken wat de AVG vraagt zodra er echte klantgegevens in de app staan. Ook wil ik weten wat dat betekent voor het gebruik van AI. Zo kan ik de opdrachtgever onderbouwd adviseren. En ik weet welke maatregelen nodig zijn voordat ik live ga.\n\nClaude zocht de bronnen en vatte ze samen, de conclusies zijn van mij. Ik ben geen jurist.',
        details:
          'Bronnen: de Autoriteit Persoonsgegevens, de Autoriteit Consument en Markt en de documentatie van Supabase, Vercel en Mailchimp. Claude zocht de bronnen en vatte ze samen, de conclusies zijn van mij. Ik ben geen jurist.\n\nMijn conclusies:\n• Rollen: de opdrachtgever is verwerkingsverantwoordelijke, ik ben verwerker. Daarvoor is een verwerkersovereenkomst nodig.\n• Mailchimp: de opdrachtgever mag alleen mensen mailen die zich hebben aangemeld voor de nieuwsbrief en die al iets met het bedrijf te maken hebben.\n• Bewaartermijn: de AVG noemt geen vaste termijn. Mijn voorstel om te bespreken: na 12 maanden zonder contact vragen of iemand nog zoekt, na 24 maanden zonder contact verwijderen.\n• AI en klantgegevens: alles wat ik naar Claude stuur gaat naar Anthropic, daarom komt er nooit klantdata in een Claude chat. In de database zijn geen AI functies gevonden.\n• Eerlijkheid van de matchscore: de score wordt lager naarmate iemand langer niet gesproken is, waardoor wie weinig gebeld wordt misschien nog minder gebeld wordt. Een puntentelling is misschien eerlijker en makkelijker uit te leggen aan de makelaar.\n• Nulmeting Supabase (30 november): rijbeveiliging aan op alle 26 tabellen en de database staat in Frankfurt. Aandachtspunten: niemand gebruikt tweestapsverificatie, de controle op gelekte wachtwoorden staat uit (alleen beschikbaar vanaf Supabase Pro), het gratis abonnement heeft geen automatische back ups en de link naar de privacyverklaring is nog een voorbeeldadres.\n\nStappenplan: eerst regelt de opdrachtgever een verwerkersovereenkomst, een privacyverklaring, bewaartermijnen en de grondslag per contact in Mailchimp. Daarna regel ik mijn kant: een apart schoon project zonder demofuncties, eigen accounts met tweestapsverificatie, de bewaartermijn automatisch laten uitvoeren en betaalde abonnementen voor Supabase en Vercel. De maatregelen voer ik door voordat er echte klantgegevens in de app staan.\n\nEen jurist moet de grondslag voor het zoekprofiel en voor de mailing bekijken. Ook moet die bekijken of een zoeker die nooit iets heeft afgenomen onder de klantuitzondering valt. Daarnaast gaat het om de tekst van de verwerkersovereenkomst en de privacyverklaring, en om de bewaartermijnen. De laatste vraag is of Anthropic als subverwerker genoemd moet worden.',
      },
      {
        id: 's6-story-3',
        anchor: 'ai-in-mijn-werk',
        type: 'research',
        title: 'AI in het werk van een accountmanager in private lease',
        outcomes: ['LU1'],
        outcomesPrefix: 'Past bij',
        summary:
          'Als accountmanager in private lease voor particulieren, wil ik onderzoeken hoe AI mijn werk de komende jaren verandert, zodat ik weet welke AI en digitale vaardigheden ik nodig heb om mijn rol te behouden en te laten groeien.\n\nClaude zocht de bronnen en vatte ze samen. De ervaring en de conclusie zijn van mij.',
        details:
          'Onderzoeksvraag: hoe verandert AI de komende jaren het werk van een accountmanager in private lease voor particulieren in Nederland, en welke AI en digitale vaardigheden zijn daarvoor nodig? Ik koos alleen private lease, omdat ik daar werk.\n\nAanpak: acht bronnen, waaronder VNA, AFM en UWV, met per bron waarvoor ik hem gebruik en wat de beperking is. Daarnaast twee losse gesprekken met twee collega accountmanagers bij JustLease. Claude zocht de bronnen en vatte de bevindingen samen. Ik heb de bronnen gelezen en mijn ervaring en conclusie in mijn eigen woorden ingesproken.\n\nWat mijn collega\'s vertelden: zij gebruiken alleen My Companion, de interne AI van JustLease, vooral voor mails en klantvragen. ChatGPT en Claude zijn geblokkeerd op de werklaptops.\n\nWat ik zelf merk: klanten gebruiken AI vaker voor het type auto en een paar klanten ook voor de leasevorm. My Companion geeft bij opties per uitvoering vaak onduidelijke antwoorden.\n\nMijn conclusie:\n• Simpele vragen over de voorwaarden gaan straks naar een chatbot. Ik houd dan vooral salesgesprekken over, wat ik leukere gesprekken vind.\n• Een bedreiging, mijn eigen inschatting en geen bron: minder belletjes betekent minder personeel nodig, en parttimers zoals ik gaan er dan eerder uit.\n• Een vaardigheid die ik al heb: sales, en een klant overtuigen door in te spelen op emoties, wat een AI minder goed kan.\n• Drie vaardigheden die ik ga ontwikkelen: beter vragen stellen aan AI, AI antwoorden controleren voordat ik ze naar een klant stuur, en uitleggen wat een klant bedoelt die met een ChatGPT advies binnenkomt.\n\nHoe ik de bronnen lees: de cijfers gaan vaak over autokeuze of financiële diensten in het algemeen. Het cijfer dat 6 op de 10 consumenten AI verwachten te gebruiken bij hun autokeuze komt uit een advertorial en is geen meting bij private lease.',
      },
    ],
    evidenceLinks: [
      {
        id: 's6-ev-1',
        title: 'Document: AVG en AI bij de zoeklijst-app',
        url: 'https://claude.ai/artifact/DiPgJqGftsn321iT3DE9Wr',
        type: 'document',
        description: 'Het onderzoeksverslag bij story 2.',
      },
      {
        id: 's6-ev-2',
        title: 'AI en het werk van een accountmanager in private lease',
        url: 'https://claude.ai/artifact/KmZVHex188e5HgkYxPHJzT',
        type: 'document',
        description: 'Het onderzoeksverslag bij story 3.',
      },
      {
        id: 's6-ev-4',
        title: 'Zoeklijst-app: de zoeklijst van vandaag',
        accessNote: 'Live bij de klant, achter login',
        type: 'app',
        description: 'De zoeklijst in de app, voor de makelaar.',
      },
    ],
    demonstratedOutcomes: ['LU1', 'LU3', 'LU5'],
    adjustment: {
      title: 'Zelf bijgestuurd',
      text: 'Ik wil eerst akkoord van de opdrachtgever voordat ik de zoeklijst-app uitbreid en echte gegevens gebruik. Ik hield mijn onderzoek naar AI en mijn eigen werk klein, met alleen private lease, en rondde LU1 daardoor nu al af in plaats van later.',
      outcomes: ['LU5'],
    },
    outcomeNotes: {
      LU1: 'Ik heb onderzocht hoe AI de komende jaren mijn werk als accountmanager in private lease verandert. Claude zocht de bronnen en vatte ze samen. Ik las acht bronnen en sprak twee collega accountmanagers.\n\nMijn conclusie: simpele vragen over de voorwaarden gaan straks naar een chatbot en ik houd vooral salesgesprekken over. Een bedreiging is dat er minder personeel nodig is en dat parttimers, zoals ik, er eerder uit gaan. Ik ben goed in sales en kan inspelen op emoties, en dat kan een AI minder goed. Drie vaardigheden ga ik ontwikkelen: beter vragen stellen aan AI, AI antwoorden controleren voordat ik ze naar een klant stuur, en uitleggen wat een klant bedoelt die met een ChatGPT advies binnenkomt.',
      LU3: 'Ik heb onderzocht wat de AVG vraagt zodra er echte klantgegevens in de app van de makelaar staan en wat dat betekent voor AI. Claude zocht de bronnen en vatte ze samen, de conclusies zijn van mij. De makelaar is de verwerkingsverantwoordelijke en ik ben de verwerker, dus er moet een verwerkersovereenkomst komen. Mijn voorstel is om na 12 maanden zonder contact te vragen of iemand nog zoekt en na 24 maanden te verwijderen.\n\nIk keek ook naar bias. De matchscore wordt lager naarmate iemand langer niet gesproken is, waardoor wie weinig gebeld wordt misschien nog minder gebeld wordt. Tweestapsverificatie voeg ik toe zodra er echte data gebruikt wordt. Ik ben geen jurist, dus een aantal punten laat ik juridisch toetsen. In de app staan nu alleen testgegevens.',
      LU5: 'Ik ben trots dat ik contact heb gezocht met de makelaar, een bedrijfsmakelaar die verder van mij af staat dan het bedrijf waar ik zelf werk. Dat contact legde ik in sprint 5. Zij gebruiken mijn product nu in een testfase, met testgegevens. Het is een soort CRM systeem geworden. Deze week hoor ik hoe zij het vinden.\n\nDeze sprint maakte ik zelf de keuzes. Ik deed een AVG onderzoek voordat ik live ga. De zoeklijst breid ik pas uit, en echte gegevens gebruik ik pas, als de makelaar akkoord geeft. Mijn AI onderzoek maakte ik kleiner. LU1 rondde ik nu af in plaats van later.',
    },
    assessmentNote:
      'Beoordeeld door Gert op 2 december: LU1, LU3 en LU5 voldoende.',
    feedback: [
      {
        date: '02-12-2026',
        from: 'Docent (Gert), Show & Grow sprint 6',
        comment:
          'LU1: Dieper onderzoek en interviews gedaan naar impact AI. Beoordeling: voldoende. LU3: Laat zien wat de AVG betekent voor de oplossing en dat 2fa nodig is. Ook goed uitgelegd dat persoonsdata verwijderd moet worden. Beoordeling: voldoende.',
        parts: [
          { outcome: 'LU1', text: "LU1: Dieper onderzoek en interviews gedaan naar impact AI. Beoordeling: voldoende." },
          { outcome: 'LU3', text: "LU3: Laat zien wat de AVG betekent voor de oplossing en dat 2fa nodig is. Ook goed uitgelegd dat persoonsdata verwijderd moet worden. Beoordeling: voldoende." },
        ],
        action: 'Ik voer de AVG maatregelen door, zoals tweestapsverificatie en de automatische bewaartermijn, voordat er echte klantgegevens in de app komen.',
      },
      {
        date: '02-12-2026',
        from: 'Docent (Gert), Show & Grow sprint 6',
        comment:
          'LU5: Goed dat je na het bouwen nu bent gaan kijken naar AVG en opnieuw naar impact AI op je beroep. Laat steeds weer zien een goed plan voor nieuwe learnings op te pakken en te realiseren. Beoordeling: voldoende. Mondeling: goed op weg naar Boven niveau, en volgende sprint kan ik naar security kijken met een learning story.',
        parts: [
          { outcome: 'LU5', text: "LU5: Goed dat je na het bouwen nu bent gaan kijken naar AVG en opnieuw naar impact AI op je beroep. Laat steeds weer zien een goed plan voor nieuwe learnings op te pakken en te realiseren. Beoordeling: voldoende. Mondeling: goed op weg naar Boven niveau, en volgende sprint kan ik naar security kijken met een learning story." },
        ],
        action: 'Volgende sprint kijk ik naar security en doe ik daar een learning story over.',
      },
    ],
    reflection: {
      learned:
        'Ik heb geleerd hoe je omgaat met klantdata. Dat was aan het begin van deze sprint mijn grootste vraag en dat heb ik uitgezocht. Verder heb ik onderzoek gedaan naar welke impact AI krijgt op mijn beroep: wat de saleskant in de private leasebranche met AI te maken krijgt, hoe ze ermee om kunnen gaan en hoe ik ermee om kan gaan.',
      keep: 'In deze sprint behoud ik wat ik met klantdata doe: hoe ik die op een veilige manier ga verzamelen, bewaren en gebruiken.',
      change:
        'Volgende keer wil ik het contact met de opdrachtgever anders aanpakken. Het is daar op dit moment druk. Ik wil goede feedback krijgen zonder hen te veel tot last te zijn, en ik wil op tijd reactie hebben op alles.',
    },
  },
  {
    id: 7,
    number: 7,
    title: 'Sprint 7: Live met echte klantgegevens',
    period: '1 t/m 15 december 2026',
    theme: 'De zoeklijst app voor een bedrijfsmakelaar in Utrecht live zetten met echte gegevens, goed beveiligen en de proefmaand zelf sturen.',
    summary:
      'Deze sprint heb ik de zoeklijst app bij een bedrijfsmakelaar in Utrecht live gezet met echte gegevens, geleerd hoe ik die beveilig en de afspraken over de proefmaand zelf gestuurd.',
    stories: [
      {
        id: 's7-story-1',
        type: 'user',
        title: 'Live met echte klantgegevens',
        summary:
          'Als bouwer van de zoeklijst app wil ik de app live zetten bij een bedrijfsmakelaar in Utrecht met echte gegevens, zodat de medewerkers hem in de proefmaand gebruiken in plaats van hun Excel lijst.',
        details:
          'Acceptatiecriteria:\n1. De zoekers uit hun Excel lijst staan in de app, nadat de makelaar akkoord gaf op de verwerkersovereenkomst\n2. De medewerkers hebben een eigen login en zijn de app gaan gebruiken\n3. Hun feedback is verwerkt: korte huur, straten uitsluiten of juist kiezen, een Te doen lijst en automatisch verversen\n\nKwaliteitscriteria:\n1. Elke wijziging staat als deploy in Vercel, alleen getoond wat live staat\n2. Geen echte klantgegevens getoond in de demo',
      },
      {
        id: 's7-story-2',
        type: 'learning',
        title: 'Security leren voor echte klantdata',
        summary:
          'Als bouwer van een app met echte klantgegevens wil ik leren hoe ik die beveilig, zodat ik weet wat ik moet regelen voordat de makelaar ermee werkt.',
        details:
          'Acceptatiecriteria:\n1. Maatregelen doorgevoerd die in Supabase en Vercel te zien zijn: rollen, het loggen van exports, een inlogbeperking, bot controle op het openbare formulier, mails achter een schakelaar en echte data vergrendeld tegen de demo reset\n2. De beveiligingscheck van Supabase doorlopen, met per punt de uitkomst\n3. Een eigen lijst gemaakt van wat geregeld is\n\nKwaliteitscriteria:\n1. Per maatregel genoteerd wat het beschermt\n2. Ook 2FA, de automatische bewaartermijn en de controle op gelekte wachtwoorden staan in de lijst\n3. Geen claim dat de app veilig is, alleen wat er geregeld is',
      },
      {
        id: 's7-story-3',
        type: 'user',
        title: 'De proefmaand zelf sturen',
        summary:
          'Als zelfstandig bouwer wil ik de proefmaand en de afspraken met de makelaar zelf sturen, zodat ze de app betrouwbaar gebruiken en ik weet wat het mij kost.',
        details:
          'Acceptatiecriteria:\n1. Gesprek met de makelaar gevoerd en een proefmaand afgesproken\n2. Verwerkersovereenkomst afgesloten\n3. Kosten laag gehouden: gratis plannen tijdens de proefmaand, Supabase Pro en Vercel Pro na de proefmaand\n4. Een prijsplan opgesteld als voorstel\n\nKwaliteitscriteria:\n1. Per keuze een reden genoteerd: kosten en risico\n2. Het prijsplan is een voorstel voor de makelaar',
      },
    ],
    evidenceLinks: [
      {
        id: 's7-ev-1',
        title: 'Document: Beveiliging van de zoeklijst app',
        url: 'https://claude.ai/artifact/QHkPqRrBqSScfeasXTEapP',
        type: 'document',
      },
      {
        id: 's7-ev-2',
        title: 'Document: Hoeveel klanten passen in één Supabase project',
        url: 'https://claude.ai/artifact/F2r8tQVjnbhytQy3gejAFf',
        type: 'document',
      },
    ],
    demonstratedOutcomes: ['LU2', 'LU3', 'LU4', 'LU5'],
    submittedOutcomes: ['LU2', 'LU3', 'LU4', 'LU5'],
    assessmentNote: 'Beoordeeld door Gert op 16 december: LU2, LU3, LU4 en LU5 voldoende.',
    feedback: [
      {
        date: '09-12-2026 en 14-12-2026',
        from: 'Bedrijfsmakelaar in Utrecht, gesprek en eerste gebruik',
        comment:
          'Enthousiast over de app, er komt een proefmaand met echte gegevens. Wensen: licht en donker modus, makelaarstaal in de teksten en één QR code voor alle borden. Na het eerste gebruik: straten kunnen uitsluiten bij locatie en een optie voor korte huur, zoals een pop-up store. 2FA vinden ze niet nodig, inloggen moet snel blijven.',
        action: 'De kleine wensen die nu al in versie 1 kunnen, pak ik op. Een deel heb ik al verwerkt, zoals straten uitsluiten bij locatie en de optie voor korte huur. De rest doe ik deze week. Grotere wensen, zoals een AI chatbot, komen na de proefmaand in versie 2.',
      },
      {
        date: '16-12-2026',
        from: 'Docent (Gert), Show & Grow sprint 7',
        comment:
          'LU2: Makelaars app is live, nu met echte data. Functionaliteit verder verbeterd. Beoordeling: voldoende. LU3: Echt de diepte in gegaan, benodigd voor de makelaars app. Ook goed gekeken naar security. Beoordeling: voldoende. LU4: Cloudflare Turnstile voor security en dieper gebruik van bestaande tools. Beoordeling: voldoende. LU5: Weer hele mooie voortgang gemaakt en wat gaaf dat je product in productie is gegaan. Beoordeling: voldoende.',
        parts: [
          { outcome: 'LU2', text: "LU2: Makelaars app is live, nu met echte data. Functionaliteit verder verbeterd. Beoordeling: voldoende." },
          { outcome: 'LU3', text: "LU3: Echt de diepte in gegaan, benodigd voor de makelaars app. Ook goed gekeken naar security. Beoordeling: voldoende." },
          { outcome: 'LU4', text: "LU4: Cloudflare Turnstile voor security en dieper gebruik van bestaande tools. Beoordeling: voldoende." },
          { outcome: 'LU5', text: "LU5: Weer hele mooie voortgang gemaakt en wat gaaf dat je product in productie is gegaan. Beoordeling: voldoende." },
        ],
        action: '',
      },
    ],
    outcomeNotes: {
      LU2: 'Ik heb de demoversie van de zoeklijst app vervangen door echte klantgegevens van de makelaar. Die heb ik veilig bewaard in een aparte map op mijn laptop, zodat ze niet door een taalmodel gaan. Ik heb accounts gemaakt voor de medewerkers, met een wachtwoord van minimaal twaalf tekens. De makelaar vond de app mooi en ging er meteen mee aan de slag. Op de eerste dag hadden al klanten het zoekformulier ingevuld. Ik paste een paar woorden aan hun vakjargon aan, want ik zit zelf niet in het vak.',
      LU3: 'Voordat de echte gegevens in de app kwamen, heb ik een verwerkersovereenkomst opgesteld en met de makelaar afgesloten. Zij zijn de verwerkingsverantwoordelijke en ik ben de verwerker. In de privacyverklaring staat dat zoekers op elk moment kunnen vragen om hun gegevens te wissen, en dat doen we dan. Vorige sprint stelde ik tweestapsverificatie en een automatische bewaartermijn voor. De makelaar wil tweestapsverificatie niet, omdat inloggen dan te lang duurt, en vindt de bewaartermijn nu niet nodig. Zij bepalen dat, want ik werk voor hen.',
      LU4: 'Ik gebruik Supabase om mijn gegevens te verzamelen en op te slaan. De klantgegevens uit hun Excel heb ik niet in een AI model gezet, maar los in een map op mijn laptop bewaard, waar Supabase de data vandaan haalt. Medewerkers loggen in met een wachtwoord van minimaal twaalf tekens. Via Cloudflare heb ik een bot controle op het zoekformulier gezet, zodat bots het niet kunnen volspammen. Over tweestapsverificatie en de automatische bewaartermijn heeft de makelaar gekozen, zie LU3.',
      LU5: 'De makelaar is mijn eerste klant. Ik wilde niet meteen een groot bedrag vragen voor de overname van de app. Ik blijf hem daarom zelf hosten, zodat ik maandelijks inkomsten heb en dingen kan aanpassen als zij dat willen. Ik koos voor een proefmaand, zodat ze zien wat de app toevoegt aan hun dagelijkse werk en na een maand kunnen inschatten wat hij waard is. Ik denk dat ik zo maandelijks meer verdien dan als ik ze meteen in het diepe gooi.',
    },
    reflection: {
      learned:
        'Ik heb deze sprint geleerd hoe ik veilig omga met echte klantdata en hoe ik een demo app omzet in een werkende app met echte gegevens. Ook heb ik geleerd hoe ik inlogmogelijkheden maak voor de gebruikers van mijn app en hoe ik geld kan ontvangen voor iets wat ik zelf heb gemaakt. En hoe ik een schoolproject omzet in een business idee.',
      keep: 'In sprint 8 wil ik de proefmaand afronden en afspraken maken over het vervolg met de makelaar.',
      change:
        'Ik wil tijdens de proefmaand wekelijks contact hebben met de makelaar. De feedback van de week komt op zondagavond, ik werk er maandag aan en dinsdag staat het in de app. Ook na de proefmaand wil ik afspreken dat feedback binnen een week verwerkt is, behalve bij grote uitbreidingen.',
    },
  },
  {
    id: 8,
    number: 8,
    // TODO(owner): fill in sprint 8 (title, period, theme, summary and stories) once the sprint starts. It stays hidden until it has stories.
    title: 'Sprint 8',
    period: '',
    theme: '',
    summary: '',
    result: '',
    reflection: undefined,
    stories: [],
    evidenceLinks: [],
    demonstratedOutcomes: [],
  },
];
