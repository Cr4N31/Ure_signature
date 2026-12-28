
import Craft from '../components/about/Craft';
import Story from '../components/about/Story';
export default function About() {
  return <main className="bg-[#F5F0E6] text-[#0E0C0A]">
    <div className="px-6 pb-12 pt-32 text-center"><h1 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl">About Urè</h1></div>
    <Craft /><Story />
  </main>;
}
