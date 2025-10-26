"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { es } from "date-fns/locale";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { CalendarIcon, User, Mail, CheckCircle, AlertCircle } from "lucide-react";

const reservationSchema = z.object({
  date: z.date({
    required_error: "La fecha es obligatoria.",
  }),
  time: z.string({
    required_error: "La hora es obligatoria.",
  }),
  guests: z.string({
    required_error: "El número de comensales es obligatorio.",
  }),
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres."),
  email: z.string().email("Por favor, introduce un email válido."),
});

type ReservationFormValues = z.infer<typeof reservationSchema>;

export default function Reservations() {
  const [availabilityChecked, setAvailabilityChecked] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "success" | "error">("idle");
  const { toast } = useToast();

  const form = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  const handleCheckAvailability = () => {
    form.trigger(["date", "time", "guests"]).then((isValid) => {
      if (isValid) {
        setAvailabilityChecked(true);
      } else {
        toast({
          title: "Faltan datos",
          description: "Por favor, completa la fecha, hora y número de comensales.",
          variant: "destructive",
        });
      }
    });
  };

  const onSubmit = (data: ReservationFormValues) => {
    console.log("Reservation requested:", data);
    // Here you would typically send the data to your backend
    setSubmissionStatus("success");
    form.reset();
    setAvailabilityChecked(false);
  };
  
  const timeSlots = Array.from({ length: 22 }, (_, i) => {
    const hour = 12 + Math.floor(i / 2);
    const minute = (i % 2) * 30;
    return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
  });

  if (submissionStatus === 'success') {
    return (
       <div id="reservations" className="py-16 md:py-24 text-center container">
         <Card className="max-w-md mx-auto">
            <CardContent className="p-8 flex flex-col items-center">
                <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                <h3 className="text-xl font-semibold mb-2">¡Solicitud Recibida!</h3>
                <p className="text-muted-foreground mb-6">Gracias. Un miembro de nuestro equipo te contactará pronto para confirmar tu reserva.</p>
                <Button onClick={() => setSubmissionStatus('idle')}>Hacer otra consulta</Button>
            </CardContent>
         </Card>
       </div>
    );
  }

  return (
    <section id="reservations" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <Card className="max-w-2xl mx-auto shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl md:text-4xl font-headline">Consulta Disponibilidad</CardTitle>
            <CardDescription className="text-lg">Y reserva tu mesa en Cocina Campestre</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className={cn("space-y-6", availabilityChecked ? "opacity-50 pointer-events-none" : "")}>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Fecha</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={cn("w-full pl-3 text-left font-normal", !field.value && "text-muted-foreground")}
                                >
                                  {field.value ? format(field.value, "PPP", { locale: es }) : <span>Elige una fecha</span>}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                                initialFocus
                                locale={es}
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="time"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Hora</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Elige una hora" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {timeSlots.map(slot => <SelectItem key={slot} value={slot}>{slot}</SelectItem>)}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="guests"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Comensales</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Nº de personas" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {Array.from({ length: 10 }, (_, i) => i + 1).map(num => (
                                <SelectItem key={num} value={String(num)}>{num} persona{num > 1 ? 's' : ''}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {!availabilityChecked && (
                  <Button type="button" onClick={handleCheckAvailability} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                    Verificar Disponibilidad
                  </Button>
                )}

                {availabilityChecked && (
                    <>
                    <div className="p-4 bg-green-50 border-l-4 border-green-400 text-green-700">
                        <p className="font-bold">¡Disponibilidad probable!</p>
                        <p className="text-sm">Completa tus datos para finalizar la solicitud.</p>
                    </div>
                    <div className="space-y-6">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Nombre</FormLabel>
                                <FormControl>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input placeholder="Tu nombre completo" {...field} className="pl-10" />
                                    </div>
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input placeholder="tu@email.com" {...field} className="pl-10" />
                                    </div>
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <div className="flex flex-col md:flex-row gap-2">
                            <Button type="button" variant="outline" onClick={() => { setAvailabilityChecked(false); form.resetField("name"); form.resetField("email"); }} className="w-full">Modificar</Button>
                            <Button type="submit" className="w-full">Solicitar Reserva</Button>
                        </div>
                    </div>
                    </>
                )}
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
