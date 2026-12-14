/** Shown when MongoDB can't be reached, with the most likely fix. */
export function DbError() {
  return (
    <div role="alert" className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-950">
      <h2 className="font-semibold">Can&apos;t reach the database</h2>
      <p className="mt-2 text-sm leading-relaxed">
        The dashboard couldn&apos;t connect to MongoDB, so nothing can be loaded or saved right
        now. The public site keeps showing your built-in projects meanwhile. Check that{" "}
        <code>MONGODB_URI</code> is set, and that MongoDB Atlas allows connections from this
        machine (Atlas → Network Access).
      </p>
    </div>
  );
}
