import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs/promises';

// Cache all character data in memory after first full load
let allData: Record<string, unknown> | null = null;

async function getAllData(): Promise<Record<string, unknown>> {
  if (allData) return allData;
  const filePath = path.join(process.cwd(), 'public', 'hanzi-writer-data', 'all.json');
  const raw = await fs.readFile(filePath, 'utf-8');
  allData = JSON.parse(raw);
  return allData!;
}

export async function GET(
  _req: NextRequest,
  { params }: { params: { char: string } }
) {
  const char = decodeURIComponent(params.char);

  try {
    // Try individual file first (faster once server is warm)
    const individualPath = path.join(
      process.cwd(),
      'public',
      'hanzi-writer-data',
      `${char}.json`
    );
    try {
      const raw = await fs.readFile(individualPath, 'utf-8');
      return NextResponse.json(JSON.parse(raw), {
        headers: { 'Cache-Control': 'public, max-age=86400' },
      });
    } catch {
      // Fall back to all.json lookup
      const data = await getAllData();
      if (data[char]) {
        return NextResponse.json(data[char], {
          headers: { 'Cache-Control': 'public, max-age=86400' },
        });
      }
      return NextResponse.json({ error: `No data for ${char}` }, { status: 404 });
    }
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
