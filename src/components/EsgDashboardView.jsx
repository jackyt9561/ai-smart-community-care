import React from 'react';
import {
  Leaf,
  Users,
  ShieldCheck,
  TrendingUp,
  PackageCheck,
  Sparkles,
  Clock,
  AlertTriangle,
  Building2,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { DISTRICT_ANALYTICS } from '../data/mockData';

export default function EsgDashboardView({
  esgMetrics,
  surplusItems,
  requests,
  onAllocateSurplus,
  onAllocateAllSurplus,
}) {
  const readySurplusCount = surplusItems.filter((item) => item.remainingQty > 0).length;

  const categoryDistribution = [
    {
      label: '醫療陪診及健康覆診',
      pct: 38,
      color: 'bg-blue-500',
      note: '公院覆診攙扶、取藥及血壓跟進',
    },
    {
      label: '惜食物資及基層日用品配對',
      pct: 34,
      color: 'bg-emerald-500',
      note: '企業剩餘麵包、蔬果及護理包順路派送',
    },
    {
      label: '數碼共融及社區活動查詢',
      pct: 18,
      color: 'bg-amber-500',
      note: '醫健通教學、保良局中心茶聚報名',
    },
    {
      label: '緊急身體不適及平安求助',
      pct: 10,
      color: 'bg-rose-500',
      note: '300米內鄰近義工 + 當值社工雙重響應',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/25 px-3 py-1 text-xs font-bold text-indigo-200 ring-1 ring-indigo-400/30">
              <Sparkles className="h-3.5 w-3.5" />
              保良局社福網絡 × 企業夥伴 ESG 實時數據中樞
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              AI 智慧社區資源調度與 ESG 影響力儀表板
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              整合社區長者日常語音需求數據、義工配對效率及企業剩餘物資減碳追蹤，提供可審計的 ESG 數據報告。
            </p>
          </div>

          {readySurplusCount > 0 && (
            <button
              onClick={onAllocateAllSurplus}
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-emerald-500/25 transition hover:from-emerald-600 hover:to-teal-600 active:scale-95"
            >
              <Sparkles className="h-4 w-4" />
              AI 一鍵調配全部待派剩餘物資 ({readySurplusCount} 批)
            </button>
          )}
        </div>
      </div>

      {/* 4 Core E-S-G KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-emerald-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="rounded-xl bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-800">
              Environment 環境 (E)
            </span>
            <Leaf className="h-5 w-5 text-emerald-600" />
          </div>
          <div className="mt-3 text-3xl font-extrabold text-slate-900">
            {esgMetrics.carbonSavedKg.toFixed(1)} <span className="text-base font-bold text-slate-500">kg CO₂e</span>
          </div>
          <p className="mt-1 text-xs font-semibold text-emerald-700">
            已拯救 {esgMetrics.foodSavedKg.toFixed(1)} kg 企業剩餘食物及日用品
          </p>
        </div>

        <div className="rounded-3xl border border-blue-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="rounded-xl bg-blue-100 px-2.5 py-1 text-xs font-extrabold text-blue-800">
              Social 社會共融 (S)
            </span>
            <Users className="h-5 w-5 text-blue-600" />
          </div>
          <div className="mt-3 text-3xl font-extrabold text-slate-900">
            {esgMetrics.beneficiariesServed}{' '}
            <span className="text-base font-bold text-slate-500">受惠人次</span>
          </div>
          <p className="mt-1 text-xs font-semibold text-blue-700">
            平均求助配對響應時間：2.8 分鐘（跨代服務 {esgMetrics.volunteerHours.toFixed(1)} 小時）
          </p>
        </div>

        <div className="rounded-3xl border border-indigo-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="rounded-xl bg-indigo-100 px-2.5 py-1 text-xs font-extrabold text-indigo-800">
              Governance 管治透明 (G)
            </span>
            <ShieldCheck className="h-5 w-5 text-indigo-600" />
          </div>
          <div className="mt-3 text-3xl font-extrabold text-slate-900">
            95.8% <span className="text-base font-bold text-slate-500">配對準確率</span>
          </div>
          <p className="mt-1 text-xs font-semibold text-indigo-700">
            100% 物資簽收數碼追蹤・零重複派發浪費
          </p>
        </div>

        <div className="rounded-3xl border border-amber-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="rounded-xl bg-amber-100 px-2.5 py-1 text-xs font-extrabold text-amber-900">
              Live Queue 即時工單
            </span>
            <TrendingUp className="h-5 w-5 text-amber-600" />
          </div>
          <div className="mt-3 text-3xl font-extrabold text-slate-900">
            {requests.length} <span className="text-base font-bold text-slate-500">宗活躍個案</span>
          </div>
          <p className="mt-1 text-xs font-semibold text-amber-700">
            待接單 {requests.filter((r) => r.status === 'pending').length} 宗｜跟進/完成{' '}
            {requests.filter((r) => r.status !== 'pending').length} 宗
          </p>
        </div>
      </div>

      {/* Corporate Surplus AI Matching Hub */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="flex items-center gap-2 text-xl font-extrabold text-slate-900">
              <Building2 className="h-5 w-5 text-indigo-600" />
              企業剩餘物資 AI 精準配對中心（減少浪費 × 支援基層）
            </h3>
            <p className="text-xs text-slate-500 sm:text-sm">
              根據到期時限、長者健康飲食標籤（如低糖軟餐）及家庭人口結構，自動配對最迫切受惠者並派發順路義工任務。
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {surplusItems.map((item) => {
            const allocatedPct = Math.round(((item.totalQty - item.remainingQty) / item.totalQty) * 100);
            const isDone = item.remainingQty === 0;

            return (
              <div
                key={item.id}
                className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                  isDone ? 'border-emerald-200 bg-emerald-50/40' : 'border-slate-200 bg-slate-50/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wide text-indigo-700">
                      {item.partner}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        isDone
                          ? 'bg-emerald-100 text-emerald-800'
                          : item.expiryHours <= 6
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      <Clock className="h-3 w-3" />
                      {isDone ? '已全數精準派發' : `距最佳領取時限 ${item.expiryHours} 小時`}
                    </span>
                  </div>

                  <h4 className="mt-1.5 text-base font-extrabold text-slate-900">{item.itemName}</h4>
                  <p className="mt-1 text-xs text-slate-600">📍 領取點：{item.pickupLocation}</p>
                  <p className="mt-1 text-xs text-slate-600">🎯 AI 配對對象：{item.targetGroup}</p>

                  {/* Progress Bar */}
                  <div className="mt-3">
                    <div className="mb-1 flex justify-between text-xs font-bold">
                      <span className="text-slate-700">
                        已配對 {item.totalQty - item.remainingQty} / {item.totalQty} {item.unit} ({allocatedPct}%)
                      </span>
                      <span className="text-emerald-700">
                        每{item.unit}減碳 {item.carbonSavedPerUnit} kg CO₂e
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-500"
                        style={{ width: `${allocatedPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-2">
                  {isDone ? (
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" />
                      AI 已完成配對並生成電子領取憑證及義工派送路線
                    </div>
                  ) : (
                    <button
                      onClick={() => onAllocateSurplus(item.id)}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.99] sm:text-sm"
                    >
                      <PackageCheck className="h-4 w-4" />
                      執行 AI 精準配對（剩餘 {item.remainingQty} {item.unit}）
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Analytics Row: Demand Breakdown + Predictive Alert + District Table */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Demand Category Breakdown & AI Forecast */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-extrabold text-slate-900">📊 社區語音需求數據分類佔比</h3>
            <p className="mt-0.5 text-xs text-slate-500">提取自廣東話 AI 語音助手自然語言分析標籤</p>
            <div className="mt-4 space-y-3.5">
              {categoryDistribution.map((cat) => (
                <div key={cat.label}>
                  <div className="flex justify-between text-xs font-bold text-slate-800 sm:text-sm">
                    <span>{cat.label}</span>
                    <span>{cat.pct}%</span>
                  </div>
                  <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${cat.color}`} style={{ width: `${cat.pct}%` }} />
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500">{cat.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Predictive AI Insight Card */}
          <div className="rounded-3xl border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-5 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-extrabold text-amber-900">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              AI 未來 7 日社區需求預測預警 (Predictive Analytics)
            </div>
            <p className="mt-2 text-xs leading-relaxed text-amber-950 sm:text-sm">
              結合天文台氣溫預測（下週氣溫將降至 <strong>13°C</strong>）及過往屋邨求助數據，模型預測<strong>深水埗及觀塘獨居長者</strong>對「上門熱食支援」及「心血管/血壓覆診陪診」需求將上升 <strong>+28%</strong>。
            </p>
            <div className="mt-3 rounded-xl bg-white/80 p-3 text-xs font-bold text-slate-800 ring-1 ring-amber-200">
              💡 系統建議行動：提前向餐飲夥伴鎖定 150 張熱餐券，並向大專義工發送週末陪診加成積分邀請。
            </div>
          </div>
        </div>

        {/* Right: District Analytics Table */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">🗺️ 重點服務地區實時配對表現</h3>
              <p className="text-xs text-slate-500">涵蓋高齡化公共屋邨及基層家庭集中社區</p>
            </div>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
              數據每 5 分鐘自動聚合
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="pb-3 font-bold">服務地區</th>
                  <th className="pb-3 font-bold">登記長者/家庭</th>
                  <th className="pb-3 font-bold">今日求助/預約</th>
                  <th className="pb-3 font-bold">AI 配對成功率</th>
                  <th className="pb-3 font-bold">首要需求類別</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {DISTRICT_ANALYTICS.map((row) => (
                  <tr key={row.district} className="hover:bg-slate-50/80">
                    <td className="py-3.5 font-extrabold text-slate-900">{row.district}</td>
                    <td className="py-3.5 font-semibold text-slate-700">{row.elderlyCount} 戶</td>
                    <td className="py-3.5">
                      <span className="font-bold text-slate-900">{row.requestsToday} 宗</span>
                      <span className="ml-1.5 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                        {row.trend}
                      </span>
                    </td>
                    <td className="py-3.5">
                      <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 font-extrabold text-emerald-800">
                        {row.matchRate}%
                      </span>
                    </td>
                    <td className="py-3.5 text-xs font-semibold text-slate-600">{row.topNeed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ESG Report Export Callout */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-900 p-4 text-white">
            <div>
              <div className="text-sm font-extrabold">企業合作夥伴 ESG 審計摘要（支援 HKEX ESG 披露指標）</div>
              <div className="mt-0.5 text-xs text-slate-300">
                自動量化範疇三減廢減碳（Scope 3 Waste Reduction）與社區投資受惠人數，吸引更多商業機構捐贈剩餘資源。
              </div>
            </div>
            <span className="rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold text-emerald-300">
              ● API 數據串接就緒
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
