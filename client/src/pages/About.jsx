import { FiPenTool, FiRepeat, FiPackage } from "react-icons/fi";
import Breadcrumb from "../components/Breadcrumb.jsx";

const About = () => (
  <div className="container-px mx-auto max-w-7xl py-8">
    <Breadcrumb items={[{ label: "About Us" }]} />

    <div className="mt-6 grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <span className="inline-block px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-widest bg-bronze/12 text-bronze-dark mb-4">Our story</span>
        <h1 className="text-3xl md:text-4xl font-display font-bold text-mold leading-snug">
          A studio built around one material, and a lot of patience.
        </h1>
        <p className="mt-5 text-clay-text/85 leading-relaxed">
          Plaster Art by Rabi started as a single mould on a kitchen table and grew, slowly and deliberately, into a small studio dedicated entirely to plaster — its weight, its chalky texture, and the way it holds the memory of every hand that shapes it.
        </p>
        <p className="mt-4 text-clay-text/85 leading-relaxed">
          Every design begins life as a hand-sculpted original. We take a silicone mould, pour plaster in small batches, let each piece cure for days rather than hours, then sand and finish by hand. Nothing here is machine-finished — slight variation between two pieces from the same mould is the part we love most.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <div className="bg-plaster-deep/60 border border-mold/10 rounded-organic-sm px-5 py-4 text-center">
            <p className="font-display font-bold text-2xl text-mold">120+</p>
            <p className="text-xs text-clay-muted mt-0.5">Pieces handcast</p>
          </div>
          <div className="bg-plaster-deep/60 border border-mold/10 rounded-organic-sm px-5 py-4 text-center">
            <p className="font-display font-bold text-2xl text-mold">4-7</p>
            <p className="text-xs text-clay-muted mt-0.5">Days to deliver</p>
          </div>
          <div className="bg-plaster-deep/60 border border-mold/10 rounded-organic-sm px-5 py-4 text-center">
            <p className="font-display font-bold text-2xl text-mold">100%</p>
            <p className="text-xs text-clay-muted mt-0.5">Made by hand</p>
          </div>
        </div>
      </div>

      <div className="rounded-organic overflow-hidden border border-mold/10">
        <img src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=900&q=80" alt="Plaster casting in the studio" className="w-full h-[420px] object-cover" />
      </div>
    </div>

    <div className="mt-16 grid md:grid-cols-3 gap-5">
      {[
        { icon: <FiPenTool />, title: "Made by hand, always", text: "No two pieces are identical — slight texture variations are part of the craft, not a flaw." },
        { icon: <FiRepeat />, title: "Small batches, on purpose", text: "We limit how many pieces we cast at a time so finishing quality never slips." },
        { icon: <FiPackage />, title: "Packed with care", text: "Every order is padded, boxed and labelled by hand before it leaves the studio." },
      ].map((item) => (
        <div key={item.title} className="border border-mold/10 rounded-organic-sm p-6 bg-plaster-deep/30">
          <span className="w-11 h-11 rounded-full bg-bronze/12 text-bronze-dark flex items-center justify-center text-lg mb-4">{item.icon}</span>
          <h3 className="font-display font-bold text-mold mb-2">{item.title}</h3>
          <p className="text-sm text-clay-text/80 leading-relaxed">{item.text}</p>
        </div>
      ))}
    </div>
  </div>
);

export default About;
