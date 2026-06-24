import React from "react";

export default function WhyChoose() {
  return (
    <section className="py-6  md:py-12 px-4 md:px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-twcen font-bold text-primary mb-4">
            Why Choose Luxe Cashmere
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-3xl">✨</span>
            </div>
            <h3 className="text-xl  font-semibold mb-3 font-twcen">
              Premium Quality
            </h3>
            <p className="text-muted-foreground font-twcen text-xl">
              Sourced from the finest cashmere goats, our scarves offer
              unparalleled softness and warmth
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-3xl">🌿</span>
            </div>
            <h3 className="text-xl font-twcen font-semibold mb-3">
              Sustainable
            </h3>
            <p className="text-muted-foreground font-twcen text-xl">
              Ethically sourced and produced with care for the environment and
              communities
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-3xl">🎨</span>
            </div>
            <h3 className="text-xl font-twcen font-semibold mb-3">
              Timeless Design
            </h3>
            <p className="text-muted-foreground text-xl font-twcen">
              Classic styles that transcend trends, perfect for any occasion and
              season
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
