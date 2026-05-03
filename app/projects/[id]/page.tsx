'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { IProject } from '@/lib/models/Project';

export default function ProjectDetail() {
  const params = useParams();
  const id = params.id as string;
  const [project, setProject] = useState<IProject | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProject();
  }, [id]);

  const fetchProject = async () => {
    try {
      const res = await fetch(`/api/projects/${id}`);
      if (res.ok) {
        const data = await res.json();
        setProject(data);
      }
    } catch (error) {
      console.error('Failed to fetch project:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <p className="text-slate-300">Loading...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <p className="text-slate-300">Project not found</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <nav className="mx-auto max-w-4xl px-6 py-8">
          <Link href="/" className="text-slate-300 hover:text-white transition">
            ← Back to Projects
          </Link>
        </nav>
      </header>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="text-5xl font-bold text-white mb-4">{project.title}</h1>
        <p className="text-xl text-slate-400 mb-2">{project.year}</p>
        <p className="text-lg text-slate-300 mb-8">{project.category}</p>

        {project.image && (
          <div className="mb-12 overflow-hidden rounded-lg bg-slate-700 aspect-video">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="prose prose-invert max-w-none mb-12">
          <p className="text-lg text-slate-300 leading-relaxed">{project.description}</p>
        </div>

        {project.content && (
          <div className="mb-12 text-slate-300 whitespace-pre-wrap">
            {project.content}
          </div>
        )}

        {project.tags && project.tags.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-slate-700 text-slate-300 rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
