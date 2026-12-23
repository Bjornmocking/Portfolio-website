/** Plain-language explanations, one sentence each. The only place for these texts. */
export interface GlossaryEntry {
  id: string;
  /** Name shown above the explanation. */
  term: string;
  /** Spellings that get the explanation in running text; whole words, capitals make no difference. Default: the term. */
  match?: string[];
  text: string;
}

export const GLOSSARY: GlossaryEntry[] = [
  { id: 'sprint', term: 'Sprint', match: ['sprint', 'sprints'], text: 'Een periode van een paar weken waarin ik aan een paar doelen werk en daarna laat zien wat af is.' },
  { id: 'leeruitkomst', term: 'Leeruitkomst (LU)', match: ['leeruitkomst', 'leeruitkomsten'], text: 'Iets wat ik aan het eind van de minor moet kunnen, met de korte naam LU.' },
  { id: 'show-grow', term: 'Show & Grow', text: 'Het moment waarop ik mijn werk van een sprint laat zien aan mijn docent.' },
  { id: 'user-story', term: 'User story', match: ['user story', 'user stories'], text: 'Een korte zin over wat iemand nodig heeft en waarom.' },
  { id: 'learning-story', term: 'Learning story', match: ['learning story', 'learning stories'], text: 'Een korte zin over wat ik wil leren en waarom.' },
  { id: 'research-story', term: 'Research story', match: ['research story', 'research stories'], text: 'Een korte zin over wat ik wil onderzoeken en waarom.' },
  { id: 'chatbot', term: 'Chatbot', match: ['chatbot', 'chatbots', 'klantchatbot', 'RAG-chatbot'], text: 'Een programma waaraan je vragen stelt en dat antwoord geeft in gewone taal.' },
  { id: 'rag', term: 'RAG', text: 'Een manier waarop een chatbot eerst in documenten zoekt en daarna pas antwoord geeft.' },
  { id: 'embeddings', term: 'Embeddings', text: 'Teksten omgezet in getallen, zodat een computer kan zoeken op betekenis.' },
  { id: 'vibe-coden', term: 'Vibe-coden', text: 'Een app bouwen door in gewone taal aan AI te vertellen wat je wilt.' },
  { id: 'prompt', term: 'Prompt', match: ['prompt', 'prompts', 'prompten'], text: 'De vraag of opdracht die je aan AI geeft.' },
  { id: 'tokens', term: 'Tokens', match: ['tokens', 'token'], text: 'De stukjes tekst waarmee wordt geteld hoeveel je een AI-model gebruikt.' },
  { id: 'supabase', term: 'Supabase', text: 'Een online dienst waarin een app zijn gegevens bewaart en mensen laat inloggen.' },
  { id: 'database', term: 'Database', match: ['database', 'vectordatabase'], text: 'Een plek waar een app zijn gegevens netjes geordend bewaart.' },
  { id: 'vercel', term: 'Vercel', text: 'De dienst die mijn websites en apps online zet.' },
  { id: 'github', term: 'GitHub', text: 'Een website waar je de code van een project bewaart.' },
  { id: 'repository', term: 'Repository', match: ['repository'], text: 'De map met alle code van een project.' },
  { id: 'nextjs', term: 'Next.js', text: 'Een bouwpakket om websites en apps mee te maken.' },
  { id: 'claude-code', term: 'Claude Code', text: 'Een AI-hulp die code voor mij schrijft en aanpast.' },
  { id: 'google-ai-studio', term: 'Google AI Studio', text: 'Een website van Google waar je met AI een app kunt maken.' },
  { id: 'gemini', term: 'Gemini', text: 'Een AI-model van Google dat teksten begrijpt en schrijft.' },
  { id: 'perplexity', term: 'Perplexity', text: 'Een zoekmachine die met AI antwoord geeft en de bronnen erbij zet.' },
  { id: 'make', term: 'Make.com', text: 'Een dienst die taken tussen verschillende apps automatisch uitvoert.' },
  { id: 'api', term: 'API', match: ['API', "API's"], text: "Een vaste manier waarop twee programma's gegevens met elkaar uitwisselen." },
  { id: 'mcp', term: 'MCP', text: "Een vaste manier om AI met andere programma's te verbinden." },
  { id: 'rls', term: 'Row Level Security', match: ['Row Level Security', 'rijbeveiliging'], text: 'Een regel in de database die bepaalt welke gegevens een gebruiker mag zien.' },
  { id: 'two-factor', term: 'Tweestapsverificatie (2FA)', match: ['tweestapsverificatie', '2FA'], text: 'Inloggen met een wachtwoord en daarna nog een tweede controle, zoals een code.' },
  { id: 'avg', term: 'AVG', text: 'De privacywet die regelt hoe je met gegevens van mensen omgaat.' },
  { id: 'verwerkersovereenkomst', term: 'Verwerkersovereenkomst', text: 'Een contract over hoe je omgaat met persoonsgegevens die van een ander bedrijf zijn.' },
  { id: 'bias', term: 'Bias', text: 'Een scheve uitkomst van een computer, waardoor sommige mensen minder kans krijgen.' },
  { id: 'crm', term: 'CRM', text: 'Een systeem waarin een bedrijf zijn klanten en contacten bijhoudt.' },
  { id: 'matchscore', term: 'Matchscore', text: 'Een cijfer van 0 tot 100 dat laat zien hoe goed een zoeker en een pand bij elkaar passen.' },
];

export const GLOSSARY_TEXT = {
  /** Spoken by screen readers after the word. */
  hint: 'uitleg',
};
