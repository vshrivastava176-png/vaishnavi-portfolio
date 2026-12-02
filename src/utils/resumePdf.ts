import { CREDENTIALS, PROFILE_DATA, PROJECTS, SKILL_GROUPS } from '../data/portfolio';

function escapePdfText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function wrapLine(text: string, maxChars = 84): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

export function buildStarterResumePdfBlob(): Blob {
  const contentOps: string[] = [];
  let y = 748;

  const addLine = (
    text: string,
    font: 'F1' | 'F2',
    size: number,
    leading: number,
    indent = 56
  ) => {
    if (y < 56) return;
    contentOps.push(
      `BT /${font} ${size} Tf ${indent} ${y} Td (${escapePdfText(text)}) Tj ET`
    );
    y -= leading;
  };

  const addWrapped = (
    text: string,
    font: 'F1' | 'F2',
    size: number,
    leading: number,
    indent = 56,
    maxChars = 84
  ) => {
    const lines = wrapLine(text, maxChars);
    for (const line of lines) {
      addLine(line, font, size, leading, indent);
    }
  };

  addLine(PROFILE_DATA.name, 'F2', 20, 24);
  addLine(PROFILE_DATA.tagline, 'F1', 11, 16);
  addLine(
    `Email: ${PROFILE_DATA.contact.emailPlaceholder} (Placeholder)  |  GitHub: github.com/${PROFILE_DATA.contact.githubHandle}`,
    'F1',
    9.5,
    13
  );
  addLine(
    `LinkedIn: linkedin.com/in/${PROFILE_DATA.contact.linkedinLabel}`,
    'F1',
    9.5,
    20
  );

  addLine('EDUCATION', 'F2', 11, 15);
  addLine(
    `${PROFILE_DATA.education.institution} — ${PROFILE_DATA.education.degree}`,
    'F2',
    10,
    14
  );
  addLine(
    `${PROFILE_DATA.education.year}  |  CGPA: ${PROFILE_DATA.education.cgpa}`,
    'F1',
    10,
    20
  );

  addLine('ABOUT', 'F2', 11, 15);
  addWrapped(PROFILE_DATA.aboutSummary, 'F1', 10, 14);
  y -= 8;

  addLine('TECHNICAL SKILLS', 'F2', 11, 15);
  for (const group of SKILL_GROUPS) {
    const names = group.skills.map((s) => s.name).join(', ');
    addLine(`${group.category}: ${names}`, 'F1', 10, 14);
  }
  y -= 8;

  addLine('PROJECTS', 'F2', 11, 15);
  for (const project of PROJECTS) {
    addLine(
      `${project.title} (${project.technologies.join(', ')})`,
      'F2',
      10,
      14
    );
    addWrapped(project.shortDescription, 'F1', 9.5, 13, 66, 80);
    y -= 4;
  }
  y -= 4;

  addLine('CERTIFICATIONS & ACHIEVEMENTS', 'F2', 11, 15);
  for (const item of CREDENTIALS) {
    addWrapped(`${item.title} (${item.type}): ${item.description}`, 'F1', 9.5, 13, 56, 84);
    y -= 3;
  }

  const streamContent = contentOps.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export async function downloadResumePdf(): Promise<'custom' | 'generated'> {
  const customPath = '/Vaishnavi_Shrivastava_Resume.pdf';

  try {
    const response = await fetch(customPath, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';
    if (response.ok && contentType.includes('pdf')) {
      const link = document.createElement('a');
      link.href = customPath;
      link.download = 'Vaishnavi_Shrivastava_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return 'custom';
    }
  } catch {
    // Fallback to clean starter PDF generated from portfolio data
  }

  const blob = buildStarterResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Vaishnavi_Shrivastava_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return 'generated';
}
