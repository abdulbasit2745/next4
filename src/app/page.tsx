// app/minimalist/page.tsx
import Head from 'next/head';

export default function MinimalistPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col items-center justify-center p-8 font-sans">
      <Head>
        <title>Minimalist Design</title>
      </Head>

      <main className="max-w-xl text-center space-y-6">
        <h1 className="text-5xl font-bold tracking-tight text-white mb-4">
          Simple. Clean. Effective.
        </h1>
        <p className="text-xl text-gray-400 leading-relaxed">
          A truly minimalist approach to web design, focusing on content and speed. No distractions, just pure information.
        </p>
        <button className="mt-8 px-7 py-3 bg-white text-gray-950 rounded-lg shadow-lg hover:bg-gray-200 transition duration-300 font-semibold text-lg">
          Get Started
        </button>
      </main>
    </div>
  );
}