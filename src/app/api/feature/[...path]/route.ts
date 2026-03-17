import { NextRequest, NextResponse } from "next/server";

const NEURONPEDIA_BASE = "https://www.neuronpedia.org";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const featurePath = path.join("/");

  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  const apiKey = process.env.NEURONPEDIA_API_KEY;
  if (apiKey) {
    headers["x-api-key"] = apiKey;
  }

  const response = await fetch(
    `${NEURONPEDIA_BASE}/api/feature/${featurePath}`,
    { headers, next: { revalidate: 300 } },
  );

  if (!response.ok) {
    return NextResponse.json(
      { error: `Neuronpedia API error: ${response.statusText}` },
      { status: response.status },
    );
  }

  const data = await response.json();
  return NextResponse.json(data);
}
