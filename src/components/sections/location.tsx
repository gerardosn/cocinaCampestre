import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, MapPin, Phone } from "lucide-react";

export default function Location() {
  return (
    <section id="location" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Localización y Contacto</h2>
          <p className="text-muted-foreground mt-2 text-lg">
            Encuéntranos y ven a disfrutar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-3 rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12156.09355745124!2d-3.469956411504959!3d40.38634897936863!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd423f2f65a7f29b%3A0x8a92a5d3f2b3e4b3!2sRestaurante%20Asador%2C%20El%20Campesino!5e0!3m2!1ses!2ses!4v1678886400000"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de ubicación de Cocina Campestre"
            ></iframe>
          </div>
          <div className="md:col-span-2">
            <Card className="h-full shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-headline">Visítanos</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-6 text-foreground/90">
                  <li className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-primary mt-1 shrink-0" />
                    <div>
                      <h4 className="font-semibold">Dirección</h4>
                      <p>Calle del Sabor, 1, 28001, Campo Real, España</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-primary mt-1 shrink-0" />
                    <div>
                      <h4 className="font-semibold">Teléfono</h4>
                      <a href="tel:+34123456789" className="hover:text-primary transition-colors">+34 123 456 789</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-primary mt-1 shrink-0" />
                    <div>
                      <h4 className="font-semibold">Horario</h4>
                      <p>Martes a Domingo: 12:00 - 23:00</p>
                      <p className="text-sm text-muted-foreground">Lunes cerrado por descanso.</p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
