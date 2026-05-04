import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export interface Project {
  id: string;
  title: string;
  displayTitle?: string;
  description: string;
  category: string;
  year: string;
  image?: string;
  content?: string;
  tags?: string[];
  details?: Record<string, string>;
}

export async function getAllProjects(): Promise<Project[]> {
  try {
    if (!fs.existsSync(PROJECTS_FILE)) {
      return [];
    }
    const data = fs.readFileSync(PROJECTS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading projects:', error);
    return [];
  }
}

export async function getProjectById(id: string): Promise<Project | null> {
  try {
    const projects = await getAllProjects();
    return projects.find((p) => p.id === id) || null;
  } catch (error) {
    console.error('Error getting project:', error);
    return null;
  }
}

export async function createProject(project: Project): Promise<Project> {
  try {
    const projects = await getAllProjects();
    projects.push(project);
    fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2));
    return project;
  } catch (error) {
    console.error('Error creating project:', error);
    throw error;
  }
}

export async function updateProject(id: string, updates: Partial<Project>): Promise<Project | null> {
  try {
    const projects = await getAllProjects();
    const index = projects.findIndex((p) => p.id === id);
    if (index === -1) return null;

    projects[index] = { ...projects[index], ...updates };
    fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2));
    return projects[index];
  } catch (error) {
    console.error('Error updating project:', error);
    throw error;
  }
}

export async function deleteProject(id: string): Promise<boolean> {
  try {
    const projects = await getAllProjects();
    const filtered = projects.filter((p) => p.id !== id);
    if (filtered.length === projects.length) return false;

    fs.writeFileSync(PROJECTS_FILE, JSON.stringify(filtered, null, 2));
    return true;
  } catch (error) {
    console.error('Error deleting project:', error);
    throw error;
  }
}
