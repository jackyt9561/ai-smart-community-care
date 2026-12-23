import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ElderlyView from './components/ElderlyView';
import VolunteerView from './components/VolunteerView';
import EsgDashboardView from './components/EsgDashboardView';
import {
  INITIAL_REQUESTS,
  INITIAL_SURPLUS_ITEMS,
  VOLUNTEER_PROFILE,
} from './data/mockData';
import { CheckCircle2, Sparkles } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState('elderly'); // elderly | volunteer | esg | split
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [surplusItems, setSurplusItems] = useState(INITIAL_SURPLUS_ITEMS);
  const [toast, setToast] = useState(null);

  const [volunteerStats, setVolunteerStats] = useState({
    completedTasks: VOLUNTEER_PROFILE.completedTasks,
    serviceHours: VOLUNTEER_PROFILE.serviceHours,
    esgPoints: VOLUNTEER_PROFILE.esgPoints,
  });

  const [esgMetrics, setEsgMetrics] = useState({
    carbonSavedKg: 428.6,
    foodSavedKg: 312.4,
    beneficiariesServed: 1284,
    volunteerHours: 1842.5,
  });

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 4500);
  };

  // 1. 長者透過廣東話語音發出需求 -> AI 自動建立配對任務並推送至義工端及後台
  const handleCreateVoiceRequest = (newReqData) => {
    const newId = `REQ-2027-${Math.floor(100 + Math.random() * 899)}`;
    const newRequest = {
      id: newId,
      ...newReqData,
      status: 'pending',
      createdAt: '剛剛（語音即時生成）',
      matchedVolunteer: null,
    };

    setRequests((prev) => [newRequest, ...prev]);
    showToast(
      `🎙️ AI 已分析長者廣東話語音並生成工單【${newRequest.category}】，已即時推送予 300m 內鄰近義工！`
    );
    return newId;
  };

  // 2. 義工點擊接單 -> 長者端即時顯示負責義工與預計到達時間
  const handleAcceptRequest = (reqId, volunteerName) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === reqId
          ? { ...req, status: 'matched', matchedVolunteer: volunteerName }
          : req
      )
    );
    showToast(`🤝 ${volunteerName} 已接單！長者端畫面已即時同步顯示義工預計到達時間。`);
  };

  // 3. 義工完成服務 -> 自動累計跨代服務時數、ESG 社區積分及 NGO 受惠指標
  const handleCompleteRequest = (reqId) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === reqId ? { ...req, status: 'completed' } : req))
    );
    setVolunteerStats((prev) => ({
      completedTasks: prev.completedTasks + 1,
      serviceHours: prev.serviceHours + 1.5,
      esgPoints: prev.esgPoints + 50,
    }));
    setEsgMetrics((prev) => ({
      ...prev,
      beneficiariesServed: prev.beneficiariesServed + 1,
      volunteerHours: prev.volunteerHours + 1.5,
    }));
    showToast('🎉 服務已完成！已自動更新義工 ESG 積分及保良局社區影響力數據。');
  };

  // 4. NGO / 企業後台一鍵執行剩餘物資 AI 配對 -> 更新減碳數據並生成派送任務
  const handleAllocateSurplus = (surplusId) => {
    const target = surplusItems.find((s) => s.id === surplusId);
    if (!target || target.remainingQty <= 0) return;

    const qty = target.remainingQty;
    const addedCarbon = qty * target.carbonSavedPerUnit;
    const addedWeight = qty * target.weightKgPerUnit;

    setSurplusItems((prev) =>
      prev.map((item) =>
        item.id === surplusId
          ? { ...item, remainingQty: 0, aiStatus: 'allocated' }
          : item
      )
    );

    setEsgMetrics((prev) => ({
      ...prev,
      carbonSavedKg: prev.carbonSavedKg + addedCarbon,
      foodSavedKg: prev.foodSavedKg + addedWeight,
      beneficiariesServed: prev.beneficiariesServed + qty,
    }));

    // 同步於義工端新增一宗順路派送任務，體現三端閉環
    const deliveryTask = {
      id: `REQ-SUR-${Math.floor(100 + Math.random() * 899)}`,
      elderName: `${target.pickupLocation.slice(0, 3)}區長者及基層家庭 (${qty}戶)`,
      elderAge: 76,
      district: '深水埗區',
      location: target.pickupLocation,
      distanceMeters: 310,
      category: '惜食物資',
      urgency: 'low',
      title: `【AI 批次調度】${target.partner} - ${target.itemName}`,
      transcript: '「系統根據長者健康檔案及到期時間，自動鎖定剩餘物資並安排順路派送。」',
      aiSummary: `請前往${target.pickupLocation}領取已配對物資，派送予同區行動不便長者，共減少 ${addedCarbon.toFixed(
        1
      )} kg 碳排放。`,
      requiredSkills: ['惜食派送', '廣東話'],
      status: 'pending',
      createdAt: '剛剛（ESG 後台自動派單）',
      matchedVolunteer: null,
      matchScore: 96,
      matchReasons: [
        `趕及最佳時限前 ${target.expiryHours} 小時完成零浪費調配`,
        `預計減少 ${addedCarbon.toFixed(1)} kg CO₂e 溫室氣體排放`,
        '順路義工路線重疊度高，提升最後一哩派送效率',
      ],
    };

    setRequests((prev) => [deliveryTask, ...prev]);
    showToast(
      `🌱 AI 已精準配對 ${qty} ${target.unit}「${target.itemName}」，減碳 +${addedCarbon.toFixed(
        1
      )} kg CO₂e，並已同步派發義工順路任務！`
    );
  };

  const handleAllocateAllSurplus = () => {
    const activeItems = surplusItems.filter((s) => s.remainingQty > 0);
    if (activeItems.length === 0) return;

    let totalCarbon = 0;
    let totalWeight = 0;
    let totalBeneficiaries = 0;

    activeItems.forEach((item) => {
      totalCarbon += item.remainingQty * item.carbonSavedPerUnit;
      totalWeight += item.remainingQty * item.weightKgPerUnit;
      totalBeneficiaries += item.remainingQty;
    });

    setSurplusItems((prev) =>
      prev.map((item) => ({ ...item, remainingQty: 0, aiStatus: 'allocated' }))
    );

    setEsgMetrics((prev) => ({
      ...prev,
      carbonSavedKg: prev.carbonSavedKg + totalCarbon,
      foodSavedKg: prev.foodSavedKg + totalWeight,
      beneficiariesServed: prev.beneficiariesServed + totalBeneficiaries,
    }));

    showToast(
      `⚡ 已一鍵完成 ${activeItems.length} 批企業剩餘物資 AI 配對！合共支援 ${totalBeneficiaries} 戶家庭並減碳 ${totalCarbon.toFixed(
        1
      )} kg CO₂e！`
    );
  };

  const pendingCount = requests.filter((r) => r.status === 'pending').length;
  const urgentCount = requests.filter(
    (r) => r.status === 'pending' && r.urgency === 'high'
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 pb-14">
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        pendingCount={pendingCount}
        urgentCount={urgentCount}
      />

      {/* Live Cross-View Sync Toast */}
      {toast && (
        <div className="mx-auto mt-3 max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-teal-300 bg-teal-950 px-4 py-3 text-xs font-bold text-white shadow-lg sm:text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>{toast}</span>
            </div>
            <button
              onClick={() => setToast(null)}
              className="shrink-0 rounded-lg bg-white/10 px-2.5 py-1 text-xs hover:bg-white/20"
            >
              關閉
            </button>
          </div>
        </div>
      )}

      {/* Main Content Container */}
      <main className="mx-auto mt-5 max-w-7xl px-4 sm:px-6">
        {activeView === 'elderly' && (
          <ElderlyView
            requests={requests}
            onCreateVoiceRequest={handleCreateVoiceRequest}
          />
        )}

        {activeView === 'volunteer' && (
          <VolunteerView
            requests={requests}
            volunteerStats={volunteerStats}
            onAcceptRequest={handleAcceptRequest}
            onCompleteRequest={handleCompleteRequest}
          />
        )}

        {activeView === 'esg' && (
          <EsgDashboardView
            esgMetrics={esgMetrics}
            surplusItems={surplusItems}
            requests={requests}
            onAllocateSurplus={handleAllocateSurplus}
            onAllocateAllSurplus={handleAllocateAllSurplus}
          />
        )}

        {activeView === 'split' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-xs font-bold text-indigo-950 sm:text-sm">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-indigo-600" />
                <span>
                  Pitching 雙屏實時聯動模式：左邊模擬「長者廣東話語音求助」，右邊即時彈出「鄰近義工 AI 配對接單」，最適合演說比賽現場 Demo！
                </span>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              <div className="rounded-3xl border-2 border-amber-300/80 bg-amber-50/30 p-4">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-500 px-3.5 py-1 text-xs font-extrabold text-white">
                  畫面 A：長者無障礙廣東話語音端
                </div>
                <ElderlyView
                  requests={requests}
                  onCreateVoiceRequest={handleCreateVoiceRequest}
                  compact={true}
                />
              </div>

              <div className="rounded-3xl border-2 border-teal-300/80 bg-teal-50/30 p-4">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-teal-600 px-3.5 py-1 text-xs font-extrabold text-white">
                  畫面 B：300米內青年義工智能接單端
                </div>
                <VolunteerView
                  requests={requests}
                  volunteerStats={volunteerStats}
                  onAcceptRequest={handleAcceptRequest}
                  onCompleteRequest={handleCompleteRequest}
                  compact={true}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mx-auto mt-12 max-w-7xl border-t border-slate-200 px-4 pt-6 text-center text-xs text-slate-500 sm:px-6">
        <p className="font-bold text-slate-700">
          智愛同行 CareLink AI — 保良局百人創客馬拉松 2.0 (INNO MAKETHON 2.0) 參賽原型方案
        </p>
        <p className="mt-1">
          跨院校創客團隊：香港浸會大學 (Business Computing & Data Analytics) × 香港理工大學 (AI & Information Engineering)
        </p>
      </footer>
    </div>
  );
}
