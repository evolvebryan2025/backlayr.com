import fs from 'fs';
import path from 'path';
import OutreachClient from './OutreachClient';

type ManifestEntry = {
  id: string;
  title: string;
  file: string;
  type: string;
  description: string;
};

const CONTENT_DIR = path.join(process.cwd(), '..', '..', 'content', 'outreach');

function readManifest(): ManifestEntry[] {
  const manifestPath = path.join(CONTENT_DIR, 'index.json');
  const raw = fs.readFileSync(manifestPath, 'utf-8');
  return JSON.parse(raw) as ManifestEntry[];
}

function readMarkdown(filename: string): string {
  const filePath = path.join(CONTENT_DIR, filename);
  return fs.readFileSync(filePath, 'utf-8');
}

export const metadata = {
  title: 'Outreach Library',
  description: 'Internal outreach templates for Backlayr partner sales.',
};

export default function OutreachPage() {
  const manifest = readManifest();

  const items = manifest.map((entry) => ({
    ...entry,
    content: readMarkdown(entry.file),
  }));

  return <OutreachClient items={items} />;
}
