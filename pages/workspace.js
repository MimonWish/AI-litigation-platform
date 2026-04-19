// ============================================
// WORKSPACE PAGE - Litigation Work Center (3-Column Layout)
// ============================================
function renderWorkspacePage() {
  return `
  <div class="workspace-layout">
    <!-- LEFT COLUMN: Case List -->
    <div class="workspace-left">
      <!-- Stats Bar -->
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:0;border-bottom:1px solid var(--color-border-light);">
        <div style="padding:12px;text-align:center;border-right:1px solid var(--color-border-light);">
          <div style="font-size:20px;font-weight:800;color:var(--color-primary-500);">128</div>
          <div class="text-xs text-muted">在办案件</div>
        </div>
        <div style="padding:12px;text-align:center;border-right:1px solid var(--color-border-light);">
          <div style="font-size:20px;font-weight:800;color:var(--color-danger);">15</div>
          <div class="text-xs text-muted">高风险</div>
        </div>
        <div style="padding:12px;text-align:center;border-right:1px solid var(--color-border-light);">
          <div style="font-size:20px;font-weight:800;color:var(--color-warning);">1.2亿</div>
          <div class="text-xs text-muted">标的额</div>
        </div>
        <div style="padding:12px;text-align:center;">
          <div style="font-size:20px;font-weight:800;color:var(--color-success);">82.5%</div>
          <div class="text-xs text-muted">胜诉率</div>
        </div>
      </div>

      <!-- Search -->
      <div class="workspace-search">
        <div class="workspace-search-input">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" placeholder="搜索案号、当事人、关键词..." />
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
        </div>
      </div>

      <!-- Filters -->
      <div class="filter-chips">
        <span class="filter-chip active">全部</span>
        <span class="filter-chip">原告</span>
        <span class="filter-chip">被告</span>
        <span class="filter-chip">一审</span>
        <span class="filter-chip">二审</span>
        <span class="filter-chip">执行</span>
        <span class="filter-chip">高风险</span>
      </div>

      <!-- Case List -->
      <div class="case-list">
        <div class="case-item active">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="case-id">CA-2024-001</span>
            <span class="tag danger">一审审理中</span>
          </div>
          <div class="case-name">与某科技公司技术开发合同纠纷案</div>
          <div class="case-meta">
            <span>📁 知识产权</span>
            <span>¥ 5,000,000</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:6px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--color-danger)" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span style="font-size:11px;color:var(--color-danger);font-weight:600;">2024-05-15 证据交换</span>
          </div>
        </div>

        <div class="case-item">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="case-id">CA-2024-002</span>
            <span class="tag warning">二审待开庭</span>
          </div>
          <div class="case-name">张三劳动争议案</div>
          <div class="case-meta">
            <span>📁 劳动争议</span>
            <span>¥ 150,000</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:6px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--color-warning)" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span style="font-size:11px;color:var(--color-warning);font-weight:600;">2024-04-20 庭前会议</span>
          </div>
        </div>

        <div class="case-item">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="case-id">CA-2024-003</span>
            <span class="tag info">执行中</span>
          </div>
          <div class="case-name">某建筑公司工程款拖欠纠纷</div>
          <div class="case-meta">
            <span>📁 建设工程</span>
            <span>¥ 12,500,000</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:6px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--color-info)" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span style="font-size:11px;color:var(--color-info);font-weight:600;">2024-06-01 拍卖评估</span>
          </div>
        </div>

        <div class="case-item">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="case-id">CA-2024-004</span>
            <span class="tag success">立案受理</span>
          </div>
          <div class="case-name">品牌商标侵权及不正当竞争纠纷</div>
          <div class="case-meta">
            <span>📁 知识产权</span>
            <span>¥ 2,000,000</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:6px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span style="font-size:11px;color:var(--color-success);font-weight:600;">2024-04-25 答辩期满</span>
          </div>
        </div>

        <div class="case-item">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="case-id">CA-2024-005</span>
            <span class="tag danger">高风险</span>
          </div>
          <div class="case-name">国际贸易合同货物质量争议案</div>
          <div class="case-meta">
            <span>📁 国际贸易</span>
            <span>¥ 8,800,000</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:6px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--color-danger)" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span style="font-size:11px;color:var(--color-danger);font-weight:600;">2024-05-08 举证期限</span>
          </div>
        </div>

        <div class="case-item">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="case-id">CA-2024-006</span>
            <span class="tag warning">调解中</span>
          </div>
          <div class="case-name">物业服务费用纠纷集团诉讼</div>
          <div class="case-meta">
            <span>📁 合同纠纷</span>
            <span>¥ 450,000</span>
          </div>
        </div>
      </div>
    </div>

    <!-- CENTER COLUMN: Case Detail -->
    <div class="workspace-center">
      <!-- Case Header -->
      <div class="card mb-md">
        <div style="padding:20px;">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;">
            <div>
              <h2 style="font-size:18px;font-weight:800;margin-bottom:6px;">与某科技公司技术开发合同纠纷案</h2>
              <div style="display:flex;align-items:center;gap:12px;font-size:13px;color:var(--color-text-secondary);">
                <span style="font-family:monospace;color:var(--color-text-muted);">CA-2024-001</span>
                <span>·</span>
                <span>我方地位：<strong style="color:var(--color-primary-500);">原告</strong></span>
                <span>·</span>
                <span>管辖法院：北京市海淀区人民法院</span>
              </div>
            </div>
            <div style="display:flex;gap:8px;">
              <span class="tag danger" style="font-size:12px;padding:5px 12px;">⚠ 高风险</span>
              <button class="btn btn-sm btn-primary">更新进展</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Tabs -->
      <div class="tab-nav">
        <div class="tab-item active" onclick="switchWorkspaceTab(this, 'ai-analysis')">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a4 4 0 0 1 4 4v2H8V6a4 4 0 0 1 4-4z"/><rect x="3" y="8" width="18" height="12" rx="2"/></svg>
          AI 智审预测
        </div>
        <div class="tab-item" onclick="switchWorkspaceTab(this, 'basic-info')">基本信息</div>
        <div class="tab-item" onclick="switchWorkspaceTab(this, 'process')">诉讼程序</div>
        <div class="tab-item" onclick="switchWorkspaceTab(this, 'documents')">卷宗文书</div>
      </div>

      <!-- AI Analysis Tab Content -->
      <div id="workspace-tab-content">
        <!-- AI Win Rate Prediction & Risk Graph -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px;">
          <!-- Win Rate -->
          <div class="card">
            <div style="padding:20px;">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-500)" stroke-width="2"><path d="M12 2a4 4 0 0 1 4 4v2H8V6a4 4 0 0 1 4-4z"/><rect x="3" y="8" width="18" height="12" rx="2"/></svg>
                <span style="font-weight:700;font-size:14px;">AI 胜诉率预测</span>
              </div>
              <div style="display:flex;align-items:center;gap:24px;">
                <div style="position:relative;width:120px;height:120px;">
                  <svg width="120" height="120" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="52" fill="none" stroke="var(--color-border-light)" stroke-width="10"/>
                    <circle cx="60" cy="60" r="52" fill="none" stroke="url(#winGrad)" stroke-width="10" 
                      stroke-dasharray="${2 * Math.PI * 52 * 0.72} ${2 * Math.PI * 52 * 0.28}" 
                      stroke-linecap="round" transform="rotate(-90 60 60)"
                      style="transition: stroke-dasharray 1.5s ease;"/>
                    <defs><linearGradient id="winGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" style="stop-color:#2563eb"/><stop offset="100%" style="stop-color:#6366f1"/>
                    </linearGradient></defs>
                  </svg>
                  <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;">
                    <div style="font-size:28px;font-weight:900;color:var(--color-primary-500);">72%</div>
                    <div style="font-size:10px;color:var(--color-text-muted);">胜诉概率</div>
                  </div>
                </div>
                <div>
                  <div style="font-size:12px;color:var(--color-success);font-weight:600;margin-bottom:8px;">↑ 较初判上升</div>
                  <div style="font-size:11px;color:var(--color-text-secondary);line-height:1.6;">基于历史6,432个相似判例模型生成</div>
                  <div style="margin-top:8px;">
                    <div class="tag primary" style="font-size:10px;">机器学习模型</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Risk Graph -->
          <div class="card">
            <div style="padding:20px;">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
                <span style="font-weight:700;font-size:14px;">🛡 诉讼风险图谱</span>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                <div style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--color-success-bg);border-radius:var(--radius-sm);">
                  <div style="font-size:20px;">⏱</div>
                  <div>
                    <div class="text-xs text-muted">诉讼时效</div>
                    <div style="font-weight:800;color:var(--color-success);">95<span class="text-xs">/100</span></div>
                    <div class="text-xs" style="color:var(--color-success);">风险可控</div>
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--color-danger-bg);border-radius:var(--radius-sm);">
                  <div style="font-size:20px;">🏢</div>
                  <div>
                    <div class="text-xs text-muted">管辖异议</div>
                    <div style="font-weight:800;color:var(--color-danger);">30<span class="text-xs">/100</span></div>
                    <div class="text-xs" style="color:var(--color-danger);">存在高危漏洞</div>
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--color-success-bg);border-radius:var(--radius-sm);">
                  <div style="font-size:20px;">📄</div>
                  <div>
                    <div class="text-xs text-muted">证据充分性</div>
                    <div style="font-weight:800;color:var(--color-success);">85<span class="text-xs">/100</span></div>
                    <div class="text-xs" style="color:var(--color-success);">风险可控</div>
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--color-danger-bg);border-radius:var(--radius-sm);">
                  <div style="font-size:20px;">💰</div>
                  <div>
                    <div class="text-xs text-muted">财产保全</div>
                    <div style="font-weight:800;color:var(--color-danger);">10<span class="text-xs">/100</span></div>
                    <div class="text-xs" style="color:var(--color-danger);">存在高危漏洞</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- AI Recommendations -->
        <div class="card mb-md">
          <div class="card-header">
            <div class="card-title">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
              智能应对建议（基于案情提取）
            </div>
          </div>
          <div class="card-body" style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;gap:12px;align-items:flex-start;">
              <div style="width:28px;height:28px;border-radius:50%;background:var(--color-success-bg);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <div>
                <div style="font-weight:700;font-size:13px;margin-bottom:4px;">补充关键证据：验收报告</div>
                <div class="text-sm text-secondary" style="line-height:1.6;">AI检测到起诉状提及技术交付，但证据目录中缺失《最终阶段验收报告》。建议立即联系业务部门补充，否则面临举证不利风险（支持率仅34%）。</div>
                <div style="margin-top:8px;">
                  <button class="btn btn-sm btn-ghost" style="color:var(--color-primary-500);">生成取证指引 →</button>
                </div>
              </div>
            </div>
            <div style="display:flex;gap:12px;align-items:flex-start;">
              <div style="width:28px;height:28px;border-radius:50%;background:var(--color-warning-bg);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-warning)" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>
              </div>
              <div>
                <div style="font-weight:700;font-size:13px;margin-bottom:4px;">关注管辖权异议风险</div>
                <div class="text-sm text-secondary" style="line-height:1.6;">对方公司注册地在深圳，合同约定争议解决条款模糊。建议准备管辖权答辩预案，防止对方提出管辖异议导致审理延期。</div>
              </div>
            </div>
            <div style="display:flex;gap:12px;align-items:flex-start;">
              <div style="width:28px;height:28px;border-radius:50%;background:var(--color-info-bg);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-info)" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </div>
              <div>
                <div style="font-weight:700;font-size:13px;margin-bottom:4px;">财产保全建议</div>
                <div class="text-sm text-secondary" style="line-height:1.6;">AI检测到对方近3个月有资产转移迹象（工商变更3次），建议尽快申请财产保全，冻结对方银行账户和股权资产。</div>
                <div style="margin-top:8px;">
                  <button class="btn btn-sm btn-primary">生成保全申请书</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Similar Cases -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              类案裁判焦点推送
            </div>
            <span class="tag primary" style="font-size:10px;">AI检索 42 起类案</span>
          </div>
          <div class="card-body">
            <div class="text-sm text-secondary mb-md" style="line-height:1.6;">
              检索到本院（海淀法院）近三年类似"定制软件开发"纠纷判例42起。法官裁判焦点集中在"需求变更确认程序"及"源代码交付标准"。
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;">
              <div style="padding:12px;border-radius:var(--radius-sm);background:var(--color-bg);border:1px solid var(--color-border-light);">
                <div class="text-xs text-muted mb-sm">焦点一</div>
                <div style="font-weight:700;font-size:13px;margin-bottom:4px;">需求变更确认</div>
                <div class="text-xs text-secondary">78%判决支持书面确认</div>
              </div>
              <div style="padding:12px;border-radius:var(--radius-sm);background:var(--color-bg);border:1px solid var(--color-border-light);">
                <div class="text-xs text-muted mb-sm">焦点二</div>
                <div style="font-weight:700;font-size:13px;margin-bottom:4px;">源代码交付标准</div>
                <div class="text-xs text-secondary">65%要求含技术文档</div>
              </div>
              <div style="padding:12px;border-radius:var(--radius-sm);background:var(--color-bg);border:1px solid var(--color-border-light);">
                <div class="text-xs text-muted mb-sm">焦点三</div>
                <div style="font-weight:700;font-size:13px;margin-bottom:4px;">工期延误责任</div>
                <div class="text-xs text-secondary">双方过错分担比例</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- RIGHT COLUMN: AI Assistant + Collaboration -->
    <div class="workspace-right">
      <div class="right-panel-header">
        <div style="width:32px;height:32px;border-radius:var(--radius-md);background:var(--gradient-accent);display:flex;align-items:center;justify-content:center;color:white;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a4 4 0 0 1 4 4v2H8V6a4 4 0 0 1 4-4z"/><rect x="3" y="8" width="18" height="12" rx="2"/></svg>
        </div>
        <div>
          <div style="font-weight:700;font-size:13px;">法律大模型助手 ✨</div>
          <div class="text-xs text-muted">基于专业法律知识库</div>
        </div>
      </div>

      <div class="right-panel-body">
        <!-- AI Messages -->
        <div class="ai-message ai-bot">
          <div class="ai-msg-avatar">AI</div>
          <div class="ai-msg-content">
            <div class="ai-msg-time">AI助手 09:00</div>
            <div class="ai-msg-text">您好！我是您的法律AI助手。我可以帮您检索法条、审查合同、分析案例或生成法律文书。今天有什么我可以帮您的？</div>
          </div>
        </div>

        <div class="ai-message ai-user">
          <div class="ai-msg-avatar" style="background:var(--color-primary-100);color:var(--color-primary-600);">陈</div>
          <div class="ai-msg-content">
            <div class="ai-msg-time" style="text-align:right;">我 09:05</div>
            <div class="ai-msg-text" style="background:var(--gradient-accent);color:white;">帮我查一下关于"劳动合同解除经济补偿金"的最新规定。</div>
          </div>
        </div>

        <div class="ai-message ai-bot">
          <div class="ai-msg-avatar">AI</div>
          <div class="ai-msg-content">
            <div class="ai-msg-time">AI助手 09:05</div>
            <div class="ai-msg-text">
              好的，关于"劳动合同解除经济补偿金"的相关规定，主要集中在《中华人民共和国劳动合同法》第四十七条：<br><br>
              经济补偿按劳动者在本单位工作的年限，每满一年支付一个月工资的标准向劳动者支付。六个月以上不满一年的，按一年计算；不满六个月的，向劳动者支付半个月工资的经济补偿。<br><br>
              如果您需要更详细的案例或者具体计算方式，可以随时告诉我。
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--color-border-light);">
          <div class="text-xs text-muted mb-sm" style="font-weight:600;">快捷操作</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button class="btn btn-sm btn-outline" style="font-size:11px;">📝 生成法律文书</button>
            <button class="btn btn-sm btn-outline" style="font-size:11px;">🔍 检索类案</button>
            <button class="btn btn-sm btn-outline" style="font-size:11px;">📋 材料清单检查</button>
            <button class="btn btn-sm btn-outline" style="font-size:11px;">⚖️ 法条查询</button>
            <button class="btn btn-sm btn-outline" style="font-size:11px;">📊 生成案件摘要</button>
          </div>
        </div>

        <!-- Collaboration Messages -->
        <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--color-border-light);">
          <div class="text-xs text-muted mb-md" style="font-weight:600;">📨 协同消息</div>
          <div style="padding:10px;background:var(--color-bg);border-radius:var(--radius-sm);margin-bottom:8px;">
            <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
              <span style="font-weight:600;font-size:12px;">王律师</span>
              <span class="text-xs text-muted">14:30</span>
            </div>
            <div class="text-xs text-secondary">已完成证据目录整理，共47份文件，请确认。</div>
          </div>
          <div style="padding:10px;background:var(--color-bg);border-radius:var(--radius-sm);margin-bottom:8px;">
            <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
              <span style="font-weight:600;font-size:12px;">李专员</span>
              <span class="text-xs text-muted">11:20</span>
            </div>
            <div class="text-xs text-secondary">业务部已确认技术交付验收报告遗失，正在联系供应商补办。</div>
          </div>
          <div style="padding:10px;background:var(--color-warning-bg);border-radius:var(--radius-sm);">
            <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
              <span style="font-weight:600;font-size:12px;">⏰ 系统提醒</span>
              <span class="text-xs text-muted">09:00</span>
            </div>
            <div class="text-xs text-secondary">证据交换期限倒计时：<strong style="color:var(--color-danger);">3天</strong></div>
          </div>
        </div>
      </div>

      <div class="right-panel-footer">
        <div class="ai-input-wrap">
          <input type="text" placeholder="输入法律问题，或者拖拽文件到这里审查..." />
          <button class="ai-send-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
        <div style="text-align:center;font-size:10px;color:var(--color-text-muted);margin-top:6px;">AI生成内容仅供参考，不构成正式法律意见</div>
      </div>
    </div>
  </div>
  `;
}

function switchWorkspaceTab(el, tab) {
  document.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  // Tab switching logic would go here
}
