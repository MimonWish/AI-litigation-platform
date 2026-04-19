// ============================================
// SMART QUERY PAGE - AI Intelligent Data Query
// ============================================
function renderSmartQueryPage() {
  return `
  <div class="page-enter" style="display:flex;flex-direction:column;height:calc(100vh - var(--topbar-height) - 48px);">
    <!-- Header -->
    <div style="text-align:center;padding:32px 0 24px;">
      <div style="display:inline-flex;align-items:center;gap:10px;margin-bottom:12px;">
        <div style="width:48px;height:48px;border-radius:16px;background:var(--gradient-accent);display:flex;align-items:center;justify-content:center;color:white;box-shadow:var(--shadow-glow);">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </div>
        <h1 style="font-size:26px;font-weight:900;">智能问数</h1>
      </div>
      <p class="text-sm text-secondary" style="max-width:500px;margin:0 auto;">用自然语言查询集团诉讼数据，AI自动理解意图、检索数据、生成可视化分析结果。支持追问式深度分析。</p>
    </div>

    <!-- Chat Area -->
    <div class="chat-container" style="flex:1;overflow-y:auto;padding-bottom:20px;">
      <!-- Suggested Questions -->
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:24px;max-width:800px;margin-left:auto;margin-right:auto;">
        <div class="card" style="padding:14px;cursor:pointer;transition:all 0.2s;" onclick="document.getElementById('queryInput').value='今年各专业公司的胜诉率排名是什么？'">
          <div class="text-xs text-muted mb-sm">📊 热门查询</div>
          <div style="font-size:13px;font-weight:600;">今年各专业公司的胜诉率排名是什么？</div>
        </div>
        <div class="card" style="padding:14px;cursor:pointer;transition:all 0.2s;" onclick="document.getElementById('queryInput').value='近3个月高风险案件的分布情况'">
          <div class="text-xs text-muted mb-sm">⚠️ 风险分析</div>
          <div style="font-size:13px;font-weight:600;">近3个月高风险案件的分布情况</div>
        </div>
        <div class="card" style="padding:14px;cursor:pointer;transition:all 0.2s;" onclick="document.getElementById('queryInput').value='外部律师费用支出对比预算的偏差'">
          <div class="text-xs text-muted mb-sm">💰 费用查询</div>
          <div style="font-size:13px;font-weight:600;">外部律师费用支出对比预算的偏差</div>
        </div>
      </div>

      <!-- Demo Conversation -->
      <div class="chat-message user">
        <div class="chat-avatar user-avatar">陈</div>
        <div class="chat-bubble">
          华东区域今年的诉讼案件整体情况怎么样？跟去年比有什么变化？
        </div>
      </div>

      <div class="chat-message">
        <div class="chat-avatar ai-avatar">AI</div>
        <div class="chat-bubble">
          <div style="margin-bottom:12px;">
            <strong>华东区域2024年诉讼案件分析报告</strong>
          </div>
          <p style="margin-bottom:12px;">为您分析华东区域（含华东物业管理、上海商贸、浙江制造3家专业公司）2024年度诉讼案件情况：</p>
          
          <!-- Data Cards -->
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px;">
            <div style="padding:10px;background:var(--color-primary-50);border-radius:var(--radius-sm);text-align:center;">
              <div style="font-size:20px;font-weight:800;color:var(--color-primary-500);">247</div>
              <div class="text-xs text-muted">总案件</div>
              <div class="text-xs" style="color:var(--color-danger);">↑ 23%</div>
            </div>
            <div style="padding:10px;background:var(--color-warning-bg);border-radius:var(--radius-sm);text-align:center;">
              <div style="font-size:20px;font-weight:800;color:var(--color-warning);">4.8亿</div>
              <div class="text-xs text-muted">标的总额</div>
              <div class="text-xs" style="color:var(--color-danger);">↑ 35%</div>
            </div>
            <div style="padding:10px;background:var(--color-success-bg);border-radius:var(--radius-sm);text-align:center;">
              <div style="font-size:20px;font-weight:800;color:var(--color-success);">71%</div>
              <div class="text-xs text-muted">胜诉率</div>
              <div class="text-xs" style="color:var(--color-danger);">↓ 6%</div>
            </div>
            <div style="padding:10px;background:var(--color-danger-bg);border-radius:var(--radius-sm);text-align:center;">
              <div style="font-size:20px;font-weight:800;color:var(--color-danger);">28</div>
              <div class="text-xs text-muted">高风险</div>
              <div class="text-xs" style="color:var(--color-danger);">↑ 12</div>
            </div>
          </div>

          <!-- Bar Chart Simulation -->
          <div style="margin-bottom:14px;">
            <div class="text-xs text-muted mb-sm" style="font-weight:600;">各公司案件分布</div>
            ${[
              {name:'华东物业管理', val: 89, pct: 36},
              {name:'上海商贸公司', val: 85, pct: 34},
              {name:'浙江制造集团', val: 73, pct: 30}
            ].map(item => `
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
                <div style="width:90px;font-size:11px;text-align:right;color:var(--color-text-secondary);">${item.name}</div>
                <div style="flex:1;height:18px;background:var(--color-border-light);border-radius:4px;overflow:hidden;">
                  <div style="height:100%;width:${item.pct * 2.5}%;background:var(--gradient-accent);border-radius:4px;transition:width 1s ease;"></div>
                </div>
                <div style="width:50px;font-size:12px;font-weight:700;">${item.val}件</div>
              </div>
            `).join('')}
          </div>

          <div style="padding:10px;background:var(--color-primary-50);border-radius:var(--radius-sm);border:1px solid var(--color-primary-100);">
            <div class="text-xs" style="color:var(--color-primary-600);line-height:1.6;">
              <strong>📌 关键发现：</strong>华东区域案件总量同比增长23%，但胜诉率下降6个百分点。其中劳动争议案件激增是主因（同比+180%），建议重点关注华东物业管理公司的人事政策合规性。
            </div>
          </div>
        </div>
      </div>

      <!-- Follow-up Question -->
      <div class="chat-message user">
        <div class="chat-avatar user-avatar">陈</div>
        <div class="chat-bubble">
          劳动争议案件激增是什么原因？主要是哪家公司？
        </div>
      </div>

      <div class="chat-message">
        <div class="chat-avatar ai-avatar">AI</div>
        <div class="chat-bubble">
          <div style="margin-bottom:10px;">
            <strong>华东区域劳动争议案件深度分析</strong>
          </div>
          <p style="margin-bottom:10px;">经过进一步穿透分析，劳动争议案件激增主要集中在<strong style="color:var(--color-danger);">华东物业管理公司</strong>：</p>
          
          <div style="padding:10px;background:var(--color-danger-bg);border-radius:var(--radius-sm);margin-bottom:10px;border:1px solid rgba(239,68,68,0.1);">
            <div style="font-weight:700;font-size:13px;color:var(--color-danger);margin-bottom:6px;">⚠ 异常分析</div>
            <div class="text-xs text-secondary" style="line-height:1.6;">
              <strong>根因定位：</strong>华东物业管理公司于2024年9月进行组织架构调整，涉及3个管理区域合并。调整导致约120名员工岗位变动，其中42人提起劳动仲裁/诉讼。
            </div>
          </div>

          <div class="text-sm text-secondary" style="line-height:1.6;margin-bottom:10px;">
            <strong>案件类型分布：</strong><br>
            • 经济补偿金纠纷：18件（42.9%）<br>
            • 违法解除劳动合同：12件（28.6%）<br>
            • 加班工资争议：8件（19.0%）<br>
            • 社保补缴争议：4件（9.5%）
          </div>

          <div style="padding:10px;background:var(--color-primary-50);border-radius:var(--radius-sm);border:1px solid var(--color-primary-100);">
            <div class="text-xs" style="color:var(--color-primary-600);line-height:1.6;">
              <strong>💡 AI建议：</strong>建议集团法务部介入指导，制定统一的劳动纠纷处理策略，避免个案处理口径不一致。同时建议对其他正在进行组织架构调整的公司提前进行法律风险评估。
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Query Input -->
    <div class="query-input-area">
      <div class="query-input-box">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input type="text" id="queryInput" placeholder="用自然语言提问，如：今年建工案件的胜诉率是多少？" />
        <div style="display:flex;gap:6px;">
          <button class="btn btn-sm btn-outline" style="font-size:11px;">📊 图表</button>
          <button class="btn btn-sm btn-outline" style="font-size:11px;">📄 报告</button>
        </div>
        <button class="ai-send-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </button>
      </div>
      <div style="text-align:center;margin-top:8px;">
        <span class="text-xs text-muted">支持追问式分析 · 可生成图表和报告 · 数据实时更新</span>
      </div>
    </div>
  </div>
  `;
}
