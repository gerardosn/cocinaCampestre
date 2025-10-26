"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { availabilityInquiryChatbot } from "@/ai/flows/availability-inquiry-chatbot";
import type { ChatMessage } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageSquare, X, Send, Bot, User, Loader2 } from "lucide-react";

const chatSchema = z.object({
  message: z.string().min(1, "El mensaje no puede estar vacío."),
});

type ChatFormValues = z.infer<typeof chatSchema>;

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      role: "bot",
      content: "¡Hola! Soy el asistente virtual de Cocina Campestre. Puedo ayudarte con preguntas sobre nuestros horarios, menú o disponibilidad de mesas. ¿En qué puedo ayudarte?",
    },
  ]);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<ChatFormValues>({
    resolver: zodResolver(chatSchema),
    defaultValues: { message: "" },
  });

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const onSubmit = async (data: ChatFormValues) => {
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: data.message,
    };
    setMessages((prev) => [...prev, userMessage]);
    form.reset();
    setIsLoading(true);

    try {
      const response = await availabilityInquiryChatbot({ message: data.message });
      const botMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: "bot",
        content: response.response,
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: `error-${Date.now()}`,
        role: "system",
        content: "Lo siento, ha ocurrido un error. Por favor, inténtalo de nuevo más tarde.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className={cn("fixed bottom-4 right-4 z-50 transition-all duration-300", isOpen ? "opacity-0 scale-90 pointer-events-none" : "opacity-100 scale-100")}>
        <Button onClick={() => setIsOpen(true)} size="icon" className="w-16 h-16 rounded-full shadow-lg bg-accent hover:bg-accent/90">
          <MessageSquare className="w-8 h-8" />
          <span className="sr-only">Abrir chat</span>
        </Button>
      </div>

      <div className={cn("fixed bottom-4 right-4 z-50 w-[calc(100%-2rem)] max-w-sm transition-all duration-300", !isOpen ? "opacity-0 scale-90 pointer-events-none" : "opacity-100 scale-100")}>
        <Card className="flex flex-col h-[60dvh] shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
               <Avatar>
                <AvatarFallback className="bg-primary text-primary-foreground"><Bot /></AvatarFallback>
               </Avatar>
               <div>
                <CardTitle>Asistente Virtual</CardTitle>
                <CardDescription>Cocina Campestre</CardDescription>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
              <X className="w-4 h-4" />
              <span className="sr-only">Cerrar chat</span>
            </Button>
          </CardHeader>

          <ScrollArea className="flex-1" ref={scrollAreaRef}>
             <CardContent className="p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn("flex items-end gap-2", message.role === 'user' ? "justify-end" : "justify-start")}
                >
                  {message.role === 'bot' && <Avatar className="w-8 h-8"><AvatarFallback className="bg-primary text-primary-foreground"><Bot size={18} /></AvatarFallback></Avatar>}
                  <div
                    className={cn(
                      "max-w-[80%] rounded-lg px-3 py-2 text-sm",
                      message.role === 'user' ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                      message.role === 'system' && "bg-destructive/20 text-destructive-foreground w-full text-center"
                    )}
                  >
                    {message.content}
                  </div>
                   {message.role === 'user' && <Avatar className="w-8 h-8"><AvatarFallback><User size={18} /></AvatarFallback></Avatar>}
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-end gap-2 justify-start">
                     <Avatar className="w-8 h-8"><AvatarFallback className="bg-primary text-primary-foreground"><Bot size={18} /></AvatarFallback></Avatar>
                     <div className="max-w-[80%] rounded-lg px-3 py-2 text-sm bg-muted text-muted-foreground">
                        <Loader2 className="w-5 h-5 animate-spin" />
                     </div>
                 </div>
              )}
             </CardContent>
          </ScrollArea>
          
          <CardFooter className="p-2 border-t">
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex w-full items-center gap-2">
              <Input
                {...form.register("message")}
                placeholder="Escribe tu mensaje..."
                autoComplete="off"
                disabled={isLoading}
              />
              <Button type="submit" size="icon" disabled={isLoading}>
                <Send className="w-4 h-4" />
                <span className="sr-only">Enviar</span>
              </Button>
            </form>
          </CardFooter>
        </Card>
      </div>
    </>
  );
}
