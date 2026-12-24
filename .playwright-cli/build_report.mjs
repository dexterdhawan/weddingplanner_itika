import fs from 'node:fs';
import path from 'node:path';

const SHOTS_DIR = '.playwright-cli/report_shots';
const OUT_HTML = '.playwright-cli/report.html';

function imgData(filename) {
  const full = path.join(SHOTS_DIR, filename);
  const b64 = fs.readFileSync(full).toString('base64');
  return `data:image/png;base64,${b64}`;
}

// Header/Footer chrome helper for content pages
function pageChrome(pageNum, sectionTag, bodyHtml) {
  return `
  <section class="page content-page">
    <div class="running-header">
      <span>SANAM LIGHT TENT HOUSE — WEDDING PLANNER &amp; SMART BOOKING</span>
      <span>${sectionTag}</span>
    </div>
    <div class="page-body">
      ${bodyHtml}
    </div>
    <div class="running-footer">
      <span>Itika (Roll No. 125012005) · MCA 3rd Semester · Sri Sai University, Palampur</span>
      <span class="pg-num">Page ${pageNum}</span>
    </div>
  </section>`;
}

function frontPage(bodyHtml, className = '') {
  return `
  <section class="page front-page ${className}">
    ${bodyHtml}
  </section>`;
}

// Crisp SVG Diagrams
const svgSDLC = `
<svg viewBox="0 0 700 220" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:8px 0;">
  <defs>
    <marker id="arrMaroon" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#5C1022"/>
    </marker>
    <marker id="arrGold" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#9A7228"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="692" height="212" rx="6" fill="#FAF7F2" stroke="#D9CBB5" stroke-width="1.2"/>
  <text x="350" y="26" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="bold" fill="#5C1022">HYBRID ITERATIVE-AGILE SDLC MODEL (6 PHASES)</text>

  <!-- Boxes -->
  <g font-family="Arial,sans-serif" text-anchor="middle">
    <rect x="20" y="54" width="96" height="72" rx="5" fill="#5C1022"/>
    <text x="68" y="75" font-size="9" fill="#E9D9B7" font-weight="bold">PHASE 1</text>
    <text x="68" y="92" font-size="10" fill="#FFFFFF" font-weight="bold">Requirement</text>
    <text x="68" y="105" font-size="10" fill="#FFFFFF" font-weight="bold">Analysis</text>

    <rect x="132" y="54" width="96" height="72" rx="5" fill="#73192D"/>
    <text x="180" y="75" font-size="9" fill="#E9D9B7" font-weight="bold">PHASE 2</text>
    <text x="180" y="92" font-size="10" fill="#FFFFFF" font-weight="bold">Feasibility &amp;</text>
    <text x="180" y="105" font-size="10" fill="#FFFFFF" font-weight="bold">Planning</text>

    <rect x="244" y="54" width="96" height="72" rx="5" fill="#8A2438"/>
    <text x="292" y="75" font-size="9" fill="#E9D9B7" font-weight="bold">PHASE 3</text>
    <text x="292" y="92" font-size="10" fill="#FFFFFF" font-weight="bold">System &amp;</text>
    <text x="292" y="105" font-size="10" fill="#FFFFFF" font-weight="bold">UI/UX Design</text>

    <rect x="356" y="54" width="96" height="72" rx="5" fill="#5C1022"/>
    <text x="404" y="75" font-size="9" fill="#E9D9B7" font-weight="bold">PHASE 4</text>
    <text x="404" y="92" font-size="10" fill="#FFFFFF" font-weight="bold">Implementation</text>
    <text x="404" y="105" font-size="10" fill="#FFFFFF" font-weight="bold">(React + Cloud)</text>

    <rect x="468" y="54" width="96" height="72" rx="5" fill="#73192D"/>
    <text x="516" y="75" font-size="9" fill="#E9D9B7" font-weight="bold">PHASE 5</text>
    <text x="516" y="92" font-size="10" fill="#FFFFFF" font-weight="bold">Testing &amp;</text>
    <text x="516" y="105" font-size="10" fill="#FFFFFF" font-weight="bold">QA Review</text>

    <rect x="580" y="54" width="100" height="72" rx="5" fill="#3B0815"/>
    <text x="630" y="75" font-size="9" fill="#E9D9B7" font-weight="bold">PHASE 6</text>
    <text x="630" y="92" font-size="10" fill="#FFFFFF" font-weight="bold">Deployment &amp;</text>
    <text x="630" y="105" font-size="10" fill="#FFFFFF" font-weight="bold">Maintenance</text>
  </g>

  <!-- Forward arrows -->
  <line x1="116" y1="90" x2="130" y2="90" stroke="#5C1022" stroke-width="2" marker-end="url(#arrMaroon)"/>
  <line x1="228" y1="90" x2="242" y2="90" stroke="#5C1022" stroke-width="2" marker-end="url(#arrMaroon)"/>
  <line x1="340" y1="90" x2="354" y2="90" stroke="#5C1022" stroke-width="2" marker-end="url(#arrMaroon)"/>
  <line x1="452" y1="90" x2="466" y2="90" stroke="#5C1022" stroke-width="2" marker-end="url(#arrMaroon)"/>
  <line x1="564" y1="90" x2="578" y2="90" stroke="#5C1022" stroke-width="2" marker-end="url(#arrMaroon)"/>

  <!-- Feedback / Iterative loop -->
  <path d="M 630 128 L 630 176 L 68 176 L 68 129" fill="none" stroke="#9A7228" stroke-width="1.8" stroke-dasharray="5,4" marker-end="url(#arrGold)"/>
  <rect x="200" y="164" width="300" height="22" rx="11" fill="#FFF9EE" stroke="#B88A3B" stroke-width="1"/>
  <text x="350" y="179" text-anchor="middle" font-family="Arial,sans-serif" font-size="9.2" font-weight="bold" fill="#7A5616">Continuous Feedback, Pricing &amp; Feature Refinement Loop</text>
  <line x1="516" y1="126" x2="516" y2="152" stroke="#9A7228" stroke-width="1.4" stroke-dasharray="3,3"/>
  <path d="M 516 152 L 404 152 L 404 129" fill="none" stroke="#9A7228" stroke-width="1.4" stroke-dasharray="3,3" marker-end="url(#arrGold)"/>
  <text x="460" y="148" text-anchor="middle" font-family="Arial,sans-serif" font-size="8" fill="#7A5616">Defect Fixes &amp; Retest</text>
  <text x="350" y="203" text-anchor="middle" font-family="Arial,sans-serif" font-size="8.5" fill="#665156">Figure 4.1: Hybrid Iterative-Agile SDLC adopted for Sanam Light Tent House</text>
</svg>`;

const svgArch = `
<svg viewBox="0 0 700 285" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:10px 0;">
  <defs>
    <marker id="a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#5C1022"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="692" height="277" rx="6" fill="#FAF7F2" stroke="#D9CBB5" stroke-width="1.2"/>
  <text x="350" y="24" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="bold" fill="#5C1022">THREE-TIER CLOUD WEB ARCHITECTURE</text>

  <!-- Tier 1 -->
  <rect x="24" y="40" width="652" height="62" rx="5" fill="#FFFFFF" stroke="#5C1022" stroke-width="1.4"/>
  <rect x="24" y="40" width="118" height="62" rx="4" fill="#5C1022"/>
  <text x="83" y="67" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="bold" fill="#E9D9B7">TIER 1</text>
  <text x="83" y="83" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="bold" fill="#FFFFFF">Presentation</text>
  <g font-family="Arial,sans-serif" font-size="9.5" text-anchor="middle">
    <rect x="158" y="52" width="150" height="38" rx="4" fill="#FAF7F2" stroke="#D9CBB5"/>
    <text x="233" y="69" font-weight="bold" fill="#241418">Public Website SPA</text>
    <text x="233" y="82" font-size="8" fill="#665156">Home · Gallery · Packages · Book</text>
    <rect x="326" y="52" width="160" height="38" rx="4" fill="#FAF7F2" stroke="#D9CBB5"/>
    <text x="406" y="69" font-weight="bold" fill="#241418">Wedding Planner Shell</text>
    <text x="406" y="82" font-size="8" fill="#665156">Budget · Guests · Vendors · Seating</text>
    <rect x="504" y="52" width="156" height="38" rx="4" fill="#FAF7F2" stroke="#D9CBB5"/>
    <text x="582" y="69" font-weight="bold" fill="#241418">Admin &amp; Auth Views</text>
    <text x="582" y="82" font-size="8" fill="#665156">3-Line Menu · Reset · Verify</text>
  </g>

  <!-- Arrows 1->2 -->
  <line x1="233" y1="102" x2="233" y2="120" stroke="#5C1022" stroke-width="1.6" marker-end="url(#a1)"/>
  <line x1="406" y1="102" x2="406" y2="120" stroke="#5C1022" stroke-width="1.6" marker-end="url(#a1)"/>
  <line x1="582" y1="102" x2="582" y2="120" stroke="#5C1022" stroke-width="1.6" marker-end="url(#a1)"/>
  <text x="350" y="115" text-anchor="middle" font-family="Arial,sans-serif" font-size="8" fill="#665156">HTTPS / JSON REST Requests &amp; Firebase SDK Calls</text>

  <!-- Tier 2 -->
  <rect x="24" y="122" width="652" height="62" rx="5" fill="#FFFFFF" stroke="#8A2438" stroke-width="1.4"/>
  <rect x="24" y="122" width="118" height="62" rx="4" fill="#8A2438"/>
  <text x="83" y="149" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="bold" fill="#E9D9B7">TIER 2</text>
  <text x="83" y="165" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="bold" fill="#FFFFFF">Application / API</text>
  <g font-family="Arial,sans-serif" font-size="9.5" text-anchor="middle">
    <rect x="158" y="134" width="240" height="38" rx="4" fill="#FAF7F2" stroke="#D9CBB5"/>
    <text x="278" y="151" font-weight="bold" fill="#241418">Express.js 4.21 Server Proxy</text>
    <text x="278" y="164" font-size="8" fill="#665156">/api/health · /api/ai/decor · /budget · /packages</text>
    <rect x="416" y="134" width="244" height="38" rx="4" fill="#FAF7F2" stroke="#D9CBB5"/>
    <text x="538" y="151" font-weight="bold" fill="#241418">Validation &amp; Planner Logic Layer</text>
    <text x="538" y="164" font-size="8" fill="#665156">INR Math · Seating Checks · Auth Validators</text>
  </g>

  <!-- Arrows 2->3 -->
  <line x1="278" y1="184" x2="278" y2="202" stroke="#5C1022" stroke-width="1.6" marker-end="url(#a1)"/>
  <line x1="538" y1="184" x2="538" y2="202" stroke="#5C1022" stroke-width="1.6" marker-end="url(#a1)"/>
  <text x="350" y="197" text-anchor="middle" font-family="Arial,sans-serif" font-size="8" fill="#665156">Authenticated API Keys (Server-Side) &amp; Verified Auth Tokens</text>

  <!-- Tier 3 -->
  <rect x="24" y="204" width="652" height="58" rx="5" fill="#FFFFFF" stroke="#B88A3B" stroke-width="1.4"/>
  <rect x="24" y="204" width="118" height="58" rx="4" fill="#3B0815"/>
  <text x="83" y="229" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="bold" fill="#E9D9B7">TIER 3</text>
  <text x="83" y="245" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="bold" fill="#FFFFFF">Cloud &amp; Data</text>
  <g font-family="Arial,sans-serif" font-size="9.5" text-anchor="middle">
    <rect x="158" y="215" width="160" height="36" rx="4" fill="#FFF9EE" stroke="#D9CBB5"/>
    <text x="238" y="231" font-weight="bold" fill="#241418">Google Gemini AI</text>
    <text x="238" y="243" font-size="8" fill="#665156">Decor, Budget &amp; Package AI</text>
    <rect x="332" y="215" width="160" height="36" rx="4" fill="#FFF9EE" stroke="#D9CBB5"/>
    <text x="412" y="231" font-weight="bold" fill="#241418">Firebase Authentication</text>
    <text x="412" y="243" font-size="8" fill="#665156">OAuth, Email Verify &amp; Reset</text>
    <rect x="506" y="215" width="154" height="36" rx="4" fill="#FFF9EE" stroke="#D9CBB5"/>
    <text x="583" y="231" font-weight="bold" fill="#241418">Cloud Firestore DB</text>
    <text x="583" y="243" font-size="8" fill="#665156">Security-Ruled NoSQL Store</text>
  </g>
  <text x="350" y="274" text-anchor="middle" font-family="Arial,sans-serif" font-size="8.5" fill="#665156">Figure 6.1: Three-Tier Architecture of Sanam Light Tent House Web Application</text>
</svg>`;

const svgDFD0 = `
<svg viewBox="0 0 700 310" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:8px 0;">
  <defs>
    <marker id="df0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#5C1022"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="692" height="302" rx="6" fill="#FAF7F2" stroke="#D9CBB5" stroke-width="1.2"/>
  <text x="350" y="25" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="bold" fill="#5C1022">CONTEXT-LEVEL (LEVEL-0) DATA FLOW DIAGRAM</text>

  <!-- Central Process 0.0 -->
  <circle cx="350" cy="155" r="76" fill="#5C1022" stroke="#B88A3B" stroke-width="3"/>
  <text x="350" y="132" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" fill="#E9D9B7" font-weight="bold">0.0</text>
  <text x="350" y="150" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#FFFFFF" font-weight="bold">Sanam Light</text>
  <text x="350" y="167" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#FFFFFF" font-weight="bold">Tent House</text>
  <text x="350" y="185" text-anchor="middle" font-family="Arial,sans-serif" font-size="8.8" fill="#E9D9B7">Wedding Planner &amp;</text>
  <text x="350" y="197" text-anchor="middle" font-family="Arial,sans-serif" font-size="8.8" fill="#E9D9B7">Smart Booking System</text>

  <!-- External Entities -->
  <g font-family="Arial,sans-serif" text-anchor="middle">
    <!-- Visitor / Customer -->
    <rect x="26" y="54" width="136" height="58" fill="#FFFFFF" stroke="#5C1022" stroke-width="1.8"/>
    <text x="94" y="80" font-size="10.5" font-weight="bold" fill="#241418">Customer /</text>
    <text x="94" y="95" font-size="10.5" font-weight="bold" fill="#241418">Public Visitor</text>

    <!-- Registered Couple -->
    <rect x="26" y="198" width="136" height="58" fill="#FFFFFF" stroke="#5C1022" stroke-width="1.8"/>
    <text x="94" y="224" font-size="10.5" font-weight="bold" fill="#241418">Registered</text>
    <text x="94" y="239" font-size="10.5" font-weight="bold" fill="#241418">Couple / User</text>

    <!-- Administrator -->
    <rect x="538" y="54" width="136" height="58" fill="#FFFFFF" stroke="#5C1022" stroke-width="1.8"/>
    <text x="606" y="80" font-size="10.5" font-weight="bold" fill="#241418">Business</text>
    <text x="606" y="95" font-size="10.5" font-weight="bold" fill="#241418">Administrator</text>

    <!-- External Cloud Services -->
    <rect x="538" y="198" width="136" height="58" fill="#FFF9EE" stroke="#9A7228" stroke-width="1.8"/>
    <text x="606" y="224" font-size="10" font-weight="bold" fill="#241418">Firebase Cloud</text>
    <text x="606" y="239" font-size="10" font-weight="bold" fill="#241418">&amp; Gemini AI API</text>
  </g>

  <!-- Flows -->
  <g font-family="Arial,sans-serif" font-size="8" fill="#241418">
    <line x1="162" y1="74" x2="281" y2="118" stroke="#5C1022" stroke-width="1.3" marker-end="url(#df0)"/>
    <text x="218" y="82" text-anchor="middle">Booking / Inquiry</text>
    <line x1="276" y1="133" x2="162" y2="95" stroke="#5C1022" stroke-width="1.3" marker-end="url(#df0)"/>
    <text x="206" y="127" text-anchor="middle">Quotes &amp; Portfolio</text>

    <line x1="162" y1="215" x2="278" y2="177" stroke="#5C1022" stroke-width="1.3" marker-end="url(#df0)"/>
    <text x="214" y="185" text-anchor="middle">Auth, Budget, Guests</text>
    <line x1="286" y1="194" x2="162" y2="236" stroke="#5C1022" stroke-width="1.3" marker-end="url(#df0)"/>
    <text x="234" y="231" text-anchor="middle">Planner Views &amp; AI Plans</text>

    <line x1="538" y1="74" x2="419" y2="118" stroke="#5C1022" stroke-width="1.3" marker-end="url(#df0)"/>
    <text x="480" y="82" text-anchor="middle">Status / Notes Update</text>
    <line x1="424" y1="133" x2="538" y2="95" stroke="#5C1022" stroke-width="1.3" marker-end="url(#df0)"/>
    <text x="492" y="127" text-anchor="middle">All Bookings &amp; Inquiries</text>

    <line x1="422" y1="178" x2="538" y2="215" stroke="#9A7228" stroke-width="1.3" marker-end="url(#df0)"/>
    <text x="488" y="186" text-anchor="middle" fill="#7A5616">Read/Write &amp; AI Prompts</text>
    <line x1="538" y1="236" x2="414" y2="194" stroke="#9A7228" stroke-width="1.3" marker-end="url(#df0)"/>
    <text x="468" y="232" text-anchor="middle" fill="#7A5616">Tokens, Data &amp; AI JSON</text>
  </g>

  <text x="350" y="294" text-anchor="middle" font-family="Arial,sans-serif" font-size="8.5" fill="#665156">Figure 7.1: Level-0 Context DFD of Sanam Light Tent House Platform</text>
</svg>`;

const svgDFDAdmin = `
<svg viewBox="0 0 700 410" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:6px 0;">
  <defs>
    <marker id="dfa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#5C1022"/>
    </marker>
    <marker id="dfag" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#9A7228"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="692" height="402" rx="6" fill="#FAF7F2" stroke="#D9CBB5" stroke-width="1.2"/>
  <text x="350" y="24" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="bold" fill="#5C1022">LEVEL-1 DATA FLOW DIAGRAM — ADMIN MODULE</text>

  <!-- Admin External Entity -->
  <rect x="20" y="160" width="108" height="68" fill="#FFFFFF" stroke="#5C1022" stroke-width="2"/>
  <text x="74" y="188" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.5" font-weight="bold" fill="#241418">ADMIN</text>
  <text x="74" y="203" text-anchor="middle" font-family="Arial,sans-serif" font-size="8.5" fill="#665156">(Owner / Guide)</text>
  <text x="74" y="216" text-anchor="middle" font-family="Arial,sans-serif" font-size="7.5" fill="#5C1022">Verified Email</text>

  <!-- Processes -->
  <g font-family="Arial,sans-serif" text-anchor="middle">
    <!-- P1 -->
    <rect x="178" y="44" width="150" height="58" rx="14" fill="#5C1022"/>
    <text x="253" y="64" font-size="8.5" font-weight="bold" fill="#E9D9B7">1.0</text>
    <text x="253" y="79" font-size="10" font-weight="bold" fill="#FFFFFF">Verify Admin</text>
    <text x="253" y="92" font-size="9" fill="#F2ECE1">Identity &amp; Role Gate</text>

    <!-- P2 -->
    <rect x="178" y="130" width="150" height="58" rx="14" fill="#73192D"/>
    <text x="253" y="150" font-size="8.5" font-weight="bold" fill="#E9D9B7">2.0</text>
    <text x="253" y="165" font-size="10" font-weight="bold" fill="#FFFFFF">Manage Customer</text>
    <text x="253" y="178" font-size="9" fill="#F2ECE1">Bookings &amp; Status</text>

    <!-- P3 -->
    <rect x="178" y="216" width="150" height="58" rx="14" fill="#73192D"/>
    <text x="253" y="236" font-size="8.5" font-weight="bold" fill="#E9D9B7">3.0</text>
    <text x="253" y="251" font-size="10" font-weight="bold" fill="#FFFFFF">Review Contact</text>
    <text x="253" y="264" font-size="9" fill="#F2ECE1">Inquiries &amp; Replies</text>

    <!-- P4 -->
    <rect x="178" y="302" width="150" height="58" rx="14" fill="#8A2438"/>
    <text x="253" y="322" font-size="8.5" font-weight="bold" fill="#E9D9B7">4.0</text>
    <text x="253" y="337" font-size="10" font-weight="bold" fill="#FFFFFF">Compute Revenue</text>
    <text x="253" y="350" font-size="9" fill="#F2ECE1">&amp; Summary KPIs</text>
  </g>

  <!-- Data Stores (open-ended DFD rectangles) -->
  <g font-family="Arial,sans-serif" font-size="9.5">
    <!-- D1 admins -->
    <path d="M 480 50 L 664 50 M 480 96 L 664 96 M 480 50 L 480 96" fill="#FFF9EE" stroke="#9A7228" stroke-width="1.6"/>
    <line x1="516" y1="50" x2="516" y2="96" stroke="#9A7228" stroke-width="1.4"/>
    <text x="498" y="77" text-anchor="middle" font-weight="bold" fill="#7A5616">D1</text>
    <text x="526" y="70" font-weight="bold" fill="#241418">admins collection</text>
    <text x="526" y="84" font-size="8" fill="#665156">UID role markers</text>

    <!-- D2 bookings -->
    <path d="M 480 136 L 664 136 M 480 182 L 664 182 M 480 136 L 480 182" fill="#FFF9EE" stroke="#9A7228" stroke-width="1.6"/>
    <line x1="516" y1="136" x2="516" y2="182" stroke="#9A7228" stroke-width="1.4"/>
    <text x="498" y="163" text-anchor="middle" font-weight="bold" fill="#7A5616">D2</text>
    <text x="526" y="156" font-weight="bold" fill="#241418">bookings collection</text>
    <text x="526" y="170" font-size="8" fill="#665156">Status, INR total, notes</text>

    <!-- D3 inquiries -->
    <path d="M 480 222 L 664 222 M 480 268 L 664 268 M 480 222 L 480 268" fill="#FFF9EE" stroke="#9A7228" stroke-width="1.6"/>
    <line x1="516" y1="222" x2="516" y2="268" stroke="#9A7228" stroke-width="1.4"/>
    <text x="498" y="249" text-anchor="middle" font-weight="bold" fill="#7A5616">D3</text>
    <text x="526" y="242" font-weight="bold" fill="#241418">inquiries collection</text>
    <text x="526" y="256" font-size="8" fill="#665156">New / Replied / Closed</text>

    <!-- D4 users -->
    <path d="M 480 308 L 664 308 M 480 354 L 664 354 M 480 308 L 480 354" fill="#FFF9EE" stroke="#9A7228" stroke-width="1.6"/>
    <line x1="516" y1="308" x2="516" y2="354" stroke="#9A7228" stroke-width="1.4"/>
    <text x="498" y="335" text-anchor="middle" font-weight="bold" fill="#7A5616">D4</text>
    <text x="526" y="328" font-weight="bold" fill="#241418">users collection</text>
    <text x="526" y="342" font-size="8" fill="#665156">Customer profile summary</text>
  </g>

  <!-- Flows Admin <-> Processes -->
  <g font-family="Arial,sans-serif" font-size="7.6" fill="#241418">
    <path d="M 74 160 L 74 73 L 176 73" fill="none" stroke="#5C1022" stroke-width="1.3" marker-end="url(#dfa)"/>
    <text x="124" y="67" text-anchor="middle">Login Token</text>

    <line x1="128" y1="176" x2="176" y2="160" stroke="#5C1022" stroke-width="1.3" marker-end="url(#dfa)"/>
    <rect x="116" y="138" width="66" height="12" rx="2" fill="#FAF7F2"/>
    <text x="149" y="147" text-anchor="middle" font-size="7.1" font-weight="bold" fill="#5C1022">Approve / Cancel</text>
    <line x1="178" y1="178" x2="130" y2="192" stroke="#5C1022" stroke-width="1.3" marker-end="url(#dfa)"/>

    <line x1="128" y1="208" x2="176" y2="236" stroke="#5C1022" stroke-width="1.3" marker-end="url(#dfa)"/>
    <rect x="118" y="236" width="54" height="12" rx="2" fill="#FAF7F2"/>
    <text x="145" y="245" text-anchor="middle" font-size="7.1" font-weight="bold" fill="#5C1022">Mark Replied</text>

    <path d="M 74 228 L 74 331 L 176 331" fill="none" stroke="#5C1022" stroke-width="1.3" marker-end="url(#dfa)"/>
    <text x="124" y="344" text-anchor="middle">View Dashboard KPIs</text>

    <!-- Processes <-> Data Stores -->
    <line x1="328" y1="68" x2="478" y2="68" stroke="#9A7228" stroke-width="1.3" marker-end="url(#dfag)"/>
    <text x="403" y="62" text-anchor="middle" fill="#7A5616">Lookup Admin UID</text>
    <line x1="480" y1="82" x2="330" y2="82" stroke="#9A7228" stroke-width="1.3" marker-end="url(#dfag)"/>
    <text x="403" y="94" text-anchor="middle" fill="#7A5616">Verified Claim / Role</text>

    <line x1="328" y1="152" x2="478" y2="152" stroke="#9A7228" stroke-width="1.3" marker-end="url(#dfag)"/>
    <text x="403" y="146" text-anchor="middle" fill="#7A5616">Update Status &amp; Notes</text>
    <line x1="480" y1="168" x2="330" y2="168" stroke="#9A7228" stroke-width="1.3" marker-end="url(#dfag)"/>
    <text x="403" y="180" text-anchor="middle" fill="#7A5616">All Booking Records</text>

    <line x1="328" y1="238" x2="478" y2="238" stroke="#9A7228" stroke-width="1.3" marker-end="url(#dfag)"/>
    <text x="403" y="232" text-anchor="middle" fill="#7A5616">Update Inquiry Status</text>
    <line x1="480" y1="254" x2="330" y2="254" stroke="#9A7228" stroke-width="1.3" marker-end="url(#dfag)"/>
    <text x="403" y="266" text-anchor="middle" fill="#7A5616">Inquiry Queue List</text>

    <line x1="480" y1="322" x2="330" y2="322" stroke="#9A7228" stroke-width="1.3" marker-end="url(#dfag)"/>
    <text x="403" y="316" text-anchor="middle" fill="#7A5616">Profile Counts</text>
    <path d="M 480 176 L 466 176 L 466 290 L 366 290 L 366 308 L 330 308" fill="none" stroke="#9A7228" stroke-width="1.15" stroke-dasharray="3,3" marker-end="url(#dfag)"/>
    <rect x="372" y="283" width="88" height="12" rx="2" fill="#FAF7F2"/>
    <text x="416" y="292" text-anchor="middle" font-size="6.9" fill="#7A5616">Booking Totals (from D2)</text>
    <text x="403" y="340" text-anchor="middle" fill="#7A5616">Aggregated INR Totals</text>

    <!-- Gate arrow 1.0 -> 2.0 -->
    <line x1="253" y1="102" x2="253" y2="128" stroke="#5C1022" stroke-width="1.3" marker-end="url(#dfa)"/>
    <text x="278" y="119" font-size="7.2" fill="#5C1022">Authorized</text>
  </g>

  <text x="350" y="392" text-anchor="middle" font-family="Arial,sans-serif" font-size="8.5" fill="#665156">Figure 7.2: Level-1 Data Flow Diagram — Admin Module (Bookings, Inquiries &amp; Role Verification)</text>
</svg>`;

const svgDFDForgot = `
<svg viewBox="0 0 700 410" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:6px 0;">
  <defs>
    <marker id="dff" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#5C1022"/>
    </marker>
    <marker id="dffg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#9A7228"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="692" height="402" rx="6" fill="#FAF7F2" stroke="#D9CBB5" stroke-width="1.2"/>
  <text x="350" y="24" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="bold" fill="#5C1022">LEVEL-1 DATA FLOW DIAGRAM — FORGOT PASSWORD FLOW</text>

  <!-- Entities -->
  <g font-family="Arial,sans-serif" text-anchor="middle">
    <rect x="20" y="54" width="112" height="62" fill="#FFFFFF" stroke="#5C1022" stroke-width="2"/>
    <text x="76" y="81" font-size="10.5" font-weight="bold" fill="#241418">USER</text>
    <text x="76" y="96" font-size="8.2" fill="#665156">(Browser Client)</text>

    <rect x="20" y="276" width="112" height="62" fill="#FFFFFF" stroke="#5C1022" stroke-width="2"/>
    <text x="76" y="303" font-size="10" font-weight="bold" fill="#241418">USER EMAIL</text>
    <text x="76" y="318" font-size="8.2" fill="#665156">(Inbox / Spam)</text>

    <!-- Processes -->
    <rect x="190" y="54" width="152" height="58" rx="14" fill="#5C1022"/>
    <text x="266" y="74" font-size="8.5" font-weight="bold" fill="#E9D9B7">1.0</text>
    <text x="266" y="89" font-size="10" font-weight="bold" fill="#FFFFFF">Receive &amp; Validate</text>
    <text x="266" y="102" font-size="9" fill="#F2ECE1">Email Format</text>

    <rect x="422" y="54" width="166" height="58" rx="14" fill="#73192D"/>
    <text x="505" y="74" font-size="8.5" font-weight="bold" fill="#E9D9B7">2.0</text>
    <text x="505" y="89" font-size="10" font-weight="bold" fill="#FFFFFF">Generate One-Time</text>
    <text x="505" y="102" font-size="9" fill="#F2ECE1">OOB Reset Token</text>

    <rect x="422" y="166" width="166" height="58" rx="14" fill="#8A2438"/>
    <text x="505" y="186" font-size="8.5" font-weight="bold" fill="#E9D9B7">3.0</text>
    <text x="505" y="201" font-size="10" font-weight="bold" fill="#FFFFFF">Dispatch Reset Link</text>
    <text x="505" y="214" font-size="9" fill="#F2ECE1">via Firebase Mailer</text>

    <rect x="190" y="276" width="152" height="58" rx="14" fill="#5C1022"/>
    <text x="266" y="296" font-size="8.5" font-weight="bold" fill="#E9D9B7">4.0</text>
    <text x="266" y="311" font-size="10" font-weight="bold" fill="#FFFFFF">Verify Token &amp;</text>
    <text x="266" y="324" font-size="9" fill="#F2ECE1">Set New Password</text>
  </g>

  <!-- Data Store: Firebase Auth Accounts -->
  <g font-family="Arial,sans-serif" font-size="9.5">
    <path d="M 422 280 L 664 280 M 422 330 L 664 330 M 422 280 L 422 330" fill="#FFF9EE" stroke="#9A7228" stroke-width="1.6"/>
    <line x1="458" y1="280" x2="458" y2="330" stroke="#9A7228" stroke-width="1.4"/>
    <text x="440" y="309" text-anchor="middle" font-weight="bold" fill="#7A5616">D1</text>
    <text x="468" y="301" font-weight="bold" fill="#241418">Firebase Auth Store</text>
    <text x="468" y="316" font-size="8" fill="#665156">Email, Password Hash, Token</text>
  </g>

  <!-- Arrows -->
  <g font-family="Arial,sans-serif" font-size="7.8" fill="#241418">
    <!-- User -> 1.0 -->
    <line x1="132" y1="76" x2="188" y2="76" stroke="#5C1022" stroke-width="1.4" marker-end="url(#dff)"/>
    <text x="160" y="68" text-anchor="middle">Email Address</text>
    <!-- 1.0 -> User (error/confirmation) -->
    <line x1="190" y1="96" x2="134" y2="96" stroke="#5C1022" stroke-width="1.2" stroke-dasharray="3,2" marker-end="url(#dff)"/>
    <rect x="135" y="102" width="52" height="19" rx="2" fill="#FAF7F2"/>
    <text x="161" y="110" text-anchor="middle" font-size="6.9" fill="#665156">Error / Sent</text>
    <text x="161" y="118" text-anchor="middle" font-size="6.9" fill="#665156">Notice</text>

    <!-- 1.0 -> 2.0 -->
    <line x1="342" y1="83" x2="420" y2="83" stroke="#5C1022" stroke-width="1.4" marker-end="url(#dff)"/>
    <text x="381" y="74" text-anchor="middle">Valid Email</text>

    <!-- 2.0 <-> D1 -->
    <path d="M 588 83 L 642 83 L 642 278" fill="none" stroke="#9A7228" stroke-width="1.3" marker-end="url(#dffg)"/>
    <text x="646" y="176" font-size="7.5" fill="#7A5616" transform="rotate(90 646 176)" text-anchor="middle">Check Account &amp; Store Token</text>

    <!-- 2.0 -> 3.0 -->
    <line x1="505" y1="112" x2="505" y2="164" stroke="#5C1022" stroke-width="1.4" marker-end="url(#dff)"/>
    <text x="546" y="142" text-anchor="middle">Signed Reset URL</text>

    <!-- 3.0 -> User Email Inbox -->
    <path d="M 422 195 L 76 195 L 76 274" fill="none" stroke="#5C1022" stroke-width="1.4" marker-end="url(#dff)"/>
    <rect x="172" y="182" width="194" height="16" fill="#FAF7F2"/>
    <text x="269" y="193" text-anchor="middle" font-weight="bold" fill="#5C1022">Reset Email (noreply@...firebaseapp.com)</text>

    <!-- User Email -> 4.0 -->
    <line x1="132" y1="305" x2="188" y2="305" stroke="#5C1022" stroke-width="1.4" marker-end="url(#dff)"/>
    <text x="160" y="297" text-anchor="middle">Click Link</text>

    <!-- 4.0 <-> D1 -->
    <line x1="342" y1="296" x2="420" y2="296" stroke="#9A7228" stroke-width="1.3" marker-end="url(#dffg)"/>
    <text x="381" y="289" text-anchor="middle" fill="#7A5616">New Hash</text>
    <line x1="422" y1="316" x2="344" y2="316" stroke="#9A7228" stroke-width="1.3" marker-end="url(#dffg)"/>
    <text x="381" y="328" text-anchor="middle" fill="#7A5616">Token Valid</text>

    <!-- 4.0 -> User (Success re-login) -->
    <path d="M 266 276 L 266 238 L 46 238 L 46 118" fill="none" stroke="#1E5631" stroke-width="1.3" stroke-dasharray="4,3" marker-end="url(#dff)"/>
    <text x="158" y="232" text-anchor="middle" fill="#1E5631" font-weight="bold">Password Updated — Redirect to Log In</text>
  </g>

  <text x="350" y="392" text-anchor="middle" font-family="Arial,sans-serif" font-size="8.5" fill="#665156">Figure 7.3: Level-1 Data Flow Diagram — Forgot Password &amp; Account Recovery Flow</text>
</svg>`;

const svgERD = `
<svg viewBox="0 0 700 265" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:8px 0;">
  <rect x="4" y="4" width="692" height="257" rx="6" fill="#FAF7F2" stroke="#D9CBB5" stroke-width="1.2"/>
  <text x="350" y="24" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="bold" fill="#5C1022">CLOUD FIRESTORE DOCUMENT HIERARCHY &amp; RELATIONSHIPS</text>

  <!-- Root users -->
  <rect x="24" y="44" width="150" height="58" rx="4" fill="#5C1022"/>
  <text x="99" y="64" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="bold" fill="#FFFFFF">users / {userId}</text>
  <text x="99" y="79" text-anchor="middle" font-family="Arial,sans-serif" font-size="8" fill="#E9D9B7">Profile, Wedding Date,</text>
  <text x="99" y="91" text-anchor="middle" font-family="Arial,sans-serif" font-size="8" fill="#E9D9B7">Budget Target &amp; Guests</text>

  <!-- Subcollections connectors -->
  <line x1="99" y1="102" x2="99" y2="230" stroke="#5C1022" stroke-width="1.4"/>
  <g font-family="Arial,sans-serif" font-size="9">
    <line x1="99" y1="126" x2="148" y2="126" stroke="#5C1022" stroke-width="1.3"/>
    <rect x="148" y="110" width="175" height="30" rx="3" fill="#FFFFFF" stroke="#5C1022"/>
    <text x="158" y="129" font-weight="bold" fill="#241418">expenses / {expenseId} (1:N)</text>

    <line x1="99" y1="160" x2="148" y2="160" stroke="#5C1022" stroke-width="1.3"/>
    <rect x="148" y="144" width="175" height="30" rx="3" fill="#FFFFFF" stroke="#5C1022"/>
    <text x="158" y="163" font-weight="bold" fill="#241418">guests / {guestId} (1:N)</text>

    <line x1="99" y1="194" x2="148" y2="194" stroke="#5C1022" stroke-width="1.3"/>
    <rect x="148" y="178" width="175" height="30" rx="3" fill="#FFFFFF" stroke="#5C1022"/>
    <text x="158" y="197" font-weight="bold" fill="#241418">vendors / {vendorId} (1:N)</text>

    <line x1="99" y1="228" x2="148" y2="228" stroke="#5C1022" stroke-width="1.3"/>
    <rect x="148" y="212" width="175" height="30" rx="3" fill="#FFFFFF" stroke="#5C1022"/>
    <text x="158" y="231" font-weight="bold" fill="#241418">tables &amp; savedIdeas (1:N)</text>
  </g>

  <!-- Root Top-level Collections -->
  <g font-family="Arial,sans-serif">
    <rect x="382" y="46" width="290" height="58" rx="4" fill="#FFF9EE" stroke="#9A7228" stroke-width="1.5"/>
    <text x="396" y="67" font-size="10.5" font-weight="bold" fill="#5C1022">bookings / {bookingId}</text>
    <text x="396" y="82" font-size="8.5" fill="#241418">Smart booking quotes (refCode, userId, eventDate,</text>
    <text x="396" y="94" font-size="8.5" fill="#665156">packageId, addOnIds, estimatedInr, status, adminNotes)</text>

    <rect x="382" y="118" width="290" height="58" rx="4" fill="#FFF9EE" stroke="#9A7228" stroke-width="1.5"/>
    <text x="396" y="139" font-size="10.5" font-weight="bold" fill="#5C1022">inquiries / {inquiryId}</text>
    <text x="396" y="154" font-size="8.5" fill="#241418">Public Contact Us messages (name, phone, email,</text>
    <text x="396" y="166" font-size="8.5" fill="#665156">subject, message, status: New/Replied/Closed)</text>

    <rect x="382" y="190" width="290" height="52" rx="4" fill="#FFF9EE" stroke="#9A7228" stroke-width="1.5"/>
    <text x="396" y="211" font-size="10.5" font-weight="bold" fill="#5C1022">admins / {adminId}</text>
    <text x="396" y="226" font-size="8.5" fill="#665156">Trusted role-marker documents granting admin read/write</text>
  </g>

  <!-- Link users -> bookings -->
  <line x1="174" y1="73" x2="380" y2="73" stroke="#9A7228" stroke-width="1.4" stroke-dasharray="4,3"/>
  <text x="277" y="67" text-anchor="middle" font-family="Arial,sans-serif" font-size="8" fill="#7A5616">linked via optional userId (1:N)</text>

  <text x="350" y="253" text-anchor="middle" font-family="Arial,sans-serif" font-size="8.2" fill="#665156">Figure 8.1: Cloud Firestore Database Hierarchy (Database ID: ai-studio-64fd2f4a-e7d5-428d-a1f9-c73e3a82363b)</text>
</svg>`;

function shotPairPage(pageNum, pageLabel, shot1, shot2) {
  return pageChrome(pageNum, `Chapter 12 · Screenshots (${pageLabel})`, `
    <div class="ch-head-sm">
      <div class="kicker">CHAPTER 12 · LIVE APPLICATION SCREENSHOTS</div>
      <h2>Website Interface Gallery — ${pageLabel}</h2>
    </div>
    <div class="shot-card">
      <div class="shot-frame ${shot1.mobile ? 'shot-mobile' : ''}">
        <img src="${imgData(shot1.file)}" alt="${shot1.caption}" />
      </div>
      <div class="shot-caption">
        <strong>${shot1.fig}:</strong> ${shot1.caption}
        <span>${shot1.note}</span>
      </div>
    </div>
    <div class="shot-card">
      <div class="shot-frame ${shot2.mobile ? 'shot-mobile' : ''}">
        <img src="${imgData(shot2.file)}" alt="${shot2.caption}" />
      </div>
      <div class="shot-caption">
        <strong>${shot2.fig}:</strong> ${shot2.caption}
        <span>${shot2.note}</span>
      </div>
    </div>
  `);
}

// Build ordered page definitions so Index Table page numbers are 100% EXACT
const pages = [];
const tocEntries = [];
const mark = (sr, title) => tocEntries.push({ sr, title, page: pages.length + 1 });

// PAGE 1: Cover Page
pages.push(frontPage(`
  <div class="cover-border">
    <div class="cover-top">
      <div class="uni-badge">SSU</div>
      <div class="uni-name">SRI SAI UNIVERSITY</div>
      <div class="uni-sub">Palampur, District Kangra, Himachal Pradesh — 176081</div>
      <div class="uni-dept">Department of Computer Science &amp; Engineering</div>
    </div>
    <div class="cover-rule"></div>
    <div class="cover-label">PROJECT REPORT</div>
    <div class="cover-on">ON</div>
    <h1 class="cover-title">Sanam Light Tent House</h1>
    <div class="cover-subtitle">Wedding Planner &amp; Smart Booking Web Platform</div>
    <p class="cover-desc">Submitted in partial fulfillment of the requirements for the award of the degree of<br/><strong>Master of Computer Applications (MCA) — 3rd Semester (AI / ML)</strong></p>
    <div class="cover-meta">
      <div class="cover-col">
        <div class="meta-label">SUBMITTED BY</div>
        <div class="meta-name">Itika</div>
        <div class="meta-info">Roll No.: 125012005</div>
        <div class="meta-info">MCA 3rd Semester</div>
      </div>
      <div class="cover-col right">
        <div class="meta-label">UNDER THE GUIDANCE OF</div>
        <div class="meta-name">Mr. Navneet Gupta</div>
        <div class="meta-info">Project Guide &amp; Faculty</div>
        <div class="meta-info">Dept. of Computer Applications</div>
      </div>
    </div>
    <div class="cover-footer">
      <div>Academic Session: 2026</div>
      <div>Sri Sai University · Palampur (H.P.)</div>
    </div>
  </div>
`, 'cover-page'));

// PAGE 2: Certificate
mark('i', 'Certificate');
pages.push(frontPage(`
  <div class="fm-box">
    <div class="fm-uni">SRI SAI UNIVERSITY, PALAMPUR (H.P.)</div>
    <div class="fm-sub">Department of Computer Science &amp; Engineering</div>
    <div class="fm-rule"></div>
    <h2 class="fm-title">CERTIFICATE</h2>
    <p class="fm-text">
      This is to certify that the project report entitled <strong>&ldquo;Sanam Light Tent House — Wedding Planner &amp; Smart Booking Web Platform&rdquo;</strong> submitted by <strong>Ms. Itika</strong>, bearing University <strong>Roll No. 125012005</strong>, a student of <strong>Master of Computer Applications (MCA) — 3rd Semester</strong>, is a bonafide record of the project work carried out under my supervision and guidance during the academic session 2026.
    </p>
    <p class="fm-text">
      The work embodied in this report is original and demonstrates practical design, cloud database modeling, authentication security, AI-assisted planning workflows, and software testing performed in partial fulfillment of the requirements for the award of the degree of Master of Computer Applications from Sri Sai University, Palampur, Himachal Pradesh.
    </p>
    <p class="fm-text">
      To the best of my knowledge, the matter presented in this project report has not been submitted elsewhere for the award of any other degree or diploma.
    </p>
    <div class="sig-grid">
      <div class="sig-item">
        <div class="sig-line"></div>
        <strong>Mr. Navneet Gupta</strong>
        <span>Project Guide</span>
        <span>Sri Sai University, Palampur</span>
      </div>
      <div class="sig-item">
        <div class="sig-line"></div>
        <strong>Head of Department</strong>
        <span>Dept. of Computer Applications</span>
        <span>Sri Sai University, Palampur</span>
      </div>
    </div>
    <div class="sig-single">
      <div class="sig-line"></div>
      <strong>External Examiner</strong>
      <span>Date: ______________________</span>
    </div>
  </div>
`));

// PAGE 3: Declaration
mark('ii', "Candidate's Declaration");
pages.push(frontPage(`
  <div class="fm-box">
    <div class="fm-uni">SRI SAI UNIVERSITY, PALAMPUR (H.P.)</div>
    <div class="fm-sub">Department of Computer Science &amp; Engineering</div>
    <div class="fm-rule"></div>
    <h2 class="fm-title">CANDIDATE&rsquo;S DECLARATION</h2>
    <p class="fm-text">
      I, <strong>Itika</strong>, Roll No. <strong>125012005</strong>, student of <strong>MCA 3rd Semester (AI/ML)</strong> at <strong>Sri Sai University, Palampur, Himachal Pradesh</strong>, hereby solemnly declare that the project report titled <strong>&ldquo;Sanam Light Tent House — Wedding Planner &amp; Smart Booking Web Platform&rdquo;</strong> is my own original work carried out under the guidance of <strong>Mr. Navneet Gupta</strong>.
    </p>
    <p class="fm-text">
      I further declare that all facts, figures, screenshots, diagrams, database structures, and testing results presented in this document are accurate and faithfully reflect the working web application developed during this semester. All external technical references, documentation pages, and photography sources used have been duly acknowledged in the References chapter.
    </p>
    <p class="fm-text">
      This project report has not been submitted previously, either in full or in part, to this university or any other academic institution for the award of any degree, diploma, or certificate.
    </p>
    <div class="decl-bottom">
      <div class="decl-left">
        <div><strong>Place:</strong> Palampur, Himachal Pradesh</div>
        <div style="margin-top:8px;"><strong>Date:</strong> ______________________</div>
      </div>
      <div class="decl-right">
        <div class="sig-line" style="width:180px;margin-left:auto;"></div>
        <strong>Itika</strong>
        <div>Roll No.: 125012005</div>
        <div>MCA 3rd Semester (AI/ML)</div>
      </div>
    </div>
  </div>
`));

// PAGE 4: Acknowledgement
mark('iii', 'Acknowledgement');
pages.push(frontPage(`
  <div class="fm-box">
    <div class="fm-uni">SRI SAI UNIVERSITY, PALAMPUR (H.P.)</div>
    <div class="fm-sub">Department of Computer Science &amp; Engineering</div>
    <div class="fm-rule"></div>
    <h2 class="fm-title">ACKNOWLEDGEMENT</h2>
    <p class="fm-text">
      I take this opportunity to express my deepest gratitude and sincere thanks to my project guide, <strong>Mr. Navneet Gupta</strong>, for his continuous encouragement, structured reviews, and valuable technical guidance throughout the design, development, testing, and documentation of the <strong>Sanam Light Tent House</strong> web platform.
    </p>
    <p class="fm-text">
      I am equally thankful to the Head of Department and the faculty members of the Department of Computer Applications at <strong>Sri Sai University, Palampur (H.P.)</strong> for providing the academic foundation, constructive feedback, and lab guidance that made this project possible.
    </p>
    <p class="fm-text">
      I extend my heartfelt appreciation to <strong>Sanam Light Tent House, Village Jandpur, District Kangra, Himachal Pradesh</strong>, for sharing real-world insights on wedding marquee pricing, Kangra valley ceremony logistics, authentic event photographs, and customer booking requirements that helped make the application grounded and practical.
    </p>
    <p class="fm-text">
      Finally, I express my warmest gratitude to my parents, family members, and classmates for their unwavering moral support and patience during late-night development and testing cycles.
    </p>
    <div class="decl-bottom" style="margin-top:90px;">
      <div></div>
      <div class="decl-right">
        <strong>Itika</strong>
        <div>Roll No.: 125012005</div>
        <div>MCA 3rd Semester (AI/ML)</div>
        <div>Sri Sai University, Palampur</div>
      </div>
    </div>
  </div>
`));

// PAGE 5: Abstract
mark('iv', 'Abstract');
pages.push(pageChrome(5, 'Abstract', `
  <div class="ch-head">
    <div class="kicker">EXECUTIVE SUMMARY</div>
    <h2>Abstract</h2>
  </div>
  <p>
    Planning an Indian wedding in rural and semi-urban regions such as Kangra Valley, Palampur, and Baijnath involves coordinating waterproof marquees, mandap carpentry, lighting installations, floral vendors, budgets in INR, guest meal preferences, seating arrangements, and event dates. Historically, families and local tent houses rely on handwritten notebooks, phone calls, and scattered messaging threads—leading to pricing ambiguity, double-booked dates, missed vendor balances, and delayed status updates.
  </p>
  <p>
    The <strong>Sanam Light Tent House — Wedding Planner &amp; Smart Booking Platform</strong> bridges this gap through a modern, responsive, full-stack web application built with <strong>React 19, Vite 8, TypeScript 7, Tailwind CSS 4, Express.js 4.21, Firebase Authentication, Cloud Firestore (Enterprise Edition), and the Google Gemini AI API</strong>. The public website showcases real Himachal/Kangra wedding photography, transparent medium-tier INR package cards, an interactive quote estimator, and a friction-free Smart Booking form that generates unique booking reference codes.
  </p>
  <p>
    Behind a permanent top-right three-line (hamburger) account menu supporting Google OAuth, Email/Password sign-up with automatic email verification, and a complete Forgot Password recovery flow, authenticated couples gain access to a private cloud Wedding Planner containing a live ceremony countdown (with no predefined forced date), rupee-by-rupee budget tracker, guest RSVP ledger, vendor balance manager, interactive seating chart, AI Decor &amp; Budget Studio, and a personal booking dashboard. Verified business administrators access a dedicated Admin Panel to approve bookings, record internal notes, and manage contact inquiries securely.
  </p>
  <h3 style="margin-top:20px;">Project Snapshot</h3>
  <table class="data-table">
    <thead>
      <tr><th style="width:32%;">Attribute</th><th>Project Detail</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Project Title</strong></td><td>Sanam Light Tent House — Wedding Planner &amp; Smart Booking</td></tr>
      <tr><td><strong>Business Location</strong></td><td>Village Jandpur, District Kangra, Himachal Pradesh — 176081</td></tr>
      <tr><td><strong>Academic Program</strong></td><td>MCA 3rd Semester (AI/ML), Sri Sai University, Palampur</td></tr>
      <tr><td><strong>Student &amp; Roll No.</strong></td><td>Itika · Roll No. 125012005</td></tr>
      <tr><td><strong>Project Guide</strong></td><td>Mr. Navneet Gupta</td></tr>
      <tr><td><strong>Application Type</strong></td><td>Full-Stack Responsive Web Application (SPA + REST API Proxy)</td></tr>
      <tr><td><strong>Database &amp; Security</strong></td><td>Cloud Firestore Enterprise + Eight-Pillar Security Rules + RBAC</td></tr>
      <tr><td><strong>Testing Coverage</strong></td><td>Black Box, White Box (12/12 automated unit tests) &amp; Grey Box Testing</td></tr>
    </tbody>
  </table>
  <div class="callout-box" style="margin-top:18px;">
    <strong>Note on Documentation Policy:</strong> In accordance with departmental guidelines, this project report contains zero pasted source code listings. All technical behavior is communicated through structured architecture diagrams, Data Flow Diagrams (DFDs), database dictionaries, test case matrices, and live application screenshots.
  </div>
`));

// PAGE 6: Placeholder for Index (filled after building all pages!)
const TOC_PAGE_INDEX = pages.length;
pages.push('__TOC_PLACEHOLDER__');

// PAGE 7: Chapter 1 - Overview
mark('1', 'Chapter 1: Introduction — Overview & Background');
pages.push(pageChrome(pages.length + 1, 'Chapter 1 · Introduction', `
  <div class="ch-head">
    <div class="kicker">CHAPTER 01</div>
    <h2>Introduction &amp; Project Overview</h2>
  </div>
  <h3>1.1 Background of the Domain</h3>
  <p>
    Weddings in Kangra Valley, Himachal Pradesh, are multi-day cultural celebrations combining traditional rituals such as Haldi, Mehndi, Shagun, Pheras, and Himachali Dham receptions. Unlike metro banquet halls, many hillside celebrations take place across private home courtyards, village grounds, tea estates, and open lawns requiring custom waterproof pandals, elevated lighting grids, marigold decor, and backup power generators.
  </p>
  <p>
    <strong>Sanam Light Tent House</strong>, located in Village Jandpur, District Kangra (HP 176081), provides end-to-end marquee construction, mandap decoration, illumination, and hospitality seating across Kangra, Palampur, Baijnath, Dharamshala, and Nagrota Bagwan. As customer expectations shifted toward digital transparency, families increasingly wanted to browse real local setups online, estimate realistic INR budgets from home, confirm dates seamlessly, and coordinate wedding checklists across relatives on mobile phones and laptops.
  </p>
  <h3>1.2 Purpose of the Web Platform</h3>
  <p>
    This project digitizes the complete customer-to-execution lifecycle of a regional wedding tent house while giving every registered couple a personal, cloud-synchronized planning workspace. Rather than replacing traditional warmth and phone consultations, the platform complements personal service (+91 70183 45078) with structured cost clarity, visual trust via authentic real photographs, and intelligent planning assistance.
  </p>
  <h3>1.3 Key Stakeholders</h3>
  <table class="data-table">
    <thead>
      <tr><th style="width:26%;">Stakeholder</th><th style="width:32%;">Primary Goals</th><th>System Access Level</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Public Visitors</strong></td><td>Browse real setups, compare INR packages, estimate costs, submit inquiries.</td><td>Unauthenticated public views + Smart Booking submission.</td></tr>
      <tr><td><strong>Registered Couples</strong></td><td>Plan wedding dates, budgets, guest RSVPs, vendor balances, seating, and AI ideas.</td><td>Verified account; strictly isolated private Firestore subcollections.</td></tr>
      <tr><td><strong>Business Admin</strong></td><td>Review incoming bookings, confirm or cancel orders, reply to contact messages.</td><td>Verified admin email / admin marker document (RBAC).</td></tr>
      <tr><td><strong>Crew / Supervisors</strong></td><td>Reference finalized setup requirements, guest counts, and venue notes.</td><td>Coordinated offline through Admin-reviewed booking sheets.</td></tr>
    </tbody>
  </table>
  <p style="margin-top:12px;">
    By uniting customer discovery, instant INR quotation, cloud authentication, AI-powered decoration concepts, and administrative workflow control under one cohesive design language, the platform serves both business growth and academic excellence in modern web engineering.
  </p>
`));

// PAGE 8: Chapter 1 - Problem Statement & Objectives
mark('1.2', 'Problem Statement, Objectives & Project Scope');
pages.push(pageChrome(pages.length + 1, 'Chapter 1 · Introduction', `
  <div class="ch-head-sm">
    <div class="kicker">CHAPTER 01 · CONTINUED</div>
    <h2>Problem Statement, Objectives &amp; Scope</h2>
  </div>
  <h3>1.4 Problem Statement</h3>
  <p>
    Prior to this platform, local tent house operations and family wedding planning faced five recurring operational bottlenecks:
  </p>
  <ul class="clean-list">
    <li><strong>Opaque Pricing:</strong> Families had to wait for physical site visits just to obtain ballpark costs for different guest counts and lighting add-ons.</li>
    <li><strong>Fragmented Photography:</strong> Prospective clients lacked a clean, categorized portfolio of real local setups (mandaps, gates, haldi courtyards, and marquee lawns).</li>
    <li><strong>Manual Planning Errors:</strong> Tracking vendor advances, meal counts (Veg, Non-Veg, Jain), and banquet table capacities in paper registers caused double-counting and budget overruns.</li>
    <li><strong>Weak Account Discoverability:</strong> Customers needed simple, unmistakable login, registration, email verification, password reset, and logout options accessible from both desktop and mobile screens.</li>
    <li><strong>Unstructured Booking Tracking:</strong> Submitted inquiries had no reference code, automated status tracking, or centralized admin review queue.</li>
  </ul>
  <h3>1.5 Measurable Project Objectives</h3>
  <table class="data-table">
    <thead>
      <tr><th style="width:10%;">Obj.</th><th style="width:36%;">Objective Title</th><th>Target Outcome Achieved</th></tr>
    </thead>
    <tbody>
      <tr><td>O1</td><td><strong>Authentic Portfolio Showcase</strong></td><td>Display 9 verified real photographs with category filters and modal preview.</td></tr>
      <tr><td>O2</td><td><strong>Instant INR Cost Estimator</strong></td><td>Compute base, per-guest, and add-on totals in real time across 4 tiers.</td></tr>
      <tr><td>O3</td><td><strong>Frictionless Smart Booking</strong></td><td>Generate unique booking reference codes (SLTH-XXXX) stored in Firestore.</td></tr>
      <tr><td>O4</td><td><strong>Secure Account &amp; Recovery</strong></td><td>Google OAuth, Email/Password signup, verification link, and Forgot Password.</td></tr>
      <tr><td>O5</td><td><strong>Private Cloud Wedding Planner</strong></td><td>Live countdown, budget ledger, guest RSVPs, vendors, and seating chart.</td></tr>
      <tr><td>O6</td><td><strong>AI Decor &amp; Budget Studio</strong></td><td>Server-side Gemini API generating tailored themes, budgets, and package fits.</td></tr>
      <tr><td>O7</td><td><strong>Role-Based Admin Panel</strong></td><td>Centralized booking approval and contact inquiry queue with strict RBAC.</td></tr>
      <tr><td>O8</td><td><strong>Cross-Device Responsiveness</strong></td><td>Clean desktop (1440px) and mobile (390px) reflow with zero overflow.</td></tr>
    </tbody>
  </table>
  <h3>1.6 Scope of the System</h3>
  <p>
    The project covers the complete browser-based front end, Express.js API proxy for AI requests, Firebase Authentication flows, Cloud Firestore persistence with hardened security rules, and automated unit + browser verification. Online payment gateway settlement and native mobile store binaries are intentionally outside current scope and documented under Future Enhancements.
  </p>
`));

// PAGE 9: Chapter 2 - Org Profile & Existing vs Proposed
mark('2', 'Chapter 2: Organization Profile & System Comparison');
pages.push(pageChrome(pages.length + 1, 'Chapter 2 · System Analysis', `
  <div class="ch-head">
    <div class="kicker">CHAPTER 02</div>
    <h2>Organization Profile &amp; Existing vs. Proposed System</h2>
  </div>
  <h3>2.1 Business Profile — Sanam Light Tent House</h3>
  <table class="data-table">
    <thead>
      <tr><th style="width:32%;">Parameter</th><th>Details</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Business Name</strong></td><td>Sanam Light Tent House</td></tr>
      <tr><td><strong>Registered Address</strong></td><td>Village Jandpur, District Kangra, Himachal Pradesh — 176081</td></tr>
      <tr><td><strong>Primary Contact Number</strong></td><td>+91 70183 45078 (Direct Booking &amp; Site Inspection Desk)</td></tr>
      <tr><td><strong>Working Hours</strong></td><td>Open Daily · 8:00 AM – 9:00 PM IST</td></tr>
      <tr><td><strong>Core Service Areas</strong></td><td>Kangra, Palampur, Baijnath, Dharamshala, Bir Billing &amp; Nagrota Bagwan</td></tr>
      <tr><td><strong>Core Offerings</strong></td><td>Waterproof marquees, carved four-pillar mandaps, fairy lighting, Haldi courtyards, banquet seating, DJ truss lighting &amp; silent generator backup</td></tr>
      <tr><td><strong>Pricing Structure</strong></td><td>4 Medium-Tier INR Packages (₹35,000 – ₹1,85,000 base) + 6 Optional Add-Ons</td></tr>
    </tbody>
  </table>
  <h3>2.2 Comparison: Existing Manual System vs. Proposed Web Platform</h3>
  <table class="data-table">
    <thead>
      <tr><th style="width:24%;">Operational Area</th><th style="width:37%;">Existing Manual System</th><th>Proposed Web Platform</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Cost Estimation</strong></td><td>Manual calculator or waiting for verbal quote on phone call.</td><td>Real-time interactive INR estimator with 25% advance calculation.</td></tr>
      <tr><td><strong>Portfolio Viewing</strong></td><td>Individual WhatsApp forwards; mixed image quality.</td><td>Categorized 9-photo web gallery with descriptions, palettes &amp; modal view.</td></tr>
      <tr><td><strong>Booking Process</strong></td><td>Paper diary entries prone to overwriting or missed dates.</td><td>Validated online Smart Booking generating unique tracking codes.</td></tr>
      <tr><td><strong>Wedding Date Control</strong></td><td>Handwritten calendars without live countdown tracking.</td><td>User-controlled ceremony date (blank until chosen) with live countdown.</td></tr>
      <tr><td><strong>Budget &amp; Vendors</strong></td><td>Separate notebooks across family members; no totals.</td><td>Cloud ledger tracking planned vs. actual spend, advances &amp; CSV export.</td></tr>
      <tr><td><strong>Guest &amp; Seating</strong></td><td>Sticky notes and manual counts; frequent overbooking of tables.</td><td>RSVP list with Veg/Non-Veg/Jain meals + capacity-checked seating chart.</td></tr>
      <tr><td><strong>Security &amp; Access</strong></td><td>Zero access control; physical papers accessible to anyone.</td><td>Firebase Auth, email verification, password reset &amp; Firestore security rules.</td></tr>
      <tr><td><strong>Admin Oversight</strong></td><td>Searching through call logs and registers for pending leads.</td><td>Dedicated Admin Panel with booking status &amp; inquiry queue tabs.</td></tr>
    </tbody>
  </table>
  <p style="margin-top:14px;">
    This comparison highlights clear operational efficiency gains, reducing quote turnaround time from hours or days to seconds while eliminating calculation mistakes for both the tent house crew and client families.
  </p>
`));

// PAGE 10: Chapter 3 - Feasibility Study
mark('3', 'Chapter 3: Feasibility Study');
pages.push(pageChrome(pages.length + 1, 'Chapter 3 · Feasibility', `
  <div class="ch-head">
    <div class="kicker">CHAPTER 03</div>
    <h2>Feasibility Study</h2>
  </div>
  <p>
    Before committing development effort, a structured four-dimensional feasibility assessment was conducted to confirm that the proposed platform is realistic within academic timelines, regional infrastructure, and budget constraints.
  </p>
  <h3>3.1 Technical Feasibility</h3>
  <p>
    The selected stack—<strong>React 19, Vite 8, TypeScript 7, Tailwind CSS 4, Express.js 4.21, Firebase Auth, Cloud Firestore Enterprise, and Google Gemini API</strong>—uses well-documented, actively maintained open standards. The development laptop (8 GB RAM, 256 GB SSD, Windows 10) comfortably executes compilation, linting, unit tests, and local previewing without needing expensive on-premise servers. Because Firestore and Firebase Auth are managed cloud services, uptime, TLS encryption, and scaling are handled natively.
  </p>
  <h3>3.2 Economic Feasibility</h3>
  <p>
    All development tools (Visual Studio Code, Node.js, Git, Chrome DevTools) are free and open-source. Firebase Enterprise provides a generous free daily Spark tier (50,000 read units, 40,000 write units, 50,000 real-time updates per day), which easily supports small-to-medium regional wedding businesses during launch. Consequently, the total upfront software licensing cost is <strong>₹0</strong>, making the solution highly cost-effective compared to custom enterprise ERP systems.
  </p>
  <h3>3.3 Operational Feasibility</h3>
  <p>
    The user interface deliberately minimizes jargon and uses familiar Indian wedding terminology (Haldi, Mehndi, Mandap, Dham, Shagun, INR lakh formatting). Prominent navigation labels, a persistent top-right 3-line account menu for Log In / Create Account / Log Out, inline form validation messages, and direct click-to-call buttons ensure comfortable adoption by both younger couples and older family members on smartphones.
  </p>
  <h3>3.4 Schedule Feasibility</h3>
  <table class="data-table">
    <thead>
      <tr><th style="width:14%;">Stage</th><th style="width:36%;">Milestone</th><th style="width:20%;">Duration</th><th>Status</th></tr>
    </thead>
    <tbody>
      <tr><td>Week 1–2</td><td>Domain study, requirements &amp; pricing survey</td><td>2 Weeks</td><td class="badge-ok">Completed</td></tr>
      <tr><td>Week 3–4</td><td>UI/UX wireframing, palette &amp; Firestore schema</td><td>2 Weeks</td><td class="badge-ok">Completed</td></tr>
      <tr><td>Week 5–7</td><td>Public site, Smart Booking &amp; Planner modules</td><td>3 Weeks</td><td class="badge-ok">Completed</td></tr>
      <tr><td>Week 8–9</td><td>Firebase Auth, email verification, AI Studio &amp; Admin</td><td>2 Weeks</td><td class="badge-ok">Completed</td></tr>
      <tr><td>Week 10</td><td>Testing (Black/White/Grey Box), fixes &amp; report</td><td>1 Week</td><td class="badge-ok">Completed</td></tr>
    </tbody>
  </table>
  <div class="callout-box" style="margin-top:16px;">
    <strong>Conclusion of Feasibility Study:</strong> All four pillars—technical, economic, operational, and schedule—evaluated positively, confirming that the Sanam Light Tent House platform is practical, affordable, and ready for deployment.
  </div>
`));

// PAGE 11: Chapter 4 - SDLC Page 1 (2 EXACT PAGES!)
mark('4', 'Chapter 4: Software Development Life Cycle (SDLC)');
pages.push(pageChrome(pages.length + 1, 'Chapter 4 · SDLC (1/2)', `
  <div class="ch-head">
    <div class="kicker">CHAPTER 04 · PAGE 1 OF 2</div>
    <h2>Software Development Life Cycle (SDLC)</h2>
  </div>
  <p>
    A <strong>Software Development Life Cycle (SDLC)</strong> is a structured framework defining the phases required to plan, design, build, test, deploy, and maintain a reliable software product. For this project, a <strong>Hybrid Iterative-Agile SDLC Model</strong> was adopted because requirements such as authentic local Kangra photographs, medium-tier INR package pricing, permanent 3-line account menus, and email verification evolved iteratively from guide reviews and real user testing.
  </p>
  ${svgSDLC}
  <h3>4.1 Phase 1 — Requirement Analysis &amp; Gathering</h3>
  <p>
    Functional and non-functional requirements were gathered through discussions with project guide <strong>Mr. Navneet Gupta</strong>, stakeholder needs of Sanam Light Tent House (Jandpur, Kangra), and review of typical Indian wedding planning workflows. Key outputs included the Software Requirements Specification (SRS), user roles matrix, medium-range INR package catalog, and explicit hardware/software/internet baselines.
  </p>
  <h3>4.2 Phase 2 — Feasibility Study &amp; Project Planning</h3>
  <p>
    This phase established the 10-week academic schedule, selected React + Vite + Express + Firebase as the low-cost cloud stack, evaluated security/quota limits on Firestore Enterprise Edition, and defined measurable acceptance criteria for every user journey—including responsive mobile layouts and password recovery workflows.
  </p>
  <h3>4.3 Phase 3 — System &amp; UI/UX Design</h3>
  <p>
    Detailed architectural blueprints were created before implementation: the Three-Tier architecture, Level-0 Context DFD, Level-1 Admin Module DFD, Level-1 Forgot Password DFD, and Cloud Firestore document hierarchy. Visually, an editorial royal maroon (<code>#5C1022</code>), champagne gold (<code>#B88A3B</code>), and warm ivory (<code>#FAF7F2</code>) palette paired with <em>Cormorant Garamond</em> headings and <em>Plus Jakarta Sans</em> body typography ensured cultural authenticity without clutter.
  </p>
`));

// PAGE 12: Chapter 4 - SDLC Page 2 (2 EXACT PAGES!)
pages.push(pageChrome(pages.length + 1, 'Chapter 4 · SDLC (2/2)', `
  <div class="ch-head-sm">
    <div class="kicker">CHAPTER 04 · PAGE 2 OF 2</div>
    <h2>SDLC Execution Phases &amp; Deliverables</h2>
  </div>
  <h3>4.4 Phase 4 — Implementation &amp; Modular Construction</h3>
  <p>
    Development proceeded in clean, decoupled vertical slices rather than monolithic files. Pure business calculations (INR formatting, countdown timer math, budget rollups, seating capacity rules, booking estimate totals, CSV export helpers, and authentication validators) were isolated into pure utility modules independent of UI rendering. Front-end views were organized into modular components for public pages, authentication, and each planner sub-section, while the Express.js server proxy securely mediated all Google Gemini AI calls without exposing API keys to the browser.
  </p>
  <h3>4.5 Phase 5 — Testing, Security Review &amp; Quality Assurance</h3>
  <p>
    Every milestone underwent multi-layer validation: <strong>White Box unit testing</strong> on pure utility functions (12/12 passing tests), <strong>Black Box functional testing</strong> across forms, filters, modal previews, estimator sliders, and authentication gates, and <strong>Grey Box integration testing</strong> validating Firestore rule enforcement, role isolation, and responsive Chromium captures at 1440×900 desktop and 390×844 mobile viewports. Defects found during testing—such as replacing broken original photos, removing automatic forced wedding dates, lowering prices to realistic Kangra Valley tiers, and surfacing the 3-line account menu—were corrected immediately and re-verified.
  </p>
  <h3>4.6 Phase 6 — Deployment, Configuration &amp; Maintenance</h3>
  <p>
    The production bundle is built via Vite into static assets served alongside the Express API server. Firebase Authentication domains, Email/Password provider settings, and Firestore security rules are configured through Firebase Console. Ongoing maintenance encompasses updating seasonal package prices, uploading new real Kangra wedding event photos, monitoring free-tier Firestore daily quota metrics, and periodically auditing security rules.
  </p>
  <h3>4.7 SDLC Phase Deliverables Summary</h3>
  <table class="data-table">
    <thead>
      <tr><th style="width:12%;">Phase</th><th style="width:28%;">Phase Name</th><th style="width:36%;">Primary Deliverables</th><th>Verification Gate</th></tr>
    </thead>
    <tbody>
      <tr><td>Phase 1</td><td>Requirement Analysis</td><td>SRS, Role Matrix, INR Catalog Spec</td><td>Guide Sign-Off</td></tr>
      <tr><td>Phase 2</td><td>Feasibility &amp; Planning</td><td>10-Week Schedule, Cloud Stack Selection</td><td>Risk Review</td></tr>
      <tr><td>Phase 3</td><td>System &amp; UI/UX Design</td><td>Architecture, DFDs, DB Schema, Palette</td><td>Design Walkthrough</td></tr>
      <tr><td>Phase 4</td><td>Implementation</td><td>SPA Views, Planner, Express AI Proxy</td><td>Type Check &amp; Build</td></tr>
      <tr><td>Phase 5</td><td>Testing &amp; QA</td><td>Test Matrix, 12 Unit Tests, Screenshots</td><td>Zero High Defects</td></tr>
      <tr><td>Phase 6</td><td>Deployment &amp; Care</td><td>Production Build, Rules &amp; User Manual</td><td>Live Smoke Test</td></tr>
    </tbody>
  </table>
  <div class="callout-box" style="margin-top:16px;">
    <strong>Why Hybrid Iterative-Agile Fit Best:</strong> Unlike rigid Waterfall, iterative cycles welcomed real feedback on pricing, genuine regional photography, top-right login/logout visibility, and ceremony date defaults—dramatically improving final usability.
  </div>
`));

// PAGE 13: Chapter 5 - Hardware Requirements
mark('5', 'Chapter 5: Hardware, Software & Internet Requirements');
pages.push(pageChrome(pages.length + 1, 'Chapter 5 · Requirements', `
  <div class="ch-head">
    <div class="kicker">CHAPTER 05</div>
    <h2>System Requirements Specification</h2>
  </div>
  <h3>5.1 Development Hardware Specifications (Exact System Used)</h3>
  <p>
    The following exact workstation configuration and peripherals were used to design, develop, compile, test, and document the Sanam Light Tent House web platform:
  </p>
  <table class="data-table">
    <thead>
      <tr><th style="width:30%;">Component</th><th style="width:42%;">Exact Specification</th><th>Purpose / Role</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Processor (CPU)</strong></td><td>Intel Core i5 (10th Gen, 2.4 GHz Base / 4 Cores)</td><td>TypeScript compilation, Node.js runtime, browser testing.</td></tr>
      <tr><td><strong>System Memory (RAM)</strong></td><td><strong>8 GB DDR4 RAM</strong> (2666 MHz)</td><td>Smooth multitasking: VS Code, Vite, Chrome, Firebase Console.</td></tr>
      <tr><td><strong>Primary Storage (SSD)</strong></td><td><strong>256 GB NVMe M.2 SSD</strong></td><td>Fast OS boot, project files, image assets &amp; build cache.</td></tr>
      <tr><td><strong>Display Monitor</strong></td><td>15.6-inch Full HD LED (1920 × 1080 px)</td><td>Accurate desktop UI layout &amp; typography verification.</td></tr>
      <tr><td><strong>Keyboard</strong></td><td><strong>1 Keyboard</strong> (Standard 104-key QWERTY, USB / Built-in)</td><td>Coding, documentation, test input &amp; keyboard shortcuts.</td></tr>
      <tr><td><strong>Mouse / Pointing Device</strong></td><td><strong>1 Mouse</strong> (Optical USB / Wireless, 1000 DPI)</td><td>UI interaction, seating chart drag-and-drop &amp; design review.</td></tr>
      <tr><td><strong>Power Supply / Backup</strong></td><td>1 Laptop AC Adapter (65 W) + Built-in Li-Ion Battery</td><td>Uninterrupted local work during regional power cuts.</td></tr>
      <tr><td><strong>Network Adapter</strong></td><td>Wi-Fi 5 (802.11ac) / Gigabit Ethernet Port</td><td>Cloud Firestore sync, Firebase Auth &amp; package installation.</td></tr>
    </tbody>
  </table>
  <h3>5.2 Minimum Client / End-User Hardware Requirements</h3>
  <table class="data-table">
    <thead>
      <tr><th style="width:28%;">Device Category</th><th style="width:36%;">Minimum Specification</th><th>Recommended Specification</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Desktop / Laptop</strong></td><td>Dual-Core CPU, 4 GB RAM, 128 GB HDD/SSD, 1 Keyboard, 1 Mouse</td><td>Quad-Core CPU, 8 GB RAM, 256 GB SSD, FHD Display</td></tr>
      <tr><td><strong>Smartphone / Tablet</strong></td><td>Android 10+ or iOS 15+, 3 GB RAM, 360px+ screen width</td><td>Android 12+ or iOS 16+, 4–6 GB RAM, 6&quot;+ display</td></tr>
    </tbody>
  </table>
  <h3>5.3 Printing &amp; Documentation Hardware (Report Output)</h3>
  <table class="data-table">
    <thead>
      <tr><th style="width:32%;">Peripheral</th><th style="width:38%;">Specification</th><th>Usage</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Printer</strong></td><td>1 Laser/Inkjet Printer (A4, 600 DPI, Color/B&amp;W)</td><td>Printing final project report file with diagrams &amp; screenshots.</td></tr>
      <tr><td><strong>Paper Standard</strong></td><td>A4 Size (210 mm × 297 mm), 75–80 GSM Bond</td><td>Standard Sri Sai University spiral/hard-bound submission.</td></tr>
    </tbody>
  </table>
`));

// PAGE 14: Chapter 5 - Software & Internet Requirements
pages.push(pageChrome(pages.length + 1, 'Chapter 5 · Requirements', `
  <div class="ch-head-sm">
    <div class="kicker">CHAPTER 05 · CONTINUED</div>
    <h2>Software Specifications &amp; Internet Requirements</h2>
  </div>
  <h3>5.4 Exact Software Specifications (Verified Project Versions)</h3>
  <table class="data-table compact">
    <thead>
      <tr><th style="width:30%;">Software / Library</th><th style="width:24%;">Exact Version</th><th>Purpose in Project</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Operating System</strong></td><td>Windows 10 (64-bit, Version 22H2)</td><td>Primary development &amp; documentation workstation OS.</td></tr>
      <tr><td><strong>Web Browser</strong></td><td>Google Chrome 131+ / MS Edge 131+</td><td>Testing, DevTools inspection &amp; client access.</td></tr>
      <tr><td><strong>Code Editor (IDE)</strong></td><td>Visual Studio Code 1.95+</td><td>TypeScript editing, debugging &amp; terminal workflows.</td></tr>
      <tr><td><strong>JavaScript Runtime</strong></td><td>Node.js v22.24.0 LTS (npm 10.9.9)</td><td>Server runtime, unit tests &amp; dependency management.</td></tr>
      <tr><td><strong>UI Framework</strong></td><td>React 19.0.1 &amp; React DOM 19.0.1</td><td>Component-based Single Page Application rendering.</td></tr>
      <tr><td><strong>Build Tool / Bundler</strong></td><td>Vite 8.3.0 &amp; esbuild 0.25.0</td><td>Fast builds &amp; static asset bundling.</td></tr>
      <tr><td><strong>Programming Language</strong></td><td>TypeScript 7.0.2 (tsx 4.21.0)</td><td>Static type safety across frontend, tests &amp; server.</td></tr>
      <tr><td><strong>CSS Framework</strong></td><td>Tailwind CSS 4.3.3 (@tailwindcss/vite)</td><td>Responsive editorial layout &amp; utility styling.</td></tr>
      <tr><td><strong>Backend Web Server</strong></td><td>Express.js 4.21.2 (dotenv 17.2.3)</td><td>REST API proxy routes &amp; production static serving.</td></tr>
      <tr><td><strong>Cloud Platform SDK</strong></td><td>Firebase JS SDK 13.5.1</td><td>Firebase Authentication &amp; Cloud Firestore integration.</td></tr>
      <tr><td><strong>Database Engine</strong></td><td>Cloud Firestore (Enterprise Edition)</td><td>Managed NoSQL cloud database with security rules.</td></tr>
      <tr><td><strong>AI SDK Integration</strong></td><td>@google/genai 2.4.0</td><td>Server-side Gemini API for Decor, Budget &amp; Package AI.</td></tr>
      <tr><td><strong>Icon Library</strong></td><td>lucide-react 0.546.0</td><td>Accessible crisp SVG UI icons (menu, logout, calendar).</td></tr>
      <tr><td><strong>Version Control</strong></td><td>Git 2.47+ (GitHub Repository)</td><td>Source history tracking &amp; deployment backup.</td></tr>
    </tbody>
  </table>
  <h3>5.5 Internet Connectivity Requirements (Exact Minimum Speed)</h3>
  <table class="data-table">
    <thead>
      <tr><th style="width:28%;">Parameter</th><th style="width:36%;">Minimum Required</th><th>Recommended Specification</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Connection Type</strong></td><td><strong>4G / 5G Mobile Broadband or Cable/DSL</strong></td><td>FTTH Fiber Broadband (Wi-Fi 5 / Ethernet)</td></tr>
      <tr><td><strong>Download Speed</strong></td><td><strong>20 Mbps minimum</strong></td><td>50 – 120 Mbps for rapid asset &amp; SDK loads</td></tr>
      <tr><td><strong>Upload Speed</strong></td><td><strong>5 Mbps minimum</strong></td><td>20 Mbps+ for cloud deployments &amp; photo uploads</td></tr>
      <tr><td><strong>Network Latency (Ping)</strong></td><td>&lt; 100 ms to regional Google Cloud POP</td><td>&lt; 50 ms for instant Firestore sync &amp; AI replies</td></tr>
      <tr><td><strong>Protocol / Security</strong></td><td>HTTPS / TLS 1.3 (Port 443)</td><td>HTTPS / TLS 1.3 with DNS-over-HTTPS</td></tr>
    </tbody>
  </table>
  <p style="font-size:9.3pt;color:#665156;margin-top:8px;">
    <em>Note:</em> A stable minimum 20 Mbps 4G/5G or broadband connection is required for real-time Cloud Firestore reads/writes, Firebase Authentication popup/email flows, and server-side Gemini AI response generation.
  </p>
`));

// PAGE 15: Chapter 6 - Architecture
mark('6', 'Chapter 6: System Architecture & Module Description');
pages.push(pageChrome(pages.length + 1, 'Chapter 6 · Architecture', `
  <div class="ch-head">
    <div class="kicker">CHAPTER 06</div>
    <h2>System Architecture &amp; Module Description</h2>
  </div>
  <h3>6.1 Three-Tier Cloud Architecture</h3>
  <p>
    The application follows a decoupled <strong>Three-Tier Cloud Web Architecture</strong> separating the user-facing Single Page Application (Presentation Tier), server-side validation and AI proxy logic (Application Tier), and managed cloud storage/identity services (Cloud &amp; Data Tier). This separation protects private credentials, simplifies testing, and keeps the front end fast on mobile broadband.
  </p>
  ${svgArch}
  <h3>6.2 Communication &amp; Request Flow</h3>
  <ul class="clean-list">
    <li><strong>Static &amp; SPA Delivery:</strong> Built assets and real event images are served directly over HTTP/HTTPS by Express.js with clean client-side route transitions—zero full-page reloads when navigating between Gallery, Packages, Booking, Auth, and Planner views.</li>
    <li><strong>Direct Cloud Sync (Authenticated Data):</strong> Client components read and write Wedding Planner documents directly to Cloud Firestore Enterprise via the Firebase SDK, guarded strictly by server-enforced Firestore Security Rules and owner UID checks.</li>
    <li><strong>Protected AI Proxy Route:</strong> All AI prompts (Decor Theme Designer, Budget Predictor, Package Recommender) flow exclusively through the Express.js backend endpoints so private Gemini API credentials are never sent to the browser or visible in developer tools.</li>
    <li><strong>Email &amp; Identity Services:</strong> Firebase Authentication executes Google OAuth popups, Email/Password account creation, email verification dispatches, and Forgot Password reset emails directly over TLS.</li>
  </ul>
`));

// PAGE 16: Chapter 6 - Public Modules
pages.push(pageChrome(pages.length + 1, 'Chapter 6 · Modules', `
  <div class="ch-head-sm">
    <div class="kicker">CHAPTER 06 · CONTINUED</div>
    <h2>Public Website &amp; Customer-Facing Modules</h2>
  </div>
  <p>
    Every public page is accessible without logging in, ensuring prospective families in Kangra Valley can explore real setups, verify transparent medium-tier INR rates, and request a booking immediately.
  </p>
  <table class="data-table">
    <thead>
      <tr><th style="width:24%;">Module Name</th><th style="width:22%;">Primary Route</th><th>Core Capabilities &amp; User Value</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Header &amp; 3-Line Menu</strong></td><td>Global (All Pages)</td><td>Persistent sticky bar with primary links plus an always-visible top-right 3-line (hamburger) menu containing Log In, Create Account, verification badge, and Log Out on both desktop and mobile.</td></tr>
      <tr><td><strong>Home &amp; Hero Showcase</strong></td><td>Home View</td><td>Real Kangra wedding pandal hero photo with interactive lighting mood preview toggle, key trust metrics (450+ celebrations, 1,200 max seating), marquee ticker, and Bento capability overview.</td></tr>
      <tr><td><strong>Interactive INR Estimator</strong></td><td>Home Section</td><td>Live slider (80–1,000 guests), 4 package tiers, and toggleable add-ons computing base, per-guest, total INR quote, and 25% suggested advance. Prefills directly into Smart Booking.</td></tr>
      <tr><td><strong>Setup Portfolio (Gallery)</strong></td><td>Gallery View</td><td>9 authentic real photographs (7 original Himachal/Kangra event photos + 2 open-licensed real Wikimedia Commons photos for Haldi &amp; Bajantris), filterable by category with full lightbox modal preview.</td></tr>
      <tr><td><strong>Packages &amp; Pricing</strong></td><td>Packages View</td><td>Detailed comparison matrix for Silver Shagun (₹35,000), Gold Kangra Heritage (₹65,000), Royal Dhauladhar Grand (₹1,15,000), and Palace Exclusive Suite (₹1,85,000) plus 6 optional add-ons.</td></tr>
      <tr><td><strong>Smart Booking Form</strong></td><td>Book View</td><td>Step-by-step form with mobile validation, blank user-chosen Event Date (never forced), package &amp; add-on pickers, live quote panel, and unique confirmation code (e.g., SLTH-8F2K).</td></tr>
      <tr><td><strong>About, Contact &amp; Legal</strong></td><td>Info Views</td><td>Business heritage story, Jandpur village gate photo, direct call link, daily hours, Firestore-backed Contact Inquiry form, Terms &amp; Conditions, and Privacy Policy.</td></tr>
    </tbody>
  </table>
  <div class="callout-box" style="margin-top:16px;">
    <strong>Media Integrity Update:</strong> Following user review, all placeholder AI-generated gallery photos were removed in favor of real, watermark-free Himachal/Kangra and traditional ceremony photography with custom focal framing so faces and floral details remain crisp across all cards.
  </div>
`));

// PAGE 17: Chapter 6 - Planner, AI & Admin Modules
pages.push(pageChrome(pages.length + 1, 'Chapter 6 · Modules', `
  <div class="ch-head-sm">
    <div class="kicker">CHAPTER 06 · CONTINUED</div>
    <h2>Authenticated Planner, AI Studio &amp; Admin Modules</h2>
  </div>
  <p>
    Signing in with a verified Google account or verified Email/Password account unlocks the private multi-section Wedding Planner shell, featuring a left navigation drawer, sticky breadcrumb header, and top-right 3-line account/logout menu.
  </p>
  <table class="data-table">
    <thead>
      <tr><th style="width:23%;">Planner Module</th><th style="width:22%;">Primary Action</th><th>Functional Description</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Overview &amp; Countdown</strong></td><td>Wedding Setup</td><td>Displays partner names, venue town, KPI rollups, and live Days/Hours/Mins/Secs countdown. New accounts start with <strong>no predefined ceremony date</strong> (shows <code>--</code> until set) with a Clear button to reset anytime.</td></tr>
      <tr><td><strong>Budget Tracker</strong></td><td>INR Expense Ledger</td><td>Track planned vs. actual spend across 9 wedding categories (Tent, Lighting, Mandap, Catering, etc.), status chips (Planned, Advance Paid, Settled), overspend alerts, starter template seeding, and CSV export.</td></tr>
      <tr><td><strong>Guests &amp; RSVPs</strong></td><td>Guest Management</td><td>Store family names, party size, Bride/Groom/Mutual side, phone, RSVP status (Confirmed, Pending, Declined), meal preference (Veg, Non-Veg, Jain), and assigned seating table.</td></tr>
      <tr><td><strong>Vendors Manager</strong></td><td>Advance &amp; Balance</td><td>Track tent, catering, photo, mehndi, DJ, pandit, florist, and transport vendors with quoted amounts, advance paid, auto-calculated remaining balance, and status tracking.</td></tr>
      <tr><td><strong>Seating Chart</strong></td><td>Floor Plan Layout</td><td>Visual drag-and-drop canvas for Round Tables, Banquet Rectangles, and Mandap Stage with automatic seat-capacity validation blocking over-assignment.</td></tr>
      <tr><td><strong>AI Wedding Studio</strong></td><td>Gemini Planning</td><td>Three intelligent tools: (1) Decoration Concept Designer, (2) INR Budget Allocation Predictor (one-click import into Budget Tracker), and (3) Smart Package Recommender.</td></tr>
      <tr><td><strong>My Bookings</strong></td><td>Order History</td><td>Displays all Smart Booking requests linked to the signed-in user with reference code, status badge, quote total, and cancellation capability for Pending requests.</td></tr>
      <tr><td><strong>Admin Panel (RBAC)</strong></td><td>Business Ops</td><td>Visible strictly to verified admin accounts. Lists all customer bookings and public contact inquiries with status updates (Pending, Confirmed, Completed, Cancelled; New, Replied, Closed) and internal notes.</td></tr>
    </tbody>
  </table>
`));

// PAGE 18: Chapter 7 - Context Level DFD
mark('7', 'Chapter 7: Data Flow Diagrams (DFDs) — Level-0, Admin & Forgot Password');
pages.push(pageChrome(pages.length + 1, 'Chapter 7 · DFDs (Level-0)', `
  <div class="ch-head">
    <div class="kicker">CHAPTER 07 · DATA FLOW DIAGRAMS</div>
    <h2>Data Flow Diagrams (DFDs)</h2>
  </div>
  <p>
    A <strong>Data Flow Diagram (DFD)</strong> visually maps how information enters a system, gets transformed by business processes, is stored in databases, and flows outward to external users or services. Standard Yourdon/DeMarco notation is used across the three diagrams in this chapter.
  </p>
  <h3>7.1 Standard DFD Symbol Notation</h3>
  <table class="data-table compact">
    <thead>
      <tr><th style="width:22%;">Symbol Shape</th><th style="width:24%;">DFD Element</th><th>Meaning in Diagrams</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Rectangle</strong></td><td>External Entity</td><td>Source or destination of data outside system boundary (e.g., Customer, Admin, User Email).</td></tr>
      <tr><td><strong>Circle / Rounded Box</strong></td><td>Process (1.0, 2.0...)</td><td>Transformation or action operating on incoming data (e.g., Validate Email, Update Status).</td></tr>
      <tr><td><strong>Open-Ended Box</strong></td><td>Data Store (D1, D2...)</td><td>Persistent storage repository (e.g., Cloud Firestore collections, Firebase Auth store).</td></tr>
      <tr><td><strong>Labeled Arrow</strong></td><td>Data Flow</td><td>Directional packet of information moving between entities, processes, and stores.</td></tr>
    </tbody>
  </table>
  <h3 style="margin-top:14px;">7.2 Context-Level (Level-0) DFD</h3>
  ${svgDFD0}
  <p style="font-size:9.3pt;color:#665156;">
    At Level-0, the entire Sanam Light Tent House application is represented as a single core process (<strong>0.0</strong>) mediating between Public Visitors, Registered Couples, the Business Administrator, and Cloud Services (Firebase &amp; Google Gemini AI).
  </p>
`));

// PAGE 19: Chapter 7 - Admin Module DFD (REQUIRED #1!)
pages.push(pageChrome(pages.length + 1, 'Chapter 7 · Admin Module DFD', `
  <div class="ch-head-sm">
    <div class="kicker">CHAPTER 07 · REQUIRED DFD 1 OF 2</div>
    <h2>Level-1 DFD — Admin Module</h2>
  </div>
  <p>
    The <strong>Admin Module DFD</strong> decomposes administrative workflows into four security-gated processes. Every read or write against customer bookings, contact inquiries, and dashboard metrics first passes through Process <strong>1.0 (Verify Admin Identity &amp; Role Gate)</strong> backed by Firebase verified email claims and the protected <code>admins</code> collection.
  </p>
  ${svgDFDAdmin}
  <h3>7.3 Admin Module Process Specification Table</h3>
  <table class="data-table compact">
    <thead>
      <tr><th style="width:10%;">ID</th><th style="width:26%;">Process Name</th><th style="width:28%;">Inputs</th><th>Outputs &amp; Data Stores</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>1.0</strong></td><td>Verify Admin Identity</td><td>Auth ID token, verified email claim, admin UID lookup.</td><td>Authorized access flag verified against <strong>D1 (admins)</strong>.</td></tr>
      <tr><td><strong>2.0</strong></td><td>Manage Customer Bookings</td><td>Admin status choice (Confirmed / Completed / Cancelled) + notes.</td><td>Updates <strong>D2 (bookings)</strong>; returns updated booking table.</td></tr>
      <tr><td><strong>3.0</strong></td><td>Review Contact Inquiries</td><td>Admin reply/close action for visitor messages.</td><td>Updates <strong>D3 (inquiries)</strong>; returns refreshed queue list.</td></tr>
      <tr><td><strong>4.0</strong></td><td>Compute Revenue &amp; KPIs</td><td>Booking records from D2 &amp; profile counts from <strong>D4 (users)</strong>.</td><td>Total confirmed bookings, pending queue &amp; INR summary.</td></tr>
    </tbody>
  </table>
`));

// PAGE 20: Chapter 7 - Forgot Password Flow DFD (REQUIRED #2!)
pages.push(pageChrome(pages.length + 1, 'Chapter 7 · Forgot Password DFD', `
  <div class="ch-head-sm">
    <div class="kicker">CHAPTER 07 · REQUIRED DFD 2 OF 2</div>
    <h2>Level-1 DFD — Forgot Password Flow</h2>
  </div>
  <p>
    The <strong>Forgot Password Flow DFD</strong> traces the complete self-service password recovery journey built into the live application&rsquo;s <strong>Log In</strong> screen via the <em>&ldquo;Forgot password?&rdquo;</em> action and Firebase Authentication&rsquo;s out-of-band (OOB) reset service. At no point does the web app read, store, or transmit plaintext passwords.
  </p>
  ${svgDFDForgot}
  <h3>7.4 Forgot Password Process Specification Table</h3>
  <table class="data-table compact">
    <thead>
      <tr><th style="width:10%;">ID</th><th style="width:26%;">Process Name</th><th style="width:28%;">Inputs</th><th>Outputs &amp; Error Handling</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>1.0</strong></td><td>Receive &amp; Validate Email</td><td>Email entered on Forgot Password screen.</td><td>Blocks empty/malformed addresses locally; passes valid email to 2.0.</td></tr>
      <tr><td><strong>2.0</strong></td><td>Generate Reset Token</td><td>Validated email matched against <strong>D1 (Firebase Auth)</strong>.</td><td>Creates signed, time-limited one-time OOB reset code.</td></tr>
      <tr><td><strong>3.0</strong></td><td>Dispatch Reset Link</td><td>Signed reset URL + English template configuration.</td><td>Sends email from Firebase sender to User Inbox (note: check Spam/Junk).</td></tr>
      <tr><td><strong>4.0</strong></td><td>Verify &amp; Reset Password</td><td>User clicks link + submits new password (&ge;6 chars).</td><td>Updates password hash in <strong>D1</strong>; redirects cleanly to Log In view.</td></tr>
    </tbody>
  </table>
  <div class="callout-box" style="margin-top:8px;font-size:8.8pt;">
    <strong>Security Note:</strong> Reset links expire automatically after a short window and can only be used once. If the sender email is throttled or domains are unconfigured, the app surfaces the exact Firebase error message cleanly.
  </div>
`));

// PAGE 21: Chapter 8 - Database Design Overview
mark('8', 'Chapter 8: Database Design & Data Dictionary');
pages.push(pageChrome(pages.length + 1, 'Chapter 8 · Database Design', `
  <div class="ch-head">
    <div class="kicker">CHAPTER 08</div>
    <h2>Database Design (Cloud Firestore NoSQL)</h2>
  </div>
  <p>
    The application persists data in <strong>Google Cloud Firestore (Enterprise Edition)</strong> under database instance <code>ai-studio-64fd2f4a-e7d5-428d-a1f9-c73e3a82363b</code> (project <code>giga-genre-mtpdm</code>). Unlike rigid relational tables requiring complex joins for every dashboard render, Firestore&rsquo;s hierarchical document-and-subcollection model provides strict per-user data isolation, predictable query costs, automatic TLS encryption, and real-time readiness.
  </p>
  <h3>8.1 Collection Hierarchy &amp; Relationships</h3>
  ${svgERD}
  <h3>8.2 Architectural Rationale for Subcollections</h3>
  <ul class="clean-list">
    <li><strong>Strict Privacy &amp; Multi-Tenancy:</strong> Placing <code>expenses</code>, <code>guests</code>, <code>vendors</code>, <code>tables</code>, and <code>savedIdeas</code> underneath <code>users/{userId}/</code> guarantees that Firestore Security Rules isolate each couple&rsquo;s planning workspace by path ownership.</li>
    <li><strong>Compact Frequently-Updated Documents:</strong> Storing growing lists (guests, expenses, vendor items) as individual documents rather than oversized arrays avoids Firestore&rsquo;s 1 MB document ceiling and reduces read/write quota consumption.</li>
    <li><strong>Top-Level Public Submission Queues:</strong> <code>bookings</code> and <code>inquiries</code> live at the root so unauthenticated public visitors can submit requests with server-enforced <code>Pending</code>/<code>New</code> initial statuses, while reads and status changes remain restricted to owners and verified admins.</li>
    <li><strong>Timestamp Integrity:</strong> Every created and updated document writes server-generated timestamps enforced verbatim by security rules so client clocks cannot forge audit dates.</li>
  </ul>
`));

// PAGE 22: Chapter 8 - Data Dictionary Part 1
pages.push(pageChrome(pages.length + 1, 'Chapter 8 · Data Dictionary (1/2)', `
  <div class="ch-head-sm">
    <div class="kicker">CHAPTER 08 · DATA DICTIONARY</div>
    <h2>Collection Schemas — Users, Expenses, Guests &amp; Vendors</h2>
  </div>
  <h3>Table 8.1: <code>users / {userId}</code> (Customer Wedding Profile)</h3>
  <table class="data-table compact">
    <thead><tr><th style="width:24%;">Field Name</th><th style="width:16%;">Type</th><th style="width:22%;">Constraints</th><th>Description</th></tr></thead>
    <tbody>
      <tr><td>uid</td><td>String</td><td>Equals Auth UID</td><td>Immutable unique account identifier.</td></tr>
      <tr><td>displayName</td><td>String</td><td>1 – 100 chars</td><td>Full name shown in header &amp; planner greeting.</td></tr>
      <tr><td>email</td><td>String</td><td>3 – 160 chars</td><td>Registered Google or verified email address.</td></tr>
      <tr><td>partnerOne / Two</td><td>String</td><td>Optional, &le;80 chars</td><td>Bride &amp; Groom names for countdown banner.</td></tr>
      <tr><td>weddingDate</td><td>String</td><td>Optional, &le;32 chars</td><td>User-selected ceremony date (blank by default).</td></tr>
      <tr><td>venueTown</td><td>String</td><td>Optional, &le;120 chars</td><td>Primary celebration town (e.g., Palampur, HP).</td></tr>
      <tr><td>totalBudgetInr</td><td>Number</td><td>0 – 500,000,000</td><td>Overall target wedding budget in INR.</td></tr>
      <tr><td>expectedGuests</td><td>Number</td><td>0 – 10,000</td><td>Planned guest count prefilled into AI Studio.</td></tr>
      <tr><td>createdAt / updatedAt</td><td>Timestamp</td><td>Server time</td><td>Audit timestamps enforced by security rules.</td></tr>
    </tbody>
  </table>
  <h3>Table 8.2: <code>users / {userId} / expenses / {expenseId}</code></h3>
  <table class="data-table compact">
    <thead><tr><th style="width:24%;">Field Name</th><th style="width:16%;">Type</th><th style="width:22%;">Constraints</th><th>Description</th></tr></thead>
    <tbody>
      <tr><td>ownerId</td><td>String</td><td>Equals userId</td><td>Ownership check for list queries.</td></tr>
      <tr><td>title</td><td>String</td><td>1 – 120 chars</td><td>Expense item label (e.g., Fairy Lighting).</td></tr>
      <tr><td>category</td><td>Enum String</td><td>9 fixed categories</td><td>Tent, Lighting, Mandap, Catering, Photo, etc.</td></tr>
      <tr><td>plannedInr / actualInr</td><td>Number</td><td>0 – 200,000,000</td><td>Budgeted vs. actual rupee expenditure.</td></tr>
      <tr><td>status</td><td>Enum String</td><td>3 fixed values</td><td>Planned | Advance Paid | Settled.</td></tr>
    </tbody>
  </table>
  <h3>Table 8.3: <code>users / {userId} / guests</code> &amp; <code>vendors</code> (Key Fields)</h3>
  <table class="data-table compact">
    <thead><tr><th style="width:22%;">Collection</th><th style="width:32%;">Core Fields</th><th>Key Validation Rules</th></tr></thead>
    <tbody>
      <tr><td><strong>guests</strong></td><td>name, side, phone, rsvp, meal, partySize, tableId, notes</td><td>side: Bride/Groom/Mutual; meal: Veg/Non-Veg/Jain; partySize: 1–20.</td></tr>
      <tr><td><strong>vendors</strong></td><td>businessName, category, contactPerson, phone, quotedInr, advanceInr, status</td><td>8 vendor categories; status: Shortlisted/Contacted/Booked/Paid.</td></tr>
    </tbody>
  </table>
`));

// PAGE 23: Chapter 8 - Data Dictionary Part 2 + Pricing Catalog
pages.push(pageChrome(pages.length + 1, 'Chapter 8 · Data Dictionary (2/2)', `
  <div class="ch-head-sm">
    <div class="kicker">CHAPTER 08 · DATA DICTIONARY</div>
    <h2>Tables, AI Ideas, Bookings, Inquiries &amp; Package Catalog</h2>
  </div>
  <h3>Table 8.4: Remaining Firestore Collections</h3>
  <table class="data-table compact">
    <thead><tr><th style="width:20%;">Collection</th><th style="width:34%;">Primary Fields</th><th>Access &amp; Rule Summary</th></tr></thead>
    <tbody>
      <tr><td><strong>tables</strong></td><td>ownerId, label, shape, capacity, x, y</td><td>Round/Rectangle/Stage; capacity 2–30; canvas bounds checked.</td></tr>
      <tr><td><strong>savedIdeas</strong></td><td>ownerId, ideaType, title, summary, estimatedInr, paletteHex</td><td>Immutable AI board saves (Decoration / Budget / Package).</td></tr>
      <tr><td><strong>bookings</strong></td><td>referenceCode, userId, customerName, phone, eventType, eventDate, venue, guestCount, packageId, addOnIds, estimatedInr, status, adminNotes</td><td>Public create only as Pending; owner reads/cancels own Pending; admin manages all.</td></tr>
      <tr><td><strong>inquiries</strong></td><td>name, phone, email, subject, message, status, createdAt</td><td>Public create only as New; only verified admin can read or update.</td></tr>
      <tr><td><strong>admins</strong></td><td>Document ID = Admin Firebase UID</td><td>Read by owner/admin; client writes completely forbidden.</td></tr>
    </tbody>
  </table>
  <h3>Table 8.5: Medium-Tier INR Wedding Package Catalog (Configured)</h3>
  <table class="data-table compact">
    <thead><tr><th style="width:28%;">Package Name</th><th style="width:17%;">Base Price</th><th style="width:17%;">Per Guest</th><th style="width:18%;">Guest Range</th><th>Ideal Ceremony</th></tr></thead>
    <tbody>
      <tr><td><strong>Silver Shagun</strong></td><td>₹35,000</td><td>+ ₹90</td><td>100 – 250</td><td>Courtyard / Shagun</td></tr>
      <tr><td><strong>Gold Kangra Heritage</strong></td><td>₹65,000</td><td>+ ₹130</td><td>200 – 450</td><td>Traditional Wedding</td></tr>
      <tr><td><strong>Royal Dhauladhar Grand</strong></td><td>₹1,15,000</td><td>+ ₹175</td><td>300 – 700</td><td>Outdoor Lawn Events</td></tr>
      <tr><td><strong>Palace Exclusive Suite</strong></td><td>₹1,85,000</td><td>+ ₹240</td><td>400 – 1,200</td><td>Multi-Day Production</td></tr>
    </tbody>
  </table>
  <h3>Table 8.6: Optional Add-On Installations</h3>
  <table class="data-table compact">
    <thead><tr><th style="width:42%;">Add-On Installation</th><th style="width:18%;">Flat Price</th><th>Summary</th></tr></thead>
    <tbody>
      <tr><td>Fresh Floral Entrance Tunnel</td><td>₹12,000</td><td>20-ft rose &amp; jasmine walkway with brass bells.</td></tr>
      <tr><td>Full-Lawn Fairy Light Canopy</td><td>₹15,000</td><td>Crisscrossed warm-white overhead lawn lights.</td></tr>
      <tr><td>Marigold Haldi &amp; Mehndi Courtyard</td><td>₹14,000</td><td>Saffron marigold curtains, rugs, bolsters &amp; urlis.</td></tr>
      <tr><td>DJ Console &amp; Truss Lighting</td><td>₹10,000</td><td>Moving heads, wash pars &amp; dual-sub sound.</td></tr>
      <tr><td>Silent Generator Backup (24 hrs)</td><td>₹8,000</td><td>Noise-shielded DG set + licensed electrician.</td></tr>
      <tr><td>Royal Velvet VIP Family Lounge</td><td>₹11,000</td><td>Plush maroon seating &amp; brass urns for elders.</td></tr>
    </tbody>
  </table>
`));

// PAGE 24: Chapter 9 - Security & Authentication
mark('9', 'Chapter 9: Security, Authentication & Privacy Design');
pages.push(pageChrome(pages.length + 1, 'Chapter 9 · Security & Auth', `
  <div class="ch-head">
    <div class="kicker">CHAPTER 09</div>
    <h2>Security, Authentication &amp; Privacy Design</h2>
  </div>
  <h3>9.1 Authentication Methods &amp; Account Discoverability</h3>
  <p>
    Authentication is powered by <strong>Firebase Authentication</strong> with clear, unmistakable access from a permanent top-right three-line (<code>&#9776;</code>) account menu across every public page and inside the Wedding Planner header:
  </p>
  <ul class="clean-list">
    <li><strong>Continue with Google (OAuth Popup):</strong> One-click popup sign-in verifying email ownership automatically via Google identity tokens. Popup mode ensures iframe compatibility without redirect URI mismatches.</li>
    <li><strong>Email &amp; Password Registration:</strong> Collects Full Name, Email, Password (&ge;6 chars), and Confirm Password with strict validation. Immediately dispatches a Firebase verification email and holds unverified password accounts on a dedicated <em>Verify your email</em> gate with resend cooldown (30s) and manual status refresh.</li>
    <li><strong>Forgot Password Recovery:</strong> Accessible directly from the Log In tab; sends a time-limited one-time reset link via Firebase&rsquo;s mailer so users can regain access safely without storing plaintext passwords.</li>
    <li><strong>Instant Log Out:</strong> Prominent red Log Out action available inside the top-right 3-line menu on both desktop and mobile across the entire app, plus Escape-key and outside-click dismissal.</li>
  </ul>
  <h3>9.2 Eight-Pillar Cloud Firestore Security Model</h3>
  <table class="data-table">
    <thead><tr><th style="width:28%;">Security Pillar</th><th>How It Is Enforced in Production</th></tr></thead>
    <tbody>
      <tr><td><strong>1. Global Default-Deny</strong></td><td>Any unmatched collection or document path is unconditionally denied for read and write.</td></tr>
      <tr><td><strong>2. Strict Schema Blueprints</strong></td><td>Every write validates exact allowed keys, required fields, string lengths, enums, and numeric ranges.</td></tr>
      <tr><td><strong>3. Path Variable Hardening</strong></td><td>All document IDs must pass alphanumeric/hyphen length regex validation (1–128 characters).</td></tr>
      <tr><td><strong>4. Tiered RBAC Identity</strong></td><td>Separates Public Visitor, Authenticated Owner, and Verified Admin roles cleanly.</td></tr>
      <tr><td><strong>5. Immutable Ownership</strong></td><td>Fields such as <code>uid</code>, <code>ownerId</code>, <code>referenceCode</code>, and <code>createdAt</code> cannot be mutated after creation.</td></tr>
      <tr><td><strong>6. PII Isolation</strong></td><td>Private guest phone lists and wedding budgets reside inside owner-only subcollections.</td></tr>
      <tr><td><strong>7. Server-Time Integrity</strong></td><td>Creation and update timestamps must match Firestore&rsquo;s server clock verbatim.</td></tr>
      <tr><td><strong>8. Secure List Queries</strong></td><td>Collection listings enforce owner filters so users can never enumerate another couple&rsquo;s data.</td></tr>
    </tbody>
  </table>
  <p style="font-size:9.2pt;color:#665156;margin-top:8px;">
    <em>Operational Note:</em> In Firebase Console for project <code>giga-genre-mtpdm</code>, administrators should ensure Email/Password sign-in is enabled and development/shared hosting URLs are registered under <strong>Authorized domains</strong> so live email links and Google popups function seamlessly.
  </p>
`));

// PAGE 25: Chapter 10 - AI Integration
mark('10', 'Chapter 10: Artificial Intelligence Integration (Gemini API)');
pages.push(pageChrome(pages.length + 1, 'Chapter 10 · AI Studio', `
  <div class="ch-head">
    <div class="kicker">CHAPTER 10</div>
    <h2>Artificial Intelligence Integration (Gemini Studio)</h2>
  </div>
  <p>
    To deliver value beyond a standard brochure or spreadsheet, the Wedding Planner embeds an <strong>AI Wedding Planning Studio</strong> powered by the official <strong>@google/genai 2.4.0 SDK</strong> communicating through protected server-side Express API endpoints. No AI keys ever reside in browser JavaScript.
  </p>
  <h3>10.1 Three Specialized AI Assistants</h3>
  <table class="data-table">
    <thead><tr><th style="width:24%;">AI Tool</th><th style="width:26%;">User Inputs</th><th>Structured JSON Output &amp; Action</th></tr></thead>
    <tbody>
      <tr><td><strong>AI Decoration Concept Designer</strong></td><td>Ceremony type, color mood, indoor/outdoor lawn, guest count, INR budget.</td><td>Returns theme title, color hex palette, tent architecture, lighting plan, floral strategy, itemized INR breakdown, and Kangra terrain tips. Saveable to AI Idea Board.</td></tr>
      <tr><td><strong>AI Budget Allocation Predictor</strong></td><td>Total INR budget, guest count, ceremony count, priority focus (e.g., food/decor).</td><td>Computes per-guest cost, contingency reserve, risk level, category-by-category INR splits, and saving tips. Supports one-click import straight into Budget Tracker.</td></tr>
      <tr><td><strong>AI Smart Package Recommender</strong></td><td>Guest count, target budget (min ₹20,000), priorities, ceremony scope.</td><td>Matches against Sanam&rsquo;s exact live medium-tier catalog (₹35k–₹1.85L), explains add-on fit, notes an alternative tier, and prefills Smart Booking in one click.</td></tr>
    </tbody>
  </table>
  <h3>10.2 Reliability &amp; Safeguard Architecture</h3>
  <ul class="clean-list">
    <li><strong>Server-Side Credential Isolation:</strong> The Express server reads <code>GEMINI_API_KEY</code> exclusively from environment variables, preventing client-side scraping or quota theft.</li>
    <li><strong>Catalog Context Synchronization:</strong> Package rates injected into AI prompts mirror the exact live catalog values in INR, ensuring AI estimates always stay consistent with the public estimator and Smart Booking quote panel.</li>
    <li><strong>Input Bounds &amp; Validation:</strong> Requests validate realistic minimum budgets, guest counts, and text length before invoking the AI model, returning friendly HTTP validation messages on invalid submissions.</li>
    <li><strong>Graceful Error Handling:</strong> If external connectivity drops or API quota is temporarily unavailable, the UI displays clear retry feedback without crashing or losing the user&rsquo;s existing saved ideas.</li>
  </ul>
`));

// PAGE 26: Chapter 11 - Testing Methodology (Strategy)
mark('11', 'Chapter 11: Testing Methodology & Verification Results');
pages.push(pageChrome(pages.length + 1, 'Chapter 11 · Testing (1/3)', `
  <div class="ch-head">
    <div class="kicker">CHAPTER 11 · TESTING METHODOLOGY</div>
    <h2>Testing Methodology &amp; Strategy</h2>
  </div>
  <p>
    A multi-tier testing strategy combining <strong>Black Box Testing</strong>, <strong>White Box Testing</strong>, and <strong>Grey Box Testing</strong> was executed across the entire Sanam Light Tent House web platform to ensure functional correctness, mathematical precision, security isolation, and clean cross-device rendering.
  </p>
  <h3>11.1 Primary Testing Methods Used on This Website</h3>
  <table class="data-table">
    <thead><tr><th style="width:22%;">Testing Method</th><th style="width:32%;">Approach &amp; Focus</th><th>Where Applied in This Project</th></tr></thead>
    <tbody>
      <tr><td><strong>Black Box Testing</strong><br/><span style="font-size:8pt;color:#665156;">(Primary UI Method)</span></td><td>Testing system inputs, navigation, validation messages, and visible outputs without inspecting internal implementation.</td><td>Public pages, 3-line account menu, Gallery filters &amp; modal, INR estimator slider, Smart Booking form, Create Account, Forgot Password &amp; mobile layout (390×844).</td></tr>
      <tr><td><strong>White Box Testing</strong><br/><span style="font-size:8pt;color:#665156;">(Automated Unit Logic)</span></td><td>Verifying internal branches, edge cases, boundary limits, and exact calculations of decoupled helper modules.</td><td>12 automated Node.js unit tests covering INR formatting, countdown math, budget rollups, seating limits, vendor balances, CSV escaping &amp; auth validators.</td></tr>
      <tr><td><strong>Grey Box Testing</strong><br/><span style="font-size:8pt;color:#665156;">(Security &amp; Integration)</span></td><td>Testing with partial knowledge of Firestore schema, Express routes, and Firebase Auth tokens to validate boundaries.</td><td>Firestore rule enforcement, server-side <code>/api/health</code> &amp; image serving, Auth error code mapping, authorized domain check &amp; static TypeScript linting.</td></tr>
    </tbody>
  </table>
  <h3>11.2 Secondary Verification Layers</h3>
  <table class="data-table compact">
    <thead><tr><th style="width:26%;">Testing Type</th><th style="width:28%;">Tool / Environment</th><th>Outcome Summary</th></tr></thead>
    <tbody>
      <tr><td><strong>Static Type Checking</strong></td><td>TypeScript Compiler (<code>tsc --noEmit</code>)</td><td>0 errors across all frontend &amp; server modules.</td></tr>
      <tr><td><strong>Production Build Verification</strong></td><td>Vite 8.3.0 Bundler</td><td>Clean build with unbundled real assets copied to <code>dist/</code>.</td></tr>
      <tr><td><strong>Visual Browser Verification</strong></td><td>Headless Chromium (Playwright CLI)</td><td>16 live screenshots captured; 0 JS console errors, 0 broken images.</td></tr>
      <tr><td><strong>Responsive Reflow Testing</strong></td><td>1440×900 Desktop &amp; 390×844 Mobile</td><td>Verified <code>scrollWidth === innerWidth</code> (zero horizontal overflow).</td></tr>
    </tbody>
  </table>
`));

// PAGE 27: Chapter 11 - Black Box & Grey Box Test Cases
pages.push(pageChrome(pages.length + 1, 'Chapter 11 · Testing (2/3)', `
  <div class="ch-head-sm">
    <div class="kicker">CHAPTER 11 · TEST CASE MATRIX</div>
    <h2>Black Box &amp; Grey Box Test Cases</h2>
  </div>
  <table class="data-table compact">
    <thead>
      <tr><th style="width:8%;">ID</th><th style="width:18%;">Module</th><th style="width:26%;">Test Scenario / Input</th><th style="width:36%;">Expected &amp; Actual Result</th><th style="width:12%;">Status</th></tr>
    </thead>
    <tbody>
      <tr><td>TC-01</td><td>Header Menu</td><td>Click top-right 3-line icon on desktop (1440px).</td><td>Dropdown opens showing Log In, Create Account &amp; all page links.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>TC-02</td><td>Header Menu</td><td>Press Escape key while menu is open.</td><td>Dropdown closes cleanly and focus returns to menu button.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>TC-03</td><td>Mobile Menu</td><td>Open 3-line menu on 390×844 viewport.</td><td>Menu fits cleanly with zero horizontal scroll (390px = 390px).</td><td class="badge-ok">PASS</td></tr>
      <tr><td>TC-04</td><td>Home Estimator</td><td>Select Gold Kangra, 300 guests, Fairy canopy.</td><td>Shows ₹65,000 + ₹39,000 + ₹15,000 = ₹1,19,000 live total.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>TC-05</td><td>Gallery Portfolio</td><td>Open Gallery &amp; inspect all 9 photos.</td><td>All 9 real photos load cleanly with naturalWidth &gt; 0 &amp; proper framing.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>TC-06</td><td>Gallery Modal</td><td>Click Mandap card to open detail preview.</td><td>Modal opens showing large photo, palette, price &amp; Book button.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>TC-07</td><td>Smart Booking</td><td>Check initial Event Date field on load.</td><td>Starts completely blank (no forced predefined date).</td><td class="badge-ok">PASS</td></tr>
      <tr><td>TC-08</td><td>Smart Booking</td><td>Submit with empty date or invalid mobile.</td><td>Inline validation alert blocks submission cleanly.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>TC-09</td><td>Auth — Signup</td><td>Enter mismatched Confirm Password.</td><td>Displays alert: &ldquo;Passwords do not match. Please re-enter.&rdquo;</td><td class="badge-ok">PASS</td></tr>
      <tr><td>TC-10</td><td>Auth — Signup</td><td>Valid email/password registration flow.</td><td>Triggers verification email &amp; holds user on Verify Email screen.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>TC-11</td><td>Forgot Password</td><td>Click &ldquo;Forgot password?&rdquo; on Log In tab.</td><td>Displays reset view with Email input &amp; Send Reset Link button.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>TC-12</td><td>Planner Date</td><td>Create new user profile in Firestore.</td><td><code>weddingDate</code> saved as empty; countdown shows <code>--</code>.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>TC-13</td><td>API Health</td><td>Request <code>/api/health</code> on running server.</td><td>Returns HTTP 200 OK with clean JSON health status.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>TC-14</td><td>Security (Grey)</td><td>Attempt cross-user read on Firestore path.</td><td>Denied by owner-UID path rule (default-deny safety net).</td><td class="badge-ok">PASS</td></tr>
    </tbody>
  </table>
  <p style="font-size:9pt;color:#665156;margin-top:8px;">
    <em>Note on Live Email Delivery:</em> Verification and reset flows were validated in the browser up to Firebase SDK invocation and error/notice handling; actual mailbox delivery requires Email/Password to be enabled and app URLs added to Authorized domains in Firebase Console.
  </p>
`));

// PAGE 28: Chapter 11 - White Box Unit Testing & Defect Log
pages.push(pageChrome(pages.length + 1, 'Chapter 11 · Testing (3/3)', `
  <div class="ch-head-sm">
    <div class="kicker">CHAPTER 11 · WHITE BOX &amp; DEFECT LOG</div>
    <h2>Automated Unit Test Results &amp; Defect Resolution</h2>
  </div>
  <h3>11.3 White Box Automated Unit Tests (<code>node:test</code> via <code>tsx</code>)</h3>
  <table class="data-table compact">
    <thead><tr><th style="width:10%;">Test #</th><th style="width:30%;">Test Suite / File</th><th style="width:46%;">Assertion Verified</th><th style="width:14%;">Result</th></tr></thead>
    <tbody>
      <tr><td>UT-01</td><td>authHelpers.test.ts</td><td><code>needsEmailVerification</code> distinguishes Google vs. Password accounts.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>UT-02</td><td>authHelpers.test.ts</td><td><code>validateSignupInput</code> enforces name, email, length &amp; match.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>UT-03</td><td>authHelpers.test.ts</td><td><code>isValidEmailFormat</code> &amp; <code>validateLoginInput</code> reject malformed emails.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>UT-04</td><td>authHelpers.test.ts</td><td><code>mapAuthErrorMessage</code> maps Firebase error codes accurately.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>UT-05</td><td>plannerMath.test.ts</td><td><code>formatINR</code> renders Indian lakh/crore comma grouping cleanly.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>UT-06</td><td>plannerMath.test.ts</td><td><code>calculateCountdown</code> handles future, past &amp; empty dates safely.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>UT-07</td><td>plannerMath.test.ts</td><td><code>summarizeBudget</code> rolls up planned, actual, remaining &amp; overspend.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>UT-08</td><td>plannerMath.test.ts</td><td><code>summarizeGuests</code> computes party headcounts, meals &amp; unseated.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>UT-09</td><td>plannerMath.test.ts</td><td><code>canAssignGuestToTable</code> blocks over-capacity &amp; declined guests.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>UT-10</td><td>plannerMath.test.ts</td><td><code>calculateBookingEstimate</code> sums base, guest rate &amp; add-ons.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>UT-11</td><td>plannerMath.test.ts</td><td><code>summarizeVendors</code> calculates balances &amp; booked counts.</td><td class="badge-ok">PASS</td></tr>
      <tr><td>UT-12</td><td>plannerMath.test.ts</td><td>Validators &amp; CSV exporter escape commas/quotes cleanly.</td><td class="badge-ok">PASS</td></tr>
    </tbody>
  </table>
  <p style="font-size:9.2pt;margin-top:6px;"><strong>Total Automated Unit Test Result:</strong> 12 Executed · <strong>12 Passed</strong> · 0 Failed · 0 Skipped (~360 ms total execution time).</p>
  <h3 style="margin-top:14px;">11.4 Key Defects Identified &amp; Fixed During QA</h3>
  <table class="data-table compact">
    <thead><tr><th style="width:26%;">Defect Found</th><th style="width:36%;">Root Cause</th><th>Resolution Applied</th></tr></thead>
    <tbody>
      <tr><td>Corrupted / wrong gallery photos</td><td>Haldi file was a sideways pillow; Bajantris JPEG was corrupt.</td><td>Replaced with 2 real open-licensed Wikimedia Commons photos; restored 7 original repo photos.</td></tr>
      <tr><td>Cropped musician portrait</td><td>Portrait 1280×1671 photo used center crop inside 4:3 card.</td><td>Added per-item focal framing (<code>object-bottom</code> / <code>object-top</code>).</td></tr>
      <tr><td>Overpriced wedding packages</td><td>Initial rates started at ₹85,000 – ₹4,50,000 base.</td><td>Re-calibrated to medium Kangra Valley tiers (₹35,000 – ₹1,85,000).</td></tr>
      <tr><td>Hidden Login / Logout controls</td><td>Hamburger button was hidden on desktop; no public Logout.</td><td>Added always-visible top-right 3-line account menu across all pages.</td></tr>
      <tr><td>Predefined ceremony dates</td><td>Profiles defaulted to +120 days; booking defaulted to +45 days.</td><td>Cleared defaults to empty; added <code>--</code> state &amp; Clear Date button.</td></tr>
    </tbody>
  </table>
`));

// PAGES 29–36: 16 REAL WEBSITE SCREENSHOTS (STRICTLY 2 PER PAGE = 8 PAGES!)
mark('12', 'Chapter 12: Live Website Screenshots (16 Figures, 2 per Page)');
const shotPairs = [
  [
    { file: '01_home_hero.png', fig: 'Figure 12.1', caption: 'Home Page Hero & Primary Navigation', note: 'Features real Kangra wedding pandal photo, lighting preview toggle, trust metrics & top-right 3-line menu.' },
    { file: '02_home_menu_open.png', fig: 'Figure 12.2', caption: 'Top-Right 3-Line Account & Navigation Menu (Open)', note: 'Always visible on desktop & mobile with prominent Log In, Create Account, and Log Out controls.' },
  ],
  [
    { file: '03_home_bento.png', fig: 'Figure 12.3', caption: 'Craftsmanship & Planning Platform Bento Grid', note: 'Highlights tent craft, AI INR split preview, interactive seating preview & cloud ledger modules.' },
    { file: '04_home_estimator.png', fig: 'Figure 12.4', caption: 'Interactive INR Wedding Cost Estimator', note: 'Live guest-count slider, 4 medium-tier packages, add-ons & 25% suggested advance quote card.' },
  ],
  [
    { file: '05_home_packages.png', fig: 'Figure 12.5', caption: 'Signature Wedding Packages Overview Section', note: 'Displays updated medium Kangra Valley INR pricing across Silver, Gold, Royal & Palace tiers.' },
    { file: '06_gallery_grid.png', fig: 'Figure 12.6', caption: 'Setup Portfolio — Real Photo Gallery Grid', note: 'Category filter bar with authentic wedding setups across Kangra, Palampur, Baijnath & Jandpur.' },
  ],
  [
    { file: '07_gallery_modal.png', fig: 'Figure 12.7', caption: 'Gallery Lightbox Detail Modal', note: 'Full preview showing color palette hex swatches, starting INR estimate & direct Book This Style CTA.' },
    { file: '08_packages_page.png', fig: 'Figure 12.8', caption: 'Dedicated Wedding Packages & Inclusions Page', note: 'Side-by-side comparison of included tent architecture, lighting, mandap & hospitality features.' },
  ],
  [
    { file: '09_booking_top.png', fig: 'Figure 12.9', caption: 'Smart Booking — Contact & Event Schedule', note: 'Validated Indian mobile input, event type selector & blank Event Date (user picks own ceremony date).' },
    { file: '10_booking_addons.png', fig: 'Figure 12.10', caption: 'Smart Booking — Package Tiers & Optional Add-Ons', note: 'Checkbox add-ons updating live sticky INR quote summary panel dynamically before submission.' },
  ],
  [
    { file: '11_auth_login.png', fig: 'Figure 12.11', caption: 'Authentication Page — Log In Tab', note: 'Supports Continue with Google, Email/Password sign-in, and the Forgot password? recovery trigger.' },
    { file: '12_auth_signup.png', fig: 'Figure 12.12', caption: 'Authentication Page — Create Account Tab', note: 'Collects Full Name, Email, Password, Confirm Password & notifies user about automatic email verification.' },
  ],
  [
    { file: '13_auth_forgot_password.png', fig: 'Figure 12.13', caption: 'Forgot Password Reset Flow Screen', note: 'Self-service Firebase password reset link dispatch with Back to Log In return link.' },
    { file: '14_about_page.png', fig: 'Figure 12.14', caption: 'About Us Page & Real Himachal Gate Banner', note: 'Presents Sanam Light Tent House heritage, regional coverage across Kangra & Jandpur contact story.' },
  ],
  [
    { file: '15_contact_page.png', fig: 'Figure 12.15', caption: 'Contact Us Page & Cloud Inquiry Form', note: 'Displays +91 70183 45078, Jandpur address, daily hours & Firestore-backed message submission.' },
    { file: '16_mobile_menu.png', fig: 'Figure 12.16', caption: 'Mobile Responsive Layout (390×844) with Open Menu', note: 'Zero horizontal overflow with cleanly stacked Log In, Create Account & page links on smartphones.', mobile: true },
  ],
];

shotPairs.forEach((pair, idx) => {
  pages.push(shotPairPage(pages.length + 1, `Page ${idx + 1} of 8`, pair[0], pair[1]));
});

// PAGE 37: Chapter 13 - User Manual
mark('13', 'Chapter 13: User Manual & Operational Guide');
pages.push(pageChrome(pages.length + 1, 'Chapter 13 · User Manual', `
  <div class="ch-head">
    <div class="kicker">CHAPTER 13</div>
    <h2>User Manual &amp; Operational Workflow</h2>
  </div>
  <h3>13.1 For Public Visitors &amp; Prospective Families</h3>
  <ol class="num-list">
    <li>Open the website URL in Google Chrome, Edge, or any modern smartphone browser.</li>
    <li>Explore authentic local event installations under <strong>Gallery</strong>; click any card to inspect palette swatches, starting INR estimate, and click <strong>Book This Style</strong> to prefill a quote.</li>
    <li>Compare included tent, lighting, and floral services under <strong>Packages</strong>, or slide your expected guest count inside the Home page <strong>Interactive Estimator</strong>.</li>
    <li>Open <strong>Book</strong>, fill your contact number, choose your <strong>actual Event Date</strong> (starts blank), select your village/town, choose add-ons, and press <strong>Submit Smart Booking</strong> to receive your unique reference code (<code>SLTH-XXXX</code>).</li>
    <li>Use <strong>Contact</strong> for custom site inspections or call <strong>+91 70183 45078</strong> directly.</li>
  </ol>
  <h3>13.2 For Registered Couples (Wedding Planner &amp; Email Auth)</h3>
  <ol class="num-list">
    <li>Click the top-right <strong>3-line menu (&#9776;)</strong> on desktop or mobile and select <strong>Create Account</strong> (or <strong>Log In</strong>).</li>
    <li>Choose <strong>Continue with Google</strong> for instant verified access, <em>or</em> enter Full Name, Email, Password, and Confirm Password to register by email.</li>
    <li>If registering via email, check your Inbox, Spam/Junk, and Promotions tabs for the link from Firebase, click it, then return and click <strong>I&rsquo;ve Verified My Email — Continue</strong>.</li>
    <li>Inside <strong>Overview</strong>, click <strong>Set Wedding Date</strong> to choose your real ceremony date (or press <strong>Clear</strong> anytime).</li>
    <li>Use <strong>Budget Tracker</strong>, <strong>Guests</strong>, <strong>Vendors</strong>, <strong>Seating Chart</strong>, and <strong>AI Studio</strong> freely; export CSV summaries for family meetings. Press the top-right <strong>3-line menu &rarr; Log Out</strong> when finished.</li>
  </ol>
  <h3>13.3 For Business Administrators</h3>
  <p>
    Sign in with the designated verified admin account and open the <strong>Admin Panel</strong> tab inside the Planner sidebar. Review incoming Smart Bookings, transition statuses from <em>Pending</em> to <em>Confirmed</em> or <em>Completed</em>, record site-visit notes, and mark Contact Us inquiries as <em>Replied</em> or <em>Closed</em>.
  </p>
`));

// PAGE 38: Chapter 14 - Advantages, Limitations & Future Enhancements
mark('14', 'Chapter 14: Advantages, Limitations & Future Enhancements');
pages.push(pageChrome(pages.length + 1, 'Chapter 14 · Review & Scope', `
  <div class="ch-head">
    <div class="kicker">CHAPTER 14</div>
    <h2>Advantages, Limitations &amp; Future Enhancements</h2>
  </div>
  <h3>14.1 Key Advantages of the Platform</h3>
  <ul class="clean-list">
    <li><strong>Instant Cost Transparency:</strong> Live INR estimator and Smart Booking breakdown eliminate confusion over base marquee vs. per-guest charges and optional add-ons.</li>
    <li><strong>Authentic Regional Identity:</strong> Uses real Himachal/Kangra wedding photography, realistic mid-tier valley pricing, and familiar ritual categories (Haldi, Dham, Pheras).</li>
    <li><strong>All-in-One Cloud Workspace:</strong> Combines public booking discovery with a private multi-tool wedding planner synchronized across phones and laptops.</li>
    <li><strong>Accessible Account Security:</strong> Top-right 3-line menu makes Log In, Create Account, Email Verification, Forgot Password, and Log Out effortless to locate.</li>
    <li><strong>Zero Licensing Cost at Launch:</strong> Runs smoothly on modern open-source tools and Firebase&rsquo;s free Spark daily tier.</li>
  </ul>
  <h3>14.2 Current Limitations</h3>
  <ul class="clean-list">
    <li><strong>No Online Payment Settlement Yet:</strong> The 25% suggested advance is shown for planning only; actual payments occur offline/via UPI after site inspection.</li>
    <li><strong>Email Deliverability Depends on Firebase Console Config:</strong> Default Firebase sender emails may land in Spam folders, and authorized hosting domains must be added manually inside Firebase Console.</li>
    <li><strong>Internet Dependency:</strong> Cloud Firestore sync and Gemini AI Studio require an active internet connection (minimum 20 Mbps recommended).</li>
    <li><strong>English-Only Interface:</strong> While local cultural terms are used, full Hindi and Pahadi UI translations are not yet built.</li>
  </ul>
  <h3>14.3 Future Enhancements</h3>
  <table class="data-table compact">
    <thead><tr><th style="width:28%;">Enhancement</th><th>Planned Benefit</th></tr></thead>
    <tbody>
      <tr><td><strong>Razorpay / UPI Payment Gateway</strong></td><td>Collect refundable 25% booking advances online with automated GST receipts.</td></tr>
      <tr><td><strong>WhatsApp &amp; SMS Notifications</strong></td><td>Instant booking confirmations and guest RSVP reminders on WhatsApp.</td></tr>
      <tr><td><strong>Custom SMTP Email Domain</strong></td><td>Send branded verification &amp; reset emails from a verified business domain.</td></tr>
      <tr><td><strong>Hindi / Bilingual Toggle</strong></td><td>Improve accessibility for older family members across Himachal Pradesh.</td></tr>
      <tr><td><strong>Offline PWA Mode</strong></td><td>Allow couples in low-signal hill towns to inspect budgets and guests offline.</td></tr>
      <tr><td><strong>Crew Dispatch Calendar</strong></td><td>Visual timeline preventing double-booking of marquee inventory across dates.</td></tr>
    </tbody>
  </table>
`));

// PAGE 39: Chapter 15 - Conclusion
mark('15', 'Chapter 15: Conclusion');
pages.push(pageChrome(pages.length + 1, 'Chapter 15 · Conclusion', `
  <div class="ch-head">
    <div class="kicker">CHAPTER 15</div>
    <h2>Conclusion</h2>
  </div>
  <p>
    The <strong>Sanam Light Tent House — Wedding Planner &amp; Smart Booking Web Platform</strong> successfully transforms a traditional regional tent house workflow into a modern, cloud-enabled, user-friendly digital system tailored for families in Kangra Valley, Palampur, and surrounding areas of Himachal Pradesh.
  </p>
  <p>
    Every core objective set at the outset of this MCA 3rd Semester project at <strong>Sri Sai University, Palampur</strong> has been delivered and verified. Public visitors can explore authentic real wedding photographs, compare four transparent medium-tier INR packages, generate real-time estimates, and submit validated Smart Bookings with unique tracking reference codes. Registered couples benefit from a secure, strictly isolated cloud Wedding Planner featuring a user-controlled ceremony countdown (free from forced default dates), structured budget tracker, guest RSVP manager, vendor balance ledger, capacity-checked seating chart, and an intelligent AI Studio powered safely by the Google Gemini API behind a server-side proxy.
  </p>
  <p>
    Security and usability received equal priority throughout iterative refinement. The addition of a permanent top-right three-line account menu ensures login, account creation, email verification status, and logout controls remain immediately visible across both desktop and mobile viewports. Paired with Google OAuth, email verification gating, and a self-service Forgot Password recovery flow, accounts are protected against unauthorized access while remaining intuitive for everyday users.
  </p>
  <p>
    From an engineering standpoint, separating pure calculation and validation modules from UI components enabled deterministic <strong>White Box unit testing (12/12 passing tests)</strong> alongside comprehensive <strong>Black Box</strong> and <strong>Grey Box</strong> browser and security checks. Working on this project under the guidance of <strong>Mr. Navneet Gupta</strong> provided invaluable real-world experience spanning full-stack TypeScript architecture, NoSQL security modeling, AI API integration, cloud configuration, and disciplined quality assurance.
  </p>
  <div class="callout-box" style="margin-top:26px;text-align:center;">
    <strong>Final Project Outcome:</strong> Complete · Compiled · Linted · Unit Tested (12/12 PASS) · Visually Verified (Desktop &amp; Mobile, 0 Console Errors)
  </div>
`));

// PAGE 40: Chapter 16 - References (14 EXACT FULL URLs — NO GENERIC HOMEPAGES!)
mark('16', 'Chapter 16: References & Exact Documentation URLs');
pages.push(pageChrome(pages.length + 1, 'Chapter 16 · References', `
  <div class="ch-head">
    <div class="kicker">CHAPTER 16</div>
    <h2>References &amp; Bibliography</h2>
  </div>
  <p style="font-size:9.3pt;margin-bottom:8px;">
    Below are the exact official documentation, tutorial, and specification URLs consulted directly during the design, implementation, security hardening, and testing of this project (no generic homepages):
  </p>
  <table class="data-table ref-table">
    <thead><tr><th style="width:5%;">#</th><th style="width:34%;">Resource Title</th><th>Exact Documentation / Tutorial URL</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>React 19 State &amp; Hooks Reference</td><td>https://react.dev/reference/react/hooks</td></tr>
      <tr><td>2</td><td>Vite Getting Started &amp; Build Guide</td><td>https://vite.dev/guide/build.html</td></tr>
      <tr><td>3</td><td>TypeScript Handbook: Everyday Types</td><td>https://www.typescriptlang.org/docs/handbook/2/everyday-types.html</td></tr>
      <tr><td>4</td><td>Tailwind CSS v4 Installation with Vite</td><td>https://tailwindcss.com/docs/installation/using-vite</td></tr>
      <tr><td>5</td><td>Express.js Routing Guide (v4)</td><td>https://expressjs.com/en/guide/routing.html</td></tr>
      <tr><td>6</td><td>Firebase Auth: Email/Password (Web)</td><td>https://firebase.google.com/docs/auth/web/password-auth</td></tr>
      <tr><td>7</td><td>Firebase Auth: Manage Users &amp; Email Verify</td><td>https://firebase.google.com/docs/auth/web/manage-users</td></tr>
      <tr><td>8</td><td>Firebase Auth: Google Sign-In Popup (Web)</td><td>https://firebase.google.com/docs/auth/web/google-signin</td></tr>
      <tr><td>9</td><td>Cloud Firestore Security Rules Conditions</td><td>https://firebase.google.com/docs/firestore/security/rules-conditions</td></tr>
      <tr><td>10</td><td>Cloud Firestore Add &amp; Manage Data (Web)</td><td>https://firebase.google.com/docs/firestore/manage-data/add-data</td></tr>
      <tr><td>11</td><td>Google Gemini API Quickstart (JS/TS SDK)</td><td>https://ai.google.dev/gemini-api/docs/quickstart</td></tr>
      <tr><td>12</td><td>Node.js Built-in Test Runner (node:test)</td><td>https://nodejs.org/docs/latest-v22.x/api/test.html</td></tr>
      <tr><td>13</td><td>W3C ARIA Disclosure &amp; Menu Pattern</td><td>https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/</td></tr>
      <tr><td>14</td><td>Wikimedia Commons: Haldi Ceremony Photo</td><td>https://commons.wikimedia.org/wiki/File:Mangana_or_Haldi_Ceremony%E2%80%94A_Pre-Wedding_Ritual.jpg</td></tr>
    </tbody>
  </table>
  <p style="font-size:8.6pt;color:#665156;margin-top:8px;">
    <em>Additional Open-Licensed Photo Source:</em> https://commons.wikimedia.org/wiki/File:Narsinga_at_Hindu_wedding_ceremony.jpg (used for Himachali Traditional Wedding Bajantris gallery slot).
  </p>
`));

// PAGE 41: Appendix A - Glossary
mark('A', 'Appendix A: Glossary of Technical Terms');
pages.push(pageChrome(pages.length + 1, 'Appendix A · Glossary', `
  <div class="ch-head">
    <div class="kicker">APPENDIX A</div>
    <h2>Glossary of Technical Terms &amp; Abbreviations</h2>
  </div>
  <table class="data-table compact">
    <thead><tr><th style="width:24%;">Term / Acronym</th><th>Plain-Language Definition</th></tr></thead>
    <tbody>
      <tr><td><strong>API</strong></td><td>Application Programming Interface — structured endpoint allowing the browser to communicate with backend or cloud services.</td></tr>
      <tr><td><strong>CSV</strong></td><td>Comma-Separated Values — spreadsheet-friendly export format used for budget, guest, and vendor reviews.</td></tr>
      <tr><td><strong>DFD</strong></td><td>Data Flow Diagram — visual representation showing how data moves among entities, processes, and stores.</td></tr>
      <tr><td><strong>FTTH</strong></td><td>Fiber to the Home — high-speed optical broadband recommended for smooth cloud web apps.</td></tr>
      <tr><td><strong>INR (₹)</strong></td><td>Indian Rupee — currency formatted using Indian lakh/crore grouping across all quotes and ledgers.</td></tr>
      <tr><td><strong>JSON</strong></td><td>JavaScript Object Notation — lightweight text format exchanged between browser, Express API, AI, and Firestore.</td></tr>
      <tr><td><strong>NoSQL</strong></td><td>Non-relational database model storing flexible documents in collections (e.g., Cloud Firestore).</td></tr>
      <tr><td><strong>OAuth 2.0</strong></td><td>Industry-standard authorization framework enabling secure &ldquo;Continue with Google&rdquo; sign-in.</td></tr>
      <tr><td><strong>OOB Code</strong></td><td>Out-of-Band verification code sent via email for confirming ownership or resetting a forgotten password.</td></tr>
      <tr><td><strong>RBAC</strong></td><td>Role-Based Access Control — restricting features (like Admin Panel) based on verified user roles.</td></tr>
      <tr><td><strong>REST</strong></td><td>Representational State Transfer — stateless HTTP architectural style used by Express API endpoints.</td></tr>
      <tr><td><strong>SDLC</strong></td><td>Software Development Life Cycle — structured phases from requirement analysis through maintenance.</td></tr>
      <tr><td><strong>SPA</strong></td><td>Single Page Application — web app updating content dynamically inside one HTML page without full reloads.</td></tr>
      <tr><td><strong>SSD / NVMe</strong></td><td>Solid-State Drive using fast non-volatile memory for rapid compilation and OS responsiveness.</td></tr>
      <tr><td><strong>TLS / HTTPS</strong></td><td>Transport Layer Security — cryptographic protocol protecting all data traveling over the internet.</td></tr>
      <tr><td><strong>UID</strong></td><td>Unique User Identifier assigned permanently to each account by Firebase Authentication.</td></tr>
    </tbody>
  </table>
`));

// PAGE 42: Appendix B - Pre-Production Checklist & Viva Summary
mark('B', 'Appendix B: Deployment Checklist & Viva-Voce Summary');
pages.push(pageChrome(pages.length + 1, 'Appendix B · Summary Sheet', `
  <div class="ch-head">
    <div class="kicker">APPENDIX B</div>
    <h2>Deployment Checklist &amp; Viva-Voce Quick Summary</h2>
  </div>
  <h3>B.1 Production Deployment Checklist</h3>
  <table class="data-table compact">
    <thead><tr><th style="width:10%;">No.</th><th style="width:66%;">Pre-Launch Configuration Step</th><th style="width:24%;">Owner / Area</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>Enable <strong>Email/Password</strong> sign-in provider under Firebase Auth &rarr; Sign-in method.</td><td>Firebase Console</td></tr>
      <tr><td>2</td><td>Add active hosting URLs to Firebase Auth &rarr; Settings &rarr; <strong>Authorized domains</strong>.</td><td>Firebase Console</td></tr>
      <tr><td>3</td><td>Review email verification &amp; password reset templates under Authentication &rarr; Templates.</td><td>Firebase Console</td></tr>
      <tr><td>4</td><td>Configure server-side <code>GEMINI_API_KEY</code> environment variable (never expose in UI).</td><td>Server Runtime</td></tr>
      <tr><td>5</td><td>Deploy hardened <code>firestore.rules</code> matching blueprint schema constraints.</td><td>Firestore Security</td></tr>
      <tr><td>6</td><td>Verify <code>npm run build</code> and <code>npm run lint</code> succeed cleanly with 0 errors.</td><td>Release Check</td></tr>
      <tr><td>7</td><td>Confirm daily free-tier read/write usage remains well inside Spark limits.</td><td>Cloud Monitoring</td></tr>
    </tbody>
  </table>
  <h3 style="margin-top:16px;">B.2 Viva-Voce Quick Reference Card</h3>
  <table class="data-table">
    <thead><tr><th style="width:32%;">Common Viva Question</th><th>Concise Project Answer</th></tr></thead>
    <tbody>
      <tr><td><strong>Which SDLC model did you use?</strong></td><td>Hybrid Iterative-Agile SDLC across 6 phases (Chapter 4, Pages 11–12).</td></tr>
      <tr><td><strong>Which testing methods were used?</strong></td><td>Black Box (UI/forms), White Box (12 automated unit tests), and Grey Box (security/API rules).</td></tr>
      <tr><td><strong>Why NoSQL (Firestore) over SQL?</strong></td><td>Flexible wedding subcollections, owner-path isolation, real-time readiness &amp; zero server maintenance.</td></tr>
      <tr><td><strong>How is user data kept private?</strong></td><td>Firebase Auth + default-deny Firestore security rules isolating every <code>users/{userId}</code> subtree.</td></tr>
      <tr><td><strong>How is the Gemini AI key protected?</strong></td><td>All AI calls route through Express.js backend endpoints reading server-side environment variables.</td></tr>
      <tr><td><strong>How does Forgot Password work?</strong></td><td>Sends a single-use OOB reset link via Firebase Auth mailer; zero plaintext passwords handled (Page 20).</td></tr>
    </tbody>
  </table>
  <div class="callout-box" style="margin-top:18px;text-align:center;">
    <strong>End of Report</strong> · Submitted by <strong>Itika</strong> (Roll No. 125012005) · MCA 3rd Semester · Sri Sai University, Palampur (H.P.)
  </div>
`));

// Now build exact Tabular Index Table on Page 6!
const tocRowsHtml = tocEntries
  .map(
    (entry) => `
    <tr>
      <td style="text-align:center;font-weight:600;color:#5C1022;">${entry.sr}</td>
      <td>${entry.title}</td>
      <td style="text-align:center;font-family:'JetBrains Mono',monospace;font-weight:600;">${entry.page}</td>
    </tr>`,
  )
  .join('');

pages[TOC_PAGE_INDEX] = pageChrome(TOC_PAGE_INDEX + 1, 'Index / Table of Contents', `
  <div class="ch-head">
    <div class="kicker">TABLE OF CONTENTS</div>
    <h2>Index</h2>
  </div>
  <p style="font-size:9.3pt;color:#665156;margin-bottom:10px;">
    Structured tabular index listing every front-matter item, chapter, required diagram, testing section, screenshot gallery, reference list, and appendix with its exact printed page number.
  </p>
  <table class="data-table toc-table">
    <thead>
      <tr>
        <th style="width:12%;text-align:center;">Sr. No.</th>
        <th style="width:74%;">Chapter / Section Title</th>
        <th style="width:14%;text-align:center;">Page No.</th>
      </tr>
    </thead>
    <tbody>
      ${tocRowsHtml}
    </tbody>
  </table>
  <div class="callout-box" style="margin-top:12px;font-size:8.6pt;">
    <strong>List of Key Diagrams Included:</strong> Fig 4.1 Hybrid SDLC Model (p. 11) · Fig 6.1 Three-Tier Architecture (p. 15) · Fig 7.1 Level-0 Context DFD (p. 18) · Fig 7.2 Admin Module Level-1 DFD (p. 19) · Fig 7.3 Forgot Password Flow DFD (p. 20) · Fig 8.1 Firestore Document Hierarchy (p. 21).
  </div>
`);

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<title>Sanam Light Tent House — MCA Project Report (Itika, Roll No. 125012005)</title>
<style>
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 0;
    background: #EAE4D9;
    font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
    color: #241418;
    font-size: 9.8pt;
    line-height: 1.48;
  }
  .page {
    width: 210mm;
    height: 297mm;
    background: #FFFFFF;
    margin: 0 auto;
    position: relative;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
  }
  .page:last-child { page-break-after: auto; break-after: auto; }

  /* Cover Page */
  .cover-page { padding: 14mm; }
  .cover-border {
    width: 100%;
    height: 100%;
    border: 2.5px solid #5C1022;
    outline: 1px solid #B88A3B;
    outline-offset: -7px;
    padding: 18mm 14mm 14mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-align: center;
    background: linear-gradient(180deg, #FAF7F2 0%, #FFFFFF 38%, #FAF7F2 100%);
  }
  .uni-badge {
    width: 58px; height: 58px;
    margin: 0 auto 10px;
    border-radius: 50%;
    background: #5C1022;
    color: #E9D9B7;
    font-family: Georgia, serif;
    font-size: 18pt;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid #B88A3B;
  }
  .uni-name { font-family: Georgia, serif; font-size: 20pt; font-weight: bold; color: #5C1022; letter-spacing: 1px; }
  .uni-sub { font-size: 10.5pt; color: #4A383C; margin-top: 4px; }
  .uni-dept { font-size: 10pt; font-weight: 600; color: #9A7228; margin-top: 4px; text-transform: uppercase; letter-spacing: 0.8px; }
  .cover-rule { width: 110px; height: 2px; background: #B88A3B; margin: 14px auto; }
  .cover-label { font-size: 11pt; letter-spacing: 2.5px; font-weight: 700; color: #665156; }
  .cover-on { font-size: 9.5pt; color: #9A7228; margin: 6px 0; font-style: italic; }
  .cover-title { font-family: Georgia, serif; font-size: 31pt; color: #5C1022; margin: 8px 0 6px; line-height: 1.15; }
  .cover-subtitle { font-size: 14pt; font-weight: 600; color: #241418; margin-bottom: 14px; }
  .cover-desc { font-size: 10.2pt; color: #4A383C; line-height: 1.6; max-width: 440px; margin: 0 auto; }
  .cover-meta {
    display: flex;
    justify-content: space-between;
    text-align: left;
    border-top: 1px solid #D9CBB5;
    border-bottom: 1px solid #D9CBB5;
    padding: 16px 6px;
    margin-top: 22px;
  }
  .cover-col.right { text-align: right; }
  .meta-label { font-size: 8.5pt; letter-spacing: 1.2px; font-weight: 700; color: #9A7228; margin-bottom: 6px; }
  .meta-name { font-family: Georgia, serif; font-size: 15pt; font-weight: bold; color: #5C1022; }
  .meta-info { font-size: 9.8pt; color: #4A383C; margin-top: 2px; }
  .cover-footer { display: flex; justify-content: space-between; font-size: 9.5pt; font-weight: 600; color: #5C1022; }

  /* Front Matter Pages */
  .front-page:not(.cover-page) { padding: 16mm 18mm; }
  .fm-box { height: 100%; border: 1.5px solid #D9CBB5; padding: 18mm 14mm; display: flex; flex-direction: column; }
  .fm-uni { text-align: center; font-family: Georgia, serif; font-size: 14pt; font-weight: bold; color: #5C1022; letter-spacing: 0.6px; }
  .fm-sub { text-align: center; font-size: 9.5pt; color: #665156; margin-top: 3px; }
  .fm-rule { width: 90px; height: 2px; background: #B88A3B; margin: 12px auto 22px; }
  .fm-title { text-align: center; font-family: Georgia, serif; font-size: 18pt; color: #241418; letter-spacing: 1.2px; margin: 0 0 26px; }
  .fm-text { font-size: 11pt; line-height: 1.85; text-align: justify; margin: 0 0 18px; color: #2B1D20; }
  .sig-grid { display: flex; justify-content: space-between; margin-top: 75px; gap: 30px; }
  .sig-item { flex: 1; display: flex; flex-direction: column; font-size: 9.8pt; color: #4A383C; }
  .sig-item strong { color: #5C1022; font-size: 10.5pt; }
  .sig-single { width: 220px; margin: 75px auto 0; text-align: center; display: flex; flex-direction: column; font-size: 9.8pt; color: #4A383C; }
  .sig-single strong { color: #5C1022; }
  .sig-line { border-top: 1px solid #241418; margin-bottom: 6px; height: 1px; }
  .decl-bottom { display: flex; justify-content: space-between; align-items: flex-end; margin-top: auto; padding-top: 30px; font-size: 10pt; }
  .decl-right { text-align: right; }
  .decl-right strong { color: #5C1022; font-size: 11pt; }

  /* Content Pages */
  .content-page {
    padding: 13mm 15mm 14mm;
    display: flex;
    flex-direction: column;
  }
  .running-header {
    display: flex;
    justify-content: space-between;
    font-size: 7.4pt;
    font-weight: 600;
    letter-spacing: 0.6px;
    color: #7B6368;
    border-bottom: 1.2px solid #5C1022;
    padding-bottom: 4px;
    margin-bottom: 10px;
  }
  .page-body { flex: 1; overflow: hidden; }
  .running-footer {
    display: flex;
    justify-content: space-between;
    font-size: 7.6pt;
    color: #7B6368;
    border-top: 1px solid #D9CBB5;
    padding-top: 5px;
    margin-top: 8px;
  }
  .pg-num { font-weight: 700; color: #5C1022; }

  .ch-head { border-left: 4px solid #5C1022; padding-left: 11px; margin-bottom: 12px; }
  .ch-head-sm { border-left: 3px solid #B88A3B; padding-left: 10px; margin-bottom: 9px; }
  .kicker { font-size: 7.6pt; font-weight: 700; letter-spacing: 1.2px; color: #9A7228; }
  h2 { font-family: Georgia, serif; font-size: 17pt; color: #5C1022; margin: 2px 0 0; line-height: 1.2; }
  .ch-head-sm h2 { font-size: 14.5pt; }
  h3 { font-family: Georgia, serif; font-size: 11.4pt; color: #3B0815; margin: 11px 0 5px; border-bottom: 1px solid #ECE3D4; padding-bottom: 2px; }
  p { margin: 0 0 8px; text-align: justify; }
  code { font-family: 'Consolas', 'Courier New', monospace; font-size: 8.6pt; background: #FAF7F2; border: 1px solid #E5DAC9; padding: 0.5px 4px; color: #5C1022; }

  .clean-list, .num-list { margin: 5px 0 10px 18px; padding: 0; }
  .clean-list li, .num-list li { margin-bottom: 5px; text-align: justify; }

  /* Tables */
  .data-table { width: 100%; border-collapse: collapse; margin: 6px 0 10px; font-size: 8.7pt; }
  .data-table th {
    background: #5C1022;
    color: #FFFFFF;
    text-align: left;
    padding: 5.5px 7px;
    font-weight: 600;
    border: 1px solid #5C1022;
    font-size: 8.4pt;
  }
  .data-table td { padding: 5px 7px; border: 1px solid #D9CBB5; vertical-align: top; line-height: 1.35; }
  .data-table tbody tr:nth-child(even) { background: #FAF7F2; }
  .data-table.compact td, .data-table.compact th { padding: 4px 6px; font-size: 8pt; }
  .data-table.toc-table td, .data-table.toc-table th { padding: 4.5px 7px; font-size: 8.5pt; }
  .data-table.ref-table td { font-size: 7.8pt; word-break: normal; padding: 4.5px 6px; }
  .data-table.ref-table td:nth-child(3) { word-break: break-all; font-size: 7.3pt; }
  .badge-ok { color: #1E5631; font-weight: 700; text-align: center; background: #ECF7F0; }

  .callout-box {
    background: #FAF7F2;
    border: 1px solid #D9CBB5;
    border-left: 3.5px solid #B88A3B;
    padding: 9px 12px;
    font-size: 9pt;
    color: #3B282C;
    line-height: 1.45;
  }

  /* Screenshot Cards (2 per page!) */
  .shot-card {
    border: 1px solid #D9CBB5;
    background: #FAF7F2;
    padding: 8px;
    margin-bottom: 12px;
  }
  .shot-frame {
    width: 100%;
    height: 101mm;
    background: #FFFFFF;
    border: 1px solid #E5DAC9;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .shot-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    display: block;
  }
  .shot-frame.shot-mobile img {
    width: auto;
    height: 100%;
    object-fit: contain;
  }
  .shot-caption {
    padding: 6px 4px 2px;
    font-size: 8.6pt;
    color: #241418;
    line-height: 1.3;
  }
  .shot-caption strong { color: #5C1022; }
  .shot-caption span { display: block; font-size: 7.9pt; color: #665156; margin-top: 1px; }
</style>
</head>
<body>
${pages.join('\n')}
</body>
</html>`;

fs.writeFileSync(OUT_HTML, html, 'utf8');
console.log(`Generated ${OUT_HTML} with EXACTLY ${pages.length} A4 pages and ${tocEntries.length} indexed entries.`);
console.log('Index verification:', JSON.stringify(tocEntries, null, 2));
