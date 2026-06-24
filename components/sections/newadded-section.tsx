import aboutHero from "@/public/page-picture/1.png";
import WhyChoose from "../about/why-choose";

export default function NewAddedSection (){
  return (
    <div className="min-h-screen">      
      <section className="md:py-12 py-6 px-4 md:px-6 bg-secondary/30">
        <div className="container mx-auto">
          <h2 className="text-center text-3xl md:text-4xl font-twcen font-bold text-primary md:mb-16 mb-6">
            Our Values
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="inline-block p-4 rounded-full bg-[#EBE7E8] mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-twcen font-semibold mb-4">Quality First</h3>
              <p className="text-muted-foreground font-twcen text-xl">
                We never compromise on quality, sourcing only the finest materials and working with master artisans.
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-block p-4 rounded-full bg-[#EBE7E8] mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-twcen font-semibold mb-4">Sustainability</h3>
              <p className="text-muted-foreground font-twcen text-xl">
                Our commitment to the planet guides every decision, from sourcing to production.
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-block p-4 rounded-full bg-[#EBE7E8] mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-twcen font-semibold mb-4">Craftsmanship</h3>
              <p className="text-muted-foreground font-twcen text-xl">
                Every piece is a work of art, handcrafted with care and attention to detail.
              </p>
            </div>
          </div>
        </div>
      </section>


      <WhyChoose/>
    </div>
  );
};


