import { connectDB } from '@/lib/db';
import Project from '@/lib/models/Project';
import { NextResponse } from 'next/server';

const projectsData = [
  {
    id: '01',
    title: 'RESONANCE THROUGH MOTION',
    description: 'Tsinghua University thesis exhibition design',
    category: 'Exhibition Design / Thesis',
    year: "'23 - Present",
    tags: ['Exhibition', 'Thesis', 'Design'],
    content: 'An exhibition project exploring the relationship between resonance and motion. The design translates the core ideas of the thesis into a spatial experience.',
  },
  {
    id: '02',
    title: 'COSMIC ARENA',
    description: 'Speculative design project',
    category: 'Exhibition Design',
    year: "'23 - Present",
    tags: ['Exhibition', 'Speculative Design'],
    content: 'Cosmic Arena is a speculative design project that explores possibilities of the future.',
  },
  {
    id: '03',
    title: 'A MOONLIT NIGHT ON THE SPRING RIVER',
    description: 'Installation art presentation',
    category: 'Installation Design',
    year: "'23 - Present",
    tags: ['Installation', 'Art'],
    content: 'An immersive installation inspired by classical Chinese poetry.',
  },
  {
    id: '04',
    title: 'MOBIUS STRIP OF AGRICULTURAL LIFE',
    description: 'Commercial exhibition showcase',
    category: 'Commercial Exhibition Design',
    year: "'23 - Present",
    tags: ['Exhibition', 'Commercial'],
    content: 'A Mobius-strip-shaped exhibition exploring the cyclical nature of agricultural life.',
  },
  {
    id: '05',
    title: 'SILVER SPATIAL NAVIGATION SUPPORT',
    description: 'User research investigation',
    category: 'User Research',
    year: "'23 - Present",
    tags: ['Research', 'Design'],
    content: 'A user research project on spatial navigation, focused on the needs of older adults.',
  },
  {
    id: '06',
    title: 'JADE RABBIT ON THE RUN',
    description: 'Augmented reality work',
    category: 'Graphic Design / AR',
    year: "'23 - Present",
    tags: ['AR', 'Graphic Design'],
    content: 'An AR interaction design project that integrates traditional cultural elements.',
  },
  {
    id: '07',
    title: 'VISION THERAPY GAMES',
    description: 'Interactive game development',
    category: 'Game Design',
    year: "'23 - Present",
    tags: ['Game', 'Interaction'],
    content: 'Therapeutic game design supporting visual rehabilitation.',
  },
];

export async function POST(request: Request) {
  try {
    await connectDB();

    // Clear existing projects
    await Project.deleteMany({});

    // Insert new projects
    const result = await Project.insertMany(projectsData);

    return NextResponse.json(
      {
        success: true,
        message: `Successfully initialized ${result.length} projects`,
        projects: result,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Initialization failed:', error);
    return NextResponse.json(
      { error: 'Failed to initialize database', details: String(error) },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  return NextResponse.json(
    {
      message: 'POST to this endpoint to initialize the database with sample projects',
      endpoint: '/api/init',
      method: 'POST',
      projectCount: projectsData.length,
    },
    { status: 200 }
  );
}
