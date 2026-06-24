import type React from "react";
import Subscriber from "./subscriber";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden container mx-auto px-4 md:px-6 py-8 border-t border-stone-300">
      <Image
        src="/footer/footer.png"
        fill
        alt="footer"
        className="absolute inset-0 -z-20 object-cover w-full h-full"
        priority
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-secondary/20 to-secondary/20" />

      {/* 3-Column Grid: Contact | Address | Child Company */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-10 ml-20">

        {/* Column 1 — Contact */}
        <div>

          <h3 className="text-stone-800 font-twcen font-bold text-base md:text-lg mb-3">
            Contact          </h3>
          <div className="text-stone-600 font-twcen text-sm md:text-base space-y-2">
            <p>
              <Link
                href="https://maps.app.goo.gl/BWvfFEzsEiNoW8Rx7"
                target="_blank"
                className="hover:text-stone-900 transition-colors"
              >
                Arohti, Balaju 16 Kathmandu, Nepal
              </Link>
            </p>
            <p>
              Phone/Fax:{" "}
              <a href="tel:+977-1-4880461" className="cursor-pointer hover:text-stone-900 transition-colors">
                +977-1-4880461
              </a>
              ,{" "}
              <a href="tel:9851030301" className="cursor-pointer hover:text-stone-900 transition-colors">
                9851030301
              </a>
            </p>
            <p>
              Email:{" "}
              <a href="mailto:chofnepal@gmail.com" className="underline underline-offset-2 hover:text-stone-900 transition-colors">
                chofnepal@gmail.com
              </a>
            </p>
          </div>
        </div>

        {/* Column 2 — Address */}
        <div>

          <h3 className="text-stone-800 font-bold font-twcen text-base md:text-lg mb-3">
            Address
          </h3>
          <div className="text-stone-600 text-sm font-twcen space-y-2 md:text-base">
            <p>
              <Link
                href="http://google.com/maps/place/Bhagwati+Marg,+Kathmandu+44600/@27.7163386,85.3082381,776m/data=!3m2!1e3!4b1!4m6!3m5!1s0x39eb18fccce64699:0x174a9fea06a61f08!8m2!3d27.7163339!4d85.310813!16s%2Fg%2F11vz_1y9tb?entry=ttu&g_ep=EgoyMDI1MTAyOS4yIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                className="hover:text-stone-900 transition-colors"
              >
                Bhagawati Marga Thamel 16
              </Link>
            </p>
            <p>Kathmandu Nepal</p>
            <p>
              <a
                href="https://www.cashmerehouseofnepal.com.np/"
                className="underline underline-offset-2 text-sm md:text-base hover:text-stone-900 transition-colors"
              >
                www.cashmerehouseofnepal.com.np
              </a>
            </p>
          </div>
        </div>

        {/* Column 3 — Child Company */}
        <div>

          <h3 className="text-stone-800 font-bold font-twcen text-base md:text-lg mb-3">
            CASHMERE HOUSE OF NEPAL
          </h3>
          <div className="text-stone-600 font-twcen text-sm md:text-base space-y-2">
            <p>
              <Link
                href="/trade-show"
                className="hover:text-stone-900 transition-colors"
              >
                Trade Show
              </Link>
            </p>
            <p>
              <Link
                href="/colours"
                className="hover:text-stone-900 transition-colors"
              >
                Colours
              </Link>
            </p>
            <p>
              <Link
                href="/product-care"
                className="hover:text-stone-900 transition-colors"
              >
                Products Care
              </Link>
            </p>
            <p>
              <Link
                href="/charity"
                className="hover:text-stone-900 transition-colors"
              >
                Charity
              </Link>
            </p>
          </div>
        </div>


        {/* Column 4 — Child Company */}
        <div>

          <h3 className="text-stone-800 font-bold font-twcen text-base md:text-lg mb-3">
            Kasthamandap Child Company
          </h3>
          <div className="text-stone-600 font-twcen text-sm md:text-base space-y-2">
            <p>
              <Link
                href="/trade-show"
                className="hover:text-stone-900 transition-colors"
              >
                Child
              </Link>
            </p>
            <p>
              <Link
                href="/colours"
                className="hover:text-stone-900 transition-colors"
              >
                Child
              </Link>
            </p>
            <p>
              <Link
                href="/product-care"
                className="hover:text-stone-900 transition-colors"
              >
                Child
              </Link>
            </p>
            <p>
              <Link
                href="/charity"
                className="hover:text-stone-900 transition-colors"
              >
                Child
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Subscriber */}
      <div className="w-full flex items-center md:justify-center mb-2">
        <Subscriber />
      </div>

      {/* Copyright Bar */}
      <div className="w-full mx-auto mt-6 border-t border-stone-700/15 pt-5 flex flex-col sm:flex-row items-center gap-2 md:gap-4 justify-between text-xs leading-5 mb-2 opacity-80">
        <p>
          &copy; {currentYear} Cashmere House of Nepal. All rights reserved.
        </p>
        <p>
          Designed and developed by{" "}
          <Link
            href="https://zyluxitsolution.com.np"
            className="font-semibold underline underline-offset-2 hover:text-stone-900 transition-colors"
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
