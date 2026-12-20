import { Button } from '../components/ui/Button';
import { ItemList, ListItem } from '../components/ui/ListItem';
import { SectionHeading } from '../components/ui/SectionHeading';
import { NAV_ITEMS } from '../components/SiteHeader';
import { pageMeta } from '../lib/meta';

export const meta = () => [
  ...pageMeta('Pagina niet gevonden', 'Deze pagina bestaat niet of is verplaatst.'),
  { name: 'robots', content: 'noindex' },
];

export default function NotFound() {
  return (
    <div>
      <SectionHeading as="h1" eyebrow="404" title="Pagina niet gevonden" />
      <p className="-mt-4 max-w-prose text-h3 text-muted">Deze pagina bestaat niet of is verplaatst.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/">Terug naar de homepage</Button>
        <Button to="/sprints" variant="secondary">
          Bekijk de sprints
        </Button>
      </div>
      <h2 className="mb-4 mt-16 text-h3 font-semibold text-text">Of ga naar een van deze pagina's</h2>
      <ItemList>
        {NAV_ITEMS.map((item) => (
          <ListItem key={item.to} to={item.to} title={item.label} />
        ))}
      </ItemList>
    </div>
  );
}
