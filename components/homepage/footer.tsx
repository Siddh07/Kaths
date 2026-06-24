import type React from "react";
import Subscriber from "./subscriber";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="container mx-auto px-4 md:px-6 py-6 bg-gradient-to-r from-secondary via-white to-secondary border-t border-gray-300">
      <div className="grid grid-cols-1 md:flex justify-between gap-8 md:gap-12 mb-14">
        <div>
          <h2 className="text-gray-600 font-medium font-twcen hover:text-gray-900 mb-4">
            CONTACT
          </h2>
          <h3 className="text-gray-700 font-twcen font-bold text-base md:text-xl mb-2">
            FACTORY & HEAD OFFICE
          </h3>
          <div className="text-gray-600 font-twcen md:text-xl space-y-2">
            <p>
              <Link
                href="https://maps.app.goo.gl/BWvfFEzsEiNoW8Rx7"
                target="_blank"
              >
                Arohti, Balaju 16 Kathmandu, Nepal
              </Link>
            </p>
            <p>
              Phone/Fax:{" "}
              <a href="tel:+977-1-4880461" className=" cursor-pointer">
                +977-1-4880461
              </a>
              ,{" "}
              <a href="tel:9851030301" className="cursor-pointer">
                9851030301
              </a>
            </p>
            <p>
              Email:{" "}
              <a href="mailto:chofnepal@gmail.com" className=" underline">
                chofnepal@gmail.com
              </a>
            </p>
          </div>
        </div>
        <div>
          <h2 className="text-gray-600 font-medium font-twcen hover:text-gray-900 mb-4">
            ADDRESS
          </h2>
          <h3 className="text-gray-700 font-bold font-twcen text-base md:text-xl mb-2">
            FACTORY OUTLET
          </h3>
          <div className="text-gray-600 text-base font-twcen space-y-2 md:text-xl">
            <p>
              <Link
                href="http://google.com/maps/place/Bhagwati+Marg,+Kathmandu+44600/@27.7163386,85.3082381,776m/data=!3m2!1e3!4b1!4m6!3m5!1s0x39eb18fccce64699:0x174a9fea06a61f08!8m2!3d27.7163339!4d85.310813!16s%2Fg%2F11vz_1y9tb?entry=ttu&g_ep=EgoyMDI1MTAyOS4yIKXMDSoASAFQAw%3D%3D"
                target="_blank"
              >
                Bhagawati Marga Thamel 16
              </Link>{" "}
            </p>
            <p>Kathmandu Nepal</p>
            <p>
              <a
                href="https://www.cashmerehouseofnepal.com.np/"
                className=" underline text-base md:text-xl flex flex-wrap"
              >
                www.cashmerehouseofnepal.com.np
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="w-full flex items-center md:justify-center">
        <Subscriber />
      </div>

      <div className="flex justify-center gap-6  mx-auto items-center ">
        {/* <div className="relative group flex items-center gap-2"> */}
          <Link href="/trade-show">
            <h3 className="text-gray-700 font-twcen font-bold  mb-2 cursor-pointer underline">
              TRADE SHOW
            </h3>
          </Link>
          <Link href="/colours">
            <h3 className="text-gray-700 font-twcen font-bold  mb-2 cursor-pointer underline">
              COLOURS
            </h3>
          </Link>
          <Link href="/product-care">
            <h3 className="text-gray-700 font-twcen font-bold  mb-2 cursor-pointer underline">
            PRODUCTS CARE 
            </h3>
          </Link>
          
        

          <Link href="/charity">
            <h3 className="text-gray-700 font-bold mb-2 font-twcen underline">
              CHARITY
            </h3>
          </Link>
        {/* </div> */}
      </div>

      <div className="w-full pr-3 mx-auto mt-8 border-t border-gray-900/10 pt-6 flex flex-col sm:flex-row items-center gap-2 md:gap-4 justify-between text-xs leading-5 mb-4 opacity-80">
        <p>
          &copy; {currentYear} Cashmere House of Nepal. All rights reserved.
        </p>
        <p>
          Designed and developed by{" "}
          <Link
            href="https://zyluxitsolution.com.np"
            className=" font-semibold underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Zylux IT Solution Pvt. Ltd.
          </Link>
        </p>
      </div>
    </footer>
  );
}
