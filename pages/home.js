// ============================================
// HOME PAGE - Platform Overview
// ============================================
function renderHomePage() {
  return `
  <div class="page-enter">
    <!-- Hero Section -->
    <div class="hero-section">
      <div style="position:relative;z-index:1">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;">
          <span class="tag primary" style="background:rgba(255,255,255,0.15);color:white;border:1px solid rgba(255,255,255,0.2);">
            <span class="pulse-dot" style="background:#60a5fa;"></span> 系统运行中
          </span>
          <span class="tag" style="background:rgba(255,255,255,0.1);color:rgba(255,255,255,0.8);border:1px solid rgba(255,255,255,0.15);">v3.2.0</span>
        </div>
        <h1 class="hero-title">集团 AI 智能诉讼管理平台</h1>
        <p class="hero-subtitle">围绕案件管理为核心，以 AI+数据驱动，构建智能化、可视化、协同化的新一代集团诉讼管理系统。整合作业中心、经营中心、决策中心，打造"分析—预警—协同—决策"一体化诉讼工作台。</p>
        <div style="display:flex;gap:12px;margin-top:24px;">
          <button class="btn btn-primary" style="background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.25);box-shadow:none;" onclick="switchPage('workspace')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
            进入工作台
          </button>
          <button class="btn" style="color:rgba(255,255,255,0.8);" onclick="switchPage('dashboard')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            经营驾驶舱 →
          </button>
        </div>
      </div>
    </div>

    <!-- Key Metrics -->
    <div class="grid-4 mb-lg animate-in animate-delay-1">
      <div class="stat-card primary">
        <div class="stat-icon primary">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <div class="stat-value">1,286</div>
        <div class="stat-label">在办案件总数</div>
        <div class="stat-trend up">↑ 12.3% 较上月</div>
      </div>
      <div class="stat-card danger">
        <div class="stat-icon danger">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        </div>
        <div class="stat-value">47</div>
        <div class="stat-label">高风险案件预警</div>
        <div class="stat-trend down">↑ 5 较上周新增</div>
      </div>
      <div class="stat-card warning">
        <div class="stat-icon warning">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        </div>
        <div class="stat-value">18.7<span style="font-size:16px;font-weight:600;">亿</span></div>
        <div class="stat-label">涉案总标的额</div>
        <div class="stat-trend up">↑ 8.1% 较上月</div>
      </div>
      <div class="stat-card success">
        <div class="stat-icon success">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
        </div>
        <div class="stat-value">82.5<span style="font-size:16px;font-weight:600;">%</span></div>
        <div class="stat-label">AI预测平均胜诉率</div>
        <div class="stat-trend up">↑ 3.2% 较上季度</div>
      </div>
    </div>

    <!-- Three Centers Overview -->
    <div class="section-header animate-in animate-delay-2">
      <div class="section-title"><span class="dot"></span>三大中心概览</div>
    </div>
    <div class="grid-3 mb-lg animate-in animate-delay-2">
      <!-- 作业中心 -->
      <div class="card" style="cursor:pointer;" onclick="switchPage('workspace')">
        <div style="padding:24px;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
            <div style="width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,#2563eb,#3b82f6);display:flex;align-items:center;justify-content:center;color:white;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
            </div>
            <div>
              <div style="font-size:18px;font-weight:800;">作业中心</div>
              <div class="text-sm text-muted">干活 · 办案协同</div>
            </div>
          </div>
          <p class="text-sm text-secondary" style="line-height:1.6;margin-bottom:16px;">面向法务专员、诉讼律师和业务协同人员，提供案件全生命周期办理、材料管理、流程跟踪和AI智能辅助。</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <span class="tag primary">案件办理</span>
            <span class="tag primary">材料管理</span>
            <span class="tag primary">AI摘要</span>
            <span class="tag primary">类案推送</span>
            <span class="tag primary">智能问答</span>
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:20px;padding-top:16px;border-top:1px solid var(--color-border-light);">
            <div style="text-align:center;"><div style="font-size:20px;font-weight:800;color:var(--color-primary-500);">128</div><div class="text-xs text-muted">待办任务</div></div>
            <div style="text-align:center;"><div style="font-size:20px;font-weight:800;color:var(--color-primary-500);">36</div><div class="text-xs text-muted">今日新增</div></div>
            <div style="text-align:center;"><div style="font-size:20px;font-weight:800;color:var(--color-primary-500);">15</div><div class="text-xs text-muted">催办中</div></div>
          </div>
        </div>
      </div>

      <!-- 经营中心 -->
      <div class="card" style="cursor:pointer;" onclick="switchPage('dashboard')">
        <div style="padding:24px;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
            <div style="width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,#6366f1,#818cf8);display:flex;align-items:center;justify-content:center;color:white;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            </div>
            <div>
              <div style="font-size:18px;font-weight:800;">经营中心</div>
              <div class="text-sm text-muted">看数 · 经营分析</div>
            </div>
          </div>
          <p class="text-sm text-secondary" style="line-height:1.6;margin-bottom:16px;">面向集团和专业公司管理层，提供诉讼全景图、1+N驾驶舱、管理报表、健康度看板和经营分析。</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <span class="tag info">全景图</span>
            <span class="tag info">驾驶舱</span>
            <span class="tag info">管理报表</span>
            <span class="tag info">健康度</span>
            <span class="tag info">智能问数</span>
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:20px;padding-top:16px;border-top:1px solid var(--color-border-light);">
            <div style="text-align:center;"><div style="font-size:20px;font-weight:800;color:var(--color-accent);">32</div><div class="text-xs text-muted">专业公司</div></div>
            <div style="text-align:center;"><div style="font-size:20px;font-weight:800;color:var(--color-accent);">56</div><div class="text-xs text-muted">报表模板</div></div>
            <div style="text-align:center;"><div style="font-size:20px;font-weight:800;color:var(--color-accent);">T+0</div><div class="text-xs text-muted">实时更新</div></div>
          </div>
        </div>
      </div>

      <!-- 决策中心 -->
      <div class="card" style="cursor:pointer;" onclick="switchPage('alert')">
        <div style="padding:24px;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
            <div style="width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,#f59e0b,#ef4444);display:flex;align-items:center;justify-content:center;color:white;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            </div>
            <div>
              <div style="font-size:18px;font-weight:800;">决策中心</div>
              <div class="text-sm text-muted">发现问题 · 风险研判</div>
            </div>
          </div>
          <p class="text-sm text-secondary" style="line-height:1.6;margin-bottom:16px;">围绕问题发现和管理决策，提供AI预警、胜诉率预测、智能问数、类案穿透分析和深度研究报告。</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <span class="tag danger">主动预警</span>
            <span class="tag warning">风险预测</span>
            <span class="tag danger">智能问数</span>
            <span class="tag warning">深度研究</span>
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:20px;padding-top:16px;border-top:1px solid var(--color-border-light);">
            <div style="text-align:center;"><div style="font-size:20px;font-weight:800;color:var(--color-danger);">47</div><div class="text-xs text-muted">活跃预警</div></div>
            <div style="text-align:center;"><div style="font-size:20px;font-weight:800;color:var(--color-warning);">12</div><div class="text-xs text-muted">待处理</div></div>
            <div style="text-align:center;"><div style="font-size:20px;font-weight:800;color:var(--color-success);">89%</div><div class="text-xs text-muted">处理率</div></div>
          </div>
        </div>
      </div>
    </div>

    <!-- AI Insights + Recent Events -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;" class="animate-in animate-delay-3">
      <!-- AI Insights -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-500)" stroke-width="2"><path d="M12 2a4 4 0 0 1 4 4v2H8V6a4 4 0 0 1 4-4z"/><rect x="3" y="8" width="18" height="12" rx="2"/><circle cx="9" cy="14" r="1.5" fill="var(--color-primary-500)"/><circle cx="15" cy="14" r="1.5" fill="var(--color-primary-500)"/></svg>
            AI 智能洞察
          </div>
          <span class="tag primary" style="font-size:10px;">实时更新</span>
        </div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:12px;">
          <div class="ai-insight-card">
            <div class="ai-insight-title">⚠️ 高风险集中预警</div>
            <div class="ai-insight-text">AI识别到近30日内，知识产权类案件败诉率环比上升18.3%，主要集中在华东区域3家专业公司。建议关注证据准备完整性。</div>
            <div style="margin-top:8px;"><button class="btn btn-sm btn-ghost">查看详情 →</button></div>
          </div>
          <div class="ai-insight-card">
            <div class="ai-insight-title">📊 异常费用波动</div>
            <div class="ai-insight-text">某专业公司本月律师费支出较预算偏差+42%，主要因3起重大诉讼紧急增聘外部律所。已自动生成异常分析报告。</div>
            <div style="margin-top:8px;"><button class="btn btn-sm btn-ghost">查看报告 →</button></div>
          </div>
          <div class="ai-insight-card">
            <div class="ai-insight-title">🔍 类案裁判趋势</div>
            <div class="ai-insight-text">近期建设工程合同纠纷中，法院对"工期延误"的认定标准发生变化，72%的判决采用了新的计算方式。</div>
            <div style="margin-top:8px;"><button class="btn btn-sm btn-ghost">查看分析 →</button></div>
          </div>
        </div>
      </div>

      <!-- Recent Tasks & Events -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-500)" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            近期动态
          </div>
          <button class="btn btn-sm btn-outline">全部</button>
        </div>
        <div class="card-body" style="padding:0;">
          <div style="padding:14px 20px;border-bottom:1px solid var(--color-border-light);display:flex;align-items:center;gap:12px;">
            <span class="tag danger" style="min-width:54px;justify-content:center;">紧急</span>
            <div style="flex:1;">
              <div style="font-weight:600;font-size:13px;">CA-2024-089 庭审日临近提醒</div>
              <div class="text-xs text-muted" style="margin-top:2px;">距开庭仅剩3个工作日，材料清单尚有2项未完成</div>
            </div>
            <span class="text-xs text-muted">10分钟前</span>
          </div>
          <div style="padding:14px 20px;border-bottom:1px solid var(--color-border-light);display:flex;align-items:center;gap:12px;">
            <span class="tag warning" style="min-width:54px;justify-content:center;">催办</span>
            <div style="flex:1;">
              <div style="font-weight:600;font-size:13px;">张律师提交了CA-2024-065代理意见</div>
              <div class="text-xs text-muted" style="margin-top:2px;">已自动触发AI审核，预计15分钟内完成检查</div>
            </div>
            <span class="text-xs text-muted">32分钟前</span>
          </div>
          <div style="padding:14px 20px;border-bottom:1px solid var(--color-border-light);display:flex;align-items:center;gap:12px;">
            <span class="tag success" style="min-width:54px;justify-content:center;">完成</span>
            <div style="flex:1;">
              <div style="font-weight:600;font-size:13px;">CA-2024-041 判决书已生效</div>
              <div class="text-xs text-muted" style="margin-top:2px;">一审胜诉，判决对方赔偿850万元 · AI已完成案件复盘</div>
            </div>
            <span class="text-xs text-muted">1小时前</span>
          </div>
          <div style="padding:14px 20px;border-bottom:1px solid var(--color-border-light);display:flex;align-items:center;gap:12px;">
            <span class="tag info" style="min-width:54px;justify-content:center;">AI</span>
            <div style="flex:1;">
              <div style="font-weight:600;font-size:13px;">AI预警：某设备公司合同纠纷败诉风险升高</div>
              <div class="text-xs text-muted" style="margin-top:2px;">胜诉率从78%降至52%，建议补充关键证据</div>
            </div>
            <span class="text-xs text-muted">2小时前</span>
          </div>
          <div style="padding:14px 20px;display:flex;align-items:center;gap:12px;">
            <span class="tag neutral" style="min-width:54px;justify-content:center;">分派</span>
            <div style="flex:1;">
              <div style="font-weight:600;font-size:13px;">新案件分派：华南地区建工纠纷</div>
              <div class="text-xs text-muted" style="margin-top:2px;">涉案标的2,300万元 · AI已匹配推荐3位律师</div>
            </div>
            <span class="text-xs text-muted">3小时前</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Stats Bar -->
    <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:12px;margin-top:24px;" class="animate-in animate-delay-4">
      <div class="card" style="padding:16px;text-align:center;">
        <div class="text-xs text-muted mb-sm">今日结案</div>
        <div style="font-size:24px;font-weight:800;color:var(--color-success);">8</div>
      </div>
      <div class="card" style="padding:16px;text-align:center;">
        <div class="text-xs text-muted mb-sm">本月新增</div>
        <div style="font-size:24px;font-weight:800;color:var(--color-primary-500);">67</div>
      </div>
      <div class="card" style="padding:16px;text-align:center;">
        <div class="text-xs text-muted mb-sm">超期案件</div>
        <div style="font-size:24px;font-weight:800;color:var(--color-danger);">12</div>
      </div>
      <div class="card" style="padding:16px;text-align:center;">
        <div class="text-xs text-muted mb-sm">AI分析次数</div>
        <div style="font-size:24px;font-weight:800;color:var(--color-accent);">3,847</div>
      </div>
      <div class="card" style="padding:16px;text-align:center;">
        <div class="text-xs text-muted mb-sm">关联专业公司</div>
        <div style="font-size:24px;font-weight:800;color:var(--color-info);">32</div>
      </div>
      <div class="card" style="padding:16px;text-align:center;">
        <div class="text-xs text-muted mb-sm">外部律师</div>
        <div style="font-size:24px;font-weight:800;color:var(--color-warning);">186</div>
      </div>
    </div>
  </div>
  `;
}
