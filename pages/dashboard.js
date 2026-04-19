// ============================================
// DASHBOARD PAGE - Business Operations Center (1+N Cockpit)
// ============================================
function renderDashboardPage() {
  return `
  <div class="page-enter">
    <!-- Dashboard Hero -->
    <div class="dashboard-hero">
      <div style="position:relative;z-index:1;">
        <div style="font-size:13px;color:rgba(255,255,255,0.6);margin-bottom:8px;">集团诉讼风险全景图 · 1+N驾驶舱</div>
        <h1 style="font-size:28px;font-weight:900;margin-bottom:8px;">经营中心驾驶舱</h1>
        <p style="font-size:13px;color:rgba(255,255,255,0.7);max-width:500px;">覆盖集团总部及32家专业公司，实时监控诉讼案件、风险态势与经营指标。数据更新时间：${new Date().toLocaleString('zh-CN')}</p>
      </div>
      <div style="display:flex;gap:24px;position:relative;z-index:1;">
        <div style="text-align:center;">
          <div style="font-size:36px;font-weight:900;">1,286</div>
          <div style="font-size:12px;color:rgba(255,255,255,0.6);">在办案件</div>
        </div>
        <div style="width:1px;background:rgba(255,255,255,0.15);"></div>
        <div style="text-align:center;">
          <div style="font-size:36px;font-weight:900;">18.7<span style="font-size:18px;">亿</span></div>
          <div style="font-size:12px;color:rgba(255,255,255,0.6);">涉案总标的</div>
        </div>
        <div style="width:1px;background:rgba(255,255,255,0.15);"></div>
        <div style="text-align:center;">
          <div style="font-size:36px;font-weight:900;">32</div>
          <div style="font-size:12px;color:rgba(255,255,255,0.6);">专业公司</div>
        </div>
      </div>
    </div>

    <!-- KPI Row -->
    <div class="grid-5 mb-lg">
      <div class="stat-card primary">
        <div class="stat-label">本月新增案件</div>
        <div class="stat-value">67</div>
        <div class="stat-trend up">↑ 15% 环比</div>
      </div>
      <div class="stat-card success">
        <div class="stat-label">本月结案</div>
        <div class="stat-value">43</div>
        <div class="stat-trend up">↑ 22% 环比</div>
      </div>
      <div class="stat-card danger">
        <div class="stat-label">高风险案件</div>
        <div class="stat-value" style="color:var(--color-danger);">47</div>
        <div class="stat-trend down">↑ 5 新增</div>
      </div>
      <div class="stat-card warning">
        <div class="stat-label">超期案件</div>
        <div class="stat-value" style="color:var(--color-warning);">12</div>
        <div class="stat-trend down">↑ 3 新增</div>
      </div>
      <div class="stat-card info">
        <div class="stat-label">平均结案周期</div>
        <div class="stat-value">127<span style="font-size:14px;">天</span></div>
        <div class="stat-trend up">↓ 8天 较上季</div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:20px;margin-bottom:20px;">
      <!-- Case Distribution Chart -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">📊 案件类型分布</div>
          <div style="display:flex;gap:6px;">
            <span class="filter-chip active" style="font-size:11px;">本年</span>
            <span class="filter-chip" style="font-size:11px;">本季</span>
            <span class="filter-chip" style="font-size:11px;">本月</span>
          </div>
        </div>
        <div class="card-body">
          <div style="display:flex;gap:24px;align-items:center;">
            <!-- Simulated Donut -->
            <div style="position:relative;width:180px;height:180px;flex-shrink:0;">
              <svg width="180" height="180" viewBox="0 0 180 180">
                <circle cx="90" cy="90" r="70" fill="none" stroke="#2563eb" stroke-width="18" stroke-dasharray="132 308" transform="rotate(-90 90 90)"/>
                <circle cx="90" cy="90" r="70" fill="none" stroke="#6366f1" stroke-width="18" stroke-dasharray="88 352" stroke-dashoffset="-132" transform="rotate(-90 90 90)"/>
                <circle cx="90" cy="90" r="70" fill="none" stroke="#06b6d4" stroke-width="18" stroke-dasharray="66 374" stroke-dashoffset="-220" transform="rotate(-90 90 90)"/>
                <circle cx="90" cy="90" r="70" fill="none" stroke="#f59e0b" stroke-width="18" stroke-dasharray="55 385" stroke-dashoffset="-286" transform="rotate(-90 90 90)"/>
                <circle cx="90" cy="90" r="70" fill="none" stroke="#10b981" stroke-width="18" stroke-dasharray="44 396" stroke-dashoffset="-341" transform="rotate(-90 90 90)"/>
                <circle cx="90" cy="90" r="70" fill="none" stroke="#e2e8f0" stroke-width="18" stroke-dasharray="55 385" stroke-dashoffset="-385" transform="rotate(-90 90 90)"/>
              </svg>
              <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;">
                <div style="font-size:28px;font-weight:900;">1,286</div>
                <div class="text-xs text-muted">总案件</div>
              </div>
            </div>
            <!-- Legend -->
            <div style="flex:1;">
              ${[
                {label:'合同纠纷', count: 425, pct: '33%', color: '#2563eb'},
                {label:'劳动争议', count: 283, pct: '22%', color: '#6366f1'},
                {label:'知识产权', count: 212, pct: '16.5%', color: '#06b6d4'},
                {label:'建设工程', count: 178, pct: '13.8%', color: '#f59e0b'},
                {label:'侵权责任', count: 102, pct: '7.9%', color: '#10b981'},
                {label:'其他', count: 86, pct: '6.7%', color: '#e2e8f0'}
              ].map(item => `
                <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--color-border-light);">
                  <div style="display:flex;align-items:center;gap:8px;">
                    <div style="width:10px;height:10px;border-radius:3px;background:${item.color};"></div>
                    <span style="font-size:13px;">${item.label}</span>
                  </div>
                  <div style="display:flex;align-items:center;gap:12px;">
                    <span style="font-weight:700;font-size:14px;">${item.count}</span>
                    <span class="text-xs text-muted" style="width:40px;text-align:right;">${item.pct}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- Company Ranking -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">🏢 专业公司案件排名</div>
          <button class="btn btn-sm btn-ghost" onclick="switchPage('company-board')">查看全部 →</button>
        </div>
        <div class="card-body" style="padding:0;">
          ${[
            {name:'华东物业管理', count: 89, amount: '2.3亿', risk: 'high'},
            {name:'华南建设集团', count: 76, amount: '3.8亿', risk: 'high'},
            {name:'西部能源开发', count: 65, amount: '1.5亿', risk: 'medium'},
            {name:'北方科技公司', count: 58, amount: '0.9亿', risk: 'low'},
            {name:'中部商业运营', count: 52, amount: '1.2亿', risk: 'medium'},
            {name:'东部金融控股', count: 48, amount: '4.1亿', risk: 'high'},
          ].map((co, i) => `
            <div style="display:flex;align-items:center;gap:12px;padding:12px 20px;border-bottom:1px solid var(--color-border-light);">
              <div style="width:24px;height:24px;border-radius:50%;background:${i < 3 ? 'var(--gradient-accent)' : 'var(--color-border-light)'};color:${i < 3 ? 'white' : 'var(--color-text-muted)'};display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;">${i+1}</div>
              <div style="flex:1;">
                <div style="font-weight:600;font-size:13px;">${co.name}</div>
              </div>
              <div style="text-align:right;">
                <div style="font-weight:700;font-size:14px;">${co.count} 件</div>
                <div class="text-xs text-muted">${co.amount}</div>
              </div>
              <span class="tag ${co.risk === 'high' ? 'danger' : co.risk === 'medium' ? 'warning' : 'success'}" style="font-size:10px;">${co.risk === 'high' ? '高风险' : co.risk === 'medium' ? '中风险' : '低风险'}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- Trend + Map Row -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px;">
      <!-- Monthly Trend -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">📈 案件月度趋势</div>
        </div>
        <div class="card-body">
          <div style="display:flex;align-items:flex-end;gap:8px;height:180px;padding:0 10px;">
            ${[45, 62, 38, 71, 55, 89, 67, 43, 78, 92, 56, 67].map((val, i) => {
              const months = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];
              return `
                <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;">
                  <div style="font-size:10px;font-weight:600;color:var(--color-text-secondary);">${val}</div>
                  <div style="width:100%;height:${val * 1.5}px;background:${i === 11 ? 'var(--gradient-accent)' : 'var(--color-primary-100)'};border-radius:4px 4px 0 0;transition:height 0.8s ease;"></div>
                  <div style="font-size:9px;color:var(--color-text-muted);">${months[i]}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>

      <!-- AI Summary -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" stroke-width="2"><path d="M12 2a4 4 0 0 1 4 4v2H8V6a4 4 0 0 1 4-4z"/><rect x="3" y="8" width="18" height="12" rx="2"/></svg>
            AI 经营摘要
          </div>
          <span class="tag primary" style="font-size:10px;">自动生成</span>
        </div>
        <div class="card-body">
          <div class="ai-insight-card" style="margin-bottom:12px;">
            <div class="ai-insight-title">📊 本月经营概况</div>
            <div class="ai-insight-text">
              12月新增案件67件，结案43件，净增24件。涉案标的总额较上月增长8.1%，主要因华南建设集团3起大标的建工纠纷立案。整体案件处理效率提升，平均结案周期缩短8天。
            </div>
          </div>
          <div class="ai-insight-card" style="margin-bottom:12px;">
            <div class="ai-insight-title">⚠️ 异常波动识别</div>
            <div class="ai-insight-text">
              华东物业公司劳动争议案件本月新增15件，环比增长300%，显著异常。AI分析疑似与近期组织架构调整引发的集中离职有关，建议法务团队提前介入。
            </div>
          </div>
          <div class="ai-insight-card">
            <div class="ai-insight-title">💡 经营建议</div>
            <div class="ai-insight-text">
              建议关注建设工程类案件的集中到期节点（Q1有12件即将进入执行阶段），提前做好资源调配和律师费用预算。
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Risk Overview -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">🛡 风险分级分布</div>
        <div style="display:flex;gap:16px;">
          <div style="display:flex;align-items:center;gap:6px;"><div style="width:10px;height:10px;border-radius:2px;background:var(--color-danger);"></div><span class="text-xs">高风险 47</span></div>
          <div style="display:flex;align-items:center;gap:6px;"><div style="width:10px;height:10px;border-radius:2px;background:var(--color-warning);"></div><span class="text-xs">中风险 186</span></div>
          <div style="display:flex;align-items:center;gap:6px;"><div style="width:10px;height:10px;border-radius:2px;background:var(--color-success);"></div><span class="text-xs">低风险 1,053</span></div>
        </div>
      </div>
      <div class="card-body">
        <div style="display:flex;gap:4px;height:24px;border-radius:var(--radius-full);overflow:hidden;">
          <div style="width:3.6%;background:var(--color-danger);border-radius:var(--radius-full) 0 0 var(--radius-full);" title="高风险 47件"></div>
          <div style="width:14.5%;background:var(--color-warning);" title="中风险 186件"></div>
          <div style="width:81.9%;background:var(--color-success);border-radius:0 var(--radius-full) var(--radius-full) 0;" title="低风险 1053件"></div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:8px;">
          <span class="text-xs text-muted">高风险需在48小时内响应</span>
          <span class="text-xs text-muted">总计 1,286 件在办案件</span>
        </div>
      </div>
    </div>
  </div>
  `;
}
