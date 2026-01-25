import { Hero } from './components/Hero';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Participation } from './components/Participation';
import { Skills } from './components/Skills';
import { Hobbies } from './components/Hobbies';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 min-h-screen text-slate-100">
      <Hero />
      <About />
      <Achievements />
      <Participation />
      <Skills />
      <Hobbies />
      <Contact />
    </div>
  );
}
