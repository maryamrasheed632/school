// src/app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      {/* Title */}
      <h1 className="text-4xl font-bold text-red-800 mb-4">
        School
      </h1>

      {/* Picture */}
      <div className="rounded-xl shadow-lg overflow-hidden mb-4">
        <Image
          src="/images.jpeg" // Put your image inside public/mypic.jpg
          alt="My Picture"
          width={300}
          height={300}
          className="object-cover"
        />
      </div>

      {/* Info */}
      <p className="text-lg text-blue-600 text-center max-w-lg">
   An institution or place dedicated to teaching and learning, where people acquire knowledge and skills, typically under the guidance of teachers. More broadly, "school" can also refer to a group of people with shared ideas, a specialized part of a university, or a group of fish, but its primary meaning relates to formal education. 
      </p>
    </main>
  );
}