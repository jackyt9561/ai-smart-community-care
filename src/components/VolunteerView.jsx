import React, { useState } from 'react';
import {
  MapPin,
  Sparkles,
  CheckCircle2,
  Clock,
  Award,
  ShieldAlert,
  Navigation,
  HeartHandshake,
  BadgeCheck,
  ArrowRight,
} from 'lucide-react';
import { VOLUNTEER_PROFILE } from '../data/mockData';

export default function VolunteerView({
  requests,
  volunteerStats,
  onAcceptRequest,
  onCompleteRequest,
  compact = false,
}) {
  const [filter, setFilter] = useState('all'); // all | pending | mine | completed

  const filteredRequests = requests.filter((r) => {
    if (filter === 'pending') return r.status === 'pending';
    if (filter === 'mine') return r.status === 'matched';
    if (filter === 'completed') return r.status === 'completed';
    return true;
  });

  const getUrgencyBadge = (urgency, category) => {
    if (urgency === 'high') {
      return (
        <span className="inline-flex animate-pulse items-center gap-1 rounded-full bg-rose-600 px-3 py-1 text-xs font-extrabold text-white shadow-sm">
          <ShieldAlert className="h-3.5 w-3.5" />
          緊急 SOS 求助
        </span>
      );
    }
    if (category === '醫療陪診') {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
          🏥 醫療陪診
        </span>
      );
    }
    if (category === '惜食物資') {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
          🥖 惜食物資派送
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-800">
        🤝 {category}
      </span>
    );
  };

  return (
    <div className="space-y-5">
      {/* Volunteer Header Card */}
      <div className="rounded-3xl bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 p-5 text-white shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-2xl backdrop-blur-sm">
              🧑‍🎓
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-extrabold">{VOLUNTEER_PROFILE.name}</h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {VOLUNTEER_PROFILE.role}
                </span>
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-teal-100 sm:text-sm">
                <Navigation className="h-3.5 w-3.5" />
                當前位置：{VOLUNTEER_PROFILE.district}（鄰近富昌邨・開啟 500m 即時雷達配對）
              </p>
            </div>
          </div>

          {/* Stats Pills */}
          <div className="flex flex-wrap gap-2.5">
            <div className="rounded-2xl bg-white/15 px-4 py-2 backdrop-blur-sm">
              <div className="text-[11px] text-teal-100">跨代服務時數</div>
              <div className="text-lg font-extrabold">{volunteerStats.serviceHours.toFixed(1)} 小時</div>
            </div>
            <div className="rounded-2xl bg-white/15 px-4 py-2 backdrop-blur-sm">
              <div className="text-[11px] text-teal-100">已完成支援</div>
              <div className="text-lg font-extrabold">{volunteerStats.completedTasks} 次</div>
            </div>
            <div className="rounded-2xl bg-amber-400/95 px-4 py-2 text-slate-950 shadow-sm">
              <div className="flex items-center gap-1 text-[11px] font-bold">
                <Award className="h-3 w-3" />
                ESG 社區積分
              </div>
              <div className="text-lg font-extrabold">{volunteerStats.esgPoints} pts</div>
            </div>
          </div>
        </div>

        {/* Skill Tags */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t border-white/15 pt-3 text-xs">
          <span className="text-teal-100">已認證技能標籤：</span>
          {VOLUNTEER_PROFILE.skills.map((skill) => (
            <span key={skill} className="rounded-full bg-white/15 px-2.5 py-0.5 font-semibold">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5 rounded-2xl bg-slate-200/75 p-1">
          {[
            { id: 'all', label: `全部推薦 (${requests.length})` },
            {
              id: 'pending',
              label: `待接單 (${requests.filter((r) => r.status === 'pending').length})`,
            },
            {
              id: 'mine',
              label: `跟進中 (${requests.filter((r) => r.status === 'matched').length})`,
            },
            {
              id: 'completed',
              label: `已完成 (${requests.filter((r) => r.status === 'completed').length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition sm:text-sm ${
                filter === tab.id
                  ? 'bg-white text-teal-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Sparkles className="h-3.5 w-3.5 text-teal-600" />
          依 AI 多維度配對分數及緊急度自動排序
        </span>
      </div>

      {/* Task Feed */}
      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'md:grid-cols-2'}`}>
        {filteredRequests.map((req) => (
          <div
            key={req.id}
            className={`flex flex-col justify-between rounded-3xl border-2 bg-white p-5 shadow-sm transition-all ${
              req.urgency === 'high' && req.status === 'pending'
                ? 'border-rose-400 ring-4 ring-rose-500/15'
                : req.status === 'matched'
                ? 'border-teal-300'
                : req.status === 'completed'
                ? 'border-slate-200 opacity-85'
                : 'border-slate-200 hover:border-teal-300'
            }`}
          >
            <div>
              {/* Top Row: Badges + AI Match Score */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  {getUrgencyBadge(req.urgency, req.category)}
                  <span className="text-xs font-semibold text-slate-400">{req.createdAt}</span>
                </div>

                <div className="flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-extrabold text-teal-800 ring-1 ring-teal-600/20">
                  <Sparkles className="h-3.5 w-3.5 text-teal-600" />
                  AI 配對度 {req.matchScore}%
                </div>
              </div>

              {/* Title & Beneficiary */}
              <h3 className="mt-3 text-lg font-extrabold text-slate-900">{req.title}</h3>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600 sm:text-sm">
                <span>👤 對象：{req.elderName}（{req.elderAge}歲）</span>
                <span className="inline-flex items-center gap-1 text-teal-700">
                  <MapPin className="h-3.5 w-3.5" />
                  {req.location}（距你 {req.distanceMeters}m）
                </span>
              </div>

              {/* Original Voice Quote */}
              <div className="mt-3 rounded-2xl bg-amber-50/80 p-3 text-xs text-amber-950 ring-1 ring-amber-200/80 sm:text-sm">
                <span className="font-bold">🎙️ 長者廣東話原音摘要：</span>
                <span className="italic">{req.transcript}</span>
              </div>

              {/* AI Summary & Explainable Reasons */}
              <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                <strong className="text-slate-800">🤖 AI 行動建議：</strong>
                {req.aiSummary}
              </p>

              {req.matchReasons && (
                <div className="mt-3 rounded-2xl bg-slate-50 p-3">
                  <div className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    AI 演算法推薦原因
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {req.matchReasons.map((reason, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="mt-0.5 text-teal-600">✓</span>
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Action Footer */}
            <div className="mt-4 border-t border-slate-100 pt-4">
              {req.status === 'pending' && (
                <button
                  onClick={() => onAcceptRequest(req.id, VOLUNTEER_PROFILE.name)}
                  className={`flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-extrabold text-white shadow-md transition active:scale-[0.99] ${
                    req.urgency === 'high'
                      ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-600/25'
                      : 'bg-teal-600 hover:bg-teal-700 shadow-teal-600/25'
                  }`}
                >
                  <HeartHandshake className="h-4 w-4" />
                  立即接單跟進（即時通知長者）
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}

              {req.status === 'matched' && (
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700">
                    <Clock className="h-4 w-4" />
                    跟進義工：{req.matchedVolunteer}
                  </span>
                  <button
                    onClick={() => onCompleteRequest(req.id)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-700 sm:text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    完成服務並記錄 ESG 時數 (+50 pts)
                  </button>
                </div>
              )}

              {req.status === 'completed' && (
                <div className="flex items-center justify-between text-xs font-bold text-emerald-700">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" />
                    已由 {req.matchedVolunteer || VOLUNTEER_PROFILE.name} 完成服務
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-emerald-800">
                    已計入 ESG 報告
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
