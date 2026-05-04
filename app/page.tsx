'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Project } from '@/lib/filedb';

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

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
            <Link href="/about" className="hover:opacity-60 transition">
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

      {/* Hero Section */}
      <section className="px-12 py-32">
        <h1 className="font-serif text-center text-5xl md:text-6xl lg:text-7xl leading-tight max-w-[1200px] mx-auto">
          <span className="text-zinc-900">Designing Futures</span>{' '}
          <span className="text-zinc-400">Through Narrative and Technology</span>
        </h1>
      </section>

      {/* Selected Projects Header */}
      <section className="px-12 mt-16">
        <div className="mx-auto max-w-[1400px] flex justify-between items-end mb-10">
          <h2 className="text-lg font-medium">Selected projects</h2>
          <span className="text-sm text-zinc-500">'23 - Present</span>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="text-center py-20 text-zinc-500">Loading...</div>
        ) : (
          <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-32">
            {projects.map((project) => (
              <Link key={project.id} href={`/projects/${project.id}`} className="group">
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-zinc-200 mb-4">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-400 text-sm">
                      [ Image Placeholder ]
                    </div>
                  )}
                </div>
                <p className="text-sm font-medium tracking-wide">
                  {project.id} {project.title}
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  {project.category}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
