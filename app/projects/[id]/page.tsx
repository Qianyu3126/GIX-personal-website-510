'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Project } from '@/lib/filedb';

export default function ProjectDetail() {
  const params = useParams();
  const id = params.id as string;
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/projects/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProject(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f3ef] flex items-center justify-center">
        <p className="text-zinc-500">Loading...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-[#f5f3ef] flex items-center justify-center">
        <p className="text-zinc-500">Project not found</p>
      </div>
    );
  }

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

      {/* Project Detail */}
      <section className="px-12 py-24">
        <div className="mx-auto max-w-3xl text-center">
          {/* Title */}
          <h1 className="font-serif text-5xl md:text-6xl leading-tight mb-6 text-zinc-900">
            {project.displayTitle || project.title}
          </h1>

          {/* Author */}
          <p className="text-lg mb-20 text-zinc-900">Qianyu Yang</p>

          {/* Metadata Sections */}
          {project.details && (
            <div className="space-y-16">
              {Object.entries(project.details).map(([label, value]) => (
                <div key={label}>
                  <p className="text-sm tracking-[0.2em] text-zinc-500 mb-3">
                    | {label} |
                  </p>
                  <p className="text-base text-zinc-700">{value}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Back Link */}
      <section className="px-12 pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <Link
            href="/"
            className="text-sm text-zinc-500 hover:text-zinc-900 transition tracking-wider"
          >
            ← Back to projects
          </Link>
        </div>
      </section>
    </main>
  );
}
