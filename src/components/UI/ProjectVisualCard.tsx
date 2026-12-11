import { MapPin } from 'lucide-react';

interface ProjectVisualCardProps {
  type: string;
  accent: string;
}

export function ProjectVisualCard({ type, accent }: ProjectVisualCardProps) {
  if (type === 'map') {
    return (
      <div className="relative h-36 rounded-xl overflow-hidden border border-[#E6D7C3] bg-[#E8EFE2] p-3 flex flex-col justify-between">
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(#5C7C54 1px, transparent 1px), radial-gradient(#D96B27 1px, #E8EFE2 1px)',
            backgroundSize: '20px 20px',
            backgroundPosition: '0 0, 10px 10px'
          }}
        />
        <div className="relative z-10 flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-full bg-white/90 text-[11px] font-semibold text-[#2C221E] shadow-sm flex items-center gap-1.5">
            <MapPin className="w-3 h-3 text-[#D96B27]" /> Live Geospatial Discovery
          </span>
          <span className="px-2 py-0.5 rounded bg-[#5C7C54] text-white text-[10px] font-medium">
            REST API + Auth
          </span>
        </div>
        <div className="relative z-10 grid grid-cols-3 gap-2">
          {['Nearby Hubs', 'Verified Providers', 'Instant Routing'].map((tag, idx) => (
            <div
              key={idx}
              className="bg-white/90 backdrop-blur-sm rounded-lg p-2 border border-[#DFD1BE] text-[10px] font-medium text-[#3D2F2A]"
            >
              <div className="w-2 h-2 rounded-full mb-1" style={{ backgroundColor: accent }} />
              {tag}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'plant') {
    return (
      <div className="relative h-36 rounded-xl overflow-hidden border border-[#E6D7C3] bg-gradient-to-br from-[#EDF3E7] to-[#F7EFE2] p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-full bg-white/90 text-[11px] font-semibold text-[#2C221E] shadow-sm">
            ML Health Diagnostics
          </span>
          <span className="px-2 py-0.5 rounded bg-[#D96B27]/15 text-[#B85314] text-[10px] font-semibold">
            Python Inference
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white/90 rounded-lg p-2.5 border border-[#DFD1BE]">
            <div className="text-[10px] text-[#7A6658]">Condition Analysis</div>
            <div className="text-xs font-bold text-[#3A5A34] mt-0.5">Optimal Hydration & Light</div>
          </div>
          <div className="bg-white/90 rounded-lg p-2.5 border border-[#DFD1BE]">
            <div className="text-[10px] text-[#7A6658]">Care Engine</div>
            <div className="text-xs font-bold text-[#2C221E] mt-0.5">Actionable Care Steps</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-36 rounded-xl overflow-hidden border border-[#E6D7C3] bg-gradient-to-br from-[#F7EDE0] to-[#EFE2D0] p-3 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="px-2.5 py-1 rounded-full bg-white/90 text-[11px] font-semibold text-[#2C221E] shadow-sm">
          NLP Query Pipeline
        </span>
        <span className="px-2 py-0.5 rounded bg-[#2C221E] text-[#FAF5EE] text-[10px] font-medium">
          Natural Language
        </span>
      </div>
      <div className="space-y-1.5">
        <div className="bg-white/85 rounded-lg px-3 py-1.5 text-[11px] text-[#5C493E] border border-[#E3D3BE]">
          Query: &ldquo;Usage &amp; dosage guidance for prescribed medication&rdquo;
        </div>
        <div className="bg-[#2C221E] text-[#FAF5EE] rounded-lg px-3 py-1.5 text-[11px] font-medium">
          Structured, accessible medical reference response
        </div>
      </div>
    </div>
  );
}