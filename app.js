// ============================================
// APP.JS - Main Application Controller
// ============================================

// Page registry
const pages = {
  'home': { title: '平台首页', breadcrumb: '首页', render: renderHomePage },
  'workspace': { title: '诉讼工作台', breadcrumb: '作业中心 / 诉讼工作台', render: renderWorkspacePage },
  'case-detail': { title: '案件详情', breadcrumb: '作业中心 / 案件详情', render: renderCaseDetailPage },
  'dashboard': { title: '经营驾驶舱', breadcrumb: '经营中心 / 驾驶舱', render: renderDashboardPage },
  'company-board': { title: '专业公司看板', breadcrumb: '经营中心 / 专业公司看板', render: renderCompanyBoardPage },
  'reports': { title: '报表中心', breadcrumb: '经营中心 / 报表中心', render: renderReportsPage },
  'alert': { title: '预警中心', breadcrumb: '决策中心 / 预警中心', render: renderAlertPage },
  'smart-query': { title: '智能问数', breadcrumb: '决策中心 / 智能问数', render: renderSmartQueryPage },
  'research': { title: '深度研究', breadcrumb: '决策中心 / 深度研究', render: renderResearchPage },
  'lawyers': { title: '律师与资源', breadcrumb: '律师与资源管理', render: renderLawyersPage },
};

let currentPage = 'home';

// Initialize the app
function initApp() {
  switchPage('home');
}

// Switch between pages
function switchPage(pageId) {
  const page = pages[pageId];
  if (!page) return;

  currentPage = pageId;

  // Update page content
  const container = document.getElementById('pageContainer');
  container.scrollTop = 0;
  container.innerHTML = page.render();

  // Update nav active state
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('data-page') === pageId) {
      item.classList.add('active');
    }
  });

  // Update breadcrumb
  const breadcrumb = document.getElementById('breadcrumb');
  const parts = page.breadcrumb.split(' / ');
  breadcrumb.innerHTML = parts.map((part, i) =>
    `<span class="breadcrumb-item">${part}</span>${i < parts.length - 1 ? '<span style="color:var(--color-text-muted);">/</span>' : ''}`
  ).join('');

  // Update page title
  document.title = `${page.title} - 集团AI智能诉讼管理平台`;

  // Close AI panel if open
  const aiPanel = document.getElementById('aiPanel');
  if (aiPanel.classList.contains('open')) {
    aiPanel.classList.remove('open');
  }
}

// Toggle sidebar (for mobile)
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('collapsed');
}

// Toggle AI Assistant Panel
function toggleAIPanel() {
  const panel = document.getElementById('aiPanel');
  panel.classList.toggle('open');
}

// Send AI message
function sendAIMessage() {
  const input = document.getElementById('aiInput');
  const body = document.getElementById('aiChatBody');

  if (!input.value.trim()) return;

  const userMsg = input.value;
  input.value = '';

  // Add user message
  const userDiv = document.createElement('div');
  userDiv.className = 'ai-message ai-user';
  userDiv.innerHTML = `
    <div class="ai-msg-avatar" style="background:var(--color-primary-100);color:var(--color-primary-600);">陈</div>
    <div class="ai-msg-content">
      <div class="ai-msg-time" style="text-align:right;">我 ${new Date().toLocaleTimeString('zh-CN', {hour:'2-digit', minute:'2-digit'})}</div>
      <div class="ai-msg-text" style="background:var(--gradient-accent);color:white;">${userMsg}</div>
    </div>
  `;
  body.appendChild(userDiv);

  // Simulate AI response
  setTimeout(() => {
    const aiDiv = document.createElement('div');
    aiDiv.className = 'ai-message ai-bot';
    aiDiv.innerHTML = `
      <div class="ai-msg-avatar">AI</div>
      <div class="ai-msg-content">
        <div class="ai-msg-time">AI助手 ${new Date().toLocaleTimeString('zh-CN', {hour:'2-digit', minute:'2-digit'})}</div>
        <div class="ai-msg-text">感谢您的提问。我正在分析相关法律条文和案例数据，请稍候...</div>
      </div>
    `;
    body.appendChild(aiDiv);
    body.scrollTop = body.scrollHeight;
  }, 800);

  body.scrollTop = body.scrollHeight;
}

// Handle Enter key in AI input
document.addEventListener('DOMContentLoaded', () => {
  const aiInput = document.getElementById('aiInput');
  if (aiInput) {
    aiInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendAIMessage();
    });
  }
});

// Initialize
initApp();
