import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PORTFOLIO_DATA, ROLE_LENSES } from '../src/data/portfolio.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const outPath = path.join(rootDir, 'public', 'llms.txt');

const { identity, platformMastery, featuredProject, builtProjects, skillEvidence, experience } =
  PORTFOLIO_DATA;

const lines = [];

lines.push(`# ${identity.name} (@${identity.handle})`);
lines.push(`> ${identity.fullRoleTitle}`);
lines.push('');
lines.push(`Location: ${identity.location}`);
lines.push(`Languages: ${identity.languages}`);
lines.push(
  `Education: ${identity.education.degree} — ${identity.education.school} (${identity.education.period})`
);
lines.push(`Email: ${identity.email}`);
lines.push(`GitHub: ${identity.githubUrl}`);
lines.push('Portfolio: https://razzvanul.github.io/');
lines.push('');
lines.push('## Summary');
lines.push(identity.bio);
lines.push('');
lines.push('## Verification & Quality Philosophy');
lines.push(identity.verificationStatement);
for (const detail of identity.verificationDetails) {
  lines.push(`- ${detail}`);
}
lines.push('');
lines.push('## Interactive 6-Role Gateway Lenses');
for (const lens of ROLE_LENSES) {
  lines.push(`### ${lens.index}. ${lens.title} (${lens.track})`);
  lines.push(`- URL: https://razzvanul.github.io/?role=${lens.id}`);
  lines.push(`- Subtitle: ${lens.subtitle}`);
  lines.push(`- Pitch: ${lens.welcomePitch}`);
  lines.push(`- Proof Points: ${lens.proofPoints.join(' | ')}`);
  lines.push(`- NDA-Scoped Artifacts: ${lens.ndaOfferItems.join(' | ')}`);
  lines.push('');
}

lines.push('## Platform & Systems Coverage');
for (const plat of platformMastery) {
  lines.push(`- ${plat.label} (${plat.filterTag}): ${plat.tooltipDetail}`);
}
lines.push('');

lines.push('## Flagship Shipped Product');
lines.push(`### ${featuredProject.name} (${featuredProject.status})`);
lines.push(`- URL: ${featuredProject.url}`);
lines.push(`- Tagline: ${featuredProject.tagline}`);
lines.push(`- Summary: ${featuredProject.description}`);
for (const stat of featuredProject.engineeringStats) {
  lines.push(`- Metric — ${stat.label}: ${stat.value} (${stat.detail})`);
}
lines.push('');

lines.push('## Shipped Systems & Internal Tooling');
for (const proj of builtProjects) {
  lines.push(`### ${proj.name} (${proj.status})`);
  lines.push(`- ID: ${proj.id} (${proj.category}, ${proj.period})`);
  lines.push(`- Kind: ${proj.kind}`);
  lines.push(`- Stack: ${proj.stack.join(', ')}`);
  lines.push(`- Summary: ${proj.summary}`);
  lines.push(`- Metrics: ${proj.metrics}`);
  if (proj.availabilityNote) {
    lines.push(`- Availability: ${proj.availabilityNote}`);
  }
  lines.push('');
}

lines.push('## Professional Experience');
for (const exp of experience) {
  lines.push(`### ${exp.title} @ ${exp.company} (${exp.period})`);
  lines.push(`- Location: ${exp.location}`);
  lines.push(`- Platforms: ${exp.platforms.join(', ')}`);
  if (exp.contractNote) {
    lines.push(`- Note: ${exp.contractNote}`);
  }
  lines.push(`- Summary: ${exp.summary}`);
  for (const h of exp.highlights) {
    lines.push(`- ${h}`);
  }
  lines.push('');
}

lines.push('## Technical Stack & Evidence');
const groupedSkills = new Map();
for (const skill of skillEvidence) {
  if (!groupedSkills.has(skill.category)) {
    groupedSkills.set(skill.category, []);
  }
  groupedSkills.get(skill.category).push(skill);
}
for (const [category, items] of groupedSkills.entries()) {
  lines.push(`### ${category}`);
  for (const item of items) {
    lines.push(`- ${item.name} [${item.classification}]: ${item.derivedFrom}`);
  }
  lines.push('');
}

fs.writeFileSync(outPath, `${lines.join('\n').trimEnd()}\n`, 'utf8');
console.log(
  `Synced ${path.relative(rootDir, outPath)} (${ROLE_LENSES.length} roles, ${experience.length} roles in timeline).`
);
