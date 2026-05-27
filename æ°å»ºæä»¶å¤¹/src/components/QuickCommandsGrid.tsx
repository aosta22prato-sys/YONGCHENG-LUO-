import React from 'react';

interface QuickCommandsGridProps {
  onExecuteCommand?: (cmd: string) => void;
  currentTheme: 'obsidian_gold' | 'ceramic_white' | 'sage_minimalist';
}

export const QuickCommandsGrid: React.FC<QuickCommandsGridProps> = ({
  onExecuteCommand,
  currentTheme
}) => {
  const containerStyle = currentTheme === 'ceramic_white'
    ? 'bg-white border-slate-200 text-slate-900 shadow-sm' 
    : currentTheme === 'sage_minimalist'
    ? 'bg-[#1B221E] border-[#2A352F] text-[#ECF0EC]' 
    : 'bg-[#111214] border-[#1a1b1e] text-[#F5F7FA]';

  const headingStyle = currentTheme === 'ceramic_white' ? 'text-black font-extrabold tracking-tight' : 'text-[#F5F7FA]';
  const textMutedStyle = currentTheme === 'ceramic_white' ? 'text-neutral-500 font-medium' : 'text-[#8B93A1]';
  const innerBgStyle = currentTheme === 'ceramic_white' ? 'bg-neutral-50/70 border-neutral-200 rounded-lg' : 'bg-[#0B0B0C] border-[#1a1b1e]';

  const commands = [
    { 
      name: '查看库存与日志', 
      cmd: '查看系统运行日志与订单事务', 
      emoji: '📦', 
      bg: 'hover:border-blue-500/50', 
      textColor: 'text-blue-500', 
      desc: '快速重定向至系统全局日志及商户操作事务域' 
    },
    { 
      name: '新建 stock 连帽衫商品', 
      cmd: '新建 streetwear 连帽衫商品', 
      emoji: '📊', 
      bg: 'hover:border-emerald-500/50', 
      textColor: 'text-emerald-500', 
      desc: '自动调用产品智能体并在 BullMQ 中全自动编排 SKU' 
    },
    { 
      name: '大额退款智签请求', 
      cmd: '极速处理退款 O-1921', 
      emoji: '💸', 
      bg: 'hover:border-red-500/50', 
      textColor: 'text-red-500', 
      desc: '创建一笔待授权高危退款记录，加入智签人工验证流' 
    },
    { 
      name: '自适应主题重置', 
      cmd: '切换极简陶瓷白主题', 
      emoji: '🎨', 
      bg: 'hover:border-purple-500/50', 
      textColor: 'text-purple-500', 
      desc: '秒级触发 theme-switch 样式变量，重载瑞士美学调色板' 
    },
    { 
      name: '配置安全 WAF 限速', 
      cmd: '配置API限速规则', 
      emoji: '🚫', 
      bg: 'hover:border-yellow-500/50', 
      textColor: 'text-yellow-500', 
      desc: '保护大模型不被非法注入攻击，自动拦截暴力请求' 
    },
    { 
      name: '强制同步 Redis', 
      cmd: '强制同步Redis缓存', 
      emoji: '🔄', 
      bg: 'hover:border-cyan-500/50', 
      textColor: 'text-cyan-500', 
      desc: '秒级拉取远程商户数据库，执行内存与存储全量对齐' 
    },
    { 
      name: '拉取物理 API 指南', 
      cmd: '显示开发者物理对接口指南', 
      emoji: '👁️', 
      bg: 'hover:border-orange-500/50', 
      textColor: 'text-orange-500', 
      desc: '获取针对独立一句话开店客户端的前后端真实物理对接' 
    },
    { 
      name: '审查 AI 核心防御规则', 
      cmd: '配置WAF规则', 
      emoji: '🛡️', 
      bg: 'hover:border-pink-500/50', 
      textColor: 'text-pink-500', 
      desc: '配置多层自治网络防火墙，安全守护商户结算链路' 
    }
  ];

  return (
    <div className={`p-6 rounded border shadow-xs transition-colors duration-150 ${containerStyle}`}>
      <div className="flex justify-between items-center mb-4 border-b border-neutral-850/15 pb-2">
        <h2 className={`text-xs font-bold tracking-widest uppercase font-mono flex items-center gap-1.5 ${headingStyle}`}>
          <span className="p-1 rounded-full bg-blue-500/10 text-blue-500 shrink-0 select-none text-[11px]">⚡</span>
          快速业务命令调度区 (Quick Action Command Zone)
        </h2>
        <span className="text-[9px] text-[#7CFFF6] font-mono font-bold animate-pulse bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/20">
          MULTIVERSE SCHEDULER ACTIVE
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {commands.map((item, idx) => (
          <button 
            key={idx}
            onClick={() => onExecuteCommand && onExecuteCommand(item.cmd)}
            className={`p-4 rounded border text-left flex flex-col justify-between transition group active:scale-98 cursor-pointer ${innerBgStyle} ${item.bg} hover:shadow-xs`}
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg select-none">{item.emoji}</span>
                <span className={`text-[11px] font-extrabold ${currentTheme === 'ceramic_white' ? 'text-[#1E293B]' : 'text-[#F1F5F9]'}`}>
                  {item.name}
                </span>
              </div>
              <p className={`text-[9.5px] leading-relaxed line-clamp-2 mt-1 ${textMutedStyle}`}>
                {item.desc}
              </p>
            </div>
            <div className="mt-3.5 flex items-center justify-between border-t border-neutral-800/10 pt-2 text-[8px] font-bold font-mono text-neutral-500">
              <span className="truncate max-w-[80%]">执行: "{item.cmd}"</span>
              <span className={`opacity-0 group-hover:opacity-100 transition-opacity font-bold ${item.textColor}`}>
                RUN ➔
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
