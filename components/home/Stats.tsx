import StatsGrid from "./StatsGrid";

export default function Stats() {
  return (
    <section aria-label="Studio statistics" className="px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1600px]">
        <StatsGrid />
      </div>
    </section>
  );
}
