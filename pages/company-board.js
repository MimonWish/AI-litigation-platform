// ============================================
// COMPANY BOARD PAGE - Professional Company Operations Board
// ============================================
function renderCompanyBoardPage() {
  return `
  <div class="page-enter">
    <div class="section-header mb-lg">
      <div>
        <h1 style="font-size:22px;font-weight:800;margin-bottom:4px;">专业公司经营看板</h1>
        <p class="text-sm text-secondary">覆盖集团32家专业公司的诉讼经营态势与健康度评分</p>
      </div>
      <div style="display:flex;gap:8px;">
        <select style="padding:7px 12px;border:1px solid var(--color-border);border-radius:var(--radius-sm);font-size:13px;background:white;color:var(--color-text-primary);">
          <option>全部区域</option>
          <option>华东</option>
          <option>华南</option>
          <option>华北</option>
          <option>西部</option>
        </select>
        <button class="btn btn-outline">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          导出报表
        </button>
      </div>
    </div>

    <!-- Overall Health -->
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px;">
      <div class="stat-card success">
        <div class="stat-label">健康公司</div>
        <div class="stat-value" style="color:var(--color-success);">18</div>
        <div class="text-xs text-muted" style="margin-top:4px;">健康度 ≥ 80分</div>
      </div>
      <div class="stat-card warning">
        <div class="stat-label">关注公司</div>
        <div class="stat-value" style="color:var(--color-warning);">9</div>
        <div class="text-xs text-muted" style="margin-top:4px;">健康度 60-80分</div>
      </div>
      <div class="stat-card danger">
        <div class="stat-label">预警公司</div>
        <div class="stat-value" style="color:var(--color-danger);">5</div>
        <div class="text-xs text-muted" style="margin-top:4px;">健康度 < 60分</div>
      </div>
      <div class="stat-card primary">
        <div class="stat-label">集团平均健康度</div>
        <div class="stat-value">75.2</div>
        <div class="stat-trend up">↑ 2.3 较上季</div>
      </div>
    </div>

    <!-- Company Cards -->
    <div class="section-header mb-md">
      <div class="section-title"><span class="dot"></span>专业公司详情</div>
      <div class="filter-chips" style="border:none;padding:0;">
        <span class="filter-chip active">全部</span>
        <span class="filter-chip">预警</span>
        <span class="filter-chip">关注</span>
        <span class="filter-chip">健康</span>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;">
      ${[
        {name:'华东物业管理公司', cases:89, amount:'2.3亿', health:52, risk:'high', win:'68%', new:15, trend:'up'},
        {name:'华南建设集团', cases:76, amount:'3.8亿', health:58, risk:'high', win:'71%', new:8, trend:'down'},
        {name:'西部能源开发公司', cases:65, amount:'1.5亿', health:72, risk:'medium', win:'79%', new:5, trend:'stable'},
        {name:'北方科技公司', cases:58, amount:'0.9亿', health:85, risk:'low', win:'88%', new:3, trend:'up'},
        {name:'中部商业运营公司', cases:52, amount:'1.2亿', health:68, risk:'medium', win:'74%', new:7, trend:'down'},
        {name:'东部金融控股', cases:48, amount:'4.1亿', health:45, risk:'high', win:'62%', new:12, trend:'down'},
        {name:'南方地产集团', cases:45, amount:'2.7亿', health:77, risk:'medium', win:'81%', new:4, trend:'up'},
        {name:'海洋运输公司', cases:38, amount:'0.8亿', health:88, risk:'low', win:'91%', new:2, trend:'stable'},
        {name:'智慧科技公司', cases:32, amount:'0.5亿', health:92, risk:'low', win:'93%', new:1, trend:'up'}
      ].map(co => {
        const healthColor = co.health >= 80 ? 'var(--color-success)' : co.health >= 60 ? 'var(--color-warning)' : 'var(--color-danger)';
        const riskTag = co.risk === 'high' ? 'danger' : co.risk === 'medium' ? 'warning' : 'success';
        return `
        <div class="card" style="cursor:pointer;transition:all 0.25s;">
          <div style="padding:20px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px;">
              <div>
                <div style="font-size:15px;font-weight:700;margin-bottom:4px;">${co.name}</div>
                <span class="tag ${riskTag}" style="font-size:10px;">${co.risk === 'high' ? '⚠ 预警' : co.risk === 'medium' ? '关注' : '✓ 健康'}</span>
              </div>
              <div style="text-align:right;">
                <div style="font-size:28px;font-weight:900;color:${healthColor};">${co.health}</div>
                <div class="text-xs text-muted">健康度</div>
              </div>
            </div>
            <!-- Health Bar -->
            <div class="progress-bar" style="margin-bottom:14px;">
              <div class="progress-fill" style="width:${co.health}%;background:${healthColor};"></div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center;">
              <div>
                <div style="font-size:16px;font-weight:800;">${co.cases}</div>
                <div class="text-xs text-muted">案件数</div>
              </div>
              <div>
                <div style="font-size:16px;font-weight:800;">${co.amount}</div>
                <div class="text-xs text-muted">标的额</div>
              </div>
              <div>
                <div style="font-size:16px;font-weight:800;color:var(--color-primary-500);">${co.win}</div>
                <div class="text-xs text-muted">胜诉率</div>
              </div>
              <div>
                <div style="font-size:16px;font-weight:800;color:${co.new > 10 ? 'var(--color-danger)' : 'var(--color-text-primary)'};">+${co.new}</div>
                <div class="text-xs text-muted">月新增</div>
              </div>
            </div>
            ${co.risk === 'high' ? `
            <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--color-border-light);">
              <div class="ai-insight-card" style="padding:10px;">
                <div class="text-xs text-secondary" style="line-height:1.5;">
                  <strong style="color:var(--color-danger);">AI预警：</strong>该公司本月案件增速异常，劳动争议类案件集中爆发，建议安排专项法务支持。
                </div>
              </div>
            </div>
            ` : ''}
          </div>
        </div>
        `;
      }).join('')}
    </div>
  </div>
  `;
}
