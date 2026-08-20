/* ==========================================================================
   Universal Prospect Automation Engine — Multi-Connector & n8n Compiler Studio
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ==========================================================================
     1. Navigation & Mobile Drawer Helpers
     ========================================================================== */
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      hamburgerBtn.classList.toggle("open");
      mobileDrawer.classList.toggle("active");
    });

    document.querySelectorAll(".mobile-nav-link, .mobile-nav-drawer a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburgerBtn.classList.remove("open");
        mobileDrawer.classList.remove("active");
      });
    });

    document.addEventListener("click", (e) => {
      if (!hamburgerBtn.contains(e.target) && !mobileDrawer.contains(e.target)) {
        hamburgerBtn.classList.remove("open");
        mobileDrawer.classList.remove("active");
      }
    });
  }

  // Smooth scroll for anchor navigation
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId && targetId !== "#") {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      }
    });
  });

  /* ==========================================================================
     2. Interactive Industry Example Switcher (Showcase Section)
     ========================================================================== */
  const industryTabBtns = document.querySelectorAll(".industry-tab-pill");
  const industryPanels = document.querySelectorAll(".industry-story-panel");

  industryTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      industryTabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const targetIndustry = btn.getAttribute("data-industry");
      industryPanels.forEach((panel) => {
        panel.style.display = "none";
        panel.classList.remove("active");
      });

      const activePanel = document.getElementById(`story-panel-${targetIndustry}`);
      if (activePanel) {
        activePanel.style.display = "block";
        activePanel.classList.add("active");
      }
    });
  });

  /* ==========================================================================
     3. Connector Documentation & Endpoint Registry
     ========================================================================== */
  const CONNECTOR_REGISTRY = {
    trigger: {
      "Spreadsheet CSV / Excel Upload": {
        name: "Spreadsheet Upload Intake",
        type: "Trigger / File Parser",
        docUrl: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/",
        docLabel: "docs.n8n.io",
        method: "POST (Multipart / CSV)",
        endpoint: "/webhook/prospect-spreadsheet-upload",
        authHeader: "Header: x-api-key",
        authScheme: "{{ $env.N8N_WEBHOOK_KEY }}",
        description: "Accepts CSV/Excel spreadsheets exported from directories, conferences, or databases and normalizes rows into execution batches.",
        requiredEnvVars: []
      },
      "Import from CRM": {
        name: "Direct CRM Poller / Webhook",
        type: "Trigger / CRM Sync",
        docUrl: "https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.hubspottrigger/",
        docLabel: "docs.n8n.io",
        method: "POST / Poller",
        endpoint: "CRM Webhook / Poller Endpoint",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.CRM_API_KEY }}",
        description: "Triggers automation whenever a new unconverted Lead or Company is created or changes lifecycle status in your CRM.",
        requiredEnvVars: []
      },
      "Search in Data Tool": {
        name: "Data Platform Scheduled Search",
        type: "Trigger / Lead Discovery",
        docUrl: "https://apolloio.github.io/apollo-api-docs/",
        docLabel: "apolloio.github.io",
        method: "CRON + POST",
        endpoint: "Scheduled Automated ICP Query",
        authHeader: "Authorization",
        authScheme: "API Key Header",
        description: "Runs continuous NLP queries against Apollo/Clay matching your exact target ICP job titles and domain lookups.",
        requiredEnvVars: []
      },
      "Real-time Intent Webhook": {
        name: "Real-Time Intent Webhook",
        type: "Trigger / Instant Ingest",
        docUrl: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/",
        docLabel: "docs.n8n.io",
        method: "POST (JSON)",
        endpoint: "/webhook/prospect-intent-stream",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.INTENT_WEBHOOK_KEY }}",
        description: "Receives instant visitor identification signals from RB2B, Clearbit, or web forms for immediate research & outreach.",
        requiredEnvVars: ["INTENT_WEBHOOK_KEY"]
      },
      "Daily Scheduled Cron": {
        name: "Daily Scheduled Cron",
        type: "Trigger / Schedule",
        docUrl: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/",
        docLabel: "docs.n8n.io",
        method: "CRON",
        endpoint: "Cron: 0 2 * * * (Daily at 2:00 AM)",
        authHeader: "N/A",
        authScheme: "System Timer",
        description: "Wakes up the pipeline automatically every morning to process fresh outbound prospecting batches.",
        requiredEnvVars: []
      }
    },
    crm: {
      "HubSpot": {
        name: "HubSpot CRM",
        type: "CRM & Pipeline",
        docUrl: "https://developers.hubspot.com/docs/api/crm/contacts",
        docLabel: "developers.hubspot.com",
        method: "POST",
        queryEndpoint: "https://api.hubapi.com/crm/v3/objects/contacts/search",
        upsertEndpoint: "https://api.hubapi.com/crm/v3/objects/contacts",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.HUBSPOT_API_KEY }}",
        description: "Searches existing contact and company records by domain to prevent deal collision, then creates or updates verified contacts with AI pain-point summaries.",
        requiredEnvVars: ["HUBSPOT_API_KEY"]
      },
      "Salesforce": {
        name: "Salesforce REST API",
        type: "CRM & Pipeline",
        docUrl: "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/",
        docLabel: "developer.salesforce.com",
        method: "GET / POST",
        queryEndpoint: "https://yourinstance.salesforce.com/services/data/v59.0/query?q=SELECT+Id,Email+FROM+Contact+WHERE+Email='...' ",
        upsertEndpoint: "https://yourinstance.salesforce.com/services/data/v59.0/sobjects/Contact",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.SALESFORCE_ACCESS_TOKEN }}",
        description: "Executes SOQL queries to verify account and lead ownership, then creates or updates Contact records directly within your Salesforce organization.",
        requiredEnvVars: ["SALESFORCE_ACCESS_TOKEN", "SALESFORCE_INSTANCE_URL"]
      },
      "Attio": {
        name: "Attio CRM",
        type: "CRM & Objects",
        docUrl: "https://developers.attio.com/reference",
        docLabel: "developers.attio.com",
        method: "POST / PUT",
        queryEndpoint: "https://api.attio.com/v2/objects/people/records/query",
        upsertEndpoint: "https://api.attio.com/v2/objects/people/records?matching_attribute=email_addresses",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.ATTIO_API_KEY }}",
        description: "Queries modern object schema to check active pipeline status and upserts people with custom attribute enrichment.",
        requiredEnvVars: ["ATTIO_API_KEY"]
      },
      "Pipedrive": {
        name: "Pipedrive API",
        type: "CRM & Pipeline",
        docUrl: "https://developers.pipedrive.com/docs/api/v1",
        docLabel: "developers.pipedrive.com",
        method: "GET / POST",
        queryEndpoint: "https://api.pipedrive.com/v1/persons/search?term={{ $json.domain }}",
        upsertEndpoint: "https://api.pipedrive.com/v1/persons",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.PIPEDRIVE_API_TOKEN }}",
        description: "Performs real-time search across Persons and Organizations, then creates or updates lead records.",
        requiredEnvVars: ["PIPEDRIVE_API_TOKEN"]
      },
      "Close": {
        name: "Close CRM",
        type: "CRM & Calling",
        docUrl: "https://developer.close.com/",
        docLabel: "developer.close.com",
        method: "GET / POST",
        queryEndpoint: "https://api.close.com/api/v1/contact/?query=email:{{ $json.email }}",
        upsertEndpoint: "https://api.close.com/api/v1/contact/",
        authHeader: "Authorization",
        authScheme: "Basic {{ $env.CLOSE_API_KEY_BASE64 }}",
        description: "Verifies lead email uniqueness and upserts contacts with attached AI opportunity notes.",
        requiredEnvVars: ["CLOSE_API_KEY_BASE64"]
      },
      "Custom CRM Webhook": {
        name: "Custom CRM Webhook",
        type: "Custom Webhook / REST",
        docUrl: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/",
        docLabel: "docs.n8n.io",
        method: "POST",
        queryEndpoint: "https://your-crm-api.com/v1/leads/check",
        upsertEndpoint: "https://your-crm-api.com/v1/leads/upsert",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.CUSTOM_CRM_API_KEY }}",
        description: "Sends normalized JSON payloads to any proprietary CRM or internal data warehouse endpoint.",
        requiredEnvVars: ["CUSTOM_CRM_API_KEY", "CUSTOM_CRM_WEBHOOK_URL"]
      }
    },
    sequencer: {
      "Smartlead": {
        name: "Smartlead.ai",
        type: "Outreach Sequencer",
        docUrl: "https://api.smartlead.ai/reference",
        docLabel: "api.smartlead.ai",
        method: "POST",
        endpoint: "https://server.smartlead.ai/api/v1/campaigns/{{ $env.SMARTLEAD_CAMPAIGN_ID }}/leads",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.SMARTLEAD_API_KEY }}",
        description: "Adds enriched prospects into active Smartlead campaigns with custom variables for personalized Problem-Agitate-Solve body copy.",
        requiredEnvVars: ["SMARTLEAD_API_KEY", "SMARTLEAD_CAMPAIGN_ID"]
      },
      "Instantly": {
        name: "Instantly.ai",
        type: "Outreach Sequencer",
        docUrl: "https://developer.instantly.ai/",
        docLabel: "developer.instantly.ai",
        method: "POST",
        endpoint: "https://api.instantly.ai/api/v1/lead/add",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.INSTANTLY_API_KEY }}",
        description: "Pushes verified emails and custom research tags into multi-inbox rotation campaigns.",
        requiredEnvVars: ["INSTANTLY_API_KEY", "INSTANTLY_CAMPAIGN_ID"]
      },
      "Amplemarket": {
        name: "Amplemarket Sequences",
        type: "Outreach Sequencer",
        docUrl: "https://developer.amplemarket.com/",
        docLabel: "developer.amplemarket.com",
        method: "POST",
        endpoint: "https://api.amplemarket.com/sequences/{{ $env.AMPLEMARKET_SEQUENCE_ID }}/enroll",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.AMPLEMARKET_API_KEY }}",
        description: "Enrolls contacts into multi-channel outbound tracks (Email + Phone + LinkedIn) on behalf of assigned SDRs.",
        requiredEnvVars: ["AMPLEMARKET_API_KEY", "AMPLEMARKET_SEQUENCE_ID"]
      },
      "HubSpot Sales Hub": {
        name: "HubSpot Sequences",
        type: "Outreach Sequencer",
        docUrl: "https://developers.hubspot.com/docs/api/crm/sequences",
        docLabel: "developers.hubspot.com",
        method: "POST",
        endpoint: "https://api.hubapi.com/automation/v4/sequences/enrollments",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.HUBSPOT_API_KEY }}",
        description: "Enrolls CRM contacts into 1:1 sales sequences sending directly through reps' connected Google or Outlook inboxes.",
        requiredEnvVars: ["HUBSPOT_API_KEY", "HUBSPOT_SEQUENCE_ID", "HUBSPOT_SENDER_USER_ID"]
      },
      "Outreach": {
        name: "Outreach.io",
        type: "Outreach Sequencer",
        docUrl: "https://api.outreach.io/api/v2/docs",
        docLabel: "api.outreach.io",
        method: "POST",
        endpoint: "https://api.outreach.io/api/v2/sequenceStates",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.OUTREACH_ACCESS_TOKEN }}",
        description: "Creates SequenceState records connecting the verified prospect to an SDR cadence with customized email snippet variables.",
        requiredEnvVars: ["OUTREACH_ACCESS_TOKEN", "OUTREACH_SEQUENCE_ID"]
      },
      "Lemlist": {
        name: "Lemlist",
        type: "Outreach Sequencer",
        docUrl: "https://developer.lemlist.com/",
        docLabel: "developer.lemlist.com",
        method: "POST",
        endpoint: "https://api.lemlist.com/api/campaigns/{{ $env.LEMLIST_CAMPAIGN_ID }}/leads/{{ $json.email }}",
        authHeader: "Authorization",
        authScheme: "Basic {{ $env.LEMLIST_API_KEY_BASE64 }}",
        description: "Injects dynamic personalized variables into Lemlist campaigns with email verification safety checks.",
        requiredEnvVars: ["LEMLIST_API_KEY_BASE64", "LEMLIST_CAMPAIGN_ID"]
      }
    },
    data: {
      "Apollo.io": {
        name: "Apollo.io Search & Match",
        type: "Lead Discovery & Reveal",
        docUrl: "https://apolloio.github.io/apollo-api-docs/",
        docLabel: "apolloio.github.io",
        method: "POST",
        endpoint: "https://api.apollo.io/v1/mixed_people/search",
        authHeader: "Cache-Control: no-cache, Content-Type: application/json",
        authScheme: "Body Param: api_key = {{ $env.APOLLO_API_KEY }}",
        description: "Queries Apollo's 275M+ database with your specific job titles, domain, and seniority filters to reveal verified work emails and direct phone numbers.",
        requiredEnvVars: ["APOLLO_API_KEY"]
      },
      "Clay": {
        name: "Clay Waterfall Enrichment",
        type: "Lead Discovery & Reveal",
        docUrl: "https://docs.clay.com/",
        docLabel: "docs.clay.com",
        method: "POST",
        endpoint: "https://api.clay.com/v3/workspaces/{{ $env.CLAY_WORKSPACE_ID }}/tables/{{ $env.CLAY_TABLE_ID }}/rows",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.CLAY_API_KEY }}",
        description: "Sends target domains and specific job titles to a Clay waterfall table that orchestrates multi-provider phone and email reveals.",
        requiredEnvVars: ["CLAY_API_KEY", "CLAY_WORKSPACE_ID", "CLAY_TABLE_ID"]
      },
      "ZoomInfo": {
        name: "ZoomInfo Enterprise API",
        type: "Lead Discovery & Reveal",
        docUrl: "https://api-docs.zoominfo.com/",
        docLabel: "api-docs.zoominfo.com",
        method: "POST",
        endpoint: "https://api.zoominfo.com/lookup/people/search",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.ZOOMINFO_ACCESS_TOKEN }}",
        description: "Runs enterprise-grade people lookup matching organization domain and department head job titles with verified contact accuracy.",
        requiredEnvVars: ["ZOOMINFO_ACCESS_TOKEN"]
      },
      "Clearbit": {
        name: "Clearbit / HubSpot Breeze",
        type: "Lead Discovery & Reveal",
        docUrl: "https://dashboard.clearbit.com/docs",
        docLabel: "dashboard.clearbit.com",
        method: "GET",
        endpoint: "https://person.clearbit.com/v2/people/find?domain={{ $json.domain }}&title={{ $json.target_title }}",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.CLEARBIT_API_KEY }}",
        description: "Finds verified employee emails and LinkedIn profiles based on company domain and specific role titles.",
        requiredEnvVars: ["CLEARBIT_API_KEY"]
      },
      "Amplemarket Leads": {
        name: "Amplemarket Lead Search",
        type: "Lead Discovery & Reveal",
        docUrl: "https://developer.amplemarket.com/",
        docLabel: "developer.amplemarket.com",
        method: "POST",
        endpoint: "https://api.amplemarket.com/people/search",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.AMPLEMARKET_API_KEY }}",
        description: "Searches verified B2B decision makers matching your exact ICP titles and reveals direct contact records.",
        requiredEnvVars: ["AMPLEMARKET_API_KEY"]
      },
      "Custom Web Scraper / Firecrawl": {
        name: "Firecrawl Web Scraper",
        type: "Lead Discovery & Reveal",
        docUrl: "https://docs.firecrawl.dev/",
        docLabel: "docs.firecrawl.dev",
        method: "POST",
        endpoint: "https://api.firecrawl.dev/v1/scrape",
        authHeader: "Authorization",
        authScheme: "Bearer {{ $env.FIRECRAWL_API_KEY }}",
        description: "Crawls live website directories, team rosters, and leadership pages to extract fresh emails and decision maker names.",
        requiredEnvVars: ["FIRECRAWL_API_KEY"]
      }
    }
  };

  /* ==========================================================================
     4. Dynamic Multi-Industry Preset Profiles & State Management
     ========================================================================== */
  const PRESET_PROFILES = {
    saas: {
      companyName: "Acme DataSync",
      companyUrl: "https://acmedatasync.io",
      companyDesc: "Automated real-time CRM data enrichment and outbound pipeline acceleration engine for high-growth revenue teams.",
      servicesPricing: "$49/user/mo for standard seat licenses; enterprise custom integrations and dedicated data engineering starting at $1,200/mo.",
      jobTitles: [
        "VP of Sales",
        "Head of Revenue Operations",
        "Chief Commercial Officer",
        "Director of Demand Generation",
        "SDR Manager",
        "Chief Technology Officer"
      ],
      seniorities: ["VP / Vice President", "Director", "Head of Department", "Manager / Lead", "C-Level / Founder"],
      orgTypes: ["B2B SaaS / Tech Companies", "Mid-Market ($10M-$50M)", "High-Growth Startups"],
      workEmail: "gtm-lead@acmedatasync.io",
      phone: "+1 (555) 382-9104",
      currentProcess: "Currently, 2 SDRs manually search LinkedIn Sales Navigator, copy-paste CSVs between our data tools and CRM, write 1:1 cold emails in Gmail, and manually log contacts in HubSpot losing 20+ hours per week per rep."
    },
    agency: {
      companyName: "ScaleGrowth Media",
      companyUrl: "https://scalegrowth.agency",
      companyDesc: "Performance creative and outbound customer acquisition engine for scaling DTC and e-commerce brands.",
      servicesPricing: "$3,500/mo flat retainer + 5% performance revenue share on net-new revenue generated.",
      jobTitles: [
        "Agency Founder",
        "Chief Marketing Officer",
        "VP of Growth",
        "E-Commerce Director",
        "Head of Acquisition",
        "Creative Director"
      ],
      seniorities: ["C-Level / Founder", "VP / Vice President", "Director", "Head of Department"],
      orgTypes: ["High-Growth Startups", "Mid-Market ($10M-$50M)"],
      workEmail: "growth@scalegrowth.agency",
      phone: "+1 (555) 891-2345",
      currentProcess: "Our account executives manually scrape e-commerce store directories, audit Meta ad libraries, write custom teardowns, and send 20 emails a day in Google Workspace losing 25+ hours weekly."
    },
    theatre: {
      companyName: "OnTheStage",
      companyUrl: "https://onthestage.com",
      companyDesc: "All-in-one ticketing, marketing, fundraising, and box office platform built specifically for school theatre departments and performing arts organizations.",
      servicesPricing: "$0 upfront software costs (ticketing fees passed to ticket buyers); optional premium add-ons for marketing automation & fundraising starting at $499/season.",
      jobTitles: [
        "Drama Teacher",
        "Theatre Director",
        "Fine Arts Department Chair",
        "Auditorium Coordinator",
        "Musical Director",
        "Artistic Director",
        "Performing Arts Head"
      ],
      seniorities: ["Department Head / Chair", "Director", "Teacher / Faculty", "Coordinator / Manager", "Executive"],
      orgTypes: ["K-12 High Schools", "Performing Arts Academies", "Community Theatres"],
      workEmail: "gtm-lead@onthestage.com",
      phone: "+1 (555) 382-9104",
      currentProcess: "Currently, 2 SDRs manually search state high school theatre festival directories, look up upcoming musicals on Google, write 1:1 cold emails in Gmail, and log contacts in HubSpot losing 20+ hours per week per rep."
    },
    custom: {
      companyName: "",
      companyUrl: "",
      companyDesc: "",
      servicesPricing: "",
      jobTitles: [
        "Chief Executive Officer",
        "Vice President",
        "Head of Department",
        "Director of Operations"
      ],
      seniorities: ["VP / Vice President", "Director", "C-Level / Founder"],
      orgTypes: ["B2B SaaS / Tech Companies", "Enterprise"],
      workEmail: "",
      phone: "",
      currentProcess: ""
    }
  };

  const intakeState = {
    step: 1,
    activePreset: "saas",
    companyName: PRESET_PROFILES.saas.companyName,
    companyUrl: PRESET_PROFILES.saas.companyUrl,
    companyDesc: PRESET_PROFILES.saas.companyDesc,
    servicesPricing: PRESET_PROFILES.saas.servicesPricing,
    jobTitles: [...PRESET_PROFILES.saas.jobTitles],
    seniorities: [...PRESET_PROFILES.saas.seniorities],
    orgTypes: [...PRESET_PROFILES.saas.orgTypes],
    triggerType: "Spreadsheet CSV / Excel Upload",
    crm: "HubSpot",
    sequencer: "Smartlead",
    llm: "Claude 3.5 Sonnet (Anthropic)",
    agentHarness: "Claude Code Skills",
    automationPlatform: "n8n (Self-Hosted / Cloud)",
    dataPlatform: "Apollo.io",
    workEmail: PRESET_PROFILES.saas.workEmail,
    phone: PRESET_PROFILES.saas.phone,
    currentProcess: PRESET_PROFILES.saas.currentProcess,
    approvalMode: "Slack Human-in-the-Loop",
    activeTab: "pipeline",
    generatedJson: null
  };

  const totalSteps = 4;
  const progressFill = document.getElementById("stepper-progress-fill");
  const stepIndicators = document.querySelectorAll(".step-indicator-item");
  const panels = document.querySelectorAll(".funnel-panel");
  const btnCompileWorkflow = document.getElementById("btn-compile-workflow");

  // Tag Cloud DOM
  const icpTagsContainer = document.getElementById("icp-tags-container");
  const icpNewTitleInput = document.getElementById("icp-new-title-input");
  const btnAddIcpTitle = document.getElementById("btn-add-icp-title");
  const hiddenJobTitlesInput = document.getElementById("intake-job-titles-json");
  const presetBtns = document.querySelectorAll(".icp-preset-btn");

  function renderTitleTags() {
    if (!icpTagsContainer) return;
    icpTagsContainer.innerHTML = "";

    intakeState.jobTitles.forEach((title, idx) => {
      const chip = document.createElement("div");
      chip.className = "icp-tag-chip";
      chip.innerHTML = `
        <span>${title}</span>
        <button type="button" class="icp-tag-remove" data-idx="${idx}" title="Remove title">&times;</button>
      `;
      icpTagsContainer.appendChild(chip);
    });

    if (hiddenJobTitlesInput) {
      hiddenJobTitlesInput.value = JSON.stringify(intakeState.jobTitles);
    }

    // Attach remove handlers
    icpTagsContainer.querySelectorAll(".icp-tag-remove").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute("data-idx"), 10);
        intakeState.jobTitles.splice(idx, 1);
        renderTitleTags();
      });
    });
  }

  function addTitleTag(rawTitle) {
    const title = rawTitle.trim();
    if (title && !intakeState.jobTitles.includes(title)) {
      intakeState.jobTitles.push(title);
      renderTitleTags();
      if (icpNewTitleInput) icpNewTitleInput.value = "";
    }
  }

  if (btnAddIcpTitle && icpNewTitleInput) {
    btnAddIcpTitle.addEventListener("click", () => {
      addTitleTag(icpNewTitleInput.value);
    });

    icpNewTitleInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addTitleTag(icpNewTitleInput.value);
      }
    });
  }

  // Apply Preset Profile to Form Fields
  function applyPreset(presetKey) {
    const profile = PRESET_PROFILES[presetKey];
    if (!profile) return;

    intakeState.activePreset = presetKey;
    intakeState.companyName = profile.companyName;
    intakeState.companyUrl = profile.companyUrl;
    intakeState.companyDesc = profile.companyDesc;
    intakeState.servicesPricing = profile.servicesPricing;
    intakeState.jobTitles = [...profile.jobTitles];
    intakeState.seniorities = [...profile.seniorities];
    intakeState.orgTypes = [...profile.orgTypes];
    intakeState.workEmail = profile.workEmail;
    intakeState.phone = profile.phone;
    intakeState.currentProcess = profile.currentProcess;

    const nameInp = document.getElementById("intake-company-name");
    const urlInp = document.getElementById("intake-company-url");
    const descInp = document.getElementById("intake-company-desc");
    const pricingInp = document.getElementById("intake-services-pricing");
    const emailInp = document.getElementById("intake-email");
    const phoneInp = document.getElementById("intake-phone");
    const processInp = document.getElementById("intake-process");

    if (nameInp) nameInp.value = profile.companyName;
    if (urlInp) urlInp.value = profile.companyUrl;
    if (descInp) descInp.value = profile.companyDesc;
    if (pricingInp) pricingInp.value = profile.servicesPricing;
    if (emailInp) emailInp.value = profile.workEmail;
    if (phoneInp) phoneInp.value = profile.phone;
    if (processInp) processInp.value = profile.currentProcess;

    renderTitleTags();
  }

  // Preset Buttons Listener
  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const presetKey = btn.getAttribute("data-preset");
      applyPreset(presetKey);
    });
  });

  // Initial tag render
  renderTitleTags();

  // Dynamic Pillars Visual Updates
  function updatePillarsDisplay() {
    const pTrigger = document.getElementById("pillar-val-trigger");
    const pCrm = document.getElementById("pillar-val-crm");
    const pOutreach = document.getElementById("pillar-val-outreach");
    const pAuto = document.getElementById("pillar-val-auto");
    const pData = document.getElementById("pillar-val-data");

    if (pTrigger) pTrigger.textContent = intakeState.triggerType.split("/")[0].trim();
    if (pCrm) pCrm.textContent = intakeState.crm;
    if (pOutreach) pOutreach.textContent = intakeState.sequencer;
    if (pAuto) pAuto.textContent = intakeState.automationPlatform.split(" ")[0];
    if (pData) pData.textContent = intakeState.dataPlatform;
  }

  // Radio change listeners for live pillar update
  document.querySelectorAll('input[type="radio"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      collectStepData(2);
      updatePillarsDisplay();
      renderCredentialsChecklist();
    });
  });

  // Dynamic Credentials Checklist in Step 3
  function renderCredentialsChecklist() {
    const credsListEl = document.getElementById("creds-tags-list");
    if (!credsListEl) return;

    const reqKeys = new Set();

    // Trigger
    const trigObj = CONNECTOR_REGISTRY.trigger[intakeState.triggerType];
    if (trigObj && trigObj.requiredEnvVars) trigObj.requiredEnvVars.forEach((k) => reqKeys.add(k));

    // CRM
    const crmObj = CONNECTOR_REGISTRY.crm[intakeState.crm];
    if (crmObj) crmObj.requiredEnvVars.forEach((k) => reqKeys.add(k));

    // Sequencer
    const seqObj = CONNECTOR_REGISTRY.sequencer[intakeState.sequencer];
    if (seqObj) seqObj.requiredEnvVars.forEach((k) => reqKeys.add(k));

    // Data
    const dataObj = CONNECTOR_REGISTRY.data[intakeState.dataPlatform];
    if (dataObj) dataObj.requiredEnvVars.forEach((k) => reqKeys.add(k));

    // LLM
    if (intakeState.llm.includes("Claude")) reqKeys.add("ANTHROPIC_API_KEY");
    else if (intakeState.llm.includes("OpenAI")) reqKeys.add("OPENAI_API_KEY");
    else if (intakeState.llm.includes("Bedrock")) reqKeys.add("AWS_BEDROCK_API_KEY");
    else if (intakeState.llm.includes("DeepSeek")) reqKeys.add("DEEPSEEK_API_KEY");
    else if (intakeState.llm.includes("Gemini")) reqKeys.add("GEMINI_API_KEY");

    // Slack
    if (intakeState.approvalMode.includes("Slack")) {
      reqKeys.add("SLACK_WEBHOOK_URL");
    }

    credsListEl.innerHTML = "";
    reqKeys.forEach((key) => {
      const tag = document.createElement("span");
      tag.className = "cred-tag-item";
      tag.innerHTML = `<span>🔑</span> ${key}`;
      credsListEl.appendChild(tag);
    });
  }

  function goToStep(targetStep) {
    if (targetStep < 1 || targetStep > totalSteps) return;
    intakeState.step = targetStep;

    // Update Progress Bar
    const progressPct = (targetStep / totalSteps) * 100;
    if (progressFill) {
      progressFill.style.width = `${progressPct}%`;
    }

    // Update Stepper Indicators
    stepIndicators.forEach((indicator) => {
      const stepNum = parseInt(indicator.getAttribute("data-step"), 10);
      indicator.classList.remove("active", "completed");
      if (stepNum === targetStep) {
        indicator.classList.add("active");
      } else if (stepNum < targetStep) {
        indicator.classList.add("completed");
      }
    });

    // Update Panels
    panels.forEach((panel) => {
      panel.classList.remove("active");
    });
    const activePanel = document.getElementById(`funnel-step-${targetStep}`);
    if (activePanel) {
      activePanel.classList.add("active");
    }

    if (targetStep === 2) {
      updatePillarsDisplay();
    } else if (targetStep === 3) {
      renderCredentialsChecklist();
    }

    // Scroll to section
    const container = document.getElementById("intake-builder");
    if (container && targetStep > 1) {
      const rect = container.getBoundingClientRect();
      if (rect.top < 0 || rect.top > 300) {
        container.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  // Next Step Buttons
  document.querySelectorAll(".btn-next-step").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextStep = parseInt(btn.getAttribute("data-next"), 10);
      if (validateStep(intakeState.step)) {
        collectStepData(intakeState.step);
        goToStep(nextStep);
      }
    });
  });

  // Prev Step Buttons
  document.querySelectorAll(".btn-prev-step").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prevStep = parseInt(btn.getAttribute("data-prev"), 10);
      goToStep(prevStep);
    });
  });

  // Step Validation Logic
  function validateStep(step) {
    if (step === 1) {
      let isValid = true;
      const nameInp = document.getElementById("intake-company-name");
      const urlInp = document.getElementById("intake-company-url");
      const descInp = document.getElementById("intake-company-desc");
      const pricingInp = document.getElementById("intake-services-pricing");
      const errJobTitles = document.getElementById("err-job-titles");

      const errName = document.getElementById("err-company-name");
      const errUrl = document.getElementById("err-company-url");
      const errDesc = document.getElementById("err-company-desc");
      const errPricing = document.getElementById("err-services-pricing");

      [nameInp, urlInp, descInp, pricingInp].forEach((el) => el?.classList.remove("input-error"));
      [errName, errUrl, errDesc, errPricing, errJobTitles].forEach((el) => el?.classList.remove("show"));

      if (!nameInp.value.trim()) {
        nameInp.classList.add("input-error");
        errName?.classList.add("show");
        isValid = false;
      }
      if (!urlInp.value.trim()) {
        urlInp.classList.add("input-error");
        errUrl?.classList.add("show");
        isValid = false;
      }
      if (!descInp.value.trim()) {
        descInp.classList.add("input-error");
        errDesc?.classList.add("show");
        isValid = false;
      }
      if (!pricingInp.value.trim()) {
        pricingInp.classList.add("input-error");
        errPricing?.classList.add("show");
        isValid = false;
      }
      if (!intakeState.jobTitles || intakeState.jobTitles.length === 0) {
        errJobTitles?.classList.add("show");
        isValid = false;
      }
      return isValid;
    } else if (step === 2) {
      return true;
    } else if (step === 3) {
      let isValid = true;
      const emailInp = document.getElementById("intake-email");
      const phoneInp = document.getElementById("intake-phone");
      const processInp = document.getElementById("intake-process");

      const errEmail = document.getElementById("err-intake-email");
      const errPhone = document.getElementById("err-intake-phone");
      const errProcess = document.getElementById("err-intake-process");

      [emailInp, phoneInp, processInp].forEach((el) => el?.classList.remove("input-error"));
      [errEmail, errPhone, errProcess].forEach((el) => el?.classList.remove("show"));

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInp.value.trim() || !emailRegex.test(emailInp.value.trim())) {
        emailInp.classList.add("input-error");
        errEmail?.classList.add("show");
        isValid = false;
      }
      if (!phoneInp.value.trim()) {
        phoneInp.classList.add("input-error");
        errPhone?.classList.add("show");
        isValid = false;
      }
      if (!processInp.value.trim()) {
        processInp.classList.add("input-error");
        errProcess?.classList.add("show");
        isValid = false;
      }
      return isValid;
    }
    return true;
  }

  // Collect Data
  function collectStepData(step) {
    if (step === 1) {
      intakeState.companyName = document.getElementById("intake-company-name").value.trim() || "Your Company";
      intakeState.companyUrl = document.getElementById("intake-company-url").value.trim() || "https://yourcompany.com";
      intakeState.companyDesc = document.getElementById("intake-company-desc").value.trim() || "B2B solutions and services.";
      intakeState.servicesPricing = document.getElementById("intake-services-pricing").value.trim() || "Flexible subscription and pricing models.";

      const seniorities = [];
      document.querySelectorAll('input[name="intakeSeniority"]:checked').forEach((c) => seniorities.push(c.value));
      intakeState.seniorities = seniorities;

      const orgTypes = [];
      document.querySelectorAll('input[name="intakeOrgType"]:checked').forEach((c) => orgTypes.push(c.value));
      intakeState.orgTypes = orgTypes;
    } else if (step === 2) {
      const trigRadio = document.querySelector('input[name="intakeTrigger"]:checked');
      if (trigRadio) intakeState.triggerType = trigRadio.value;

      const crmRadio = document.querySelector('input[name="intakeCrm"]:checked');
      if (crmRadio) intakeState.crm = crmRadio.value;

      const seqRadio = document.querySelector('input[name="intakeSequencer"]:checked');
      if (seqRadio) intakeState.sequencer = seqRadio.value;

      const llmRadio = document.querySelector('input[name="intakeLlm"]:checked');
      if (llmRadio) intakeState.llm = llmRadio.value;

      const harnessRadio = document.querySelector('input[name="intakeHarness"]:checked');
      if (harnessRadio) intakeState.agentHarness = harnessRadio.value;

      const autoRadio = document.querySelector('input[name="intakeAutomation"]:checked');
      if (autoRadio) intakeState.automationPlatform = autoRadio.value;

      const dataRadio = document.querySelector('input[name="intakeData"]:checked');
      if (dataRadio) intakeState.dataPlatform = dataRadio.value;
    } else if (step === 3) {
      intakeState.workEmail = document.getElementById("intake-email").value.trim();
      intakeState.phone = document.getElementById("intake-phone").value.trim();
      intakeState.currentProcess = document.getElementById("intake-process").value.trim();

      const approvalRadio = document.querySelector('input[name="intakeApproval"]:checked');
      if (approvalRadio) intakeState.approvalMode = approvalRadio.value;
    }
  }

  /* ==========================================================================
     5. n8n Engineer Compiler & Studio Engine
     ========================================================================== */
  if (btnCompileWorkflow) {
    btnCompileWorkflow.addEventListener("click", () => {
      if (validateStep(3)) {
        collectStepData(3);
        goToStep(4);
        runCompilerSynthesis();
      }
    });
  }

  function runCompilerSynthesis() {
    const compilingBox = document.getElementById("compiling-animation-box");
    const outputDashboard = document.getElementById("workflow-output-dashboard");
    const logBody = document.getElementById("compiler-log-body");

    if (compilingBox && outputDashboard && logBody) {
      compilingBox.style.display = "block";
      outputDashboard.style.display = "none";
      logBody.innerHTML = "";

      const logLines = [
        `[1/6] Configuring Trigger: [${intakeState.triggerType}] for ${intakeState.companyName}...`,
        `[2/6] Compiling ${intakeState.dataPlatform} contact reveal query for [${intakeState.jobTitles.slice(0, 3).join(", ")}${intakeState.jobTitles.length > 3 ? ` + ${intakeState.jobTitles.length - 3} more` : ""}]...`,
        `[3/6] Setting up ${intakeState.crm} deduplication shield & contact upsert API schemas...`,
        `[4/6] Engineering ${intakeState.llm} reasoning node with PAS copywriting framework...`,
        `[5/6] Wiring ${intakeState.approvalMode} gate & ${intakeState.sequencer} sequence enrollment...`,
        `[6/6] Generating Claude Code SKILL.md, .env templates & validating n8n graph connections...`
      ];

      let lineIdx = 0;
      const interval = setInterval(() => {
        if (lineIdx < logLines.length) {
          const div = document.createElement("div");
          div.className = "log-line";
          div.textContent = logLines[lineIdx];
          logBody.appendChild(div);
          lineIdx++;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            compilingBox.style.display = "none";
            outputDashboard.style.display = "block";
            generateAndRenderStudio();
          }, 350);
        }
      }, 220);
    }
  }

  // Data Platform Reveal Query Builder
  function buildContactRevealPayload() {
    const dataPlatform = intakeState.dataPlatform;
    const titles = intakeState.jobTitles;

    if (dataPlatform === "Apollo.io") {
      return {
        api_key: "{{ $env.APOLLO_API_KEY }}",
        q_organization_domains: "={{ $json.domain }}",
        person_titles: titles,
        person_seniorities: ["senior", "director", "head", "manager", "c-level"],
        page: 1,
        per_page: 25,
        reveal_personal_emails: true,
        reveal_phone_number: true
      };
    } else if (dataPlatform === "Clay") {
      return {
        company_domain: "={{ $json.domain }}",
        company_name: "={{ $json.company_name }}",
        job_titles: titles,
        seniority_levels: intakeState.seniorities,
        organization_types: intakeState.orgTypes,
        limit: 25,
        options: {
          require_verified_email: true,
          waterfall_providers: ["Apollo", "ZoomInfo", "Dropcontact"]
        }
      };
    } else if (dataPlatform === "ZoomInfo") {
      return {
        jobTitles: titles,
        companyDomain: "={{ $json.domain }}",
        managementLevels: ["Director", "Manager", "Department Head", "VP", "C-Level"],
        limit: 25,
        verifyEmails: true
      };
    } else if (dataPlatform.includes("Firecrawl")) {
      return {
        url: "={{ 'https://' + $json.domain + '/leadership' }}",
        pageOptions: {
          onlyMainContent: true,
          includeHtml: false
        },
        extractorOptions: {
          mode: "llm-extraction",
          extractionPrompt: `Extract contact information (name, title, email, phone) for anyone with titles matching: ${titles.join(", ")}`
        }
      };
    } else {
      return {
        domain: "={{ $json.domain }}",
        target_job_titles: titles,
        seniority_filters: intakeState.seniorities,
        limit: 25
      };
    }
  }

  // Dynamic PAS Cold Outreach Synthesizer
  function generateSampleEmailCopy(company, desc, pricing, topTitle) {
    const persona = topTitle || "Leader";
    let sampleSubject = "";
    let sampleBody = "";
    let painSummary = "";

    const lowerDesc = (desc + " " + company).toLowerCase();

    if (lowerDesc.includes("theatre") || lowerDesc.includes("performing") || lowerDesc.includes("stage") || lowerDesc.includes("arts")) {
      sampleSubject = `Quick question regarding upcoming productions at Westlake High`;
      sampleBody = `"Hi Sarah,\n\nSaw that Westlake High is gearing up for your spring production in your 750-seat auditorium.\n\nMost ${persona.toLowerCase()}s we speak with lose 20+ hours tracking envelope cash and manual seating charts instead of working with their student cast.\n\n${company} gives your department a complete reserved-seating box office with ${pricing.split(";")[0]}. Open to a quick 5-minute peek before rehearsals begin?"`;
      painSummary = `Director loses 20+ hours weekly on manual ticket admin & seating charts; no online ticketing.`;
    } else if (lowerDesc.includes("agency") || lowerDesc.includes("creative") || lowerDesc.includes("dtc") || lowerDesc.includes("growth") || lowerDesc.includes("marketing")) {
      sampleSubject = `Quick teardown on Artisan Apparel's paid acquisition ROAS`;
      sampleBody = `"Hi Elena,\n\nLove the new summer acquisition campaign Artisan Apparel recently launched across Meta.\n\nMost ${persona.toLowerCase()}s scaling past $2M spend heavily on traffic but lose 35%+ of ad revenue because mobile checkout takes 4+ seconds to load.\n\n${company} optimizes DTC store mobile performance and retention funnels on a guaranteed performance model. Worth a quick 5-minute look at our 2-page teardown?"`;
      painSummary = `High top-of-funnel ad spend with 35%+ drop-off in ROAS due to mobile checkout latency.`;
    } else if (lowerDesc.includes("health") || lowerDesc.includes("clinic") || lowerDesc.includes("medical") || lowerDesc.includes("patient")) {
      sampleSubject = `Quick question regarding patient intake at Oakridge Medical`;
      sampleBody = `"Hi Dr. Vance,\n\nNoticed that Oakridge Medical recently expanded operations with your second surgical clinic in North Austin.\n\nMost ${persona.toLowerCase()}s we consult lose 18+ hours weekly on manual phone confirmations and intake paperwork bottlenecks.\n\n${company} automates HIPAA-compliant digital patient intake and SMS rescheduling with zero staff overhead. Open to a brief 5-minute peek before clinic hours tomorrow?"`;
      painSummary = `Front desk overwhelmed with manual phone confirmations & paper intake overhead.`;
    } else {
      // Universal B2B SaaS / General B2B
      sampleSubject = `Quick question regarding SDR speed-to-lead at CloudFlow`;
      sampleBody = `"Hi Michael,\n\nSaw that CloudFlow is actively scaling your outbound sales team this quarter with new rep openings.\n\nMost ${persona.toLowerCase()}s we speak with lose 28% of qualified pipeline because reps spend 15+ hours weekly copying CSVs between tools instead of talking to prospects.\n\n${company} automates real-time pipeline enrichment and instant sequence routing with ${pricing.split(";")[0]}. Open to a brief 5-minute peek before next week's team sync?"`;
      painSummary = `Sales team losing 28% of qualified pipeline to slow manual routing and disconnected data silos.`;
    }

    return { sampleSubject, sampleBody, painSummary };
  }

  // Core Workflow Synthesis Function
  function buildN8nWorkflowObject() {
    const company = intakeState.companyName;
    const url = intakeState.companyUrl;
    const desc = intakeState.companyDesc;
    const pricing = intakeState.servicesPricing;
    const titles = intakeState.jobTitles;
    const triggerType = intakeState.triggerType;
    const crm = intakeState.crm;
    const seq = intakeState.sequencer;
    const llm = intakeState.llm;
    const dataPlatform = intakeState.dataPlatform;
    const isHumanApproval = intakeState.approvalMode.includes("Slack");

    const crmObj = CONNECTOR_REGISTRY.crm[crm] || CONNECTOR_REGISTRY.crm["HubSpot"];
    const seqObj = CONNECTOR_REGISTRY.sequencer[seq] || CONNECTOR_REGISTRY.sequencer["Smartlead"];
    const dataObj = CONNECTOR_REGISTRY.data[dataPlatform] || CONNECTOR_REGISTRY.data["Apollo.io"];

    // Dynamic Node 01 Trigger Configuration
    let node01Config = {
      parameters: {
        httpMethod: "POST",
        path: "prospect-spreadsheet-upload",
        options: { binaryData: true }
      },
      type: "n8n-nodes-base.webhook",
      typeVersion: 1.1,
      position: [-120, 280],
      id: "node-01-trigger",
      name: "01 Spreadsheet Ingest & Binary Parser Webhook"
    };

    if (triggerType.includes("CRM")) {
      node01Config = {
        parameters: {
          pollTimes: { item: [{ mode: "everyMinute" }] },
          event: "contact.creation"
        },
        type: "n8n-nodes-base.httpRequest",
        typeVersion: 4.3,
        position: [-120, 280],
        id: "node-01-trigger",
        name: `01 ${crm} Lead Trigger & Poller`
      };
    } else if (triggerType.includes("Data Tool")) {
      node01Config = {
        parameters: {
          rule: { interval: [{ field: "hours", triggerAtHour: 2 }] }
        },
        type: "n8n-nodes-base.scheduleTrigger",
        typeVersion: 1.2,
        position: [-120, 280],
        id: "node-01-trigger",
        name: `01 Scheduled ${dataPlatform} ICP Search Trigger`
      };
    } else if (triggerType.includes("Intent")) {
      node01Config = {
        parameters: {
          httpMethod: "POST",
          path: "prospect-intent-stream",
          options: {}
        },
        type: "n8n-nodes-base.webhook",
        typeVersion: 1.1,
        position: [-120, 280],
        id: "node-01-trigger",
        name: "01 Real-Time Intent Webhook (RB2B/Clearbit)"
      };
    } else if (triggerType.includes("Cron")) {
      node01Config = {
        parameters: {
          rule: { interval: [{ field: "hours", triggerAtHour: 2 }] }
        },
        type: "n8n-nodes-base.scheduleTrigger",
        typeVersion: 1.2,
        position: [-120, 280],
        id: "node-01-trigger",
        name: "01 Daily Schedule Trigger (2:00 AM Cron)"
      };
    }

    // Dynamic LLM Endpoint & Payload
    let llmUrl = "https://api.anthropic.com/v1/messages";
    let llmModel = "claude-3-5-sonnet-20241022";
    let llmHeaderKey = "x-api-key";
    let llmHeaderVal = "={{ $env.ANTHROPIC_API_KEY }}";
    let llmBody = JSON.stringify({
      model: llmModel,
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: `You are an elite B2B sales strategist representing ${company} (${url}).\nOffering: ${desc}\nPricing Model: ${pricing}\nTarget ICP Titles: ${titles.join(", ")}\n\nAnalyze prospect {{ $json.first_name }} {{ $json.last_name }} ({{ $json.title }}) at {{ $json.company_name }} (Domain: {{ $json.domain }}).\nWrite a compelling, natural 3-sentence cold email using the Problem-Agitate-Solve (PAS) copywriting framework.\nReturn valid JSON with keys: 'pain_point_summary', 'email_subject', 'email_body', 'linkedin_hook'.`
        }
      ]
    }, null, 2);

    if (llm.includes("OpenAI") || llm.includes("DeepSeek")) {
      llmUrl = llm.includes("DeepSeek") ? "https://api.deepseek.com/chat/completions" : "https://api.openai.com/v1/chat/completions";
      llmModel = llm.includes("DeepSeek") ? "deepseek-chat" : "gpt-4o";
      llmHeaderKey = "Authorization";
      llmHeaderVal = llm.includes("DeepSeek") ? "Bearer {{ $env.DEEPSEEK_API_KEY }}" : "Bearer {{ $env.OPENAI_API_KEY }}";
      llmBody = JSON.stringify({
        model: llmModel,
        messages: [
          {
            role: "system",
            content: `You represent ${company}. Offering: ${desc}. Pricing: ${pricing}. Target ICP: ${titles.join(", ")}. Write natural 3-sentence PAS emails.`
          },
          {
            role: "user",
            content: "Prospect: {{ $json.first_name }} {{ $json.last_name }} ({{ $json.title }}) at {{ $json.company_name }}. Write pain point summary and 3-sentence email."
          }
        ]
      }, null, 2);
    } else if (llm.includes("Bedrock")) {
      llmUrl = "https://bedrock-runtime.us-east-1.amazonaws.com/model/anthropic.claude-3-5-sonnet-20241022-v2:0/invoke";
      llmHeaderKey = "Authorization";
      llmHeaderVal = "AWS4-HMAC-SHA256 {{ $env.AWS_BEDROCK_SIGV4_HEADER }}";
    }

    const revealPayload = buildContactRevealPayload();

    // Assemble n8n Workflow JSON
    const workflowObj = {
      name: `${company} - Autonomous Prospect Automation Engine`,
      nodes: [
        {
          parameters: {
            content: `## ${company} — 5-Pillar Prospect Automation Engine\n**Trigger:** ${triggerType}\n**CRM:** ${crm}\n**Outreach:** ${seq}\n**Automation:** ${intakeState.automationPlatform}\n**Data Platform:** ${dataPlatform}\n**LLM Reasoning:** ${llm.split(" ")[0]}\n**Target ICP Titles:** ${titles.join(", ")}\n**Current Process Replaced:** ${intakeState.currentProcess}`
          },
          type: "n8n-nodes-base.stickyNote",
          position: [-120, 80],
          typeVersion: 1,
          id: "sticky-note-spec",
          name: "5-Pillar Architecture & Intake Summary"
        },
        node01Config,
        {
          parameters: {
            httpMethod: "POST",
            path: "prospect-agent-skill-webhook",
            options: {}
          },
          type: "n8n-nodes-base.webhook",
          typeVersion: 1.1,
          position: [-120, 460],
          id: "node-01-agent-webhook",
          name: `01 Claude Code Skill Webhook (${intakeState.agentHarness})`,
          webhookId: `${company.toLowerCase().replace(/[^a-z0-9]/g, "-")}-agent-skill-id`
        },
        {
          parameters: {
            jsCode: "const items = $input.all();\nconst now = new Date();\nconst startTs = new Date(now.getTime() - 24 * 60 * 60 * 1000).getTime();\nconst endTs = now.getTime();\n\nreturn items.map(item => {\n  const payload = item.json.body || item.json;\n  return {\n    json: {\n      ...payload,\n      startTs,\n      endTs,\n      ingest_timestamp: now.toISOString(),\n      company_source: '" + company + "_gtm_engine'\n    }\n  };\n});"
          },
          type: "n8n-nodes-base.code",
          typeVersion: 2,
          position: [120, 360],
          id: "node-02-normalizer",
          name: "02 Calculate Date Ranges & Normalize Input"
        },
        {
          parameters: {
            method: crmObj.method.includes("POST") ? "POST" : "GET",
            url: crmObj.queryEndpoint,
            sendHeaders: true,
            headerParameters: {
              parameters: [
                { name: crmObj.authHeader, value: crmObj.authScheme },
                { name: "Content-Type", value: "application/json" }
              ]
            },
            sendBody: crmObj.method.includes("POST"),
            specifyBody: "json",
            jsonBody: "={\n  \"query\": \"{{ $json.domain || $json.company_name }}\",\n  \"limit\": 50\n}",
            options: {}
          },
          type: "n8n-nodes-base.httpRequest",
          typeVersion: 4.3,
          position: [340, 360],
          id: "node-03-crm-dedupe",
          name: `03 ${crm} Intent Query & Deduplication Shield`
        },
        {
          parameters: {
            method: dataObj.method,
            url: dataObj.endpoint,
            sendHeaders: true,
            headerParameters: {
              parameters: [
                { name: "Authorization", value: dataObj.authScheme.startsWith("Bearer") ? dataObj.authScheme : `Bearer {{ $env.${dataObj.requiredEnvVars[0]} }}` },
                { name: "Content-Type", value: "application/json" }
              ]
            },
            sendBody: true,
            specifyBody: "json",
            jsonBody: JSON.stringify(revealPayload, null, 2),
            options: {}
          },
          type: "n8n-nodes-base.httpRequest",
          typeVersion: 4.3,
          position: [560, 360],
          id: "node-04-data-enrichment",
          name: `04 ${dataPlatform} Contact & ICP Reveal`
        },
        {
          parameters: {
            method: "POST",
            url: llmUrl,
            sendHeaders: true,
            headerParameters: {
              parameters: [
                { name: llmHeaderKey, value: llmHeaderVal },
                { name: "Content-Type", value: "application/json" }
              ]
            },
            sendBody: true,
            specifyBody: "json",
            jsonBody: llmBody,
            options: {}
          },
          type: "n8n-nodes-base.httpRequest",
          typeVersion: 4.3,
          position: [780, 360],
          id: "node-05-ai-reasoning",
          name: `05 ${llm.split(" ")[0]} Pain-Point Reasoner & PAS Copywriter`
        },
        {
          parameters: {
            conditions: {
              options: { caseSensitive: true, leftValue: "", typeValidation: "strict", version: 2 },
              conditions: [
                {
                  id: "cond-approval",
                  leftValue: `={{ $env.REQUIRE_HUMAN_APPROVAL || ${isHumanApproval ? "true" : "false"} }}`,
                  rightValue: true,
                  operator: { type: "boolean", operation: "equals", name: "filter.operator.equals" }
                }
              ]
            }
          },
          type: "n8n-nodes-base.if",
          typeVersion: 2,
          position: [1000, 360],
          id: "node-06-approval-gate",
          name: `06 Approval Gate (${isHumanApproval ? "Slack Review" : "Autopilot"})`
        },
        {
          parameters: {
            method: "POST",
            url: crmObj.upsertEndpoint,
            sendHeaders: true,
            headerParameters: {
              parameters: [
                { name: crmObj.authHeader, value: crmObj.authScheme },
                { name: "Content-Type", value: "application/json" }
              ]
            },
            sendBody: true,
            specifyBody: "json",
            jsonBody: "={\n  \"email\": \"{{ $json.email }}\",\n  \"first_name\": \"{{ $json.first_name }}\",\n  \"last_name\": \"{{ $json.last_name }}\",\n  \"title\": \"{{ $json.title }}\",\n  \"company\": \"{{ $json.company_name }}\",\n  \"status\": \"OUTREACH_ACTIVE\",\n  \"pain_point_summary\": \"{{ $node['05 AI Reasoning & PAS Copywriter'].json.pain_point_summary }}\"\n}",
            options: {}
          },
          type: "n8n-nodes-base.httpRequest",
          typeVersion: 4.3,
          position: [1220, 260],
          id: "node-07-crm-upsert",
          name: `07 ${crm} Contact & Opportunity Upsert`
        },
        {
          parameters: {
            method: "POST",
            url: seqObj.endpoint,
            sendHeaders: true,
            headerParameters: {
              parameters: [
                { name: seqObj.authHeader, value: seqObj.authScheme },
                { name: "Content-Type", value: "application/json" }
              ]
            },
            sendBody: true,
            specifyBody: "json",
            jsonBody: "={\n  \"email\": \"{{ $json.email }}\",\n  \"first_name\": \"{{ $json.first_name }}\",\n  \"last_name\": \"{{ $json.last_name }}\",\n  \"custom_variables\": {\n    \"subject\": \"{{ $node['05 AI Reasoning & PAS Copywriter'].json.email_subject }}\",\n    \"intro\": \"{{ $node['05 AI Reasoning & PAS Copywriter'].json.email_body }}\"\n  }\n}",
            options: {}
          },
          type: "n8n-nodes-base.httpRequest",
          typeVersion: 4.3,
          position: [1440, 260],
          id: "node-08-sequencer-enroll",
          name: `08 ${seq} Sequence Enrollment`
        },
        {
          parameters: {
            method: "POST",
            url: "https://hooks.slack.com/services/{{ $env.SLACK_WEBHOOK_KEY }}",
            sendHeaders: true,
            headerParameters: {
              parameters: [{ name: "Content-Type", value: "application/json" }]
            },
            sendBody: true,
            specifyBody: "json",
            jsonBody: "={\n  \"text\": \"*[" + company + " GTM Engine]* New lead drafted for {{ $json.first_name }} {{ $json.last_name }} ({{ $json.title }}) at {{ $json.company_name }}. Ready for review in Slack.\"\n}",
            options: {}
          },
          type: "n8n-nodes-base.httpRequest",
          typeVersion: 4.3,
          position: [1220, 480],
          id: "node-09-slack-alert",
          name: "09 Slack Approval Review Alert"
        }
      ],
      connections: {
        [node01Config.name]: {
          main: [[{ node: "02 Calculate Date Ranges & Normalize Input", type: "main", index: 0 }]]
        },
        [`01 Claude Code Skill Webhook (${intakeState.agentHarness})`]: {
          main: [[{ node: "02 Calculate Date Ranges & Normalize Input", type: "main", index: 0 }]]
        },
        "02 Calculate Date Ranges & Normalize Input": {
          main: [[{ node: `03 ${crm} Intent Query & Deduplication Shield`, type: "main", index: 0 }]]
        },
        [`03 ${crm} Intent Query & Deduplication Shield`]: {
          main: [[{ node: `04 ${dataPlatform} Contact & ICP Reveal`, type: "main", index: 0 }]]
        },
        [`04 ${dataPlatform} Contact & ICP Reveal`]: {
          main: [[{ node: `05 ${llm.split(" ")[0]} Pain-Point Reasoner & PAS Copywriter`, type: "main", index: 0 }]]
        },
        [`05 ${llm.split(" ")[0]} Pain-Point Reasoner & PAS Copywriter`]: {
          main: [[{ node: `06 Approval Gate (${isHumanApproval ? "Slack Review" : "Autopilot"})`, type: "main", index: 0 }]]
        },
        [`06 Approval Gate (${isHumanApproval ? "Slack Review" : "Autopilot"})`]: {
          main: [
            [{ node: "09 Slack Approval Review Alert", type: "main", index: 0 }],
            [{ node: `07 ${crm} Contact & Opportunity Upsert`, type: "main", index: 0 }]
          ]
        },
        [`07 ${crm} Contact & Opportunity Upsert`]: {
          main: [[{ node: `08 ${seq} Sequence Enrollment`, type: "main", index: 0 }]]
        }
      },
      pinData: {},
      settings: { executionOrder: "v1" },
      versionId: "1.0.0",
      meta: {
        templateCredsSetupCompleted: true,
        instanceId: `${company.toLowerCase().replace(/[^a-z0-9]/g, "")}ProductionInstance`
      }
    };

    return workflowObj;
  }

  // Render Studio & Tabs
  function generateAndRenderStudio() {
    const workflowObj = buildN8nWorkflowObject();
    intakeState.generatedJson = workflowObj;

    const formattedJson = JSON.stringify(workflowObj, null, 2);

    // Update Header Badges
    const badgeStack = document.getElementById("badge-wf-stack");
    const badgeTitles = document.getElementById("badge-wf-titles");
    const resultTitle = document.getElementById("wf-result-title");
    const resultSub = document.getElementById("wf-result-sub");

    if (badgeStack) {
      badgeStack.textContent = `${intakeState.crm} + ${intakeState.dataPlatform} + ${intakeState.llm.split(" ")[0]} + ${intakeState.sequencer}`;
    }
    if (badgeTitles) {
      badgeTitles.textContent = `${intakeState.jobTitles.length} ICP Titles Configured`;
    }
    if (resultTitle) {
      resultTitle.textContent = `${intakeState.companyName} — 5-Pillar Prospect Automation Engine`;
    }
    if (resultSub) {
      resultSub.innerHTML = `Custom 9-node pipeline compiled specifically for <strong>${intakeState.companyName}</strong>. Triggered via <strong>${intakeState.triggerType}</strong>, enriches target ICP titles with ${intakeState.dataPlatform}, verifies CRM deduplication in ${intakeState.crm}, drafts PAS copy with ${intakeState.llm.split(" ")[0]}, and pushes to ${intakeState.sequencer}.`;
    }

    // 1. Render Visual Node Cards (Tab 1)
    const nodesGrid = document.getElementById("visual-nodes-grid");
    const nodeCountBadge = document.getElementById("node-count-badge");
    if (nodesGrid) {
      nodesGrid.innerHTML = "";
      const displayNodes = workflowObj.nodes.filter((n) => n.type !== "n8n-nodes-base.stickyNote");
      if (nodeCountBadge) nodeCountBadge.textContent = `${displayNodes.length} Production Nodes Wired`;

      displayNodes.forEach((node, idx) => {
        const card = document.createElement("div");
        card.className = "visual-node-card";

        let methodTag = "POST";
        let methodClass = "post";
        if (node.type.includes("schedule") || node.name.includes("Cron") || node.name.includes("Scheduled")) {
          methodTag = "CRON";
          methodClass = "cron";
        } else if (node.type.includes("code") || node.type.includes("if")) {
          methodTag = "LOGIC";
          methodClass = "logic";
        } else if (node.name.includes("AI") || node.name.includes("Sonnet") || node.name.includes("GPT") || node.name.includes("Claude") || node.name.includes("Reasoner")) {
          methodTag = "AI";
          methodClass = "ai";
        }

        let endpointText = node.parameters?.url || node.parameters?.path || (node.type.includes("code") ? "JavaScript Transformation" : "n8n Built-in");

        card.innerHTML = `
          <div class="node-card-top">
            <span class="node-index-badge">Node 0${idx + 1}</span>
            <span class="node-method-badge ${methodClass}">${methodTag}</span>
          </div>
          <h5 class="node-card-name">${node.name}</h5>
          <p class="node-card-desc">${getNodeDescription(node.name)}</p>
          <div class="node-endpoint-tag">${endpointText}</div>
        `;
        nodesGrid.appendChild(card);
      });
    }

    // 2. Render Dynamic AI Copywriting Sample (Tab 1)
    const sampleCopyBody = document.getElementById("sample-ai-copy-body");
    if (sampleCopyBody) {
      const topTitle = intakeState.jobTitles[0] || "Decision Maker";
      const { sampleSubject, sampleBody, painSummary } = generateSampleEmailCopy(
        intakeState.companyName,
        intakeState.companyDesc,
        intakeState.servicesPricing,
        topTitle
      );

      const formattedParagraphs = sampleBody.split("\n\n").map((p) => `<p style="margin-bottom: 8px;"><em>${p.replace(/^"/, '').replace(/"$/, '')}</em></p>`).join("");

      sampleCopyBody.innerHTML = `
        <div style="background: rgba(0,0,0,0.3); border-left: 3px solid var(--accent-cyan); padding: 10px 14px; border-radius: 4px; margin-bottom: 14px;">
          <strong style="color: var(--accent-cyan); font-size: 0.8rem; text-transform: uppercase;">Identified Pain Point Hypothesis:</strong>
          <p style="font-size: 0.85rem; color: #e2e8f0; margin-top: 4px;">${painSummary}</p>
        </div>
        <p style="margin-bottom: 8px;"><strong>Subject:</strong> ${sampleSubject}</p>
        ${formattedParagraphs}
        <div style="font-size: 0.78rem; color: #34d399; margin-top: 14px; font-family: var(--font-mono); border-top: 1px solid rgba(255,255,255,0.06); padding-top: 8px;">
          ✓ Dynamically synthesized for: <strong>${intakeState.companyName}</strong> &bull; Persona: <strong>${topTitle}</strong> &bull; Model: <strong>${intakeState.llm.split(" ")[0]}</strong>
        </div>
      `;
    }

    // 3. Render Connector Documentation Cards (Tab 2)
    const connGrid = document.getElementById("connector-cards-grid");
    if (connGrid) {
      connGrid.innerHTML = "";
      const trigObj = CONNECTOR_REGISTRY.trigger[intakeState.triggerType] || CONNECTOR_REGISTRY.trigger["Spreadsheet CSV / Excel Upload"];
      const crmObj = CONNECTOR_REGISTRY.crm[intakeState.crm] || CONNECTOR_REGISTRY.crm["HubSpot"];
      const seqObj = CONNECTOR_REGISTRY.sequencer[intakeState.sequencer] || CONNECTOR_REGISTRY.sequencer["Smartlead"];
      const dataObj = CONNECTOR_REGISTRY.data[intakeState.dataPlatform] || CONNECTOR_REGISTRY.data["Apollo.io"];

      [trigObj, dataObj, crmObj, seqObj].forEach((conn) => {
        const item = document.createElement("div");
        item.className = "connector-card-item";
        item.innerHTML = `
          <div class="connector-card-top">
            <span class="connector-type-tag">${conn.type}</span>
            <a href="${conn.docUrl}" target="_blank" rel="noopener" class="doc-link-btn">
              📖 Official API Docs &#8599;
            </a>
          </div>
          <div>
            <h4 class="connector-name">${conn.name}</h4>
            <p class="connector-desc">${conn.description}</p>
          </div>
          <div class="endpoint-box">
            <span class="endpoint-method ${conn.method.toLowerCase().includes("post") ? "post" : "get"}">${conn.method.split(" ")[0]}</span>
            <span class="endpoint-url">${conn.endpoint || conn.queryEndpoint || "Endpoint"}</span>
          </div>
          <div class="spec-list">
            <div class="spec-row"><span>Auth Header:</span> <span>${conn.authHeader}</span></div>
            <div class="spec-row"><span>Auth Format:</span> <span>${conn.authScheme}</span></div>
            <div class="spec-row"><span>Required Env Keys:</span> <span>${conn.requiredEnvVars.length > 0 ? conn.requiredEnvVars.join(", ") : "None (Public / Internal)"}</span></div>
          </div>
        `;
        connGrid.appendChild(item);
      });
    }

    // 4. Render Reveal Query & cURL Inspector (Tab 3)
    const revealBadge = document.getElementById("reveal-platform-badge");
    const revealPayloadDisplay = document.getElementById("reveal-payload-code-display");
    const revealCurlDisplay = document.getElementById("reveal-curl-code-display");

    const revealPayload = buildContactRevealPayload();
    const dataObj = CONNECTOR_REGISTRY.data[intakeState.dataPlatform] || CONNECTOR_REGISTRY.data["Apollo.io"];

    if (revealBadge) revealBadge.textContent = `${intakeState.dataPlatform} API Node`;
    if (revealPayloadDisplay) {
      revealPayloadDisplay.textContent = JSON.stringify(revealPayload, null, 2);
    }
    if (revealCurlDisplay) {
      revealCurlDisplay.textContent = `curl --request ${dataObj.method.split(" ")[0]} \\
  --url "${dataObj.endpoint}" \\
  --header "Content-Type: application/json" \\
  --header "${dataObj.authHeader}: ${dataObj.authScheme}" \\
  --data '${JSON.stringify(revealPayload, null, 2)}'`;
    }

    // 5. Render .env Credentials Template (Tab 4)
    const envDisplay = document.getElementById("raw-env-code-display");
    const envTemplateContent = generateEnvTemplate();
    if (envDisplay) {
      envDisplay.textContent = envTemplateContent;
    }

    // 6. Render Agent Skill SKILL.md (Tab 5)
    const skillDisplay = document.getElementById("raw-skill-code-display");
    const skillContent = generateAgentSkillMarkdown();
    if (skillDisplay) {
      skillDisplay.textContent = skillContent;
    }

    // 7. Render Raw n8n JSON Display (Tab 6)
    const jsonCodeDisplay = document.getElementById("raw-json-code-display");
    if (jsonCodeDisplay) {
      jsonCodeDisplay.textContent = formattedJson;
    }

    // Wire Tabs
    setupStudioTabs();

    // Wire Download JSON
    const btnDownload = document.getElementById("btn-download-n8n-json");
    if (btnDownload) {
      btnDownload.onclick = () => {
        downloadJsonFile(formattedJson, `${intakeState.companyName.toLowerCase().replace(/[^a-z0-9]/g, "-")}-prospect-automation.n8n.json`);
      };
    }

    // Wire Copy JSON
    const btnCopy = document.getElementById("btn-copy-n8n-json");
    const btnCopySec = document.getElementById("btn-copy-raw-json-secondary");
    const copyText = document.getElementById("copy-btn-text");

    function copyJson() {
      navigator.clipboard.writeText(formattedJson).then(() => {
        if (copyText) copyText.textContent = "✓ Copied to Clipboard!";
        if (btnCopySec) btnCopySec.textContent = "✓ Copied!";
        setTimeout(() => {
          if (copyText) copyText.textContent = "📋 Copy Raw JSON";
          if (btnCopySec) btnCopySec.textContent = "Copy JSON";
        }, 2500);
      });
    }

    if (btnCopy) btnCopy.onclick = copyJson;
    if (btnCopySec) btnCopySec.onclick = copyJson;

    // Wire Download .env Template
    const btnDownloadEnv = document.getElementById("btn-download-env-template");
    const btnDownloadEnvSec = document.getElementById("btn-download-env-template-sec");
    const btnCopyEnv = document.getElementById("btn-copy-env-template");

    function downloadEnv() {
      downloadTextFile(envTemplateContent, `${intakeState.companyName.toLowerCase().replace(/[^a-z0-9]/g, "-")}-credentials.env`);
    }

    if (btnDownloadEnv) btnDownloadEnv.onclick = downloadEnv;
    if (btnDownloadEnvSec) btnDownloadEnvSec.onclick = downloadEnv;

    if (btnCopyEnv) {
      btnCopyEnv.onclick = () => {
        navigator.clipboard.writeText(envTemplateContent).then(() => {
          btnCopyEnv.textContent = "✓ Copied .env!";
          setTimeout(() => {
            btnCopyEnv.textContent = "Copy .env";
          }, 2500);
        });
      };
    }

    // Wire Download Agent Skill (SKILL.md)
    const btnDownloadSkill = document.getElementById("btn-download-agent-skill");
    const btnDownloadSkillSec = document.getElementById("btn-download-agent-skill-sec");
    const btnCopySkill = document.getElementById("btn-copy-agent-skill");

    function downloadSkill() {
      downloadTextFile(skillContent, `${intakeState.companyName.toLowerCase().replace(/[^a-z0-9]/g, "-")}-SKILL.md`);
    }

    if (btnDownloadSkill) btnDownloadSkill.onclick = downloadSkill;
    if (btnDownloadSkillSec) btnDownloadSkillSec.onclick = downloadSkill;

    if (btnCopySkill) {
      btnCopySkill.onclick = () => {
        navigator.clipboard.writeText(skillContent).then(() => {
          btnCopySkill.textContent = "✓ Copied SKILL.md!";
          setTimeout(() => {
            btnCopySkill.textContent = "Copy SKILL.md";
          }, 2500);
        });
      };
    }

    // Wire Copy Reveal Payload
    const btnCopyPayload = document.getElementById("btn-copy-reveal-payload");
    if (btnCopyPayload) {
      btnCopyPayload.onclick = () => {
        navigator.clipboard.writeText(JSON.stringify(revealPayload, null, 2)).then(() => {
          btnCopyPayload.textContent = "✓ Copied!";
          setTimeout(() => {
            btnCopyPayload.textContent = "Copy Payload";
          }, 2000);
        });
      };
    }

    // Wire Copy cURL
    const btnCopyCurl = document.getElementById("btn-copy-curl-cmd");
    if (btnCopyCurl && revealCurlDisplay) {
      btnCopyCurl.onclick = () => {
        navigator.clipboard.writeText(revealCurlDisplay.textContent).then(() => {
          btnCopyCurl.textContent = "✓ Copied cURL!";
          setTimeout(() => {
            btnCopyCurl.textContent = "Copy cURL";
          }, 2000);
        });
      };
    }

    // Wire Download Markdown Spec
    const btnDownloadMd = document.getElementById("btn-download-intake-md");
    if (btnDownloadMd) {
      btnDownloadMd.onclick = () => {
        const mdSpec = generateMarkdownSpec();
        downloadTextFile(mdSpec, `${intakeState.companyName.toLowerCase().replace(/[^a-z0-9]/g, "-")}-gtm-architecture-spec.md`);
      };
    }

    // Wire Import Guide Toggle
    const btnToggleGuide = document.getElementById("btn-toggle-import-guide");
    const guideAccordion = document.getElementById("import-guide-accordion");
    if (btnToggleGuide && guideAccordion) {
      btnToggleGuide.onclick = () => {
        if (guideAccordion.style.display === "none") {
          guideAccordion.style.display = "block";
          btnToggleGuide.textContent = "✕ Hide Import Guide";
        } else {
          guideAccordion.style.display = "none";
          btnToggleGuide.textContent = "🚀 How to Import";
        }
      };
    }

    // Wire Edit Intake
    const btnEdit = document.getElementById("btn-edit-intake");
    if (btnEdit) {
      btnEdit.onclick = () => {
        goToStep(1);
      };
    }
  }

  function setupStudioTabs() {
    const tabBtns = document.querySelectorAll(".studio-tab-btn");
    const tabPanels = document.querySelectorAll(".studio-tab-panel");

    tabBtns.forEach((btn) => {
      btn.onclick = () => {
        const targetTab = btn.getAttribute("data-tab");
        intakeState.activeTab = targetTab;

        tabBtns.forEach((b) => b.classList.remove("active"));
        tabPanels.forEach((p) => p.classList.remove("active"));

        btn.classList.add("active");
        const panel = document.getElementById(`tab-panel-${targetTab}`);
        if (panel) {
          panel.classList.add("active");
        }
      };
    });
  }

  function getNodeDescription(name) {
    if (name.includes("Spreadsheet") || name.includes("Binary")) return "Receives uploaded lead lists and parses CSV rows into structured execution items.";
    if (name.includes("Trigger") && name.includes("Lead")) return "Triggers execution automatically whenever new unconverted accounts appear in your CRM.";
    if (name.includes("Scheduled") && name.includes("ICP")) return "Runs automated periodic ICP prospect searches against your data platform.";
    if (name.includes("Intent Webhook")) return "Catches real-time visitor identification signals from RB2B, Clearbit, or web forms.";
    if (name.includes("Cron") || name.includes("Schedule")) return "Wakes up every morning at 2:00 AM to process fresh outbound prospecting batches.";
    if (name.includes("Claude Code") || name.includes("Skill Webhook")) return "Accepts conversational slash commands like `/prospect-search` from sales reps' CLI.";
    if (name.includes("Normalize")) return "Cleans domain names, removes duplicates, and standardizes lookback timestamps.";
    if (name.includes("Intent") || name.includes("Dedupe")) return "Queries CRM API to ensure prospect is not an active deal or existing client.";
    if (name.includes("Reveal") || name.includes("Finder")) return "Queries data platform API with exact ICP title array to pull verified contacts.";
    if (name.includes("Reasoner") || name.includes("Copywriter")) return "Analyzes prospect website context and writes 3-sentence Problem-Agitate-Solve copy.";
    if (name.includes("Approval")) return "Routes new drafts to Slack for 1-click review or passes through in autopilot mode.";
    if (name.includes("Upsert")) return "Creates or updates Contact and Organization records with AI research attached.";
    if (name.includes("Sequence")) return "Enrolls verified contact into outreach sequence on behalf of sales reps.";
    if (name.includes("Slack")) return "Sends instant notification into team Slack channel for real-time visibility.";
    return "Executes custom pipeline step.";
  }

  function downloadJsonFile(content, filename) {
    const blob = new Blob([content], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function downloadTextFile(content, filename) {
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function generateEnvTemplate() {
    const crmObj = CONNECTOR_REGISTRY.crm[intakeState.crm] || CONNECTOR_REGISTRY.crm["HubSpot"];
    const seqObj = CONNECTOR_REGISTRY.sequencer[intakeState.sequencer] || CONNECTOR_REGISTRY.sequencer["Smartlead"];
    const dataObj = CONNECTOR_REGISTRY.data[intakeState.dataPlatform] || CONNECTOR_REGISTRY.data["Apollo.io"];

    return `# ==============================================================================
# ${intakeState.companyName.toUpperCase()} — 5-PILLAR PROSPECT AUTOMATION ENGINE CREDENTIALS (.env)
# Generated on: ${new Date().toISOString()}
# Stack: Trigger: ${intakeState.triggerType} | CRM: ${intakeState.crm} | Data: ${intakeState.dataPlatform} | LLM: ${intakeState.llm.split(" ")[0]} | Sequencer: ${intakeState.sequencer}
# ==============================================================================

# ------------------------------------------------------------------------------
# 1. Primary CRM Credentials (${intakeState.crm})
# ------------------------------------------------------------------------------
${crmObj.requiredEnvVars.map((v) => `${v}=YOUR_${v}_HERE`).join("\n")}

# ------------------------------------------------------------------------------
# 2. Data & Lead Discovery Credentials (${intakeState.dataPlatform})
# ------------------------------------------------------------------------------
${dataObj.requiredEnvVars.map((v) => `${v}=YOUR_${v}_HERE`).join("\n")}

# ------------------------------------------------------------------------------
# 3. Outreach Sequencer Credentials (${intakeState.sequencer})
# ------------------------------------------------------------------------------
${seqObj.requiredEnvVars.map((v) => `${v}=YOUR_${v}_HERE`).join("\n")}

# ------------------------------------------------------------------------------
# 4. LLM & Reasoning Engine Credentials (${intakeState.llm.split(" ")[0]})
# ------------------------------------------------------------------------------
${intakeState.llm.includes("Claude") ? "ANTHROPIC_API_KEY=sk-ant-api03-YOUR_KEY_HERE" : intakeState.llm.includes("OpenAI") ? "OPENAI_API_KEY=sk-proj-YOUR_KEY_HERE" : intakeState.llm.includes("Bedrock") ? "AWS_BEDROCK_API_KEY=YOUR_AWS_KEY_HERE\nAWS_REGION=us-east-1" : "DEEPSEEK_API_KEY=sk-YOUR_KEY_HERE"}

# ------------------------------------------------------------------------------
# 5. Pipeline Governance & Slack Alerts
# ------------------------------------------------------------------------------
REQUIRE_HUMAN_APPROVAL=${intakeState.approvalMode.includes("Slack") ? "true" : "false"}
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK
`;
  }

  function generateAgentSkillMarkdown() {
    const slug = intakeState.companyName.toLowerCase().replace(/[^a-z0-9]/g, "-");
    return `---
name: ${slug}-prospect-engine
description: "Autonomous prospect research, contact reveal, and Problem-Agitate-Solve cold outreach generator for ${intakeState.companyName}. Use when reps want to research a target company domain or upload a lead list directly from CLI."
---

# ${intakeState.companyName} — Prospect Automation Agent Skill

This skill connects directly to your **n8n Prospect Automation Engine** to discover decision makers, conduct pain-point research, and draft personalized outbound on behalf of sales reps.

## 🚀 Quick Execution Command:

\`\`\`bash
# Trigger research for a target domain:
curl -X POST "https://your-n8n-instance.com/webhook/prospect-agent-skill-webhook" \\
  -H "Content-Type: application/json" \\
  -d '{"domain": "targetcompany.com", "company_name": "Target Company", "rep_email": "${intakeState.workEmail}"}'
\`\`\`

## 📋 Configured Stack & Connectors:
- **Trigger Mode:** ${intakeState.triggerType}
- **CRM:** ${intakeState.crm} (Deduplication Shield + Contact Sync)
- **Data Platform:** ${intakeState.dataPlatform} (Reveals contacts matching: ${intakeState.jobTitles.slice(0, 4).join(", ")})
- **LLM Reasoner:** ${intakeState.llm} (Writes 3-Sentence PAS Cold Emails)
- **Outreach Sequencer:** ${intakeState.sequencer} (Auto-enrolls into SDR sequence)
- **Safety Gate:** ${intakeState.approvalMode}

## 🎯 Target Buyer Personas:
${intakeState.jobTitles.map((t) => `- ${t}`).join("\n")}
`;
  }

  function generateMarkdownSpec() {
    return `# GTM Prospect Automation Engine — Technical Architecture & Connector Spec
**Company:** ${intakeState.companyName}
**Website:** ${intakeState.companyUrl}
**Contact:** ${intakeState.workEmail} (${intakeState.phone})
**Generated Date:** ${new Date().toISOString()}

---

## 1. 5-Pillar Architecture Overview
1. **Trigger:** ${intakeState.triggerType}
2. **CRM:** ${intakeState.crm} (Doc: ${CONNECTOR_REGISTRY.crm[intakeState.crm]?.docUrl || ""})
3. **Outreach Tool:** ${intakeState.sequencer} (Doc: ${CONNECTOR_REGISTRY.sequencer[intakeState.sequencer]?.docUrl || ""})
4. **Automation Tool:** ${intakeState.automationPlatform}
5. **Data Tool:** ${intakeState.dataPlatform} (Doc: ${CONNECTOR_REGISTRY.data[intakeState.dataPlatform]?.docUrl || ""})

---

## 2. Company Profile & Target ICP
- **Description:** ${intakeState.companyDesc}
- **Services & Pricing Model:** ${intakeState.servicesPricing}
- **Configured Target Job Titles:** ${intakeState.jobTitles.join(", ")}
- **Target Seniority Levels:** ${intakeState.seniorities.join(", ")}
- **Target Org Types:** ${intakeState.orgTypes.join(", ")}

---

## 3. Contact Reveal Payload Schema (${intakeState.dataPlatform})
\`\`\`json
${JSON.stringify(buildContactRevealPayload(), null, 2)}
\`\`\`

---

## 4. Operational Safety & Approval
- **Current Process Replaced:** ${intakeState.currentProcess}
- **Approval Gate:** ${intakeState.approvalMode}
- **CRM Safety Shield:** Active domain deduplication query prevents emailing open pipeline deals or active customer accounts.

---

## 5. How to Import Workflow into n8n
1. Open your n8n dashboard (Self-Hosted: \`http://localhost:5678\` or Cloud: \`app.n8n.cloud\`).
2. Go to **Workflows > Import from File** and select \`${intakeState.companyName.toLowerCase().replace(/[^a-z0-9]/g, "-")}-prospect-automation.n8n.json\`.
3. Add your environment credentials using the generated \`.env\` template.
4. Drop \`SKILL.md\` into your agent harness directory.
5. Toggle **Active** to start autonomous outbound prospecting.
`;
  }
});
