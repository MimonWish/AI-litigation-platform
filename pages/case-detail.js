// ============================================
// CASE DETAIL PAGE
// ============================================
function renderCaseDetailPage() {
  return `
  <div class="page-enter">
    <!-- Breadcrumb & Header -->
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
      <div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
          <span class="text-sm text-muted" style="cursor:pointer;" onclick="switchPage('workspace')">← 返回工作台</span>
          <span class="text-sm text-muted">/</span>
          <span class="text-sm text-secondary">案件详情</span>
        </div>
        <h1 style="font-size:22px;font-weight:800;">与某科技公司技术开发合同纠纷案</h1>
        <div style="display:flex;align-items:center;gap:16px;margin-top:8px;">
          <span class="tag neutral" style="font-family:monospace;">CA-2024-001</span>
          <span class="tag danger">⚠ 高风险</span>
          <span class="tag primary">一审审理中</span>
          <span class="text-sm text-secondary">标的额：<strong>¥ 5,000,000</strong></span>
        </div>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-outline">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          导出
        </button>
        <button class="btn btn-primary">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          编辑案件
        </button>
      </div>
    </div>

    <!-- Key Metrics Row -->
    <div class="grid-5 mb-lg">
      <div class="stat-card primary">
        <div class="stat-label">案件标的</div>
        <div class="stat-value" style="font-size:22px;">500<span style="font-size:13px;">万元</span></div>
      </div>
      <div class="stat-card info">
        <div class="stat-label">AI胜诉率</div>
        <div class="stat-value" style="font-size:22px;color:var(--color-primary-500);">72<span style="font-size:13px;">%</span></div>
      </div>
      <div class="stat-card warning">
        <div class="stat-label">案件进度</div>
        <div class="stat-value" style="font-size:22px;">一审</div>
        <div class="progress-bar" style="margin-top:8px;"><div class="progress-fill" style="width:45%;"></div></div>
      </div>
      <div class="stat-card danger">
        <div class="stat-label">距下次庭审</div>
        <div class="stat-value" style="font-size:22px;color:var(--color-danger);">3<span style="font-size:13px;">天</span></div>
      </div>
      <div class="stat-card success">
        <div class="stat-label">材料完整度</div>
        <div class="stat-value" style="font-size:22px;color:var(--color-success);">85<span style="font-size:13px;">%</span></div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:2fr 1fr;gap:20px;">
      <!-- Left Detail -->
      <div>
        <!-- Case Info Card -->
        <div class="card mb-md">
          <div class="card-header">
            <div class="card-title">📋 基本信息</div>
          </div>
          <div class="card-body">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
              <div>
                <div class="text-xs text-muted mb-sm">案件类型</div>
                <div style="font-weight:600;">合同纠纷 - 技术开发</div>
              </div>
              <div>
                <div class="text-xs text-muted mb-sm">我方地位</div>
                <div style="font-weight:600;color:var(--color-primary-500);">原告</div>
              </div>
              <div>
                <div class="text-xs text-muted mb-sm">原告</div>
                <div style="font-weight:600;">XX集团有限公司</div>
              </div>
              <div>
                <div class="text-xs text-muted mb-sm">被告</div>
                <div style="font-weight:600;">某科技发展有限公司</div>
              </div>
              <div>
                <div class="text-xs text-muted mb-sm">管辖法院</div>
                <div style="font-weight:600;">北京市海淀区人民法院</div>
              </div>
              <div>
                <div class="text-xs text-muted mb-sm">承办法官</div>
                <div style="font-weight:600;">张明远 法官</div>
              </div>
              <div>
                <div class="text-xs text-muted mb-sm">代理律师</div>
                <div style="font-weight:600;">王建国（北京盈科律所）</div>
              </div>
              <div>
                <div class="text-xs text-muted mb-sm">立案日期</div>
                <div style="font-weight:600;">2024-01-15</div>
              </div>
            </div>
            <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--color-border-light);">
              <div class="text-xs text-muted mb-sm">案情摘要（AI生成）</div>
              <div class="text-sm text-secondary" style="line-height:1.7;">
                原告委托被告开发"智能供应链管理系统"，合同总价500万元。被告在约定交付期后3个月仍未完成系统开发，且已交付部分存在严重功能缺陷。原告多次催告未果后，诉请解除合同并返还已付款项320万元及赔偿损失180万元。被告辩称系原告频繁变更需求导致延期，且已完成80%的开发工作。
              </div>
            </div>
          </div>
        </div>

        <!-- Process Timeline -->
        <div class="card mb-md">
          <div class="card-header">
            <div class="card-title">⚖️ 诉讼流程节点</div>
            <span class="tag primary">进行中: 一审审理</span>
          </div>
          <div class="card-body">
            <div style="display:flex;gap:0;overflow-x:auto;padding-bottom:8px;">
              ${['案件登记', '立案管理', '案件分派', '律师选聘', '庭前准备', '庭审判决', '执行', '结案归档'].map((step, i) => {
                const status = i < 4 ? 'completed' : i === 4 ? 'active' : 'pending';
                const colors = {
                  completed: 'var(--color-success)',
                  active: 'var(--color-primary-500)',
                  pending: 'var(--color-border)'
                };
                return `
                  <div style="flex:1;min-width:100px;text-align:center;position:relative;">
                    <div style="width:32px;height:32px;border-radius:50%;margin:0 auto 8px;display:flex;align-items:center;justify-content:center;background:${status === 'completed' ? 'var(--color-success-bg)' : status === 'active' ? 'var(--color-primary-100)' : 'var(--color-border-light)'};color:${colors[status]};font-size:12px;font-weight:700;border:2px solid ${colors[status]};">
                      ${status === 'completed' ? '✓' : i + 1}
                    </div>
                    <div style="font-size:11px;font-weight:${status === 'active' ? '700' : '500'};color:${status === 'pending' ? 'var(--color-text-muted)' : 'var(--color-text-primary)'};">${step}</div>
                    ${i < 7 ? `<div style="position:absolute;top:16px;left:calc(50% + 16px);width:calc(100% - 32px);height:2px;background:${i < 4 ? 'var(--color-success)' : 'var(--color-border)'}"></div>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <!-- Documents -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">📂 卷宗文书</div>
            <button class="btn btn-sm btn-primary">上传文件</button>
          </div>
          <div class="card-body" style="padding:0;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>文件名</th>
                  <th>类型</th>
                  <th>上传时间</th>
                  <th>AI状态</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="font-weight:600;">起诉状.pdf</td>
                  <td><span class="tag primary">诉讼文书</span></td>
                  <td>2024-01-10</td>
                  <td><span class="tag success">已审查</span></td>
                  <td><button class="btn btn-sm btn-ghost">查看</button></td>
                </tr>
                <tr>
                  <td style="font-weight:600;">技术开发合同.pdf</td>
                  <td><span class="tag info">合同</span></td>
                  <td>2024-01-10</td>
                  <td><span class="tag success">已审查</span></td>
                  <td><button class="btn btn-sm btn-ghost">查看</button></td>
                </tr>
                <tr>
                  <td style="font-weight:600;">付款凭证（3份）.pdf</td>
                  <td><span class="tag neutral">证据</span></td>
                  <td>2024-01-12</td>
                  <td><span class="tag success">已审查</span></td>
                  <td><button class="btn btn-sm btn-ghost">查看</button></td>
                </tr>
                <tr>
                  <td style="font-weight:600;">催告函及回执.pdf</td>
                  <td><span class="tag neutral">证据</span></td>
                  <td>2024-02-01</td>
                  <td><span class="tag warning">待审查</span></td>
                  <td><button class="btn btn-sm btn-ghost">查看</button></td>
                </tr>
                <tr>
                  <td style="font-weight:600;color:var(--color-danger);">⚠ 验收报告（缺失）</td>
                  <td><span class="tag danger">关键证据</span></td>
                  <td>-</td>
                  <td><span class="tag danger">缺失</span></td>
                  <td><button class="btn btn-sm btn-primary">催办补充</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Right Sidebar -->
      <div>
        <!-- AI Quick Actions -->
        <div class="card mb-md">
          <div class="card-header">
            <div class="card-title">🤖 AI 工具箱</div>
          </div>
          <div class="card-body" style="display:flex;flex-direction:column;gap:8px;">
            <button class="btn btn-outline" style="justify-content:flex-start;width:100%;">📝 生成代理意见书</button>
            <button class="btn btn-outline" style="justify-content:flex-start;width:100%;">🔍 类案智能检索</button>
            <button class="btn btn-outline" style="justify-content:flex-start;width:100%;">📊 风险评估报告</button>
            <button class="btn btn-outline" style="justify-content:flex-start;width:100%;">📋 材料完整性检查</button>
            <button class="btn btn-outline" style="justify-content:flex-start;width:100%;">💰 赔偿金额计算</button>
            <button class="btn btn-outline" style="justify-content:flex-start;width:100%;">📄 生成案件摘要</button>
          </div>
        </div>

        <!-- Risk Alerts -->
        <div class="card mb-md">
          <div class="card-header">
            <div class="card-title">⚠️ AI风险提示</div>
          </div>
          <div class="card-body" style="display:flex;flex-direction:column;gap:10px;">
            <div class="risk-card high">
              <div class="risk-title" style="color:var(--color-danger);">验收报告缺失</div>
              <div class="risk-desc">关键证据缺失可能导致举证不利，败诉概率提升28%</div>
            </div>
            <div class="risk-card high">
              <div class="risk-title" style="color:var(--color-danger);">财产保全未启动</div>
              <div class="risk-desc">对方存在资产转移迹象，建议48小时内申请保全</div>
            </div>
            <div class="risk-card medium">
              <div class="risk-title" style="color:var(--color-warning);">管辖权异议风险</div>
              <div class="risk-desc">合同管辖条款约定不明确，对方可能提出异议</div>
            </div>
          </div>
        </div>

        <!-- Case Timeline -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">📅 办案日志</div>
          </div>
          <div class="card-body">
            <div class="timeline-item">
              <div class="timeline-dot active">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <div class="timeline-content">
                <div class="timeline-title">证据交换（即将）</div>
                <div class="timeline-desc">2024-05-15 · 3天后</div>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-dot completed">✓</div>
              <div class="timeline-content">
                <div class="timeline-title">庭前会议</div>
                <div class="timeline-desc">2024-04-20 · 已完成</div>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-dot completed">✓</div>
              <div class="timeline-content">
                <div class="timeline-title">答辩状提交</div>
                <div class="timeline-desc">2024-03-10 · 已完成</div>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-dot completed">✓</div>
              <div class="timeline-content">
                <div class="timeline-title">律师选聘</div>
                <div class="timeline-desc">2024-02-05 · 王建国律师</div>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-dot completed">✓</div>
              <div class="timeline-content">
                <div class="timeline-title">案件立案</div>
                <div class="timeline-desc">2024-01-15 · 海淀区法院</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  `;
}
