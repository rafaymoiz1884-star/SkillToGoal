/* ==========================================================================
   SkillToGoal — main.js
   Shared utilities, demo data, renderers, toasts, validation.
   All data is SAMPLE / DEMO data for frontend demonstration only.
   ========================================================================== */

   const STG = (() => {
    'use strict';
  
    /* ------------------------------------------------------------------
       DEMO DATA (clearly marked as sample data)
       ------------------------------------------------------------------ */
  
    const CATEGORIES = [
      { id: 'web',        name: 'Web Development',          icon: 'bi-code-slash',        count: 320 },
      { id: 'software',   name: 'Software Engineering',     icon: 'bi-cpu',               count: 275 },
      { id: 'design',     name: 'Graphic Design',           icon: 'bi-palette',           count: 180 },
      { id: 'marketing',  name: 'Digital Marketing',        icon: 'bi-megaphone',         count: 210 },
      { id: 'dataentry',  name: 'Data Entry',               icon: 'bi-keyboard',          count: 145 },
      { id: 'networking', name: 'Networking & IT Support',  icon: 'bi-router',            count: 165 },
      { id: 'finance',    name: 'Accounting & Finance',     icon: 'bi-cash-coin',         count: 190 },
      { id: 'support',    name: 'Customer Support',         icon: 'bi-headset',           count: 230 }
    ];
  
    const COMPANIES = [
      { name: 'NovaTech Solutions', industry: 'Software Development', openings: 12 },
      { name: 'BrightByte Studio',  industry: 'Web & Mobile Apps',    openings: 8  },
      { name: 'PixelCraft Agency',  industry: 'Design & Branding',    openings: 5  },
      { name: 'CloudReach Ltd.',    industry: 'IT Infrastructure',    openings: 9  },
      { name: 'FinEdge Partners',   industry: 'Finance & Accounting', openings: 6  },
      { name: 'SupportHub BPO',     industry: 'Customer Support',     openings: 15 }
    ];
  
    const JOBS = [
      {
        id: 'j1',
        title: 'Junior Web Developer',
        company: 'BrightByte Studio',
        location: 'Colombo, Sri Lanka',
        salary: 90000,
        salaryText: 'Rs. 80,000 – 110,000 / month',
        type: 'Full-time',
        experience: 'Entry',
        category: 'web',
        posted: '2025-01-12',
        skills: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
        match: 92,
        description: 'We are looking for a motivated Junior Web Developer to build responsive, accessible web interfaces for our clients.',
        responsibilities: [
          'Build responsive pages using HTML, CSS, and JavaScript.',
          'Collaborate with designers to translate mockups into code.',
          'Maintain and improve existing client websites.',
          'Write clean, well-documented code.'
        ],
        qualifications: [
          'Diploma or degree in IT, Computer Science, or related field.',
          'Portfolio demonstrating web projects.',
          'Strong attention to detail.'
        ],
        experienceReq: '0–2 years of experience in frontend development.'
      },
      {
        id: 'j2',
        title: 'Frontend Developer',
        company: 'NovaTech Solutions',
        location: 'Remote',
        salary: 150000,
        salaryText: 'Rs. 140,000 – 180,000 / month',
        type: 'Full-time',
        experience: 'Mid',
        category: 'web',
        posted: '2025-01-18',
        skills: ['JavaScript', 'Bootstrap', 'REST APIs', 'Git'],
        match: 87,
        description: 'Join our product team to build fast, accessible frontends for our SaaS platform.',
        responsibilities: [
          'Develop new user-facing features.',
          'Optimize applications for speed and scalability.',
          'Collaborate with backend engineers on API contracts.',
          'Participate in code reviews.'
        ],
        qualifications: [
          'Degree in Computer Science or equivalent experience.',
          'Strong understanding of modern JavaScript.',
          'Experience with responsive design.'
        ],
        experienceReq: '2–4 years of frontend development experience.'
      },
      {
        id: 'j3',
        title: 'Graphic Designer',
        company: 'PixelCraft Agency',
        location: 'Kandy, Sri Lanka',
        salary: 75000,
        salaryText: 'Rs. 65,000 – 95,000 / month',
        type: 'Full-time',
        experience: 'Entry',
        category: 'design',
        posted: '2025-01-15',
        skills: ['Photoshop', 'Illustrator', 'Figma', 'Branding'],
        match: 78,
        description: 'Design engaging visual content for our clients across digital and print media.',
        responsibilities: [
          'Create brand-consistent visuals.',
          'Design social media and marketing assets.',
          'Collaborate with the marketing team.',
          'Maintain a visual style guide.'
        ],
        qualifications: [
          'Diploma in Graphic Design or equivalent.',
          'Strong portfolio of design work.',
          'Knowledge of print and digital formats.'
        ],
        experienceReq: '0–2 years of design experience.'
      },
      {
        id: 'j4',
        title: 'IT Support Technician',
        company: 'CloudReach Ltd.',
        location: 'Galle, Sri Lanka',
        salary: 85000,
        salaryText: 'Rs. 75,000 – 100,000 / month',
        type: 'Full-time',
        experience: 'Entry',
        category: 'networking',
        posted: '2025-01-10',
        skills: ['Windows', 'Networking', 'Troubleshooting', 'TCP/IP'],
        match: 74,
        description: 'Provide first-line technical support to internal teams and clients.',
        responsibilities: [
          'Diagnose and resolve hardware and software issues.',
          'Set up and configure workstations and networks.',
          'Document support tickets.',
          'Escalate complex issues to senior engineers.'
        ],
        qualifications: [
          'Diploma in IT or Networking.',
          'CompTIA A+ or equivalent (preferred).',
          'Strong communication skills.'
        ],
        experienceReq: '0–2 years in IT support.'
      },
      {
        id: 'j5',
        title: 'Digital Marketing Executive',
        company: 'SupportHub BPO',
        location: 'Colombo, Sri Lanka',
        salary: 95000,
        salaryText: 'Rs. 85,000 – 120,000 / month',
        type: 'Full-time',
        experience: 'Mid',
        category: 'marketing',
        posted: '2025-01-20',
        skills: ['SEO', 'Google Ads', 'Content', 'Analytics'],
        match: 81,
        description: 'Plan and execute digital campaigns to drive growth and engagement.',
        responsibilities: [
          'Manage SEO and paid campaigns.',
          'Analyze campaign performance.',
          'Produce content calendars.',
          'Coordinate with design and content teams.'
        ],
        qualifications: [
          'Degree or diploma in Marketing.',
          'Hands-on experience with Google Ads.',
          'Analytical mindset.'
        ],
        experienceReq: '2–4 years in digital marketing.'
      },
      {
        id: 'j6',
        title: 'Data Entry Operator',
        company: 'FinEdge Partners',
        location: 'Remote',
        salary: 55000,
        salaryText: 'Rs. 45,000 – 65,000 / month',
        type: 'Part-time',
        experience: 'Entry',
        category: 'dataentry',
        posted: '2025-01-08',
        skills: ['Excel', 'Typing', 'Attention to Detail'],
        match: 68,
        description: 'Accurately enter and maintain financial data in our systems.',
        responsibilities: [
          'Enter data from source documents.',
          'Verify accuracy of entered data.',
          'Maintain confidentiality.',
          'Report discrepancies.'
        ],
        qualifications: [
          'Good typing speed and accuracy.',
          'Basic Excel knowledge.',
          'Attention to detail.'
        ],
        experienceReq: 'Entry level; training provided.'
      },
      {
        id: 'j7',
        title: 'Backend Developer (Node.js)',
        company: 'NovaTech Solutions',
        location: 'Remote',
        salary: 200000,
        salaryText: 'Rs. 180,000 – 240,000 / month',
        type: 'Full-time',
        experience: 'Senior',
        category: 'software',
        posted: '2025-01-22',
        skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
        match: 85,
        description: 'Design and build robust backend services for our SaaS platform.',
        responsibilities: [
          'Design REST APIs.',
          'Model data in MongoDB.',
          'Write unit and integration tests.',
          'Mentor junior developers.'
        ],
        qualifications: [
          'Degree in Computer Science or equivalent.',
          'Deep Node.js and Express experience.',
          'MongoDB and Mongoose familiarity.'
        ],
        experienceReq: '4+ years of backend development.'
      },
      {
        id: 'j8',
        title: 'Customer Support Specialist',
        company: 'SupportHub BPO',
        location: 'Colombo, Sri Lanka',
        salary: 70000,
        salaryText: 'Rs. 60,000 – 85,000 / month',
        type: 'Full-time',
        experience: 'Entry',
        category: 'support',
        posted: '2025-01-19',
        skills: ['Communication', 'CRM', 'Problem Solving'],
        match: 72,
        description: 'Be the first point of contact for our customers across chat and email.',
        responsibilities: [
          'Respond to customer queries.',
          'Maintain ticket hygiene.',
          'Escalate issues as needed.',
          'Collect customer feedback.'
        ],
        qualifications: [
          'Excellent written and spoken English.',
          'Comfortable with CRM tools.',
          'Patient and empathetic.'
        ],
        experienceReq: '0–2 years in customer support.'
      }
    ];
  
    /* ------------------------------------------------------------------
       TOASTS
       ------------------------------------------------------------------ */
    function toast(message, type = 'info', timeout = 3000) {
      const container = document.getElementById('toastContainer');
      if (!container) return;
      const el = document.createElement('div');
      el.className = `stg-toast ${type}`;
      const icons = { success: 'bi-check-circle-fill', error: 'bi-exclamation-circle-fill', info: 'bi-info-circle-fill' };
      el.innerHTML = `<i class="bi ${icons[type] || icons.info} me-2"></i>${message}`;
      container.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateX(20px)';
        el.style.transition = 'all 200ms ease';
        setTimeout(() => el.remove(), 220);
      }, timeout);
    }
  
    /* ------------------------------------------------------------------
       PASSWORD VISIBILITY TOGGLES
       ------------------------------------------------------------------ */
    function initPasswordToggles() {
      document.querySelectorAll('[data-toggle-password]').forEach(btn => {
        btn.addEventListener('click', () => {
          const input = document.getElementById(btn.dataset.togglePassword);
          if (!input) return;
          const isPwd = input.type === 'password';
          input.type = isPwd ? 'text' : 'password';
          btn.querySelector('i').className = isPwd ? 'bi bi-eye-slash' : 'bi bi-eye';
        });
      });
    }
  
    /* ------------------------------------------------------------------
       FORM VALIDATION
       rules = { fieldId: { required, email, min, match, errorEl } }
       ------------------------------------------------------------------ */
    function bindFormValidation(formId, rules, onSuccess) {
      const form = document.getElementById(formId);
      if (!form) return;
  
      // Live validation on blur/input
      Object.keys(rules).forEach(id => {
        const field = document.getElementById(id);
        if (!field) return;
        field.addEventListener('blur', () => validateField(id, rules));
        field.addEventListener('input', () => {
          if (field.classList.contains('is-invalid')) validateField(id, rules);
        });
      });
  
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        let ok = true;
        Object.keys(rules).forEach(id => {
          if (!validateField(id, rules)) ok = false;
        });
        if (!ok) {
          toast('Please fix the highlighted fields.', 'error');
          return;
        }
        const data = {};
        Object.keys(rules).forEach(id => {
          const f = document.getElementById(id);
          if (f) data[id] = f.type === 'checkbox' ? f.checked : f.value;
        });
        if (typeof onSuccess === 'function') onSuccess(data);
      });
    }
  
    function validateField(id, rules) {
      const rule = rules[id];
      const field = document.getElementById(id);
      const errEl = rule.errorEl ? document.getElementById(rule.errorEl) : null;
      if (!field) return true;
  
      let msg = '';
      const value = field.type === 'checkbox' ? field.checked : (field.value || '').trim();
  
      if (rule.required && (value === '' || value === false)) {
        msg = 'This field is required.';
      } else if (rule.email && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        msg = 'Please enter a valid email address.';
      } else if (rule.min && value && value.length < rule.min) {
        msg = `Must be at least ${rule.min} characters.`;
      } else if (rule.match && value) {
        const other = document.getElementById(rule.match);
        if (other && value !== other.value) msg = 'Values do not match.';
      }
  
      if (msg) {
        field.classList.add('is-invalid');
        if (errEl) errEl.textContent = msg;
        return false;
      } else {
        field.classList.remove('is-invalid');
        if (errEl) errEl.textContent = '';
        return true;
      }
    }
  
    /* ------------------------------------------------------------------
       RENDERERS
       ------------------------------------------------------------------ */
    function renderCategories(containerId) {
      const el = document.getElementById(containerId);
      if (!el) return;
      el.innerHTML = CATEGORIES.map(c => `
        <div class="col-6 col-md-4 col-lg-3">
          <a href="jobs.html?cat=${c.id}" class="stg-category text-decoration-none">
            <span class="icon"><i class="bi ${c.icon}"></i></span>
            <h6>${c.name}</h6>
            <small>${c.count} demo jobs</small>
          </a>
        </div>
      `).join('');
    }
  
    function jobCardHTML(job) {
      const saved = isSaved(job.id);
      return `
        <div class="col-md-6">
          <article class="stg-job-card">
            <div class="d-flex gap-3 mb-3">
              <div class="company-logo">${job.company.charAt(0)}</div>
              <div class="flex-grow-1">
                <div class="d-flex justify-content-between align-items-start">
                  <a href="job-details.html?id=${job.id}" class="job-title">${job.title}</a>
                  <button class="stg-save-btn ${saved ? 'saved' : ''}"
                          data-save="${job.id}" aria-label="Save job">
                    <i class="bi ${saved ? 'bi-bookmark-fill' : 'bi-bookmark'}"></i>
                  </button>
                </div>
                <div class="meta">${job.company}</div>
              </div>
            </div>
  
            <div class="d-flex flex-wrap gap-3 mb-3 meta">
              <span><i class="bi bi-geo-alt me-1"></i>${job.location}</span>
              <span><i class="bi bi-cash-stack me-1"></i>${job.salaryText}</span>
              <span><i class="bi bi-clock me-1"></i>${job.type}</span>
            </div>
  
            <div class="mb-3">
              ${job.skills.slice(0, 4).map(s => `<span class="stg-skill-tag">${s}</span>`).join('')}
            </div>
  
            <div class="d-flex justify-content-between align-items-center mt-auto pt-2 border-top">
              <div class="d-flex gap-2 align-items-center">
                <span class="stg-match-badge"><i class="bi bi-stars"></i> ${job.match}% match</span>
                <small class="text-muted-sm">Posted ${formatDate(job.posted)}</small>
              </div>
            </div>
  
            <div class="d-flex gap-2 mt-3">
              <a href="job-details.html?id=${job.id}" class="btn btn-stg-outline btn-sm flex-fill">View Details</a>
              <button class="btn btn-stg-primary btn-sm flex-fill" data-apply="${job.id}">Apply Now</button>
            </div>
          </article>
        </div>
      `;
    }
  
    function renderRecommendedJobs(containerId, limit = 4) {
      const el = document.getElementById(containerId);
      if (!el) return;
      el.innerHTML = JOBS.slice(0, limit).map(jobCardHTML).join('');
      bindJobCardActions(el);
    }
  
    function renderCompanies(containerId) {
      const el = document.getElementById(containerId);
      if (!el) return;
      el.innerHTML = COMPANIES.map(c => `
        <div class="col-6 col-md-4 col-lg-2">
          <div class="stg-company">
            <div class="logo">${c.name.charAt(0)}</div>
            <h6 class="mb-1">${c.name}</h6>
            <small class="text-muted-sm d-block mb-2">${c.industry}</small>
            <span class="badge bg-light text-dark border">${c.openings} openings</span>
          </div>
        </div>
      `).join('');
    }
  
    /* ------------------------------------------------------------------
       JOB DETAIL PAGE
       ------------------------------------------------------------------ */
    function renderJobDetail(containerId, jobId) {
      const root = document.getElementById(containerId);
      const job = JOBS.find(j => j.id === jobId) || JOBS[0];
      if (!root) return;
  
      const related = JOBS.filter(j => j.id !== job.id && j.category === job.category).slice(0, 3);
      const saved = isSaved(job.id);
  
      root.innerHTML = `
        <a href="jobs.html" class="btn btn-sm btn-stg-ghost mb-3"><i class="bi bi-arrow-left me-1"></i> Back to jobs</a>
  
        <div class="row g-4">
          <div class="col-lg-8">
            <div class="stg-card p-4 mb-4">
              <div class="d-flex gap-3 mb-3">
                <div class="company-logo" style="width:64px;height:64px;font-size:1.5rem;">${job.company.charAt(0)}</div>
                <div class="flex-grow-1">
                  <h1 class="h4 mb-1">${job.title}</h1>
                  <div class="text-muted-sm">${job.company} · ${job.location}</div>
                </div>
                <span class="stg-match-badge align-self-start"><i class="bi bi-stars"></i> ${job.match}% match</span>
              </div>
  
              <div class="d-flex flex-wrap gap-3 meta mb-3">
                <span><i class="bi bi-cash-stack me-1"></i>${job.salaryText}</span>
                <span><i class="bi bi-clock me-1"></i>${job.type}</span>
                <span><i class="bi bi-bar-chart me-1"></i>${job.experience} level</span>
                <span><i class="bi bi-calendar me-1"></i>Posted ${formatDate(job.posted)}</span>
              </div>
  
              <div class="d-flex gap-2">
                <button class="btn btn-stg-primary" data-apply="${job.id}">
                  <i class="bi bi-send me-1"></i> Apply Now
                </button>
                <button class="btn btn-stg-outline ${saved ? 'saved' : ''}" data-save="${job.id}">
                  <i class="bi ${saved ? 'bi-bookmark-fill' : 'bi-bookmark'} me-1"></i>
                  ${saved ? 'Saved' : 'Save Job'}
                </button>
              </div>
            </div>
  
            <div class="stg-card p-4 mb-4">
              <h5>Job Description</h5>
              <p class="text-muted-sm">${job.description}</p>
  
              <h6 class="mt-4">Responsibilities</h6>
              <ul class="text-muted-sm">
                ${job.responsibilities.map(r => `<li>${r}</li>`).join('')}
              </ul>
  
              <h6 class="mt-4">Required Qualifications</h6>
              <ul class="text-muted-sm">
                ${job.qualifications.map(q => `<li>${q}</li>`).join('')}
              </ul>
  
              <h6 class="mt-4">Required Skills</h6>
              <div>
                ${job.skills.map(s => `<span class="stg-skill-tag">${s}</span>`).join('')}
              </div>
  
              <h6 class="mt-4">Experience Requirements</h6>
              <p class="text-muted-sm mb-0">${job.experienceReq}</p>
            </div>
          </div>
  
          <aside class="col-lg-4">
            <div class="stg-card p-4 mb-4">
              <h6>Match Breakdown</h6>
              <p class="text-muted-sm">Illustrative rule-based scoring (demo).</p>
              ${matchBreakdownHTML(job)}
            </div>
  
            <div class="stg-card p-4">
              <h6>Related Jobs</h6>
              ${related.length ? related.map(r => `
                <a href="job-details.html?id=${r.id}" class="d-block py-2 border-bottom text-decoration-none">
                  <div class="fw-semibold">${r.title}</div>
                  <small class="text-muted-sm">${r.company} · ${r.location}</small>
                </a>
              `).join('') : '<p class="text-muted-sm mb-0">No related jobs found.</p>'}
            </div>
          </aside>
        </div>
      `;
      bindJobCardActions(root);
    }
  
    function matchBreakdownHTML(job) {
      // Illustrative breakdown derived from job.match
      const m = job.match;
      const parts = [
        { label: 'Skills',         weight: 40, value: Math.min(40, Math.round(m * 0.40 / 100 * 100) + 5) },
        { label: 'Qualification',  weight: 25, value: Math.min(25, Math.round(m * 0.25 / 100 * 100) + 3) },
        { label: 'Experience',     weight: 20, value: Math.min(20, Math.round(m * 0.20 / 100 * 100) + 2) },
        { label: 'Location',       weight: 15, value: Math.min(15, Math.round(m * 0.15 / 100 * 100) + 1) }
      ];
      return parts.map(p => `
        <div class="mb-3">
          <div class="d-flex justify-content-between small mb-1">
            <span>${p.label}</span>
            <span>${p.value} / ${p.weight}</span>
          </div>
          <div class="stg-progress-line"><div class="bar" style="width:${(p.value / p.weight) * 100}%"></div></div>
        </div>
      `).join('');
    }
  
    /* ------------------------------------------------------------------
       SAVE / APPLY (localStorage demo)
       ------------------------------------------------------------------ */
    const SAVED_KEY = 'stg_saved_jobs';
    const APPLIED_KEY = 'stg_applied_jobs';
  
    function getSaved() {
      try { return JSON.parse(localStorage.getItem(SAVED_KEY)) || []; } catch { return []; }
    }
    function isSaved(id) { return getSaved().includes(id); }
  
    function toggleSave(id) {
      const list = getSaved();
      const idx = list.indexOf(id);
      if (idx >= 0) {
        list.splice(idx, 1);
        toast('Removed from saved jobs.', 'info');
      } else {
        list.push(id);
        toast('Job saved to your list.', 'success');
      }
      localStorage.setItem(SAVED_KEY, JSON.stringify(list));
      return isSaved(id);
    }
  
    function getApplied() {
      try { return JSON.parse(localStorage.getItem(APPLIED_KEY)) || []; } catch { return []; }
    }
    function applyToJob(id) {
      const list = getApplied();
      if (list.find(a => a.id === id)) {
        toast('You already applied to this job (demo).', 'info');
        return;
      }
      list.push({ id, date: new Date().toISOString(), status: 'Applied' });
      localStorage.setItem(APPLIED_KEY, JSON.stringify(list));
      toast('Application submitted (demo).', 'success');
    }
  
    /* Bind save/apply buttons within a container */
    function bindJobCardActions(container) {
      container.querySelectorAll('[data-save]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const id = btn.dataset.save;
          const nowSaved = toggleSave(id);
          // Update all matching buttons on the page
          document.querySelectorAll(`[data-save="${id}"]`).forEach(b => {
            b.classList.toggle('saved', nowSaved);
            const icon = b.querySelector('i');
            if (icon) icon.className = nowSaved ? 'bi bi-bookmark-fill' : 'bi bi-bookmark';
          });
        });
      });
  
      container.querySelectorAll('[data-apply]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          applyToJob(btn.dataset.apply);
        });
      });
    }
  
    /* ------------------------------------------------------------------
       UTILITIES
       ------------------------------------------------------------------ */
    function formatDate(iso) {
      const d = new Date(iso);
      if (isNaN(d)) return iso;
      const diff = Math.floor((Date.now() - d) / (1000 * 60 * 60 * 24));
      if (diff <= 0) return 'today';
      if (diff === 1) return '1 day ago';
      if (diff < 30) return `${diff} days ago`;
      return d.toLocaleDateString();
    }
  
    function animateMatchBars() {
      document.querySelectorAll('.stg-progress .bar[data-bar]').forEach(el => {
        const pct = el.dataset.bar;
        requestAnimationFrame(() => { el.style.width = pct + '%'; });
      });
    }
  
    /* Navbar scroll shadow */
    document.addEventListener('scroll', () => {
      const nav = document.getElementById('stgNavbar');
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 8);
    });
  
    /* ------------------------------------------------------------------
       PUBLIC API
       ------------------------------------------------------------------ */
    return {
      CATEGORIES, COMPANIES, JOBS,
      toast,
      initPasswordToggles,
      bindFormValidation,
      renderCategories,
      renderRecommendedJobs,
      renderCompanies,
      renderJobDetail,
      bindJobCardActions,
      toggleSave, isSaved, getSaved,
      applyToJob, getApplied,
      formatDate,
      animateMatchBars
    };
  })();