
import Image from "next/image";
import { Director } from "@/lib/db/schema";

export default function TeamPage({ directors }: { directors: Director[] }) {
  return (
     <section className=" container mx-auto px-4 py-12">
      <h1 className="text-2xl md:text-3xl font-bold text-center mb-10">
        Our Directors
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {directors.map((director) => (
          <div
            key={director.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <div className="relative w-full h-64">
              <Image
                src={director.image}
                alt={director.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4 text-center">
              <h2 className="text-lg font-semibold text-gray-800">
                {director.name}
              </h2>
              <p className="text-sm text-gray-600">{director.position}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
