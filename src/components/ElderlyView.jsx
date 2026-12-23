import React, { useState, useRef } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Send,
  PhoneCall,
  MapPin,
  CheckCircle2,
  Clock,
  Sparkles,
  Heart,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { ELDERLY_PROFILE, QUICK_VOICE_PROMPTS } from '../data/mockData';
import { analyzeCantoneseInput, speakCantonese } from '../utils/aiMatcher';

export default function ElderlyView({ requests, onCreateVoiceRequest, compact = false }) {
  const [isListening, setIsListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [inputText, setInputText] = useState('');
  const [speechHint, setSpeechHint] = useState('點擊下方大圓掣講廣東話，或直接撳快捷示範掣');
  const [conversation, setConversation] = useState([
    {
      id: 'welcome',
      role: 'ai',
      text: `${ELDERLY_PROFILE.name}早晨呀！我係你嘅社區 AI 語音管家「阿智」。今日想預約陪診、申請愛心麵包蔬菜，定係查詢保良局中心活動呀？隨時同我講廣東話就得㗎喇！`,
      tags: ['🎙️ 支援廣東話語音', `📍 ${ELDERLY_PROFILE.address}`],
      time: '剛剛',
    },
  ]);

  const recognitionRef = useRef(null);

  const handleProcessUtterance = (utteranceText) => {
    if (!utteranceText.trim()) return;

    const nowStr = new Date().toLocaleTimeString('zh-HK', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'elder',
      text: utteranceText,
      time: nowStr,
    };

    const result = analyzeCantoneseInput(utteranceText, ELDERLY_PROFILE);

    let createdReqId = null;
    if (result.shouldCreateTask) {
      createdReqId = onCreateVoiceRequest({
        elderName: ELDERLY_PROFILE.name,
        elderAge: ELDERLY_PROFILE.age,
        district: ELDERLY_PROFILE.district,
        location: ELDERLY_PROFILE.address,
        distanceMeters: 280,
        category: result.category,
        urgency: result.urgency,
        title: result.taskTitle,
        transcript: `「${utteranceText}」`,
        aiSummary: result.aiSummary,
        requiredSkills: result.requiredSkills,
        matchScore: result.matchScore,
        matchReasons: result.matchReasons,
      });
    }

    const aiMsg = {
      id: `ai-${Date.now() + 1}`,
      role: 'ai',
      text: result.cantoneseReply,
      tags: result.extractedTags,
      urgency: result.urgency,
      linkedRequestId: createdReqId,
      time: nowStr,
    };

    setConversation((prev) => [aiMsg, userMsg, ...prev]);
    setInputText('');

    if (voiceEnabled) {
      setIsSpeaking(true);
      speakCantonese(result.cantoneseReply, true, () => setIsSpeaking(false));
    }
  };

  const toggleMicrophone = () => {
    const SpeechRecognition =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (!SpeechRecognition) {
      setSpeechHint('此瀏覽器未啟用麥克風語音 API，請點擊下方「廣東話語音快捷示範」或輸入文字體驗！');
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'zh-HK';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setSpeechHint('正在聆聽廣東話... 請講出你的需要（例如：我想約聽朝去廣華醫院陪診）');
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setSpeechHint(`成功辨識廣東話：「${transcript}」`);
        handleProcessUtterance(transcript);
      };

      recognition.onerror = () => {
        setIsListening(false);
        setSpeechHint('未能讀取麥克風（可改按下方「一鍵廣東話示範」按鈕立即體驗完整流程）');
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
      setSpeechHint('請點擊下方「一鍵廣東話示範」按鈕體驗語音互動');
    }
  };

  // 篩選屬於陳秀英婆婆的最新求助/預約進度
  const myRequests = requests.filter((r) => r.elderName === ELDERLY_PROFILE.name);

  return (
    <div className="space-y-5">
      {/* 長者身份與安心狀態欄 (適老化大字高對比設計) */}
      <div className="rounded-3xl border-2 border-amber-200 bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-amber-500 text-3xl font-bold text-white shadow-md">
              👵
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {ELDERLY_PROFILE.name}（{ELDERLY_PROFILE.age} 歲）
                </h2>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-800">
                  ● 社區關愛連線中
                </span>
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-base font-medium text-slate-700">
                <MapPin className="h-4 w-4 text-amber-600" />
                {ELDERLY_PROFILE.address}｜{ELDERLY_PROFILE.livingStatus}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => {
                if (voiceEnabled && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                  window.speechSynthesis.cancel();
                  setIsSpeaking(false);
                }
                setVoiceEnabled(!voiceEnabled);
              }}
              className={`flex items-center gap-2 rounded-2xl border-2 px-4 py-2.5 text-base font-bold transition ${
                voiceEnabled
                  ? 'border-amber-400 bg-white text-amber-900 shadow-sm'
                  : 'border-slate-300 bg-slate-100 text-slate-500'
              }`}
            >
              {voiceEnabled ? <Volume2 className="h-5 w-5 text-amber-600" /> : <VolumeX className="h-5 w-5" />}
              {voiceEnabled ? '廣東話朗讀：開' : '廣東話朗讀：關'}
            </button>

            <button
              onClick={() =>
                handleProcessUtterance('我而家喺屋企突然覺得有啲頭暈同埋心口翳，想搵附近義工或者社工快啲聯絡我！')
              }
              className="flex items-center gap-2 rounded-2xl bg-rose-600 px-4 py-2.5 text-base font-extrabold text-white shadow-md shadow-rose-600/30 transition hover:bg-rose-700 active:scale-95"
            >
              <PhoneCall className="h-5 w-5" />
              一鍵平安求助
            </button>
          </div>
        </div>
      </div>

      <div className={`grid gap-5 ${compact ? 'grid-cols-1' : 'lg:grid-cols-12'}`}>
        {/* 左側：超大廣東話語音按鈕 + 快捷語音示範 */}
        <div className={`${compact ? '' : 'lg:col-span-6'} flex flex-col justify-between rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm`}>
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-sm font-bold text-amber-900">
              <Sparkles className="h-4 w-4 text-amber-600" />
              廣東話 AI 語音管家「阿智」
            </span>
            <h3 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              有咩需要，撳掣講句廣東話
            </h3>
            <p className="mt-1.5 text-base text-slate-600">{speechHint}</p>

            {/* Giant Mic Button */}
            <div className="my-7 flex flex-col items-center justify-center">
              <div className="relative flex items-center justify-center">
                {(isListening || isSpeaking) && (
                  <span
                    className={`animate-pulse-ring absolute inline-flex h-36 w-36 rounded-full ${
                      isListening ? 'bg-rose-400' : 'bg-amber-400'
                    }`}
                  />
                )}
                <button
                  onClick={toggleMicrophone}
                  className={`relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full text-white shadow-xl transition-transform active:scale-95 ${
                    isListening
                      ? 'bg-gradient-to-br from-rose-500 to-red-600 shadow-rose-500/40'
                      : 'bg-gradient-to-br from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-amber-500/35'
                  }`}
                >
                  {isListening ? (
                    <>
                      <MicOff className="h-11 w-11" />
                      <span className="mt-1.5 text-base font-extrabold">點擊停止</span>
                    </>
                  ) : (
                    <>
                      <Mic className="h-11 w-11" />
                      <span className="mt-1.5 text-base font-extrabold">撳掣講嘢</span>
                    </>
                  )}
                </button>
              </div>

              {/* Waveform indicator */}
              {(isListening || isSpeaking) && (
                <div className="mt-4 flex items-center gap-1.5 rounded-full bg-amber-50 px-4 py-1.5 text-sm font-bold text-amber-800">
                  <div className="flex h-6 items-center gap-1">
                    <span className="wave-bar-1 w-1 rounded-full bg-amber-500" />
                    <span className="wave-bar-2 w-1 rounded-full bg-amber-500" />
                    <span className="wave-bar-3 w-1 rounded-full bg-amber-500" />
                    <span className="wave-bar-4 w-1 rounded-full bg-amber-500" />
                    <span className="wave-bar-5 w-1 rounded-full bg-amber-500" />
                  </div>
                  <span>{isListening ? '正在收聽廣東話...' : '阿智正在用廣東話回覆你...'}</span>
                </div>
              )}
            </div>
          </div>

          {/* 4 Large Quick Demo Buttons for Pitching */}
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
                👇 一鍵廣東話語音情境示範（免麥克風亦可即按即試）
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {QUICK_VOICE_PROMPTS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleProcessUtterance(item.utterance)}
                  className={`flex flex-col items-start rounded-2xl border-2 p-3.5 text-left transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] ${item.badgeColor}`}
                >
                  <span className="text-lg font-extrabold">{item.label}</span>
                  <span className="mt-0.5 text-sm font-medium opacity-90">{item.sublabel}</span>
                </button>
              ))}
            </div>

            {/* Manual Cantonese Text Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleProcessUtterance(inputText);
              }}
              className="mt-4 flex gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="或者直接打字輸入廣東話（例如：我想約聽日去明愛醫院睇醫生）..."
                className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-base font-medium text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none"
              />
              <button
                type="submit"
                className="flex shrink-0 items-center gap-1.5 rounded-2xl bg-slate-900 px-5 py-3 text-base font-bold text-white transition hover:bg-slate-800"
              >
                <Send className="h-4 w-4" />
                傳送
              </button>
            </form>
          </div>
        </div>

        {/* 右側：即時義工配對進度 + 廣東話對話紀錄 */}
        <div className={`${compact ? '' : 'lg:col-span-6'} flex flex-col gap-5`}>
          {/* Live Status Tracker for Elderly's Requests */}
          <div className="rounded-3xl border-2 border-teal-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-xl font-extrabold text-slate-900">
                <UserCheck className="h-6 w-6 text-teal-600" />
                我嘅社區支援進度（實時更新）
              </h3>
              <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
                與義工端即時同步
              </span>
            </div>

            {myRequests.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-5 text-center text-base font-medium text-slate-500">
                暫時未有新登記。你可以點擊左邊「預約陪診」或「申請惜食物資」試下 AI 即時配對！
              </div>
            ) : (
              <div className="space-y-3">
                {myRequests.slice(0, 3).map((req) => (
                  <div
                    key={req.id}
                    className={`rounded-2xl border-2 p-4 transition-all ${
                      req.urgency === 'high'
                        ? 'border-rose-300 bg-rose-50/70'
                        : req.status === 'matched'
                        ? 'border-teal-300 bg-teal-50/60'
                        : req.status === 'completed'
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-amber-200 bg-amber-50/50'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-lg font-extrabold text-slate-900">{req.title}</span>
                      {req.status === 'pending' && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-200 px-3 py-1 text-sm font-extrabold text-amber-950">
                          <Clock className="h-4 w-4 animate-spin" />
                          AI 正在呼叫附近義工...
                        </span>
                      )}
                      {req.status === 'matched' && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-3.5 py-1 text-sm font-extrabold text-white shadow-sm">
                          <CheckCircle2 className="h-4 w-4" />
                          義工已接單跟進！
                        </span>
                      )}
                      {req.status === 'completed' && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-1 text-sm font-extrabold text-white">
                          <Heart className="h-4 w-4" />
                          服務已圓滿完成
                        </span>
                      )}
                    </div>

                    {req.matchedVolunteer ? (
                      <p className="mt-2 rounded-xl bg-white/90 px-3.5 py-2.5 text-base font-bold text-teal-900 ring-1 ring-teal-200">
                        🤝 負責義工：{req.matchedVolunteer}（距離你 280 米，預計 5-8 分鐘內聯絡/到達）
                      </p>
                    ) : (
                      <p className="mt-1.5 text-base text-slate-700">
                        已通知富昌邨 300 米內認證青年義工及保良局社區中心（AI 配對度 {req.matchScore}%）
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 廣東話對話記錄 */}
          <div className="flex-1 rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-3 text-lg font-extrabold text-slate-800">🗣️ 語音對話及 AI 分析紀錄</h3>
            <div className="max-h-[340px] space-y-3 overflow-y-auto pr-1">
              {conversation.map((msg) => (
                <div
                  key={msg.id}
                  className={`rounded-2xl p-4 ${
                    msg.role === 'ai'
                      ? msg.urgency === 'high'
                        ? 'border-2 border-rose-300 bg-rose-50 text-slate-900'
                        : 'border border-amber-200 bg-amber-50/70 text-slate-900'
                      : 'ml-6 bg-slate-900 text-white'
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between text-xs font-bold opacity-75">
                    <span>{msg.role === 'ai' ? '🤖 阿智（廣東話 AI 助手）' : `👵 ${ELDERLY_PROFILE.name}`}</span>
                    <span>{msg.time}</span>
                  </div>
                  <p className="text-lg font-semibold leading-relaxed">{msg.text}</p>

                  {msg.tags && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {msg.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-slate-700 shadow-sm ring-1 ring-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {msg.role === 'ai' && (
                    <button
                      onClick={() => speakCantonese(msg.text, true)}
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-sm font-bold text-amber-800 ring-1 ring-amber-300 transition hover:bg-amber-100"
                    >
                      <Volume2 className="h-4 w-4" />
                      重聽廣東話語音
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
