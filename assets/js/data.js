/*
  All CV content lives here: skills, projects, journey milestones, languages and contact.
  Edit this file to update the site; app.js reads it and renders everything.
  Screenshots go in assets/img/shots/ and are listed in each project's "shots".
*/
/* ======== EDIT YOUR CV HERE ======== */
const CV = {
  /* "Ask my CV" terminal: the URL of the Cloudflare Worker in worker/ (see the README).
     Leave it empty and the terminal still answers its built-in commands. */
  askEndpoint: "https://cv-ask.cv-ask-worker.workers.dev/api/ask",
  skills: [
    { group: "Business analysis", items: [
      { name:"Requirements gathering" },
      { name:"Functional analysis" },
      { name:"User stories" },
      { name:"BPMN" },
      { name:"UML" },
      { name:"Stakeholder management" },
      { name:"Documentation & traceability" },
      { name:"Agile delivery" },
      { name:"Scrum" },
    ]},
    { group: "Quality assurance", items: [
      { name:"Testing & QA" },
      { name:"Bug tracking" },
      { name:"Automated testing & CI" },
      { name:"Metrics & reporting" },
    ]},
    { group: "Microsoft & CRM platforms", items: [
      { name:"Dynamics 365" },
      { name:"Power Platform" },
      { name:"Power BI" },
      { name:"Salesforce" },
      { name:"Salesforce Flow" },
      { name:"Lightning App Builder" },
      { name:"Apex & LWC" },
    ]},
    { group: "Programming & web", items: [
      { name:"Python" },
      { name:"SQL" },
      { name:"JavaScript" },
      { name:"Django" },
      { name:"Bootstrap" },
      { name:"HTML & CSS" },
    ]},
    { group: "Tools", items: [
      { name:"Jira & Confluence" },
      { name:"Azure DevOps" },
      { name:"ALM tools" },
      { name:"Git & GitHub" },
      { name:"Excel" },
    ]},
  ],
  projects: [
    /* newest release first */
{ name:"DS Productions games", category:"Games", repo:"DiogoS7/DS-Productions",
      url:"https://github.com/DiogoS7/DS-Productions",
      demo:"https://diogos7.github.io/DS-Productions/",
      desc:"My games portfolio, as a game. A side-scrolling platformer where every project has its own world: Brawl Arena, Drakegaze and Ten Years to Dawn. Plain JavaScript and canvas.",
      skills:["HTML & CSS","JavaScript","Automated testing & CI","Git & GitHub"],
      context:"Personal project · 2026",
      shots:[
        {src:"assets/img/shots/games-cover.webp", caption:"DS Productions games: a portfolio you play"},
        {src:"assets/img/shots/games-arena.webp?v=20261229-2", caption:"Brawl Arena's world: an arena brawler for the phone, released"},
        {src:"assets/img/shots/games-drakegaze.webp?v=20261229-2", caption:"Drakegaze's world: an MTG Commander life counter, getting ready for release"},
        {src:"assets/img/shots/games-dawn.webp", caption:"Ten Years to Dawn's world: a 2D-HD action RPG in development"},
        {src:"assets/img/shots/games-card.webp", caption:"Each game opens with its pictures and details"},
        {src:"assets/img/shots/games-phone.webp", caption:"Phone layout with touch buttons"}
      ],
      details:["Five worlds drawn in code at the screen's own resolution","Hitboxes measured from the drawings, visible with ?hitboxes in the address","Keyboard, touch and gamepad controls","A plain list of all the games for visitors who don't want to play","No frameworks or build step"] },
{ name:"Houston", category:"Power Platform", repo:"DiogoS7/Houston",
      url:"https://github.com/DiogoS7/Houston",
      desc:"Houston, we have a solution. A consulting delivery platform on Microsoft Power Platform, shipped in releases. v1.0 Bench covers staffing: timesheets, approvals and a bench forecast across a Power App, Power Automate flows and an embedded Power BI report.",
      skills:["Power Platform","Power BI","Requirements gathering","Functional analysis","User stories","Documentation & traceability","Metrics & reporting","Testing & QA","Automated testing & CI","Agile delivery","Git & GitHub"],
      context:"Personal project · Power Platform · 2026",
      releases:[
        { version:"v1.0", name:"Bench", date:"Oct 2026", url:"https://github.com/DiogoS7/Houston/releases/tag/v1.0",
          summary:"Consultant staffing: timesheets, approvals, utilisation and a bench forecast.",
          notes:["Canvas app with Home, My Timesheet and Bench Board","Timesheet approval, Friday reminder and weekly bench alert flows","Power BI report on utilisation, bench forecast and skills, embedded in the app"],
          shots:[
            {src:"assets/img/shots/houston-cover.webp?v=20261118-2", caption:"Houston: consultant staffing, timesheets and bench forecasting on Microsoft Power Platform"},
            {src:"assets/img/shots/houston-v1-home.webp?v=20261028", caption:"Home: the week at a glance, a live Power BI tile and in-app notifications"},
            {src:"assets/img/shots/houston-v1-timesheet.webp?v=20261028", caption:"My Timesheet: log hours per engagement and submit the week for approval"},
            {src:"assets/img/shots/houston-v1-bench.webp?v=20261028", caption:"Bench Board: allocation per consultant for the next 6 weeks against their target"},
            {src:"assets/img/shots/houston-v1-bi-utilisation.webp?v=20261028", caption:"Power BI: billable utilisation against target, by week and by consultant"},
            {src:"assets/img/shots/houston-v1-bi-forecast.webp?v=20261028", caption:"Power BI: bench forecast for the next 8 weeks, coloured like the app"},
            {src:"assets/img/shots/houston-v1-bi-skills.webp?v=20261028", caption:"Power BI: skill supply against demand from open engagements"},
            {src:"assets/img/shots/houston-v1-flow-approval.webp", caption:"Power Automate: the timesheet approval flow, from submit to decision"},
            {src:"assets/img/shots/houston-v1-approval.webp", caption:"The approval request a manager answers in Power Automate"},
            {src:"assets/img/shots/houston-v1-flow-bench.webp", caption:"Power Automate: the Monday bench alert flow for managers"}
          ] }
      ],
      details:["Problem statement, MoSCoW user stories, a Dataverse data model and process flows written before building","10 Dataverse tables shared by every module, created and seeded by one idempotent PowerShell script","Canvas app with 3 screens and in-app alerts written by the flows","3 Power Automate flows: approval with write-back, a Friday reminder and a weekly bench alert","Power BI report stored as a Power BI Project (PBIR) with a custom theme, embedded on the app's Home screen","Solution source unpacked with the Power Platform CLI and packed by GitHub Actions on every push; roadmap: SkillPath, ScopeGuard and Hypercare"] },
{ name:"Launchpad", category:"Salesforce", repo:"DiogoS7/Launchpad",
      url:"https://github.com/DiogoS7/Launchpad",
      desc:"Employee onboarding on Salesforce, from role preparation to independence. A business analysis case study for a fictional Lisbon consultancy, with declarative automation, Apex managed sharing and two custom Lightning Web Components.",
      skills:["Salesforce","Salesforce Flow","Lightning App Builder","Apex & LWC","JavaScript","Requirements gathering","Functional analysis","User stories","BPMN","Documentation & traceability","Testing & QA","Automated testing & CI","Git & GitHub","Scrum"],
      context:"Personal project · Salesforce · 2026",
      shots:[
        {src:"assets/img/shots/launchpad-cover.webp?v=20261124b", caption:"Launchpad: employee onboarding on Salesforce, from role preparation to independence"},
        {src:"assets/img/shots/launchpad-home.webp?v=20261124", caption:"Command Centre: live KPIs against the 21-day target and a launch watchlist that flags plans with no buddy or Role Brief"},
        {src:"assets/img/shots/launchpad-plan.webp?v=20261014-3", caption:"Onboarding plan with a Path, tabs, quick actions and the Mission Control component: launch countdown, next task and crew"},
        {src:"assets/img/shots/launchpad-tasks.webp", caption:"Onboarding tasks generated from templates and assigned to the new hire, manager, buddy and HR"},
        {src:"assets/img/shots/launchpad-validation.webp", caption:"Validation rules enforce the plan lifecycle, from Draft to Ready to In Progress"},
        {src:"assets/img/shots/launchpad-dashboard.webp?v=20261124", caption:"HR dashboard, including average days to independence against the 3-week target"},
        {src:"assets/img/shots/launchpad-employee.webp", caption:"What a new hire sees: their own tasks, plan and tool guides, nothing else"},
        {src:"assets/img/shots/launchpad-flow.webp", caption:"Record-triggered Flow that generates the tasks when a plan starts"}
      ],
      details:["AS-IS and TO-BE process analysis, 6 pain points traced to 25 requirements and 12 user stories","5 custom objects, 6 record-triggered Flows (including scheduled reminders) and 7 validation rules","v1.1 moved plan sharing from Flow to Apex managed sharing, so access survives a change of owner: a service class, triggers, a recalculation batch and 10 tests","Private sharing model, 3 permission sets and a custom permission","Two Lightning Web Components on Lightning Data Service and GraphQL: Mission Control and the Command Centre","Reports and a dynamic HR dashboard; tabbed record pages with Dynamic Forms, a Path and one-click quick actions","All metadata in the repo with CI validation","Next release (v2): an Agentforce assistant that answers onboarding and tool questions, with its requirements, user stories and acceptance tests already written; v3 will add Claude features"] },
{ name:"Interactive CV", category:"Web", repo:"DiogoS7/DiogoS7.github.io",
      url:"https://github.com/DiogoS7/DiogoS7.github.io",
      desc:"This site. A responsive CV with a scroll-driven trip across the solar system, skill filters and screenshot galleries, in plain HTML, CSS and JavaScript.",
      skills:["HTML & CSS","JavaScript","Automated testing & CI","Git & GitHub"],
      context:"Personal project · 2026",
      shots:[
        {src:"assets/img/shots/cv-cover.webp?v=20261104-3", caption:"Interactive CV: a career across the solar system"},
        {src:"assets/img/shots/cv-hero.webp?v=20261229", caption:"Header with intro, links and quick stats"},
        {src:"assets/img/shots/cv-journey.webp?v=20261229", caption:"Journey: the rocket reaches Jupiter, my current role as a QA consultant"},
        {src:"assets/img/shots/cv-journey-next.webp?v=20261229", caption:"Journey: Saturn, the next mission"},
        {src:"assets/img/shots/cv-skills.webp?v=20261229", caption:"Skills filtered to Python, highlighting matching work"},
        {src:"assets/img/shots/cv-projects.webp?v=20261229", caption:"Project cards with hover slideshows"},
        {src:"assets/img/shots/cv-gallery.webp?v=20261229", caption:"Screenshot gallery with arrows, thumbnails and swipe"},
        {src:"assets/img/shots/cv-projects-dark.webp?v=20261229", caption:"Dark theme"},
        {src:"assets/img/shots/cv-phone-journey.webp?v=20261229", caption:"Phone layout with the flight pinned to the top"},
      ],
      details:["Canvas animation of a rocket flying from Mercury to interstellar space as you scroll","Skill filters dim projects and milestones that don't use the skill","Screenshot galleries with keyboard and swipe support","Light and dark themes; works from phone to desktop; no frameworks or build step"] },
{ name:"Django CRM", category:"Web", repo:"DiogoS7/Django-CRM",
      url:"https://github.com/DiogoS7/Django-CRM",
      desc:"Customer relationship manager in Django. Tracks customers through a sales pipeline and logs every call, email and meeting.",
      skills:["Python","Django","Bootstrap","SQL","HTML & CSS","Testing & QA","Automated testing & CI","Git & GitHub"],
      context:"Personal project · Django 5.2",
      shots:[
        {src:"assets/img/shots/crm-cover.webp", caption:"Django CRM: move customers through a sales pipeline and keep every call, email and meeting in one place"},
        {src:"assets/img/shots/crm-home.webp", caption:"Home dashboard with the pipeline broken down by stage"},
        {src:"assets/img/shots/crm-customers.webp", caption:"Customer list with status filters and sortable columns"},
        {src:"assets/img/shots/crm-customer.webp", caption:"Customer record with the stage path and activity timeline"},
        {src:"assets/img/shots/crm-edit.webp", caption:"Edit form grouped into sections"}
      ],
      details:["Dashboard with pipeline breakdown by stage and recent activity","Customer list with filters, search, sorting and pagination","Clickable stage path (Lead → Contacted → Qualified → Customer) with auto-logged stage changes","SQLite by default, MySQL supported","Automated tests run on GitHub Actions"] },
{ name:"dronyDeliv", category:"Software", repo:"DiogoS7/dronyDeliv",
      url:"https://github.com/DiogoS7/dronyDeliv",
      desc:"Command-line scheduler for a drone delivery company. Decides which drone delivers each parcel, cancels orders no drone can handle, and writes the updated fleet and a delivery timetable.",
      skills:["Python","Testing & QA","Automated testing & CI","Git & GitHub"],
      context:"FCUL group project · 2019, refactored 2026",
      shots:[
        {src:"assets/img/shots/drony-cover.webp?v=2", caption:"dronyDeliv: schedules parcel deliveries across a drone fleet"},
        {src:"assets/img/shots/drony-how-it-works.webp", caption:"How it works: two files go in (the drone fleet and new orders), it picks a drone for each order, and two files come out (the delivery timetable and the updated fleet)"},
        {src:"assets/img/shots/drony-example-schedule.webp", caption:"Example run for a made-up Solenne Biosciences fleet: 4 drones, 6 orders. Each row is a drone, each bar one delivery there and back"},
      ],
      details:["Built in 2019 as the group project for Programação 1 at FCUL","Handles battery range, payload weight, operating hours and service areas","Sample run: 5 parcels delivered, 1 moved to the next morning because the trip would end after drones stop flying, and 1 cancelled because no drone works in Faro","Refactored in 2026 into a tested, installable package with CI"] },
  ],
  journey: [
    { type:"edu", when:"Sep 2019 – Jul 2020", year:"2019", title:"Bachelor in Information Technology", org:"Faculty of Sciences, University of Lisbon (FCUL)",
      points:[], skills:["Python"] },
    { type:"edu", when:"Sep 2020 – Jul 2025", year:"2020", title:"Bachelor in Information Systems Management", org:"IADE, Faculty of Design, Technology and Communication",
      points:[], skills:["Python","SQL","UML","BPMN","Excel"] },
    { type:"work", when:"Sep 2025 – Feb 2026", year:"2025", title:"Junior Business Analyst", org:"Avanade Portugal · Lisbon",
      points:["Gathered requirements and wrote functional specs for Microsoft Dynamics 365 and Power Platform solutions","Supported configuration of Dynamics 365, Power Apps, Power Automate and Power BI to fit client processes","Analysed data in Excel and Power BI to inform solution design","Mapped processes and found opportunities to automate them","Maintained user stories in Azure DevOps and Jira, took part in client workshops, and validated solutions in testing"],
      skills:["Requirements gathering","Functional analysis","User stories","Stakeholder management","Documentation & traceability","Dynamics 365","Power Platform","Power BI","Metrics & reporting","Excel","Azure DevOps","Jira & Confluence","Agile delivery","Testing & QA","Scrum"] },
    { type:"work", when:"Mar 2026 – Apr 2026", year:"2026", title:"Business Analyst Consultant", org:"Winning Scientific Management · Lisbon",
      points:["Gathered and documented business requirements in stakeholder meetings","Defined functional requirements, business rules, use cases and process flows for a new system","Modelled business processes in low- and high-fidelity BPMN diagrams","Managed requirements, user stories and tasks in Jira and Azure DevOps","Kept stakeholders and the development team aligned throughout delivery"],
      skills:["Requirements gathering","Functional analysis","User stories","BPMN","Stakeholder management","Documentation & traceability","Agile delivery","Jira & Confluence","Azure DevOps","Excel","Scrum"] },
    { type:"work", when:"Jun 2026 – Present", year:"2026", current:true, title:"Junior QA Consultant", org:"Noesis · Lisbon",
      points:["Analyse business and functional requirements and define acceptance criteria","Create and run test cases to validate requirements and solution quality","Track bugs through the testing lifecycle in ALM tools","Build metrics and reports for project monitoring","Work with business and technical teams in an Agile setup, and keep documentation and traceability up to date"],
      skills:["Requirements gathering","Functional analysis","User stories","Stakeholder management","Documentation & traceability","Testing & QA","Bug tracking","Metrics & reporting","ALM tools","Azure DevOps","Excel","Agile delivery","Scrum"] },
    { type:"next", when:"Next", year:"Next", title:"Next mission: your team?", org:"Open to new job opportunities and interesting collaborations.",
      points:[], skills:[] },
  ],
  languages: [
    { name:"Portuguese", level:"Native" },
    { name:"English", level:"B2 · Cambridge B2 First" },
    { name:"Spanish", level:"A2" },
  ],
  contact: [
    { label:"Email", value:"diogofasantos7@gmail.com", href:"mailto:diogofasantos7@gmail.com" },
    { label:"LinkedIn", value:"linkedin.com/in/diogo-santos-b22801243", href:"https://www.linkedin.com/in/diogo-santos-b22801243/" },
    { label:"GitHub", value:"github.com/DiogoS7", href:"https://github.com/DiogoS7" },
    { label:"My games", value:"diogos7.github.io/DS-Productions", href:"https://diogos7.github.io/DS-Productions/" },
    { label:"Trailhead", value:"salesforce.com/trailblazer/diogosantos00", href:"https://www.salesforce.com/trailblazer/diogosantos00" },
  ],
};
/* =================================== */
/* lets Node scripts and the Cloudflare Worker read the same content; browsers skip this */
if (typeof module !== "undefined") module.exports = CV;
