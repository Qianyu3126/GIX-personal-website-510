import { connectDB } from '@/lib/db';
import Project from '@/lib/models/Project';
import { NextResponse } from 'next/server';

const projectsData = [
  {
    id: '01',
    title: 'RESONANCE THROUGH MOTION',
    description: '清华大学论文展览设计',
    category: '展览设计/论文项目',
    year: "'23 - Present",
    tags: ['展览', '论文', '设计'],
    content: '这是关于共鸣与运动的论文展览项目。通过展览设计展现论文的核心思想。',
  },
  {
    id: '02',
    title: 'COSMIC ARENA',
    description: '推测性设计项目',
    category: '展览设计',
    year: "'23 - Present",
    tags: ['展览', '推测设计'],
    content: '宇宙竞技场是一个探索未来可能性的推测性设计项目。',
  },
  {
    id: '03',
    title: 'A MOONLIT NIGHT ON THE SPRING RIVER',
    description: '装置艺术呈现',
    category: '装置设计',
    year: "'23 - Present",
    tags: ['装置', '艺术'],
    content: '受古诗灵感启发的沉浸式装置艺术作品。',
  },
  {
    id: '04',
    title: 'MOBIUS STRIP OF AGRICULTURAL LIFE',
    description: '商业展览展示',
    category: '商业展览设计',
    year: "'23 - Present",
    tags: ['展览', '商业'],
    content: '探索农业生活的莫比乌斯带式的循环展览。',
  },
  {
    id: '05',
    title: 'SILVER SPATIAL NAVIGATION SUPPORT',
    description: '使用者研究调查',
    category: '用户研究',
    year: "'23 - Present",
    tags: ['研究', '设计'],
    content: '针对空间导航的用户研究项目，关注老年用户的需求。',
  },
  {
    id: '06',
    title: 'JADE RABBIT ON THE RUN',
    description: '增强现实作品',
    category: '平面设计/AR',
    year: "'23 - Present",
    tags: ['AR', '图形设计'],
    content: '融合传统文化元素的 AR 交互设计项目。',
  },
  {
    id: '07',
    title: 'VISION THERAPY GAMES',
    description: '互动游戏开发',
    category: '游戏设计',
    year: "'23 - Present",
    tags: ['游戏', '交互'],
    content: '治疗性游戏设计，帮助视觉康复。',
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
        message: `✓ Successfully initialized ${result.length} projects`,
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
