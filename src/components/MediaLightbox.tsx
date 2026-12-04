import { useEffect } from 'react';
import { FileText, X } from 'lucide-react';

export interface LightboxAsset {
  src: string;
  title: string;
  subtitle?: string;
  caption?: string;
  pdfSrc?: string;
  credentialId?: string;
}

interface MediaLightboxProps {
  asset: LightboxAsset | null;
  onClose: () => void;
}

export function MediaLightbox({ asset, onClose }: MediaLightboxProps) {
  useEffect(() => {
    if (!asset) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [asset, onClose]);

  if (!asset) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={asset.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0B0D11]/82 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#F4F1EA] text-[#111419] border border-[#111419]/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-[#111419]/10">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl leading-tight">{asset.title}</h3>
            {asset.subtitle && (
              <p className="font-mono text-xs text-[#111419]/65 mt-1">{asset.subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close media viewer"
            className="rounded-xl p-2 border border-[#111419]/15 hover:bg-[#111419]/8 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <div className="overflow-hidden rounded-2xl bg-[#E8E2D5] border border-[#111419]/10">
            <img
              src={asset.src}
              alt={asset.title}
              className="w-full max-h-[64vh] object-contain mx-auto"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1 max-w-2xl">
              {asset.caption && (
                <p className="text-sm text-[#111419]/80 leading-relaxed">{asset.caption}</p>
              )}
              {asset.credentialId && (
                <p className="font-mono text-xs text-[#C86432]">
                  Credential / ID: {asset.credentialId}
                </p>
              )}
            </div>

            {asset.pdfSrc && (
              <a
                href={asset.pdfSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#111419] hover:bg-[#252A32] text-[#F4F1EA] px-4 py-2 text-xs font-mono transition-colors"
              >
                <FileText className="w-4 h-4 text-[#C86432]" />
                <span>Open Original PDF</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
