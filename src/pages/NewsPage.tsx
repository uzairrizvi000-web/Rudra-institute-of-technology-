import React, { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { VERIFIED_NEWS, type NewsItem } from '../data/ritData';

const CATEGORIES: Array<NewsItem['category'] | 'All'> = ['All', 'Admissions', 'Examinations', 'Fellowships', 'Events'];

export const NewsPage: React.FC = () => {
  const [category, setCategory] = useState<NewsItem['category'] | 'All'>('All');

  const items = useMemo(
    () => (category === 'All' ? VERIFIED_NEWS : VERIFIED_NEWS.filter((n) => n.category === category)),
    [category]
  );

  return (
    <div className="pt-32 pb-20 bg-[#FAF8F3]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="border-b border-[#D8D0C0] pb-8">
          <div className="text-xs uppercase tracking-[0.18em] text-[#9E2424] font-semibold">
            Notifications, Circulars &amp; University Results
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F1F38] mt-2">
            News, Events &amp; Examination Notices
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#374151] max-w-3xl leading-relaxed">
            Verified institutional announcements, 2026-27 admission &amp; fellowship updates, and official external university examination portals.
          </p>
        </div>

        {/* Verified University Result & Examination Portals */}
        <section className="bg-[#0F1F38] text-[#FAF8F3] rounded-lg p-6 sm:p-8">
          <h2 className="font-editorial text-2xl font-semibold text-white mb-4">
            Official University Examination &amp; Result Portals
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'CCSU Meerut Portal', url: 'https://www.ccsuniversity.ac.in/', desc: 'UG / PG Registration & Results' },
              { name: 'AKTU Circulars', url: 'https://aktu.ac.in/circulars.html', desc: 'MBA & Technical Circulars' },
              { name: 'BTE Uttar Pradesh', url: 'https://bteup.ac.in/', desc: 'Diploma Board Updates' },
              { name: 'RIT Official Archive', url: 'https://www.ritmrt.in/', desc: 'Sessional Results & PYQs' },
            ].map((portal) => (
              <a
                key={portal.name}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#182E52] border border-[#C8A45D]/30 rounded p-4 hover:border-[#C8A45D] transition-colors block"
              >
                <div className="flex items-center justify-between text-sm font-semibold text-white">
                  <span>{portal.name}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#C8A45D]" />
                </div>
                <div className="text-xs text-[#EFE2BF]/75 mt-1">{portal.desc}</div>
              </a>
            ))}
          </div>
        </section>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter announcements">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold rounded transition-colors ${
                category === cat
                  ? 'bg-[#0F1F38] text-[#EFE2BF]'
                  : 'bg-white border border-[#D8D0C0] text-[#374151] hover:border-[#0F1F38]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Announcements List */}
        <div className="divide-y divide-[#D8D0C0] bg-white border border-[#D8D0C0] rounded-lg px-6 sm:px-8">
          {items.map((item) => (
            <article key={item.id} className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="text-xs text-[#5A6577] font-medium">
                  {item.category} · <span className="font-tabular">{item.date}</span>
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38]">{item.title}</h3>
                <p className="text-sm text-[#4B5563] max-w-3xl leading-relaxed">{item.summary}</p>
              </div>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0F1F38] border border-[#0F1F38]/30 rounded hover:bg-[#FAF8F3] shrink-0 self-start sm:self-center"
                >
                  <span>Official Source</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
