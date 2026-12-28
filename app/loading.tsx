export default function Loading() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center" role="status" aria-label="Loading page">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border border-line border-t-bronze" />
        <p className="mt-5 text-[10px] uppercase tracking-[0.35em] text-ash">Developing the frame</p>
      </div>
    </div>
  );
}
