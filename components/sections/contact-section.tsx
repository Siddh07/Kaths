import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import PageTextHeading from "../website/page-text-heading";

export default function ContactSection() {
  const contactMethods = [
    {
      icon: <MapPin size={16} />,
      contact: "Bhagawati Marga Thamel 16, Kathmandu Nepal.",
      title: "Our office",
      href: "https://maps.app.goo.gl/BWvfFEzsEiNoW8Rx7", // <- Add your Google Maps link
    },

    {
      icon: <Mail size={16} />,
      contact: "chofnepal@gmail.com",
      title: "Email",
      href: "mailto:chofnepal@gmail.com",
    },
    {
      icon: <Phone size={16} />,
      contact: "+977 9851030301",
      title: "Phone",
      href: "tel:+9779851030301",
    },
  ];

  return (
    <div id="contact" className="container mx-auto px-4 mb-12">
      <PageTextHeading
        title="Get in touch with us"
        description="We are here to help you with any questions or concerns you may have."
        className="text-center"
      />

      <div className="rounded-md">
        <main className="space-y-12 border border-gray-50 rounded-md bg-white">
          <div className="flex items-center justify-center">
            <ul className="flex flex-wrap gap-x-12 gap-y-6 items-center lg:gap-x-24">
              {contactMethods.map((item, idx) => (
                <li key={idx}>
                  <h4 className="text-gray-700 text-xl md:text-xl font-twcen font-medium">
                    {item.title}
                  </h4>

                  <div className="mt-3 flex items-center gap-x-1 text-muted-foreground">
                    <div className="bg-primary text-white p-1 rounded-full">
                      {item.icon}
                    </div>

                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm md:text-xl font-twcen hover:text-primary transition"
                    >
                      {item.contact}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d69529.25009349878!2d85.21477316149871!3d27.7282621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb192d75cedce9%3A0xe561a18e8d95d726!2sCashmere%20House%20of%20Nepal!5e1!3m2!1sen!2snp!4v1764582688182!5m2!1sen!2snp"
            className="w-full h-[50vh]"
          ></iframe>
        </main>
      </div>
    </div>
  );
}
