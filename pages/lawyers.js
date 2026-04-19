// ============================================
// LAWYERS PAGE - Lawyer & Resource Management
// ============================================
function renderLawyersPage() {
  return `
  <div class="page-enter">
    <div class="section-header mb-lg">
      <div>
        <h1 style="font-size:22px;font-weight:800;margin-bottom:4px;">律师与资源管理</h1>
        <p class="text-sm text-secondary">外部律师资源池管理、AI智能推荐、绩效评估与资源画像</p>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-outline">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          导入律师
        </button>
        <button class="btn btn-primary">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          添加律师/律所
        </button>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid-5 mb-lg">
      <div class="stat-card primary">
        <div class="stat-label">合作律所</div>
        <div class="stat-value">28</div>
      </div>
      <div class="stat-card info">
        <div class="stat-label">合作律师</div>
        <div class="stat-value">186</div>
      </div>
      <div class="stat-card success">
        <div class="stat-label">平均胜诉率</div>
        <div class="stat-value" style="color:var(--color-success);">79%</div>
      </div>
      <div class="stat-card warning">
        <div class="stat-label">本年律师费</div>
        <div class="stat-value">4,280<span style="font-size:13px;">万</span></div>
      </div>
      <div class="stat-card danger">
        <div class="stat-label">待评价案件</div>
        <div class="stat-value" style="color:var(--color-danger);">23</div>
      </div>
    </div>

    <!-- AI Recommendation Section -->
    <div class="card mb-lg">
      <div class="card-header">
        <div class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          AI 律师智能推荐
        </div>
        <span class="tag primary" style="font-size:10px;">基于案件匹配</span>
      </div>
      <div class="card-body">
        <div class="ai-insight-card" style="margin-bottom:16px;padding:14px;">
          <div style="font-size:13px;color:var(--color-primary-600);line-height:1.6;">
            <strong>📌 当前待分派案件：</strong>CA-2024-088 华南地区建设工程质量纠纷（标的额2,300万元）<br>
            AI综合分析律师专业领域、历史胜诉率、地域熟悉度和费用性价比，推荐以下律师：
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;">
          <!-- Recommended Lawyer 1 -->
          <div class="lawyer-card" style="border:2px solid var(--color-primary-200);position:relative;">
            <div style="position:absolute;top:12px;right:12px;">
              <span class="tag primary" style="font-size:10px;">🏆 推荐TOP1</span>
            </div>
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
              <div class="lawyer-avatar">张</div>
              <div>
                <div class="lawyer-name">张伟明</div>
                <div class="lawyer-firm">北京大成律师事务所</div>
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:12px;">
              <span class="tag primary" style="font-size:10px;">建设工程</span>
              <span class="tag primary" style="font-size:10px;">合同纠纷</span>
              <span class="tag success" style="font-size:10px;">华南地区</span>
            </div>
            <div style="padding:10px;background:var(--color-bg);border-radius:var(--radius-sm);margin-bottom:12px;">
              <div class="text-xs text-secondary" style="line-height:1.5;">
                <strong>AI匹配理由：</strong>张律师在华南地区建工纠纷领域有15年经验，近3年胜诉率92%，与本案管辖法院有丰富的出庭经验。
              </div>
            </div>
            <div class="lawyer-stats">
              <div class="lawyer-stat-item">
                <div class="lawyer-stat-value">92%</div>
                <div class="lawyer-stat-label">胜诉率</div>
              </div>
              <div class="lawyer-stat-item">
                <div class="lawyer-stat-value">87</div>
                <div class="lawyer-stat-label">代理案件</div>
              </div>
              <div class="lawyer-stat-item">
                <div class="lawyer-stat-value">4.8</div>
                <div class="lawyer-stat-label">客户评分</div>
              </div>
            </div>
            <button class="btn btn-primary" style="width:100%;margin-top:12px;">选聘此律师</button>
          </div>

          <!-- Recommended Lawyer 2 -->
          <div class="lawyer-card">
            <div style="position:absolute;top:12px;right:12px;">
              <span class="tag info" style="font-size:10px;">推荐TOP2</span>
            </div>
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
              <div class="lawyer-avatar" style="background:linear-gradient(135deg,#06b6d4,#0891b2);">李</div>
              <div>
                <div class="lawyer-name">李雅琴</div>
                <div class="lawyer-firm">广东金杜律师事务所</div>
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:12px;">
              <span class="tag primary" style="font-size:10px;">建设工程</span>
              <span class="tag info" style="font-size:10px;">房地产</span>
              <span class="tag success" style="font-size:10px;">广东地区</span>
            </div>
            <div style="padding:10px;background:var(--color-bg);border-radius:var(--radius-sm);margin-bottom:12px;">
              <div class="text-xs text-secondary" style="line-height:1.5;">
                <strong>AI匹配理由：</strong>李律师专注房地产和建工领域，在广东省法院系统有深厚人脉，费用性价比优秀。
              </div>
            </div>
            <div class="lawyer-stats">
              <div class="lawyer-stat-item">
                <div class="lawyer-stat-value">85%</div>
                <div class="lawyer-stat-label">胜诉率</div>
              </div>
              <div class="lawyer-stat-item">
                <div class="lawyer-stat-value">63</div>
                <div class="lawyer-stat-label">代理案件</div>
              </div>
              <div class="lawyer-stat-item">
                <div class="lawyer-stat-value">4.6</div>
                <div class="lawyer-stat-label">客户评分</div>
              </div>
            </div>
            <button class="btn btn-outline" style="width:100%;margin-top:12px;">查看详情</button>
          </div>

          <!-- Recommended Lawyer 3 -->
          <div class="lawyer-card">
            <div style="position:absolute;top:12px;right:12px;">
              <span class="tag neutral" style="font-size:10px;">推荐TOP3</span>
            </div>
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
              <div class="lawyer-avatar" style="background:linear-gradient(135deg,#f59e0b,#d97706);">王</div>
              <div>
                <div class="lawyer-name">王国强</div>
                <div class="lawyer-firm">深圳中伦律师事务所</div>
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:12px;">
              <span class="tag primary" style="font-size:10px;">合同纠纷</span>
              <span class="tag warning" style="font-size:10px;">仲裁</span>
              <span class="tag success" style="font-size:10px;">深圳地区</span>
            </div>
            <div style="padding:10px;background:var(--color-bg);border-radius:var(--radius-sm);margin-bottom:12px;">
              <div class="text-xs text-secondary" style="line-height:1.5;">
                <strong>AI匹配理由：</strong>王律师擅长大标的商事纠纷，具有丰富的仲裁经验，适合本案可能的仲裁转化策略。
              </div>
            </div>
            <div class="lawyer-stats">
              <div class="lawyer-stat-item">
                <div class="lawyer-stat-value">88%</div>
                <div class="lawyer-stat-label">胜诉率</div>
              </div>
              <div class="lawyer-stat-item">
                <div class="lawyer-stat-value">45</div>
                <div class="lawyer-stat-label">代理案件</div>
              </div>
              <div class="lawyer-stat-item">
                <div class="lawyer-stat-value">4.5</div>
                <div class="lawyer-stat-label">客户评分</div>
              </div>
            </div>
            <button class="btn btn-outline" style="width:100%;margin-top:12px;">查看详情</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Lawyer Resource Pool -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">👥 资源池总览</div>
        <div style="display:flex;align-items:center;gap:8px;">
          <div class="global-search" style="width:200px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" placeholder="搜索律师/律所..." style="font-size:12px;" />
          </div>
          <div class="filter-chips" style="border:none;padding:0;">
            <span class="filter-chip active">全部</span>
            <span class="filter-chip">在用</span>
            <span class="filter-chip">备选</span>
          </div>
        </div>
      </div>
      <div class="card-body" style="padding:0;">
        <table class="data-table">
          <thead>
            <tr>
              <th>律师</th>
              <th>律所</th>
              <th>专业领域</th>
              <th>代理案件</th>
              <th>胜诉率</th>
              <th>评分</th>
              <th>费用/件</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${[
              {name:'张伟明', firm:'北京大成', area:'建设工程', cases:87, win:'92%', score:4.8, fee:'15万', status:'在用'},
              {name:'李雅琴', firm:'广东金杜', area:'房地产', cases:63, win:'85%', score:4.6, fee:'12万', status:'在用'},
              {name:'王国强', firm:'深圳中伦', area:'商事仲裁', cases:45, win:'88%', score:4.5, fee:'18万', status:'在用'},
              {name:'陈思远', firm:'上海锦天城', area:'知识产权', cases:72, win:'81%', score:4.3, fee:'14万', status:'在用'},
              {name:'刘芳华', firm:'北京盈科', area:'劳动争议', cases:96, win:'78%', score:4.4, fee:'8万', status:'在用'},
              {name:'赵明辉', firm:'广州海华', area:'公司治理', cases:38, win:'76%', score:4.2, fee:'10万', status:'备选'},
              {name:'孙丽', firm:'成都泰和', area:'合同纠纷', cases:55, win:'83%', score:4.5, fee:'9万', status:'在用'},
              {name:'周建', firm:'武汉关山', area:'金融纠纷', cases:42, win:'80%', score:4.1, fee:'13万', status:'备选'},
            ].map(l => `
              <tr>
                <td style="font-weight:600;">${l.name}</td>
                <td>${l.firm}</td>
                <td><span class="tag primary" style="font-size:10px;">${l.area}</span></td>
                <td>${l.cases}</td>
                <td style="font-weight:700;color:${parseFloat(l.win) >= 85 ? 'var(--color-success)' : parseFloat(l.win) >= 75 ? 'var(--color-primary-500)' : 'var(--color-warning)'};">${l.win}</td>
                <td>⭐ ${l.score}</td>
                <td>${l.fee}</td>
                <td><span class="tag ${l.status === '在用' ? 'success' : 'neutral'}">${l.status}</span></td>
                <td>
                  <button class="btn btn-sm btn-ghost">画像</button>
                  <button class="btn btn-sm btn-ghost">选聘</button>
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
