import { Suspense } from "react";
import { ComparisonLayout } from "@/components/comparison/ComparisonLayout";

interface PageProps {
  searchParams: Promise<{
    left?: string;
    right?: string;
  }>;
}

export default async function ComparePage({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="px-6 pt-5 pb-2">
        <h1 className="text-base font-medium text-gray-600">
          Feature Comparison Viewer
        </h1>
      </header>
      <Suspense>
        <ComparisonLayout
          initialLeft={params.left ?? null}
          initialRight={params.right ?? null}
        />
      </Suspense>
    </main>
  );
}
