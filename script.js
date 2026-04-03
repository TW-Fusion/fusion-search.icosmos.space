/**
 * FusionSearch Landing Page
 * - Terminal typing animation in hero
 * - Scroll-triggered fade-in animations
 * - Mobile nav toggle
 * - i18n language detection and switching
 */

(function () {
  'use strict';

  // ========================================
  // i18n Translations
  // ========================================
  var translations = {
    zh: {
      // Nav
      nav_features: '功能',
      nav_how_it_works: '工作原理',
      nav_compare: '对比',
      nav_star: 'Star',
      nav_get_started: '开始使用',

      // Hero
      hero_badge: '开源 &middot; MIT 许可证',
      hero_title: '别再租用你的搜索了。',
      hero_sub: 'FusionSearch 是一个你真正拥有的开源 Web 搜索和内容提取 API。兼容 Tavily。30 秒内部署 Docker。永远零 API 费用。',
      hero_cta_docker: 'docker compose up',
      hero_cta_github: '在 GitHub 上查看',
      terminal_title: '终端',

      // Trust bar
      trust_self_hosted: '自托管',
      trust_tests: '110 项测试通过',
      trust_docker: 'Docker 就绪',
      trust_license: 'MIT 许可证',
      trust_compatible: 'Tavily 兼容',

      // Problem
      problem_title: '每个 AI 代理都需要网络搜索。<br><span class="text-accent">为什么要租用？</span>',
      problem_api_bills_title: 'API 费用快速累积',
      problem_api_bills_desc: 'Tavily 按搜索收费。扩展你的代理规模，看着成本爆炸。FusionSearch 每次查询零成本。',
      problem_data_title: '你的数据，他们的服务器',
      problem_data_desc: '你发送的每个搜索查询都会经过别人的基础设施。自托管，让你的数据留在它该在的地方。',
      problem_rate_limits_title: '速率限制会杀死你的代理',
      problem_rate_limits_desc: '任务中途碰到速率限制，你的 AI 代理就会停滞。你的服务器，你的规则，没有限制。',

      // Swap
      swap_title: '已经在使用 Tavily？<br><span class="text-accent">只需改一行。</span>',
      swap_sub: 'FusionSearch 是 Tavily 的直接替代品。相同的 API 格式，相同的响应格式。只需更改 URL。',
      swap_label_before: '之前',
      swap_label_after: '之后',
      swap_note: '就这样。你现有的代码、现有的代理——它们都能正常工作。',

      // How it works
      hiw_title: '三步即可运行。',
      hiw_step1_title: '部署',
      hiw_step1_desc: '三个服务自动启动：API、SearXNG 和 Redis。',
      hiw_step2_title: '搜索',
      hiw_step2_desc: '获取结构化搜索结果，包含标题、URL、摘要和相关性评分。',
      hiw_step3_title: '提取和回答',
      hiw_step3_desc: '获取完整的页面内容提取和带引用来源的 AI 生成回答。',

      // Features
      features_title: '你需要的一切。<br><span class="text-muted">没有多余的。</span>',
      feat_search_engines_title: '70+ 搜索引擎',
      feat_search_engines_desc: 'SearXNG 聚合来自 Google、Bing、DuckDuckGo 等 70 多个搜索引擎的结果。SearXNG 不可用时自动回退到 DuckDuckGo。',
      feat_extraction_title: '内容提取',
      feat_extraction_desc: '多层管道，使用 trafilatura（F1: 0.958）和 readability-lxml 回退。从任何 URL 获取干净的 markdown 或文本。',
      feat_ai_title: 'AI 回答',
      feat_ai_desc: '设置 <code>include_answer: true</code> 获取 LLM 合成的带引用来源的回答。支持 Ollama、OpenAI、Groq 或任何 OpenAI 兼容 API。',
      feat_sse_title: 'SSE 流式传输',
      feat_sse_desc: '通过 Server-Sent Events 实时获取结果。结果到达即推送——无需等待完整响应。',
      feat_cache_title: 'Redis 缓存',
      feat_cache_desc: '管道批量查询、可配置 TTL、过期缓存优雅降级。重复查询快速响应。',
      feat_prod_title: '生产就绪',
      feat_prod_desc: '熔断器、指数退避重试、每域名速率限制、轮换 User-Agent，以及 4 worker 的 Gunicorn。',
      feat_rerank_title: '结果重排序',
      feat_rerank_desc: 'FlashRank ONNX 模型（约 4MB，仅 CPU，无需 PyTorch）。根据与查询的语义相关性对结果重排序。',
      feat_image_title: '图片搜索',
      feat_image_desc: '设置 <code>include_images: true</code> 获取网页结果的同时获取图片。并行搜索——无额外延迟。',
      feat_tool_schema_title: 'LLM 工具 Schema',
      feat_tool_schema_desc: '<code>GET /tool-schema</code> 返回 OpenAI 函数调用定义。一次调用即可将 FusionSearch 注册为任何 LLM 的工具。',

      // Architecture
      arch_title: '各组件如何协作。',
      arch_app_title: '你的应用 / AI 代理',
      arch_app_desc: '任何 HTTP 客户端',
      arch_api_title: 'FusionSearch API',
      arch_api_desc: 'FastAPI + Gunicorn（4 worker）',
      arch_searxng_title: 'SearXNG',
      arch_searxng_desc: '70+ 搜索引擎',
      arch_extractor_title: '提取器',
      arch_extractor_desc: 'trafilatura + readability',
      arch_llm_title: 'LLM',
      arch_llm_desc: 'Ollama / OpenAI / Groq',
      arch_ddg_title: 'DuckDuckGo',
      arch_ddg_desc: '自动回退',
      arch_redis_title: 'Redis 缓存',
      arch_redis_desc: '搜索 + 提取 + 回答',

      // Comparison
      compare_title: 'FusionSearch 对比其他方案',
      compare_sub: '与你可能正在付费的工具进行对比',
      compare_feature: '功能',
      compare_fusionsearch: 'FusionSearch',
      compare_self_hosted: '自托管',
      compare_open_source: '开源',
      compare_extraction: '内容提取',
      compare_ai: 'AI 回答生成',
      compare_sse: 'SSE 流式传输',
      compare_compat: 'Tavily 兼容 API',
      compare_tool: 'LLM 工具 Schema',
      compare_rerank: '结果重排序',
      compare_image: '图片搜索',
      compare_price: '价格',
      compare_free: '免费',

      // AI section
      ai_title: 'AI 回答，由你的 LLM 驱动。',
      ai_sub: '接入 Ollama 实现免费本地推理，或使用 OpenAI、Groq、Together AI——任何 OpenAI 兼容端点。你提供 LLM，FusionSearch 完成其余工作。',
      ai_response_label: 'include_answer: true 时的响应',
      ai_config_title: '在 config.yaml 中配置',
      ai_note: 'AI 回答是可选的。禁用或不可用时，搜索结果仍正常返回，<code>answer: null</code>。始终优雅降级。',

      // Quickstart
      qs_title: '30 秒内部署。',
      qs_sub: '认真的。一条命令。',
      qs_star: 'Star on GitHub',
      qs_docs: '阅读文档',

      // Footer
      footer_desc: '开源 Web 搜索 API。基于 FastAPI、SearXNG 和 Redis 构建。',
      footer_github: 'GitHub',
      footer_docs: '文档',
      footer_issues: '问题反馈',
      footer_license: 'MIT 许可证',

      // Language toggle
      lang_toggle_label: 'English'
    }
  };

  // ========================================
  // i18n Functions
  // ========================================
  var currentLang = 'en';

  function detectLanguage() {
    // 1. Check localStorage first
    var stored = localStorage.getItem('fs-lang');
    if (stored) return stored;

    // 2. Check browser language
    var lang = navigator.language || navigator.userLanguage || '';
    if (lang.toLowerCase().startsWith('zh')) return 'zh';

    return 'en';
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('fs-lang', lang);

    // Update html lang attribute
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    // Update all elements with data-i18n
    var elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (lang === 'zh' && translations.zh[key]) {
        el.innerHTML = translations.zh[key];
      } else {
        // Revert to original English from the element's default
        // We store original English in a data attribute on first run
        if (!el.getAttribute('data-i18n-en')) {
          el.setAttribute('data-i18n-en', el.innerHTML);
        }
        el.innerHTML = el.getAttribute('data-i18n-en');
      }
    });

    // Update language toggle button text
    var toggle = document.getElementById('langToggle');
    if (toggle) {
      toggle.textContent = lang === 'zh' ? 'EN' : '中文';
      toggle.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换为中文');
    }
  }

  function toggleLanguage() {
    var newLang = currentLang === 'en' ? 'zh' : 'en';
    applyLanguage(newLang);
  }

  // ========================================
  // Terminal typing animation
  // ========================================
  var COMMAND = 'curl -s -X POST http://localhost:8000/search \\\n  -H "Content-Type: application/json" \\\n  -d \'{"query": "what is docker", "include_answer": true}\' | jq .';

  var RESPONSE = '{\n  <span class="code-key">"query"</span>: <span class="code-string">"what is docker"</span>,\n  <span class="code-key">"answer"</span>: <span class="code-string">"Docker is an open-source platform that automates\n    deployment inside lightweight containers [1]..."</span>,\n  <span class="code-key">"results"</span>: [\n    {\n      <span class="code-key">"title"</span>: <span class="code-string">"What is Docker? | Docker Docs"</span>,\n      <span class="code-key">"url"</span>: <span class="code-string">"https://docs.docker.com/get-started/"</span>,\n      <span class="code-key">"score"</span>: <span class="code-num">0.95</span>\n    }\n  ],\n  <span class="code-key">"response_time"</span>: <span class="code-num">1.87</span>\n}';

  function typeCommand() {
    var cmdEl = document.getElementById('typed-cmd');
    var cursorEl = document.getElementById('cursor');
    var outputEl = document.getElementById('terminal-output');
    if (!cmdEl) return;

    var i = 0;
    var speed = 25; // ms per character

    function type() {
      if (i < COMMAND.length) {
        cmdEl.textContent += COMMAND.charAt(i);
        i++;
        setTimeout(type, speed + Math.random() * 15);
      } else {
        // Done typing — hide cursor, show response
        setTimeout(function () {
          cursorEl.style.display = 'none';
          outputEl.innerHTML = RESPONSE;
          outputEl.classList.add('visible');
        }, 400);
      }
    }

    // Start after a brief delay
    setTimeout(type, 800);
  }

  // ========================================
  // Scroll fade-in animations
  // ========================================
  function initScrollAnimations() {
    // Add fade-in class to all animatable elements
    var targets = document.querySelectorAll(
      '.pain-card, .step, .feature-card, .swap-code, .ai-demo, ' +
      '.arch-diagram, .table-wrap, .qs-terminal'
    );

    targets.forEach(function (el) {
      el.classList.add('fade-in');
    });

    // Also add to section headings
    document.querySelectorAll('section h2, .section-sub').forEach(function (el) {
      el.classList.add('fade-in');
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.fade-in').forEach(function (el) {
      observer.observe(el);
    });
  }

  // ========================================
  // Mobile navigation toggle
  // ========================================
  function initMobileNav() {
    var toggle = document.querySelector('.mobile-toggle');
    var links = document.querySelector('.nav-links');
    if (!toggle || !links) return;

    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });

    // Close on link click
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
      });
    });
  }

  // ========================================
  // Smooth nav shrink on scroll
  // ========================================
  function initNavScroll() {
    var nav = document.querySelector('.nav');
    if (!nav) return;

    var scrolled = false;
    window.addEventListener('scroll', function () {
      if (window.scrollY > 60 && !scrolled) {
        nav.style.borderBottomColor = 'var(--border-light)';
        scrolled = true;
      } else if (window.scrollY <= 60 && scrolled) {
        nav.style.borderBottomColor = 'var(--border)';
        scrolled = false;
      }
    });
  }

  // ========================================
  // Language toggle init
  // ========================================
  function initLanguageToggle() {
    var toggle = document.getElementById('langToggle');
    if (!toggle) return;

    toggle.addEventListener('click', toggleLanguage);

    // Detect and apply language
    var lang = detectLanguage();
    applyLanguage(lang);
  }

  // ========================================
  // Init
  // ========================================
  document.addEventListener('DOMContentLoaded', function () {
    typeCommand();
    initScrollAnimations();
    initMobileNav();
    initNavScroll();
    initLanguageToggle();
  });
})();
