import Image from "next/image";

export default function ManufacturingPage() {
  return (
    <div className=" container px-4 md:px-6 mx-auto bg-white p-8 md:p-12 font-sans">
      <div className=" ">
        {/* --- Top Section --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 ">
          {/* Left: 2x2 Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Replace '/images/...' with your actual image paths */}
            <div className="relative h-48 w-full bg-gray-100 rounded-lg overflow-hidden shadow-sm">
              <Image
              src="/page-picture/collection2.png"
                alt="Folded fabrics"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-48 w-full bg-gray-100 rounded-lg overflow-hidden shadow-sm">
              <Image
               src="/page-picture/machine.png"
                alt="Weaving machine detail"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-48 w-full bg-gray-100 rounded-lg overflow-hidden shadow-sm">
              <Image
                src="/page-picture/sample.png"
                alt="Loom process"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-48 w-full bg-gray-100 rounded-lg overflow-hidden shadow-sm">
              <Image
                src="/page-picture/collection.png"
                alt="Patterned scarves"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="flex flex-col justify-center space-y-8">
            {/* Feature 1 */}
            <div>
              <h3 className="text-xl font-bold text-[#5c3a3a] mb-2 font-serif">
                Traditional Techniques
              </h3>
              <p className="text-gray-800 leading-relaxed">
                We blend traditional Nepali weaving techniques with modern
                design sensibilities to create timeless pieces.
              </p>
            </div>

            {/* Feature 2 */}
            <div>
              <h3 className="text-xl font-bold text-[#5c3a3a] mb-2 font-serif">
                Premium Materials
              </h3>
              <p className="text-gray-800 leading-relaxed">
                Only the finest cashmere and natural fibers are selected for our
                collections, ensuring unmatched quality and comfort.
              </p>
            </div>

            {/* Feature 3 */}
            <div>
              <h3 className="text-xl font-bold text-[#5c3a3a] mb-2 font-serif">
                Custom Designs
              </h3>
              <p className="text-gray-800 leading-relaxed">
                Each piece can be customized to your preferences, from colors to
                patterns to composition.
              </p>
            </div>
          </div>
        </div>

        {/* --- Bottom Section --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-6 items-start">
          {/* Manufacturing Process Steps */}
          {[
            { 
              src: "/page-picture/collection.png", 
              title: "Raw Material Selection",
              description: "Premium cashmere fibers sourced from the finest regions"
            },
            { 
              src: "/page-picture/collection2.png", 
              title: "Hand Spinning",
              description: "Traditional spinning techniques passed down through generations"
            },
            { 
              src: "/page-picture/collection2.png", 
              title: "Weaving Process",
              description: "Skilled artisans weaving intricate patterns on traditional looms"
            },
            { 
              src: "/page-picture/collection2.png", 
              title: "Quality Finishing",
              description: "Final touches and quality inspection for perfection"
            },
          ].map((step, index) => (
            <div key={index} className="flex flex-col gap-3">
              <div className="relative h-64 w-full bg-gray-50 rounded-lg overflow-hidden shadow-sm">
                <Image
                  src={step.src} 
                  alt={step.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-center space-y-1">
                <h4 className="font-bold text-[#5c3a3a] text-lg">{step.title}</h4>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}

        
        </div>
        <div className="flex flex-col lg:flex-row justify-center items-center gap-8 mt-12"> 

<video src="/video/video.mp4" controls className="w-full container px-4 md:px-6 max-h-96 object-cover" />
<div className="max-w-xl space-y-4 px-4">
  <h2 className="text-3xl font-bold text-[#5c3a3a] font-serif">CASHMERE HOUSE OF NEPAL</h2>
  <p className="text-lg font-semibold text-gray-700">Leading manufacturer and exporter of cashmere products</p>
  
  <div className="space-y-3 text-gray-800 leading-relaxed">
    <p>
      Cashmere House of Nepal is a family-based company established in 1995 in Nepal.
    </p>
    
    <p>
      Our company aims to revive the heritage of exclusive art with ancient zeal, 
      giving new looks and innovative designs to quality cashmere (pashmina) products 
      to explore them worldwide.
    </p>
    
    <p>
      We manufacture exclusive handmade cashmere, silk, woolen, linen, and other 
      products as per customer designs.
    </p>
    
    <p className="font-semibold text-[#5c3a3a]">
      Customized products based on customer specifications available.
    </p>
  </div>
</div>
        </div>

      </div>
    </div>
  );
}
