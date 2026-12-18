import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-serif text-7xl font-bold text-olive/50">404</p>
      <h1 className="mt-2 font-serif text-3xl font-bold text-forest">This page has gone to seed</h1>
      <p className="mt-3 max-w-md text-ink/70">The page you are looking for does not exist or has moved.</p>
      <Link to="/" className="btn-forest mt-8"><Home className="h-4 w-4" /> Back to home</Link>
    </section>
  );
}
