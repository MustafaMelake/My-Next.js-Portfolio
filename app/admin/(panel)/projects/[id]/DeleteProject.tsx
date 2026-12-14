"use client";

import { useState, useTransition } from "react";
import { deleteProject } from "@/lib/admin/actions";
import { Button } from "@/components/ui/button";

export function DeleteProject({ id, title }: { id: string; title: string }) {
  const [confirming, setConfirming] = useState(false);
  const [pending, start] = useTransition();

  return (
    <section className="mt-12 rounded-2xl border border-red-200 bg-white p-6">
      <h2 className="font-semibold">Delete this project</h2>
      <p className="mt-1 text-sm text-slate-600">
        To take it off the site but keep it here, untick “Show on the site” instead. Deleting
        can&apos;t be undone.
      </p>
      {confirming ? (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <p className="text-sm font-medium">Delete “{title}” for good?</p>
          <Button
            variant="destructive"
            className="rounded-full"
            disabled={pending}
            onClick={() => start(() => deleteProject(id))}
          >
            {pending ? "Deleting…" : "Delete project"}
          </Button>
          <Button variant="ghost" className="rounded-full" onClick={() => setConfirming(false)}>
            Keep it
          </Button>
        </div>
      ) : (
        <Button variant="outline" className="mt-4 rounded-full border-red-200 text-red-700" onClick={() => setConfirming(true)}>
          Delete project
        </Button>
      )}
    </section>
  );
}
