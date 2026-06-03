import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextRequest, NextResponse } from "next/server";

const htmlFiles = new Set([
  "preview.html",
  "systems.html",
  "mobile-tech.html",
  "all-projects.html"
]);

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ file: string }> }
) {
  const { file } = await context.params;

  if (!htmlFiles.has(file)) {
    return new NextResponse("Not found", { status: 404 });
  }

  const html = await readFile(join(process.cwd(), file), "utf8");

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8"
    }
  });
}
