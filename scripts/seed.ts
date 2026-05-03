import { connectDB } from '@/lib/db';
import Project from '@/lib/models/Project';

const projects = [
  {
    id: '01',
    title: 'RESONANCE THROUGH MOTION',
    description: 'Tsinghua University thesis exhibition design',
    category: 'Exhibition Design / Thesis',
    year: "'23 - Present",
    tags: ['Exhibition', 'Thesis', 'Design'],
  },
  {
    id: '02',
    title: 'COSMIC ARENA',
    description: 'Speculative design project',
    category: 'Exhibition Design',
    year: "'23 - Present",
    tags: ['Exhibition', 'Speculative Design'],
  },
  {
    id: '03',
    title: 'A MOONLIT NIGHT ON THE SPRING RIVER',
    description: 'Installation art presentation',
    category: 'Installation Design',
    year: "'23 - Present",
    tags: ['Installation', 'Art'],
  },
  {
    id: '04',
    title: 'MOBIUS STRIP OF AGRICULTURAL LIFE',
    description: 'Commercial exhibition showcase',
    category: 'Commercial Exhibition Design',
    year: "'23 - Present",
    tags: ['Exhibition', 'Commercial'],
  },
  {
    id: '05',
    title: 'SILVER SPATIAL NAVIGATION SUPPORT',
    description: 'User research investigation',
    category: 'User Research',
    year: "'23 - Present",
    tags: ['Research', 'Design'],
  },
  {
    id: '06',
    title: 'JADE RABBIT ON THE RUN',
    description: 'Augmented reality work',
    category: 'Graphic Design / AR',
    year: "'23 - Present",
    tags: ['AR', 'Graphic Design'],
  },
  {
    id: '07',
    title: 'VISION THERAPY GAMES',
    description: 'Interactive game development',
    category: 'Game Design',
    year: "'23 - Present",
    tags: ['Game', 'Interaction'],
  },
];

async function seed() {
  try {
    await connectDB();

    // Clear existing projects
    await Project.deleteMany({});

    // Insert new projects
    const result = await Project.insertMany(projects);
    console.log(`Seeded ${result.length} projects`);
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();
