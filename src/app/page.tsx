import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import DailySpecial from '@/components/sections/daily-special';
import About from '@/components/sections/about';
import Location from '@/components/sections/location';
import Reservations from '@/components/sections/reservations';
import Chatbot from '@/components/chatbot/chatbot';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <DailySpecial />
        <About />
        <Location />
        <Reservations />
      </main>
      <Chatbot />
      <Footer />
    </div>
  );
}
