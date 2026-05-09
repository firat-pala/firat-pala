import Shell from "./_components/shell";

const roles = [
  "2D Illustrator",
  "Graphic Designer",
  "UI Designer",
  "Motion Designer",
];

export default function Home() {
  return (
    <Shell>
      <section className="py-12 sm:py-16 md:py-24">
        <div className="text-center">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.4em] text-red uppercase">
            Hello — I&apos;m
          </p>
          <h2 className="mt-4 text-4xl sm:text-6xl md:text-7xl font-black leading-[0.95] tracking-tight">
            Building stories
            <br />
            <span className="marker inline-block">visually</span>, one
            <br />
            frame at a time.
          </h2>

          <ul className="mt-8 flex flex-wrap justify-center gap-x-3 gap-y-2 text-sm sm:text-base text-ink/70">
            {roles.map((role, i) => (
              <li key={role} className="flex items-center gap-3">
                <span>{role}</span>
                {i < roles.length - 1 && (
                  <span aria-hidden className="text-red">
                    ·
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Shell>
  );
}
