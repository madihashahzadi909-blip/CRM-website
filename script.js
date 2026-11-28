/* ==========================================================================
   Workline CRM — Application Logic (script.js)
   Pure Vanilla JavaScript (ES6+) with localStorage persistence.
   Organized into clear modules for easy explanation and maintenance.
   ========================================================================== */

(function () {
  'use strict';

  /* ========================================================================
     1. CONSTANTS & INITIAL DEMO DATA
     ======================================================================== */

  const STORAGE_KEY = 'workline_crm_data_v1';
  const TEAM_MEMBERS = ['Ali', 'Sara', 'Ahmed', 'Zainab'];
  const PROJECT_STATUSES = ['Planning', 'In Progress', 'Review', 'Completed'];
  const TASK_STATUSES = ['To-Do', 'In Progress', 'Completed'];
  const TASK_PRIORITIES = ['Low', 'Medium', 'High'];
  const CLIENT_STATUSES = ['Active', 'Lead', 'Inactive'];

  /**
   * Returns a fresh deep copy of realistic pre-loaded demo data:
   * 4 Clients, 5 Projects, 8 Tasks, and 4 Invoices.
   */
  function getInitialData() {
    return {
      clients: [
        {
          id: 'cli_1',
          name: 'Ayesha Siddiqui',
          company: 'Northstar Logistics',
          email: 'ayesha@northstarlog.com',
          phone: '+92 300 4128910',
          status: 'Active',
        },
        {
          id: 'cli_2',
          name: 'Marcus Vance',
          company: 'Vance Financial Group',
          email: 'mvance@vancefin.io',
          phone: '+1 (415) 890-3321',
          status: 'Active',
        },
        {
          id: 'cli_3',
          name: 'Tariq Mahmood',
          company: 'Kestrel Retail',
          email: 'tariq@kestrelretail.pk',
          phone: '+92 321 7745120',
          status: 'Active',
        },
        {
          id: 'cli_4',
          name: 'Elena Rostova',
          company: 'Helios MedTech',
          email: 'elena@heliosmed.org',
          phone: '+44 20 7946 0821',
          status: 'Lead',
        },
      ],

      projects: [
        {
          id: 'prj_1',
          title: 'Fleet Telemetry Portal',
          clientId: 'cli_1',
          startDate: '2026-10-05',
          deadline: '2026-12-10',
          budget: 14500,
          status: 'In Progress',
          description:
            'Real-time dispatch dashboard for tracking 120+ regional freight vehicles, fuel efficiency alerts, and route SLA compliance.',
          notes: [
            {
              id: 'note_1',
              author: 'Ali',
              createdAt: '2026-11-18',
              text: 'GPS webhook ingestion tested with staging vehicles; latency stays under 400ms.',
            },
          ],
        },
        {
          id: 'prj_2',
          title: 'Client Onboarding & KYC Flow',
          clientId: 'cli_2',
          startDate: '2026-09-18',
          deadline: '2026-11-30',
          budget: 18000,
          status: 'Review',
          description:
            'Automated multi-step investor verification portal with document upload, compliance checks, and audit trail export.',
          notes: [
            {
              id: 'note_2',
              author: 'Sara',
              createdAt: '2026-11-20',
              text: 'Sent staging link to Marcus for final compliance sign-off.',
            },
          ],
        },
        {
          id: 'prj_3',
          title: 'Omnichannel Storefront Redesign',
          clientId: 'cli_3',
          startDate: '2026-11-01',
          deadline: '2027-01-15',
          budget: 12000,
          status: 'In Progress',
          description:
            'Responsive e-commerce storefront overhaul with unified inventory sync across 6 retail branches and express checkout.',
          notes: [
            {
              id: 'note_3',
              author: 'Zainab',
              createdAt: '2026-11-19',
              text: 'Mobile checkout wireframes approved by Kestrel product lead.',
            },
          ],
        },
        {
          id: 'prj_4',
          title: 'Diagnostic Reporting Engine',
          clientId: 'cli_4',
          startDate: '2026-11-15',
          deadline: '2027-02-01',
          budget: 22000,
          status: 'Planning',
          description:
            'HIPAA-aligned clinical PDF report builder and clinician review queue for diagnostic lab partners.',
          notes: [],
        },
        {
          id: 'prj_5',
          title: 'Legacy ERP Data Migration',
          clientId: 'cli_1',
          startDate: '2026-08-01',
          deadline: '2026-10-15',
          budget: 9500,
          status: 'Completed',
          description:
            'Structured extraction, validation, and zero-downtime migration of 8 years of shipment ledgers.',
          notes: [
            {
              id: 'note_4',
              author: 'Ahmed',
              createdAt: '2026-10-14',
              text: 'Final checksum verification passed with 100% row parity.',
            },
          ],
        },
      ],

      tasks: [
        {
          id: 'tsk_1',
          title: 'Build live vehicle map filter bar',
          projectId: 'prj_1',
          assignee: 'Ali',
          priority: 'High',
          dueDate: '2026-11-26',
          status: 'In Progress',
        },
        {
          id: 'tsk_2',
          title: 'Configure dispatch alert thresholds',
          projectId: 'prj_1',
          assignee: 'Ahmed',
          priority: 'Medium',
          dueDate: '2026-11-19',
          status: 'Completed',
        },
        {
          id: 'tsk_3',
          title: 'Finalize KYC audit PDF template',
          projectId: 'prj_2',
          assignee: 'Sara',
          priority: 'High',
          dueDate: '2026-11-25',
          status: 'To-Do',
        },
        {
          id: 'tsk_4',
          title: 'Implement ID verification webhook',
          projectId: 'prj_2',
          assignee: 'Ali',
          priority: 'High',
          dueDate: '2026-11-14',
          status: 'Completed',
        },
        {
          id: 'tsk_5',
          title: 'Design responsive product comparison grid',
          projectId: 'prj_3',
          assignee: 'Zainab',
          priority: 'Medium',
          dueDate: '2026-11-28',
          status: 'In Progress',
        },
        {
          id: 'tsk_6',
          title: 'Integrate local wallet payment gateway',
          projectId: 'prj_3',
          assignee: 'Ahmed',
          priority: 'High',
          dueDate: '2026-12-08',
          status: 'To-Do',
        },
        {
          id: 'tsk_7',
          title: 'Draft lab schema & security spec',
          projectId: 'prj_4',
          assignee: 'Sara',
          priority: 'Low',
          dueDate: '2026-12-12',
          status: 'To-Do',
        },
        {
          id: 'tsk_8',
          title: 'Verify historical ledger checksums',
          projectId: 'prj_5',
          assignee: 'Ahmed',
          priority: 'Medium',
          dueDate: '2026-10-12',
          status: 'Completed',
        },
      ],

      invoices: [
        {
          id: 'inv_1',
          invoiceNumber: 'INV-2026-101',
          projectId: 'prj_5',
          clientId: 'cli_1',
          amount: 9500,
          issueDate: '2026-10-16',
          dueDate: '2026-10-30',
          status: 'Paid',
        },
        {
          id: 'inv_2',
          invoiceNumber: 'INV-2026-102',
          projectId: 'prj_1',
          clientId: 'cli_1',
          amount: 7250,
          issueDate: '2026-10-25',
          dueDate: '2026-11-10',
          status: 'Paid',
        },
        {
          id: 'inv_3',
          invoiceNumber: 'INV-2026-103',
          projectId: 'prj_2',
          clientId: 'cli_2',
          amount: 9000,
          issueDate: '2026-11-05',
          dueDate: '2026-11-28',
          status: 'Unpaid',
        },
        {
          id: 'inv_4',
          invoiceNumber: 'INV-2026-104',
          projectId: 'prj_3',
          clientId: 'cli_3',
          amount: 6000,
          issueDate: '2026-11-12',
          dueDate: '2026-12-05',
          status: 'Unpaid',
        },
      ],
    };
  }

  /* ========================================================================
     2. APPLICATION STATE & LOCALSTORAGE PERSISTENCE
     ======================================================================== */

  let data = loadData();

  const uiState = {
    currentView: 'dashboard', // 'dashboard' | 'projects' | 'clients' | 'tasks' | 'billing'
    searchQuery: '',
    projectStatusFilter: 'All',
    projectViewMode: 'grid', // 'grid' | 'table'
    taskViewMode: 'kanban', // 'kanban' | 'list'
    taskProjectFilter: 'All',
    taskAssigneeFilter: 'All',
    billingFilter: 'All', // 'All' | 'Paid' | 'Unpaid'
    activeProjectDetailId: null,
  };

  /**
   * Loads persisted CRM data from localStorage or seeds demo data on first load.
   */
  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = getInitialData();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      const parsed = JSON.parse(raw);
      if (
        !parsed ||
        !Array.isArray(parsed.clients) ||
        !Array.isArray(parsed.projects) ||
        !Array.isArray(parsed.tasks) ||
        !Array.isArray(parsed.invoices)
      ) {
        const seed = getInitialData();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      return parsed;
    } catch (err) {
      return getInitialData();
    }
  }

  /**
   * Persists the current in-memory data state to localStorage.
   */
  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      showToast('Unable to save data to browser storage.', 'error');
    }
  }

  /**
   * Restores the initial demo dataset into localStorage and re-renders.
   */
  function resetDemoData() {
    data = getInitialData();
    saveData();
    uiState.searchQuery = '';
    const searchInput = document.getElementById('globalSearchInput');
    if (searchInput) searchInput.value = '';
    updateClearSearchBtn();
    renderApp();
    showToast('Demo data restored to defaults.', 'info');
  }

  /* ========================================================================
     3. INLINE SVG ICONS & UTILITY HELPERS
     ======================================================================== */

  const ICONS = {
    folder:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"></path></svg>',
    users:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
    clock:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
    dollar:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" x2="12" y1="2" y2="22"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
    plus:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>',
    edit:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"></path></svg>',
    trash:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>',
    check:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>',
    arrowRight:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>',
    mail:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>',
    phone:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',
    close:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>',
    alert:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>',
  };

  function icon(name) {
    return ICONS[name] || '';
  }

  /**
   * Generates a unique ID with a readable prefix.
   */
  function generateId(prefix) {
    return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
  }

  /**
   * Escapes user-provided strings before inserting into template HTML (XSS safety).
   */
  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Formats numeric currency in USD.
   */
  function formatCurrency(amount) {
    const num = Number(amount) || 0;
    return '$' + num.toLocaleString('en-US', { maximumFractionDigits: 0 });
  }

  /**
   * Formats YYYY-MM-DD dates into readable short dates (e.g. Nov 26, 2026).
   */
  function formatDate(dateStr) {
    if (!dateStr) return '—';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  /**
   * Maps a status/priority string to its CSS class suffix.
   */
  function statusClass(status) {
    return 'status-' + String(status).toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }

  /**
   * Returns initials for avatars (e.g., "Ayesha Siddiqui" -> "AS").
   */
  function getInitials(name) {
    const words = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return '?';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  }

  /* ========================================================================
     4. RELATIONAL DATA LOOKUPS & AUTO-CALCULATED METRICS
     ======================================================================== */

  function getClientById(clientId) {
    return data.clients.find((c) => c.id === clientId) || null;
  }

  function getProjectById(projectId) {
    return data.projects.find((p) => p.id === projectId) || null;
  }

  function getProjectTasks(projectId) {
    return data.tasks.filter((t) => t.projectId === projectId);
  }

  /**
   * Auto-calculates project progress % from linked tasks.
   * If a project has no tasks yet, Completed projects show 100%, others 0%.
   */
  function getProjectProgress(projectId) {
    const project = getProjectById(projectId);
    const projectTasks = getProjectTasks(projectId);
    const total = projectTasks.length;

    if (total === 0) {
      const pct = project && project.status === 'Completed' ? 100 : 0;
      return { percent: pct, completed: 0, total: 0 };
    }

    const completed = projectTasks.filter((t) => t.status === 'Completed').length;
    const percent = Math.round((completed / total) * 100);
    return { percent, completed, total };
  }

  /**
   * Calculates active projects and total billed amount for a given client.
   */
  function getClientStats(clientId) {
    const clientProjects = data.projects.filter((p) => p.clientId === clientId);
    const activeProjects = clientProjects.filter((p) => p.status !== 'Completed').length;
    const clientInvoices = data.invoices.filter((inv) => inv.clientId === clientId);
    const totalBilled = clientInvoices.reduce((sum, inv) => sum + (Number(inv.amount) || 0), 0);
    return {
      activeProjects,
      totalProjects: clientProjects.length,
      totalBilled,
    };
  }

  /**
   * Returns overall dashboard KPI metrics.
   */
  function getDashboardMetrics() {
    const activeProjects = data.projects.filter((p) => p.status !== 'Completed').length;
    const inProgressProjects = data.projects.filter((p) => p.status === 'In Progress').length;
    const totalClients = data.clients.length;
    const activeClients = data.clients.filter((c) => c.status === 'Active').length;
    const pendingTasks = data.tasks.filter((t) => t.status !== 'Completed').length;
    const highPriorityPending = data.tasks.filter(
      (t) => t.status !== 'Completed' && t.priority === 'High'
    ).length;

    const paidRevenue = data.invoices
      .filter((i) => i.status === 'Paid')
      .reduce((sum, i) => sum + (Number(i.amount) || 0), 0);
    const pendingRevenue = data.invoices
      .filter((i) => i.status !== 'Paid')
      .reduce((sum, i) => sum + (Number(i.amount) || 0), 0);

    return {
      activeProjects,
      totalProjects: data.projects.length,
      inProgressProjects,
      totalClients,
      activeClients,
      pendingTasks,
      highPriorityPending,
      paidRevenue,
      pendingRevenue,
    };
  }

  /* ========================================================================
     5. TOAST NOTIFICATIONS
     ======================================================================== */

  function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    const iconHtml = type === 'error' ? icon('alert') : icon('check');

    toast.innerHTML =
      '<div class="toast-left">' +
      '<span class="toast-icon" aria-hidden="true">' + iconHtml + '</span>' +
      '<span>' + escapeHtml(message) + '</span>' +
      '</div>' +
      '<button type="button" class="toast-close" aria-label="Dismiss notification">' +
      icon('close') +
      '</button>';

    const removeToast = () => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    };

    toast.querySelector('.toast-close').addEventListener('click', removeToast);
    container.appendChild(toast);
    setTimeout(removeToast, 3400);
  }

  /* ========================================================================
     6. NAVIGATION & SHELL CONTROLS
     ======================================================================== */

  const VIEW_TITLES = {
    dashboard: 'Dashboard',
    projects: 'Projects',
    clients: 'Clients',
    tasks: 'Tasks Board',
    billing: 'Billing & Invoices',
  };

  function navigateTo(view) {
    if (!VIEW_TITLES[view]) return;
    uiState.currentView = view;
    closeMobileSidebar();
    renderApp();
  }

  function openMobileSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarBackdrop').classList.add('open');
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('open');
  }

  /* ========================================================================
     7. VIEW RENDERERS
     ======================================================================== */

  function renderApp() {
    // Update active sidebar item
    document.querySelectorAll('.nav-item[data-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === uiState.currentView);
    });

    // Update topbar page title
    const titleEl = document.getElementById('pageTitle');
    if (titleEl) titleEl.textContent = VIEW_TITLES[uiState.currentView];

    // Render active view content
    const main = document.getElementById('mainContent');
    if (!main) return;

    switch (uiState.currentView) {
      case 'dashboard':
        main.innerHTML = renderDashboardHtml();
        break;
      case 'projects':
        main.innerHTML = renderProjectsHtml();
        break;
      case 'clients':
        main.innerHTML = renderClientsHtml();
        break;
      case 'tasks':
        main.innerHTML = renderTasksHtml();
        attachKanbanDragEvents();
        break;
      case 'billing':
        main.innerHTML = renderBillingHtml();
        break;
    }

    // If project detail modal is currently open, refresh its contents live
    if (uiState.activeProjectDetailId) {
      const stillExists = getProjectById(uiState.activeProjectDetailId);
      if (stillExists) {
        renderProjectDetailModalBody(uiState.activeProjectDetailId);
      } else {
        closeModal();
      }
    }
  }

  /* --- 7A. Dashboard View --- */
  function renderDashboardHtml() {
    const m = getDashboardMetrics();
    const query = uiState.searchQuery.trim().toLowerCase();

    const filteredProjects = data.projects.filter((p) => {
      if (!query) return true;
      const client = getClientById(p.clientId);
      const clientText = client ? client.name + ' ' + client.company : '';
      return (
        p.title.toLowerCase().includes(query) ||
        p.status.toLowerCase().includes(query) ||
        clientText.toLowerCase().includes(query)
      );
    });

    const urgentTasks = data.tasks
      .filter((t) => t.status !== 'Completed')
      .filter((t) => {
        if (!query) return true;
        const proj = getProjectById(t.projectId);
        return (
          t.title.toLowerCase().includes(query) ||
          t.assignee.toLowerCase().includes(query) ||
          (proj && proj.title.toLowerCase().includes(query))
        );
      })
      .sort((a, b) => (a.dueDate || '9999-12-31').localeCompare(b.dueDate || '9999-12-31'))
      .slice(0, 6);

    const projectRowsHtml = filteredProjects.length
      ? filteredProjects
          .slice(0, 6)
          .map((p) => {
            const client = getClientById(p.clientId);
            const prog = getProjectProgress(p.id);
            return (
              '<tr class="clickable-row" data-action="open-project-detail" data-id="' +
              escapeHtml(p.id) +
              '">' +
              '<td>' +
              '<span class="row-primary-text">' + escapeHtml(p.title) + '</span>' +
              '<span class="row-secondary-text">' + escapeHtml(client ? client.company : 'Unassigned') + '</span>' +
              '</td>' +
              '<td class="mono">' + escapeHtml(formatDate(p.deadline)) + '</td>' +
              '<td><span class="status-tag ' + statusClass(p.status) + '">' + escapeHtml(p.status) + '</span></td>' +
              '<td>' +
              '<div class="progress-wrap">' +
              '<div class="progress-track"><div class="progress-fill ' +
              (prog.percent === 100 ? 'complete' : '') +
              '" style="width:' + prog.percent + '%"></div></div>' +
              '<span class="progress-pct">' + prog.percent + '%</span>' +
              '</div>' +
              '</td>' +
              '</tr>'
            );
          })
          .join('')
      : '<tr><td colspan="4"><div class="empty-state"><p class="empty-state-title">No matching projects</p><p class="empty-state-desc">Try clearing the search filter or create a new project.</p></div></td></tr>';

    const urgentTasksHtml = urgentTasks.length
      ? urgentTasks
          .map((t) => {
            const proj = getProjectById(t.projectId);
            const nextStatus = t.status === 'To-Do' ? 'In Progress' : 'Completed';
            return (
              '<div class="deadline-item">' +
              '<div class="deadline-info">' +
              '<div class="deadline-title">' + escapeHtml(t.title) + '</div>' +
              '<div class="inline-meta">' +
              '<span>' + escapeHtml(proj ? proj.title : 'General') + '</span>' +
              '<span aria-hidden="true">·</span>' +
              '<span>' + escapeHtml(t.assignee) + '</span>' +
              '<span aria-hidden="true">·</span>' +
              '<span class="mono">' + escapeHtml(formatDate(t.dueDate)) + '</span>' +
              '<span aria-hidden="true">·</span>' +
              '<span class="priority-text-' + t.priority.toLowerCase() + '">' + escapeHtml(t.priority) + '</span>' +
              '</div>' +
              '</div>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-action="advance-task" data-id="' +
              escapeHtml(t.id) +
              '" title="Move to ' + escapeHtml(nextStatus) + '">' +
              icon('check') +
              '<span>' + (t.status === 'To-Do' ? 'Start' : 'Complete') + '</span>' +
              '</button>' +
              '</div>'
            );
          })
          .join('')
      : '<div class="empty-state"><p class="empty-state-title">All caught up</p><p class="empty-state-desc">No pending tasks match your current view.</p></div>';

    return (
      '<section class="kpi-grid" aria-label="Key Performance Metrics">' +
      '<article class="kpi-card">' +
      '<div class="kpi-top"><span class="kpi-label">Active Projects</span><span class="kpi-icon blue">' + icon('folder') + '</span></div>' +
      '<div class="kpi-value tabular">' + m.activeProjects + '</div>' +
      '<div class="kpi-meta">' + m.inProgressProjects + ' in progress · ' + m.totalProjects + ' total</div>' +
      '</article>' +
      '<article class="kpi-card">' +
      '<div class="kpi-top"><span class="kpi-label">Total Clients</span><span class="kpi-icon">' + icon('users') + '</span></div>' +
      '<div class="kpi-value tabular">' + m.totalClients + '</div>' +
      '<div class="kpi-meta">' + m.activeClients + ' active retainers</div>' +
      '</article>' +
      '<article class="kpi-card">' +
      '<div class="kpi-top"><span class="kpi-label">Pending Tasks</span><span class="kpi-icon amber">' + icon('clock') + '</span></div>' +
      '<div class="kpi-value tabular">' + m.pendingTasks + '</div>' +
      '<div class="kpi-meta">' + m.highPriorityPending + ' high priority open</div>' +
      '</article>' +
      '<article class="kpi-card">' +
      '<div class="kpi-top"><span class="kpi-label">Total Revenue</span><span class="kpi-icon green">' + icon('dollar') + '</span></div>' +
      '<div class="kpi-value tabular">' + formatCurrency(m.paidRevenue) + '</div>' +
      '<div class="kpi-meta">Paid · ' + formatCurrency(m.pendingRevenue) + ' pending</div>' +
      '</article>' +
      '</section>' +
      '<section class="dashboard-split">' +
      '<div class="surface-card">' +
      '<div class="card-header">' +
      '<div><h2 class="card-title">Recent Projects</h2><p class="card-subtitle">Progress updates automatically as linked tasks complete</p></div>' +
      '<button type="button" class="card-link" data-nav="projects">View all</button>' +
      '</div>' +
      '<div class="table-scroll">' +
      '<table class="data-table">' +
      '<thead><tr><th>Project &amp; Client</th><th>Deadline</th><th>Status</th><th>Progress</th></tr></thead>' +
      '<tbody>' + projectRowsHtml + '</tbody>' +
      '</table>' +
      '</div>' +
      '</div>' +
      '<div class="surface-card">' +
      '<div class="card-header">' +
      '<div><h2 class="card-title">Upcoming Deadlines</h2><p class="card-subtitle">Open tasks sorted by due date</p></div>' +
      '<button type="button" class="card-link" data-nav="tasks">Tasks Board</button>' +
      '</div>' +
      '<div class="deadline-list">' + urgentTasksHtml + '</div>' +
      '</div>' +
      '</section>'
    );
  }

  /* --- 7B. Projects Management View --- */
  function renderProjectsHtml() {
    const statuses = ['All', ...PROJECT_STATUSES];
    const query = uiState.searchQuery.trim().toLowerCase();

    const filtered = data.projects.filter((p) => {
      if (uiState.projectStatusFilter !== 'All' && p.status !== uiState.projectStatusFilter) {
        return false;
      }
      if (!query) return true;
      const client = getClientById(p.clientId);
      const clientText = client ? client.name + ' ' + client.company : '';
      return (
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        clientText.toLowerCase().includes(query)
      );
    });

    const filterTabsHtml = statuses
      .map((st) => {
        const count =
          st === 'All' ? data.projects.length : data.projects.filter((p) => p.status === st).length;
        return (
          '<button type="button" class="seg-btn ' +
          (uiState.projectStatusFilter === st ? 'active' : '') +
          '" data-action="filter-project-status" data-status="' + escapeHtml(st) + '">' +
          escapeHtml(st) + ' (' + count + ')' +
          '</button>'
        );
      })
      .join('');

    const toolbarHtml =
      '<div class="section-toolbar">' +
      '<div class="segmented-control" role="tablist" aria-label="Filter projects by status">' +
      filterTabsHtml +
      '</div>' +
      '<div class="toolbar-group">' +
      '<div class="segmented-control" aria-label="Project layout mode">' +
      '<button type="button" class="seg-btn ' + (uiState.projectViewMode === 'grid' ? 'active' : '') + '" data-action="set-project-view" data-mode="grid">Cards</button>' +
      '<button type="button" class="seg-btn ' + (uiState.projectViewMode === 'table' ? 'active' : '') + '" data-action="set-project-view" data-mode="table">Table</button>' +
      '</div>' +
      '</div>' +
      '</div>';

    if (filtered.length === 0) {
      return (
        toolbarHtml +
        '<div class="surface-card"><div class="empty-state">' +
        '<p class="empty-state-title">No projects found</p>' +
        '<p class="empty-state-desc">Adjust your status filter or create a new project to begin tracking deliverables.</p>' +
        '<button type="button" class="btn btn-primary" data-action="open-project-modal">Create Project</button>' +
        '</div></div>'
      );
    }

    if (uiState.projectViewMode === 'table') {
      const rows = filtered
        .map((p) => {
          const client = getClientById(p.clientId);
          const prog = getProjectProgress(p.id);
          return (
            '<tr class="clickable-row" data-action="open-project-detail" data-id="' + escapeHtml(p.id) + '">' +
            '<td><span class="row-primary-text">' + escapeHtml(p.title) + '</span></td>' +
            '<td>' + escapeHtml(client ? client.company : 'Unassigned') + '</td>' +
            '<td class="mono">' + escapeHtml(formatDate(p.deadline)) + '</td>' +
            '<td class="text-right mono">' + formatCurrency(p.budget) + '</td>' +
            '<td><span class="status-tag ' + statusClass(p.status) + '">' + escapeHtml(p.status) + '</span></td>' +
            '<td><div class="progress-wrap"><div class="progress-track"><div class="progress-fill ' +
            (prog.percent === 100 ? 'complete' : '') +
            '" style="width:' + prog.percent + '%"></div></div><span class="progress-pct">' + prog.percent + '%</span></div></td>' +
            '<td class="text-right" data-stop-row="true">' +
            '<div class="card-actions-inline">' +
            '<button type="button" class="icon-btn" data-action="edit-project" data-id="' + escapeHtml(p.id) + '" aria-label="Edit project">' + icon('edit') + '</button>' +
            '<button type="button" class="icon-btn danger" data-action="delete-project" data-id="' + escapeHtml(p.id) + '" aria-label="Delete project">' + icon('trash') + '</button>' +
            '</div>' +
            '</td>' +
            '</tr>'
          );
        })
        .join('');

      return (
        toolbarHtml +
        '<div class="surface-card"><div class="table-scroll"><table class="data-table">' +
        '<thead><tr><th>Project</th><th>Client</th><th>Deadline</th><th class="text-right">Budget</th><th>Status</th><th>Progress</th><th class="text-right">Actions</th></tr></thead>' +
        '<tbody>' + rows + '</tbody></table></div></div>'
      );
    }

    const cardsHtml = filtered
      .map((p) => {
        const client = getClientById(p.clientId);
        const prog = getProjectProgress(p.id);
        return (
          '<article class="project-card" data-action="open-project-detail" data-id="' + escapeHtml(p.id) + '">' +
          '<div class="project-card-top">' +
          '<div>' +
          '<h3 class="project-card-title">' + escapeHtml(p.title) + '</h3>' +
          '<div class="inline-meta" style="margin-top:4px">' +
          '<span>' + escapeHtml(client ? client.company : 'Unassigned') + '</span>' +
          '<span aria-hidden="true">·</span>' +
          '<span class="mono">' + formatCurrency(p.budget) + '</span>' +
          '</div>' +
          '</div>' +
          '<span class="status-tag ' + statusClass(p.status) + '">' + escapeHtml(p.status) + '</span>' +
          '</div>' +
          '<p class="project-card-desc">' + escapeHtml(p.description || 'No description provided.') + '</p>' +
          '<div class="progress-wrap">' +
          '<div class="progress-track"><div class="progress-fill ' +
          (prog.percent === 100 ? 'complete' : '') +
          '" style="width:' + prog.percent + '%"></div></div>' +
          '<span class="progress-pct">' + prog.percent + '%</span>' +
          '</div>' +
          '<div class="project-card-footer">' +
          '<span>Due ' + escapeHtml(formatDate(p.deadline)) + ' · ' + prog.completed + '/' + prog.total + ' tasks</span>' +
          '<div class="card-actions-inline" data-stop-row="true">' +
          '<button type="button" class="icon-btn" data-action="edit-project" data-id="' + escapeHtml(p.id) + '" aria-label="Edit project">' + icon('edit') + '</button>' +
          '<button type="button" class="icon-btn danger" data-action="delete-project" data-id="' + escapeHtml(p.id) + '" aria-label="Delete project">' + icon('trash') + '</button>' +
          '</div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    return toolbarHtml + '<section class="cards-grid">' + cardsHtml + '</section>';
  }

  /* --- 7C. Clients Directory View --- */
  function renderClientsHtml() {
    const query = uiState.searchQuery.trim().toLowerCase();
    const filtered = data.clients.filter((c) => {
      if (!query) return true;
      return (
        c.name.toLowerCase().includes(query) ||
        c.company.toLowerCase().includes(query) ||
        c.email.toLowerCase().includes(query)
      );
    });

    const toolbar =
      '<div class="section-toolbar">' +
      '<div><p class="card-subtitle">' + filtered.length + ' client profiles · Project counts and billed totals update automatically</p></div>' +
      '<button type="button" class="btn btn-primary" data-action="open-client-modal">' + icon('plus') + '<span>Add Client</span></button>' +
      '</div>';

    if (filtered.length === 0) {
      return (
        toolbar +
        '<div class="surface-card"><div class="empty-state">' +
        '<p class="empty-state-title">No clients match your search</p>' +
        '<p class="empty-state-desc">Add a new client contact to start linking projects and invoices.</p>' +
        '<button type="button" class="btn btn-primary" data-action="open-client-modal">Add Client</button>' +
        '</div></div>'
      );
    }

    const cards = filtered
      .map((c) => {
        const stats = getClientStats(c.id);
        return (
          '<article class="client-card">' +
          '<div class="client-header">' +
          '<div class="client-identity">' +
          '<span class="avatar-initials" aria-hidden="true">' + escapeHtml(getInitials(c.name)) + '</span>' +
          '<div style="min-width:0">' +
          '<h3 class="project-card-title">' + escapeHtml(c.name) + '</h3>' +
          '<p class="row-secondary-text">' + escapeHtml(c.company) + '</p>' +
          '</div>' +
          '</div>' +
          '<span class="status-tag ' + statusClass(c.status) + '">' + escapeHtml(c.status) + '</span>' +
          '</div>' +
          '<div class="client-contact-list">' +
          '<div class="inline-meta">' + icon('mail') + '<span>' + escapeHtml(c.email) + '</span></div>' +
          '<div class="inline-meta">' + icon('phone') + '<span class="mono">' + escapeHtml(c.phone) + '</span></div>' +
          '</div>' +
          '<div class="client-metrics-row">' +
          '<div>' +
          '<div class="metric-block-label">Active Projects</div>' +
          '<div class="metric-block-value tabular">' + stats.activeProjects + ' <span class="text-muted" style="font-size:12px;font-weight:500">/ ' + stats.totalProjects + ' total</span></div>' +
          '</div>' +
          '<div>' +
          '<div class="metric-block-label">Total Billed</div>' +
          '<div class="metric-block-value tabular">' + formatCurrency(stats.totalBilled) + '</div>' +
          '</div>' +
          '</div>' +
          '<div class="project-card-footer">' +
          '<span class="text-muted">Client Profile</span>' +
          '<div class="card-actions-inline">' +
          '<button type="button" class="icon-btn" data-action="edit-client" data-id="' + escapeHtml(c.id) + '" aria-label="Edit client">' + icon('edit') + '</button>' +
          '<button type="button" class="icon-btn danger" data-action="delete-client" data-id="' + escapeHtml(c.id) + '" aria-label="Delete client">' + icon('trash') + '</button>' +
          '</div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    return toolbar + '<section class="cards-grid">' + cards + '</section>';
  }

  /* --- 7D. Tasks & Team Collaboration View (Kanban + List) --- */
  function renderTasksHtml() {
    const query = uiState.searchQuery.trim().toLowerCase();

    const filteredTasks = data.tasks.filter((t) => {
      if (uiState.taskProjectFilter !== 'All' && t.projectId !== uiState.taskProjectFilter) {
        return false;
      }
      if (uiState.taskAssigneeFilter !== 'All' && t.assignee !== uiState.taskAssigneeFilter) {
        return false;
      }
      if (!query) return true;
      const proj = getProjectById(t.projectId);
      return (
        t.title.toLowerCase().includes(query) ||
        t.assignee.toLowerCase().includes(query) ||
        (proj && proj.title.toLowerCase().includes(query))
      );
    });

    const projectOptions =
      '<option value="All">All Projects</option>' +
      data.projects
        .map(
          (p) =>
            '<option value="' + escapeHtml(p.id) + '"' +
            (uiState.taskProjectFilter === p.id ? ' selected' : '') +
            '>' + escapeHtml(p.title) + '</option>'
        )
        .join('');

    const assigneeOptions =
      '<option value="All">All Members</option>' +
      TEAM_MEMBERS.map(
        (m) =>
          '<option value="' + escapeHtml(m) + '"' +
          (uiState.taskAssigneeFilter === m ? ' selected' : '') +
          '>' + escapeHtml(m) + '</option>'
      ).join('');

    const toolbar =
      '<div class="section-toolbar">' +
      '<div class="toolbar-group">' +
      '<div class="segmented-control" aria-label="Task view mode">' +
      '<button type="button" class="seg-btn ' + (uiState.taskViewMode === 'kanban' ? 'active' : '') + '" data-action="set-task-view" data-mode="kanban">Kanban Board</button>' +
      '<button type="button" class="seg-btn ' + (uiState.taskViewMode === 'list' ? 'active' : '') + '" data-action="set-task-view" data-mode="list">List View</button>' +
      '</div>' +
      '<select class="filter-select" id="taskProjectFilterSelect" aria-label="Filter by project">' + projectOptions + '</select>' +
      '<select class="filter-select" id="taskAssigneeFilterSelect" aria-label="Filter by team member">' + assigneeOptions + '</select>' +
      '</div>' +
      '<button type="button" class="btn btn-primary" data-action="open-task-modal">' + icon('plus') + '<span>New Task</span></button>' +
      '</div>';

    if (uiState.taskViewMode === 'list') {
      if (filteredTasks.length === 0) {
        return (
          toolbar +
          '<div class="surface-card"><div class="empty-state">' +
          '<p class="empty-state-title">No tasks match your filters</p>' +
          '<p class="empty-state-desc">Create a new task or reset your project and assignee filters.</p>' +
          '<button type="button" class="btn btn-primary" data-action="open-task-modal">New Task</button>' +
          '</div></div>'
        );
      }

      const rows = filteredTasks
        .map((t) => {
          const proj = getProjectById(t.projectId);
          const nextLabel =
            t.status === 'To-Do'
              ? 'Start'
              : t.status === 'In Progress'
                ? 'Complete'
                : 'Reopen';
          return (
            '<tr>' +
            '<td><span class="row-primary-text">' + escapeHtml(t.title) + '</span>' +
            '<span class="row-secondary-text">' + escapeHtml(proj ? proj.title : 'Unlinked Project') + '</span></td>' +
            '<td><span class="assignee-chip"><span class="assignee-avatar-sm">' + escapeHtml(getInitials(t.assignee)) + '</span>' + escapeHtml(t.assignee) + '</span></td>' +
            '<td><span class="status-tag ' + statusClass(t.priority) + '">' + escapeHtml(t.priority) + '</span></td>' +
            '<td class="mono">' + escapeHtml(formatDate(t.dueDate)) + '</td>' +
            '<td><span class="status-tag ' + statusClass(t.status) + '">' + escapeHtml(t.status) + '</span></td>' +
            '<td class="text-right">' +
            '<div class="card-actions-inline">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="cycle-task-status" data-id="' + escapeHtml(t.id) + '">' + nextLabel + '</button>' +
            '<button type="button" class="icon-btn" data-action="edit-task" data-id="' + escapeHtml(t.id) + '" aria-label="Edit task">' + icon('edit') + '</button>' +
            '<button type="button" class="icon-btn danger" data-action="delete-task" data-id="' + escapeHtml(t.id) + '" aria-label="Delete task">' + icon('trash') + '</button>' +
            '</div>' +
            '</td>' +
            '</tr>'
          );
        })
        .join('');

      return (
        toolbar +
        '<div class="surface-card"><div class="table-scroll"><table class="data-table">' +
        '<thead><tr><th>Task &amp; Project</th><th>Assignee</th><th>Priority</th><th>Due Date</th><th>Status</th><th class="text-right">Actions</th></tr></thead>' +
        '<tbody>' + rows + '</tbody></table></div></div>'
      );
    }

    // 3-Column Kanban Board
    const columnsHtml = TASK_STATUSES.map((colStatus) => {
      const colTasks = filteredTasks.filter((t) => t.status === colStatus);
      const cardsHtml = colTasks.length
        ? colTasks
            .map((t) => {
              const proj = getProjectById(t.projectId);
              const nextBtnText =
                t.status === 'To-Do'
                  ? 'Start'
                  : t.status === 'In Progress'
                    ? 'Complete'
                    : 'Reopen';
              return (
                '<article class="task-card" draggable="true" data-task-id="' + escapeHtml(t.id) + '">' +
                '<div class="task-card-top">' +
                '<span class="status-tag ' + statusClass(t.priority) + '">' + escapeHtml(t.priority) + '</span>' +
                '<div class="card-actions-inline">' +
                '<button type="button" class="icon-btn" data-action="edit-task" data-id="' + escapeHtml(t.id) + '" aria-label="Edit task">' + icon('edit') + '</button>' +
                '<button type="button" class="icon-btn danger" data-action="delete-task" data-id="' + escapeHtml(t.id) + '" aria-label="Delete task">' + icon('trash') + '</button>' +
                '</div>' +
                '</div>' +
                '<h3 class="task-card-title">' + escapeHtml(t.title) + '</h3>' +
                '<div class="inline-meta">' +
                '<span>' + escapeHtml(proj ? proj.title : 'General') + '</span>' +
                '<span aria-hidden="true">·</span>' +
                '<span class="mono">' + escapeHtml(formatDate(t.dueDate)) + '</span>' +
                '</div>' +
                '<div class="task-card-footer">' +
                '<span class="assignee-chip"><span class="assignee-avatar-sm">' + escapeHtml(getInitials(t.assignee)) + '</span>' + escapeHtml(t.assignee) + '</span>' +
                '<button type="button" class="btn btn-secondary btn-sm" data-action="cycle-task-status" data-id="' + escapeHtml(t.id) + '">' +
                nextBtnText + ' ' + icon('arrowRight') +
                '</button>' +
                '</div>' +
                '</article>'
              );
            })
            .join('')
        : '<div class="empty-state" style="padding:24px 12px"><p class="empty-state-desc">No tasks in ' + escapeHtml(colStatus) + '</p></div>';

      return (
        '<div class="kanban-column" data-kanban-status="' + escapeHtml(colStatus) + '">' +
        '<div class="kanban-col-header">' +
        '<span class="kanban-col-title">' + escapeHtml(colStatus) + '</span>' +
        '<span class="kanban-col-count">' + colTasks.length + '</span>' +
        '</div>' +
        '<div class="kanban-list">' + cardsHtml + '</div>' +
        '</div>'
      );
    }).join('');

    return toolbar + '<section class="kanban-board">' + columnsHtml + '</section>';
  }

  /* --- 7E. Billing & Invoices View --- */
  function renderBillingHtml() {
    const query = uiState.searchQuery.trim().toLowerCase();

    const totalInvoiced = data.invoices.reduce((sum, i) => sum + (Number(i.amount) || 0), 0);
    const totalPaid = data.invoices
      .filter((i) => i.status === 'Paid')
      .reduce((sum, i) => sum + (Number(i.amount) || 0), 0);
    const totalUnpaid = totalInvoiced - totalPaid;

    const filtered = data.invoices.filter((inv) => {
      if (uiState.billingFilter !== 'All' && inv.status !== uiState.billingFilter) {
        return false;
      }
      if (!query) return true;
      const proj = getProjectById(inv.projectId);
      const client = getClientById(inv.clientId);
      return (
        inv.invoiceNumber.toLowerCase().includes(query) ||
        (proj && proj.title.toLowerCase().includes(query)) ||
        (client && (client.name + ' ' + client.company).toLowerCase().includes(query))
      );
    });

    const summaryStrip =
      '<section class="billing-summary-grid">' +
      '<article class="kpi-card"><div class="kpi-top"><span class="kpi-label">Total Invoiced</span><span class="kpi-icon">' + icon('dollar') + '</span></div><div class="kpi-value tabular">' + formatCurrency(totalInvoiced) + '</div><div class="kpi-meta">' + data.invoices.length + ' total invoices</div></article>' +
      '<article class="kpi-card"><div class="kpi-top"><span class="kpi-label">Paid Revenue</span><span class="kpi-icon green">' + icon('check') + '</span></div><div class="kpi-value tabular">' + formatCurrency(totalPaid) + '</div><div class="kpi-meta">' + data.invoices.filter((i) => i.status === 'Paid').length + ' settled invoices</div></article>' +
      '<article class="kpi-card"><div class="kpi-top"><span class="kpi-label">Pending Collection</span><span class="kpi-icon amber">' + icon('clock') + '</span></div><div class="kpi-value tabular">' + formatCurrency(totalUnpaid) + '</div><div class="kpi-meta">' + data.invoices.filter((i) => i.status === 'Unpaid').length + ' awaiting payment</div></article>' +
      '</section>';

    const filterButtons = ['All', 'Paid', 'Unpaid']
      .map(
        (st) =>
          '<button type="button" class="seg-btn ' + (uiState.billingFilter === st ? 'active' : '') + '" data-action="filter-billing-status" data-status="' + st + '">' + st + '</button>'
      )
      .join('');

    const toolbar =
      '<div class="section-toolbar">' +
      '<div class="segmented-control" role="tablist" aria-label="Filter invoices">' + filterButtons + '</div>' +
      '<button type="button" class="btn btn-primary" data-action="open-invoice-modal">' + icon('plus') + '<span>Create Invoice</span></button>' +
      '</div>';

    if (filtered.length === 0) {
      return (
        summaryStrip +
        toolbar +
        '<div class="surface-card"><div class="empty-state">' +
        '<p class="empty-state-title">No invoices found</p>' +
        '<p class="empty-state-desc">Create an invoice linked to a project and client to track payments.</p>' +
        '<button type="button" class="btn btn-primary" data-action="open-invoice-modal">Create Invoice</button>' +
        '</div></div>'
      );
    }

    const rows = filtered
      .map((inv) => {
        const proj = getProjectById(inv.projectId);
        const client = getClientById(inv.clientId);
        const actionBtn =
          inv.status === 'Unpaid'
            ? '<button type="button" class="btn btn-success-outline btn-sm" data-action="mark-invoice-paid" data-id="' + escapeHtml(inv.id) + '">' + icon('check') + '<span>Mark Paid</span></button>'
            : '<button type="button" class="btn btn-secondary btn-sm" data-action="toggle-invoice-unpaid" data-id="' + escapeHtml(inv.id) + '">Set Unpaid</button>';

        return (
          '<tr>' +
          '<td class="mono" style="font-weight:600">' + escapeHtml(inv.invoiceNumber) + '</td>' +
          '<td><span class="row-primary-text">' + escapeHtml(proj ? proj.title : 'General Retainer') + '</span>' +
          '<span class="row-secondary-text">' + escapeHtml(client ? client.company : 'Unknown Client') + '</span></td>' +
          '<td class="mono">' + escapeHtml(formatDate(inv.issueDate)) + '</td>' +
          '<td class="mono">' + escapeHtml(formatDate(inv.dueDate)) + '</td>' +
          '<td class="text-right mono" style="font-weight:600">' + formatCurrency(inv.amount) + '</td>' +
          '<td><span class="status-tag ' + statusClass(inv.status) + '">' + escapeHtml(inv.status) + '</span></td>' +
          '<td class="text-right">' +
          '<div class="card-actions-inline">' +
          actionBtn +
          '<button type="button" class="icon-btn" data-action="edit-invoice" data-id="' + escapeHtml(inv.id) + '" aria-label="Edit invoice">' + icon('edit') + '</button>' +
          '<button type="button" class="icon-btn danger" data-action="delete-invoice" data-id="' + escapeHtml(inv.id) + '" aria-label="Delete invoice">' + icon('trash') + '</button>' +
          '</div>' +
          '</td>' +
          '</tr>'
        );
      })
      .join('');

    return (
      summaryStrip +
      toolbar +
      '<div class="surface-card"><div class="table-scroll"><table class="data-table">' +
      '<thead><tr><th>Invoice #</th><th>Project &amp; Client</th><th>Issue Date</th><th>Due Date</th><th class="text-right">Amount</th><th>Status</th><th class="text-right">Actions</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div></div>'
    );
  }

  /* ========================================================================
     8. GLOBAL REAL-TIME SEARCH DROPDOWN
     ======================================================================== */

  function updateClearSearchBtn() {
    const btn = document.getElementById('clearSearchBtn');
    if (!btn) return;
    btn.classList.toggle('hidden', !uiState.searchQuery.trim());
  }

  function renderSearchDropdown() {
    const dropdown = document.getElementById('globalSearchResults');
    if (!dropdown) return;
    const q = uiState.searchQuery.trim().toLowerCase();
    if (!q) {
      dropdown.classList.add('hidden');
      dropdown.innerHTML = '';
      return;
    }

    const matchedProjects = data.projects.filter((p) => p.title.toLowerCase().includes(q)).slice(0, 4);
    const matchedClients = data.clients
      .filter((c) => c.name.toLowerCase().includes(q) || c.company.toLowerCase().includes(q))
      .slice(0, 4);
    const matchedTasks = data.tasks.filter((t) => t.title.toLowerCase().includes(q)).slice(0, 4);

    if (!matchedProjects.length && !matchedClients.length && !matchedTasks.length) {
      dropdown.innerHTML = '<div class="search-empty">No matching projects, clients, or tasks found.</div>';
      dropdown.classList.remove('hidden');
      return;
    }

    let html = '';
    if (matchedProjects.length) {
      html += '<div class="search-group-label">Projects</div>';
      html += matchedProjects
        .map(
          (p) =>
            '<button type="button" class="search-result-item" data-search-type="project" data-id="' + escapeHtml(p.id) + '">' +
            '<span class="search-result-title">' + escapeHtml(p.title) + '</span>' +
            '<span class="search-result-meta">' + escapeHtml(p.status) + '</span>' +
            '</button>'
        )
        .join('');
    }
    if (matchedClients.length) {
      html += '<div class="search-group-label">Clients</div>';
      html += matchedClients
        .map(
          (c) =>
            '<button type="button" class="search-result-item" data-search-type="client" data-id="' + escapeHtml(c.id) + '">' +
            '<span class="search-result-title">' + escapeHtml(c.name) + ' · ' + escapeHtml(c.company) + '</span>' +
            '<span class="search-result-meta">' + escapeHtml(c.status) + '</span>' +
            '</button>'
        )
        .join('');
    }
    if (matchedTasks.length) {
      html += '<div class="search-group-label">Tasks</div>';
      html += matchedTasks
        .map(
          (t) =>
            '<button type="button" class="search-result-item" data-search-type="task" data-id="' + escapeHtml(t.id) + '">' +
            '<span class="search-result-title">' + escapeHtml(t.title) + '</span>' +
            '<span class="search-result-meta">' + escapeHtml(t.assignee) + ' · ' + escapeHtml(t.status) + '</span>' +
            '</button>'
        )
        .join('');
    }

    dropdown.innerHTML = html;
    dropdown.classList.remove('hidden');
  }

  /* ========================================================================
     9. MODAL SYSTEM & CRUD HANDLERS
     ======================================================================== */

  function openModal({ title, subtitle = '', bodyHtml = '', large = false }) {
    const overlay = document.getElementById('modalOverlay');
    const dialog = document.getElementById('modalDialog');
    const titleEl = document.getElementById('modalTitle');
    const subtitleEl = document.getElementById('modalSubtitle');
    const bodyEl = document.getElementById('modalBody');

    dialog.classList.toggle('modal-lg', Boolean(large));
    titleEl.textContent = title;
    if (subtitle) {
      subtitleEl.textContent = subtitle;
      subtitleEl.classList.remove('hidden');
    } else {
      subtitleEl.textContent = '';
      subtitleEl.classList.add('hidden');
    }

    bodyEl.innerHTML = bodyHtml;
    overlay.classList.remove('hidden');
  }

  function closeModal() {
    uiState.activeProjectDetailId = null;
    const overlay = document.getElementById('modalOverlay');
    overlay.classList.add('hidden');
    document.getElementById('modalBody').innerHTML = '';
  }

  /**
   * Custom confirmation dialog (replaces browser window.confirm for clean UI & iframe safety).
   */
  function openConfirmModal({ title, message, confirmLabel = 'Delete', onConfirm }) {
    openModal({
      title,
      bodyHtml:
        '<p style="color:var(--text-secondary);line-height:1.55">' + escapeHtml(message) + '</p>' +
        '<div class="modal-footer">' +
        '<button type="button" class="btn btn-secondary" id="confirmCancelBtn">Cancel</button>' +
        '<button type="button" class="btn btn-danger" id="confirmAcceptBtn">' + escapeHtml(confirmLabel) + '</button>' +
        '</div>',
    });

    document.getElementById('confirmCancelBtn').addEventListener('click', closeModal);
    document.getElementById('confirmAcceptBtn').addEventListener('click', () => {
      closeModal();
      onConfirm();
    });
  }

  /* --- 9A. Project Add / Edit Modal --- */
  function openProjectFormModal(projectId = null) {
    uiState.activeProjectDetailId = null;
    const existing = projectId ? getProjectById(projectId) : null;

    if (data.clients.length === 0) {
      showToast('Please add at least one client before creating a project.', 'info');
      navigateTo('clients');
      openClientFormModal();
      return;
    }

    const clientOptions = data.clients
      .map(
        (c) =>
          '<option value="' + escapeHtml(c.id) + '"' +
          (existing && existing.clientId === c.id ? ' selected' : '') +
          '>' + escapeHtml(c.company + ' (' + c.name + ')') + '</option>'
      )
      .join('');

    const statusOptions = PROJECT_STATUSES.map(
      (st) =>
        '<option value="' + escapeHtml(st) + '"' +
        ((existing ? existing.status : 'In Progress') === st ? ' selected' : '') +
        '>' + escapeHtml(st) + '</option>'
    ).join('');

    const today = new Date().toISOString().slice(0, 10);

    openModal({
      title: existing ? 'Edit Project' : 'New Project',
      subtitle: existing ? 'Update scope, timeline, or status' : 'Create a project linked to an agency client',
      bodyHtml:
        '<form id="projectForm" class="form-grid">' +
        '<div class="form-field full">' +
        '<label class="form-label" for="projTitle">Project Title</label>' +
        '<input class="form-control" id="projTitle" type="text" required placeholder="e.g., Customer Billing Portal" value="' + escapeHtml(existing ? existing.title : '') + '" />' +
        '</div>' +
        '<div class="form-field">' +
        '<label class="form-label" for="projClient">Client</label>' +
        '<select class="form-control" id="projClient" required>' + clientOptions + '</select>' +
        '</div>' +
        '<div class="form-field">' +
        '<label class="form-label" for="projStatus">Status</label>' +
        '<select class="form-control" id="projStatus" required>' + statusOptions + '</select>' +
        '</div>' +
        '<div class="form-field">' +
        '<label class="form-label" for="projStart">Start Date</label>' +
        '<input class="form-control" id="projStart" type="date" required value="' + escapeHtml(existing ? existing.startDate : today) + '" />' +
        '</div>' +
        '<div class="form-field">' +
        '<label class="form-label" for="projDeadline">Deadline</label>' +
        '<input class="form-control" id="projDeadline" type="date" required value="' + escapeHtml(existing ? existing.deadline : today) + '" />' +
        '</div>' +
        '<div class="form-field full">' +
        '<label class="form-label" for="projBudget">Total Budget ($)</label>' +
        '<input class="form-control" id="projBudget" type="number" min="0" step="100" required placeholder="10000" value="' + escapeHtml(existing ? existing.budget : '') + '" />' +
        '</div>' +
        '<div class="form-field full">' +
        '<label class="form-label" for="projDesc">Description</label>' +
        '<textarea class="form-control" id="projDesc" placeholder="Key deliverables and project scope...">' + escapeHtml(existing ? existing.description : '') + '</textarea>' +
        '</div>' +
        '<div class="modal-footer form-field full" style="flex-direction:row">' +
        '<button type="button" class="btn btn-secondary" id="projCancelBtn">Cancel</button>' +
        '<button type="submit" class="btn btn-primary">' + (existing ? 'Save Changes' : 'Create Project') + '</button>' +
        '</div>' +
        '</form>',
    });

    document.getElementById('projCancelBtn').addEventListener('click', closeModal);
    document.getElementById('projectForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        title: document.getElementById('projTitle').value.trim(),
        clientId: document.getElementById('projClient').value,
        status: document.getElementById('projStatus').value,
        startDate: document.getElementById('projStart').value,
        deadline: document.getElementById('projDeadline').value,
        budget: Number(document.getElementById('projBudget').value) || 0,
        description: document.getElementById('projDesc').value.trim(),
      };

      if (!payload.title) return;

      if (existing) {
        Object.assign(existing, payload);
        showToast('Project updated successfully!');
      } else {
        data.projects.unshift({
          id: generateId('prj'),
          ...payload,
          notes: [],
        });
        showToast('Project created successfully!');
      }
      saveData();
      closeModal();
      renderApp();
    });
  }

  /* --- 9B. Project Detail Modal (Info, Tasks, Auto-Progress & Notes) --- */
  function openProjectDetailModal(projectId) {
    const project = getProjectById(projectId);
    if (!project) return;
    uiState.activeProjectDetailId = projectId;
    const client = getClientById(project.clientId);

    openModal({
      title: project.title,
      subtitle: (client ? client.company + ' (' + client.name + ')' : 'Unassigned Client') + ' · ' + project.status,
      large: true,
      bodyHtml: '',
    });

    renderProjectDetailModalBody(projectId);
  }

  function renderProjectDetailModalBody(projectId) {
    const project = getProjectById(projectId);
    if (!project) return;
    const prog = getProjectProgress(projectId);
    const projectTasks = getProjectTasks(projectId);
    const notes = Array.isArray(project.notes) ? project.notes : [];

    const tasksListHtml = projectTasks.length
      ? projectTasks
          .map(
            (t) =>
              '<div class="detail-task-row">' +
              '<div style="min-width:0">' +
              '<div style="font-weight:600;font-size:13.5px;' +
              (t.status === 'Completed' ? 'text-decoration:line-through;color:var(--text-muted)' : '') +
              '">' + escapeHtml(t.title) + '</div>' +
              '<div class="inline-meta">' +
              '<span>' + escapeHtml(t.assignee) + '</span>' +
              '<span aria-hidden="true">·</span>' +
              '<span>' + escapeHtml(t.priority) + '</span>' +
              '<span aria-hidden="true">·</span>' +
              '<span class="mono">' + escapeHtml(formatDate(t.dueDate)) + '</span>' +
              '</div>' +
              '</div>' +
              '<div class="card-actions-inline">' +
              '<span class="status-tag ' + statusClass(t.status) + '">' + escapeHtml(t.status) + '</span>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-detail-cycle-task="' + escapeHtml(t.id) + '">' +
              (t.status === 'Completed' ? 'Reopen' : 'Complete') +
              '</button>' +
              '</div>' +
              '</div>'
          )
          .join('')
      : '<p class="text-muted" style="font-size:13px">No tasks assigned to this project yet.</p>';

    const notesHtml = notes.length
      ? notes
          .map(
            (n) =>
              '<div class="note-item">' +
              '<div class="note-item-top">' +
              '<span><strong>' + escapeHtml(n.author) + '</strong> · <span class="mono">' + escapeHtml(formatDate(n.createdAt)) + '</span></span>' +
              '<button type="button" class="icon-btn danger" style="width:28px;height:28px" data-delete-note="' + escapeHtml(n.id) + '" aria-label="Delete note">' + icon('trash') + '</button>' +
              '</div>' +
              '<p class="note-text">' + escapeHtml(n.text) + '</p>' +
              '</div>'
          )
          .join('')
      : '<p class="text-muted" style="font-size:13px">No project notes yet. Add an update below.</p>';

    const bodyEl = document.getElementById('modalBody');
    bodyEl.innerHTML =
      '<div class="detail-stats-grid">' +
      '<div><div class="metric-block-label">Start Date</div><div class="mono" style="font-weight:600;margin-top:2px">' + escapeHtml(formatDate(project.startDate)) + '</div></div>' +
      '<div><div class="metric-block-label">Deadline</div><div class="mono" style="font-weight:600;margin-top:2px">' + escapeHtml(formatDate(project.deadline)) + '</div></div>' +
      '<div><div class="metric-block-label">Budget</div><div class="mono" style="font-weight:600;margin-top:2px">' + formatCurrency(project.budget) + '</div></div>' +
      '<div><div class="metric-block-label">Completion</div><div class="mono" style="font-weight:700;margin-top:2px;color:var(--accent-primary)">' + prog.percent + '% (' + prog.completed + '/' + prog.total + ')</div></div>' +
      '</div>' +
      '<div class="progress-wrap"><div class="progress-track"><div class="progress-fill ' +
      (prog.percent === 100 ? 'complete' : '') +
      '" style="width:' + prog.percent + '%"></div></div><span class="progress-pct">' + prog.percent + '%</span></div>' +
      '<p style="font-size:14px;color:var(--text-secondary);line-height:1.6">' + escapeHtml(project.description || 'No description added.') + '</p>' +
      '<div class="detail-section">' +
      '<div class="detail-section-header">' +
      '<h3 class="detail-section-title">Assigned Tasks (' + projectTasks.length + ')</h3>' +
      '<button type="button" class="btn btn-secondary btn-sm" id="detailAddTaskBtn">' + icon('plus') + '<span>Add Task</span></button>' +
      '</div>' +
      tasksListHtml +
      '</div>' +
      '<div class="detail-section">' +
      '<div class="detail-section-header"><h3 class="detail-section-title">Project Notes &amp; Updates (' + notes.length + ')</h3></div>' +
      notesHtml +
      '<form id="projectNoteForm" class="note-form-row">' +
      '<input type="text" class="form-control" id="projectNoteInput" required placeholder="Add a milestone note or client comment..." />' +
      '<button type="submit" class="btn btn-primary">Post Note</button>' +
      '</form>' +
      '</div>' +
      '<div class="modal-footer">' +
      '<button type="button" class="btn btn-secondary" id="detailEditProjectBtn">' + icon('edit') + '<span>Edit Project</span></button>' +
      '<button type="button" class="btn btn-primary" id="detailCloseBtn">Done</button>' +
      '</div>';

    // Bind detail modal interactions
    document.getElementById('detailCloseBtn').addEventListener('click', closeModal);
    document.getElementById('detailEditProjectBtn').addEventListener('click', () => {
      openProjectFormModal(projectId);
    });
    document.getElementById('detailAddTaskBtn').addEventListener('click', () => {
      openTaskFormModal(null, projectId);
    });

    bodyEl.querySelectorAll('[data-detail-cycle-task]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const task = data.tasks.find((t) => t.id === btn.dataset.detailCycleTask);
        if (!task) return;
        task.status = task.status === 'Completed' ? 'In Progress' : 'Completed';
        saveData();
        showToast('Task marked as ' + task.status + '.');
        renderApp();
      });
    });

    bodyEl.querySelectorAll('[data-delete-note]').forEach((btn) => {
      btn.addEventListener('click', () => {
        project.notes = (project.notes || []).filter((n) => n.id !== btn.dataset.deleteNote);
        saveData();
        showToast('Note removed.', 'info');
        renderProjectDetailModalBody(projectId);
      });
    });

    document.getElementById('projectNoteForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('projectNoteInput');
      const text = input.value.trim();
      if (!text) return;
      if (!Array.isArray(project.notes)) project.notes = [];
      project.notes.unshift({
        id: generateId('note'),
        author: 'Team Lead',
        createdAt: new Date().toISOString().slice(0, 10),
        text,
      });
      saveData();
      showToast('Project note added.');
      renderProjectDetailModalBody(projectId);
    });
  }

  /* --- 9C. Client Add / Edit Modal --- */
  function openClientFormModal(clientId = null) {
    uiState.activeProjectDetailId = null;
    const existing = clientId ? getClientById(clientId) : null;

    const statusOptions = CLIENT_STATUSES.map(
      (st) =>
        '<option value="' + escapeHtml(st) + '"' +
        ((existing ? existing.status : 'Active') === st ? ' selected' : '') +
        '>' + escapeHtml(st) + '</option>'
    ).join('');

    openModal({
      title: existing ? 'Edit Client' : 'Add Client',
      subtitle: 'Manage client contact profile and account status',
      bodyHtml:
        '<form id="clientForm" class="form-grid">' +
        '<div class="form-field">' +
        '<label class="form-label" for="cliName">Client Name</label>' +
        '<input class="form-control" id="cliName" type="text" required placeholder="e.g., Ayesha Siddiqui" value="' + escapeHtml(existing ? existing.name : '') + '" />' +
        '</div>' +
        '<div class="form-field">' +
        '<label class="form-label" for="cliCompany">Company Name</label>' +
        '<input class="form-control" id="cliCompany" type="text" required placeholder="e.g., Northstar Logistics" value="' + escapeHtml(existing ? existing.company : '') + '" />' +
        '</div>' +
        '<div class="form-field">' +
        '<label class="form-label" for="cliEmail">Email Address</label>' +
        '<input class="form-control" id="cliEmail" type="email" required placeholder="name@company.com" value="' + escapeHtml(existing ? existing.email : '') + '" />' +
        '</div>' +
        '<div class="form-field">' +
        '<label class="form-label" for="cliPhone">Phone Number</label>' +
        '<input class="form-control" id="cliPhone" type="text" required placeholder="+92 300 0000000" value="' + escapeHtml(existing ? existing.phone : '') + '" />' +
        '</div>' +
        '<div class="form-field full">' +
        '<label class="form-label" for="cliStatus">Status</label>' +
        '<select class="form-control" id="cliStatus">' + statusOptions + '</select>' +
        '</div>' +
        '<div class="modal-footer form-field full" style="flex-direction:row">' +
        '<button type="button" class="btn btn-secondary" id="cliCancelBtn">Cancel</button>' +
        '<button type="submit" class="btn btn-primary">' + (existing ? 'Save Client' : 'Add Client') + '</button>' +
        '</div>' +
        '</form>',
    });

    document.getElementById('cliCancelBtn').addEventListener('click', closeModal);
    document.getElementById('clientForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        name: document.getElementById('cliName').value.trim(),
        company: document.getElementById('cliCompany').value.trim(),
        email: document.getElementById('cliEmail').value.trim(),
        phone: document.getElementById('cliPhone').value.trim(),
        status: document.getElementById('cliStatus').value,
      };
      if (!payload.name || !payload.company) return;

      if (existing) {
        Object.assign(existing, payload);
        showToast('Client profile updated.');
      } else {
        data.clients.unshift({ id: generateId('cli'), ...payload });
        showToast('Client added successfully!');
      }
      saveData();
      closeModal();
      renderApp();
    });
  }

  /* --- 9D. Task Add / Edit Modal --- */
  function openTaskFormModal(taskId = null, preselectedProjectId = null) {
    uiState.activeProjectDetailId = null;
    const existing = taskId ? data.tasks.find((t) => t.id === taskId) : null;

    if (data.projects.length === 0) {
      showToast('Create a project first before adding tasks.', 'info');
      openProjectFormModal();
      return;
    }

    const defaultProjectId = existing ? existing.projectId : preselectedProjectId || data.projects[0].id;

    const projectOptions = data.projects
      .map(
        (p) =>
          '<option value="' + escapeHtml(p.id) + '"' +
          (defaultProjectId === p.id ? ' selected' : '') +
          '>' + escapeHtml(p.title) + '</option>'
      )
      .join('');

    const assigneeOptions = TEAM_MEMBERS.map(
      (m) =>
        '<option value="' + escapeHtml(m) + '"' +
        ((existing ? existing.assignee : TEAM_MEMBERS[0]) === m ? ' selected' : '') +
        '>' + escapeHtml(m) + '</option>'
    ).join('');

    const priorityOptions = TASK_PRIORITIES.map(
      (pr) =>
        '<option value="' + escapeHtml(pr) + '"' +
        ((existing ? existing.priority : 'Medium') === pr ? ' selected' : '') +
        '>' + escapeHtml(pr) + '</option>'
    ).join('');

    const statusOptions = TASK_STATUSES.map(
      (st) =>
        '<option value="' + escapeHtml(st) + '"' +
        ((existing ? existing.status : 'To-Do') === st ? ' selected' : '') +
        '>' + escapeHtml(st) + '</option>'
    ).join('');

    const today = new Date().toISOString().slice(0, 10);

    openModal({
      title: existing ? 'Edit Task' : 'New Task',
      subtitle: 'Completing a task automatically updates its parent project progress',
      bodyHtml:
        '<form id="taskForm" class="form-grid">' +
        '<div class="form-field full">' +
        '<label class="form-label" for="tskTitle">Task Title</label>' +
        '<input class="form-control" id="tskTitle" type="text" required placeholder="e.g., Implement role-based permissions" value="' + escapeHtml(existing ? existing.title : '') + '" />' +
        '</div>' +
        '<div class="form-field full">' +
        '<label class="form-label" for="tskProject">Project</label>' +
        '<select class="form-control" id="tskProject">' + projectOptions + '</select>' +
        '</div>' +
        '<div class="form-field">' +
        '<label class="form-label" for="tskAssignee">Assign To</label>' +
        '<select class="form-control" id="tskAssignee">' + assigneeOptions + '</select>' +
        '</div>' +
        '<div class="form-field">' +
        '<label class="form-label" for="tskPriority">Priority</label>' +
        '<select class="form-control" id="tskPriority">' + priorityOptions + '</select>' +
        '</div>' +
        '<div class="form-field">' +
        '<label class="form-label" for="tskStatus">Status</label>' +
        '<select class="form-control" id="tskStatus">' + statusOptions + '</select>' +
        '</div>' +
        '<div class="form-field">' +
        '<label class="form-label" for="tskDue">Due Date</label>' +
        '<input class="form-control" id="tskDue" type="date" required value="' + escapeHtml(existing ? existing.dueDate : today) + '" />' +
        '</div>' +
        '<div class="modal-footer form-field full" style="flex-direction:row">' +
        '<button type="button" class="btn btn-secondary" id="tskCancelBtn">Cancel</button>' +
        '<button type="submit" class="btn btn-primary">' + (existing ? 'Save Task' : 'Create Task') + '</button>' +
        '</div>' +
        '</form>',
    });

    document.getElementById('tskCancelBtn').addEventListener('click', closeModal);
    document.getElementById('taskForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        title: document.getElementById('tskTitle').value.trim(),
        projectId: document.getElementById('tskProject').value,
        assignee: document.getElementById('tskAssignee').value,
        priority: document.getElementById('tskPriority').value,
        status: document.getElementById('tskStatus').value,
        dueDate: document.getElementById('tskDue').value,
      };
      if (!payload.title) return;

      if (existing) {
        Object.assign(existing, payload);
        showToast('Task updated.');
      } else {
        data.tasks.unshift({ id: generateId('tsk'), ...payload });
        showToast('Task created successfully!');
      }
      saveData();
      closeModal();
      renderApp();
    });
  }

  /* --- 9E. Invoice Add / Edit Modal --- */
  function openInvoiceFormModal(invoiceId = null) {
    uiState.activeProjectDetailId = null;
    const existing = invoiceId ? data.invoices.find((i) => i.id === invoiceId) : null;

    if (data.projects.length === 0 || data.clients.length === 0) {
      showToast('Ensure you have at least one client and project before invoicing.', 'info');
      return;
    }

    const nextNumber = 'INV-2026-' + String(101 + data.invoices.length);
    const today = new Date().toISOString().slice(0, 10);

    const projectOptions = data.projects
      .map(
        (p) =>
          '<option value="' + escapeHtml(p.id) + '"' +
          ((existing ? existing.projectId : data.projects[0].id) === p.id ? ' selected' : '') +
          '>' + escapeHtml(p.title) + '</option>'
      )
      .join('');

    const defaultClientId = existing
      ? existing.clientId
      : data.projects[0].clientId;

    const clientOptions = data.clients
      .map(
        (c) =>
          '<option value="' + escapeHtml(c.id) + '"' +
          (defaultClientId === c.id ? ' selected' : '') +
          '>' + escapeHtml(c.company + ' (' + c.name + ')') + '</option>'
      )
      .join('');

    openModal({
      title: existing ? 'Edit Invoice' : 'Create Invoice',
      subtitle: 'Link invoice to a project & client for revenue tracking',
      bodyHtml:
        '<form id="invoiceForm" class="form-grid">' +
        '<div class="form-field">' +
        '<label class="form-label" for="invNumber">Invoice #</label>' +
        '<input class="form-control mono" id="invNumber" type="text" required value="' + escapeHtml(existing ? existing.invoiceNumber : nextNumber) + '" />' +
        '</div>' +
        '<div class="form-field">' +
        '<label class="form-label" for="invAmount">Amount ($)</label>' +
        '<input class="form-control mono" id="invAmount" type="number" min="1" step="50" required placeholder="5000" value="' + escapeHtml(existing ? existing.amount : '') + '" />' +
        '</div>' +
        '<div class="form-field">' +
        '<label class="form-label" for="invProject">Project</label>' +
        '<select class="form-control" id="invProject">' + projectOptions + '</select>' +
        '</div>' +
        '<div class="form-field">' +
        '<label class="form-label" for="invClient">Client</label>' +
        '<select class="form-control" id="invClient">' + clientOptions + '</select>' +
        '</div>' +
        '<div class="form-field">' +
        '<label class="form-label" for="invIssue">Issue Date</label>' +
        '<input class="form-control" id="invIssue" type="date" required value="' + escapeHtml(existing ? existing.issueDate : today) + '" />' +
        '</div>' +
        '<div class="form-field">' +
        '<label class="form-label" for="invDue">Due Date</label>' +
        '<input class="form-control" id="invDue" type="date" required value="' + escapeHtml(existing ? existing.dueDate : today) + '" />' +
        '</div>' +
        '<div class="form-field full">' +
        '<label class="form-label" for="invStatus">Status</label>' +
        '<select class="form-control" id="invStatus">' +
        '<option value="Unpaid"' + ((existing ? existing.status : 'Unpaid') === 'Unpaid' ? ' selected' : '') + '>Unpaid</option>' +
        '<option value="Paid"' + (existing && existing.status === 'Paid' ? ' selected' : '') + '>Paid</option>' +
        '</select>' +
        '</div>' +
        '<div class="modal-footer form-field full" style="flex-direction:row">' +
        '<button type="button" class="btn btn-secondary" id="invCancelBtn">Cancel</button>' +
        '<button type="submit" class="btn btn-primary">' + (existing ? 'Save Invoice' : 'Create Invoice') + '</button>' +
        '</div>' +
        '</form>',
    });

    // Auto-select the project's client when changing project
    document.getElementById('invProject').addEventListener('change', (e) => {
      const proj = getProjectById(e.target.value);
      if (proj) {
        document.getElementById('invClient').value = proj.clientId;
      }
    });

    document.getElementById('invCancelBtn').addEventListener('click', closeModal);
    document.getElementById('invoiceForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        invoiceNumber: document.getElementById('invNumber').value.trim(),
        amount: Number(document.getElementById('invAmount').value) || 0,
        projectId: document.getElementById('invProject').value,
        clientId: document.getElementById('invClient').value,
        issueDate: document.getElementById('invIssue').value,
        dueDate: document.getElementById('invDue').value,
        status: document.getElementById('invStatus').value,
      };
      if (!payload.invoiceNumber || payload.amount <= 0) return;

      if (existing) {
        Object.assign(existing, payload);
        showToast('Invoice updated.');
      } else {
        data.invoices.unshift({ id: generateId('inv'), ...payload });
        showToast('Invoice created successfully!');
      }
      saveData();
      closeModal();
      renderApp();
    });
  }

  /* ========================================================================
     10. KANBAN DRAG & DROP SUPPORT
     ======================================================================== */

  function attachKanbanDragEvents() {
    let draggedTaskId = null;

    document.querySelectorAll('.task-card[draggable="true"]').forEach((card) => {
      card.addEventListener('dragstart', () => {
        draggedTaskId = card.dataset.taskId;
        card.classList.add('dragging');
      });
      card.addEventListener('dragend', () => {
        card.classList.remove('dragging');
        draggedTaskId = null;
        document.querySelectorAll('.kanban-column').forEach((c) => c.classList.remove('drag-over'));
      });
    });

    document.querySelectorAll('.kanban-column[data-kanban-status]').forEach((col) => {
      col.addEventListener('dragover', (e) => {
        e.preventDefault();
        col.classList.add('drag-over');
      });
      col.addEventListener('dragleave', () => {
        col.classList.remove('drag-over');
      });
      col.addEventListener('drop', (e) => {
        e.preventDefault();
        col.classList.remove('drag-over');
        if (!draggedTaskId) return;
        const targetStatus = col.dataset.kanbanStatus;
        const task = data.tasks.find((t) => t.id === draggedTaskId);
        if (task && task.status !== targetStatus) {
          task.status = targetStatus;
          saveData();
          showToast('Task moved to ' + targetStatus + '.');
          renderApp();
        }
      });
    });
  }

  /* ========================================================================
     11. GLOBAL EVENT DELEGATION & INITIALIZATION
     ======================================================================== */

  function initEvents() {
    // Sidebar navigation buttons
    document.querySelectorAll('.nav-item[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.view));
    });

    document.getElementById('brandHomeLink').addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo('dashboard');
    });

    // Mobile sidebar open/close
    document.getElementById('openSidebarBtn').addEventListener('click', openMobileSidebar);
    document.getElementById('closeSidebarBtn').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    // Topbar Primary CTA (+ New Project)
    document.getElementById('newProjectTopBtn').addEventListener('click', () => openProjectFormModal());

    // Reset Demo Data button
    document.getElementById('resetDemoBtn').addEventListener('click', () => {
      openConfirmModal({
        title: 'Reset Demo Data',
        message:
          'This will replace your current local changes with the original 4 clients, 5 projects, 8 tasks, and 4 invoices.',
        confirmLabel: 'Reset Data',
        onConfirm: resetDemoData,
      });
    });

    // Global Search input & dropdown
    const searchInput = document.getElementById('globalSearchInput');
    const clearBtn = document.getElementById('clearSearchBtn');
    const searchDropdown = document.getElementById('globalSearchResults');

    searchInput.addEventListener('input', (e) => {
      uiState.searchQuery = e.target.value;
      updateClearSearchBtn();
      renderSearchDropdown();
      renderApp();
    });

    searchInput.addEventListener('focus', () => {
      if (uiState.searchQuery.trim()) renderSearchDropdown();
    });

    clearBtn.addEventListener('click', () => {
      uiState.searchQuery = '';
      searchInput.value = '';
      updateClearSearchBtn();
      renderSearchDropdown();
      renderApp();
      searchInput.focus();
    });

    searchDropdown.addEventListener('click', (e) => {
      const item = e.target.closest('.search-result-item');
      if (!item) return;
      const type = item.dataset.searchType;
      const id = item.dataset.id;
      searchDropdown.classList.add('hidden');

      if (type === 'project') {
        openProjectDetailModal(id);
      } else if (type === 'client') {
        navigateTo('clients');
      } else if (type === 'task') {
        navigateTo('tasks');
      }
    });

    // Hide search dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#globalSearchWrapper')) {
        searchDropdown.classList.add('hidden');
      }
    });

    // Modal close handlers
    document.getElementById('closeModalBtn').addEventListener('click', closeModal);
    document.getElementById('modalOverlay').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        searchDropdown.classList.add('hidden');
        if (!document.getElementById('modalOverlay').classList.contains('hidden')) {
          closeModal();
        }
      }
    });

    // Dynamic Main Viewport Event Delegation
    const main = document.getElementById('mainContent');

    main.addEventListener('change', (e) => {
      if (e.target.id === 'taskProjectFilterSelect') {
        uiState.taskProjectFilter = e.target.value;
        renderApp();
      } else if (e.target.id === 'taskAssigneeFilterSelect') {
        uiState.taskAssigneeFilter = e.target.value;
        renderApp();
      }
    });

    main.addEventListener('click', (e) => {
      // Quick nav links inside cards
      const navTarget = e.target.closest('[data-nav]');
      if (navTarget) {
        navigateTo(navTarget.dataset.nav);
        return;
      }

      // Action button clicks
      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;

      const action = actionEl.dataset.action;
      const id = actionEl.dataset.id;

      // Prevent outer row/card click when clicking inline edit/delete buttons
      if (action === 'edit-project' || action === 'delete-project') {
        e.stopPropagation();
      }

      switch (action) {
        case 'open-project-modal':
          openProjectFormModal();
          break;
        case 'open-project-detail':
          if (e.target.closest('[data-stop-row]')) return;
          openProjectDetailModal(id);
          break;
        case 'edit-project':
          openProjectFormModal(id);
          break;
        case 'delete-project': {
          const proj = getProjectById(id);
          openConfirmModal({
            title: 'Delete Project',
            message: 'Delete "' + (proj ? proj.title : 'this project') + '"? Linked tasks will remain unassigned unless deleted.',
            onConfirm: () => {
              data.projects = data.projects.filter((p) => p.id !== id);
              data.tasks = data.tasks.filter((t) => t.projectId !== id);
              saveData();
              showToast('Project deleted.', 'info');
              renderApp();
            },
          });
          break;
        }
        case 'filter-project-status':
          uiState.projectStatusFilter = actionEl.dataset.status;
          renderApp();
          break;
        case 'set-project-view':
          uiState.projectViewMode = actionEl.dataset.mode;
          renderApp();
          break;
        case 'open-client-modal':
          openClientFormModal();
          break;
        case 'edit-client':
          openClientFormModal(id);
          break;
        case 'delete-client': {
          const cli = getClientById(id);
          openConfirmModal({
            title: 'Delete Client',
            message: 'Remove "' + (cli ? cli.company : 'this client') + '" from the directory?',
            onConfirm: () => {
              data.clients = data.clients.filter((c) => c.id !== id);
              saveData();
              showToast('Client deleted.', 'info');
              renderApp();
            },
          });
          break;
        }
        case 'set-task-view':
          uiState.taskViewMode = actionEl.dataset.mode;
          renderApp();
          break;
        case 'open-task-modal':
          openTaskFormModal();
          break;
        case 'edit-task':
          openTaskFormModal(id);
          break;
        case 'delete-task': {
          const tsk = data.tasks.find((t) => t.id === id);
          openConfirmModal({
            title: 'Delete Task',
            message: 'Delete task "' + (tsk ? tsk.title : '') + '"?',
            onConfirm: () => {
              data.tasks = data.tasks.filter((t) => t.id !== id);
              saveData();
              showToast('Task deleted.', 'info');
              renderApp();
            },
          });
          break;
        }
        case 'advance-task': {
          const t = data.tasks.find((item) => item.id === id);
          if (!t) return;
          t.status = t.status === 'To-Do' ? 'In Progress' : 'Completed';
          saveData();
          showToast('Task moved to ' + t.status + '.');
          renderApp();
          break;
        }
        case 'cycle-task-status': {
          const t = data.tasks.find((item) => item.id === id);
          if (!t) return;
          const idx = TASK_STATUSES.indexOf(t.status);
          t.status = TASK_STATUSES[(idx + 1) % TASK_STATUSES.length];
          saveData();
          showToast('Task marked as ' + t.status + '.');
          renderApp();
          break;
        }
        case 'filter-billing-status':
          uiState.billingFilter = actionEl.dataset.status;
          renderApp();
          break;
        case 'open-invoice-modal':
          openInvoiceFormModal();
          break;
        case 'edit-invoice':
          openInvoiceFormModal(id);
          break;
        case 'delete-invoice': {
          const inv = data.invoices.find((i) => i.id === id);
          openConfirmModal({
            title: 'Delete Invoice',
            message: 'Delete invoice ' + (inv ? inv.invoiceNumber : '') + '?',
            onConfirm: () => {
              data.invoices = data.invoices.filter((i) => i.id !== id);
              saveData();
              showToast('Invoice deleted.', 'info');
              renderApp();
            },
          });
          break;
        }
        case 'mark-invoice-paid': {
          const inv = data.invoices.find((i) => i.id === id);
          if (!inv) return;
          inv.status = 'Paid';
          saveData();
          showToast('Invoice ' + inv.invoiceNumber + ' marked as Paid!');
          renderApp();
          break;
        }
        case 'toggle-invoice-unpaid': {
          const inv = data.invoices.find((i) => i.id === id);
          if (!inv) return;
          inv.status = 'Unpaid';
          saveData();
          showToast('Invoice ' + inv.invoiceNumber + ' set to Unpaid.', 'info');
          renderApp();
          break;
        }
      }
    });
  }

  // Boot the application once DOM is ready
  document.addEventListener('DOMContentLoaded', () => {
    initEvents();
    renderApp();
  });
})();
