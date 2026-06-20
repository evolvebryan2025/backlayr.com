import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import archiver from 'archiver';
import { Readable } from 'stream';

export const dynamic = 'force-dynamic';

export async function GET(): Promise<Response> {
  const docsDir = path.join(process.cwd(), 'public', 'documents');

  let files: string[];
  try {
    files = fs.readdirSync(docsDir).filter((f) => !f.endsWith('.json'));
  } catch {
    return NextResponse.json({ error: 'Documents directory not found.' }, { status: 500 });
  }

  if (files.length === 0) {
    return NextResponse.json({ error: 'No documents available.' }, { status: 404 });
  }

  // Build ZIP in memory via archiver, piped into a Node Readable stream,
  // then returned as a Web API ReadableStream.
  const { readable, writable } = new TransformStream<Uint8Array, Uint8Array>();
  const writer = writable.getWriter();

  const archive = archiver('zip', { zlib: { level: 6 } });

  archive.on('data', (chunk: Buffer) => {
    writer.write(new Uint8Array(chunk)).catch(() => {});
  });

  archive.on('end', () => {
    writer.close().catch(() => {});
  });

  archive.on('error', (err: Error) => {
    writer.abort(err).catch(() => {});
  });

  // Append each file
  for (const filename of files) {
    const filePath = path.join(docsDir, filename);
    archive.file(filePath, { name: filename });
  }

  // Finalize triggers the streaming above
  archive.finalize().catch(() => {});

  return new Response(readable, {
    status: 200,
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': 'attachment; filename="backlayr-documents.zip"',
      'Cache-Control': 'no-store',
    },
  });
}
