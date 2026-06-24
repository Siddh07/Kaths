import Image from "next/image";

export default function Manufacturing() {
  return (
    <section id="manufacturing" className="container mx-auto py-6 md:py-12 px-4 md:px-6 bg-card">
      <div >
        <div className="flex flex-col-reverse md:grid md:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            <Image src="/page-picture/collection2.png" alt="Weaving loom" height={100} width={100} className="rounded-lg w-full h-56 object-cover" />
            <Image src="/page-picture/machine.png" alt="Production" height={100} width={100} className="rounded-lg w-full h-56 object-cover" />
            <Image
              src="/page-picture/sample.png"
              alt="Dyeing process"
              height={100}
              width={100}
              className="rounded-lg w-full h-56 object-cover"
            />
            <Image
              src="/page-picture/collection.png"
              alt="Finished products"
              height={100}
              width={100}
              className="rounded-lg w-full h-56 object-cover"
            />
          </div>

          
          <div className="space-y-6">
            <div>
              <h3 className=" font-semibold font-twcen text-2xl text-primary mb-2">Traditional Techniques</h3>
              <p className="font-twcen text-xl text-foreground/80">
                We blend traditional Nepali weaving techniques with modern design sensibilities to create timeless
                pieces.
              </p>
            </div>
            <div>
              <h3 className="font-twcen text-2xl font-semibold text-primary mb-2">Premium Materials</h3>
              <p className="text-foreground/80 font-twcen text-xl">
                Only the finest cashmere and natural fibers are selected for our collections, ensuring unmatched quality
                and comfort.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-twcen text-primary mb-2">Custom Designs</h3>
              <p className="text-foreground/80 font-twcen text-2xl">
                Each piece can be customized to your preferences, from colors to patterns to composition.
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}
