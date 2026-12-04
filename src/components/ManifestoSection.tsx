import { PROFILE } from '../data/profile';

export function ManifestoSection() {
  return (
    <section
      id="manifesto"
      className="relative min-h-[115vh] flex items-center px-5 sm:px-8 lg:px-14 py-24"
    >
      <div className="mx-auto w-full max-w-7xl grid lg:grid-cols-12 gap-10 items-center">
        {/* Left 5 columns left open for the 3D Exploded Ceramic Monolith */}
        <div className="lg:col-span-5 h-56 lg:h-[520px] pointer-events-none flex items-end">
          <div className="pointer-events-auto rounded-2xl glass-panel-light px-4 py-2.5 hidden sm:block">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#C86432]">
              Chamber 02 · Engineering Manifesto
            </p>
            <p className="text-xs text-[#111419]/75 mt-0.5">
              Three stepped monoliths separate as you scroll
            </p>
          </div>
        </div>

        {/* Right 7 columns: Narrative, Principles, Interests & Current Focus */}
        <div className="lg:col-span-7 pointer-events-auto space-y-8">
          <div className="rounded-3xl glass-panel-light p-6 sm:p-8 shadow-xl shadow-[#111419]/5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C86432] mb-2">
              02 · About & Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#111419] leading-[1.06] mb-5">
              Pulling ideas apart to understand what makes them useful.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#111419]/80 leading-relaxed">
              {PROFILE.summaryParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Three Personal Principles */}
          <div className="grid sm:grid-cols-3 gap-4">
            {PROFILE.principles.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl glass-panel-light p-5 hover:border-[#C86432]/40 transition-colors"
              >
                <span className="font-mono text-xs text-[#C86432]">{item.index}</span>
                <h3 className="font-serif text-2xl text-[#111419] mt-1 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#111419]/75 leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          {/* Areas of Interest & Currently Exploring */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl glass-panel-light p-5">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#111419]/60 mb-3">
                Areas of interest
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#111419]/85">
                {PROFILE.areasOfInterest.map((area) => (
                  <li key={area} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C86432] shrink-0" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl glass-panel-light p-5">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#111419]/60 mb-3">
                Currently exploring
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#111419]/85">
                {PROFILE.currentlyExploring.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-[#111419]/[0.04] px-3 py-2"
                  >
                    <span className="font-mono text-[11px] text-[#2D5BFF]">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
