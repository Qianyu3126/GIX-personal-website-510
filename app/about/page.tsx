'use client';

import Link from 'next/link';

export default function About() {
  return (
    <main className="min-h-screen bg-[#f5f3ef] text-zinc-900">
      {/* Top Navigation */}
      <header className="px-12 py-8">
        <nav className="mx-auto max-w-[1400px] flex justify-between items-center">
          <Link href="/" className="text-sm font-semibold tracking-wider">
            QIANYU YANG
          </Link>
          <div className="flex gap-12 text-sm tracking-wider">
            <Link href="/" className="hover:opacity-60 transition">
              PROJECTS
            </Link>
            <Link href="/about" className="hover:opacity-60 transition opacity-60">
              ABOUT
            </Link>
            <a
              href="https://1drv.ms/b/c/e2a5ef010afefeb7/IQDsUo5-mUPYTpLStbA5BEslAaCGfHtH_BkUGvYdEqZ3NEk?e=Eg4xzm"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-60 transition"
            >
              RESUME
            </a>
          </div>
        </nav>
      </header>

      {/* Content */}
      <section className="px-12 py-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-serif text-5xl md:text-6xl mb-12 leading-tight">
            About
          </h1>

          <div className="space-y-6 text-lg leading-relaxed text-zinc-700">
            <p>
              Hi, I'm Qianyu Yang — a designer working at the intersection of
              narrative, space, and technology.
            </p>

            <p>
              My practice spans exhibition design, user research, AR, and game
              design. I'm interested in how thoughtful design can shape the way
              people experience ideas — through story, through space, through
              interaction.
            </p>

            <p>
              Currently exploring how physical and digital design can come
              together to create immersive, meaningful experiences.
            </p>
          </div>

          <div className="mt-20 pt-12 border-t border-zinc-300">
            <h2 className="font-serif text-2xl mb-6">Skills</h2>
            <div className="grid grid-cols-2 gap-8 text-zinc-700">
              <div>
                <h3 className="text-sm font-semibold tracking-wider mb-3 text-zinc-900">DESIGN</h3>
                <ul className="space-y-2">
                  <li>Exhibition Design</li>
                  <li>Interaction Design</li>
                  <li>User Research</li>
                  <li>AR / Game Design</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold tracking-wider mb-3 text-zinc-900">TOOLS</h3>
                <ul className="space-y-2">
                  <li>Figma</li>
                  <li>Framer</li>
                  <li>Adobe Suite</li>
                  <li>3D Modeling</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-20 pt-12 border-t border-zinc-300">
            <h2 className="font-serif text-2xl mb-4">Get in Touch</h2>
            <p className="text-zinc-700 mb-6">
              For collaboration or inquiries, feel free to reach out.
            </p>
            <a
              href="mailto:loomie2014@gmail.com"
              className="inline-block text-sm font-semibold tracking-wider underline underline-offset-4 hover:opacity-60 transition"
            >
              CONTACT ME
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
