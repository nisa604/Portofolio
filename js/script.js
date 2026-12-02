// ===== Edit your content here. Wrap placeholders in T("...") so they get a yellow highlight =====
const T = t => `<span class="todo">${t}</span>`;
const experience = [
 {role:"Quality Control", co:"PT Neural Technologies Indonesia, Jakarta", date:"Jul 2025 – Present", points:[
  "Perform quality control across multiple Telco projects, executing 350+ test cases to ensure product quality before release.",
  "Prepared SIT, UT, and UAT documents, test scenarios, test cases, and bug reports.",
  "Reported and tracked 20 defects in a spreadsheet-based tracker and followed up with the development team until all were resolved before UAT began.",
  "Supported the UAT phase with test documentation."]},
 {role:"Software Tester", co:"PT Neural Technologies Indonesia, Jakarta", date:"Oct 2023 – Jul 2025", points:[
  "Designed and executed 300+ black box test cases (manual testing) in an Agile environment, achieving a ~90% pass rate.",
  "Documented and tracked 20 defects in a structured bug-tracking spreadsheet (severity, reproduction steps, status), then verified fixes until all reported failures were resolved.",
  "Prepared test documentation, including test cases, test execution reports and user accepted test.",
  "Collaborated with developers and stakeholders to clarify requirements and confirm bug fixes."]},
 {role:"Odoo Developer Intern", co:"PT Neural Technologies Indonesia", date:"Jun 2023 – Sep 2023", points:[
  "Conduct an internship as an Odoo Developer by developing and customizing Odoo-based ERP modules. Implement new features, perform debugging, and ensure the system operates in accordance with user needs and the company’s business processes."]},
 {role:"Mobile App Developer Virtual Intern", co:"Mandiri x Rakamin Academy", date:"Sep 2023", points:[
  "Participated in the Project-Based Virtual Internship program as a Mobile App Developer, organized by Mandiri in collaboration with Rakamin Academy.",
  "Worked on project-based mobile app development, from design and feature implementation to app testing tailored to user needs."]},
 {role:"ISO Document Intern", co:"PT Arkananta Nityasa Indonesia", date:"Dec 2022", points:[
  "Prepared, managed, and maintained ISO documents with proper version control and compliance to standards.",
  "Supported internal and external audit preparation and coordinated with cross-functional teams."]}
];
const skills = {
 "Testing":["Manual Testing","Test Case Design","UAT Documentation","Bug Tracking","Regression Testing","Agile"],
 "Automation Tools":["Katalon","Selenium","Postman","JMeter","Cypress"],
 "Software":["Microsoft Excel","Microsoft Word","Jira"]
};
// Each project opens a detail pop-up when clicked.
// scope = overview, tools = list, did = what you did, results = outcomes,
// images = screenshots saved in images/projects/ (e.g. "images/projects/test-report.png"),
// type = label on the card: "Automation", "Manual", "API", "Development", etc.
// links = [{label, url}] for a GitHub repo and/or live demo. Use [] for none.
// docs = [{label, url}] for documents, e.g. {label:"Test Cases", url:"https://..."}. Use [] for none.
// Only share documents made from public apps (e.g. SauceDemo) – never company or client documents.
const projects = [
 {name:"SauceDemo", type:"Automation", role:"QA Automation (Personal project)",
  desc:"Cypress end-to-end test suite for the SauceDemo e-commerce site, automating 49 of 57 manual test cases and traceable to the manual test workbook.",
  scope:"SauceDemo is a public demo e-commerce website. I automated its manual test cases with Cypress and JavaScript, covering login, product listing, sorting, product detail, cart, checkout, and the menu and footer. Each test title starts with its manual test case ID (e.g. TC-017), so every automated test can be traced back to the requirements traceability matrix.",
  tools:["Cypress","JavaScript","Node.js / npm","Git & GitHub"],
  did:[
   "Automated 49 of 57 manual test cases (about 86%) across 5 spec files: login, inventory, cart, checkout, and menu.",
   "Built reusable custom commands (e.g. cy.login, cy.addToCart) and fixtures for product and checkout data to keep the tests clean and maintainable.",
   "Decided which cases to keep manual, such as ones with unclear requirements, responsive, compatibility and performance checks, and the intentionally faulty problem_user account, and documented the reasons.",
   "Kept credentials out of the repository with a gitignored environment file, and wrote a README with setup and run instructions."],
  results:[
   "49 automated test cases, each linked to its manual test case ID."],
  images:[], links:[{label:"Code", url:"https://github.com/nisa604/saucedemo-cypress"}], docs:[]},
  {name:"SauceDemo", type:"Manual", role:"QA Tester (Personal project)",
  desc:"A full manual testing package for the SauceDemo demo e-commerce site: requirements, test cases, and defect log.",
  scope:"Manual testing of the public SauceDemo e-commerce website, covering login and authentication, product listing, sorting, shopping cart, checkout, and order completion.",
  tools:["Spreadsheet", "Microsoft Excel", "Microsoft Word"],
  did:[
   "Documented the project overview, requirements, and risk register for the application.",
   `Wrote 27 test scenarios and 57 test cases, mapped to requirements in a traceability matrix (RTM).`,
   `Executed the tests and logged ${T("number")} defects with severity, steps to reproduce, and status.`,
   "Prepared test data and a test summary report."],
  results:[T("Copy from your Test Summary sheet, e.g. X% of test cases passed, Y defects found")],
  images:[], links:[],
  docs:[{label:"Test Cases & Bug Reports", url:"https://docs.google.com/spreadsheets/d/1pdwn4N4_AwQTPrMWsx-0LW1qDEHshO7Kzbh3rHmr92s/edit?usp=sharing"}]},
 {name:"Personal Finance App", type:"Development", role:"Developer",
  desc:"A personal finance app that records income and expenses and emails a monthly report every 25th.",
  scope:"A personal finance app to record income and expenses and calculate the totals. A monthly report covering the 25th to the 25th of the next month is sent automatically by email on the 25th.",
  tools:["Google Sheets","Google Apps Script","HTML / CSS / JavaScript","GitHub Pages"],
  did:[
    "Built a web page, hosted on GitHub Pages, for entering income and expenses, with a spending chart per category and category icons.",
    "Used Google Sheets as the data store and Apps Script to calculate totals and generate the monthly report.",
    "Automated the report to be emailed on the 25th, covering the period from the 25th to the 25th of the next month."],
  results:[
    "Income and expenses are recorded in one place and summarized automatically, with the report delivered by email every month without manual work."],
  images:[], links:[{label:"Financial Report", url:"https://nisa604.github.io/Keuangan/"}], docs:[]}
];
const education = [
 {t:"Universitas Bina Nusantara – Jakarta", s:"Bachelor of Computer Science, GPA: 3.73 out of 4.00", d:"Nov 2024 – Present", n:"Final Project: Implementasi Hybrid Recommendation System Dan Natural Language Processing Pada Progressive Web App 'Smart Recipe'"},
 {t:"Politeknik Negeri Bandung – Bandung", s:"Diploma in Computer Science, GPA: 3.32 out of 4.00", d:"Aug 2021 – Aug 2024", n:"Final Project: Pengembangan Aplikasi Penjualan Voucher RT/RW Net Menggunakan Value Based Segmentation Sebagai Strategi Pemasaran Berbasis Web"},
 {t:"Software Quality Assurance", s:"Arutala Lab · Certification", d:"", link:"images/Pelatihan/ArutalaLab_Nurul Anisah.pdf"},
 {t:"ISTQB Foundation Level (CTFL)", s:"Udemy · Certification", d:"", link:"images/Pelatihan/Udemy-ISTQB.jpg"}
];
// ===== Rendering =====
const $ = id => document.getElementById(id);
$("exp").innerHTML = experience.map(e=>`<div class="item"><div class="top"><div><h3>${e.role}</h3><div class="co">${e.co}</div></div><div class="date">${e.date}</div></div><ul>${e.points.map(p=>`<li>${p}</li>`).join("")}</ul></div>`).join("");
$("skillList").innerHTML = Object.entries(skills).map(([g,l])=>`<div class="group"><h3>${g}</h3><div class="chips">${l.map(s=>`<span class="chip">${s}</span>`).join("")}</div></div>`).join("");
$("proj").innerHTML = projects.map((p,i)=>`<article class="item project" tabindex="0" role="button" data-i="${i}" aria-label="Open details: ${p.name.replace(/<[^>]*>/g,"")}"><span class="tag">${p.type}</span><h3>${p.name}</h3><div class="co">${p.role}</div><p>${p.desc}</p><span class="more">View details →</span></article>`).join("");
const modal = $("modal"), mb = $("modalBody");
const list = a => `<ul>${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;
function openProject(i){
 const p = projects[i];
 mb.innerHTML = `<span class="tag">${p.type}</span><h3>${p.name}</h3><div class="co">${p.role}</div>
  <h4>Overview</h4><p>${p.scope}</p>
  <h4>Tools</h4><div class="chips">${p.tools.map(t=>`<span class="chip">${t}</span>`).join("")}</div>
  <h4>What I did</h4>${list(p.did)}
  <h4>Results</h4>${list(p.results)}
  ${p.images.length?`<h4>Screenshots</h4><div class="shots">${p.images.map(s=>`<img src="${s}" alt="" loading="lazy" onerror="this.remove()">`).join("")}</div>`:""}
  ${p.docs.filter(d=>d.url).length?`<h4>Documents</h4><div class="btns">${p.docs.filter(d=>d.url).map(d=>`<a class="btn" href="${d.url}" target="_blank" rel="noopener">${d.label} ↗</a>`).join("")}</div>`:""}
  ${p.links.length?`<div class="btns">${p.links.map(l=>`<a class="btn fill" href="${l.url}" target="_blank" rel="noopener">${l.label} →</a>`).join("")}</div>`:""}`;
 modal.showModal();
}
$("proj").addEventListener("click", e=>{const c=e.target.closest(".project"); if(c) openProject(+c.dataset.i)});
$("proj").addEventListener("keydown", e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("project")){e.preventDefault();openProject(+e.target.dataset.i)}});
modal.addEventListener("click", e=>{if(e.target===modal||e.target.classList.contains("close")) modal.close()});
$("edu").innerHTML = education.map(e=>`<div class="item"><div class="top"><div><h3>${e.t}</h3><div class="co">${e.s}</div></div><div class="date">${e.d}</div></div>${e.n?`<p class="co" style="margin:8px 0 0">${e.n}</p>`:""}${e.link?`<p style="margin:8px 0 0"><a href="${encodeURI(e.link)}" target="_blank" rel="noopener">View certificate ↗</a></p>`:""}</div>`).join("");
$("yr").textContent = new Date().getFullYear();
$("menu").onclick = () => $("links").classList.toggle("open");
$("links").onclick = () => $("links").classList.remove("open");
const io = new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

document.querySelectorAll(".reveal").forEach(sec=>sec.querySelectorAll(".item,.group,.links,:scope>p").forEach((el,i)=>el.style.setProperty("--i",i)));

$("copyEmail").addEventListener("click", async () => {
 const b = $("copyEmail");
 try { await navigator.clipboard.writeText("nurulanisah604@gmail.com"); b.textContent = "Copied ✓"; }
 catch(e) { const r = document.createRange(); r.selectNodeContents($("emailLink")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = "Press Ctrl+C"; }
 setTimeout(() => b.textContent = "Copy", 2000);
});
