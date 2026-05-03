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

      {/* Content */}
      <section className="px-12 py-16">
        <div className="mx-auto max-w-5xl">
          <Link href="/" className="inline-block text-sm text-zinc-500 hover:text-zinc-900 mb-12 transition">
            ← Back to projects
          </Link>

          <div className="mb-12">
            <p className="text-sm text-zinc-500 mb-4 tracking-wider">
              {project.id} · {project.year}
            </p>
            <h1 className="font-serif text-5xl md:text-6xl leading-tight mb-6">
              {project.title}
            </h1>
            <p className="text-lg text-zinc-600">{project.category}</p>
          </div>

          <div className="aspect-[16/9] overflow-hidden rounded-lg bg-zinc-200 mb-16">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-zinc-400">
                [ Cover Image Placeholder ]
              </div>
            )}
          </div>

          <div className="max-w-2xl">
            <p className="text-lg leading-relaxed text-zinc-700 mb-8">
              {project.description}
            </p>

            {project.content && (
              <p className="text-base leading-relaxed text-zinc-600 whitespace-pre-wrap mb-12">
                {project.content}
              </p>
            )}

            {project.tags && project.tags.length > 0 && (
              <div className="flex gap-2 flex-wrap pt-8 border-t border-zinc-300">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-zinc-200 text-zinc-700 rounded-full text-xs tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
