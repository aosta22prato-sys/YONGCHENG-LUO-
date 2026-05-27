import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  MessageSquare, 
  Play, 
  Pause, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Activity, 
  FileText, 
  Cpu, 
  UploadCloud, 
  RefreshCw, 
  X, 
  Layers, 
  Terminal, 
  ShieldCheck, 
  Image, 
  Gauge, 
  Clock, 
  Briefcase,
  HelpCircle,
  Award,
  Check,
  ChevronRight,
  Database,
  Building
} from 'lucide-react';
import { RuntimeActionLog, MerchantStore } from '../types';

interface CopilotOverlayProps {
  currentTab: string;
  activeRole: string;
  currentTheme: string;
  onChangeTheme: (theme: 'obsidian_gold' | 'ceramic_white' | 'sage_minimalist') => void;
  setActiveTab: (tab: any) => void;
  setLogs: React.Dispatch<React.SetStateAction<RuntimeActionLog[]>>;
  setMerchants: React.Dispatch<React.SetStateAction<MerchantStore[]>>;
  setApprovals: React.Dispatch<React.SetStateAction<any[]>>;
  approvals: any[];
  systemMode?: 'developer' | 'business';
  isInline?: boolean;
  chatMessages: any[];
}

interface BrainMemoryItem {
  category: string;
  insight: string;
  relevance: number; 
}

export const CopilotOverlay: React.FC<CopilotOverlayProps> = ({
  currentTab,
  activeRole,
  currentTheme,
  onChangeTheme,
  setActiveTab,
  setLogs,
  setApprovals,
  approvals,
  systemMode = 'business',
  isInline = false,
  chatMessages
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCopilotTab, setActiveCopilotTab] = useState<'copilot' | 'timeline' | 'tenant' | 'tools'>('copilot');
  
  const [interruptedSession, setInterruptedSession] = useState<any | null>({
    id: 'SESS-201',
    merchantId: 'MRCH-902',
    interruptedAt: '结算管理',
    workflow: '资金核验流程',
    reason: '单笔提现超限',
    restorable: true
  });

  // AI Store Bootstrap State
  const [bootstrapProgress, setBootstrapProgress] = useState<number>(-1);
  const [bootstrapLog, setBootstrapLog] = useState<string[]>([]);
  const [bootstrapComplete, setBootstrapComplete] = useState<boolean>(false);

  // Vision / Screenshot AI State
  const [uploadedImageName, setUploadedImageName] = useState<string | null>(null);
  const [isAnalyzingScreenshot, setIsAnalyzingScreenshot] = useState(false);
  const [screenshotAnalysis, setScreenshotAnalysis] = useState<any | null>(null);

  // AI Debug Runtime state
  const [isDebugActive, setIsDebugActive] = useState(false);
  const [debugReport, setDebugReport] = useState<string[]>([]);

  // Runtime Replay & Simulator state
  const [isPlayingReplay, setIsPlayingReplay] = useState(false);
  const [replayFrameIndex, setReplayFrameIndex] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [simulationDetails, setSimulationDetails] = useState<any | null>(null);

  // Context & Risk scoring logic
  const [riskAssessment, setRiskAssessment] = useState<any | null>(null);

  // Timeline logs formatted beautifully
  const [timelineEvents, setTimelineEvents] = useState<any[]>([
    { time: '12:15', author: '运营专员', type: 'marketing', text: '已发布买手回馈文案。' },
    { time: '12:11', author: '机助 Elena', type: 'staff', text: '已提争议申诉快速响应。' },
    { time: '11:55', author: '视觉专员', type: 'theme', text: '优化店铺配色对比度。' },
    { time: '11:43', author: '财务 Sarah', type: 'order', text: '已汇款结清 950 USD。' }
  ]);

  // Keep brain memory clean
  const [storeBrainMemory] = useState<BrainMemoryItem[]>([
    { category: '视觉定位', insight: '主营街头与黑金美学。', relevance: 98 },
    { category: '畅销产品', insight: '重度用户聚焦潮流外套。', relevance: 95 },
    { category: '客群特征', insight: '高净值用户。结账流畅。', relevance: 92 },
    { category: '防御事件', insight: '已成功封禁高频异常请求。', relevance: 88 }
  ]);

  const [guides] = useState([
    { title: '退款安全规范.pdf', type: 'PDF', length: '12kb', category: '合规标准' },
    { title: '黑金色彩白皮书.pdf', type: 'PDF', length: '4.5kb', category: '色彩设计' },
    { title: '第三方服务协议(SLA).pdf', type: 'PDF', length: '42kb', category: '商户准则' }
  ]);

  const [marketplaceAgents, setMarketplaceAgents] = useState([
    { id: 'ab-sentinel', name: '风控看守卫士 (Risk Guard)', desc: '防欺诈智能检测。', installed: true, creator: 'OS Core' },
    { id: 'insta-post', name: '文案排版大师 (InstaPost)', desc: '一键合成引流文案。', installed: false, creator: 'SocialSaaS' },
    { id: 'ltv-predict', name: '生命周期预测器', desc: '预测流失趋势。', installed: false, creator: 'AnalyticsPro' }
  ]);

  const [billingStats, setBillingStats] = useState({
    aiQuotaUsed: 0.0416, 
    agentNodeCost: 0.0240,
    apiSurcharges: 0.0112,
    databaseVCPUHours: 0.0064
  });

  // Dynamic context titles
  const getContextTranslation = () => {
    const isDev = systemMode === 'developer';
    switch(currentTab) {
      case 'dashboard':
        return {
          title: isDev ? '主控大盘 (DEV)' : '业务指标大盘',
          desc: '审查放账及核心指标。',
          optimize: '注意大额待审订单。'
        };
      case 'ai_runtime':
        return {
          title: isDev ? '流控配置 (DEV)' : '智能调度中心',
          desc: '调配并审查系统策略。',
          optimize: '监控大额极速流转。'
        };
      case 'logs':
        return {
          title: isDev ? '后台物理审计' : '商户操作账本',
          desc: '追踪财务流失及自动事件。',
          optimize: '建议定期导出对账。'
        };
      case 'settings':
        return {
          title: isDev ? '运行变量 (DEV)' : '全局参数设定',
          desc: '微控预警及自动播报。',
          optimize: '定期审查流控阈值。'
        };
      default:
        return {
          title: '协同操作台',
          desc: '一键唤起、切换或开店。',
          optimize: '可使用 Command 板控制。'
        };
    }
  };

  const contextData = getContextTranslation();

  // Handle bootstrap
  const handleStartStoreBootstrap = () => {
    setBootstrapProgress(0);
    setBootstrapComplete(false);
    setBootstrapLog(['[INFO] 正在拉起智能快速开店部署实例...']);
    
    const logs = [
      '正在构建轻量级服装潮牌租户物理物理逻辑区结构配置...',
      '在客户端样式中装载曜石黑金(Obsidian Gold)现代奢华设计微控代币...',
      '开始录入5款机車潮流机能风单品：曜石機能外套、黑金冲锋防尘裤、极地保温棉服...',
      '正在把冬季潮流主打选货品目录写入本期运营助理内存推荐表中...',
      '自动渲染合成适用于 Z 世代社交推广的响应式电子邮件通知模板...',
      '在搜索引擎索引层批量配置精准客群高频关键词引流标签...',
      '部署完毕！全套一句话潮牌店面已成功推向系统沙盒，自适应自愈逻辑全部上线。'
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < logs.length) {
        setBootstrapLog(prev => [...prev, `[AI进度] ${logs[currentLogIndex]}`]);
        setBootstrapProgress((currentLogIndex + 1) * 14.3);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        setBootstrapComplete(true);
        setBootstrapProgress(100);
        
        onChangeTheme('obsidian_gold');
        
        // Append log to parent
        const bootLog: RuntimeActionLog = {
          id: `BOOT-${Math.floor(Math.random() * 90000) + 10000}`,
          timestamp: new Date().toLocaleTimeString(),
          action: 'ai-store-bootstrap',
          payload: '{"theme": "obsidian_gold", "schema": "techwear_black", "status": "BOOTSTRAP_SUCCESS"}',
          merchantId: 'MRCH-901',
          status: 'success',
          executor: '快速部署管家'
        };
        setLogs(prev => [bootLog, ...prev]);

        // Push timeline event
        const timelineEvent = {
          time: new Date().toLocaleTimeString(),
          author: '开店管家 AI',
          type: 'theme',
          text: '一句话快捷部署成功: “黑金潮牌机能服饰店”已成功发布并同步进入活跃大盘。'
        };
        setTimelineEvents(prev => [timelineEvent, ...prev]);
      }
    }, 800);
  };

  // Screenshot analyzer
  const handleSimulateScreenshotUpload = (filename: string) => {
    setUploadedImageName(filename);
    setIsAnalyzingScreenshot(true);
    setScreenshotAnalysis(null);

    setTimeout(() => {
      setIsAnalyzingScreenshot(false);
      setScreenshotAnalysis({
        identifiedPage: '结账柜牌界面设计',
        errorDetected: '该商品详情页的 "立即购买" 按钮底色与字体对比度过低 (当前比例为 3.1:1，未达到 WCAG 企业级无障碍体验基标准)。',
        recommendation: '智能调色算法建立：推荐将行动按钮颜色重载为高对比度黑金色，这能让视力受限客群顺畅定位并下单，预期能带来 14% 的订单转化挽回。',
        autoFixAvailable: true
      });
    }, 1500);
  };

  const handleApplyScreenshotFix = () => {
    if (!screenshotAnalysis) return;
    onChangeTheme('obsidian_gold');
    setScreenshotAnalysis(null);
    setUploadedImageName(null);

    // Notify logs
    const fixLog: RuntimeActionLog = {
      id: `FIX-${Math.floor(Math.random() * 90000) + 10000}`,
      timestamp: new Date().toLocaleTimeString(),
      action: 'screenshot-css-realign',
      payload: '{"contrast_fixed_ratio": "8.4:1", "color": "#E2B659"}',
      merchantId: 'MRCH-901',
      status: 'success',
      executor: '视觉优化小二'
    };
    setLogs(prev => [fixLog, ...prev]);

    setTimelineEvents(prev => [{
      time: new Date().toLocaleTimeString(),
      author: '视觉守护助理',
      type: 'theme',
      text: '已自动执行前端 CSS 排版重调：将结账按钮修正为高对比高辨识阶度黑金配色体系。'
    }, ...prev]);

    alert('✅ 前端样式自动优化完成：按钮文字对比度比率已调整至 8.4:1，极速生效！');
  };

  // AI self repair debugger
  const handleRunAiDebugger = () => {
    setIsDebugActive(true);
    setDebugReport(['[诊断初始化] 正在建立进程守护，调取异常缓冲区...']);

    const analysisSteps = [
      '正在定位商户接入端通道连接点健康状态...',
      '检索到 1 个异常断链节点 IMGOptim「后台商户图床图像压缩优化程序」...',
      '诊断原因：容器内部临时域名 DNS 接驳失败，导致拉取不到最新物料...',
      '自动修复开始：重置本地域名解析缓存，解除 socket 队列超时长锁定...',
      '对 IMGOptim 守护程序触发快速重启... 重启成功！',
      '[诊断完结] 智能自愈系统已自动处理并拉回全部异常挂起进程，流转链路恢复。'
    ];

    let idx = 0;
    const interval = setInterval(() => {
      if (idx < analysisSteps.length) {
        setDebugReport(prev => [...prev, analysisSteps[idx]]);
        idx++;
      } else {
        clearInterval(interval);
        setIsDebugActive(false);

        setLogs(prev => [{
          id: `DBG-${Math.floor(Math.random() * 90000) + 10000}`,
          timestamp: new Date().toLocaleTimeString(),
          action: 'ai-debug-autorepair',
          payload: '{"healed_services": ["ImgOptim_Worker"], "cache": "flushed"}',
          merchantId: 'MRCH-902',
          status: 'success',
          executor: '自愈守护进程'
        }, ...prev]);

        setTimelineEvents(prev => [{
          time: new Date().toLocaleTimeString(),
          author: '系统自愈助理',
          type: 'staff',
          text: '系统执行了深度自愈调试：自动探测并协助商户解决异常挂起的图片服务器连接。'
        }, ...prev]);
      }
    }, 700);
  };

  // Simulating playback of event sequences (Dev only icon/data)
  const replayFrames = [
    { step: 1, action: '获取商户会话凭据', entity: '网关卫士', text: '对入驻潮牌商户进行分账授权核对', delay: '12:00:10' },
    { step: 2, action: '下发营销广告物料', entity: '行销AI小二', text: '为冬季主打机能服饰自动设计群发宣传信件', delay: '12:00:25' },
    { step: 3, action: '录入潮牌最新产品Sku', entity: '商品录入助手', text: '自动对齐曜石羽绒服货号、售价及主图素材', delay: '12:01:12' },
    { step: 4, action: '色彩主题热插嵌生效', entity: '视觉重渲染器', text: '在前端样式中无断点覆盖黄金色彩对齐规则', delay: '12:02:40' }
  ];

  useEffect(() => {
    let interval: any;
    if (isPlayingReplay) {
      interval = setInterval(() => {
        setReplayFrameIndex(prev => {
          if (prev < replayFrames.length - 1) {
            return prev + 1;
          } else {
            setIsPlayingReplay(false);
            return 0;
          }
        });
      }, 1500 / playbackSpeed);
    }
    return () => clearInterval(interval);
  }, [isPlayingReplay, playbackSpeed]);

  // Command input parsing (translated into elegant operator dialogues)
  const handleProcessNlpCommand = (text: string) => {
    if (!text.trim()) return;
    
    const newMsg = { sender: 'User', text, time: new Date().toLocaleTimeString().slice(0, 5) };
    setChatMessages(prev => [...prev, newMsg]);
    setInputText('');

    setSimulationDetails({
      gatewayLogs: `[身份验证] 操作权限判定：[${activeRole.toUpperCase()}] 验证通过。\n[流控监控] 频率：18/100 API 单点请求，正常工作，网络耗时 12ms。`,
      cost: 0.00015,
      authMethod: '安全双密钥核签'
    });

    setTimeout(() => {
      let responseText = '';
      let targetRisk = 'low';
      let targetAgent = '主管协作中心';

      const lower = text.toLowerCase();

      if (lower.includes('订单') || lower.includes('order') || lower.includes('日志') || lower.includes('查')) {
        responseText = '【智能客服分发】：正在为您一键调出高阶「操作备忘日志」。该模块记录了所有对外的结算、退款、改价行为，可直接搜索查找对应交易。';
        setActiveTab('logs');
        targetAgent = '运营客服审计小二';
        targetRisk = 'low';
      } else if (lower.includes('退款') || lower.includes('refund') || lower.includes('提现')) {
        targetRisk = 'high';
        targetAgent = '合规风控总裁 AI';
        responseText = '【合规性介入警示】：根据商业运营规范，快速提现及极速大额退款属于大额资金流动。出于安全防范，已为您在后台建立了一笔「待放行人工审核」。主管可在仪表盘上核对直接签名、确认划拔。';
        
        const appVal = {
          id: `APP-${Date.now().toString().slice(-3)}`,
          type: 'refund',
          target: '智能运营中心发起的大额自主退款申请 ($1,120.00)',
          status: 'pending',
          requestedBy: '商户托管客服 (AI Assitant)',
          severity: 'Critical',
          timestamp: new Date().toLocaleTimeString(),
          payload: { refundAmount: 1120, orderId: 'O-1921' },
          limits: '客服退款单笔限额 1000 USD 控制限制触发'
        };
        setApprovals(prev => [appVal, ...prev]);

      } else if (lower.includes('商品') || lower.includes('product') || lower.includes('创')) {
        targetAgent = '商品编排管理助手';
        responseText = '【业务链条触达】：我已自动合成并编排了「冬季機能曜石夹克」的商品物料细节，并在流转队列里排入了一个高并发同步上架计划。';
        setActiveTab('queues');
        
        const jobLog: RuntimeActionLog = {
          id: `API-${Math.floor(Math.random() * 90000) + 10000}`,
          timestamp: new Date().toLocaleTimeString(),
          action: 'create-streetwear-hoodie',
          payload: '{"title": "一键录入冬季机能曜石夹克"}',
          merchantId: 'MRCH-901',
          status: 'success',
          executor: '商品自动录入程序'
        };
        setLogs(prev => [jobLog, ...prev]);

      } else if (lower.includes('主题') || lower.includes('theme') || lower.includes('黑') || lower.includes('色')) {
        targetAgent = '设计色彩小二';
        responseText = '【美学样式同步】：色彩中心装载。已将主控制台和各商户看板切换为尊贵耐看的 “曜石黑金 (Obsidian Gold)” 色系，提高视觉格调。';
        onChangeTheme('obsidian_gold');
      } else if (lower.includes('广告') || lower.includes('campaign') || lower.includes('推广')) {
        targetAgent = '行销策划助理';
        responseText = '【营销策略】：已为你撰写好一篇针对機能潮流外套在社媒传播的文案。文案已自动抄送备忘操作员，您可以直接在运行日志中提取并粘贴给客户。';
        setLogs(prev => [{
          id: `MKT-${Math.floor(Math.random() * 90000) + 10000}`,
          timestamp: new Date().toLocaleTimeString(),
          action: 'draft-marketing-campaign',
          payload: '{"copy": "探索曜石黑金的未来极简美学。冬季機能新品上新。体验极致利落裁剪。"}',
          merchantId: 'MRCH-901',
          status: 'success',
          executor: '营销智能小二'
        }, ...prev]);
      } else {
        responseText = `输入指令已理解。为您拉取关联功能板块 [${currentTab}] 的上下文。如果对该界面操作感到疑惑，可随时联系我为您下发对应说明书。`;
      }

      setRiskAssessment({
        score: targetRisk === 'low' ? 8 : targetRisk === 'medium' ? 35 : targetRisk === 'high' ? 74 : 90,
        level: targetRisk,
        approved: targetRisk !== 'high',
        decidingAgent: targetAgent
      });

      setChatMessages(prev => [...prev, {
        sender: 'AI',
        text: responseText,
        time: new Date().toLocaleTimeString().slice(0, 5)
      }]);

      setBillingStats(prev => ({
        ...prev,
        aiQuotaUsed: prev.aiQuotaUsed + 0.00032,
        agentNodeCost: prev.agentNodeCost + 0.00015
      }));

    }, 800);
  };

  // Restore interrupted session
  const handleRecoverSession = () => {
    if (!interruptedSession) return;
    
    setActiveTab('logs'); 
    setChatMessages(prev => [...prev, {
      sender: 'AI',
      text: `🔄 会话自愈保护层成功重启！已将中断的执行流程 [${interruptedSession.workflow}] 进行就地拼插。目前您可以在操作日志视图对该挂起事务进行二次核实清算。`,
      time: new Date().toLocaleTimeString().slice(0, 5)
    }]);

    setLogs(prev => [{
      id: `RCV-${Math.floor(Math.random() * 90000) + 10000}`,
      timestamp: new Date().toLocaleTimeString(),
      action: 'session-engine-recovery',
      payload: JSON.stringify({ recoveredSessionId: interruptedSession.id }),
      merchantId: interruptedSession.merchantId,
      status: 'success',
      executor: '自主安全拦截自检器'
    }, ...prev]);

    setInterruptedSession(null);
  };

  const handleInstallMarketplaceAgent = (id: string) => {
    setMarketplaceAgents(prev => prev.map(a => a.id === id ? { ...a, installed: !a.installed } : a));
    const target = marketplaceAgents.find(a => a.id === id);
    if (!target) return;

    const actionText = target.installed ? '冻结注销' : '激活绑定';
    setTimelineEvents(prev => [{
      time: new Date().toLocaleTimeString(),
      author: '商户总管理员',
      type: 'staff',
      text: `多端商圈模块：“${target.name}”已一键执行了【${actionText}】指令，策略实时下发。`
    }, ...prev]);
  };

  // Corporate styling mappings
  const isLight = currentTheme === 'ceramic_white';
  const isSage = currentTheme === 'sage_minimalist';

  // Overhaul color properties (No blurry, dark, low contrast text panels)
  const sidebarContainerClass = isLight
    ? 'bg-neutral-50/98 backdrop-blur-md border-neutral-200/90 shadow-2xl text-slate-800'
    : isSage
    ? 'bg-[#121614]/98 backdrop-blur-md border-[#232C26] shadow-2xl text-[#ECF0EC]'
    : 'bg-[#0E111A]/98 backdrop-blur-md border-[#1F2937] shadow-xl text-slate-100';

  const titleTextClass = isLight ? 'text-neutral-900 font-extrabold' : 'text-slate-100 font-extrabold';
  const descTextClass = isLight ? 'text-slate-600' : 'text-slate-400';
  const borderLightSlate = isLight ? 'border-neutral-200' : isSage ? 'border-[#232C26]' : 'border-slate-800';
  const activeBgold = isLight ? 'bg-neutral-900 text-white font-bold' : 'bg-[#E2B659]/10 text-[#E2B659] border border-[#E2B659]/30 font-semibold';
  const listHoverClass = isLight ? 'hover:bg-neutral-100/50' : 'hover:bg-slate-800/40';

  // Custom high-contrast card background
  const cardBgClass = isLight 
    ? 'bg-white border border-neutral-200 shadow-xs' 
    : isSage 
    ? 'bg-[#181E1A] border border-[#2A352F]'
    : 'bg-[#151B2E] border border-slate-800 shadow-sm';

  return (
    <>
      {/* Floating Toggle button */}
      {!isInline && (
        <div className="fixed bottom-6 right-6 z-50">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`px-5 py-3.5 bg-gradient-to-r ${isLight ? 'from-neutral-900 to-slate-800' : 'from-[#E2B659] via-amber-600 to-amber-700'} hover:opacity-95 text-white rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-2 cursor-pointer relative font-sans text-xs font-bold tracking-normal`}
            title="打开智能商业管理协同助理面板"
          >
            <Sparkles className="h-4 w-4 shrink-0 text-white animate-pulse" />
            <span>{systemMode === 'business' ? '智能助理中心' : '智能自愈副驾驶'}</span>
            {interruptedSession && (
              <span className="h-2.5 w-2.5 rounded-full bg-red-500 border border-white animate-ping absolute -top-0.5 -right-0.5"></span>
            )}
          </button>
        </div>
      )}

      {/* Slideout Drawer Panel / Inline Area */}
      <div 
        className={
          isInline
            ? "h-full w-full flex flex-col font-sans select-none overflow-hidden"
            : `fixed top-0 right-0 h-screen w-full sm:w-[480px] z-50 transform ${
                isOpen ? 'translate-x-0' : 'translate-x-full'
              } transition-transform duration-300 ease-in-out border-l flex flex-col font-sans select-none overflow-hidden ${sidebarContainerClass}`
        }
      >
        {/* Header Bar */}
        <div className={`h-16 border-b ${borderLightSlate} px-5 flex items-center justify-between`}>
          <div className="flex items-center space-x-2.5">
            <div className={`p-1.5 rounded-lg ${isLight ? 'bg-neutral-100 text-neutral-800' : 'bg-[#E2B659]/10 text-[#E2B659]'}`}>
              <Sparkles className="h-4 w-4 shrink-0 animate-bounce" />
            </div>
            <div>
              <h3 className={`text-xs ${titleTextClass} font-bold tracking-tight`}>
                {systemMode === 'business' ? '协同助手' : 'System Insights'}
              </h3>
              <p className="text-[9px] text-neutral-400 dark:text-neutral-500 font-medium">
                {systemMode === 'business' ? '实时建议与操作输出' : 'Insight Panel'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className={`text-[8.5px] border ${isLight ? 'bg-neutral-100 border-neutral-200 text-neutral-600' : 'bg-neutral-900 border-neutral-800 text-neutral-400'} px-2 py-0.5 rounded font-medium tracking-tight uppercase`}>
              {systemMode === 'business' ? '● 启用中' : '● Connected'}
            </span>
            {!isInline && (
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 px-1.5 text-neutral-400 hover:text-red-500 rounded-lg transition"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Context Panel */}
        <div className={`p-4 border-b ${borderLightSlate} ${isLight ? 'bg-neutral-50' : 'bg-black/10'} text-xs relative overflow-hidden`}>
          <div className="flex items-center space-x-1.5 text-slate-400 uppercase text-[9px] font-black tracking-wider mb-1.5">
            <Cpu className="h-3 w-3 text-slate-500" />
            <span>{systemMode === 'business' ? '当前页面运营要义' : 'CONTEXT COGNITIVE EXPLORATIVE'}</span>
          </div>
          <strong className={`${isLight ? 'text-neutral-900' : 'text-white'} block font-bold text-sm`}>{contextData.title}</strong>
          <p className={`${descTextClass} text-[10px] mt-1 pr-1 leading-normal`}>{contextData.desc}</p>
          <div className={`mt-2.5 text-[10px] border-t ${borderLightSlate} pt-2 flex items-start space-x-1.5`}>
            <TrendingUp className="h-3.5 w-3.5 shrink-0 text-emerald-500 mt-0.5" />
            <span className="leading-relaxed">
              <strong className="text-emerald-500 font-bold">{systemMode === 'business' ? '智能提示建议：' : 'PROMPT DESIGN SUGGESTION: '}</strong> 
              {contextData.optimize}
            </span>
          </div>
        </div>

        {/* Dynamic Tab Selector for Support & Business Categories */}
        <div className={`flex border-b text-[10px] text-center ${borderLightSlate} ${isLight ? 'bg-neutral-100/50' : 'bg-black/20'}`}>
          {systemMode === 'business' ? (
            // Business Directories: Focus purely on service manuals, audits, and CRM logs
            <>
              <button 
                onClick={() => setActiveCopilotTab('copilot')}
                className={`flex-1 py-3.5 font-medium transition duration-150 outline-none flex items-center justify-center gap-1 cursor-pointer ${activeCopilotTab === 'copilot' ? 'border-b border-emerald-600 text-emerald-600 dark:text-emerald-400 font-bold' : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'}`}
              >
                助手建议
              </button>
              <button 
                onClick={() => setActiveCopilotTab('timeline')}
                className={`flex-1 py-3.5 font-medium transition duration-150 outline-none flex items-center justify-center gap-1 cursor-pointer ${activeCopilotTab === 'timeline' ? 'border-b border-emerald-600 text-emerald-600 dark:text-emerald-400 font-bold' : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'}`}
              >
                操作流水
              </button>
              <button 
                onClick={() => setActiveCopilotTab('tenant')}
                className={`flex-1 py-3.5 font-medium transition duration-150 outline-none flex items-center justify-center gap-1 cursor-pointer ${activeCopilotTab === 'tenant' ? 'border-b border-emerald-600 text-emerald-600 dark:text-emerald-400 font-bold' : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'}`}
              >
                业务手册
              </button>
            </>
          ) : (
            // Developer Directories: Full technical metrics
            <>
              <button 
                onClick={() => setActiveCopilotTab('copilot')}
                className={`flex-1 py-3.5 font-bold transition duration-150 outline-none flex items-center justify-center gap-1 cursor-pointer ${activeCopilotTab === 'copilot' ? 'border-b-2 border-[#E2B659] text-[#E2B659] font-black' : 'text-neutral-500 hover:text-[#E2B659]/80'}`}
              >
                🧠 机能助理
              </button>
              <button 
                onClick={() => setActiveCopilotTab('timeline')}
                className={`flex-1 py-3.5 font-bold transition duration-150 outline-none flex items-center justify-center gap-1 cursor-pointer ${activeCopilotTab === 'timeline' ? 'border-b-2 border-[#E2B659] text-[#E2B659] font-black' : 'text-neutral-500 hover:text-neutral-300'}`}
              >
                📋 时间事务
              </button>
              <button 
                onClick={() => setActiveCopilotTab('tenant')}
                className={`flex-1 py-3.5 font-bold transition duration-150 outline-none flex items-center justify-center gap-1 cursor-pointer ${activeCopilotTab === 'tenant' ? 'border-b-2 border-[#E2B659] text-[#E2B659] font-black' : 'text-neutral-500 hover:text-neutral-300'}`}
              >
                🏢 租户集群
              </button>
              <button 
                onClick={() => setActiveCopilotTab('tools')}
                className={`flex-1 py-3.5 font-bold transition duration-150 outline-none flex items-center justify-center gap-1 cursor-pointer ${activeCopilotTab === 'tools' ? 'border-b-2 border-[#E2B659] text-[#E2B659] font-black' : 'text-neutral-500 hover:text-neutral-300'}`}
              >
                ⚙️ 运行时安全
              </button>
            </>
          )}
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5 text-xs">
          
          {/* TAB 1: COPILOT CONSOLE */}
          {activeCopilotTab === 'copilot' && (
            <div className="space-y-4">
              
              {/* Emergency Intercept Session recovery box - styled beautifully with clear actions */}
              {interruptedSession && (
                <div className={`p-4 rounded-xl border ${isLight ? 'bg-red-50 border-red-200' : 'bg-red-950/20 border-red-900/50'} space-y-2.5`}>
                  <div className="flex justify-between items-center text-[10px] font-bold text-red-600 uppercase tracking-wide">
                    <span className="flex items-center gap-1">⚠️ 挂账会话异常阻断防范机制</span>
                    <span className={`text-[8.5px] ${isLight ? 'bg-red-100 text-red-800' : 'bg-red-900/50 text-red-300'} px-2 py-0.5 rounded-md`}>合规拦截</span>
                  </div>
                  <strong className={`${isLight ? 'text-neutral-900' : 'text-slate-100'} block font-bold text-xs`}>
                    已中断工作：{interruptedSession.workflow}
                  </strong>
                  <p className={`${isLight ? 'text-red-700' : 'text-red-300/80'} text-[10px] leading-normal italic`}>
                    "拦截誘因: {interruptedSession.reason}"
                  </p>
                  
                  <div className="pt-2 border-t border-red-200/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <span className={`text-[10px] ${isLight ? 'text-neutral-500' : 'text-slate-400'}`}>需要主管授权恢复并补全放行记录吗？</span>
                    <button 
                      onClick={handleRecoverSession}
                      className="px-3 py-1.5 bg-red-600 hover:bg-red-700 hover:shadow-md text-white rounded-lg text-[10px] font-bold uppercase transition active:scale-95 cursor-pointer shrink-0"
                    >
                      安全快速放行
                    </button>
                  </div>
                </div>
              )}

              {/* Chat Message Box with excellent text contrast */}
              <div className={`p-3.5 rounded-xl border h-52 overflow-y-auto space-y-3 select-text ${cardBgClass}`}>
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`space-y-1 ${msg.sender === 'User' ? 'text-right' : 'text-left'}`}>
                    <div className="flex items-center space-x-1.5 justify-start text-[9.5px] font-bold text-neutral-500">
                      <span>{msg.sender === 'User' ? '👤 运营柜员 (操作指令)' : '🤖 协同管理脑 (答复)'}</span>
                      <span>•</span>
                      <span>{msg.time}</span>
                    </div>
                    <div className={`p-2.5 rounded-lg text-[11px] inline-block max-w-[85%] border text-left leading-normal ${
                      msg.sender === 'User' 
                        ? 'bg-neutral-900/10 border-neutral-300 text-neutral-800 dark:bg-slate-800/60 dark:border-slate-700 dark:text-slate-100' 
                        : 'bg-emerald-500/5 border-emerald-500/20 text-neutral-800 dark:bg-[#1E293B] dark:border-slate-800 dark:text-slate-200'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Context Routing indicators - strictly filtered for Business vs Dev Mode */}
              <div className={`p-4 rounded-xl border ${cardBgClass} space-y-3`}>
                <span className={`text-[10px] ${isLight ? 'text-neutral-800' : 'text-[#A2AEA7]'} uppercase tracking-wider font-extrabold block border-b ${borderLightSlate} pb-1.5`}>
                  {systemMode === 'business' ? '💼 助理服务环境指标' : '🌐 RUNTIME CAPABILITIES MATRIX'}
                </span>
                
                <div className="grid grid-cols-2 gap-3 text-[10px]">
                  <div>
                    <span className="text-neutral-500 block text-[9px]">当前聚焦业务：</span>
                    <strong className={`${isLight ? 'text-neutral-800' : 'text-slate-200'} block font-bold truncate`}>
                      {currentTab === 'dashboard' ? '业务指标总览' : currentTab === 'ai_runtime' ? '客服助手配置' : currentTab === 'logs' ? '服务事件账本' : '参数变量配置'}
                    </strong>
                  </div>
                  <div>
                    <span className="text-neutral-500 block text-[9px]">{systemMode === 'business' ? '归属商铺：' : 'ACTIVE MERCHANT:'}</span>
                    <strong className={`${isLight ? 'text-neutral-800' : 'text-slate-200'} block font-bold truncate`}>曜石潮流机能风商铺</strong>
                  </div>
                  <div>
                    <span className="text-neutral-500 block text-[9px]">当前授权角色：</span>
                    <strong className="text-amber-600 dark:text-amber-400 block font-bold">
                      {activeRole === 'super_admin' ? '总行销高阶管理 (Owner)' : activeRole === 'developer' ? '研发维护工程师' : '普通店面运维'}
                    </strong>
                  </div>
                  <div>
                    <span className="text-neutral-500 block text-[9px]">{systemMode === 'business' ? '系统核签状态：' : 'SYSTEM AUDIT STATE:'}</span>
                    <strong className="text-emerald-600 block font-bold truncate">智能对账守护活跃中</strong>
                  </div>
                </div>
                
                {/* Router decisions */}
                <div className={`p-2.5 ${isLight ? 'bg-neutral-50' : 'bg-black/30'} border ${borderLightSlate} rounded-lg flex justify-between items-center mt-1`}>
                  <div>
                    <span className="text-[9px] text-neutral-500 block leading-tight">调度指向：</span>
                    <strong className={`${isLight ? 'text-neutral-800' : 'text-white'} font-bold`}>
                      {systemMode === 'business' ? '商品录入与客服服务专员' : 'Product Compiler Engine'}
                    </strong>
                  </div>
                  <span className={`text-[8.5px] border ${isLight ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-700' : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'} px-1.5 py-0.5 rounded-md font-bold uppercase`}>
                    {systemMode === 'business' ? '智能防灾' : 'AUTO ROUTER'}
                  </span>
                </div>
              </div>

              {/* Natural prompt typing field container replaced with unified entrance description */}
              <div className="p-3 bg-neutral-150/30 dark:bg-black/20 border border-dashed border-slate-200/40 dark:border-neutral-800 rounded-lg text-center text-[10px] text-neutral-500 font-medium">
                请在工作区底部的 <span className="font-extrabold text-blue-500 dark:text-emerald-400">Command 遥控调度命令栏</span> 键入指令并由 AI 统一进行调度执行
              </div>

              {/* Risk Scoring & Appraisal block */}
              {riskAssessment && (
                <div className={`p-4 rounded-xl border ${cardBgClass} space-y-3`}>
                  <div className={`border-b ${borderLightSlate} pb-1.5 flex justify-between items-center text-[10px] font-bold`}>
                    <span className="text-red-500 uppercase tracking-wide flex items-center gap-1.5">
                      <Gauge className="h-4 w-4 shrink-0 animate-pulse" /> 实时合规度与安全系数评分
                    </span>
                    <span className="text-neutral-500 font-bold">后台审计引擎</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-[10px]">
                    <div className={`p-3 rounded-lg ${isLight ? 'bg-neutral-50' : 'bg-black/20'} border ${borderLightSlate} text-center flex flex-col justify-between`}>
                      <span className="text-neutral-500 text-[8.5px] uppercase font-bold tracking-wider leading-none">指令风险偏离度</span>
                      <strong className={`text-xl font-extrabold block mt-2 ${
                        riskAssessment.level === 'high' ? 'text-red-500' : 'text-emerald-500'
                      }`}>
                        {riskAssessment.score}%
                      </strong>
                      <span className="text-[9px] text-neutral-400 block mt-1">评估：{riskAssessment.level === 'high' ? '高偏离警告' : '合规低风险'}</span>
                    </div>

                    <div className={`p-3 rounded-lg ${isLight ? 'bg-neutral-50' : 'bg-black/20'} border ${borderLightSlate} flex flex-col justify-between text-left`}>
                      <div>
                        <span className="text-neutral-500 text-[8.5px] block leading-none">系统放行决策度：</span>
                        <strong className="text-[10px] block mt-1.5 leading-normal">
                          {riskAssessment.approved ? '✅ 指令完全合规，允许快速下发' : '🚨 超出标准权限值，将被强制挂起并创建人工审核单'}
                        </strong>
                      </div>
                      <span className={`text-[8px] italic block mt-1.5 text-neutral-400 leading-normal border-t ${borderLightSlate} pt-1`}>
                        Platform context policy matches strict checks.
                      </span>
                    </div>
                  </div>

                  {!riskAssessment.approved && (
                    <div className="p-2.5 bg-red-500/5 rounded-lg border border-red-500/20 text-red-500 text-[10px] leading-relaxed">
                      <strong>大额提报拦截：</strong> 由于退款偏高行为未满足日常自动阀值，目前已阻断自动打款。请至商户大盘查看待审批事项一键过签。
                    </div>
                  )}
                </div>
              )}

              {/* Developer log indicators - hidden completely in business mode! */}
              {systemMode === 'developer' && simulationDetails && (
                <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl space-y-2 text-[10px] font-mono">
                  <span className="text-[9px] font-bold text-[#E2B659] uppercase tracking-wider block border-b border-slate-800 pb-1">
                    🚨 GATEWAY RUNTIME API TUNNEL LOG
                  </span>
                  <pre className="text-slate-300 overflow-x-auto select-all leading-normal text-[9px] bg-black/60 p-2 rounded-lg whitespace-pre">
                    {simulationDetails.gatewayLogs}
                  </pre>
                  <div className="flex justify-between text-neutral-400">
                    <span>签名校验法: <strong className="text-emerald-400">{simulationDetails.authMethod}</strong></span>
                    <span>调用开销: <strong className="text-amber-400">${simulationDetails.cost.toFixed(5)}</strong></span>
                  </div>
                </div>
              )}

              {/* One-phrase deployment helper (Clean, high contrast, beautiful style) */}
              <div className={`p-4 bg-gradient-to-br ${isLight ? 'from-amber-500/5 to-slate-100/30' : 'from-amber-500/5 to-slate-800/10'} border ${isLight ? 'border-amber-200' : 'border-amber-900/40'} rounded-xl space-y-3 relative`}>
                <span className="absolute top-1 right-2.5 text-[8px] text-amber-600/80 font-bold uppercase tracking-widest">RAPID LAUNCH</span>
                
                <div>
                  <h4 className="font-extrabold text-neutral-800 dark:text-amber-100 text-[11px] uppercase tracking-wider flex items-center gap-1">
                     {systemMode === 'business' ? '🎨 快速起步：一句话自主开店' : '🎨 AI Store Prompt Bootstrap Engine'}
                  </h4>
                  <p className="text-[10px] text-slate-500 leading-relaxed mt-0.5">
                    {systemMode === 'business' 
                      ? '直接输入您想开设服装店的名字或核心风格（如“黑金機能风潮牌店”），AI将为您快速铺货部署并调色。'
                      : 'Create structured streetwear products isolated on tenant database instantly, configured by AI instruction pipelines.'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    defaultValue="黑金科技风潮牌店"
                    disabled={bootstrapProgress >= 0 && !bootstrapComplete}
                    className={`flex-1 ${isLight ? 'bg-white border-neutral-300 text-neutral-900' : 'bg-black/60 border-slate-700 text-[#E2B659]'} p-2 text-xs focus:outline-none rounded-lg font-medium`}
                  />
                  <button
                    onClick={handleStartStoreBootstrap}
                    disabled={bootstrapProgress >= 0 && !bootstrapComplete}
                    className={`px-3 py-2 rounded-lg font-bold uppercase text-[10px] transition shrink-0 cursor-pointer ${
                      isLight ? 'bg-neutral-900 hover:bg-neutral-800 text-white' : 'bg-[#E2B659] hover:bg-amber-500 text-black'
                    }`}
                  >
                    立即建店
                  </button>
                </div>

                {bootstrapProgress >= 0 && (
                  <div className="space-y-2 pt-1">
                    <div className="flex justify-between items-center text-[9px] font-bold">
                      <span className="text-amber-600 dark:text-emerald-400 uppercase tracking-widest">
                        {bootstrapComplete ? '★ 店面极速铺设生成完成' : '● 商品物料及前端样式编译写入中...'}
                      </span>
                      <span className="text-slate-500">{Math.round(bootstrapProgress)}%</span>
                    </div>
                    <div className={`w-full ${isLight ? 'bg-neutral-200' : 'bg-slate-800'} h-1.5 rounded-full overflow-hidden`}>
                      <div className="h-full bg-linear-to-r from-amber-500 to-amber-600" style={{ width: `${bootstrapProgress}%` }} />
                    </div>

                    <div className={`p-2 rounded-lg text-[9px] ${isLight ? 'bg-neutral-50 border border-neutral-200' : 'bg-black'} max-h-24 overflow-y-auto space-y-1 font-mono`}>
                      {bootstrapLog.map((logLine, idx) => (
                        <div key={idx} className={logLine.includes('Completed') || logLine.includes('完毕') ? 'text-emerald-500 font-bold' : 'text-neutral-400'}>
                          {logLine}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 2: STAFF OPERATIONS TIMELINE */}
          {activeCopilotTab === 'timeline' && (
            <div className="space-y-4">
              
              <div className="space-y-3 leading-relaxed">
                <span className={`text-[10px] ${isLight ? 'text-neutral-800' : 'text-[#A2AEA7]'} uppercase tracking-wider font-extrabold block border-b ${borderLightSlate} pb-1.5`}>
                  📋 {systemMode === 'business' ? '自主监控行为操作账本' : 'Structured Enterprise Operation Logs'}
                </span>
                <p className="text-[10px] text-neutral-500">
                  {systemMode === 'business'
                    ? '以下事件链详细记录了各子级管理员的行为、商品录入、AI自动发起的促销任务以及系统防风控的微调轨迹。确保合规审核留存证据。'
                    : 'A secure, non-repudiable audit trails tracking developer, AI agents, checkout transaction flow and theme adjustment executions.'}
                </p>

                <div className={`relative border-l ${isLight ? 'border-neutral-300' : 'border-slate-800'} pl-4 ml-2.5 space-y-4 pt-1.5`}>
                  {timelineEvents.map((evt, idx) => {
                    let iconColor = 'bg-slate-400';
                    if (evt.type === 'marketing') iconColor = 'bg-indigo-500';
                    if (evt.type === 'theme') iconColor = 'bg-amber-500';
                    if (evt.type === 'staff') iconColor = 'bg-rose-500';
                    if (evt.type === 'order') iconColor = 'bg-emerald-500';

                    return (
                      <div key={idx} className="relative text-[10px]">
                        <div className={`absolute -left-[21px] top-1.5 h-2 w-2 rounded-full ring-4 ${isLight ? 'ring-white' : 'ring-[#0F111A]'} ${iconColor}`} />
                        <div className="flex justify-between items-center text-[9px] text-neutral-500 font-sans">
                          <strong className={`uppercase ${isLight ? 'text-neutral-700' : 'text-slate-300'} font-bold`}>{evt.author}</strong>
                          <span>{evt.time}</span>
                        </div>
                        <p className={`${descTextClass} mt-0.5 leading-relaxed`}>{evt.text}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Developer simulator controller - Hidden in business mode! */}
              {systemMode === 'developer' && (
                <div className={`p-4 rounded-xl border ${cardBgClass} space-y-3 font-mono text-[9px]`}>
                  <div className={`border-b ${borderLightSlate} pb-1.5 flex justify-between items-center`}>
                    <span className="text-[#E2B659] font-black uppercase tracking-wider">
                      ⚡ DEVELOPMENT RUNTIME SANDBOX SIMULATOR
                    </span>
                  </div>

                  <p className="text-[#8B93A1] leading-normal font-sans">
                    Enable virtual playback loops to verify downstream schema actions against mocked database transaction caches.
                  </p>

                  <div className="bg-black/80 rounded-lg p-2.5 border border-slate-800 space-y-1">
                    <div className="flex justify-between text-yellow-500 font-bold">
                      <span>DRY-RUN MEMORY STATE</span>
                      <span>ONLINE (MOCKED)</span>
                    </div>
                    <div className="space-y-0.5 text-neutral-400">
                      <div>• Isolated schema separators checks: VERIFIED</div>
                      <div>• Port socket listener loop constraints: MATCHED</div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-1 font-sans">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-neutral-500">Auto replay current pipeline step:</span>
                      <strong className="text-neutral-300 font-bold">#{replayFrames[replayFrameIndex].step} of 4</strong>
                    </div>

                    <div className="p-2.5 bg-black rounded-lg border border-slate-900 font-mono text-[9.5px]">
                      <div className="flex justify-between font-bold text-amber-400">
                        <span>{replayFrames[replayFrameIndex].action}()</span>
                        <span className="text-neutral-600 text-[8.5px]">{replayFrames[replayFrameIndex].delay}</span>
                      </div>
                      <p className="text-slate-400 mt-1">{replayFrames[replayFrameIndex].text}</p>
                      <span className="text-slate-500 text-[8px] font-bold block mt-1.5 uppercase">Triggered by: {replayFrames[replayFrameIndex].entity}</span>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => setIsPlayingReplay(!isPlayingReplay)}
                        className={`px-2.5 py-1.5 rounded-lg text-[9.5px] font-bold border transition duration-150 flex items-center gap-1 cursor-pointer ${
                          isPlayingReplay 
                            ? 'bg-red-500/10 border-red-500/40 text-red-500 animate-pulse' 
                            : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700 hover:text-white'
                        }`}
                      >
                        {isPlayingReplay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                        {isPlayingReplay ? 'PAUSE' : 'PLAY REPLAY'}
                      </button>

                      <div className="flex items-center space-x-1 text-[9.5px]">
                        <span className="text-neutral-500 text-[9px]">Speed:</span>
                        <select 
                          value={playbackSpeed} 
                          onChange={e => setPlaybackSpeed(parseFloat(e.target.value))}
                          className="bg-neutral-900 border border-slate-800 text-white rounded-md p-1 font-mono text-[9px] cursor-pointer"
                        >
                          <option value="0.5">0.5x</option>
                          <option value="1.0">1.0x</option>
                          <option value="2.0">2.0x</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 3: CUSTOMER GUIDE OR TENANT DEPLOY DETAILS */}
          {activeCopilotTab === 'tenant' && (
            <div className="space-y-4">
              
              {systemMode === 'business' ? (
                // Business Perspective: Service Knowledge manuals for customer desk (极速退款, SLA, etc)
                <>
                  <div className={`p-4 rounded-xl border ${cardBgClass} space-y-3`}>
                    <span className="text-[10px] text-neutral-800 dark:text-[#A2AEA7] uppercase tracking-wider font-extrabold block border-b pb-1.5 border-neutral-200 dark:border-slate-800">
                      📚 客服及运营标准操作手册 (SOP)
                    </span>
                    <p className="text-[10px] text-neutral-500">
                      当商户经理或客服小二遇到纠纷争议、大额退款拦截、或者设计改版争议时，助理会自动匹配并参考以下政策：
                    </p>

                    <div className="space-y-2 text-[10px]">
                      {guides.map((g, idx) => (
                        <div key={idx} className={`p-2.5 rounded-lg border ${borderLightSlate} ${listHoverClass} flex items-center justify-between bg-black/10`}>
                          <div className="flex items-center space-x-2 truncate">
                            <FileText className="h-4 w-4 text-emerald-500 shrink-0" />
                            <span className={`${titleTextClass} truncate font-semibold`}>{g.title}</span>
                          </div>
                          <span className="text-[8.5px] bg-emerald-500/5 text-emerald-600 px-1.5 py-0.5 rounded border border-emerald-500/10 shrink-0 font-bold">
                            {g.category}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* UI Style guidelines / Brain memory summary translated for corporate operators */}
                  <div className={`p-4 rounded-xl border ${cardBgClass} space-y-3`}>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black block border-b border-neutral-250 dark:border-slate-800 pb-1">
                      🧠 店面定位与消费者画像特征库
                    </span>
                    <p className="text-[10.5px] text-neutral-500 leading-normal">
                      以下是利用大数据对本潮牌店铺进行的消费心理及常驻物理环境建模。AI 在对话和写发信物料时会自动拉取这里的特征：
                    </p>

                    <div className="space-y-2 text-[10px]">
                      {storeBrainMemory.map((mem, index) => (
                        <div key={index} className={`p-3 rounded-lg border ${borderLightSlate} space-y-1 bg-black/10`}>
                          <div className="flex justify-between items-center font-bold text-amber-600 dark:text-amber-400">
                            <span className="flex items-center gap-1">• 维度: {mem.category}</span>
                            <span className="text-neutral-500 text-[10px] font-mono">置信度: {mem.relevance}%</span>
                          </div>
                          <p className={`${descTextClass} leading-relaxed italic`}>
                            "{mem.insight}"
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                // Developer Perspective: Postgres tenant isolates, DB hosting details
                <>
                  <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl space-y-3 text-[10px] font-mono">
                    <span className="text-[9px] text-[#E2B659] uppercase tracking-wider font-extrabold block border-b border-slate-800 pb-1.5">
                      📁 Isolated Multi-tenant Caching Database Schemas
                    </span>
                    <p className="text-slate-400 font-sans text-[10px]">
                      Cryptographic separating handles loaded in Postgres to limit buffer leakage vectors under high concurrent merchant query pools.
                    </p>

                    <div className="space-y-1.5">
                      <div className="p-2 bg-black rounded-lg border border-slate-850 flex justify-between">
                        <div>
                          <strong className="text-white block font-bold">tenant_streetwear_gold_db</strong>
                          <span className="text-neutral-500 text-[8px]">Separate physical schema target</span>
                        </div>
                        <span className="text-emerald-400 font-bold uppercase tracking-wider text-[8px]">ISOLATED</span>
                      </div>

                      <div className="p-2 bg-black rounded-lg border border-slate-850 flex justify-between">
                        <div>
                          <strong className="text-white block font-bold">tenant_high_relevance_crm_db</strong>
                          <span className="text-neutral-500 text-[8px]">Separate physical schema target</span>
                        </div>
                        <span className="text-emerald-400 font-bold uppercase tracking-wider text-[8px]">ISOLATED</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 bg-slate-900 border border-slate-805 rounded-xl space-y-3 text-[10px] font-mono">
                    <span className="text-[9px] text-slate-400 uppercase tracking-widest font-black block border-b border-slate-800 pb-1.5">
                      ⚙️ Active Tenant Customization Parameters
                    </span>
                    
                    <div className="space-y-2 text-slate-300">
                      <div className="flex justify-between items-center border-b border-slate-800 pb-1">
                        <span>Design Token Schema:</span>
                        <strong className="text-amber-400">Obsidian Gold (Premium)</strong>
                      </div>
                      <div className="flex justify-between items-center border-b border-slate-800 pb-1">
                        <span>DNS Local Route Rule:</span>
                        <strong className="text-white">HMAC Dual Key Secure</strong>
                      </div>
                      <div className="flex justify-between items-center pb-1">
                        <span>vCPU Allocation limit:</span>
                        <strong className="text-white">60 microtask units/s</strong>
                      </div>
                    </div>
                  </div>
                </>
              )}

            </div>
          )}

          {/* TAB 4: DIAGNOSTIC & SCREENSHOT FIXES (Dev systemMode Only!) */}
          {activeCopilotTab === 'tools' && systemMode === 'developer' && (
            <div className="space-y-4">
              
              {/* Ocr screen layout validator */}
              <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl space-y-3 text-[10px]">
                <div className="border-b border-slate-800 pb-1.5 flex justify-between items-center">
                  <span className="text-[9px] font-black text-amber-400 uppercase tracking-widest block flex items-center gap-1.5">
                    <Image className="h-4 w-4" /> Screenshot Contrast Analyzer (Vision AI)
                  </span>
                  <span className="text-[8px] text-neutral-500 font-mono">ACTIVE MODULE</span>
                </div>

                <p className="text-slate-400 font-sans text-[10px] leading-relaxed">
                  Directly upload mock shop screenshots. Automated visual OCR checks identify contrast compliance thresholds.
                </p>

                <div className="p-4 bg-black/60 rounded-lg border border-dashed border-slate-800 flex flex-col items-center justify-center space-y-1.5">
                  {uploadedImageName ? (
                    <div className="text-center">
                      <span className="text-emerald-400 font-bold block text-[10.5px]">✓ Image {uploadedImageName} Imported</span>
                      <span className="text-[8.5px] text-neutral-500 font-mono">Mapped in memory sandbox context</span>
                    </div>
                  ) : (
                    <>
                      <UploadCloud className="h-6 w-6 text-slate-600 animate-bounce" />
                      <div className="text-center">
                        <strong className="text-white block font-sans text-[10.5px]">Simulator Vision Sandbox</strong>
                        <span className="text-slate-500 text-[8.5px] block font-sans">Simulate dragging elements here</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={() => handleSimulateScreenshotUpload('checkout_view_failure.png')}
                    className="px-2.5 py-1.5 bg-black hover:bg-slate-950 text-slate-300 rounded-lg text-[9.5px] font-bold uppercase tracking-wide border border-slate-850 cursor-pointer"
                  >
                    Simulate Upload Shop Screenshot
                  </button>
                </div>

                {isAnalyzingScreenshot && (
                  <div className="p-3 bg-black rounded-lg flex flex-col items-center justify-center gap-1 text-[#8B93A1] font-mono">
                    <RefreshCw className="h-4 w-4 animate-spin text-[#E2B659]" />
                    <span>Gemini models reading layout pixels...</span>
                  </div>
                )}

                {screenshotAnalysis && (
                  <div className="p-3.5 bg-black/80 rounded-lg border border-amber-500/20 space-y-2 text-[9.5px] font-mono">
                    <div className="flex justify-between text-amber-500 font-bold text-[8.5px]">
                      <span>IDENTIFIED PAGE: {screenshotAnalysis.identifiedPage}</span>
                      <span>CONTRAST ISSUE</span>
                    </div>
                    <p className="text-white italic">"Contrast logic failure: {screenshotAnalysis.errorDetected}"</p>
                    <p className="text-slate-400 font-sans leading-normal"><strong>Advice:</strong> {screenshotAnalysis.recommendation}</p>
                    
                    <div className="pt-2 border-t border-slate-850 flex justify-between items-center font-sans text-[10px]">
                      <span className="text-neutral-500">Auto fix color in stylesheet?</span>
                      <button
                        onClick={handleApplyScreenshotFix}
                        className="px-2.5 py-1 bg-[#E2B659] hover:bg-amber-500 text-black font-extrabold uppercase rounded-md text-[9px] cursor-pointer"
                      >
                        Auto-Repair CSS
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Server troubleshooting self repair debugger */}
              <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl space-y-3 text-[10px]">
                <div className="border-b border-slate-800 pb-1.5 flex justify-between items-center">
                  <span className="text-[9px] font-black text-rose-400 uppercase tracking-widest block flex items-center gap-1.5">
                    <Terminal className="h-4 w-4" /> Autonomic Container Repair logs
                  </span>
                </div>

                <p className="text-slate-400 font-sans leading-relaxed text-[10px]">
                  Scans system sockets runtime, checks ImgOptim core worker nodes inside microservice proxy grid, and automatically flushes stale processes.
                </p>

                <div className="flex justify-between items-center pt-1.5">
                  <span className="text-slate-500">Initiate container diagnosis:</span>
                  <button
                    onClick={handleRunAiDebugger}
                    disabled={isDebugActive}
                    className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg text-[10px] uppercase transition cursor-pointer"
                  >
                    {isDebugActive ? 'REPAIRS PUSHING...' : 'RUN SELF-REPAIR'}
                  </button>
                </div>

                {debugReport.length > 0 && (
                  <div className="p-2.5 bg-black rounded-lg text-[9px] font-mono text-neutral-400 max-h-36 overflow-y-auto space-y-1 select-text leading-normal">
                    {debugReport.map((line, idx) => {
                      const isResolved = line.includes('[诊断完结]') || line.includes('成功');
                      return (
                        <div key={idx} className={isResolved ? 'text-emerald-400 font-bold' : 'text-neutral-400'}>
                          {line}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Installed agents list */}
              <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl space-y-3 text-[10px] font-mono">
                <span className="text-[9px] text-slate-400 uppercase tracking-widest font-black block border-b border-slate-800 pb-1">
                  🌐 AI AGENTS EXTENSION MARKETPLAN
                </span>

                <div className="space-y-1.5">
                  {marketplaceAgents.map((agent) => (
                    <div key={agent.id} className="p-2 bg-black rounded-lg border border-slate-850 flex items-center justify-between">
                      <div>
                        <strong className="text-white block">{agent.name}</strong>
                        <span className="text-neutral-500 text-[8px] block">By {agent.creator} — {agent.desc}</span>
                      </div>
                      <button
                        onClick={() => handleInstallMarketplaceAgent(agent.id)}
                        className={`px-2 py-0.5 rounded text-[8.5px] font-bold uppercase transition border ${
                          agent.installed 
                            ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' 
                            : 'bg-black border-slate-800 text-neutral-500 hover:border-slate-500 hover:text-white'
                        }`}
                      >
                        {agent.installed ? 'STATUS: ACTIVE' : 'INSTALL'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Billing statistics */}
              <div className="p-3.5 bg-slate-900 border border-slate-810 rounded-xl space-y-3 text-[10px] font-mono">
                <span className="text-[9px] text-[#E2B659] uppercase tracking-widest font-extrabold block border-b border-slate-800 pb-1">
                  ⚖ Cumulative Platform API Cost Meter
                </span>

                <div className="space-y-1 text-slate-400 text-[9.5px]">
                  <div className="flex justify-between border-b border-slate-850 pb-0.5">
                    <span>LLM Text Node Tokens used:</span>
                    <strong className="text-white">${billingStats.aiQuotaUsed.toFixed(5)}</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-850 pb-0.5">
                    <span>Task Router executions:</span>
                    <strong className="text-white">${billingStats.agentNodeCost.toFixed(5)}</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-850 pb-0.5">
                    <span>Vision models overheads:</span>
                    <strong className="text-white">${billingStats.apiSurcharges.toFixed(5)}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Isolated DB hosting logs:</span>
                    <strong className="text-white">${billingStats.databaseVCPUHours.toFixed(5)}</strong>
                  </div>

                  <div className="p-3 bg-black rounded-lg text-center mt-2.5 border border-slate-800">
                    <span className="text-[8.5px] text-neutral-500 block uppercase font-bold leading-none">TOTAL SESSION ACCUMULATED BILLING</span>
                    <strong className="text-xl font-extrabold text-[#E2B659] block mt-1.5">
                      ${(billingStats.aiQuotaUsed + billingStats.agentNodeCost + billingStats.apiSurcharges + billingStats.databaseVCPUHours).toFixed(4)}
                    </strong>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Dynamic footer status synced with system mode */}
        <div className={`h-11 border-t ${borderLightSlate} px-5 flex items-center justify-between bg-black/10 text-[10px] text-neutral-400 font-sans`}>
          <div className="flex items-center space-x-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>{systemMode === 'business' ? '多端商户数据通道对齐中' : 'Gateway containers proxy synced'}</span>
          </div>
          <span className="font-mono text-[9px]">UTC {new Date().toISOString().slice(11,19)}</span>
        </div>
      </div>
    </>
  );
};
