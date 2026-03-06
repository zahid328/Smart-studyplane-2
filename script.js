document.addEventListener('DOMContentLoaded', () => {
  const htmlElement = document.documentElement;
  const body = document.body;
  const KEYS = {
    theme: 'smartStudyTheme',
    lang: 'smartStudyLang',
    goals: 'smartStudyGoals',
    subjects: 'smartStudySubjects',
    subscribed: 'smartStudySubscribed',
    xp: 'smartStudyXP',
    level: 'smartStudyLevel'
  };

  const i18n = {
    en: {
      skip_to_content: 'Skip to content', nav_home: 'Home', nav_dashboard: 'Dashboard', nav_planner: 'Study Planner', nav_analytics: 'Analytics', nav_optimizer: 'Optimizer', nav_timer: 'Timer', nav_faq: 'FAQ', nav_contact: 'Contact', nav_login: 'Login / Signup',
      hero_badge: 'Premium Productivity System', hero_title: 'Smartize Your Study - Save Time, Learn Better', hero_subtitle: 'Experience the next generation study system designed to maximize your focus, track progress, and optimize your learning habits.', hero_btn_start: 'Get Started', hero_btn_explore: 'Explore Features',
      kpi_focus: 'More Focus Time', kpi_completion: 'Avg. Goal Completion', kpi_consistency: 'Better Daily Consistency', focus_label: 'Focus Time', goals_done_label: 'Goals Completed',
      planner_title: 'Study Goal Manager', planner_subject: 'Subject', subj_math: 'Mathematics', subj_science: 'Science (Physics/Chem/Bio)', subj_computer: 'Computer Science', subj_literature: 'Literature / Languages', subj_other: 'Other', planner_subject_ph: 'Enter new subject name...', planner_book: 'Book / Topic Name', planner_book_ph: 'e.g. Algebra Chapter 2', planner_time: 'Deadline / Time', planner_desc: 'Description', planner_desc_ph: 'e.g. Complete summary', planner_set_goal: 'Set Goal', planner_targets: "Today's Targets",
      timer_title: 'Smart Timer', timer_auto_rest: 'Auto Rest', timer_focus_mode: 'Focus Mode',
      streak_copy: 'Keep going. You are building elite consistency.', suggestion_title: 'Smart AI Suggestion', suggestion_text: "You have not completed today's target yet. Try a focused 20-minute session now.", suggestion_cta: 'Start 20m Timer',
      analytics_title: 'Analytics Dashboard', analytics_progress: 'Overall Progress: 78%',
      optimizer_title: 'Smart Plan Optimizer', optimizer_subtitle: 'Auto-prioritize your pending goals and build a better study sequence in one click.', optimizer_generate: 'Generate Plan', optimizer_export: 'Export Calendar', optimizer_pending: 'Pending Goals', optimizer_focus: 'Estimated Focus Blocks', optimizer_completion: 'Completion Rate', optimizer_actions: 'Recommended Next Actions', optimizer_insight: 'AI Insight', optimizer_insight_default: 'Generate your plan to receive personalized study sequencing and time allocation.',
      testimonials_title: 'Trusted by ambitious students', testimonials_subtitle: 'Real outcomes from disciplined study workflows.',
      testimonial_1: '"I stopped jumping between random tasks. My weekly completion rate moved from 40% to 80% in one month."', testimonial_2: '"The timer and optimizer helped me prepare my board exams without burnout. The Urdu mode is a huge plus."', testimonial_3: '"Simple, fast, and actually useful. It feels like a serious productivity product, not just another to-do app."',
      faq_title: 'Frequently asked questions', faq_q1: 'How does SmartStudy help with consistency?', faq_a1: 'It combines goals, timer sessions, and analytics in one flow so your daily study plan stays focused and measurable.', faq_q2: 'Can I switch between English and Urdu?', faq_a2: 'Yes. Use the language toggle in the top navigation to switch instantly.', faq_q3: 'Is my data stored securely?', faq_a3: 'Your current demo setup stores data in your browser. For production, move sensitive data and subscriptions to a secure backend with authentication.',
      contact_title: 'Contact SmartStudy', contact_subtitle: 'Tell us your learning goals and get a tailored productivity setup.', contact_name: 'Name', contact_email: 'Email', contact_message: 'Message', contact_submit: 'Send Message',
      newsletter_title: 'Get weekly study insights', newsletter_subtitle: 'Join the newsletter for templates, strategy updates, and exam-focused study systems.', newsletter_submit: 'Subscribe',
      footer_desc: 'The premier productivity system for modern students. Achieve more with smart analytics and focused timer strategies.', footer_links: 'Quick Links', footer_privacy: 'Privacy Policy', footer_terms: 'Terms of Service', footer_contact: 'Contact Us', footer_help: 'Help Center', footer_follow: 'Follow Us', footer_bottom: 'Designed for the Future.',
      pricing_badge: 'Premium Plans', pricing_title: 'Choose the best plan for your learning goals', pricing_subtitle: 'Unlock advanced analytics, unlimited goals, and ad-free experience.', plan_free: 'Free Trial', plan_free_f1: 'Basic Study Planner', plan_free_f2: 'Standard Pomodoro Timer', plan_free_f3: 'Advanced Analytics', plan_free_cta: 'Start 7-Day Free Trial', plan_pro: 'Pro (6 Months)', plan_pro_f1: 'Everything in Free', plan_pro_f2: 'Advanced Analytics Dashboard', plan_pro_f3: 'Smart AI Suggestions', plan_pro_cta: 'Choose Pro', plan_elite: 'Elite (1 Year)', plan_best: 'Best Value', plan_elite_f1: 'All Pro Features', plan_elite_f2: 'Unlimited Goals & Streaks', plan_elite_f3: 'Priority Support', plan_elite_cta: 'Choose Elite',
      payment_badge: 'Secure Payment', payment_title: 'Complete your payment with EasyPaisa', payment_text: 'Please send PKR amount to the following EasyPaisa account to activate your subscription.', payment_account_title: 'Account Title: Zahidullah', payment_account_number: 'Account Number', payment_after: 'After sending payment, share your screenshot on WhatsApp. Once verified, you will receive an Unlock Code.', payment_whatsapp: 'Send Screenshot on WhatsApp', unlock_prompt: 'If you already have a code, enter it below:', unlock_btn: 'Unlock', unlock_error: 'Invalid code.',
      chat_title: 'Smart AI Assistant', chat_welcome: "Hello! I'm your Smart Study Assistant. Need help planning or understanding a topic?", chat_placeholder: 'Ask a question...'
    },
    ur: {
      skip_to_content: 'متن پر جائیں', nav_home: 'ہوم', nav_dashboard: 'ڈیش بورڈ', nav_planner: 'اسٹڈی پلانر', nav_analytics: 'تجزیات', nav_optimizer: 'آپٹیمائزر', nav_timer: 'ٹائمر', nav_faq: 'سوالات', nav_contact: 'رابطہ', nav_login: 'لاگ ان / سائن اپ',
      hero_badge: 'پریمیم پروڈکٹیوٹی سسٹم', hero_title: 'اپنی پڑھائی کو اسمارٹ بنائیں - وقت بچائیں، بہتر سیکھیں', hero_subtitle: 'جدید اسٹڈی سسٹم جو آپ کی توجہ، پیشرفت اور مستقل مزاجی کو بہتر بناتا ہے۔', hero_btn_start: 'شروع کریں', hero_btn_explore: 'فیچرز دیکھیں',
      kpi_focus: 'زیادہ فوکس ٹائم', kpi_completion: 'اوسط ہدف کی تکمیل', kpi_consistency: 'بہتر روزانہ مستقل مزاجی', focus_label: 'فوکس ٹائم', goals_done_label: 'اہداف مکمل',
      planner_title: 'اسٹڈی گول مینیجر', planner_subject: 'مضمون', subj_math: 'ریاضی', subj_science: 'سائنس', subj_computer: 'کمپیوٹر سائنس', subj_literature: 'ادب / زبان', subj_other: 'دیگر', planner_subject_ph: 'نیا مضمون لکھیں...', planner_book: 'کتاب / عنوان', planner_book_ph: 'مثال: الجبرا باب 2', planner_time: 'ڈیڈ لائن / وقت', planner_desc: 'تفصیل', planner_desc_ph: 'مثال: سمری مکمل کریں', planner_set_goal: 'گول سیٹ کریں', planner_targets: 'آج کے ٹارگٹس',
      timer_title: 'اسمارٹ ٹائمر', timer_auto_rest: 'آٹو ریسٹ', timer_focus_mode: 'فوکس موڈ',
      streak_copy: 'جاری رکھیں، آپ بہت اچھی مستقل مزاجی بنا رہے ہیں۔', suggestion_title: 'اسمارٹ AI تجویز', suggestion_text: 'آج کا ٹارگٹ ابھی مکمل نہیں ہوا۔ 20 منٹ کا فوکس سیشن شروع کریں۔', suggestion_cta: '20 منٹ ٹائمر شروع',
      analytics_title: 'تجزیاتی ڈیش بورڈ', analytics_progress: 'مجموعی پیشرفت: 78%',
      optimizer_title: 'اسمارٹ پلان آپٹیمائزر', optimizer_subtitle: 'ایک کلک میں زیر التوا اہداف کو ترجیح دیں اور بہتر اسٹڈی پلان بنائیں۔', optimizer_generate: 'پلان بنائیں', optimizer_export: 'کیلنڈر ایکسپورٹ', optimizer_pending: 'زیر التوا اہداف', optimizer_focus: 'تخمینی فوکس بلاکس', optimizer_completion: 'تکمیل کی شرح', optimizer_actions: 'پیش کردہ اگلے اقدامات', optimizer_insight: 'AI بصیرت', optimizer_insight_default: 'پلان بنائیں اور اپنی پڑھائی کے لیے بہتر ترتیب حاصل کریں۔',
      testimonials_title: 'کامیاب طلباء کا بھروسہ', testimonials_subtitle: 'بہتر اسٹڈی ورک فلو کے حقیقی نتائج۔', testimonial_1: '"ہفتہ وار تکمیل کی شرح ایک ماہ میں 40٪ سے 80٪ ہوگئی۔"', testimonial_2: '"ٹائمر اور آپٹیمائزر نے امتحان کی تیاری آسان بنا دی۔"', testimonial_3: '"سادہ، تیز اور واقعی مفید ایپ ہے۔"',
      faq_title: 'اکثر پوچھے گئے سوالات', faq_q1: 'اسمارٹ اسٹڈی مستقل مزاجی کیسے بہتر بناتا ہے؟', faq_a1: 'اہداف، ٹائمر اور تجزیات کو ایک ترتیب میں لا کر روزانہ کی پڑھائی کو ماپنے کے قابل بناتا ہے۔', faq_q2: 'کیا میں انگلش اور اردو میں تبدیل کر سکتا ہوں؟', faq_a2: 'جی ہاں، ٹاپ نیویگیشن سے زبان تبدیل کریں۔', faq_q3: 'کیا ڈیٹا محفوظ ہے؟', faq_a3: 'اس ڈیمو میں ڈیٹا براؤزر میں اسٹور ہوتا ہے۔ پروڈکشن کے لیے محفوظ بیک اینڈ ضروری ہے۔',
      contact_title: 'اسمارٹ اسٹڈی سے رابطہ', contact_subtitle: 'اپنے سیکھنے کے اہداف شئیر کریں اور بہتر سیٹ اپ حاصل کریں۔', contact_name: 'نام', contact_email: 'ای میل', contact_message: 'پیغام', contact_submit: 'پیغام بھیجیں',
      newsletter_title: 'ہفتہ وار اسٹڈی ٹپس حاصل کریں', newsletter_subtitle: 'ٹیمپلیٹس اور امتحان کی حکمت عملی کی اپ ڈیٹس پائیں۔', newsletter_submit: 'سبسکرائب',
      footer_desc: 'جدید طلباء کے لیے پریمیم پروڈکٹیوٹی سسٹم۔', footer_links: 'فوری لنکس', footer_privacy: 'پرائیویسی پالیسی', footer_terms: 'سروس کی شرائط', footer_contact: 'ہم سے رابطہ کریں', footer_help: 'ہیلپ سینٹر', footer_follow: 'ہمارے ساتھ جڑیں', footer_bottom: 'مستقبل کے لیے ڈیزائن کیا گیا۔',
      pricing_badge: 'پریمیم پلانز', pricing_title: 'اپنے اہداف کے لیے بہترین پلان منتخب کریں', pricing_subtitle: 'ایڈوانس تجزیات اور لامحدود اہداف کو ان لاک کریں۔', plan_free: 'مفت ٹرائل', plan_free_f1: 'بنیادی اسٹڈی پلانر', plan_free_f2: 'اسٹینڈرڈ پوموڈورو ٹائمر', plan_free_f3: 'اعلیٰ تجزیات', plan_free_cta: '7 دن کا ٹرائل شروع کریں', plan_pro: 'پرو (6 ماہ)', plan_pro_f1: 'مفت پلان کی تمام خصوصیات', plan_pro_f2: 'ایڈوانس تجزیاتی ڈیش بورڈ', plan_pro_f3: 'اسمارٹ AI تجاویز', plan_pro_cta: 'پرو منتخب کریں', plan_elite: 'ایلیٹ (1 سال)', plan_best: 'بہترین قیمت', plan_elite_f1: 'تمام پرو فیچرز', plan_elite_f2: 'لامحدود اہداف اور اسٹریکس', plan_elite_f3: 'ترجیحی سپورٹ', plan_elite_cta: 'ایلیٹ منتخب کریں',
      payment_badge: 'محفوظ ادائیگی', payment_title: 'ایزی پیسہ سے ادائیگی مکمل کریں', payment_text: 'سبسکرپشن ایکٹیویٹ کرنے کے لیے رقم ارسال کریں۔', payment_account_title: 'اکاؤنٹ ٹائٹل: زاہد اللہ', payment_account_number: 'اکاؤنٹ نمبر', payment_after: 'رقم بھیجنے کے بعد اسکرین شاٹ واٹس ایپ پر شئیر کریں۔', payment_whatsapp: 'اسکرین شاٹ واٹس ایپ پر شئیر کریں', unlock_prompt: 'اگر کوڈ ہے تو نیچے درج کریں:', unlock_btn: 'ان لاک', unlock_error: 'غلط کوڈ۔',
      chat_title: 'اسمارٹ AI اسسٹنٹ', chat_welcome: 'سلام! میں آپ کا اسمارٹ اسٹڈی اسسٹنٹ ہوں۔', chat_placeholder: 'سوال لکھیں...'
    }
  };

  let currentLang = localStorage.getItem(KEYS.lang) || 'en';
  const clean = (v, l = 180) => String(v || '').replace(/[<>"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, l);
  const showAlert = (m) => window.alert(m);

  const applyTranslations = (lang) => {
    currentLang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (i18n[lang] && i18n[lang][k]) el.textContent = i18n[lang][k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (i18n[lang] && i18n[lang][k]) el.placeholder = i18n[lang][k];
    });
    const langText = document.getElementById('lang-text');
    if (langText) langText.textContent = lang === 'ur' ? 'English' : 'Urdu';
    htmlElement.lang = lang;
    htmlElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    body.classList.toggle('urdu-active', lang === 'ur');
  };

  document.querySelectorAll('.ripple-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const r = btn.getBoundingClientRect();
      const dot = document.createElement('span');
      dot.className = 'ripple-element';
      dot.style.left = `${e.clientX - r.left}px`;
      dot.style.top = `${e.clientY - r.top}px`;
      btn.appendChild(dot);
      setTimeout(() => dot.remove(), 600);
    });
  });

  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { navLinks.classList.remove('open'); navToggle.setAttribute('aria-expanded', 'false'); }));
  }

  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem(KEYS.theme) || 'dark';
  htmlElement.setAttribute('data-theme', savedTheme);
  if (themeToggle) {
    const icon = themeToggle.querySelector('i');
    if (icon) icon.className = savedTheme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    themeToggle.addEventListener('click', () => {
      const next = htmlElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      htmlElement.setAttribute('data-theme', next);
      localStorage.setItem(KEYS.theme, next);
      if (icon) icon.className = next === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
      if (window.weeklyChartInstance && window.subjectChartInstance) {
        Chart.defaults.color = next === 'dark' ? '#9fb0c7' : '#5a667a';
        window.weeklyChartInstance.update();
        window.subjectChartInstance.update();
      }
    });
  }

  const reveal = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach((e) => reveal.observe(e));

  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) langToggle.addEventListener('click', () => { const next = currentLang === 'en' ? 'ur' : 'en'; localStorage.setItem(KEYS.lang, next); applyTranslations(next); renderAllGoals(); });
  applyTranslations(currentLang);

  const goalForm = document.getElementById('goal-form');
  const goalList = document.getElementById('goal-list');
  const goalSubjectSelect = document.getElementById('goal-subject');
  const customSubjBox = document.getElementById('custom-subject-box');
  const customSubjInput = document.getElementById('custom-subject-input');
  const btnAddCustomSubj = document.getElementById('btn-add-custom-subject');
  const btnSaveCustomSubj = document.getElementById('btn-save-custom-subject');
  const btnCancelCustomSubj = document.getElementById('btn-cancel-custom-subject');
  const btnDeleteCustomSubj = document.getElementById('btn-delete-custom-subject');
  const aiGenerateBtn = document.getElementById('ai-generate-goal');
  const goalDescInput = document.getElementById('goal-desc');

  let customSubjects = JSON.parse(localStorage.getItem(KEYS.subjects) || '[]');
  let myGoals = JSON.parse(localStorage.getItem(KEYS.goals) || '[]');
  if (!Array.isArray(myGoals) || !myGoals.length) myGoals = [{ id: 1, subject: 'Science', topic: 'Physics Ch 5', desc: 'Read Chapter', time: '14:00', done: false }, { id: 2, subject: 'Math', topic: 'Calculus', desc: 'Solve Exercises', time: '16:00', done: false }];
  const saveGoals = () => localStorage.setItem(KEYS.goals, JSON.stringify(myGoals));

  const mins = (v) => {
    if (!v || !v.includes(':')) return 24 * 60;
    const [h, m] = v.split(':').map(Number);
    return Number.isNaN(h) || Number.isNaN(m) ? 24 * 60 : h * 60 + m;
  };
  const priority = (goal, rank) => (goal.time && mins(goal.time) <= 12 * 60) || rank < 2 ? 'high' : rank < 5 ? 'medium' : 'low';

  const pendingCount = document.getElementById('opt-pending-count');
  const focusBlocks = document.getElementById('opt-focus-blocks');
  const completionRate = document.getElementById('opt-completion-rate');
  const optActions = document.getElementById('opt-next-actions');
  const optInsight = document.getElementById('opt-insight-text');

  const populateCustomSubjects = () => {
    if (!goalSubjectSelect) return;
    Array.from(goalSubjectSelect.querySelectorAll('.custom-option')).forEach((n) => n.remove());
    customSubjects.forEach((s) => {
      const o = document.createElement('option');
      o.value = s;
      o.textContent = s;
      o.className = 'custom-option';
      goalSubjectSelect.appendChild(o);
    });
    const selected = goalSubjectSelect.options[goalSubjectSelect.selectedIndex];
    if (btnDeleteCustomSubj) btnDeleteCustomSubj.classList.toggle('hide', !(selected && selected.classList.contains('custom-option')));
  };

  if (goalSubjectSelect) goalSubjectSelect.addEventListener('change', populateCustomSubjects);
  populateCustomSubjects();

  if (btnAddCustomSubj && customSubjBox && customSubjInput) btnAddCustomSubj.addEventListener('click', () => { customSubjBox.classList.remove('hide'); customSubjInput.focus(); });
  if (btnCancelCustomSubj && customSubjBox && customSubjInput) btnCancelCustomSubj.addEventListener('click', () => { customSubjBox.classList.add('hide'); customSubjInput.value = ''; });

  if (btnSaveCustomSubj && customSubjInput) {
    btnSaveCustomSubj.addEventListener('click', () => {
      const v = clean(customSubjInput.value, 40);
      if (v.length < 2) return showAlert(currentLang === 'ur' ? 'مضمون کا نام کم از کم 2 حروف کا ہونا چاہیے۔' : 'Subject name must be at least 2 characters.');
      if (!customSubjects.includes(v)) customSubjects.push(v);
      localStorage.setItem(KEYS.subjects, JSON.stringify(customSubjects));
      populateCustomSubjects();
      if (goalSubjectSelect) goalSubjectSelect.value = v;
      customSubjBox.classList.add('hide');
      customSubjInput.value = '';
    });
  }

  if (btnDeleteCustomSubj && goalSubjectSelect) {
    btnDeleteCustomSubj.addEventListener('click', () => {
      const toDelete = goalSubjectSelect.value;
      if (!toDelete) return;
      if (!confirm(currentLang === 'ur' ? `کیا آپ '${toDelete}' حذف کرنا چاہتے ہیں؟` : `Delete '${toDelete}'?`)) return;
      customSubjects = customSubjects.filter((x) => x !== toDelete);
      localStorage.setItem(KEYS.subjects, JSON.stringify(customSubjects));
      goalSubjectSelect.selectedIndex = 0;
      populateCustomSubjects();
    });
  }

  if (aiGenerateBtn && goalDescInput && goalSubjectSelect) {
    aiGenerateBtn.addEventListener('click', () => {
      aiGenerateBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
      setTimeout(() => {
        const map = {
          Math: currentLang === 'ur' ? '10 ایڈوانس الجبرا سوالات حل کریں' : 'Complete 10 advanced algebraic equations',
          Science: currentLang === 'ur' ? 'کوانٹم فزکس باب 2 دہرائیں' : 'Review quantum physics principles chapter 2',
          Computer: currentLang === 'ur' ? 'CSS Grid سے ریسپانسو جزو بنائیں' : 'Build a responsive component using CSS Grid',
          Literature: currentLang === 'ur' ? '3 جدید نظموں کا تجزیہ کریں' : 'Read and analyze 3 poems of modern literature',
          Other: currentLang === 'ur' ? 'نوٹس ترتیب دیں اور شیڈول بنائیں' : 'Organize study notes and prepare schedule'
        };
        goalDescInput.value = map[goalSubjectSelect.value] || map.Other;
        aiGenerateBtn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i>';
      }, 600);
    });
  }

  const updateOptimizer = (toast = false) => {
    if (!pendingCount || !optActions || !optInsight) return;
    const done = myGoals.filter((g) => g.done).length;
    const pending = myGoals.filter((g) => !g.done).sort((a, b) => mins(a.time) - mins(b.time));
    const total = myGoals.length;
    const completion = total ? Math.round((done / total) * 100) : 0;
    const blocks = Math.max(1, Math.ceil(pending.length * 1.2));
    pendingCount.textContent = String(pending.length);
    if (focusBlocks) focusBlocks.textContent = String(blocks);
    if (completionRate) completionRate.textContent = `${completion}%`;
    optActions.innerHTML = '';

    if (!pending.length) {
      const li = document.createElement('li');
      li.innerHTML = `<span>${currentLang === 'ur' ? 'تمام اہداف مکمل ہو گئے۔ بہت اچھا کام.' : 'All goals completed for now. Great job.'}</span><span class="optimizer-tag low">Done</span>`;
      optActions.appendChild(li);
      optInsight.textContent = currentLang === 'ur' ? 'تسلسل برقرار رکھیں: 15 منٹ کا ریویژن سیشن چلائیں۔' : 'Maintain momentum with a 15-minute revision session.';
      return;
    }

    pending.slice(0, 5).forEach((goal, i) => {
      const p = priority(goal, i);
      const label = currentLang === 'ur' ? (p === 'high' ? 'High' : p === 'medium' ? 'Medium' : 'Low') : (p === 'high' ? 'High' : p === 'medium' ? 'Medium' : 'Low');
      const li = document.createElement('li');
      li.innerHTML = `<span>${goal.subject} - ${goal.topic || goal.desc} (${goal.time || 'No time'})</span><span class="optimizer-tag ${p}">${label}</span>`;
      optActions.appendChild(li);
    });

    const urgent = pending.filter((g) => mins(g.time) <= 12 * 60).length;
    optInsight.textContent = currentLang === 'ur'
      ? (urgent ? `آپ کے ${urgent} اہم اہداف ہیں۔ سب سے پہلے ڈیڈ لائن کے قریب والے مکمل کریں۔` : 'کام کا بوجھ متوازن ہے۔ فوکس بلاکس کے ساتھ جاری رکھیں۔')
      : (urgent ? `You have ${urgent} urgent goal(s). Start with nearest deadlines.` : 'Your workload is balanced. Continue with focused blocks.');

    if (toast) showAlert(currentLang === 'ur' ? 'آپٹیمائزر پلان اپ ڈیٹ ہو گیا۔' : 'Optimizer plan generated successfully.');
  };

  const renderGoal = (goal) => {
    if (!goalList) return;
    const li = document.createElement('li');
    li.className = `goal-item${goal.done ? ' done' : ''}`;
    li.innerHTML = `<div class="goal-info"><div style="display:flex;gap:.45rem;align-items:baseline;"><span class="goal-subject">${goal.subject}</span><span style="font-size:.8rem;background:rgba(128,128,128,.2);padding:2px 6px;border-radius:4px;">${goal.topic || 'N/A'}</span></div><span class="goal-desc">${goal.desc}</span></div><div style="display:grid;justify-items:end;gap:.2rem;"><span class="goal-time-badge"><i class="fa-regular fa-clock"></i> ${goal.time || '--:--'}</span><div style="display:flex;gap:.45rem;"><button type="button" class="icon-btn text-danger btn-delete"><i class="fa-solid fa-trash"></i></button><button type="button" class="icon-btn text-green btn-complete"><i class="fa-${goal.done ? 'solid' : 'regular'} fa-circle-check"></i></button></div></div>`;
    li.querySelector('.btn-delete').addEventListener('click', () => {
      if (!confirm(currentLang === 'ur' ? 'کیا آپ اس ہدف کو حذف کرنا چاہتے ہیں؟' : 'Delete this goal?')) return;
      myGoals = myGoals.filter((g) => g.id !== goal.id);
      saveGoals();
      renderAllGoals();
    });
    li.querySelector('.btn-complete').addEventListener('click', () => {
      goal.done = !goal.done;
      saveGoals();
      renderAllGoals();
      if (goal.done && typeof window.addXP === 'function') window.addXP(50);
    });
    goalList.appendChild(li);
  };

  const renderAllGoals = () => {
    if (!goalList) return;
    goalList.innerHTML = '';
    if (!myGoals.length) {
      const li = document.createElement('li');
      li.className = 'goal-item';
      li.textContent = currentLang === 'ur' ? 'آج کا کوئی ہدف نہیں۔ فارم سے نیا ہدف شامل کریں۔' : 'No goals for today. Add a new one from the form.';
      goalList.appendChild(li);
    } else {
      myGoals.forEach(renderGoal);
    }
    updateOptimizer(false);
  };

  if (goalForm) {
    goalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const subject = clean((goalSubjectSelect && goalSubjectSelect.value) || 'Other', 40);
      const topic = clean((document.getElementById('goal-topic') || {}).value || '', 80);
      const time = (document.getElementById('goal-time') || {}).value || '';
      const desc = clean((document.getElementById('goal-desc') || {}).value || '', 120);
      if (!subject || !topic || !time || !desc) return showAlert(currentLang === 'ur' ? 'براہ کرم تمام فیلڈز درست طریقے سے پُر کریں۔' : 'Please complete all fields correctly.');
      myGoals.push({ id: Date.now(), subject, topic, time, desc, done: false });
      saveGoals();
      renderAllGoals();
      goalForm.reset();
      if (goalSubjectSelect) goalSubjectSelect.selectedIndex = 0;
    });
  }
  renderAllGoals();

  const genPlan = document.getElementById('generate-optimizer-plan');
  if (genPlan) genPlan.addEventListener('click', () => updateOptimizer(true));

  const exportPlan = document.getElementById('export-plan-ics');
  const fmt = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}${String(d.getSeconds()).padStart(2, '0')}`;
  if (exportPlan) {
    exportPlan.addEventListener('click', () => {
      const pending = myGoals.filter((g) => !g.done);
      if (!pending.length) return showAlert(currentLang === 'ur' ? 'ایکسپورٹ کے لیے کوئی زیر التوا ہدف نہیں۔' : 'No pending goals available to export.');
      const now = new Date();
      const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const events = pending.map((g, i) => {
        const m = mins(g.time);
        const start = new Date(base);
        start.setMinutes(m === 24 * 60 ? (9 * 60 + i * 45) : m);
        const end = new Date(start);
        end.setMinutes(end.getMinutes() + 45);
        return ['BEGIN:VEVENT', `UID:goal-${g.id}@smartstudy`, `DTSTAMP:${fmt(now)}`, `DTSTART:${fmt(start)}`, `DTEND:${fmt(end)}`, `SUMMARY:${g.subject} - ${g.topic || 'Study Session'}`, `DESCRIPTION:${g.desc || 'Planned from SmartStudy Optimizer'}`, 'END:VEVENT'].join('\r\n');
      });
      const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SmartStudy//Optimizer//EN', ...events, 'END:VCALENDAR'].join('\r\n');
      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'smartstudy-plan.ics';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  let timerInterval = null;
  let timeLeft = 25 * 60;
  let totalTime = 25 * 60;
  let currentMode = 'pomodoro';
  let isRunning = false;
  const timeDisplay = document.getElementById('time-display');
  const progressCircle = document.getElementById('timer-progress');
  const circ = 615;
  const modePomodoro = document.getElementById('mode-pomodoro');
  const modeBreak = document.getElementById('mode-break');
  const modeCustom = document.getElementById('mode-custom');
  const customWrap = document.getElementById('custom-time-inputs');
  const customMin = document.getElementById('custom-minutes');
  const applyCustom = document.getElementById('apply-custom-time');
  const startBtn = document.getElementById('timer-start');
  const pauseBtn = document.getElementById('timer-pause');
  const resetBtn = document.getElementById('timer-reset');
  const autoRest = document.getElementById('auto-rest-checkbox');

  const paintTimer = () => {
    if (!timeDisplay || !progressCircle) return;
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;
    timeDisplay.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    progressCircle.style.strokeDashoffset = circ - (timeLeft / totalTime) * circ;
  };

  const notify = (title, txt) => {
    if ('Notification' in window && Notification.permission === 'granted') new Notification(title, { body: txt });
    else showAlert(`${title}: ${txt}`);
  };

  const pauseTimer = () => { isRunning = false; clearInterval(timerInterval); timerInterval = null; document.querySelector('.timer-circle')?.classList.remove('pulse-subtle'); };
  const resetTimer = () => { pauseTimer(); timeLeft = totalTime; paintTimer(); };

  const setMode = (mode, m, btn) => {
    document.querySelectorAll('.timer-mode-toggle .mode-btn').forEach((b) => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    if (mode !== 'custom' && customWrap) customWrap.classList.add('hide');
    currentMode = mode;
    totalTime = Math.max(60, m * 60);
    timeLeft = totalTime;
    resetTimer();
  };

  const startTimer = () => {
    if (isRunning) return;
    isRunning = true;
    document.querySelector('.timer-circle')?.classList.add('pulse-subtle');
    timerInterval = setInterval(() => {
      timeLeft -= 1;
      paintTimer();
      if (timeLeft > 0) return;
      pauseTimer();
      if (currentMode === 'pomodoro' || currentMode === 'custom') {
        if (typeof window.addXP === 'function') window.addXP(Math.round(totalTime / 60) * 10);
        notify(currentLang === 'ur' ? 'اسٹڈی سیشن مکمل' : 'Study Session Complete', currentLang === 'ur' ? 'اب تھوڑا وقفہ لیں۔' : 'Time to take a short break.');
        if (autoRest && autoRest.checked) { setMode('break', 5, modeBreak); startTimer(); }
      } else {
        notify(currentLang === 'ur' ? 'وقفہ ختم' : 'Break Over', currentLang === 'ur' ? 'اب پڑھائی دوبارہ شروع کریں۔' : 'Back to your study session.');
        if (autoRest && autoRest.checked) { setMode('pomodoro', 25, modePomodoro); startTimer(); }
      }
    }, 1000);
  };

  modePomodoro?.addEventListener('click', () => setMode('pomodoro', 25, modePomodoro));
  modeBreak?.addEventListener('click', () => setMode('break', 5, modeBreak));
  modeCustom?.addEventListener('click', () => { customWrap?.classList.remove('hide'); document.querySelectorAll('.timer-mode-toggle .mode-btn').forEach((b) => b.classList.remove('active')); modeCustom.classList.add('active'); currentMode = 'custom'; });
  applyCustom?.addEventListener('click', () => setMode('custom', Math.min(180, Math.max(1, parseInt(customMin.value, 10) || 25)), modeCustom));
  startBtn?.addEventListener('click', startTimer);
  pauseBtn?.addEventListener('click', pauseTimer);
  resetBtn?.addEventListener('click', resetTimer);
  paintTimer();
  document.getElementById('focus-mode-btn')?.addEventListener('click', async () => {
    try {
      const section = document.getElementById('timer-section');
      if (!section) return;
      if (!document.fullscreenElement) await section.requestFullscreen();
      else await document.exitFullscreen();
    } catch (_) {
      showAlert(currentLang === 'ur' ? 'فل اسکرین میسر نہیں ہے۔' : 'Fullscreen is not available.');
    }
  });

  if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => null);

  if (window.Chart && document.getElementById('weeklyChart') && document.getElementById('subjectChart')) {
    Chart.defaults.color = htmlElement.getAttribute('data-theme') === 'dark' ? '#9fb0c7' : '#5a667a';
    Chart.defaults.font.family = "'Outfit', sans-serif";
    const wCtx = document.getElementById('weeklyChart').getContext('2d');
    const g = wCtx.createLinearGradient(0, 0, 0, 360);
    g.addColorStop(0, 'rgba(21,112,239,0.45)');
    g.addColorStop(1, 'rgba(21,112,239,0.05)');
    window.weeklyChartInstance = new Chart(wCtx, {
      type: 'line',
      data: { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], datasets: [{ label: 'Study Hours', data: [3.5, 4.2, 3.8, 5.5, 4.0, 6.2, 2.5], borderColor: '#1570ef', backgroundColor: g, borderWidth: 3, tension: 0.35, fill: true, pointRadius: 3, pointBackgroundColor: '#0ea5a4' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { beginAtZero: true, grid: { color: 'rgba(148,163,184,0.2)' } } } }
    });
    const sCtx = document.getElementById('subjectChart').getContext('2d');
    window.subjectChartInstance = new Chart(sCtx, {
      type: 'doughnut',
      data: { labels: ['Math', 'Science', 'Computer', 'Literature'], datasets: [{ data: [35, 25, 25, 15], backgroundColor: ['#1570ef', '#0ea5a4', '#f97316', '#22c55e'], borderWidth: 0 }] },
      options: { responsive: true, maintainAspectRatio: false, cutout: '72%', plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } } }
    });
  }

  setTimeout(() => document.getElementById('smart-suggestion')?.classList.remove('hide'), 2500);
  document.getElementById('accept-suggestion')?.addEventListener('click', () => {
    document.getElementById('timer-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    totalTime = 20 * 60;
    timeLeft = totalTime;
    paintTimer();
    startTimer();
    document.getElementById('smart-suggestion')?.classList.add('hide');
  });

  let isSubscribed = localStorage.getItem(KEYS.subscribed) === 'true';
  const dashboard = document.getElementById('dashboard');
  if (dashboard && isSubscribed) dashboard.classList.remove('locked', 'hide');

  const pricingModal = document.getElementById('pricing-modal');
  const paymentModal = document.getElementById('payment-modal');
  const showModal = (m) => m?.classList.remove('hide');
  const hideModal = (m) => m?.classList.add('hide');
  const access = (e) => {
    if (!isSubscribed) {
      e?.preventDefault();
      return showModal(pricingModal);
    }
    dashboard?.scrollIntoView({ behavior: 'smooth' });
  };

  document.getElementById('login-btn')?.addEventListener('click', () => showModal(pricingModal));
  document.getElementById('hero-get-started')?.addEventListener('click', access);
  document.getElementById('hero-explore')?.addEventListener('click', access);
  document.getElementById('close-modal')?.addEventListener('click', () => hideModal(pricingModal));
  document.getElementById('close-payment-modal')?.addEventListener('click', () => hideModal(paymentModal));
  window.addEventListener('click', (e) => { if (e.target === pricingModal) hideModal(pricingModal); if (e.target === paymentModal) hideModal(paymentModal); });

  const paymentAmountDisplay = document.getElementById('payment-amount-display');
  document.querySelectorAll('.plan-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-plan');
      if (type === 'free') {
        isSubscribed = true;
        localStorage.setItem(KEYS.subscribed, 'true');
        hideModal(pricingModal);
        dashboard?.classList.remove('locked', 'hide');
        showAlert(currentLang === 'ur' ? '7 دن کا ٹرائل ایکٹیویٹ ہو گیا۔' : '7-Day free trial activated.');
        return setTimeout(() => dashboard?.scrollIntoView({ behavior: 'smooth' }), 250);
      }
      if (paymentAmountDisplay) paymentAmountDisplay.textContent = `PKR ${btn.getAttribute('data-amount') || '0'}`;
      hideModal(pricingModal);
      setTimeout(() => showModal(paymentModal), 160);
    });
  });

  const unlockBtn = document.getElementById('submit-unlock-code');
  const unlockInput = document.getElementById('unlock-code-input');
  const unlockError = document.getElementById('unlock-error');
  if (unlockBtn && unlockInput && unlockError) {
    unlockBtn.addEventListener('click', () => {
      const code = clean(unlockInput.value, 24).toUpperCase();
      const valid = ['ZAHID2026', 'SMARTSTUDYVIP', 'MZ2026'];
      if (!valid.includes(code)) {
        unlockError.classList.remove('hide');
        unlockInput.value = '';
        return;
      }
      unlockError.classList.add('hide');
      isSubscribed = true;
      localStorage.setItem(KEYS.subscribed, 'true');
      hideModal(paymentModal);
      dashboard?.classList.remove('locked', 'hide');
      showAlert(currentLang === 'ur' ? 'رسائی مل گئی۔' : 'Access granted.');
    });
  }

  const copyBtn = document.getElementById('copy-number');
  const payNum = document.getElementById('easypaisa-number');
  if (copyBtn && payNum) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(payNum.textContent || '');
        const icon = copyBtn.querySelector('i');
        if (icon) { icon.className = 'fa-solid fa-check'; setTimeout(() => { icon.className = 'fa-regular fa-copy'; }, 1200); }
      } catch (_) {
        showAlert(currentLang === 'ur' ? 'کاپی کرنے میں ناکامی۔' : 'Unable to copy.');
      }
    });
  }

  let xp = parseInt(localStorage.getItem(KEYS.xp), 10) || 650;
  let level = parseInt(localStorage.getItem(KEYS.level), 10) || 5;
  const paintXP = () => {
    const req = level * 200;
    document.getElementById('current-xp') && (document.getElementById('current-xp').textContent = String(xp));
    document.getElementById('next-level-xp') && (document.getElementById('next-level-xp').textContent = String(req));
    document.getElementById('user-level') && (document.getElementById('user-level').textContent = String(level));
    document.getElementById('xp-progress') && (document.getElementById('xp-progress').style.width = `${Math.min(100, (xp / req) * 100)}%`);
  };
  window.addXP = (amount) => {
    xp += amount;
    const req = level * 200;
    if (xp >= req) {
      level += 1;
      xp -= req;
      notify(currentLang === 'ur' ? 'لیول اپ' : 'Level Up', currentLang === 'ur' ? `مبارک ہو، اب آپ لیول ${level} پر ہیں` : `Congratulations, level ${level}`);
    }
    localStorage.setItem(KEYS.xp, String(xp));
    localStorage.setItem(KEYS.level, String(level));
    paintXP();
  };
  paintXP();

  const chatToggle = document.getElementById('ai-chat-toggle');
  const chatWidget = document.getElementById('ai-chat-widget');
  const chatClose = document.getElementById('close-chat');
  const chatSend = document.getElementById('send-chat');
  const chatInput = document.getElementById('chat-input');
  const chatMessages = document.getElementById('chat-messages');
  const addMsg = (txt, ai = false) => {
    if (!chatMessages) return;
    const box = document.createElement('div');
    box.className = `message ${ai ? 'ai-message' : 'user-message'}`;
    const p = document.createElement('p');
    p.textContent = clean(txt, 320);
    box.appendChild(p);
    chatMessages.appendChild(box);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };
  const replies = {
    en: ['Use 25-minute deep focus blocks.', 'Try active recall after each topic.', 'Start with the hardest task first.', 'Break big topics into 3 milestones.'],
    ur: ['25 منٹ کے فوکس بلاکس استعمال کریں۔', 'ہر ٹاپک کے بعد دوبارہ دہرانے کی کوشش کریں۔', 'سب سے مشکل کام سے شروع کریں۔', 'بڑے عنوانات کو 3 حصوں میں تقسیم کریں۔']
  };
  const send = () => {
    const txt = clean(chatInput?.value || '', 300);
    if (!txt) return;
    addMsg(txt, false);
    chatInput.value = '';
    setTimeout(() => addMsg((replies[currentLang] || replies.en)[Math.floor(Math.random() * 4)], true), 500);
  };
  chatToggle?.addEventListener('click', () => { chatWidget?.classList.toggle('hide'); if (!chatWidget?.classList.contains('hide')) chatInput?.focus(); });
  chatClose?.addEventListener('click', () => chatWidget?.classList.add('hide'));
  chatSend?.addEventListener('click', send);
  chatInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });

  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const contactForm = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-feedback');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = clean(document.getElementById('contact-name')?.value || '', 80);
    const email = clean(document.getElementById('contact-email')?.value || '', 120);
    const message = clean(document.getElementById('contact-message')?.value || '', 500);
    if (name.length < 2 || !emailOk(email) || message.length < 10) {
      if (contactFeedback) contactFeedback.textContent = currentLang === 'ur' ? 'درست تفصیلات درج کریں (نام، صحیح ای میل، 10 سے زائد حروف کا پیغام)۔' : 'Please enter valid details (name, valid email, and message of at least 10 characters).';
      return;
    }
    if (contactFeedback) contactFeedback.textContent = currentLang === 'ur' ? 'شکریہ! آپ کا پیغام موصول ہو گیا ہے۔' : 'Thanks! Your message has been recorded.';
    contactForm.reset();
  });

  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterFeedback = document.getElementById('newsletter-feedback');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = clean(document.getElementById('newsletter-email')?.value || '', 120);
    if (!emailOk(email)) {
      if (newsletterFeedback) newsletterFeedback.textContent = currentLang === 'ur' ? 'درست ای میل درج کریں۔' : 'Please enter a valid email address.';
      return;
    }
    if (newsletterFeedback) newsletterFeedback.textContent = currentLang === 'ur' ? 'سبسکرپشن کامیاب رہی۔ شکریہ۔' : 'Subscription successful. Thank you.';
    newsletterForm.reset();
  });

  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => null));
});

