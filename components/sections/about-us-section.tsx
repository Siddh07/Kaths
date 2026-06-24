// import React from "react";
// import Image from "next/image";
// import minime7 from "@/assets/images/minime/minime7.webp";
// import minime4 from "@/assets/images/minime/minime4.jpeg";

// export default function AboutUsSection() {
//   return (
//     <section
//       id="aboutus"
//       className="py-12 bg-white">
//       <div className="container mx-auto px-4 ">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
//           <div className="flex flex-col justify-center items-start gap-10">
//             <div  className="flex flex-col justify-start items-start gap-4">
//               <h6 className="bg-gradient-to-r from-primary via-pink-500 to-primary  bg-clip-text text-transparent  font-semibold">About Us</h6>
//               <h2 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-primary via-pink-500   to-primary  bg-clip-text text-transparent">The Tale of Our Achievement Story</h2>
//               <p className="text-base font-normal leading-relaxed opacity-80">Our achievement story is a testament to teamwork and perseverance. Together, we have overcome challenges, celebrated victories, and created a narrative of progress and success.</p>
//             </div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
//               <div className="p-3.5 rounded-md bg-gradient-to-r from-pink-50 to-purple-50  ">
//                 <h4 className="text-2xl font-bold font-manrope leading-9 text-gray-700">10+ Years</h4>
//                 <p className="text-base font-normal leading-relaxed text-muted-foreground">Influencing Digital Landscapes Together</p>
//               </div>
//               <div className="p-3.5 rounded-md bg-gradient-to-r from-blue-50 to-purple-50  ">
//                 <h4 className="text-2xl font-bold font-manrope leading-9 text-gray-700">125+ Projects</h4>
//                 <p className="text-base font-normal leading-relaxed text-muted-foreground">Excellence Achieved Through Success</p>
//               </div>
//               <div className="p-3.5 rounded-md bg-gradient-to-r from-green-50 to-pink-50  ">
//                 <h4 className="text-2xl font-bold font-manrope leading-9 text-gray-700">10+ Awards</h4>
//                 <p className="text-base font-normal leading-relaxed text-muted-foreground">Our Dedication to Innovation Wins Understanding</p>
//               </div>
//               <div className="p-3.5 rounded-md bg-gradient-to-r from-orange-50 to-pink-50  ">
//                 <h4 className="text-2xl font-bold font-manrope leading-9 text-gray-700">99% Happy Clients</h4>
//                 <p className="text-base font-normal leading-relaxed text-muted-foreground">Mirrors our Focus on Client Satisfaction.</p>
//               </div>
//             </div>
//           </div>
//           <div className="flex justify-center lg:justify-end w-full">
//             <div className="w-full grid grid-cols-2 gap-4">
//               <Image
//                 className="rounded-md object-scale-down w-full h-full   "
//                 src={minime7}
//                 alt="Achievement"
//                 width={500}
//                 height={500}
//               />

//               <Image
//                 className="rounded-md  w-full  h-full object-cover"
//                 src={minime4}
//                 alt="Achievement"
//                 width={500}
//                 height={500}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import Image from "next/image";
import minime7 from "@/assets/images/minime/minime7.webp";
import minime4 from "@/assets/images/minime/minime4.jpeg";
import { Shield, Award, Factory, Leaf, Heart, CheckCircle } from "lucide-react";
import PageTextHeading from "../website/page-text-heading";

export default function AboutUsSection() {
  return (
    <section
      id="aboutus"
      className="py-12 bg-white">
      <div className="container mx-auto px-4 ">
        {/* Main About Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-16">
          <div className="flex flex-col justify-center items-start gap-10">
            <div className="flex flex-col justify-start items-start gap-4">
              <h6 className="bg-gradient-to-r from-primary via-pink-500 to-primary bg-clip-text text-transparent font-semibold">About Us</h6>
              <h2 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-primary via-pink-500 to-primary bg-clip-text text-transparent">The Tale of Our Achievement Story</h2>
              <p className="text-base font-normal leading-relaxed opacity-80">HYGIENE PVT.LTD. is one of the largest private level manufacturing companies of disposable wet wipes, baby wipes, baby diapers, sanitary napkins, and tissue paper. We ensure feminine care and baby care for their safety and comfort. Our achievement story is a testament to teamwork and perseverance in creating hygienic solutions for everyone.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <div className="p-3.5 rounded-md bg-gradient-to-r from-pink-50 to-purple-50">
                <h4 className="text-2xl font-bold font-manrope leading-9 text-gray-700">10+ Years</h4>
                <p className="text-base font-normal leading-relaxed text-muted-foreground">Influencing Hygiene Standards Together</p>
              </div>
              <div className="p-3.5 rounded-md bg-gradient-to-r from-blue-50 to-purple-50">
                <h4 className="text-2xl font-bold font-manrope leading-9 text-gray-700">125+ Products</h4>
                <p className="text-base font-normal leading-relaxed text-muted-foreground">Excellence in Hygiene Solutions</p>
              </div>
              <div className="p-3.5 rounded-md bg-gradient-to-r from-green-50 to-pink-50">
                <h4 className="text-2xl font-bold font-manrope leading-9 text-gray-700">10+ Awards</h4>
                <p className="text-base font-normal leading-relaxed text-muted-foreground">For Quality and Innovation</p>
              </div>
              <div className="p-3.5 rounded-md bg-gradient-to-r from-orange-50 to-pink-50">
                <h4 className="text-2xl font-bold font-manrope leading-9 text-gray-700">99% Happy Clients</h4>
                <p className="text-base font-normal leading-relaxed text-muted-foreground">Trust Our Hygiene Products</p>
              </div>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end w-full">
            <div className="w-full grid grid-cols-2 gap-4">
              <Image
                className="rounded-md object-scale-down w-full h-full"
                src={minime7 || "/placeholder.svg"}
                alt="Achievement"
                width={500}
                height={500}
              />
              <Image
                className="rounded-md w-full h-full object-cover"
                src={minime4 || "/placeholder.svg"}
                alt="Achievement"
                width={500}
                height={500}
              />
            </div>
          </div>
        </div>

        {/* Product Range Section */}
        <div className="mb-16">
          <PageTextHeading
            pill="Our Products"
            title="Comprehensive Hygiene Solutions"
            description=" We specialize in manufacturing a wide range of hygiene products designed with care and precision for
              ultimate comfort and protection."
            className="text-center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Product Category 1 */}
            <div className="rounded-lg p-6 bg-gradient-to-r from-pink-50 to-purple-50 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 flex items-center justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                  <Heart className="w-8 h-8 text-pink-500" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Feminine Care</h3>
              <p className="text-gray-600 mb-4">Our sanitary napkins are designed for maximum comfort and protection, using the finest materials for sensitive skin.</p>
              <div className="w-full h-32 relative mt-2 rounded-md overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-pink-100 to-pink-200 rounded-t-full mx-auto w-3/4"></div>
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-pink-100 rounded-t-3xl"></div>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-10 h-2 bg-pink-300 rounded-full"></div>
              </div>
            </div>

            {/* Product Category 2 */}
            <div className="rounded-lg p-6 bg-gradient-to-r from-blue-50 to-purple-50 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                  <Shield className="w-8 h-8 text-blue-500" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Baby Care</h3>
              <p className="text-gray-600 mb-4">Our diapers and baby wipes are gentle on baby&apos;s skin while providing superior absorption and cleanliness.</p>
              <div className="w-full h-32 relative mt-2 rounded-md overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-blue-100 rounded-lg mx-auto w-4/5 h-full"></div>
                <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-1/2 h-1/2 bg-blue-100 rounded-lg"></div>
                <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 w-1/3 h-1/3 bg-white rounded-lg border-2 border-blue-200"></div>
              </div>
            </div>

            {/* Product Category 3 */}
            <div className="rounded-lg p-6 bg-gradient-to-r from-green-50 to-blue-50 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-green-100 to-blue-100 flex items-center justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                  <Leaf className="w-8 h-8 text-green-500" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Wet Wipes & Tissues</h3>
              <p className="text-gray-600 mb-4">Our disposable wet wipes and tissue papers provide convenient cleanliness for all ages and situations.</p>
              <div className="w-full h-32 relative mt-2 rounded-md overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-green-50 to-green-100 rounded-md mx-auto w-4/5 h-full"></div>
                <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-3/5 h-1/2 bg-white rounded-md border border-green-200 flex flex-col justify-center items-center">
                  <div className="w-4/5 h-1 bg-green-100 mb-1"></div>
                  <div className="w-4/5 h-1 bg-green-100 mb-1"></div>
                  <div className="w-4/5 h-1 bg-green-100"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Manufacturing Excellence */}
        <div className="mb-16">
         

          <PageTextHeading
            pill="Our Process"
            title="Manufacturing Excellence"
            description="Our state-of-the-art manufacturing facilities ensure the highest quality standards for all our hygiene products."
            className="text-center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-lg p-6 bg-gradient-to-r from-purple-50 to-pink-50 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm">
                <Factory className="w-8 h-8 text-purple-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Advanced Facilities</h3>
              <p className="text-gray-600">Our manufacturing plants use cutting-edge technology to ensure precision and efficiency.</p>
            </div>

            <div className="rounded-lg p-6 bg-gradient-to-r from-pink-50 to-red-50 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm">
                <CheckCircle className="w-8 h-8 text-pink-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Quality Control</h3>
              <p className="text-gray-600">Rigorous testing at every stage ensures our products meet the highest safety standards.</p>
            </div>

            <div className="rounded-lg p-6 bg-gradient-to-r from-blue-50 to-green-50 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm">
                <Leaf className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Eco-Friendly</h3>
              <p className="text-gray-600">We are committed to sustainable practices and environmentally responsible manufacturing.</p>
            </div>

            <div className="rounded-lg p-6 bg-gradient-to-r from-orange-50 to-yellow-50 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm">
                <Award className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Certified</h3>
              <p className="text-gray-600">Our products meet international quality and safety certifications for your peace of mind.</p>
            </div>
          </div>
        </div>

        {/* Our Commitment */}
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h6 className="bg-gradient-to-r from-primary via-pink-500 to-primary bg-clip-text text-transparent font-semibold">Our Promise</h6>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-2 mb-4">Committed to Your Health & Comfort</h2>
              <p className="text-base font-normal leading-relaxed text-gray-600 mb-6">At HYGIENE PVT.LTD., we understand the importance of reliable hygiene products in your daily life. Our commitment goes beyond manufacturing – we are dedicated to enhancing your quality of life through products that provide comfort, safety, and peace of mind.</p>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-5 h-5 rounded-full bg-pink-100 flex items-center justify-center mr-3">
                    <div className="w-2 h-2 rounded-full bg-pink-500"></div>
                  </div>
                  <p className="text-gray-700">Dermatologically tested for sensitive skin</p>
                </div>
                <div className="flex items-center">
                  <div className="w-5 h-5 rounded-full bg-pink-100 flex items-center justify-center mr-3">
                    <div className="w-2 h-2 rounded-full bg-pink-500"></div>
                  </div>
                  <p className="text-gray-700">Hypoallergenic materials for maximum safety</p>
                </div>
                <div className="flex items-center">
                  <div className="w-5 h-5 rounded-full bg-pink-100 flex items-center justify-center mr-3">
                    <div className="w-2 h-2 rounded-full bg-pink-500"></div>
                  </div>
                  <p className="text-gray-700">Continuous innovation for better products</p>
                </div>
                <div className="flex items-center">
                  <div className="w-5 h-5 rounded-full bg-pink-100 flex items-center justify-center mr-3">
                    <div className="w-2 h-2 rounded-full bg-pink-500"></div>
                  </div>
                  <p className="text-gray-700">Affordable quality for everyone</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-20 h-20 bg-pink-100 rounded-full opacity-50"></div>
              <div className="absolute -bottom-10 -right-10 w-20 h-20 bg-purple-100 rounded-full opacity-50"></div>

              {/* Stylized product representations */}
              <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col items-center">
                  <div className="w-full h-24 bg-gradient-to-b from-pink-100 to-pink-200 rounded-t-full mb-3"></div>
                  <p className="text-sm font-medium text-gray-700">Premium Sanitary Napkins</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col items-center">
                  <div className="w-full h-24 bg-gradient-to-b from-blue-100 to-blue-200 rounded-lg mb-3 relative">
                    <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-1/2 h-1/2 bg-white rounded-lg border-2 border-blue-200"></div>
                  </div>
                  <p className="text-sm font-medium text-gray-700">Ultra-Soft Baby Diapers</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col items-center">
                  <div className="w-full h-24 bg-gradient-to-b from-green-100 to-green-200 rounded-md mb-3 relative">
                    <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-3/4 h-1/2 bg-white rounded-md flex flex-col justify-center items-center">
                      <div className="w-4/5 h-1 bg-green-100 mb-1"></div>
                      <div className="w-4/5 h-1 bg-green-100 mb-1"></div>
                      <div className="w-4/5 h-1 bg-green-100"></div>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-gray-700">Gentle Wet Wipes</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col items-center">
                  <div className="w-full h-24 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-md mb-3 relative">
                    <div className="absolute inset-0 flex flex-col justify-center items-center">
                      <div className="w-3/4 h-1 bg-white mb-1"></div>
                      <div className="w-3/4 h-1 bg-white mb-1"></div>
                      <div className="w-3/4 h-1 bg-white mb-1"></div>
                      <div className="w-3/4 h-1 bg-white"></div>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-gray-700">Soft Tissue Papers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
