// ============================================
// RESEARCH PAGE - Deep Research & Similar Case Analysis
// ============================================
function renderResearchPage() {
  return `
  <div class="page-enter">
    <div class="section-header mb-lg">
      <div>
        <h1 style="font-size:22px;font-weight:800;margin-bottom:4px;">深度研究 / 类案分析</h1>
        <p class="text-sm text-secondary">AI驱动的类案穿透分析、裁判趋势研究和专题报告生成</p>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-primary">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          新建研究课题
        </button>
      </div>
    </div>

    <!-- Research Cards -->
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:24px;">
      <div class="card" style="border-top:3px solid var(--color-primary-500);">
        <div style="padding:20px;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
            <div style="width:36px;height:36px;border-radius:10px;background:var(--color-primary-100);display:flex;align-items:center;justify-content:center;color:var(--color-primary-500);">🔍</div>
            <div style="font-size:16px;font-weight:700;">类案智能检索</div>
          </div>
          <p class="text-sm text-secondary mb-md">基于AI语义理解，从百万级裁判文书中精准匹配相似案件，提取裁判要旨：核心焦点。</p>
          <div style="text-align:center;">
            <div style="font-size:36px;font-weight:900;color:var(--color-primary-500);">2.8M+</div>
            <div class="text-xs text-muted">裁判文书库</div>
          </div>
        </div>
      </div>
      <div class="card" style="border-top:3px solid var(--color-accent);">
        <div style="padding:20px;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
            <div style="width:36px;height:36px;border-radius:10px;background:rgba(99,102,241,0.1);display:flex;align-items:center;justify-content:center;color:var(--color-accent);">📊</div>
            <div style="font-size:16px;font-weight:700;">裁判趋势分析</div>
          </div>
          <p class="text-sm text-secondary mb-md">追踪特定案由、法院、法官的裁判倾向变化，为诉讼策略提供数据支撑。</p>
          <div style="text-align:center;">
            <div style="font-size:36px;font-weight:900;color:var(--color-accent);">156</div>
            <div class="text-xs text-muted">趋势分析报告</div>
          </div>
        </div>
      </div>
      <div class="card" style="border-top:3px solid var(--color-warning);">
        <div style="padding:20px;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
            <div style="width:36px;height:36px;border-radius:10px;background:var(--color-warning-bg);display:flex;align-items:center;justify-content:center;color:var(--color-warning);">📝</div>
            <div style="font-size:16px;font-weight:700;">专题研究报告</div>
          </div>
          <p class="text-sm text-secondary mb-md">AI自动生成专题研究报告，覆盖法规解读、行业风险、诉讼策略建议等维度。</p>
          <div style="text-align:center;">
            <div style="font-size:36px;font-weight:900;color:var(--color-warning);">42</div>
            <div class="text-xs text-muted">已生成报告</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Active Research Topic -->
    <div class="card mb-lg">
      <div class="card-header">
        <div class="card-title">
          <span class="pulse-dot"></span>
          进行中的研究课题
        </div>
      </div>
      <div class="card-body">
        <div style="background:linear-gradient(135deg, rgba(37,99,235,0.04) 0%, rgba(99,102,241,0.06) 100%);border:1px solid rgba(37,99,235,0.12);border-radius:var(--radius-lg);padding:24px;margin-bottom:16px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <div>
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                <span class="tag primary">AI研究中</span>
                <h3 style="font-size:18px;font-weight:800;">建设工程施工合同纠纷——工期延误损失裁判规则研究</h3>
              </div>
              <p class="text-sm text-secondary" style="line-height:1.6;max-width:700px;">分析全国各级法院近3年关于建设工程工期延误损失的裁判规则、计算标准和举证要求，为集团在办的18起建工案件提供策略参考。</p>
            </div>
            <div style="text-align:right;">
              <div style="font-size:28px;font-weight:900;color:var(--color-primary-500);">78%</div>
              <div class="text-xs text-muted">分析进度</div>
            </div>
          </div>

          <div style="margin-top:16px;">
            <div class="progress-bar" style="margin-bottom:12px;height:8px;">
              <div class="progress-fill" style="width:78%;"></div>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <div style="display:flex;gap:16px;">
                <span class="text-xs text-muted">📑 已分析 <strong>1,247</strong> 篇判决</span>
                <span class="text-xs text-muted">🏛 覆盖 <strong>89</strong> 个法院</span>
                <span class="text-xs text-muted">⏱ 预计剩余 <strong>12分钟</strong></span>
              </div>
              <button class="btn btn-sm btn-primary">查看中间结果</button>
            </div>
          </div>
        </div>

        <!-- Preliminary Findings -->
        <div class="section-title mb-md" style="font-size:15px;">📊 初步发现</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:16px;">
          <div style="padding:16px;background:var(--color-bg);border-radius:var(--radius-md);border:1px solid var(--color-border-light);">
            <div class="text-xs text-muted mb-sm">裁判倾向一</div>
            <div style="font-weight:700;font-size:14px;margin-bottom:6px;">发包方过错认定趋严</div>
            <div class="text-xs text-secondary" style="line-height:1.5;">67.3%的判决认定发包方在变更指令不及时的情况下承担主要延误责任（较2022年上升12%）</div>
          </div>
          <div style="padding:16px;background:var(--color-bg);border-radius:var(--radius-md);border:1px solid var(--color-border-light);">
            <div class="text-xs text-muted mb-sm">裁判倾向二</div>
            <div style="font-weight:700;font-size:14px;margin-bottom:6px;">损失计算标准统一化</div>
            <div class="text-xs text-secondary" style="line-height:1.5;">北京、上海、广州三地法院逐步统一采用"实际损失+合理利润"的计算公式，取代此前的"约定违约金"模式</div>
          </div>
          <div style="padding:16px;background:var(--color-bg);border-radius:var(--radius-md);border:1px solid var(--color-border-light);">
            <div class="text-xs text-muted mb-sm">裁判倾向三</div>
            <div style="font-weight:700;font-size:14px;margin-bottom:6px;">监理报告作为关键证据</div>
            <div class="text-xs text-secondary" style="line-height:1.5;">82%的胜诉案件中，工期延误方提供了完整的监理日志作为延误原因的核心证据</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Research History -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">📚 历史研究报告</div>
        <div class="filter-chips" style="border:none;padding:0;">
          <span class="filter-chip active">全部</span>
          <span class="filter-chip">类案分析</span>
          <span class="filter-chip">趋势研究</span>
          <span class="filter-chip">专题报告</span>
        </div>
      </div>
      <div class="card-body" style="padding:0;">
        <table class="data-table">
          <thead>
            <tr>
              <th>研究课题</th>
              <th>类型</th>
              <th>分析判例</th>
              <th>生成时间</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${[
              {name:'知识产权侵权案件赔偿标准研究', type:'类案分析', cases:'892', time:'2024-12-15', status:'完成'},
              {name:'劳动争议类案件仲裁与诉讼衔接规则', type:'专题报告', cases:'1,456', time:'2024-12-10', status:'完成'},
              {name:'华东区域法院建工案件审理周期分析', type:'趋势研究', cases:'678', time:'2024-12-05', status:'完成'},
              {name:'合同纠纷中"不可抗力"条款适用研究', type:'类案分析', cases:'2,134', time:'2024-11-28', status:'完成'},
              {name:'集团关联交易诉讼风险识别模型', type:'专题报告', cases:'345', time:'2024-11-20', status:'完成'},
              {name:'2024年最高院典型案例对集团诉讼影响', type:'趋势研究', cases:'52', time:'2024-11-15', status:'完成'},
            ].map(r => `
              <tr>
                <td style="font-weight:600;">${r.name}</td>
                <td><span class="tag ${r.type === '类案分析' ? 'primary' : r.type === '趋势研究' ? 'info' : 'warning'}">${r.type}</span></td>
                <td>${r.cases} 篇</td>
                <td>${r.time}</td>
                <td><span class="tag success">✓ ${r.status}</span></td>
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
