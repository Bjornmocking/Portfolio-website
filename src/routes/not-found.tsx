import { Link } from 'react-router';
import { pageMeta } from '../lib/meta';

export const meta = () => pageMeta('Pagina niet gevonden', 'Deze pagina bestaat niet.');

export default function NotFound() {
  return (
    <div className="max-w-prose space-y-4">
      <h1 className="text-3xl font-semibold">Pagina niet gevonden</h1>
      <p className="text-muted">Deze pagina bestaat niet of is verplaatst.</p>
      <Link to="/" className="text-accent underline">
        Terug naar de homepage
      </Link>
    </div>
  );
}
