import { buildLlmsFullMarkdown } from "@/lib/seo/llms";

export async function GET() {
  const markdown = await buildLlmsFullMarkdown();
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "X-Robots-Tag": "index, follow",
    },
  });
}

