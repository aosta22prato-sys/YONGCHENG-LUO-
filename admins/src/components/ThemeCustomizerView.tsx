import React, { useState } from 'react';
import { Palette, MessageSquareCode, Sparkles, HelpCircle, Sliders, CheckCircle2, AlertTriangle } from 'lucide-react';
import { cn } from '../lib/utils';
import { StoreTheme } from '../types';
import { MOCK_DB, notifyDbChanged } from '../services/gemini';
import { useTranslation } from '../lib/translations';

interface ThemeCustomizerViewProps {
  theme: StoreTheme;
  onSendMessage: (msg: string) => void;
  language?: 'CN' | 'EN';
}

export default function ThemeCustomizerView({ theme, onSendMessage, language = 'CN' }: ThemeCustomizerViewProps) {
  const { t } = useTranslation(language);
  const [themeStyle, setThemeStyle] = useState(theme.themeStyle);
  const [primaryColor, setPrimaryColor] = useState(theme.primaryColor);
  const [layoutConfig, setLayoutConfig] = useState(theme.layoutConfig);
  const [bannerTitle, setBannerTitle] = useState(theme.bannerTitle);
  const [bannerSubtitle, setBannerSubtitle] = useState(theme.bannerSubtitle);

  // Corporate design system ratio states
  const [neutralPct, setNeutralPct] = useState(60);
  const [bluePct, setBluePct] = useState(9);
  const [redPct, setRedPct] = useState(9);
  const [greenPct, setGreenPct] = useState(4);
  const [purplePct, setPurplePct] = useState(4);
  const [orangePct, setOrangePct] = useState(4);
  const [otherPct, setOtherPct] = useState(10);

  const [activeAlert, setActiveAlert] = useState<string | null>(null);

  const totalSum = neutralPct + bluePct + redPct + greenPct + purplePct + orangePct + otherPct;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mutate the mock database directly for fully authentic interactive sync
    MOCK_DB.theme.themeStyle = themeStyle;
    MOCK_DB.theme.primaryColor = primaryColor;
    MOCK_DB.theme.layoutConfig = layoutConfig;
    MOCK_DB.theme.bannerTitle = bannerTitle;
    MOCK_DB.theme.bannerSubtitle = bannerSubtitle;
    notifyDbChanged();

    onSendMessage(
      `Save store style preferences. ThemeStyle: '${themeStyle}', PrimaryColor: '${primaryColor}', LayoutConfig: '${layoutConfig}', BannerTitle: '${bannerTitle}', BannerSubtitle: '${bannerSubtitle}'. Design System color ratios locked at: Gray(${neutralPct}%), Blue(${bluePct}%), Red(${redPct}%), Green(${greenPct}%), Purple(${purplePct}%), Orange(${orangePct}%), Others(${otherPct}%). Total: ${totalSum}%.`
    );
  };

  return (
    <div className="space-y-6 pb-10">
      
      {activeAlert && (
        <div className="bg-emerald-950/80 border border-emerald-500/30 text-emerald-200 text-xs px-4 py-3 rounded-xl flex items-center gap-2 shadow-lg animate-in fade-in slide-in-from-top-2 duration-300">
          <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
          <span className="font-sans font-medium">{activeAlert}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Core Settings Form */}
        <div className="bg-[#120f26] rounded-3xl border border-[#231b45] p-8 shadow-md lg:col-span-2 space-y-6">
          <div>
            <h3 className="font-display font-medium text-18 text-white flex items-center gap-1.5">
              <Palette className="text-[#a78bfa]" size={18} />
              {t("theme.title", "Store Theme Customizer")}
            </h3>
            <p className="text-xs text-[#a7a2ce]">
              {t("theme.desc", "Adjust alignment parameters of your live mock storefront in real-time.")}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase block mb-1">Preset Style Vibe</label>
                <select 
                  value={themeStyle}
                  onChange={(e) => setThemeStyle(e.target.value as any)}
                  className="w-full bg-[#1b1738] border border-[#2d255c] text-white text-13 px-3 py-2.5 rounded-lg outline-none"
                >
                  <option value="monochrome">Luxe Monochrome B&W (Extreme Minimalism)</option>
                  <option value="apple">Pure Minimalist (Apple Style)</option>
                  <option value="nordic">Cozy Warm Wood (Nordic Style)</option>
                  <option value="cyber">Glow Amethyst (Cyber Style)</option>
                  <option value="sand">Warm Sahara (Desert Style)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase block mb-1">Accent Primary Color</label>
                <div className="flex gap-2">
                  <input 
                    type="color" 
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-10 h-10 border border-[#2d255c] bg-transparent rounded cursor-pointer shrink-0"
                  />
                  <input 
                    type="text" 
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-full bg-[#1b1738] border border-[#2d255c] text-white text-13 px-3 py-2 rounded-lg font-mono outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase block mb-1">Header Layout</label>
                <select 
                  value={layoutConfig}
                  onChange={(e) => setLayoutConfig(e.target.value as any)}
                  className="w-full bg-[#1b1738] border border-[#2d255c] text-white text-13 px-3 py-2.5 rounded-lg outline-none"
                >
                  <option value="centered">Standard Centered Text</option>
                  <option value="hero_banner">Immersive Unsplash Cover Banner</option>
                </select>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#1d163f]">
              <div>
                <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase block mb-1">Primary Display Headline</label>
                <input 
                  type="text" 
                  value={bannerTitle}
                  onChange={(e) => setBannerTitle(e.target.value)}
                  className="w-full bg-[#1b1738] border border-[#2d255c] text-white rounded-xl px-4 py-2.5 text-13 outline-none focus:border-[#8b5cf6]"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase block mb-1">Sub-headline Copy</label>
                <input 
                  type="text" 
                  value={bannerSubtitle}
                  onChange={(e) => setBannerSubtitle(e.target.value)}
                  className="w-full bg-[#1b1738] border border-[#2d255c] text-white rounded-xl px-4 py-2.5 text-13 outline-none focus:border-[#8b5cf6]"
                />
              </div>
            </div>

            {/* Design System Color Ratio Allocator */}
            <div className="pt-6 border-t border-[#1d163f] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="font-display font-medium text-14 text-white flex items-center gap-1.5">
                    <Sparkles size={14} className="text-amber-400" />
                    {t("theme.allocatorTitle", "Design System Color Allocator", "系统色彩黄金配比控制台")}
                  </h4>
                  <p className="text-[11px] text-zinc-400 select-none">
                    {t("theme.allocatorDesc", "Fine-tune color distribution in the active theme (total sum must equal 100%).", "根据设计规范细化各色系分布比例（总计权重精度须刚好满足 100%）。")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setNeutralPct(60);
                    setBluePct(9);
                    setRedPct(9);
                    setGreenPct(4);
                    setPurplePct(4);
                    setOrangePct(4);
                    setOtherPct(10);
                    setActiveAlert(t("theme.lockedAlert", "Corporate standard ratio preset (60:9:9:4:4:4:10) strictly applied and locked!", "已成功恢复并锁定企业标准黄金色彩配比 (60:9:9:4:4:4:10)！"));
                    setTimeout(() => setActiveAlert(null), 3000);
                  }}
                  className="px-3 py-1.5 bg-gradient-to-r from-violet-600/30 to-fuchsia-600/30 hover:from-violet-600/50 hover:to-fuchsia-600/50 border border-violet-500/30 rounded-lg text-[10px] font-mono text-violet-200 font-bold tracking-tight hover:text-white transition-all shadow-md flex items-center gap-1 cursor-pointer"
                >
                  🎯 {t("theme.lockRatioBtn", "Lock Corporate 60:9:9:4:4:4:10 Ratio", "一键锁定 60:9:9:4:4:4:10 黄金配比")}
                </button>
              </div>

              {/* Progress visual allocation bar representing 100% */}
              <div className="space-y-2">
                <div className="h-5 rounded-xl overflow-hidden flex border border-[#1b1542] bg-[#0c091f]">
                  <div className="h-full bg-zinc-650 transition-all duration-300 relative group flex items-center justify-center bg-zinc-600" style={{ width: `${neutralPct}%` }}>
                    <span className="text-[9px] font-bold text-white font-mono select-none" title={`Neutral: ${neutralPct}%`}>
                      {neutralPct > 6 && `${neutralPct}%`}
                    </span>
                  </div>
                  <div className="h-full bg-blue-500 transition-all duration-300 relative group flex items-center justify-center" style={{ width: `${bluePct}%` }}>
                    <span className="text-[9px] font-bold text-white font-mono select-none" title={`Blue: ${bluePct}%`}>
                      {bluePct > 6 && `${bluePct}%`}
                    </span>
                  </div>
                  <div className="h-full bg-red-500 transition-all duration-300 relative group flex items-center justify-center" style={{ width: `${redPct}%` }}>
                    <span className="text-[9px] font-bold text-white font-mono select-none" title={`Red: ${redPct}%`}>
                      {redPct > 6 && `${redPct}%`}
                    </span>
                  </div>
                  <div className="h-full bg-emerald-500 transition-all duration-300 relative group flex items-center justify-center" style={{ width: `${greenPct}%` }}>
                    <span className="text-[9px] font-bold text-white font-mono select-none" title={`Green: ${greenPct}%`}>
                      {greenPct > 5 && `${greenPct}%`}
                    </span>
                  </div>
                  <div className="h-full bg-purple-500 transition-all duration-300 relative group flex items-center justify-center" style={{ width: `${purplePct}%` }}>
                    <span className="text-[9px] font-bold text-white font-mono select-none" title={`Purple: ${purplePct}%`}>
                      {purplePct > 5 && `${purplePct}%`}
                    </span>
                  </div>
                  <div className="h-full bg-amber-500 transition-all duration-300 relative group flex items-center justify-center" style={{ width: `${orangePct}%` }}>
                    <span className="text-[9px] font-bold text-white font-mono select-none" title={`Orange: ${orangePct}%`}>
                      {orangePct > 5 && `${orangePct}%`}
                    </span>
                  </div>
                  <div className="h-full bg-zinc-400 transition-all duration-300 relative group flex items-center justify-center" style={{ width: `${otherPct}%` }}>
                    <span className="text-[9px] font-bold text-zinc-900 font-mono select-none" title={`Others: ${otherPct}%`}>
                      {otherPct > 6 && `${otherPct}%`}
                    </span>
                  </div>
                </div>

                {/* Legend swatches representation */}
                <div className="grid grid-cols-2 md:grid-cols-7 gap-2 text-[10px] font-mono select-none">
                  <div className="flex items-center gap-1.5 p-1.5 bg-[#1b1738]/40 border border-[#2d255c]/30 rounded">
                    <span className="w-2.5 h-2.5 rounded bg-zinc-650 shrink-0 bg-zinc-550" style={{ backgroundColor: '#52525b' }} />
                    <span className="text-zinc-300">{t("theme.neutral", "Neutral", "灰度")}: <strong className="text-white">{neutralPct}%</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 p-1.5 bg-[#1b1738]/40 border border-[#2d255c]/30 rounded">
                    <span className="w-2.5 h-2.5 rounded bg-blue-500 shrink-0" />
                    <span className="text-zinc-300">{t("theme.blue", "Blue", "蓝色")}: <strong className="text-white">{bluePct}%</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 p-1.5 bg-[#1b1738]/40 border border-[#2d255c]/30 rounded">
                    <span className="w-2.5 h-2.5 rounded bg-red-500 shrink-0" />
                    <span className="text-zinc-300">{t("theme.red", "Red", "红色")}: <strong className="text-white">{redPct}%</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 p-1.5 bg-[#1b1738]/40 border border-[#2d255c]/30 rounded">
                    <span className="w-2.5 h-2.5 rounded bg-emerald-500 shrink-0" />
                    <span className="text-zinc-300">{t("theme.green", "Green", "绿色")}: <strong className="text-white">{greenPct}%</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 p-1.5 bg-[#1b1738]/40 border border-[#2d255c]/30 rounded">
                    <span className="w-2.5 h-2.5 rounded bg-purple-500 shrink-0" />
                    <span className="text-zinc-300">{t("theme.purple", "Purple", "紫色")}: <strong className="text-white">{purplePct}%</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 p-1.5 bg-[#1b1738]/40 border border-[#2d255c]/30 rounded">
                    <span className="w-2.5 h-2.5 rounded bg-amber-500 shrink-0" />
                    <span className="text-zinc-300">{t("theme.orange", "Orange", "橙色")}: <strong className="text-white">{orangePct}%</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 p-1.5 bg-[#1b1738]/40 border border-[#2d255c]/30 rounded">
                    <span className="w-2.5 h-2.5 rounded bg-zinc-400 shrink-0" />
                    <span className="text-zinc-300">{t("theme.others", "Others", "其他")}: <strong className="text-white">{otherPct}%</strong></span>
                  </div>
                </div>
              </div>

              {/* Slider adjustment panels */}
              <div className="bg-[#0b0821] p-4 rounded-2xl border border-[#251b4b] space-y-4">
                <div className="flex justify-between items-center text-[11px] font-mono font-bold text-[#beb5f4]">
                  <span className="flex items-center gap-1"><Sliders size={12} /> {t("theme.sliderAllocator", "Proportional Slider Allocator", "按比例无极滑动配比器")}</span>
                  <span className={cn(
                    "font-bold text-xs",
                    (totalSum === 100) ? "text-emerald-400" : "text-rose-400 animate-pulse"
                  )}>
                    {t("theme.runningSum", "Running Sum: ", "当前总和: ")} {totalSum}%
                  </span>
                </div>

                {totalSum !== 100 && (
                  <div className="bg-rose-950/40 border border-rose-500/20 rounded-xl p-3 text-xs text-rose-300 font-mono flex items-center gap-2 animate-bounce">
                    <AlertTriangle size={14} className="text-rose-400 shrink-0" />
                    <span>
                      {t("theme.ratioMismatchWarn", `Combined values must equal exactly 100% (Current sum is ${totalSum}%). Adjust sliders to compensate.`, `色彩比例总和必须恰好为 100% (当前总和 ${totalSum}%)！请通过滑块微调。`)}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1 bg-[#151138]/40 p-3 rounded-xl border border-[#2d255c]/20">
                    <div className="flex justify-between text-xs font-mono strings-wrapper">
                      <span className="text-zinc-300">⚪ {t("theme.neutralGrays", "Neutral Grays", "灰度系统 (Neutral)")}</span>
                      <span className="text-white font-bold">{neutralPct}%</span>
                    </div>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={neutralPct}
                      onChange={(e) => setNeutralPct(Number(e.target.value))}
                      className="w-full accent-zinc-500 h-1 cursor-pointer bg-zinc-800"
                    />
                  </div>

                  {/* Blue Interactive slider */}
                  <div className="space-y-1 bg-[#151138]/40 p-3 rounded-xl border border-[#2d255c]/20">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-blue-300">🔵 {t("theme.blueHighlight", "Interactive Blue", "蓝色主色 (Blue)")}</span>
                      <span className="text-blue-400 font-bold">{bluePct}%</span>
                    </div>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={bluePct}
                      onChange={(e) => setBluePct(Number(e.target.value))}
                      className="w-full accent-blue-500 h-1 cursor-pointer bg-zinc-800"
                    />
                  </div>

                  {/* Red Danger slider */}
                  <div className="space-y-1 bg-[#151138]/40 p-3 rounded-xl border border-[#2d255c]/20">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-red-300">🔴 {t("theme.redDanger", "Danger Red", "红色警告 (Red)")}</span>
                      <span className="text-red-400 font-bold">{redPct}%</span>
                    </div>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={redPct}
                      onChange={(e) => setRedPct(Number(e.target.value))}
                      className="w-full accent-red-500 h-1 cursor-pointer bg-zinc-800"
                    />
                  </div>

                  {/* Green Success slider */}
                  <div className="space-y-1 bg-[#151138]/40 p-3 rounded-xl border border-[#2d255c]/20">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-emerald-300">🟢 {t("theme.greenSuccess", "Success Green", "绿色安全 (Green)")}</span>
                      <span className="text-emerald-400 font-bold">{greenPct}%</span>
                    </div>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={greenPct}
                      onChange={(e) => setGreenPct(Number(e.target.value))}
                      className="w-full accent-emerald-500 h-1 cursor-pointer bg-zinc-800"
                    />
                  </div>

                  {/* Purple Accent slider */}
                  <div className="space-y-1 bg-[#151138]/40 p-3 rounded-xl border border-[#2d255c]/20">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-purple-300">🟣 {t("theme.purpleAccent", "Purple Highlight", "紫色高频 (Purple)")}</span>
                      <span className="text-purple-400 font-bold">{purplePct}%</span>
                    </div>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={purplePct}
                      onChange={(e) => setPurplePct(Number(e.target.value))}
                      className="w-full accent-purple-500 h-1 cursor-pointer bg-zinc-800"
                    />
                  </div>

                  {/* Orange Warm slider */}
                  <div className="space-y-1 bg-[#151138]/40 p-3 rounded-xl border border-[#2d255c]/20">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-amber-300">🟠 {t("theme.orangeWarm", "Orange Warning", "橙色推荐 (Orange)")}</span>
                      <span className="text-amber-400 font-bold">{orangePct}%</span>
                    </div>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={orangePct}
                      onChange={(e) => setOrangePct(Number(e.target.value))}
                      className="w-full accent-amber-500 h-1 cursor-pointer bg-zinc-800"
                    />
                  </div>

                  {/* Others transparency slider */}
                  <div className="space-y-1 bg-[#151138]/40 p-3 rounded-xl border border-[#2d255c]/20 md:col-span-2">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-zinc-400">🔘 {t("theme.othersTranslucent", "Others & Translucent layers", "其他与透态层 (Others & Translucency)")}</span>
                      <span className="text-zinc-355 text-white font-bold">{otherPct}%</span>
                    </div>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={otherPct}
                      onChange={(e) => setOtherPct(Number(e.target.value))}
                      className="w-full accent-zinc-450 h-1 cursor-pointer bg-zinc-800"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t border-[#1d163f]">
              <button 
                type="submit"
                disabled={totalSum !== 100}
                className={cn(
                  "w-full py-2.5 rounded-lg font-mono font-bold text-12 shadow transition-all duration-300",
                  totalSum === 100 
                    ? "bg-[#8b5cf6] hover:bg-[#7c3aed] text-white cursor-pointer" 
                    : "bg-[#272343] text-zinc-500 border border-[#2d255c] cursor-not-allowed"
                )}
              >
                {totalSum === 100 
                  ? t("theme.syncBtn", "Sync Customized Style & Ratios →", "保存并同步当前视觉与比例配色 →")
                  : t("theme.syncBtnDisabled", "⚠ Balance system ratios to 100% to Sync", "⚠ 请先平衡色彩配比使总和刚好为 100%")
                }
              </button>
            </div>
          </form>
        </div>

        {/* Info panel */}
        <div className="bg-[#120f26] rounded-3xl border border-[#231b45] p-6 space-y-4">
          <span className="text-[10px] font-mono text-zinc-400 uppercase block font-bold">Theme engine metadata</span>
          
          <div className="space-y-2.5 text-xs text-zinc-300 font-sans leading-relaxed">
            <p>
              Your layout overrides alter variables passed directly to the interactive preview frame.
            </p>
            <p className="border-t border-[#231a47] pt-2">
              <strong className="text-white">Active theme preset:</strong> <span className="font-mono text-purple-300">{theme.themeStyle}</span>
            </p>
            <p>
              <strong className="text-white">Applied background:</strong> {theme.themeStyle === 'monochrome' ? 'Ultimate polar high-contrast stark ivory' : theme.themeStyle === 'apple' ? 'Sandwashed offwhite' : theme.themeStyle === 'nordic' ? 'Warm grain papyrus' : 'Cosmic jet obsidian'}
            </p>
            <div className="pt-2 border-t border-[#231a47] space-y-1.5">
              <strong className="text-white text-[10px] font-mono uppercase block text-purple-300">Ratios Guidelines:</strong>
              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                <div>Neutral: <span className="text-zinc-400">60%</span></div>
                <div>Blue/Main: <span className="text-blue-400">9%</span></div>
                <div>Red/Error: <span className="text-red-400">9%</span></div>
                <div>Green: <span className="text-emerald-400">4%</span></div>
                <div>Purple: <span className="text-purple-400">4%</span></div>
                <div>Orange: <span className="text-amber-400">4%</span></div>
                <div className="col-span-2">Others: <span className="text-zinc-400">10%</span></div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
