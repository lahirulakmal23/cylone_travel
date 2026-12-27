import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { festivals } from "../data/events";

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-[#f5fafb]">
      <Navbar />
      <div className="bg-[#102b50] px-5 pb-16 pt-36 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-[#6bdeed]">Celebrate the spirit of Sri Lanka</p>
          <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-6xl">Events and Festivals</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">Explore the traditions and celebrations that bring the island to life. Exact dates can vary each year, so check locally before making plans.</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {festivals.map((festival) => (
            <article key={festival.title} className="overflow-hidden rounded-2xl bg-white shadow-[0_14px_40px_#12304415]">
              <div className="relative h-60"><Image src={festival.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" /></div>
              <div className="p-6">
                <p className="text-sm font-bold text-[#007b89]">{festival.season}</p>
                <h2 className="mt-2 text-2xl font-bold text-[#102b50]">{festival.title}</h2>
                <p className="mt-1 text-sm font-semibold text-[#62758a]">{festival.location}</p>
                <p className="mt-4 leading-relaxed text-[#536579]">{festival.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
