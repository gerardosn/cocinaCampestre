import { Facebook, Instagram, Twitter, UtensilsCrossed, MapPin, Phone, Clock } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center md:items-start">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <UtensilsCrossed className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">Cocina Campestre</span>
          </Link>
          <p className="text-center md:text-left text-sm max-w-xs">
            Disfruta de la auténtica comida de campo en un ambiente cálido y familiar.
          </p>
        </div>

        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold mb-4">Contacto y Horarios</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center justify-center md:justify-start gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Calle del Sabor, 1, 28001, Campo Real, España</span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <Phone className="w-4 h-4 text-primary" />
              <span>+34 123 456 789</span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>Mar-Dom: 12:00 - 23:00</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-center md:items-end">
          <h3 className="text-lg font-semibold mb-4">Síguenos</h3>
          <div className="flex space-x-4">
            <Link href="#" className="text-secondary-foreground hover:text-primary transition-colors">
              <Facebook className="w-6 h-6" />
              <span className="sr-only">Facebook</span>
            </Link>
            <Link href="#" className="text-secondary-foreground hover:text-primary transition-colors">
              <Instagram className="w-6 h-6" />
              <span className="sr-only">Instagram</span>
            </Link>
            <Link href="#" className="text-secondary-foreground hover:text-primary transition-colors">
              <Twitter className="w-6 h-6" />
              <span className="sr-only">Twitter</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="bg-muted text-muted-foreground py-4">
        <div className="container mx-auto text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Cocina Campestre. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
