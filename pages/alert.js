// ============================================
// ALERT CENTER PAGE - AI Early Warning
// ============================================
function renderAlertPage() {
  return `
  <div class="page-enter">
    <div class="section-header mb-lg">
      <div>
        <h1 style="font-size:22px;font-weight:800;margin-bottom:4px;">预警中心</h1>
        <p class="text-sm text-secondary">AI主动识别和实时预警 · 风险分级管理 · 一键转任务闭环</p>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-outline">预警设置</button>
        <button class="btn btn-primary">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          导出预警报告
        </button>
      </div>
    </div>

    <!-- Alert Stats -->
    <div class="grid-4 mb-lg">
      <div class="stat-card danger">
        <div class="stat-icon danger">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>
        </div>
        <div class="stat-value" style="color:var(--color-danger);">12</div>
        <div class="stat-label">严重预警</div>
        <div class="text-xs text-muted mt-md">需立即处理</div>
      </div>
      <div class="stat-card warning">
        <div class="stat-icon warning">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        </div>
        <div class="stat-value" style="color:var(--color-warning);">23</div>
        <div class="stat-label">一般预警</div>
        <div class="text-xs text-muted mt-md">建议48h处理</div>
      </div>
      <div class="stat-card info">
        <div class="stat-icon primary">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
        </div>
        <div class="stat-value">12</div>
        <div class="stat-label">提示信息</div>
        <div class="text-xs text-muted mt-md">仅供参考</div>
      </div>
      <div class="stat-card success">
        <div class="stat-icon success">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <div class="stat-value" style="color:var(--color-success);">89%</div>
        <div class="stat-label">预警处理率</div>
        <div class="stat-trend up">↑ 5% 较上月</div>
      </div>
    </div>

    <!-- Alert Filters -->
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
      <div class="filter-chips" style="border:none;padding:0;">
        <span class="filter-chip active">全部 (47)</span>
        <span class="filter-chip">严重 (12)</span>
        <span class="filter-chip">一般 (23)</span>
        <span class="filter-chip">提示 (12)</span>
        <span class="filter-chip">已处理</span>
      </div>
      <div class="global-search" style="width:220px;">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input type="text" placeholder="搜索预警..." style="font-size:12px;" />
      </div>
    </div>

    <!-- Alert List -->
    <div style="display:flex;flex-direction:column;gap:12px;">
      <!-- Critical Alert 1 -->
      <div class="alert-item" style="border-left:4px solid var(--color-danger);">
        <div class="alert-icon critical">🚨</div>
        <div class="alert-content">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="tag danger" style="font-size:10px;">严重</span>
                <span class="alert-title">败诉风险急剧升高</span>
              </div>
              <div class="alert-desc" style="margin-top:4px;">
                <strong>CA-2024-015 某设备采购合同纠纷</strong> — AI检测到胜诉率从78%骤降至42%。原因：对方代理律师变更为高胜诉率的精英团队，且提交了新的关键证据（第三方检测报告），可能颠覆此前的核心主张。
              </div>
            </div>
            <span class="text-xs text-muted" style="white-space:nowrap;margin-left:12px;">15分钟前</span>
          </div>
          <div class="alert-actions">
            <button class="btn btn-sm btn-primary">查看案件</button>
            <button class="btn btn-sm btn-outline">一键转任务</button>
            <button class="btn btn-sm btn-ghost">AI建议 →</button>
          </div>
          <div class="ai-insight-card" style="margin-top:10px;padding:10px;">
            <div class="text-xs text-secondary" style="line-height:1.5;">
              <strong>AI建议：</strong>①立即组织案件复盘会议；②申请法院延期举证，补充我方检测报告；③考虑调解方案，预估调解金额约280-350万元（低于败诉风险金额520万元）。
            </div>
          </div>
        </div>
      </div>

      <!-- Critical Alert 2 -->
      <div class="alert-item" style="border-left:4px solid var(--color-danger);">
        <div class="alert-icon critical">⏰</div>
        <div class="alert-content">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="tag danger" style="font-size:10px;">严重</span>
                <span class="alert-title">诉讼时效即将届满</span>
              </div>
              <div class="alert-desc" style="margin-top:4px;">
                <strong>华南建设集团 3起案件</strong> — 涉及工程质量保证金返还纠纷，诉讼时效将于2024-01-20届满（剩余7天）。如不及时起诉，将丧失胜诉权。涉及金额合计1,240万元。
              </div>
            </div>
            <span class="text-xs text-muted" style="white-space:nowrap;margin-left:12px;">1小时前</span>
          </div>
          <div class="alert-actions">
            <button class="btn btn-sm btn-primary">立即处理</button>
            <button class="btn btn-sm btn-outline">一键转任务</button>
            <button class="btn btn-sm btn-ghost">批量立案 →</button>
          </div>
        </div>
      </div>

      <!-- Warning Alert -->
      <div class="alert-item" style="border-left:4px solid var(--color-warning);">
        <div class="alert-icon warning">⚠️</div>
        <div class="alert-content">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="tag warning" style="font-size:10px;">一般</span>
                <span class="alert-title">费用异常波动</span>
              </div>
              <div class="alert-desc" style="margin-top:4px;">
                <strong>东部金融控股</strong> — 本月律师费支出820万元，较预算偏差+42%（预算580万元）。主要因3起重大金融纠纷紧急增聘了2家律所。
              </div>
            </div>
            <span class="text-xs text-muted" style="white-space:nowrap;margin-left:12px;">3小时前</span>
          </div>
          <div class="alert-actions">
            <button class="btn btn-sm btn-outline">查看费用明细</button>
            <button class="btn btn-sm btn-ghost">AI分析报告 →</button>
          </div>
        </div>
      </div>

      <!-- Warning Alert 2 -->
      <div class="alert-item" style="border-left:4px solid var(--color-warning);">
        <div class="alert-icon warning">📊</div>
        <div class="alert-content">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="tag warning" style="font-size:10px;">一般</span>
                <span class="alert-title">类案集中风险</span>
              </div>
              <div class="alert-desc" style="margin-top:4px;">
                AI识别到近3个月内，<strong>劳动争议类案件</strong>在华东区域集中爆发（新增42件），主要集中在3家专业公司，疑似与统一的人事政策调整有关。建议组织专项研判。
              </div>
            </div>
            <span class="text-xs text-muted" style="white-space:nowrap;margin-left:12px;">5小时前</span>
          </div>
          <div class="alert-actions">
            <button class="btn btn-sm btn-outline">查看类案分析</button>
            <button class="btn btn-sm btn-outline">一键转任务</button>
          </div>
        </div>
      </div>

      <!-- Info Alert -->
      <div class="alert-item" style="border-left:4px solid var(--color-info);">
        <div class="alert-icon info">💡</div>
        <div class="alert-content">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="tag info" style="font-size:10px;">提示</span>
                <span class="alert-title">司法解释更新</span>
              </div>
              <div class="alert-desc" style="margin-top:4px;">
                最高人民法院发布《关于审理建设工程施工合同纠纷案件适用法律问题的解释（三）》，涉及工期延误的认定标准发生重大变化。AI已自动关联您的18起在办建工案件，建议关注影响评估。
              </div>
            </div>
            <span class="text-xs text-muted" style="white-space:nowrap;margin-left:12px;">昨天</span>
          </div>
          <div class="alert-actions">
            <button class="btn btn-sm btn-ghost">查看法规解读 →</button>
            <button class="btn btn-sm btn-ghost">影响评估 →</button>
          </div>
        </div>
      </div>

      <!-- Info Alert 2 -->
      <div class="alert-item" style="border-left:4px solid var(--color-info);">
        <div class="alert-icon info">🔍</div>
        <div class="alert-content">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="tag info" style="font-size:10px;">提示</span>
                <span class="alert-title">裁判趋势变化</span>
              </div>
              <div class="alert-desc" style="margin-top:4px;">
                AI监测到海淀区法院近6个月对"软件开发合同"类案件的判决倾向变化：验收标准从"功能符合约定"转向"实质性完成"。涉及您的5起类似案件。
              </div>
            </div>
            <span class="text-xs text-muted" style="white-space:nowrap;margin-left:12px;">昨天</span>
          </div>
          <div class="alert-actions">
            <button class="btn btn-sm btn-ghost">查看判决分析 →</button>
          </div>
        </div>
      </div>
    </div>
  </div>
  `;
}
