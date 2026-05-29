"use client";
import React from "react";

import { processCsv } from "./actions";

export default function Home() {
  const [file, setFile] = React.useState<{
    columns: string[];
    preview: Record<string, unknown>[];
  } | null>(null);

  async function handleSubmit(formData: FormData) {
    const response = await processCsv(formData);
    if (response.success) {
      setFile(response.data);
    }
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans text-zinc-900">
      {!file ? (
        <form
          className="border border-zinc-300 rounded-sm p-4 w-full max-w-lg"
          action={handleSubmit}
        >
          <h1 className="text-xl font-medium">Hello!</h1>

          <div className="flex justify-between mt-4">
            <input name="file" type="file" />
            <input
              type="submit"
              value="Upload"
              className="bg-zinc-800 hover:bg-zinc-900 transition-colors py-2 px-4 text-white rounded-sm hover:cursor-pointer"
            />
          </div>
        </form>
      ) : null}

      {file ? (
        <main className="mt-4 border border-zinc-300 rounded-sm p-4 w-full max-w-lg">
          <h1 className="text-xl font-medium">Preview</h1>
          <p>Columns: {file.columns.join(", ")}</p>
          <pre>Body: {JSON.stringify(file.preview, null, 2)}</pre>

          <div className="flex justify-end gap-3 mt-4">
            <button
              onClick={() => setFile(null)}
              className="border border-zinc-300 bg-zinc-100 text-zinc-600 px-4 py-2 rounded-sm hover:bg-zinc-200 transition-colors hover:cursor-pointer"
            >
              Reset
            </button>
            <button className="border border-emerald-300 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-sm hover:bg-emerald-200 transition-colors hover:cursor-pointer">
              Continue
            </button>
          </div>
        </main>
      ) : null}
    </div>
  );
}
