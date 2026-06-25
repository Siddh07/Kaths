import React from "react";

export default function TextSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">

        {/* Top Rule with Label */}
        <div className="flex items-center gap-4 mb-12">

        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2   items-start">

          {/* Left — Brand Statement */}
          <div>
            <h2 className="font-twcen text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight tracking-tight mb-6">
              Cashmere
              <span className="text-primary/40 font-normal ml-3">House of</span><br />
              Nepal
            </h2>

          </div>

          {/* Right — Details + Stats */}
          <div className="flex flex-col justify-between gap-5">

            {/* Description paragraphs */}
            <div className="space-y-5 font-twcen text-gray-600 text-base leading-relaxed border-l-2 border-primary/20 pl-6">
              <p>
                A family-rooted company carrying forward the tradition of
                handcrafted luxury since 1995 — from the valleys of Nepal
                to the world.
              </p>
              <p>
                We revive the heritage of exclusive art with ancient zeal —
                giving a new look and refined design to cashmere and pashmina
                products, sharing them with the world.
              </p>
              <p>
                We manufacture exclusive handmade cashmere, silk, woolen and
                linen products crafted to your design. Every piece is built
                around your specifications.
              </p>
            </div>

            {/* Stats row */}
            {/* <div className="grid grid-cols-3 gap-4 pt-4 border-t border-primary/10">
              <div>
                <p className="font-twcen text-3xl font-bold text-primary">30+</p>
                <p className="font-twcen text-xs uppercase tracking-widest text-gray-400 mt-1">Years</p>
              </div>
              <div>
                <p className="font-twcen text-3xl font-bold text-primary">100%</p>
                <p className="font-twcen text-xs uppercase tracking-widest text-gray-400 mt-1">Handmade</p>
              </div>
              <div>
                <p className="font-twcen text-3xl font-bold text-primary">Custom</p>
                <p className="font-twcen text-xs uppercase tracking-widest text-gray-400 mt-1">Orders</p>
              </div>
            </div> */}

          </div>
        </div>

        {/* Bottom Rule */}
      </div>
    </section>
  );
}
