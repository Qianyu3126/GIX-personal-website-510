'use client';

import Link from 'next/link';

export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <nav className="mx-auto max-w-4xl px-6 py-8">
          <Link href="/" className="text-slate-300 hover:text-white transition">
            ← Back Home
          </Link>
        </nav>
      </header>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="text-5xl font-bold text-white mb-8">About</h1>

        <div className="space-y-6 text-lg text-slate-300 leading-relaxed">
          <p>
            Hi, I'm QianYu Yang, a designer passionate about creating meaningful experiences
            through narrative and technology.
          </p>

          <p>
            My work spans across multiple disciplines including exhibition design, user research,
            interactive design, and emerging technologies like AR and game design. I believe in
            the power of thoughtful design to shape how people interact with the world.
          </p>

          <p>
            Currently, I'm exploring the intersection of physical and digital design, creating
            immersive experiences that challenge conventional thinking and push creative boundaries.
          </p>

          <div className="mt-12 pt-8 border-t border-slate-700">
            <h2 className="text-2xl font-bold text-white mb-4">Skills</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-white mb-2">Design</h3>
                <ul className="space-y-1 text-slate-400">
                  <li>Exhibition Design</li>
                  <li>Interaction Design</li>
                  <li>User Research</li>
                  <li>AR/VR Design</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">Tools</h3>
                <ul className="space-y-1 text-slate-400">
                  <li>Figma</li>
                  <li>Framer</li>
                  <li>Adobe Suite</li>
                  <li>3D Modeling</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-700">
          <h2 className="text-2xl font-bold text-white mb-4">Get in Touch</h2>
          <p className="text-slate-300 mb-4">
            Interested in collaboration or have questions? Feel free to reach out.
          </p>
          <a
            href="mailto:contact@example.com"
            className="inline-block px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition"
          >
            Contact Me
          </a>
        </div>
      </section>
    </main>
  );
}
