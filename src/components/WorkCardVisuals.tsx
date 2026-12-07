import React from "react";
import { Activity, Database, FileText, LocateFixed, MapPin, ShieldCheck } from "lucide-react";

export const FinanceNerMockup: React.FC = () => (
  <div className="mt-6 mx-auto w-[92%] max-w-[360px] rounded-t-[26px] border-[5px] border-b-0 border-[#141414] bg-white shadow-2xl overflow-hidden text-[#141414] translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
    {/* Device top bar */}
    <div className="bg-[#141414] px-4 py-2 flex items-center justify-between">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#F67CB8]" />
        <span className="w-2 h-2 rounded-full bg-[#FFBF3C]" />
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
      </div>
      <span className="font-mono text-[10px] text-white/80 tracking-wide">
        finance-insight-ner
      </span>
    </div>

    {/* Inner Extractor Preview */}
    <div className="p-4 space-y-3 bg-gradient-to-b from-white to-amber-50/40">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#141414]">
          <FileText className="w-3.5 h-3.5 text-pink-600" />
          <span>Unstructured Financial Report</span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-pink-100 text-pink-700 font-mono text-[9px] font-bold">
          NLP · NER
        </span>
      </div>

      {/* Highlighted NER spans */}
      <div className="rounded-xl border border-neutral-200 bg-white p-3 text-[11px] leading-relaxed text-neutral-700 shadow-xs">
        &ldquo;Annual{" "}
        <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold border border-amber-300">
          Revenue [FIN_METRIC]
        </span>{" "}
        expanded across core segments per the{" "}
        <span className="px-1.5 py-0.5 rounded bg-purple-100 text-purple-900 font-semibold border border-purple-300">
          Quarterly Report [DOC]
        </span>
        , structuring{" "}
        <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 font-semibold border border-emerald-300">
          Key Indicators [ENTITY]
        </span>
        .&rdquo;
      </div>

      {/* Structured output bar */}
      <div className="grid grid-cols-3 gap-2 pt-0.5">
        <div className="rounded-lg bg-neutral-950 text-white p-2">
          <div className="text-[9px] text-neutral-400 font-mono">ENTITY</div>
          <div className="text-[11px] font-bold text-[#FFBF3C]">Revenue</div>
        </div>
        <div className="rounded-lg bg-neutral-100 p-2">
          <div className="text-[9px] text-neutral-500 font-mono">PIPELINE</div>
          <div className="text-[11px] font-bold text-neutral-900">NLP Parse</div>
        </div>
        <div className="rounded-lg bg-pink-50 border border-pink-200 p-2">
          <div className="text-[9px] text-pink-600 font-mono">OUTPUT</div>
          <div className="text-[11px] font-bold text-pink-900">Structured</div>
        </div>
      </div>
    </div>
  </div>
);

export const UebaSecurityMockup: React.FC = () => (
  <div className="mt-6 mx-auto w-[92%] max-w-[360px] rounded-t-[24px] border border-b-0 border-white/15 bg-[#15161B] shadow-2xl overflow-hidden text-white translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
    {/* Header bar */}
    <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between bg-[#1B1D24]">
      <div className="inline-flex items-center gap-2">
        <ShieldCheck className="w-3.5 h-3.5 text-[#4B6BF5]" />
        <span className="font-mono text-[10px] font-semibold text-neutral-200">
          UEBA · RISK ENGINE
        </span>
      </div>
      <span className="inline-flex items-center gap-1 text-[9px] font-mono text-emerald-400">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        KAFKA LIVE
      </span>
    </div>

    <div className="p-4 space-y-3">
      {/* Dual ML detector row */}
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-white/5 border border-white/10 p-2.5">
          <div className="text-[9px] font-mono text-neutral-400">DETECTOR 01</div>
          <div className="text-[11px] font-bold text-white mt-0.5">
            Isolation Forest
          </div>
          <div className="mt-1.5 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div className="w-4/5 h-full bg-[#4B6BF5] rounded-full" />
          </div>
        </div>
        <div className="rounded-lg bg-white/5 border border-white/10 p-2.5">
          <div className="text-[9px] font-mono text-neutral-400">DETECTOR 02</div>
          <div className="text-[11px] font-bold text-white mt-0.5">
            Autoencoders
          </div>
          <div className="mt-1.5 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div className="w-3/4 h-full bg-[#F67CB8] rounded-full" />
          </div>
        </div>
      </div>

      {/* Telemetry activity bars */}
      <div className="rounded-lg bg-[#0D0E12] border border-white/10 p-3">
        <div className="flex items-center justify-between text-[10px] text-neutral-400 font-mono mb-2">
          <span className="inline-flex items-center gap-1">
            <Activity className="w-3 h-3 text-[#FFBF3C]" />
            Entity Activity Stream
          </span>
          <span>Logstash / Fluentd</span>
        </div>
        <div className="flex items-end gap-1.5 h-9">
          {[35, 52, 40, 68, 45, 90, 55, 42, 76, 48, 60, 38].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className={`flex-1 rounded-t-sm ${h > 80
                ? "bg-[#F67CB8]"
                : h > 65
                  ? "bg-[#FFBF3C]"
                  : "bg-[#4B6BF5]/75"
                }`}
            />
          ))}
        </div>
      </div>

      {/* Storage triad */}
      <div className="flex items-center justify-between gap-1.5 text-[9px] font-mono text-neutral-300">
        <span className="flex-1 text-center py-1 rounded bg-white/5 border border-white/10">
          PostgreSQL
        </span>
        <span className="flex-1 text-center py-1 rounded bg-white/5 border border-white/10">
          Elasticsearch
        </span>
        <span className="flex-1 text-center py-1 rounded bg-white/5 border border-white/10">
          Redis
        </span>
      </div>
    </div>
  </div>
);

export const GeoAttendanceMockup: React.FC = () => (
  <div className="mt-6 mx-auto w-[92%] max-w-[360px] rounded-t-[26px] border-[5px] border-b-0 border-[#141414] bg-white shadow-2xl overflow-hidden text-[#141414] translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
    {/* Device top bar */}
    <div className="bg-[#141414] px-4 py-2 flex items-center justify-between">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#F67CB8]" />
        <span className="w-2 h-2 rounded-full bg-[#FFBF3C]" />
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
      </div>
      <span className="font-mono text-[10px] text-white/80 tracking-wide">
        geo-fence-attendance
      </span>
    </div>

    <div className="p-4 space-y-3 bg-gradient-to-b from-white to-indigo-50/40">
      <div className="flex items-center justify-between pb-2.5 border-b border-neutral-200">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#4B6BF5] text-white flex items-center justify-center">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-extrabold">Geo-Fence Check-In</div>
            <div className="text-[10px] text-neutral-500 font-mono">
              GPS · Java Validation · MySQL
            </div>
          </div>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
          Verified
        </span>
      </div>

      <div className="grid grid-cols-12 gap-3 items-center">
        {/* Stylized radar / boundary */}
        <div className="col-span-5 aspect-square rounded-xl bg-indigo-50 border border-indigo-200 relative flex items-center justify-center overflow-hidden">
          <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#4B6BF5]/50 flex items-center justify-center">
            <div className="w-11 h-11 rounded-full bg-[#4B6BF5]/20 border border-[#4B6BF5] flex items-center justify-center">
              <span className="w-3 h-3 rounded-full bg-[#4B6BF5] ring-4 ring-[#4B6BF5]/25" />
            </div>
          </div>
          <span className="absolute bottom-1.5 right-2 font-mono text-[8px] font-bold text-indigo-700">
            ZONE OK
          </span>
        </div>

        {/* Validation flow steps */}
        <div className="col-span-7 space-y-2 text-[11px]">
          <div className="flex items-center gap-2 rounded-lg bg-neutral-100 px-2.5 py-1.5">
            <LocateFixed className="w-3.5 h-3.5 text-[#4B6BF5] shrink-0" />
            <span className="font-semibold">1. Live GPS Capture</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-neutral-100 px-2.5 py-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="font-semibold">2. Java Geo-Fence</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-[#141414] text-white px-2.5 py-1.5">
            <Database className="w-3.5 h-3.5 text-[#FFBF3C] shrink-0" />
            <span className="font-semibold">3. MySQL Saved</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);
