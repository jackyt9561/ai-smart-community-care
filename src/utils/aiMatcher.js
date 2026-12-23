/**
 * AI 廣東話語義理解與社區資源精準配對引擎 (Demo Simulation Engine)
 * 結合自然語言關鍵字意圖分析 + 地理距離、技能、緊急度多維度加權評分
 */

export function analyzeCantoneseInput(text, elderProfile) {
  const normalized = text.trim();

  // 1. 緊急求助 / 身體不適 (SOS / Emergency)
  if (/(救命|頭暈|跌親|跌倒|痛|唔舒服|心口|血壓|流血|緊急|暈|幫手呀)/.test(normalized) && !/(陪診|覆診|醫院)/.test(normalized)) {
    return {
      intent: 'sos',
      category: '緊急關懷求助',
      urgency: 'high',
      shouldCreateTask: true,
      taskTitle: `【緊急求助】${elderProfile.name} 報稱身體不適需即時跟進`,
      aiSummary: `語音情緒與關鍵字偵測為「高緊急度」：長者於${elderProfile.address}報稱身體不適（${elderProfile.healthNotes}）。已即時推送最高優先級警報予 300 米內急救義工及保良局當值社工。`,
      requiredSkills: ['急救/社工支援', '廣東話/潮州話'],
      matchScore: 99,
      matchReasons: [
        '最高優先級 SOS 通道：自動喚醒 300 米內最近在線義工（距離 280 米）',
        '同時通報保良局深水埗長者中心當值社工電話跟進',
        '義工熟悉長者潮州話及高血壓病史背景'
      ],
      cantoneseReply: `${elderProfile.name}你唔好驚，坐低抖順條氣先！我已經即刻通知咗距離你屋企只有兩百八十米嘅青年義工林同學，同埋保良局中心社工李姑娘，佢哋一分鐘內會打電話俾你同埋趕過嚟！如果非常辛苦，我亦可以即刻幫你接通九九九。`,
      extractedTags: ['🚨 高緊急度 SOS', `📍 ${elderProfile.address}`, '⚡ 280米內義工即時喚醒'],
    };
  }

  // 2. 醫療陪診 (Medical Escort)
  if (/(陪診|覆診|睇醫生|醫院|診所|攞藥|眼科|內科|骨科)/.test(normalized)) {
    const hospitalMatch = normalized.match(/(廣華醫院|明愛醫院|瑪嘉烈醫院|伊利沙伯醫院|深水埗診所)/);
    const hospital = hospitalMatch ? hospitalMatch[1] : '區內公立醫院';

    return {
      intent: 'medical',
      category: '醫療陪診',
      urgency: 'medium',
      shouldCreateTask: true,
      taskTitle: `預約${hospital}覆診上門攙扶及陪診`,
      aiSummary: `AI 已提取醫療出行需求：陪同${elderProfile.name}（${elderProfile.age}歲，膝蓋退化需攙扶）由${elderProfile.address}前往${hospital}覆診及取藥。`,
      requiredSkills: ['醫療陪診認證', '廣東話/潮州話'],
      matchScore: 97,
      matchReasons: [
        '地理鄰近：義工林子軒距離富昌邨僅 280 米（步行 4 分鐘）',
        '技能與語言雙重匹配：持有醫療陪診認證，並懂廣東話及潮州話',
        '跨代共融加分：曾服務同屋邨長者獲 4.95 星信賴評分'
      ],
      cantoneseReply: `收到喇，${elderProfile.name}！我已經幫你登記咗去${hospital}嘅陪診服務。AI 已經為你精準配對緊附近兩百八十米、識講潮州話同廣東話嘅青年義工林同學，佢一接單我就即刻語音通知你！`,
      extractedTags: ['🏥 醫療陪診預約', `📍 前往：${hospital}`, '🤖 AI 配對度 97%'],
    };
  }

  // 3. 惜食物資 / 日用品支援 (Surplus Food & Daily Necessities)
  if (/(麵包|菜|買餸|食物|食嘢|肚餓|福袋|物資|日用品|白米|熱餐|惜食)/.test(normalized)) {
    return {
      intent: 'surplus',
      category: '惜食物資',
      urgency: 'low',
      shouldCreateTask: true,
      taskTitle: '配對企業剩餘愛心麵包及新鮮蔬果包上門派送',
      aiSummary: `AI 資源配對引擎已鎖定「美心低糖軟熟麵包禮袋 1 份」及「百佳惜食新鮮蔬果包 1 份」（距到期尚有 3.5 小時），安排鄰近義工順路送上${elderProfile.address}，減少長者雨天出行風險並避免食物浪費。`,
      requiredSkills: ['惜食派送', '廣東話'],
      matchScore: 94,
      matchReasons: [
        '企業剩餘物資精準鎖定：符合長者低糖軟熟飲食建議',
        '環保減碳效益：在到期前 3.5 小時完成派送，減少 2.95 kg 碳排放',
        '義工順路路線重疊率達 92%，無需額外交通成本'
      ],
      cantoneseReply: `${elderProfile.name}放心啦，唔使特登落街淋雨呀！AI 啱啱幫你配對到附近美心捐出嘅低糖軟麵包，同埋百佳嘅新鮮惜食蔬菜包，已經幫你留起咗一份，安排緊附近義工陣間順路送上門俾你！`,
      extractedTags: ['🥖 企業剩餘物資配對', '🌱 減少 2.95kg 碳排放', '🚚 義工順路上門'],
    };
  }

  // 4. 社區中心活動與服務查詢 (Community Service Inquiry - Instant Answer, no urgent volunteer dispatch needed unless requested)
  if (/(活動|中心|保良局|量血壓|茶聚|講座|時間|查詢|服務)/.test(normalized)) {
    return {
      intent: 'info',
      category: '社區資訊查詢',
      urgency: 'low',
      shouldCreateTask: false,
      cantoneseReply: `${elderProfile.name}你好呀！保良局深水埗長者中心聽日朝早十點至十二點有「免費護士量血壓及健康諮詢」，下午兩點半仲有「青年教長者用 AI 傾偈茶聚」，費用全免㗎！如果你需要義工陪你行過去，隨時同我講聲就得喇。`,
      extractedTags: ['📅 保良局社區活動查詢', '🩺 免費量血壓 10:00', '🤝 跨代茶聚 14:30'],
    };
  }

  // 5. 通用關懷與需求登記 (General Community Care Fallback)
  return {
    intent: 'general',
    category: '社區關懷支援',
    urgency: 'low',
    shouldCreateTask: true,
    taskTitle: `長者語音日常支援需求：${normalized.slice(0, 18)}${normalized.length > 18 ? '...' : ''}`,
    aiSummary: `AI 已記錄${elderProfile.name}的語音訴求：「${normalized}」，並配對深水埗區青年義工上門或致電跟進了解。`,
    requiredSkills: ['廣東話', '長者關懷'],
    matchScore: 92,
    matchReasons: [
      '同區 300 米內活躍青年義工即時可跟進',
      '促進跨代溝通與社區支援效率'
    ],
    cantoneseReply: `明白呀，${elderProfile.name}！我已經幫你記低咗你嘅需要：「${normalized}」，並且透過 AI 通知咗附近嘅青年義工同埋社區中心跟進，好快就會有人聯絡你㗎喇！`,
    extractedTags: ['💬 廣東話語音需求登記', `📍 ${elderProfile.district}`, '🤖 AI 智能派單中'],
  };
}

export function speakCantonese(text, enabled = true, onEnd) {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();

    // 優先揀選香港廣東話語音 (zh-HK / yue-HK)
    const hkVoice =
      voices.find((v) => /zh[-_]HK/i.test(v.lang) || /yue/i.test(v.lang) || /Hong Kong|Cantonese/i.test(v.name)) ||
      voices.find((v) => /zh[-_]TW/i.test(v.lang)) ||
      voices.find((v) => /zh/i.test(v.lang));

    if (hkVoice) {
      utterance.voice = hkVoice;
      utterance.lang = hkVoice.lang;
    } else {
      utterance.lang = 'zh-HK';
    }

    // 適度調慢語速，方便長者清晰聆聽
    utterance.rate = 0.94;
    utterance.pitch = 1.02;
    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }
    window.speechSynthesis.speak(utterance);
  } catch {
    if (onEnd) onEnd();
  }
}
