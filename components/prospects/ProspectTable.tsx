"use client";

import { useState } from "react";
import Link from "next/link";
import { Prospect } from "@/lib/types";
import { IntentScoreBadge } from "./IntentScoreBadge";
import { SignalTypeBadge } from "@/components/signals/SignalBadge";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ArrowUpDown, ArrowUp, ArrowDown, ExternalLink, Phone, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

type SortField = "intentScore" | "name" | "productionVolumeMM" | "lastActivity" | "yearsExperience";
type SortDir = "asc" | "desc";

interface ProspectTableProps {
  prospects: Prospect[];
}

export function ProspectTable({ prospects }: ProspectTableProps) {
  const [sortField, setSortField] = useState<SortField>("intentScore");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  function toggleSort(field: SortField) {
    if (sortField === field) {
      setSortDir(d => d === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  }

  const sorted = [...prospects].sort((a, b) => {
    let aVal: string | number = a[sortField] as string | number;
    let bVal: string | number = b[sortField] as string | number;
    if (typeof aVal === "string") aVal = aVal.toLowerCase();
    if (typeof bVal === "string") bVal = bVal.toLowerCase();
    if (aVal < bVal) return sortDir === "asc" ? -1 : 1;
    if (aVal > bVal) return sortDir === "asc" ? 1 : -1;
    return 0;
  });

  function SortHeader({ field, children }: { field: SortField; children: React.ReactNode }) {
    const active = sortField === field;
    return (
      <button
        onClick={() => toggleSort(field)}
        className={cn(
          "flex items-center gap-1 text-xs font-semibold uppercase tracking-wider hover:text-slate-900 transition-colors",
          active ? "text-slate-900" : "text-slate-500"
        )}
      >
        {children}
        {active
          ? sortDir === "asc" ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />
          : <ArrowUpDown className="w-3 h-3 opacity-40" />
        }
      </button>
    );
  }

  if (prospects.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
        <div className="text-slate-400 text-sm">No prospects match the current filters.</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="text-left px-5 py-3">
                <SortHeader field="name">Name</SortHeader>
              </th>
              <th className="text-left px-4 py-3 hidden md:table-cell">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Company</span>
              </th>
              <th className="text-left px-4 py-3 hidden lg:table-cell">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Location</span>
              </th>
              <th className="text-left px-4 py-3 hidden lg:table-cell">
                <SortHeader field="productionVolumeMM">Volume</SortHeader>
              </th>
              <th className="text-left px-4 py-3 hidden xl:table-cell">
                <SortHeader field="yearsExperience">Exp</SortHeader>
              </th>
              <th className="text-left px-4 py-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Top Signal</span>
              </th>
              <th className="text-left px-4 py-3 hidden sm:table-cell">
                <SortHeader field="lastActivity">Last Activity</SortHeader>
              </th>
              <th className="text-right px-5 py-3">
                <SortHeader field="intentScore">Score</SortHeader>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {sorted.map((prospect) => {
              const topSignal = prospect.signals.sort((a, b) => {
                const order = { high: 0, medium: 1, low: 2 };
                return order[a.strength] - order[b.strength];
              })[0];

              return (
                <tr key={prospect.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-5 py-3.5">
                    <Link href={`/prospects/${prospect.id}`} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold text-xs shrink-0">
                        {prospect.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <div className="font-medium text-slate-900 group-hover:text-indigo-600 transition-colors">
                          {prospect.name}
                        </div>
                        <div className="text-xs text-slate-500">{prospect.title}</div>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <div className="text-slate-700 text-sm">{prospect.company}</div>
                    <div className="text-xs text-slate-400">NMLS #{prospect.nmlsId}</div>
                  </td>
                  <td className="px-4 py-3.5 hidden lg:table-cell">
                    <div className="text-xs text-slate-600">{prospect.location}</div>
                  </td>
                  <td className="px-4 py-3.5 hidden lg:table-cell">
                    <div className="text-xs font-medium text-slate-700">{formatCurrency(prospect.productionVolumeMM)}/yr</div>
                  </td>
                  <td className="px-4 py-3.5 hidden xl:table-cell">
                    <div className="text-xs text-slate-600">{prospect.yearsExperience} yrs</div>
                  </td>
                  <td className="px-4 py-3.5">
                    {topSignal && <SignalTypeBadge type={topSignal.type} size="sm" />}
                  </td>
                  <td className="px-4 py-3.5 hidden sm:table-cell">
                    <div className="text-xs text-slate-500">{formatDate(prospect.lastActivity)}</div>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="hidden group-hover:flex items-center gap-1">
                        <a href={`mailto:${prospect.email}`} className="text-slate-400 hover:text-indigo-500 transition-colors p-1 rounded">
                          <Mail className="w-3.5 h-3.5" />
                        </a>
                        <a href={`tel:${prospect.phone}`} className="text-slate-400 hover:text-indigo-500 transition-colors p-1 rounded">
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                      </div>
                      <IntentScoreBadge score={prospect.intentScore} showLabel={false} />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 text-xs text-slate-500">
        Showing {sorted.length} of {sorted.length} prospects
      </div>
    </div>
  );
}
