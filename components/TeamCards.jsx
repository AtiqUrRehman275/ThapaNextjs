"use client";
import Image from "next/image";
import thapa from "@/public/thapa.jpg";

export default function TeamCards() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {/* Card 1 */}
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="w-24 h-24 mx-auto mb-4 relative">
            <Image
              src="/thapa.jpg"
              alt="Alice Johnson"
              width={500}
              height={500}
              className="w-full h-full rounded-full object-cover mx-auto mb-4"
            />
          </div>
          <h3 className="text-lg text-black font-semibold">Alice Johnson</h3>
          <p className="text-black">Software Engineer</p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-lg shadow-md p-6 text-center relative">
          <Image
            // src="/thapa.jpg"
            src={thapa}
            alt="Bob Smith"
            fill={true}
            className="object-cover"
            priority={false}
            placeholder="blur"
            blurDataURL=""
          />
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="w-24 h-24 mx-auto mb-4 relative">
            <Image
              src="/team/catherine.jpg"
              alt="Catherine Lee"
              fill
              className="object-cover rounded-full"
            />
          </div>
          <h3 className="text-lg font-semibold">Catherine Lee</h3>
          <p className="text-gray-500">UX Designer</p>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="w-24 h-24 mx-auto mb-4 relative">
            <Image
              src="/team/david.jpg"
              alt="David Kim"
              fill
              className="object-cover rounded-full"
            />
          </div>
          <h3 className="text-lg font-semibold">David Kim</h3>
          <p className="text-gray-500">DevOps Engineer</p>
        </div>

        {/* Card 5 */}
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="w-24 h-24 mx-auto mb-4 relative">
            <Image
              src="/team/emma.jpg"
              alt="Emma Brown"
              fill
              className="object-cover rounded-full"
            />
          </div>
          <h3 className="text-lg font-semibold">Emma Brown</h3>
          <p className="text-gray-500">QA Tester</p>
        </div>

        {/* Card 6 */}
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="w-24 h-24 mx-auto mb-4 relative">
            <Image
              src="/team/frank.jpg"
              alt="Frank White"
              fill
              className="object-cover rounded-full"
            />
          </div>
          <h3 className="text-lg font-semibold">Frank White</h3>
          <p className="text-gray-500">Data Analyst</p>
        </div>
      </div>
    </div>
  );
}
