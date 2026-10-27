const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, ImageRun, AlignmentType, Table, TableRow, TableCell,
  WidthType, BorderStyle, ShadingType, LevelFormat, PageBreak, Header, Footer, PageNumber, VerticalAlign
} = require('docx');

/* ---------- design tokens (Set Free Media brand) ---------- */
const INK='0B1220', INK2='3A4252', INK3='7A8090', LINE='E7E0D3', PANEL='FAF7F1';
const GOLD='C89442', GOLDD='9C6F25', GOLDL='F6EBD6', OK='2F7A4F';
const UI='Calibri', DISPLAY='Arial Narrow';
const W = 10080;                       /* content width, DXA (Letter, 0.75in margins) */

const NONE = { style:BorderStyle.NONE, size:0, color:'auto' };
const noBorder = { top:NONE, bottom:NONE, left:NONE, right:NONE, insideHorizontal:NONE, insideVertical:NONE };
const hairline = c => ({ style:BorderStyle.SINGLE, size:4, color:c||LINE });

const T = (t,o={}) => new TextRun(Object.assign({ text:t, font:UI, size:20, color:INK }, o));
const gap = (n=120) => new Paragraph({ children:[], spacing:{ after:n } });
const kicker = t => new Paragraph({ children:[ T(t.toUpperCase(),{ bold:true, size:16, color:GOLDD, characterSpacing:40 }) ],
  spacing:{ before:0, after:60 } });
const H1 = t => new Paragraph({ children:[ T(t.toUpperCase(),{ font:DISPLAY, size:44, bold:true, color:INK }) ],
  spacing:{ before:0, after:120 } });
const H2 = (n,t) => new Paragraph({ children:[
    T(n+'  ',{ font:DISPLAY, size:26, bold:true, color:GOLD }), T(t.toUpperCase(),{ font:DISPLAY, size:26, bold:true, color:INK, characterSpacing:10 }) ],
  spacing:{ before:240, after:100 }, border:{ bottom:{ style:BorderStyle.SINGLE, size:6, color:LINE, space:6 } } });
const H3 = t => new Paragraph({ children:[ T(t,{ size:22, bold:true, color:INK }) ], spacing:{ before:200, after:80 } });
const body = (t,o={}) => new Paragraph({ children:[ T(t, Object.assign({ color:INK2, size:21 }, o)) ], spacing:{ after:100, line:288 } });
const rich = (runs) => new Paragraph({ children:runs, spacing:{ after:120, line:300 } });
const bullet = (t,lead) => new Paragraph({ children: lead
    ? [ T(lead+' ',{ bold:true, color:INK, size:20 }), T(t,{ color:INK2, size:20 }) ]
    : [ T(t,{ color:INK2, size:20 }) ],
  numbering:{ reference:'b', level:0 }, spacing:{ after:30, line:270 } });

const cell = (children, o={}) => new TableCell(Object.assign({
  width:{ size:o.w, type:WidthType.DXA }, margins:{ top:o.mt??60, bottom:o.mb??60, left:o.ml??140, right:o.mr??140 },
  children }, o.shade ? { shading:{ type:ShadingType.CLEAR, fill:o.shade, color:'auto' } } : {},
  o.borders ? { borders:o.borders } : {}, o.va ? { verticalAlign:o.va } : {}));

/* callout box with gold rule */
const callout = (lead, rest) => new Table({
  width:{ size:W, type:WidthType.DXA }, columnWidths:[W],
  borders:{ ...noBorder, left:{ style:BorderStyle.SINGLE, size:24, color:GOLD } },
  rows:[ new TableRow({ children:[ cell([ new Paragraph({ children:[
      T(lead+' ',{ bold:true, color:INK, size:20 }), T(rest,{ color:INK2, size:20 }) ], spacing:{ line:290 } }) ],
    { w:W, shade:PANEL, mt:160, mb:160, ml:220, mr:220 }) ]}) ]
});

/* generic table */
function table(cols, head, rows, opts={}) {
  const right = i => opts.rightFrom!==undefined && i>=opts.rightFrom;
  const p = (txt, run, i) => new Paragraph({ children:[ T(String(txt), Object.assign({ size:19 }, run)) ],
    alignment: right(i) ? AlignmentType.RIGHT : AlignmentType.LEFT, spacing:{ line:270 } });
  const headRow = head ? [ new TableRow({ tableHeader:true, children: head.map((h,i)=> cell(
      [ p(h.toUpperCase(), { bold:true, size:15, color:GOLDD, characterSpacing:20 }, i) ], { w:cols[i], shade:PANEL, mt:70, mb:70 })) }) ] : [];
  const bodyRows = rows.map(r => new TableRow({ children: r.cells.map((c,i)=> {
      const paras = Array.isArray(c) ? c : [c];
      return cell(paras.map((x,k)=> p(x, { bold: !!r.bold || (opts.boldFirst && i===0 && k===0), color: r.color || (k>0?INK3:(i===0?INK:INK2)), size: k>0?17:19 }, i)),
        { w:cols[i], shade:r.shade, borders: r.topRule ? { top:{ style:BorderStyle.SINGLE, size:12, color:INK } } : undefined });
    })}));
  return new Table({ width:{ size:cols.reduce((a,b)=>a+b,0), type:WidthType.DXA }, columnWidths:cols,
    borders:{ ...noBorder, insideHorizontal:hairline(), bottom:hairline(), top:hairline() }, rows:[...headRow, ...bodyRows] });
}

const numbering = { config:[{ reference:'b', levels:[{ level:0, format:LevelFormat.BULLET, text:'•',
  alignment:AlignmentType.LEFT, style:{ paragraph:{ indent:{ left:320, hanging:200 } }, run:{ color:GOLD, size:20 } } }] }] };
const pageSetup = { size:{ width:12240, height:15840 }, margin:{ top:1080, right:1080, bottom:1080, left:1080 } };

const header = new Header({ children:[
  new Table({ width:{ size:W, type:WidthType.DXA }, columnWidths:[W/2, W/2], borders:noBorder,
    rows:[ new TableRow({ children:[
      cell([ new Paragraph({ children:[ T('SET ',{ font:DISPLAY, bold:true, size:22, characterSpacing:20 }),
        T('FREE',{ font:DISPLAY, bold:true, size:22, color:GOLD, characterSpacing:20 }),
        T('  MEDIA',{ size:14, color:INK3, characterSpacing:60 }) ] }) ], { w:W/2, ml:0, mt:0, mb:0 }),
      cell([ new Paragraph({ alignment:AlignmentType.RIGHT, children:[
        T('WEB PLATFORM PROPOSAL',{ size:14, color:INK3, characterSpacing:30 }) ] }) ], { w:W/2, mr:0, mt:0, mb:0, va:VerticalAlign.CENTER }),
    ]})]}),
  new Paragraph({ children:[], border:{ bottom:{ style:BorderStyle.SINGLE, size:12, color:GOLD, space:4 } }, spacing:{ after:240 } })
]});
const footer = new Footer({ children:[
  new Paragraph({ border:{ top:{ style:BorderStyle.SINGLE, size:4, color:LINE, space:6 } }, tabStops:[{ type:'right', position:W }],
    children:[
      T('Nile Technologies  ·  Prepared for Set Free Media  ·  Confidential',{ size:15, color:INK3 }),
      new TextRun({ text:'\t', font:UI }),
      T('Page ',{ size:15, color:INK3 }),
      new TextRun({ children:[ PageNumber.CURRENT ], font:UI, size:15, color:INK3 }),
      T(' of ',{ size:15, color:INK3 }),
      new TextRun({ children:[ PageNumber.TOTAL_PAGES ], font:UI, size:15, color:INK3 }),
    ] }) ]});

/* ================= COVER ================= */
const logo = fs.readFileSync(__dirname + '/logo.png');
const metaRow = (k,v) => new TableRow({ children:[
  cell([ new Paragraph({ children:[ T(k.toUpperCase(),{ size:15, bold:true, color:GOLDD, characterSpacing:30 }) ] }) ], { w:2600, ml:0 }),
  cell([ new Paragraph({ children:[ T(v,{ size:21, color:INK }) ] }) ], { w:W-2600 }) ]});

const cover = [
  gap(400),
  new Paragraph({ children:[ new ImageRun({ type:'png', data:logo, transformation:{ width:220, height:220 },
    altText:{ title:'Set Free Media', description:'Set Free Media logo', name:'logo' } }) ], spacing:{ after:360 } }),
  kicker('Proposal  ·  Web platform design & build'),
  new Paragraph({ children:[ T('SET FREE MEDIA',{ font:DISPLAY, size:84, bold:true, color:INK }) ], spacing:{ after:0 } }),
  new Paragraph({ children:[ T('MEMBERSHIP PLATFORM',{ font:DISPLAY, size:84, bold:true, color:GOLD }) ], spacing:{ after:240 } }),
  new Paragraph({ children:[ T('A custom web application with a customer-facing streaming site and a private admin console, built from scratch and owned outright by Set Free Media.',
    { size:24, color:INK2 }) ], spacing:{ after:600, line:340 } }),
  new Table({ width:{ size:W, type:WidthType.DXA }, columnWidths:[2600, W-2600],
    borders:{ ...noBorder, insideHorizontal:hairline(), top:hairline(INK), bottom:hairline() },
    rows:[ metaRow('Prepared for','Jason Creery, Founder, Set Free Media'),
           metaRow('Prepared by','Aaditya Kapoor, Nile Technologies'),
           metaRow('Date','27 October 2026'),
           metaRow('Fixed investment','US $3,300 in six instalments of $550'),
           metaRow('Target launch','Before Christmas 2026') ] }),
  new Paragraph({ children:[ new PageBreak() ] }),
];

/* ================= 1. CLIENT BRIEF ================= */
const brief = [
  kicker('Section 1'),
  H1('Client brief'),
  body('Set Free Media is a faith-based sobriety media ministry founded by Jason Creery. Built around the message Faith. Freedom. Purpose., it produces podcast episodes, recovery stories and encouragement for people on the road to recovery, and for the families walking alongside them.'),
  body('Today the content lives on third-party platforms, where creators earn roughly one cent per view and need around 180,000 views and 100,000 subscribers before the income becomes meaningful. Set Free Media wants its own home: a platform it controls, where the audience can find all of its content in one place and where the ministry can earn directly from the people and businesses that value it.'),
  H2('01','What Set Free Media needs'),
  bullet('A public website that introduces the ministry and organises content into four to five clear categories.', 'A home of its own:'),
  bullet('Visitors browse and watch a free collection, then convert to paid subscribers for unlimited access.', 'Free first, then paid:'),
  bullet('Subscribers and newsletter readers are emailed automatically whenever new content is published.', 'An audience it owns:'),
  bullet('Sponsor commercials inside content and paid banner / side-column ad spaces on the website, sold monthly to local and then mid-sized businesses.', 'Sponsorship revenue:'),
  bullet('An admin console to publish content, manage categories, track subscribers and revenue, and issue refunds.', 'Full control:'),
  H2('02','Revenue model the platform supports'),
  table([2900, 4580, 2600], ['Stream','How it works','Managed in'], [
    { cells:['Member subscriptions','Monthly and annual plans unlock the full library. Free accounts see the free collection only.','Admin → Subscribers'] },
    { cells:['Sponsor commercials','15 to 20 second sponsor spots attached to episodes, sold on a monthly basis (e.g. $250 / month).','Admin → Sponsors'] },
    { cells:['Website ad spaces','Banner and side-column placements across the site, each sold to one advertiser per month.','Admin → Ad slots'] },
  ], { boldFirst:true }),
  gap(200),
  callout('Guiding principle.','The system is designed as an independent platform for Set Free Media, not a rented product. There are no recurring platform fees payable to Nile Technologies, and the ministry owns the source code, data and intellectual property from handover.'),
  new Paragraph({ children:[ new PageBreak() ] }),
];

/* ================= 2. SCOPE OF WORK ================= */
const scope = [
  kicker('Section 2'),
  H1('Scope of work'),
  body('Two interfaces sharing one database: the customer web application the public sees, and the admin console Set Free Media uses to run the business. Fully responsive on phones, tablets and desktops.'),
  H2('A','Customer web application'),
  table([2700, 7380], ['Feature','What is delivered'], [
    { cells:['Home page','Introduction to Set Free Media and Jason, featured content, free rail, plans and testimonials.'] },
    { cells:['Categories & library','Four to five categories, each with its own page; filter all content by category and Free / Members.'] },
    { cells:['Content player','Video and audio episodes with show notes, sponsor credit, "Up next" and a members-only paywall.'] },
    { cells:['Accounts','Sign up, sign in, password reset; free accounts can watch the full free collection.'] },
    { cells:['Subscription plans','Monthly and annual plans with Stripe checkout; members get unlimited access, cancel any time.'] },
    { cells:['Member area','Current plan, renewal date, billing history, continue watching, saved list, email preferences.'] },
    { cells:['Newsletter & ads','Email sign-up with alerts on new uploads; banner and side-column ad spaces across the site.'] },
  ], { boldFirst:true }),
  H2('B','Admin console'),
  table([2700, 7380], ['Feature','What is delivered'], [
    { cells:['Dashboard','Subscribers, new sign-ups, monthly revenue, top content and newsletter growth at a glance.'] },
    { cells:['Categories & content','Create and reorder categories; upload video/audio, set Free or Members, schedule or publish.'] },
    { cells:['Subscribers','Search customers and view each one\u2019s plan, payment history and status.'] },
    { cells:['Payments & refunds','Revenue by month and plan; issue full or partial refunds; cancel subscriptions.'] },
    { cells:['Sponsors & ad slots','Assign sponsors and advertisers to ad spaces or episodes with monthly start and end dates.'] },
    { cells:['Administration','Newsletter list, admin users and roles, site settings and full administrative control.'] },
  ], { boldFirst:true }),
  new Paragraph({ children:[ new PageBreak() ] }),
];

/* ================= 3. DELIVERY ================= */
const delivery = [
  kicker('Section 3'),
  H1('Delivery plan'),
  body('Four stages, each ending with a review and approval by Set Free Media. Target launch is before Christmas 2026, subject to timely feedback and content.'),
  table([1600, 2100, 6380], ['When','Stage','What happens'], [
    { cells:['Weeks 1-2','Design','Brand applied to the approved mock-up; key screens signed off before build starts.'] },
    { cells:['Weeks 3-6','Build','Customer web app, accounts, Stripe subscriptions and the full admin console.'] },
    { cells:['Weeks 7-8','Test & content','Testing on all devices; first content loaded; domain, hosting and email connected.'] },
    { cells:['Week 8','Launch & handover','Go live, admin training for Jason and team, source code and documentation handed over.'] },
  ], { boldFirst:true }),
  H2('01','What we need from Set Free Media'),
  bullet('Brand colours, final category names, About copy and the first batch of content.'),
  bullet('Subscription prices and which items are free.'),
  bullet('A domain (e.g. jasonspeaks.com) plus hosting, email and Stripe accounts. We guide the setup.'),
  bullet('Feedback within three working days at each review point, so the launch date holds.'),
  H2('02','Ownership and handover'),
  bullet('Built from scratch, not a template; all source code, data and IP transfer to Set Free Media on final payment.', 'Custom build, full ownership:'),
  bullet('No licence or platform fees payable to Nile Technologies. Self-host, hire your own developer or move providers at any time.', 'No recurring fees:'),
  H2('03','Not included in this phase'),
  bullet('Native iOS or Android apps (the web app works on mobile browsers).'),
  bullet('Domain, hosting, video storage, email and payment-processing fees, paid by Set Free Media directly, so every account stays in the ministry\u2019s name.'),
  bullet('Content production: filming, editing, writing or creating sponsor commercials.'),
  bullet('Features not listed in Section 2, which are quoted separately before any work begins.'),
  new Paragraph({ children:[ new PageBreak() ] }),
];

/* ================= 4. COMMERCIALS ================= */
const priceBox = new Table({
  width:{ size:W, type:WidthType.DXA }, columnWidths:[6200, W-6200], borders:noBorder,
  rows:[ new TableRow({ children:[
    cell([
      new Paragraph({ children:[ T('FIXED PROJECT INVESTMENT',{ size:15, bold:true, color:GOLD, characterSpacing:40 }) ] }),
      new Paragraph({ children:[ T('US $3,300',{ font:DISPLAY, size:72, bold:true, color:'FFFFFF' }) ], spacing:{ before:80 } }),
      new Paragraph({ children:[ T('Customer web application + admin console, designed, built, launched and handed over.',{ size:19, color:'C9C4B8' }) ], spacing:{ before:60 } }),
    ], { w:6200, shade:INK, mt:200, mb:200, ml:280, mr:280 }),
    cell([
      new Paragraph({ children:[ T('PAYABLE AS',{ size:15, bold:true, color:GOLDD, characterSpacing:40 }) ] }),
      new Paragraph({ children:[ T('6 × $550',{ font:DISPLAY, size:60, bold:true, color:INK }) ], spacing:{ before:80 } }),
      new Paragraph({ children:[ T('On the 15th and 30th of each month, over three months.',{ size:19, color:INK2 }) ], spacing:{ before:60 } }),
    ], { w:W-6200, shade:GOLDL, mt:200, mb:200, ml:280, mr:280 }),
  ]})]
});

const commercials = [
  kicker('Section 4'),
  H1('Commercials & payment terms'),
  priceBox,
  new Paragraph({ children:[ T('Includes: ',{ bold:true, size:19 }), T('design, the customer web application and admin console in Section 2, Stripe payments, email notifications, deployment to Set Free Media\u2019s hosting, admin training, documentation, full source code, and 30 days of post-launch bug-fix support.',{ size:19, color:INK2 }) ], spacing:{ before:160, line:280 } }),
  H2('01','Payment schedule'),
  table([1300, 3000, 3480, 2300], ['#','Due date','Milestone','Amount'], [
    { cells:['1','30 October 2026','Project kick-off','$550'] },
    { cells:['2','15 November 2026','Designs approved','$550'] },
    { cells:['3','30 November 2026','Build in progress','$550'] },
    { cells:['4','15 December 2026','Testing & content load','$550'] },
    { cells:['5','30 December 2026','Launch','$550'] },
    { cells:['6','15 January 2027','Final payment & handover','$550'] },
    { cells:['','','Total','$3,300'], bold:true, color:INK, topRule:true },
  ], { rightFrom:3 }),
  H2('02','Terms'),
  bullet('Fixed price in US dollars for the scope in Section 2; instalments invoiced by Nile Technologies and due on the dates above.'),
  bullet('Source code and IP transfer to Set Free Media on receipt of the final instalment.'),
  bullet('Third-party running costs (domain, hosting, video storage, email, Stripe fees) are paid directly by Set Free Media.'),
  bullet('Scope changes after design approval are quoted in writing first. This proposal is valid for 30 days.'),
  gap(160),
  new Table({ width:{ size:W, type:WidthType.DXA }, columnWidths:[W/2, W/2], borders:noBorder,
    rows:[ new TableRow({ children:[ 'For Set Free Media','For Nile Technologies' ].map((who,i)=> cell([
      new Paragraph({ children:[ T(who.toUpperCase(),{ size:15, bold:true, color:GOLDD, characterSpacing:30 }) ], spacing:{ after:300 } }),
      new Paragraph({ children:[], border:{ bottom:{ style:BorderStyle.SINGLE, size:6, color:INK3, space:2 } } }),
      new Paragraph({ children:[ T(i===0?'Jason Creery, Founder':'Aaditya Kapoor',{ size:19, color:INK }) ], spacing:{ before:80 } }),
      new Paragraph({ children:[ T('Date:',{ size:17, color:INK3 }) ], spacing:{ before:60 } }),
    ], { w:W/2, ml:i?240:0, mr:i?0:240 })) }) ] }),
];

const doc = new Document({
  creator:'Nile Technologies', title:'Set Free Media: Web Platform Proposal',
  numbering, styles:{ default:{ document:{ run:{ font:UI, size:20, color:INK } } } },
  sections:[
    { properties:{ page:pageSetup }, children:cover },
    { properties:{ page:pageSetup }, headers:{ default:header }, footers:{ default:footer },
      children:[ ...brief, ...scope, ...delivery, ...commercials ] },
  ]});

Packer.toBuffer(doc).then(b => {
  fs.writeFileSync(__dirname + '/Set Free Media - Web Platform Proposal.docx', b);
  console.log('written', b.length, 'bytes');
});
