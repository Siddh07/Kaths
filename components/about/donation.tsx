import Image from "next/image"

export default function Donation() {
  return (
    <main className=" bg-white pb-6 md:pb-12">
      <div className="container mx-auto px-4 md:px-6 flex flex-col items-center gap-12">
        {/* Text Section */}
        <div className="flex flex-col items-center gap-8 text-center">
          {/* First heading */}
          <p className="text-twecn text-primary font-twcen text-xl leading-relaxed max-w-3xl">
            Our company donate some percentage for senior citizens and children healthcare and education in the
            rural area
          </p>

          {/* Second heading */}
          <p className="text-primary font-twcen text-xl leading-relaxed max-w-3xl">
            Manny thanks all of them who using our products to helping us
          </p>
        </div>

        {/* Image Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Image
            src="/charity/11.jpg"
            alt="Company donation event showing volunteers serving seniors"
            width={700}
            height={450}
            className="rounded-lg shadow"
          />
           <Image
            src="/charity/12.jpg"
            alt="Company donation event showing volunteers serving seniors"
            width={700}
            height={450}
            className="rounded-lg shadow"
          />
           <Image
            src="/charity/13.jpg"
            alt="Company donation event showing volunteers serving seniors"
            width={700}
            height={450}
            className="rounded-lg shadow"
          />
           <Image
            src="/charity/14.jpg"
            alt="Company donation event showing volunteers serving seniors"
            width={700}
            height={450}
            className="rounded-lg shadow"
          />
           <Image
            src="/charity/15.jpg"
            alt="Company donation event showing volunteers serving seniors"
            width={700}
            height={450}
            className="rounded-lg shadow"
          />
           <Image
            src="/charity/16.jpg"
            alt="Company donation event showing volunteers serving seniors"
            width={700}
            height={450}
            className="rounded-lg shadow"
          />
           <Image
            src="/charity/17.jpg"
            alt="Company donation event showing volunteers serving seniors"
            width={700}
            height={450}
            className="rounded-lg shadow"
          />
        </div>
      </div>
    </main>
  )
}
