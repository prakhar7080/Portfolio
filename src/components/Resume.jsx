import React from 'react';
import { FileText, ExternalLink } from 'lucide-react';

// Paste your Google Drive resume link here.
const RESUME_LINK = 'https://drive.google.com/file/d/18x8oL6Kt_AUs0EOAAcY80jKhK9QHE_-M/view?usp=sharing';

const getPreviewUrl = (url) => {
  if (!url) return '';

  const match = url.match(/\/file\/d\/([^/]+)/);
  if (match?.[1]) {
    return `https://drive.google.com/file/d/${match[1]}/preview`;
  }

  return url;
};

const Resume = () => {
  const previewUrl = getPreviewUrl(RESUME_LINK);
  const hasResume = RESUME_LINK.trim().length > 0;

  return (
    <section id="resume" className="py-20 max-w-7xl mx-auto px-6">
      <div className="mb-8 flex items-center justify-between gap-4 flex-wrap">
        <h2 className="text-3xl font-bold text-white flex items-center gap-4">
          <span className="text-indigo-500 font-mono text-xl">05.</span> Resume
        </h2>
        {hasResume && (
          <a
            href={RESUME_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors"
          >
            Open Resume
            <ExternalLink size={16} />
          </a>
        )}
      </div>

      {!hasResume ? (
        <div className="rounded-3xl border border-dashed border-white/10 bg-slate-900/30 p-10 text-center text-slate-400">
          <FileText size={30} className="mx-auto mb-4 text-indigo-400" />
          <p className="font-semibold text-slate-300">Resume link not added yet.</p>
          <p className="mt-2 text-sm">
            Add your Google Drive PDF link inside <code>RESUME_LINK</code> in
            <code> src/components/Resume.jsx</code> and it will appear here.
          </p>
        </div>
      ) : (
        <div className="rounded-3xl overflow-hidden border border-white/10 bg-slate-900/40 w-full max-w-4xl mx-auto">
          <iframe
            src={previewUrl}
            title="Resume Preview"
            className="w-full h-[560px] md:h-[680px]"
            loading="lazy"
          />
        </div>
      )}
    </section>
  );
};

export default Resume;
