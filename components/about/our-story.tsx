import Image from "next/image";
import PageTextHeading from "../website/page-text-heading";

export default function About() {
  return (
    <section
      id="about"
      className="container mx-auto pb-6 md:pb-12 px-4 md:px-6"
    >
      <div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-twcen text-primary mb-4 md:mb-6">
              Our Story
            </h2>
            <p className="text-foreground/80 mb-4 font-twcen text-xl leading-relaxed">
              Cashmere House of Nepal was established in 1995 with a vision to
              provide the world with premium quality cashmere products at
              competitive prices. Our company is dedicated to creating exclusive
              handmade cashmeres with innovative designs.
            </p>
            <p className="text-foreground/80 mb-4 font-twcen text-xl leading-relaxed">
              We work exclusively with 100% cashmere, cashmere silk, 100% wool,
              and 100% silk materials. Each piece is crafted with custom designs
              and premium quality, available in various compositions as per
              customer requirements.
            </p>
            <p className="text-foreground/80 font-twcen text-xl leading-relaxed">
              From scarves and shawls to sweaters, ponchos, jumpers, cardigans,
              and more—every item is a testament to our commitment to excellence
              and artisanal craftsmanship.
            </p>
          </div>
          <div >
            <Image
              src="/page-picture/about.png"
              alt="Cashmere fabric"
              height={100}
              width={100}
              className="rounded-lg w-full h-full object-cover"
            />
          
          </div>
        </div>
      </div>
    </section>
  );
}
