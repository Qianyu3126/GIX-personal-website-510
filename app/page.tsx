'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { IProject } from '@/lib/models/Project';

export default function Home() {
  const [projects, setProjects] = useState<IProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      const data = await res.json();
      setProjects(data);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <nav className="mx-auto max-w-7xl px-6 py-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">QianYu Yang</h1>
          <div className="flex gap-8">
            <Link href="/about" className="text-slate-300 hover:text-white transition">
              ABOUT
            </Link>
            <a
              href="https://1drv.ms/b/c/e2a5ef010afefeb7/IQDsUo5-mUPYTpLStbA5BEslAaCGfHtH_BkUGvYdEqZ3NEk?e=Eg4xzm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white transition"
            >
              RESUME
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 py-20 text-center">
        <h2 className="text-5xl font-bold text-white mb-4">
          Designing Futures Through Narrative and Technology
        </h2>
        <p className="text-xl text-slate-300">April 2026</p>
      </section>

      {/* Projects Grid */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        {loading ? (
          <div className="text-center text-slate-300">Loading projects...</div>
        ) : (
          <div className="space-y-12">
            {projects.map((project, index) => (
              <Link key={project.id} href={`/projects/${project.id}`}>
                <div className="group cursor-pointer">
                  <div className="mb-4 flex items-center gap-4">
                    <span className="text-sm font-mono text-slate-400">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="text-2xl font-bold text-white group-hover:text-slate-300 transition">
                        {project.title}
                      </h3>
                      <p className="text-slate-400">{project.year}</p>
                    </div>
                  </div>
                  {project.image && (
                    <div className="overflow-hidden rounded-lg bg-slate-700 aspect-video">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>
                  )}
                  <p className="mt-4 text-slate-300 group-hover:text-white transition">
                    {project.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
