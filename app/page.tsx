'use client';

import { Grid } from '@/components/Grid/Grid';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12">
      <div className="container mx-auto">
        <div className="mb-8 text-center my-[10px]">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Interactive Grid System
          </h1>
          <p className="text-gray-600">
            Click boxes to select, drag to move, use the corner handle to resize. 
            Deselect to snap back to grid.
          </p>
        </div>
        <Grid />
      </div>
    </main>
  );
}