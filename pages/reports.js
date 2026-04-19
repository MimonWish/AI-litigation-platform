// ============================================
// REPORTS CENTER PAGE
// ============================================
function renderReportsPage() {
  return `
  <div class="page-enter">
    <div class="section-header mb-lg">
      <div>
        <h1 style="font-size:22px;font-weight:800;margin-bottom:4px;">报表中心</h1>
        <p class="text-sm text-secondary">集团诉讼管理固定报表、管理报表与随机报表统一管理</p>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-outline">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          报告周期
        </button>
        <button class="btn btn-primary">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          创建报表
        </button>
      </div>
    </div>

    <!-- Report Categories -->
    <div class="grid-3 mb-lg">
      <div class="card" style="border-left:4px solid var(--color-primary-500);">
        <div style="padding:20px;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
            <div style="width:40px;height:40px;border-radius:10px;background:var(--color-primary-100);display:flex;align-items:center;justify-content:center;color:var(--color-primary-500);">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            </div>
            <div>
              <div style="font-size:16px;font-weight:700;">固定报表</div>
              <div class="text-xs text-muted">12 份报表模板</div>
            </div>
          </div>
          <p class="text-sm text-secondary mb-md">按月/季/年自动生成的标准化管理报表，覆盖案件统计、费用分析和绩效考核。</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <span class="tag primary">月度案件统计</span>
            <span class="tag primary">季度经营分析</span>
            <span class="tag primary">年度总结报告</span>
          </div>
        </div>
      </div>

      <div class="card" style="border-left:4px solid var(--color-accent);">
        <div style="padding:20px;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
            <div style="width:40px;height:40px;border-radius:10px;background:rgba(99,102,241,0.1);display:flex;align-items:center;justify-content:center;color:var(--color-accent);">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
            </div>
            <div>
              <div style="font-size:16px;font-weight:700;">管理报表</div>
              <div class="text-xs text-muted">28 份管理视图</div>
            </div>
          </div>
          <p class="text-sm text-secondary mb-md">面向管理层的专项分析报表，支持多维度钻取和穿透式分析。</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <span class="tag info">风险分析</span>
            <span class="tag info">费用报表</span>
            <span class="tag info">律师绩效</span>
            <span class="tag info">区域分析</span>
          </div>
        </div>
      </div>

      <div class="card" style="border-left:4px solid var(--color-warning);">
        <div style="padding:20px;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
            <div style="width:40px;height:40px;border-radius:10px;background:var(--color-warning-bg);display:flex;align-items:center;justify-content:center;color:var(--color-warning);">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </div>
            <div>
              <div style="font-size:16px;font-weight:700;">随机报表</div>
              <div class="text-xs text-muted">16 份自定义报表</div>
            </div>
          </div>
          <p class="text-sm text-secondary mb-md">支持自定义维度和指标的灵活报表，可通过AI智能问数快速生成。</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <span class="tag warning">自定义查询</span>
            <span class="tag warning">AI生成</span>
            <span class="tag warning">即席分析</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Report List -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">📊 最新报表</div>
        <div style="display:flex;gap:6px;">
          <span class="filter-chip active">全部</span>
          <span class="filter-chip">固定</span>
          <span class="filter-chip">管理</span>
          <span class="filter-chip">随机</span>
        </div>
      </div>
      <div class="card-body" style="padding:0;">
        <table class="data-table">
          <thead>
            <tr>
              <th>报表名称</th>
              <th>类型</th>
              <th>覆盖范围</th>
              <th>更新时间</th>
              <th>生成方式</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${[
              {name:'2024年12月集团诉讼案件月度统计报告', type:'固定', scope:'全集团', time:'2024-12-31', method:'自动', status:'已生成'},
              {name:'Q4知识产权类案件专项分析', type:'管理', scope:'全集团', time:'2024-12-28', method:'AI生成', status:'已生成'},
              {name:'华东区域劳动争议案件费用分析', type:'管理', scope:'华东区域', time:'2024-12-25', method:'手动', status:'已生成'},
              {name:'2024年律师绩效考核报告', type:'固定', scope:'全集团', time:'2024-12-20', method:'自动', status:'审核中'},
              {name:'建设工程案件结案率与赔偿分析', type:'随机', scope:'建设板块', time:'2024-12-18', method:'AI生成', status:'已生成'},
              {name:'集团本年度诉讼风险评估总报告', type:'管理', scope:'全集团', time:'2024-12-15', method:'AI生成', status:'生成中'},
              {name:'外部律师费用对比分析', type:'随机', scope:'全集团', time:'2024-12-12', method:'手动', status:'已生成'},
            ].map(r => `
              <tr>
                <td style="font-weight:600;">${r.name}</td>
                <td><span class="tag ${r.type === '固定' ? 'primary' : r.type === '管理' ? 'info' : 'warning'}">${r.type}</span></td>
                <td>${r.scope}</td>
                <td>${r.time}</td>
                <td>
                  ${r.method === 'AI生成' ? '<span class="tag primary" style="font-size:10px;">🤖 AI</span>' : `<span class="text-sm">${r.method}</span>`}
                </td>
                <td><span class="tag ${r.status === '已生成' ? 'success' : r.status === '审核中' ? 'warning' : 'info'}">${r.status}</span></td>
                <td>
                  <button class="btn btn-sm btn-ghost">查看</button>
                  <button class="btn btn-sm btn-ghost">下载</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  `;
}
