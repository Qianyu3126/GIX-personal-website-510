import { connectDB } from '@/lib/db';
import Project from '@/lib/models/Project';

const projects = [
  {
    id: '01',
    title: 'RESONANCE THROUGH MOTION',
    description: '清华大学论文展览设计',
    category: '展览设计/论文项目',
    year: "'23 - Present",
    tags: ['展览', '论文', '设计'],
  },
  {
    id: '02',
    title: 'COSMIC ARENA',
    description: '推测性设计项目',
    category: '展览设计',
    year: "'23 - Present",
    tags: ['展览', '推测设计'],
  },
  {
    id: '03',
    title: 'A MOONLIT NIGHT ON THE SPRING RIVER',
    description: '装置艺术呈现',
    category: '装置设计',
    year: "'23 - Present",
    tags: ['装置', '艺术'],
  },
  {
    id: '04',
    title: 'MOBIUS STRIP OF AGRICULTURAL LIFE',
    description: '商业展览展示',
    category: '商业展览设计',
    year: "'23 - Present",
    tags: ['展览', '商业'],
  },
  {
    id: '05',
    title: 'SILVER SPATIAL NAVIGATION SUPPORT',
    description: '使用者研究调查',
    category: '用户研究',
    year: "'23 - Present",
    tags: ['研究', '设计'],
  },
  {
    id: '06',
    title: 'JADE RABBIT ON THE RUN',
    description: '增强现实作品',
    category: '平面设计/AR',
    year: "'23 - Present",
    tags: ['AR', '图形设计'],
  },
  {
    id: '07',
    title: 'VISION THERAPY GAMES',
    description: '互动游戏开发',
    category: '游戏设计',
    year: "'23 - Present",
    tags: ['游戏', '交互'],
  },
];

async function seed() {
  try {
    await connectDB();

    // Clear existing projects
    await Project.deleteMany({});

    // Insert new projects
    const result = await Project.insertMany(projects);
    console.log(`✓ Seeded ${result.length} projects`);
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();
