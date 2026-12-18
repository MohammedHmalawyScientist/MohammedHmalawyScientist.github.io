/*
 * Portfolio project data: the single place to edit projects.
 * Every statement here comes from the approved Master CV or the
 * Professional Experience Inventory (see README.md, "Content sources").
 *
 * Fields
 *   id          unique slug (also used for the #project-<id> deep link)
 *   title       project name
 *   context     where it was done (employer, programme or portfolio)
 *   year        display year
 *   categories  filter keys: bi | automation | analytics | prototype | datascience
 *   featured    true = large card in the "Featured" row
 *   summary     one or two sentences for the card
 *   tech        tools actually used
 *   visual      key of the decorative card illustration (see main.js)
 *   links       [{ label, url, type: 'video' | 'code' | 'prototype' | 'doc' }]
 *   detail      optional object rendered in the project dialog
 *   cover       optional image path shown on the project card instead of the illustration
 *   images      optional [{ src, alt, caption }] shown as a gallery in the project dialog
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: 'healthcare-analytics',
    title: 'Healthcare Revenue-Cycle Analytics',
    context: 'Vertex Technologies · BDA Requalification Program',
    year: '2026',
    categories: ['bi', 'analytics'],
    featured: true,
    summary:
      'End-to-end BI solution that links three disconnected healthcare systems into one validated Power BI model, so leadership can see patient-program reach, time to treatment, practice growth and revenue-cycle health in one place.',
    tech: ['Power BI', 'DAX', 'Python (pandas)', 'DuckDB SQL', 'Parquet', 'Galaxy schema'],
    visual: 'model',
    links: [],
    detail: {
      problem:
        'A specialty ophthalmology practice running a buy-and-bill model kept its data in three systems that had never been connected: EHR appointments, billing charges and a manufacturer patient-support enrollment program. Leadership could not tell whether patients reached by the support program started treatment sooner or stayed on treatment longer, or how growth, drug adoption and reimbursement were trending.',
      role:
        'Sole analyst on the project, delivered within a four-week, mentor-reviewed program: business problem statement, stakeholder map, user stories with acceptance criteria, data profiling, pipeline, data model, DAX, report design, validation, documentation, live presentation and defense.',
      approach: [
        'Layered pipeline: read-only raw exports, cleaning in Python (pandas) with every original value kept next to its cleaned version, cross-system linking and business logic in DuckDB SQL, and six BI-ready Parquet tables imported into Power BI.',
        'Conservative data-quality rules: only proven duplicates removed, placeholder text converted to real missing values, missing money never treated as $0, repeated charge records counted once, outliers flagged rather than deleted.',
        'Galaxy-schema semantic model: three fact tables at their natural grain (appointment, charge line, enrollment) sharing patient, date and service-code dimensions, with single-direction one-to-many relationships and no fact-to-fact joins.',
        'Comparison design that avoids bias: matched observation windows for enrolled and non-enrolled patients, results stated as associations and never as causal effects.',
      ],
      features: [
        'Four-page interactive report (Overview, Patients & Growth, Enrollment Timing & Eylea HD, Revenue Lifecycle) plus a drill-through page and a custom tooltip page',
        'Bookmark-driven filter panel with one-click reset, field-parameter metric selectors and synchronized slicers',
        'Year-to-month drill-down, a patients / percentage toggle and a locked population filter',
        'Software Requirements Specification and a dashboard guide documenting every rule, measure and page',
      ],
      outcomes: [
        'Automated checks at every pipeline layer passed, and key KPIs were reconciled against independent Python calculations.',
        'Presented live in Power BI to four group leads from different international locations and received positive feedback.',
        'Followed up the review with a written investigation of two questioned KPIs, confirming both and recommending clearer labels and new data fields.',
      ],
      note:
        'Built on a dataset provided for the program. Screenshots show aggregated figures for adult patients only; no patient-level data is displayed. All comparisons are associations, not causal effects.',
    },
    cover: 'assets/img/projects/healthcare/01-overview.png',
    images: [
      { src: 'assets/img/projects/healthcare/01-overview.png', alt: 'Overview page: program reach cards, time to first charge by program status, 12-month billing comparison and practice revenue KPIs', caption: 'Overview: program reach, start, stay and practice performance in one page' },
      { src: 'assets/img/projects/healthcare/02-patients-growth.png', alt: 'Patients and Practice Growth page: patient KPIs, recorded appointments by year, new patients per year, age and diagnosis breakdowns', caption: 'Patients & Growth: who the patients are and whether the practice is growing' },
      { src: 'assets/img/projects/healthcare/03-enrollment-timing-eylea-hd.png', alt: 'Enrollment Timing and Eylea HD page: visit timing after enrollment, Eylea HD adoption trend and switch history', caption: 'Enrollment Timing & Eylea HD: time to first visit and adoption of the higher-dose drug' },
      { src: 'assets/img/projects/healthcare/04-revenue-lifecycle.png', alt: 'Revenue Lifecycle page: charged, allowed and reimbursed totals and trends, rates by year, service-code matrix and charge concentration', caption: 'Revenue Lifecycle: charged vs. allowed vs. reimbursed, with a service-code drill-through source' },
      { src: 'assets/img/projects/healthcare/05-service-code-drill-through.png', alt: 'Service Code Detail drill-through page for one service code with trend charts and a yearly table', caption: 'Drill-through: detail for a single service code, opened from the Revenue Lifecycle matrix' },
      { src: 'assets/img/projects/healthcare/06-data-model.png', alt: 'Galaxy schema diagram: three fact tables (appointment, charge line, enrollment) sharing patient, date and service-code dimensions', caption: 'Data model: galaxy schema with three facts at their own grain and shared dimensions' },
    ],
  },
  {
    id: 'tableau-poc',
    title: 'Dynamic Multi-Measure Trend Chart',
    context: 'Vertex Technologies · Tableau proof of concept',
    year: '2026',
    categories: ['prototype', 'bi'],
    featured: true,
    summary:
      'Proof of concept that lets users compare any combination of about 20 approved calculated measures on one trend chart, without modifying or duplicating the underlying data source.',
    tech: ['Tableau', 'Data scaffolding', 'Parameters', 'Calculated fields', 'Excel'],
    visual: 'lines',
    links: [],
    detail: {
      problem:
        'Users needed to select one or more measures from a strictly controlled list of about 20 complex calculated fields and see each as its own line on a single chart. The original data source could not be changed, other calculated fields had to stay hidden, and existing calculations had to be preserved.',
      role: 'Evaluated the design options, built the POC workbook, and reported findings and trade-offs to the stakeholder in two written updates.',
      approach: [
        'Option 1, parameters with calculated fields: strict control and no duplication, but a dual axis limits a cohesive comparison to two measures, and several dropdowns hurt usability.',
        'Option 2, Measure Names / Measure Values on a duplicated data source: native multi-select, but it exposes every measure by default and adds maintenance and version-control risk.',
        'Final solution after a stakeholder follow-up: data scaffolding, using a standalone list of approved measures joined 1=1 to the data. This gives multi-select, only approved measures, one unified chart and a single source of truth.',
      ],
      features: [
        'Multi-select measure filter restricted to the approved list',
        'Separate trend line per selected measure on one chart',
        'No change to, or duplication of, the original data source',
      ],
      outcomes: [
        'Revised POC delivered after incorporating stakeholder feedback on maintainability and version control.',
        'Documented the row-multiplication effect of scaffolding and recommended extracts (.hyper), pre-aggregation at the needed date grain, and moving unpivoting to backend ETL if production volumes require it.',
      ],
      note: 'A proof of concept: the performance strategies are recommendations, not measured production results.',
    },
    cover: 'assets/img/projects/tableau/02-chart.png',
    images: [
      { src: 'assets/img/projects/tableau/02-chart.png', alt: 'Tableau line chart with seven selectable measures (Total Sales, Total Cost, Profitable Sales, Loss-Making Sales, Total Profit, Total Orders, Total Quantity) plotted as separate lines by month', caption: 'One unified trend chart: each selected measure is its own line, chosen from the approved list' },
      { src: 'assets/img/projects/tableau/01-workbook.png', alt: 'Tableau workbook showing the External Parameter table with Selected Measures, the Selected Measures filter, and the Dynamic Measure Value on rows', caption: 'The scaffolding approach in the workbook: an external list of approved measures drives the filter and the dynamic measure (Tableau Sample – Superstore data)' },
    ],
  },
  {
    id: 'figma-prototype',
    title: 'Interactive Dashboard Prototype',
    context: 'Vertex Technologies · Figma UI/UX assignment',
    year: '2026',
    categories: ['prototype'],
    featured: true,
    summary:
      'Interactive Figma prototype of the Healthcare Analytics Overview page, reproducing its layout, KPI cards, charts, navigation and filter behavior, built after learning Figma from scratch.',
    tech: ['Figma', 'UI/UX prototyping', 'Interaction design'],
    visual: 'prototype',
    links: [{ label: 'Open prototype in Figma', url: 'https://www.figma.com/proto/prlj55lHufJDwt0aA5kpbJ/Healthcare-Analytics-%E2%80%93-Overview-Prototype?node-id=0-1&t=HbvFA7g8hNvXvPAH-1', type: 'prototype' }],
    detail: {
      problem:
        'Recreate the Overview page of the Power BI Healthcare Analytics report as a clickable prototype that shows how the dashboard looks and behaves, as a design artifact for discussion.',
      role: 'Studied prototyping concepts and Figma independently, then designed and built the prototype and submitted it to the stakeholder.',
      approach: [
        'Matched the original layout, colors, visual hierarchy, KPI cards, charts and displayed values.',
        'Modeled interaction states rather than static screens.',
      ],
      features: [
        'Navigation bar with movement between dashboard pages',
        'Selecting a gender or category switches to a filtered state with an active filter chip (illustrative values, not recalculated)',
        'Collapsible navigation pane',
        'Clear Filters interaction that restores the default overall view',
      ],
      outcomes: ['Submitted and received positive stakeholder feedback.'],
      note: 'An interactive UI/UX prototype that simulates the dashboard behavior. It is not connected to Power BI or to live data.',
    },
    cover: 'assets/img/projects/figma/01-overview-default.png',
    images: [
      { src: 'assets/img/projects/figma/01-overview-default.png', alt: 'Figma prototype of the Overview page in its default state, with navigation tabs, KPI cards and charts', caption: 'Default state: the Overview page recreated in Figma, with page navigation, KPI cards and charts' },
      { src: 'assets/img/projects/figma/02-filters-open.png', alt: 'Figma prototype with the Filters panel open on the right, showing Gender and State dropdowns over a dimmed report', caption: 'Filter panel open: dimmed background, Gender and State selectors, and a Close button' },
      { src: 'assets/img/projects/figma/03-filtered-state.png', alt: 'Figma prototype in a filtered state with a Gender: Female chip shown in the header', caption: 'Filtered state: the active filter chip and visual state (illustrative; values are not recalculated in the prototype)' },
    ],
  },
  {
    id: 'training-analytics',
    title: 'Training Analytics Dashboard',
    context: 'Foundever',
    year: '2026',
    categories: ['bi', 'analytics'],
    summary:
      'Analyzed onboarding and nesting performance data to improve training effectiveness, data quality and KPI visibility for business stakeholders; defined KPIs from scratch and identified data-quality gaps and high-risk accounts.',
    tech: ['Power BI', 'Excel', 'Power Query'],
    visual: 'bars',
    links: [],
    detail: {
      problem:
        'There were no agreed KPIs for new hires’ first three months, and training, HR, recruitment and performance data lived in separate sources.',
      role: 'Integrated the sources, defined what success looks like, and led the analysis.',
      approach: [
        'Integrated HR, recruitment, training-record and performance data across the full training lifecycle.',
        'Profiled data quality before analysis, and evaluated AHT, productivity, quality and adherence during nesting.',
      ],
      features: [],
      outcomes: [
        'Exposed systemic data-entry gaps: missing training dates and performance records, invalid date formats, and an identifier column that mirrored the HR ID.',
        'Found chat AHT consistently above calls, with one account markedly higher and more volatile, plus variation across training waves, highlighting high-risk accounts and process gaps.',
      ],
    },
    images: [],
  },
  {
    id: 'reporting-tracking',
    title: 'Reporting Performance Tracking System',
    context: 'Foundever',
    year: '2025',
    categories: ['bi', 'automation'],
    summary:
      'Power BI solution to track reporting-team performance, SLA achievement, request handling and stakeholder feedback across multiple departments, with SharePoint Lists and forms as a centralized data-capture layer.',
    tech: ['Power BI', 'SharePoint Lists', 'Forms', 'Power Query'],
    visual: 'kpi',
    links: [],
    detail: {
      problem: 'Management needed a consistent, data-driven way to evaluate reporting teams on the requests they received from clients and internal departments.',
      role: 'Agreed the requirements with management, then designed and built the end-to-end solution.',
      approach: [
        'A centralized request log capturing request date, start and end time, department, requester, assigned team and employee, status, SLA outcome and requester feedback.',
        'A standardized data model with an automated flow from SharePoint to Power BI.',
      ],
      features: [
        'Views by country, department, team and employee',
        'Request volume, turnaround time, SLA compliance and requester satisfaction',
      ],
      outcomes: ['Gave management clear visibility of team performance and supported data-driven decisions.'],
    },
    images: [],
  },
  {
    id: 'workforce-analytics',
    title: 'Workforce Performance Analytics',
    context: 'Foundever',
    year: '2024',
    categories: ['bi', 'analytics'],
    summary:
      'Operational dashboards and KPI frameworks supporting workforce performance management, resource planning and decision-making.',
    tech: ['Power BI', 'DAX', 'Excel'],
    visual: 'area',
    links: [],
  },
  {
    id: 'reporting-automation',
    title: 'Reporting Process Automation',
    context: 'Foundever',
    year: '2026',
    categories: ['automation'],
    summary:
      'Automated reporting workflows with Python and Power Automate, reducing manual effort by 40% and improving reporting accuracy and delivery speed.',
    tech: ['Python', 'Power Automate', 'SharePoint'],
    visual: 'flow',
    links: [],
    detail: {
      problem:
        'Daily reports such as agent performance and productivity involved repetitive steps against fixed deadlines: refreshing sources, uploading files to SharePoint, and writing and sending notification emails with links and last-updated dates.',
      role: 'Identified the repetitive steps and automated them.',
      approach: ['Python for data refresh and preparation; Power Automate for publishing and scheduled stakeholder notifications.'],
      features: [],
      outcomes: ['Manual reporting effort reduced by 40% across 7 business-critical reporting processes, with faster and more accurate delivery.'],
    },
    images: [],
  },
  {
    id: 'revenue-analysis',
    title: 'Revenue Analysis (Sales Actual vs. Target)',
    context: 'Portfolio project',
    year: '2022',
    categories: ['bi', 'analytics'],
    summary:
      'Power BI report on actual vs. target revenue and salesperson performance, built as an investigation path: detect the gap, drill through to the cause, then decide.',
    tech: ['Power BI', 'DAX', 'Drill-through', 'Decomposition tree'],
    visual: 'combo',
    links: [{ label: 'Watch demo', url: 'https://youtu.be/mwH7FJel59I?si=6dNJoRlrnEQzbUL_', type: 'video' }],
    detail: {
      problem: 'Are we hitting target, where are the gaps, and can we drill far enough to see why?',
      role: 'Designed and built the report and its analytical story.',
      approach: [
        'KPI cards that compare the selected year with the previous one, and revenue columns paired with an achievement % line, highlighting periods below target.',
        'Drill-through to a root-cause page with monthly breakdown, salesperson table and decomposition tree.',
        'Two rankings, by absolute revenue and by achievement %, because they tell different stories.',
      ],
      features: ['Custom gauge tooltip', 'Dynamic drill-through titles', 'Historical actual vs. target view', 'Forecast view with its partial-year limitation stated explicitly'],
      outcomes: [
        'Showed that one quarter finished below target even though revenue grew strongly quarter-on-quarter, and traced the gap to a single month and to the largest channels.',
      ],
    },
    images: [],
  },
  {
    id: 'employee-attrition',
    title: 'Employee Attrition Analysis',
    context: 'Portfolio project',
    year: '2026',
    categories: ['bi', 'analytics'],
    summary:
      'Power BI analysis of who leaves, which factors are associated with attrition and where HR should focus, using segmentation, Key Influencers and decomposition analysis.',
    tech: ['Power BI', 'DAX', 'Key Influencers', 'Decomposition tree', 'Field parameters'],
    visual: 'donut',
    links: [],
    detail: {
      problem: 'Move beyond an HR KPI page: who is leaving, which factors are associated with attrition, and what could improve retention?',
      role: 'Designed and built the analysis and recommendations. This 2026 Power BI version supersedes an earlier Excel analysis from 2022.',
      approach: [
        'Validated data quality and reviewed outliers instead of removing them automatically.',
        'Segmented attrition by income, marital status, age, tenure and previous employers, then examined drivers such as overtime, business travel, satisfaction and job involvement.',
        'Used a decomposition tree and Key Influencers as decision-support layers, presented as associations rather than proof of cause.',
      ],
      features: ['Dynamic satisfaction view that switches between satisfaction dimensions in one visual'],
      outcomes: [
        'Overtime was the strongest signal: about 30.5% attrition with overtime vs. about 10% without. Early-tenure employees (under 3 years) showed about 29.8%.',
        'Five recommendations (overtime allocation, targeted retention for lower income bands, early-career development, engagement surveys, department-specific plans), plus a predictive next step.',
      ],
    },
    images: [],
  },
];

/* Machine-learning repositories (original GitHub links from the CV). */
window.PORTFOLIO_REPOS = [
  { name: 'Loan Status', type: 'Classification', text: 'Predicts whether a customer will claim a home loan.', url: 'https://github.com/MohammedHmalawyScientist/Loan-Status.git' },
  { name: 'Zomato Bangalore Restaurants', type: 'Classification', text: 'Predicts whether a restaurant is recommended.', url: 'https://github.com/MohammedHmalawyScientist/Zomato-Bangalore-Restaurants.git' },
  { name: 'Car Insurance Claim', type: 'Classification', text: 'Predicts whether a customer will claim insurance.', url: 'https://github.com/MohammedHmalawyScientist/Car-Insurance-Claim-Classification.git' },
  { name: 'Merchant Level', type: 'Clustering', text: 'Recommends the best category and merchant for a customer.', url: 'https://github.com/MohammedHmalawyScientist/Merchant-Level.git' },
  { name: 'Airline Price', type: 'Regression', text: 'Predicts the price of airline tickets.', url: 'https://github.com/MohammedHmalawyScientist/Airline-Price.git' },
];
