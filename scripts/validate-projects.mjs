import { projects } from '../src/data/projects.js';

const required = ['id','moduleCode','title','problem','solution','artifacts','stack','roles','accentType','repoUrl','demoUrl','locale'];
const validRoles = new Set(['ai-qa','tw-sa']);
const validAccents = new Set(['api','qa','arch','sec']);
const ids = new Set();

for (const project of projects) {
  for (const field of required) {
    if (!(field in project)) throw new Error(project.id + ': missing field ' + field);
  }
  if (ids.has(project.id)) throw new Error('Duplicate project id: ' + project.id);
  ids.add(project.id);
  if (!project.roles.length || project.roles.some(role => !validRoles.has(role))) throw new Error(project.id + ': invalid roles');
  if (!validAccents.has(project.accentType)) throw new Error(project.id + ': invalid accentType');
  for (const language of ['ru','en']) {
    if (typeof project.title[language] !== 'string' || typeof project.problem[language] !== 'string' || typeof project.solution[language] !== 'string' || typeof project.quality[language] !== 'string') {
      throw new Error(project.id + ': incomplete ' + language + ' localization');
    }
  }
  if (!Array.isArray(project.artifacts) || !project.artifacts.length || !Array.isArray(project.stack) || !project.stack.length) {
    throw new Error(project.id + ': artifacts and stack must be non-empty arrays');
  }
  if (!project.repoUrl.startsWith('https://github.com/')) throw new Error(project.id + ': repoUrl must point to GitHub');
  if (project.demoUrl !== null && !project.demoUrl.startsWith('https://')) throw new Error(project.id + ': demoUrl must be HTTPS or null');
}
console.log('Project registry valid: ' + projects.length + ' projects.');
