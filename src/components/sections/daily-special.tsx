import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

export default function DailySpecial() {
  const specialImage = PlaceHolderImages.find(img => img.id === 'daily-special');

  if (!specialImage) {
    return null;
  }

  return (
    <section id="special" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Nuestra Recomendación de Hoy</h2>
          <p className="text-muted-foreground mt-2 text-lg">
            Una creación especial de nuestro chef, solo por hoy.
          </p>
        </div>
        
        <Card className="w-full max-w-4xl mx-auto overflow-hidden shadow-lg border-2 border-primary/20">
            <div className="grid md:grid-cols-2">
                <div className="relative h-64 md:h-full min-h-[300px]">
                    <Image
                        src={specialImage.imageUrl}
                        alt={specialImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={specialImage.imageHint}
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                </div>
                <div className="flex flex-col justify-center">
                    <CardHeader>
                        <Badge variant="default" className="w-fit bg-accent text-accent-foreground mb-2">Especial del Día</Badge>
                        <CardTitle className="text-3xl font-headline">Solomillo Rústico a la Brasa</CardTitle>
                        <p className="text-2xl font-semibold text-primary mt-1">24,50€</p>
                    </CardHeader>
                    <CardContent>
                        <CardDescription className="text-base text-foreground/80">
                            Tierno solomillo de ternera cocinado a la perfección en nuestras brasas, acompañado de patatas panaderas al romero y una reducción de vino tinto de la casa. Una experiencia inolvidable.
                        </CardDescription>
                    </CardContent>
                </div>
            </div>
        </Card>

      </div>
    </section>
  );
}
