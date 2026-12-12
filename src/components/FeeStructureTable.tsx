import React, { useMemo, useState } from 'react';
import { Download, Search } from 'lucide-react';
import { FEE_STRUCTURE_2026, FEE_SUMMARY_2026 } from '../data/ritData';
import { filterFeeRows, formatINR, summarizeFeeRows } from '../utils/catalog';

interface FeeStructureTableProps {
  onApplyCourse?: (courseName: string) => void;
}

const INSTITUTES = ['All', 'RIT MAWANA', 'GCE MAWANA', 'RCL MAWANA', 'RGI MAWANA'] as const;

export const FeeStructureTable: React.FC<FeeStructureTableProps> = ({ onApplyCourse }) => {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<'All' | 'UG' | 'PG'>('All');
  const [institute, setInstitute] = useState<(typeof INSTITUTES)[number]>('All');

  const filtered = useMemo(
    () => filterFeeRows(FEE_STRUCTURE_2026, { query, level, institute }),
    [query, level, institute]
  );

  const filteredSummary = useMemo(() => summarizeFeeRows(filtered), [filtered]);

  return (
    <div className="bg-white border border-[#D8D0C0] rounded-lg overflow-hidden shadow-sm">
      {/* Document Banner Header (styled to match supplied 2026-27 Fee Structure PDF) */}
      <div className="bg-[#0F1F38] text-[#FAF8F3] px-6 py-6 border-b-4 border-[#C8A45D]">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="text-xs font-medium tracking-widest uppercase text-[#C8A45D]">
              Rudra Group of Institutions · NH-34 / NH-119, Mawana Khurd, Meerut (U.P.)
            </div>
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold mt-1 text-white">
              Fee Structure &amp; Sanctioned Intake — Session {FEE_SUMMARY_2026.session}
            </h3>
          </div>
          <a
            href="/docs/Fees2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#C8A45D] text-[#091424] rounded hover:bg-[#DFBE78] transition-colors whitespace-nowrap self-start lg:self-auto"
          >
            <Download className="w-4 h-4" />
            <span>Official Fees 2026-27 PDF</span>
          </a>
        </div>

        {/* Verified Seat Totals Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="bg-[#182E52] border border-[#C8A45D]/30 rounded px-4 py-3">
            <div className="text-xs uppercase tracking-wider text-[#EFE2BF]/80">Undergraduate Seats</div>
            <div className="font-tabular text-2xl font-bold text-white mt-0.5">
              {FEE_SUMMARY_2026.ugSeats.toLocaleString('en-IN')}
            </div>
          </div>
          <div className="bg-[#182E52] border border-[#C8A45D]/30 rounded px-4 py-3">
            <div className="text-xs uppercase tracking-wider text-[#EFE2BF]/80">Postgraduate &amp; Add-On Seats</div>
            <div className="font-tabular text-2xl font-bold text-white mt-0.5">
              {FEE_SUMMARY_2026.pgSeats.toLocaleString('en-IN')}
            </div>
          </div>
          <div className="bg-[#EFE2BF] text-[#0F1F38] rounded px-4 py-3">
            <div className="text-xs uppercase tracking-wider font-semibold text-[#0F1F38]/80">
              Grand Total Seats (UG + PG)
            </div>
            <div className="font-tabular text-2xl font-bold mt-0.5">
              {FEE_SUMMARY_2026.grandTotalSeats.toLocaleString('en-IN')}
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="p-4 sm:p-5 bg-[#FAF8F3] border-b border-[#E5DEC9] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#5A6577] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <label htmlFor="fee-search" className="sr-only">
            Search course or institute
          </label>
          <input
            id="fee-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search course (e.g. BBA, BCA, B.Sc., MBA, LLB)..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-[#D4CCB8] rounded focus:outline-none focus:border-[#0F1F38]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-1 bg-[#EAE3D2] rounded-md" role="group" aria-label="Degree level filter">
            {(['All', 'UG', 'PG'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevel(lvl)}
                className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                  level === lvl ? 'bg-[#0F1F38] text-white' : 'text-[#374151] hover:text-[#0F1F38]'
                }`}
              >
                {lvl === 'All' ? 'All Levels' : lvl}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Institute filter">
            {INSTITUTES.map((inst) => (
              <button
                key={inst}
                type="button"
                onClick={() => setInstitute(inst)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap ${
                  institute === inst
                    ? 'bg-[#0F1F38] text-[#EFE2BF] border-[#0F1F38]'
                    : 'bg-white text-[#374151] border-[#D4CCB8] hover:border-[#0F1F38]'
                }`}
              >
                {inst === 'All' ? 'All Institutes' : inst}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Course-Wise Fees & Intake Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#0F1F38] text-[#FAF8F3] text-xs uppercase tracking-wider">
              <th className="py-3.5 px-4 font-semibold">Institute</th>
              <th className="py-3.5 px-4 font-semibold">Course</th>
              <th className="py-3.5 px-4 font-semibold">Level</th>
              <th className="py-3.5 px-4 font-semibold text-right bg-[#182E52]">Total Intake</th>
              <th className="py-3.5 px-4 font-semibold text-right">Annual Fees (₹)</th>
              {onApplyCourse && <th className="py-3.5 px-4 font-semibold text-right">Action</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E7E1D3] text-sm">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={onApplyCourse ? 6 : 5} className="py-10 text-center text-[#5A6577]">
                  No programs matched your current search or filter criteria.
                </td>
              </tr>
            ) : (
              filtered.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAF8F3] transition-colors">
                  <td className="py-3 px-4 font-medium text-[#0F1F38] whitespace-nowrap">
                    {row.institute}
                  </td>
                  <td className="py-3 px-4 font-medium text-[#1F2937]">
                    <div>{row.course}</div>
                    {row.feeNote && (
                      <div className="text-xs text-[#4B5563] mt-0.5">({row.feeNote})</div>
                    )}
                  </td>
                  <td className="py-3 px-4 text-xs font-medium text-[#5A6577] whitespace-nowrap">
                    {row.level}
                  </td>
                  <td className="py-3 px-4 text-right font-tabular font-semibold text-[#0F1F38] bg-[#FAF4E4]">
                    {row.totalIntake.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 px-4 text-right font-tabular font-semibold text-[#14532D] bg-[#EEF7F1]">
                    {formatINR(row.annualFee)}
                  </td>
                  {onApplyCourse && (
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onApplyCourse(row.course)}
                        className="px-3 py-1 text-xs font-semibold text-[#0F1F38] border border-[#0F1F38]/30 rounded hover:bg-[#0F1F38] hover:text-white transition-colors"
                      >
                        Enquire
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
          <tfoot>
            <tr className="bg-[#EFE2BF] text-[#0F1F38] font-semibold text-sm border-t-2 border-[#C8A45D]">
              <td colSpan={3} className="py-3.5 px-4">
                Filtered Programs Subtotal ({filteredSummary.programCount} programs)
              </td>
              <td className="py-3.5 px-4 text-right font-tabular font-bold">
                {filteredSummary.totalSeats.toLocaleString('en-IN')} Seats
              </td>
              <td colSpan={onApplyCourse ? 2 : 1} className="py-3.5 px-4 text-right text-xs text-[#374151]">
                UG: {filteredSummary.ugSeats.toLocaleString('en-IN')} · PG: {filteredSummary.pgSeats.toLocaleString('en-IN')}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Verification & Institute Distinction Footnotes */}
      <div className="p-4 sm:p-5 bg-[#FAF8F3] border-t border-[#E5DEC9] text-xs text-[#4B5563] space-y-1.5 leading-relaxed">
        <p>
          <strong>Note on MBA Fee:</strong> The MBA annual fee is listed as ₹51,000 and is marked in the 2026-27 source as including AKTU examination fees and registration fees.
        </p>
        <p>
          <strong>Institute Distinction:</strong> Courses are listed under their designated campus units — <strong>RIT MAWANA</strong> (Rudra Institute of Technology), <strong>GCE MAWANA</strong> (Gaurinath College of Education), <strong>RCL MAWANA</strong> (Rudra College of Law), and <strong>RGI MAWANA</strong> (Rudra Group of Institutions). Please confirm the latest applicable fee schedule with the Admission Office before payment.
        </p>
      </div>
    </div>
  );
};
