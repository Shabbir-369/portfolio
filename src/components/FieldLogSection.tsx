import { useMemo, useState } from 'react';
import { Award, Camera, FileCheck2, FileText, ZoomIn } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { CERTIFICATES, EVENT_PHOTOS } from '../data/media';
import { LightboxAsset } from './MediaLightbox';

interface FieldLogSectionProps {
  onOpenLightbox: (asset: LightboxAsset) => void;
}

export function FieldLogSection({ onOpenLightbox }: FieldLogSectionProps) {
  const [photoScope, setPhotoScope] = useState<'all' | 'confirmed' | 'community'>('all');

  const filteredPhotos = useMemo(() => {
    if (photoScope === 'confirmed') return EVENT_PHOTOS.filter((p) => p.confirmedEvent);
    if (photoScope === 'community') return EVENT_PHOTOS.filter((p) => !p.confirmedEvent);
    return EVENT_PHOTOS;
  }, [photoScope]);

  return (
    <section
      id="fieldlog"
      className="relative px-5 sm:px-8 lg:px-14 pt-24 pb-28 text-[#111419]"
    >
      <div className="mx-auto w-full max-w-7xl space-y-16">
        {/* Top split: Left open window for 3D Award Totem & Archival Frames; Right Editorial Intro */}
        <div className="grid lg:grid-cols-12 gap-10 items-center min-h-[48vh]">
          <div className="lg:col-span-5 h-56 lg:h-[380px] pointer-events-none flex items-end">
            <div className="pointer-events-auto rounded-2xl glass-panel-light px-4 py-2.5 hidden sm:block">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#C86432]">
                Chamber 05 · Field Log & Archive
              </p>
              <p className="text-xs text-[#111419]/75 mt-0.5">
                Click any suspended 3D frame to enlarge
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 pointer-events-auto rounded-3xl glass-panel-light p-6 sm:p-8 shadow-xl shadow-[#111419]/5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C86432] mb-2">
              05 · Hackathons, Certificates & Community
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.04] tracking-tight mb-4">
              Building in public, shipping under deadlines, learning with Indore’s dev community.
            </h2>
            <p className="text-sm sm:text-base text-[#111419]/75 leading-relaxed">
              Verified records from eight hackathons and showcases—including 1st place at
              CodeSprint ’26 and Top 10 at HACK IT BROS ’26—paired with six supplied
              certificates and fourteen field photographs. Event attributions remain strictly
              faithful to the supplied archive notes.
            </p>
          </div>
        </div>

        {/* Hackathons & Achievements Timeline */}
        <div className="pointer-events-auto space-y-5">
          <div className="flex items-center gap-2.5 border-b border-[#111419]/12 pb-3">
            <Award className="w-5 h-5 text-[#C86432]" />
            <h3 className="font-serif text-3xl">Hackathons & Achievements (8)</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {ACHIEVEMENTS.map((entry) => {
              const isHighlight = entry.type === 'Award' || entry.type === 'Top 10';
              return (
                <article
                  key={entry.id}
                  className={`rounded-2xl glass-panel-light p-5 transition-all ${
                    isHighlight ? 'border-[#C86432]/45 shadow-md shadow-[#C86432]/5' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        entry.type === 'Award'
                          ? 'bg-[#C86432] text-[#F4F1EA]'
                          : entry.type === 'Top 10'
                            ? 'bg-[#111419] text-[#F4F1EA]'
                            : 'bg-[#111419]/8 text-[#111419]/75'
                      }`}
                    >
                      {entry.type}
                    </span>
                    <span className="font-mono text-xs text-[#111419]/60">
                      {entry.year}
                    </span>
                  </div>

                  <h4 className="font-serif text-2xl leading-tight">{entry.title}</h4>
                  <p className="font-mono text-[11px] text-[#C86432] mt-1">
                    {entry.organization}
                  </p>
                  <p className="text-sm text-[#111419]/78 mt-2.5 leading-relaxed">
                    {entry.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Certificates Vault (All 6 Certificates) */}
        <div className="pointer-events-auto space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#111419]/12 pb-3">
            <div className="flex items-center gap-2.5">
              <FileCheck2 className="w-5 h-5 text-[#2E7D5B]" />
              <h3 className="font-serif text-3xl">Verified Certificates ({CERTIFICATES.length})</h3>
            </div>
            <p className="font-mono text-xs text-[#111419]/60">
              Click any certificate to inspect · PDF downloads available where supplied
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATES.map((cert) => (
              <article
                key={cert.id}
                className="group rounded-2xl glass-panel-light overflow-hidden flex flex-col justify-between hover:border-[#C86432]/45 transition-all"
              >
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        src: cert.imageSrc,
                        title: cert.title,
                        subtitle: `${cert.issuer} · ${cert.dateOrYear}`,
                        caption: cert.notes,
                        pdfSrc: cert.pdfSrc,
                        credentialId: cert.credentialId,
                      })
                    }
                    className="relative block w-full aspect-[4/3] overflow-hidden bg-[#E6DFD2] focus:outline-none"
                  >
                    <img
                      src={cert.imageSrc}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 rounded-full bg-[#111419]/80 text-[#F4F1EA] p-1.5 opacity-90 group-hover:bg-[#C86432] transition-colors">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <div className="p-4 space-y-1.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#C86432]">
                      {cert.dateOrYear}
                    </p>
                    <h4 className="font-serif text-xl leading-snug">{cert.title}</h4>
                    <p className="text-xs text-[#111419]/70">{cert.issuer}</p>
                    {cert.credentialId && (
                      <p className="font-mono text-[11px] text-[#111419]/60 pt-0.5">
                        ID: {cert.credentialId}
                      </p>
                    )}
                  </div>
                </div>

                {cert.pdfSrc && (
                  <div className="px-4 pb-4 pt-1">
                    <a
                      href={cert.pdfSrc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#111419]/8 hover:bg-[#111419] hover:text-[#F4F1EA] px-3 py-1.5 font-mono text-[11px] transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Open Original PDF</span>
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Event & Community Photo Archive (14 Photos) */}
        <div className="pointer-events-auto space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#111419]/12 pb-3">
            <div className="flex items-center gap-2.5">
              <Camera className="w-5 h-5 text-[#C86432]" />
              <div>
                <h3 className="font-serif text-3xl">
                  Event & Community Gallery ({EVENT_PHOTOS.length})
                </h3>
                <p className="text-xs text-[#111419]/65 mt-0.5">
                  Community photographs without an explicitly named event in the archive remain accurately marked unspecified.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'All (14)' },
                  { id: 'confirmed', label: 'Named Events (6)' },
                  { id: 'community', label: 'Community Archive (8)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPhotoScope(tab.id)}
                  className={`rounded-xl px-3 py-1.5 font-mono text-xs transition-colors ${
                    photoScope === tab.id
                      ? 'bg-[#111419] text-[#F4F1EA]'
                      : 'bg-[#111419]/7 text-[#111419]/75 hover:bg-[#111419]/12'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: photo.imageSrc,
                    title: photo.title,
                    subtitle: photo.eventContext,
                    caption: photo.caption,
                  })
                }
                className="group text-left rounded-2xl glass-panel-light overflow-hidden hover:border-[#C86432]/50 transition-all focus:outline-none"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E5DFD2]">
                  <img
                    src={photo.imageSrc}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-2 left-2 rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider backdrop-blur-md ${
                      photo.confirmedEvent
                        ? 'bg-[#111419]/80 text-[#F4F1EA]'
                        : 'bg-[#F4F1EA]/88 text-[#111419]/80'
                    }`}
                  >
                    {photo.confirmedEvent ? 'Event' : 'Community'}
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-xs font-semibold text-[#111419] line-clamp-1">
                    {photo.title}
                  </p>
                  <p className="font-mono text-[10px] text-[#111419]/60 line-clamp-1 mt-0.5">
                    {photo.eventContext}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
