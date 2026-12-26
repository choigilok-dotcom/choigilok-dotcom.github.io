/* Site content shared by the home page and the case studies page. */

export interface Stat {
  value: string;
  label: string;
}

export interface Principle {
  title: string;
  text: string;
}

/** A row in the home page's "Selected work" index. */
export interface WebWork {
  title: string;
  description: string;
  stack: string[];
  /** Sites shown as clickable thumbnails at the bottom of the card, e.g. each blog. */
  links?: { label: string; url: string; thumb: string }[];
  /** Platforms shown as numbered tiles at the bottom of the card, oldest first. */
  platforms?: string[];
  url?: string;
  /** Homepage screenshot (1440 × 900) shown in a browser frame. */
  screenshot?: string;
  domain?: string;
}

/** The case study shown large on the home page. */
export interface FeaturedCase {
  id: string;
  label: string;
  heading: string;
  summary: string;
  /** The same task walked through before and after the redesign. */
  task: { before: string[]; after: string[] };
  compare: { before: Shot; after: Shot };
  /** Live demo of the app, linked beside Read More. */
  demoUrl: string;
}

/** A smaller case study card on the home page. */
export interface CaseCard {
  id: string;
  title: string;
  text: string;
  /** Screenshot at the top of the card; label and caption show in the lightbox. */
  shot: Shot & { alt: string };
}

export interface InternalApp {
  title: string;
  description: string;
  tags: string[];
  /** Link to a live demo of the app, if one is published. */
  demoUrl?: string;
}

/** A live, clickable demo listed in the header’s Live demos menu. */
export interface Demo {
  title: string;
  /** One short line under the title in the menu. */
  description: string;
  /** Path of a static app build under /public. */
  url: string;
}

/** Opens on a sample customer's documents, where the filter sidebar is. */
const dmsDemoUrl = 'demos/document-management/#/customers/C10042817/documents';

/** Live demos. To add one: copy its build into public/demos/<name>/ and add an entry here. */
export const demos: Demo[] = [
  {
    title: 'Document Management System',
    description: 'Find, review and accept the documents on a record',
    url: dmsDemoUrl,
  },
  {
    title: 'Customer Order Inquiry',
    description: 'A customer’s orders, shipping and payments on one page',
    url: 'demos/customer-order-inquiry/',
  },
  {
    title: 'Custom Email System',
    description: 'Order emails merged from approved templates',
    url: 'demos/on-demand-email-system/',
  },
  {
    title: 'Task Management System',
    description: 'Claim, work and hand off workflow tasks across teams',
    url: 'demos/task-list/',
  },
];

/** A full screenshot that opens in the lightbox. */
export interface Shot {
  src: string;
  label: string;
  caption: string;
  width: number;
  height: number;
}

/** One prototype iteration, shown as a tab against the original. */
export interface Prototype extends Shot {
  /** Short tab name, e.g. "Structure". */
  tab: string;
  /** One sentence on what this iteration set out to do. */
  focus: string;
  /** Issues this iteration solved; `issue` links to the numbered audit item. */
  solves: { issue?: number; text: string }[];
  /** What this iteration left for the next one. */
  stillOpen?: string;
}

/** A cropped detail image shown inline in the audit. */
export interface Detail {
  src: string;
  width: number;
  height: number;
}

export interface AuditItem {
  title: string;
  problem: string;
  fix: string;
  before?: Detail;
  after?: Detail;
  /** Wide crops: stack before and after full-width instead of side by side. */
  wide?: boolean;
}

export interface CaseStudy {
  /** Anchor id on the case studies page. */
  id: string;
  /** Sets the order on the site, e.g. '02'. */
  number: string;
  /** Kept in the file but left off the site: no page, no menu entry. */
  hidden?: boolean;
  title: string;
  meta: string;
  /** One line for the home page preview card. */
  summary: string;
  /** Product name for the label above the headline; falls back to the part of `title` before ' — '. */
  name?: string;
  /** Case study page headline; falls back to `title`. A newline forces a line break on wide screens. */
  heading?: string;
  /** Longer intro for the case study page; falls back to `summary`. */
  lede?: string;
  /** Callout beside the lede that names the headline change and links to the first screen. */
  keyChange?: { lead: string; text: string; link: string };
  /** Link to a live demo of the app, shown under the facts row. */
  demoUrl?: string;
  /** Role, stack, timeline and team, shown in a row under the intro. */
  facts?: { label: string; value: string }[];
  /** Large screenshot at the end of the page header. */
  heroShot?: Shot;
  /** Tag before the hero caption; defaults to "Redesign". */
  heroLabel?: string;
  /** Context section: who uses the app, a flow diagram and the stages of the work. */
  context?: CaseContext;
  problem: string;
  approach: string;
  /** Optional list under "What I did": an intro line, the bullets, then a closing line. */
  approachList?: { intro: string; items: string[]; outro?: string };
  result?: string;
  status?: string;
  chips?: string[];
  /** Before / after pair shown large. */
  compare?: Shot[];
  audit?: AuditItem[];
  /** Prototype iterations shown as tabs. */
  progression?: Prototype[];
  /** Grouped screenshots of the work itself. */
  gallery?: GalleryGroup[];
  /** Screen-by-screen redesign: original on the left, new design on the right. */
  screens?: ScreenPair[];
  /** Feature-by-feature tour of how the screens work, for case studies that aren't redesigns. */
  walkthrough?: WalkthroughStep[];
  /** Key decisions and why, shown after the gallery. */
  decisions?: Principle[];
  /** What I'd do next, shown last. */
  next?: string;
}

export interface CaseContext {
  heading: string;
  paragraphs: string[];
  /** Steps of the optional flow diagram, top to bottom. */
  flow?: { icon: 'record' | 'tree' | 'review' | 'warehouse' | 'list' | 'ship'; title: string; sub?: string; outcomes?: boolean }[];
  roles?: { label: string; chips: string[] };
  /** Lead-in line shown above the stage cards. */
  stagesIntro?: string;
  /** Stage cards in the page header; leave out to show none. */
  stages?: { title: string; date: string; text: string }[];
}

export interface ScreenPair {
  title: string;
  /** Short intro under the title. Optional when `notes` carry the story. */
  caption?: string;
  /** The issue, what changed and why, shown in three columns under the screenshots. */
  notes?: { issue: string; changed: string; why: string };
  /** A task walked through before and after, shown as two numbered lists. */
  steps?: { task: string; before: string[]; after: string[] };
  /** Highlight this pair as the headline change. */
  featured?: boolean;
  /** Missing when there is no screenshot of the original; `beforeNote` describes it instead. */
  before?: Shot;
  beforeNote?: string;
  /** Missing until the new design is ready. */
  after?: Shot;
  /** Screens added by the redesign that have no original counterpart, shown under the pair. */
  extras?: Shot[];
  /** Show the original and `extras` side by side, then the redesign full width below. */
  stackRedesign?: boolean;
}

/** One feature in a walkthrough: screenshots, then what it does, how to use it and why it works that way. */
export interface WalkthroughStep {
  title: string;
  /** Screenshots in the order the steps reach them; the first sits beside the steps. */
  shots: Shot[];
  /** What the feature is for, in a sentence or two. */
  what: string;
  /** How to use it, as a numbered list. */
  steps: string[];
  /** Why it works this way, shown under the last screenshot. */
  why: string;
  /** Reasons it's the best choice, listed under `why`, which then introduces them. */
  reasons?: string[];
}

export interface GalleryGroup {
  title: string;
  note: string;
  /** Show shots at their natural size, one per row on small screens (boards, sheets). */
  natural?: boolean;
  /** Apps shown as examples of many: the case study's chips are listed, these highlighted. */
  examples?: string[];
  shots: Shot[];
}

export interface Job {
  role: string;
  company: string;
  location?: string;
  period: string;
  /** Full-time, Part-time, Internship… */
  kind?: string;
  bullets: string[];
}

export const profile = {
  name: 'Gilok Choi',
  initials: 'GC',
  /** Short role shown beside the name in the header. */
  role: 'UX Engineer / Front-End Developer',
  title: 'UX Engineer / Front-End Developer',
  location: 'Long Island, New York',
  email: 'choigilok@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/gilok-choi-13b859235/',
  // Résumé files live in /public/resume.
  resumeUrl: 'resume/Gilok_Choi_Resume.pdf',
  resumeDocxUrl: 'resume/Gilok_Choi_Resume.docx',
};

export const heroStats: Stat[] = [
  { value: '15+', label: 'years designing and building for the web' },
  { value: '12+', label: 'years leading front-end work at OMSC' },
  { value: '50+', label: 'internal applications designed and shipped' },
  { value: '10+', label: 'public websites, blogs and intranets' },
];

export const principles: Principle[] = [
  {
    title: 'Prototype Fast',
    text: 'I turn ideas into clickable prototypes early, so users and stakeholders react to something real before anything gets built. I start in Figma and other rapid-prototyping tools, and lately build high-fidelity prototypes in code with Claude.',
  },
  {
    title: 'Ship Production Code',
    text: 'I build the design myself in Angular, TypeScript and Tailwind CSS: accessible, responsive, reusable components wired to REST services, so what ships matches what was tested.',
  },
  {
    title: 'Measure and Improve',
    text: 'I watch how people use what shipped, then improve usability, accessibility and speed based on evidence. On public websites that means GA4, Microsoft Clarity and Lighthouse; on internal apps, ongoing feedback from the people who use them every day. I collaborate with other departments, including marketing, so each improvement targets what their teams actually need.',
  },
  {
    title: 'Systemize',
    text: 'I designed and built one design system for our internal apps: color, type and spacing tokens, usage rules, and an Angular starter kit of shared components. Seven apps run on it, and every new one starts consistent instead of from scratch.',
  },
];

export const webWork: WebWork[] = [
  {
    title: 'MAS Website',
    description:
      'The car-buying program for U.S. military and State Department personnel serving overseas. I build every page, from vehicle shopping and trade-ins to order tracking, with content from Contentful and live data from REST APIs.',
    stack: ['Angular', 'TypeScript', 'Bootstrap', 'Contentful', 'REST APIs'],
    url: 'https://militaryautosource.com',
    domain: 'militaryautosource.com',
    screenshot: 'images/mas-home.jpg',
  },
  {
    title: 'IAS Website',
    description:
      'I took this site bilingual. With Angular localization, I launched a full Spanish version of every page from the same codebase as the English site, so newcomers buying a car in the U.S. can shop in their own language.',
    stack: [
      'Angular',
      'Angular Localization',
      'TypeScript',
      'Bootstrap',
      'Contentful',
      'REST APIs',
    ],
    url: 'https://intlauto.com',
    domain: 'intlauto.com',
    screenshot: 'images/ias-home.jpg',
  },
  {
    title: 'Company Intranet',
    description:
      'The company’s internal site for employees. I’ve built it three times on three platforms as the business and its technology evolved, and keep adding sections as needs change.',
    platforms: ['IBM WebSphere', 'Microsoft SharePoint', 'Liferay + WildFly'],
    stack: [],
  },
  {
    title: 'Company Blogs',
    description:
      'Public WordPress blogs for the company’s brands. I develop and maintain their templates, themes and plugins, keeping design, functionality and performance consistent across all of them.',
    links: [
      {
        label: 'IAS Blog',
        url: 'https://blog.intlauto.com/',
        thumb: 'images/blogs/ias-blog.jpg',
      },
      {
        label: 'MAS Blog',
        url: 'https://blog.militaryautosource.com/',
        thumb: 'images/blogs/mas-blog.jpg',
      },
      {
        label: 'Relocate USA',
        url: 'https://relocateusa.com/',
        thumb: 'images/blogs/relocate-usa.jpg',
      },
    ],
    stack: [],
  },
];

export const apps: InternalApp[] = [
  {
    title: 'Customer Order Inquiry',
    description:
      'A read-only tool that puts a customer’s orders, shipping, payments and history on one page, so staff can answer a call without switching between four systems. The company design system’s starter kit was extracted from it.',
    tags: ['Claude Design', 'Prototyping', 'Angular', 'TypeScript', 'Tailwind CSS', 'REST Service'],
    demoUrl: 'demos/customer-order-inquiry/',
  },
  {
    title: 'Custom Email System',
    description:
      'Staff pick an order and an approved template, and the email fills in the customer and order details before it’s sent. Editors build and manage the templates themselves, and every sent email is logged against its order.',
    tags: ['Angular', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'Zod', 'REST APIs'],
    demoUrl: 'demos/on-demand-email-system/',
  },
  {
    title: 'Task Management System',
    description:
      'Replaces the legacy BPM task list for 500+ people in Accounting, Finance and Logistics. Staff claim work from their team queue, open several tasks side by side in tabs, leave notes, and release or reassign what they can’t finish. Sign-in runs through a server-side session, so the browser never holds a token.',
    tags: ['Angular', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'Azure AD', 'Microsoft Graph', 'REST APIs'],
    demoUrl: 'demos/task-list/',
  },
];

const inv = 'images/inventory/';
const detail = (name: string, width: number, height: number): Detail => ({
  src: `${inv}detail-${name}.webp`,
  width,
  height,
});

const ds = 'images/design-system/';
const dsShot = (
  file: string,
  label: string,
  caption: string,
  width = 1440,
  height = 900,
): Shot => ({
  src: `${ds}${file}.webp`,
  label,
  caption,
  width,
  height,
});

const dt = 'images/doctree/';
/** All DocTree screenshots are 2162 × 1352. */
const dtShot = (file: string, label: string, caption: string): Shot => ({
  src: `${dt}${file}.webp`,
  label,
  caption,
  width: 2162,
  height: 1352,
});
const dtPair = (
  name: string,
  title: string,
  notes: { issue: string; changed: string; why: string },
  shotCaptions: [string, string],
  extras?: Shot[],
  stackRedesign?: boolean,
): ScreenPair => ({
  title,
  notes,
  before: dtShot(`before-${name}`, `Original · ${title}`, shotCaptions[0]),
  after: dtShot(`after-${name}`, `Redesign · ${title}`, shotCaptions[1]),
  extras,
  stackRedesign,
});

const vm = 'images/vehicle-management/';
/** All Vehicle Management screenshots are 2160 × 1350, shown with sample data. */
const vmShot = (file: string, label: string, caption: string): Shot => ({
  src: `${vm}${file}.webp`,
  label,
  caption,
  width: 2160,
  height: 1350,
});

const allCaseStudies: CaseStudy[] = [
  {
    id: 'doctree',
    number: '01',
    title: 'Document Management System — From a Collapsible Tree to a One-Click Filter Sidebar',
    heading: 'From a Collapsible Tree\nto a One-Click Filter Sidebar',
    meta: 'Document management · Redesign · Angular rebuild',
    summary:
      'I redesigned an internal document management app and rebuilt its front end in Angular. The biggest change is how people find documents: instead of opening and closing a tree of groups, they pick a field, such as document type, customer account or sale order, check as many values as they need, and get one table.',
    lede: 'I redesigned an internal document management app and rebuilt its front end in Angular. The biggest change is how people find documents. Instead of opening and closing a tree of groups, they pick a field, such as document type, customer account or sale order, check as many values as they need, and get one table. Along the way, editing stopped creating duplicate records, and every existing link kept working.',
    facts: [
      { label: 'My role', value: 'UX design and front-end development' },
      {
        label: 'Team',
        value: 'Me and 3–4 developers, working with the staff who review documents every day',
      },
      { label: 'Timeline', value: 'Sept 3 – Oct 27, about 8 weeks' },
      { label: 'Stack', value: 'Angular, TypeScript, Tailwind CSS' },
    ],
    demoUrl: dmsDemoUrl,
    context: {
      heading: 'The App and the People Who Use It',
      paragraphs: [
        'Document Management System stores the documents attached to records in the company’s ERP system, across more than 300 document types. People open it from a link in the ERP, find the documents for one record, review them, and accept or reject each one. Administrators decide which roles can see which document types.',
        'Access is role-based. Some people can see every document type, others only the types assigned to them, and a small group manages the settings. The original interface was built on DevExtreme’s paid grid as a collapsible tree: documents grouped by type, each group expanded by hand.',
      ],
      stagesIntro: 'I worked in four stages, each shippable on its own:',
      stages: [
        {
          title: 'Redesign',
          date: 'Sept 3 – Oct 14',
          text: 'Filter sidebar and flat Documents table in place of the tree, plus new navigation and page frame, built in the existing server-rendered pages.',
        },
        {
          title: 'Remove DevExtreme',
          date: 'Oct 15',
          text: 'Replaced the paid DevExtreme collapsible table with my own table, so no license key or vendor CDN.',
        },
        {
          title: 'Move to Angular',
          date: 'Oct 15 – Oct 21',
          text: 'Rebuilt every page as typed components behind the same URLs, and fixed the bugs an audit turned up.',
        },
        {
          title: 'Design System',
          date: 'Oct 27',
          text: 'Design tokens and one shared style for buttons, cards, dialogs and search boxes.',
        },
      ],
    },
    heroShot: dtShot(
      'after-search-results',
      'The Documents page today',
      'The sidebar on the left filters by document type or any other field. Check as many values as you need, and the results fill one table.',
    ),
    problem:
      'Document Management System stores the documents attached to ERP records across more than 300 document types. People open it from a link in the ERP, find the documents for one record, review them, and accept or reject each one. The original grouped documents in a collapsible tree, one group per type, so finding anything meant expanding a group, scanning it, collapsing it and moving to the next. Status icons had no labels, editing created duplicate records, and failed uploads looked successful.',
    approach:
      'A filter sidebar replaced the collapsible tree. People choose a field to filter by (document type, status, customer account, sale order, invoice, vendor, purchase order, product or VIN), and every value is a checkbox with its document count, so they can check one value or any number together and see them in one table. Above the table, tabs for To Review, Rejected, Accepted and All are always on screen with their counts, so people always see each document’s review state and know their next step. Editing a document used to mean a menu and two separate pop-ups: one to change its type and the other to add its properties. Now one side panel holds all of it, with the type, the status and the properties together.',
    approachList: {
      intro: 'I worked in four stages, each shippable on its own:',
      items: [
        'The redesign, built on the existing pages.',
        'Replacing the paid DevExtreme grid with my own table.',
        'Rebuilding every page in Angular (strict TypeScript, signals) behind the same URLs.',
        'A small design system.',
      ],
      outro:
        'Before the rebuild I audited every behaviour of the old pages, so each one was kept or fixed on purpose.',
    },
    result:
      'Finding documents across several types went from an open-scan-close loop repeated for every type to two steps: check the types you need, read one table. Editing no longer creates duplicate records, all 11 Documents URLs still work so ERP links are untouched, and the paid DevExtreme library is gone. 1,056 automated tests cover the new code at 100% line, branch and function coverage.',
    chips: [
      'UX research',
      'Interaction design',
      'Angular',
      'TypeScript',
      'Tailwind CSS',
      'Design system',
      'Testing',
    ],
    screens: [
      {
        title:
          'Biggest Improvement · Finding Documents: From Opening and Closing Groups to Checking Boxes',
        featured: true,
        before: dtShot(
          'before-search-results',
          'Original · Collapsible tree',
          'A collapsible tree: one group per document type, opened and closed by hand.',
        ),
        after: dtShot(
          'after-search-results',
          'Redesign · Filter sidebar',
          'Pick a field to filter by, then check as many values as you need. Each value shows its count.',
        ),
        extras: [
          dtShot(
            'after-sidebar-collapsed',
            'New · Collapsible sidebar',
            'Need more room? The sidebar folds to a thin strip and stays that way next visit.',
          ),
        ],
        notes: {
          issue:
            'The original page grouped documents in a collapsible tree, one group per document type. To find something, people expanded a group, scanned it, collapsed it and moved to the next one. Looking at two or three types meant keeping several groups open and scrolling between them. Every search cost clicks and memory: which group was it in, and which groups had I already checked?',
          changed:
            'I replaced the tree with a filter sidebar beside one flat table. A dropdown at the top of the sidebar sets what to filter by: document type, status, or any record field such as customer account, sale order, invoice, vendor, purchase order, product or VIN. Every value of that field is a checkbox with its document count. Check one value to see only those documents, or check as many as you need to see them together. Text search and a date range sit in the same sidebar. Whatever is filtered, the To Review, Rejected, Accepted and All tabs above the table stay in view and update their counts. When the table needs more width, the sidebar collapses to a thin strip, and the browser remembers that choice.',
          why: 'People choose what they want to see instead of digging for it. One click replaces an open-scan-close loop, the counts show where documents are before anyone clicks, and the table can take the full width whenever it’s needed. It saves physical effort (clicks and scrolling) and mental effort (remembering where you’ve been).',
        },
        steps: {
          task: 'Finding documents of several types',
          before: [
            'Find the first type’s group in the tree.',
            'Expand it and scan the rows.',
            'Collapse it, or scroll past it.',
            'Repeat for every other type you need.',
            'Keep track of which groups you’ve already checked.',
          ],
          after: ['Check every type you need in the sidebar.', 'Read one table.'],
        },
      },
      {
        title: 'Documents · The Table Didn’t Say What Needed Review',
        before: dtShot(
          'before-search-results',
          'Original · Status icons and columns',
          'Unlabelled status icons; columns cut off on the right.',
        ),
        after: dtShot(
          'after-columns-menu',
          'Redesign · Review tabs and Columns menu',
          'Review-state tabs with counts, a legend and a Columns menu.',
        ),
        notes: {
          issue:
            'Each document’s status was just an icon with no label, and two of the icons were different ✕ marks, so people had to guess what each one meant. Documents still waiting for review were mixed in with finished ones, with no way to see only the ones left to do. The table was wider than the screen and every column always showed. The info box in the top corner used database names such as customer_account_id instead of plain labels.',
          changed:
            'Tabs above the table sort documents by where they are in review, each with a count: To Review 43, Rejected 8, Accepted 6, All 57. The counts update as people filter. A legend gives every status icon a name, and the info box uses plain labels. When the table scrolls sideways, the first columns stay in place. Empty cells show a dash, and a Columns menu lets people hide any column except Document.',
          why: 'Where a document is in review tells people what to do next: To Review needs a decision, Rejected needs follow-up, and Accepted is done. With the tabs, reviewers start with the work still waiting for them, every status has a name, and people choose which columns they need.',
        },
      },
      dtPair(
        'nav-menu',
        'Every Page · Navigation Was Hidden and the Header Was Noisy',
        {
          issue:
            'The page links were hidden in a side drawer behind the ☰ icon. The header had four buttons in three colours (Administration, ID, My profile, Sign-out), and the title said the app’s name twice: “OMSG Document Management Service: OMSG DMS: Home”. The signed-in email sat on its own below the header.',
          changed:
            'The links moved into the header as three menus: Home, Administration and Account (ID, Profile, Log out). The section you are in is underlined, the page name sits once next to the logo, and the signed-in name moved into the header. In the Administration menu, each user group has a short description, such as “Restricted to assigned types”.',
          why: 'Every page is one click away instead of behind a drawer, people can always see which section they are in, and admins can tell the three user groups apart before opening one.',
        },
        ['Pages live in a hamburger drawer.', 'Menus in the header, with user-group descriptions.'],
      ),
      dtPair(
        'home',
        'Home · The Search Form Buried Its Main Action',
        {
          issue:
            'The form was split into four boxed groups under a large heading, and the Submit button was below the fold on a laptop screen.',
          changed:
            'One card with labelled sections and helper text next to each label. The Search button sits at the top right of the card.',
          why: 'The one action on the page is always visible, and there is less to scroll past.',
        },
        ['Submit sits below the fold.', 'One card, Search always in view.'],
      ),
      dtPair(
        'edit',
        'Documents · Two Separate Pop-Ups Became One Edit Panel',
        {
          issue:
            'The pencil icon opened a dropdown menu over the status column. It mixed two kinds of options. Status actions ran straight from the menu: Approve, Cancel Approval, and Reject with a reason (Insufficient Information, Illegible or Incorrect Document provided). Change Document Type and Add Document Properties each opened their own pop-up instead. So reviewing one document could mean opening the menu three times: once for the type, once for the properties, once for the decision. The properties pop-up (“Add New Document Properties”) also opened with every field empty and an Add button, so a correction was entered as a new set of properties rather than an edit of the existing values. I found this in an audit of every behaviour on the page before the rebuild.',
          changed:
            'The pencil now opens one side panel beside the table, with everything for that document in one place. It shows the file name, upload date and uploader, then three sections: Document Type, Status (an action list, with the current status shown) and Document Properties. People can pick an action and correct the properties without leaving the panel. Each section has its own Save, fields come pre-filled, and Save updates the existing record.',
          why: 'Reviewing a document usually means checking its details and then deciding, so both belong together. One panel replaces the menu and its two pop-ups, the table stays visible beside it, and no duplicate records pile up unnoticed.',
        },
        [
          'Step 1: the pencil opens a dropdown: status actions run from the menu; Change Document Type and Add Document Properties each open a pop-up.',
          'One side panel next to the table: actions and properties together, each section pre-filled with its own Save.',
        ],
        [
          dtShot(
            'before-properties',
            'Original · Properties form',
            'Step 2: Add Document Properties opens its own pop-up, with every field empty and an Add button.',
          ),
        ],
        true,
      ),
      {
        ...dtPair(
          'upload',
          'Documents · Uploads Looked Successful Even When They Failed',
          {
            issue:
              'The upload dialog scrolled inside itself, the File field was below its fold, and the type was a plain dropdown of about 300 options. Any server response closed the dialog as if the upload had worked.',
            changed:
              'A compact form with File first and a searchable type picker. When an upload fails, the dialog stays open and says why. The server enforces a list of allowed file types and a 10 MB limit.',
            why: 'Fewer steps, and people know whether their document actually arrived.',
          },
          ['A tall dialog; the File field is out of view.', 'A compact form with File first.'],
        ),
        /* One redesign shot: the form with its searchable type picker open. */
        after: dtShot(
          'after-upload-type-picker',
          'Redesign · Documents · Uploads Looked Successful Even When They Failed',
          'A compact form with File first and a searchable picker for 300+ document types.',
        ),
      },
      dtPair(
        'admin-home',
        'Administration · The Admin Landing Page Didn’t Explain Itself',
        {
          issue:
            'A large green tile sat next to three blue buttons in a different style, with nothing to say what each one managed.',
          changed:
            'Two matching cards, each with a one-line description and the same button style.',
          why: 'Administrators can tell the options apart before clicking.',
        },
        ['One green tile, three blue buttons.', 'Two matching cards with descriptions.'],
      ),
      dtPair(
        'document-types',
        'Administration · Admin Tables Had No Count, No Add Button and a Typo',
        {
          issue:
            'The grids had a filter icon on every column but no record count and no visible way to add an entry. One header read “Acccess Level”.',
          changed:
            'A search box, a record count (“306 out of 306”), Columns and Add buttons, sortable headers, and the same table style as the Documents page. The typo is gone.',
          why: 'Admin pages work like the rest of the app, so there is one table to learn.',
        },
        ['Document types: filter icons, no count.', 'Search, “306 out of 306”, Columns and Add.'],
        [
          dtShot(
            'before-role-mapping',
            'Original · Role mapping',
            'Role mapping, with “Acccess Level”.',
          ),
          dtShot(
            'after-role-mapping',
            'Redesign · Role mapping',
            'The same table style as Documents.',
          ),
        ],
      ),
      {
        title: 'People Without a Role · A Blank “Forbidden” Page for New Users',
        beforeNote: 'A blank page with only the word “Forbidden”',
        after: dtShot(
          'after-no-access',
          'Redesign · No access',
          'A card that explains what happened.',
        ),
        notes: {
          issue:
            'Someone who signed in without a Document Management System role got a blank page with the single word “Forbidden”.',
          changed:
            'A card that says the account does not have a Document Management System role yet, and a way back to Home.',
          why: 'Anyone without access yet sees this page first. It now tells them what is wrong instead of looking like a crash.',
        },
      },
    ],
  },
  {
    id: 'mas-inventory',
    number: '04',
    hidden: true,
    title: 'MAS Inventory — Redesigning the Sales Team’s Vehicle Search',
    heading: 'Redesigning the Sales Team’s Vehicle Search',
    meta: 'UX audit · Prototyping · Design system',
    summary:
      'A 10-point UX audit of the sales team’s vehicle search, and four prototypes that fix it.',
    facts: [
      { label: 'My role', value: 'UX audit, design and prototyping' },
      { label: 'Team', value: 'Me and 3–4 developers, working with the sales team' },
      { label: 'Timeline', value: 'Dec 2026 – ongoing' },
      { label: 'Stack', value: 'Angular, TypeScript, Tailwind CSS' },
    ],
    problem:
      'Promo badges covered the vehicle photos, and the price sat a full card-width away from the vehicle name. Pricing details changed from card to card, and Stock numbers and VINs were grey fine print. The filter sidebar clipped its own counts and showed database codes like MAS_ON_BASE. Only about 2½ vehicles fit on screen.',
    approach:
      'Audited the screen and iterated through four prototypes on the company design system. Moved badges off the photo and put name and price in one header bar. Made MSRP and savings consistent on every card. Gave Stock, VIN and arrival date a labeled column with copy buttons and color-coded stock age. Rebuilt the filters with collapsible sections, a price slider and counts that fit.',
    result:
      'Prototype 4 is the current direction: about 60% more vehicles per screen with no information lost, and the details sales staff look up most are labeled and one click to copy.',
    compare: [
      {
        src: `${inv}original.webp`,
        label: 'Before · Original',
        caption:
          'Badges cover the photo, price sits far from the name, Stock and VIN are fine print, and the filter sidebar clips its counts. (Stock numbers and VINs blurred.)',
        width: 1339,
        height: 905,
      },
      {
        src: `${inv}prototype-4.webp`,
        label: 'After · Prototype 4',
        caption:
          'Copy buttons for Stock and VIN, color-coded stock age, badges beside the model line, and savings right under the price.',
        width: 1213,
        height: 826,
      },
    ],
    audit: [
      {
        title: 'Badges Cover the Vehicle Photo',
        problem:
          '“MAS Special”, “Clearance”, “Low mileage” and “New arrival” sit on top of the image and pile up, clashing with the dealer banner already printed in the photos.',
        fix: 'The photo keeps one round NEW / PRE-OWNED marker in the same spot on every card. Marketing badges move into the text as small labeled pills beside the model line.',
        before: detail('badges-before', 340, 255),
        after: detail('badges-after', 525, 175),
      },
      {
        title: 'Price Is Far From the Vehicle Name',
        problem:
          'The name is at the left of the card and the price is in a separate column on the far right, so matching a car to its price means reading across the whole card.',
        fix: 'Name and price share one header bar, so each card reads as one line: “2026 Chrysler Voyager … $44,542”.',
        before: detail('price-before', 983, 255),
        after: detail('price-after', 891, 183),
        wide: true,
      },
      {
        title: 'Pricing Details Change From Card to Card',
        problem:
          'One card shows only savings, one shows the price alone, and one shows MSRP plus savings, so sales staff can’t compare deals at a glance.',
        fix: 'Every card shows the same three things in the same place: price, MSRP with destination, and a green “Save $X” chip.',
        before: detail('pricing-before', 215, 284),
        after: detail('pricing-after', 207, 222),
      },
      {
        title: 'Specs Run Together as One Line of Text',
        problem:
          '“10,532 mi AWD 6 Cylinder Engine ● Black 23/32 mpg” has no structure, so comparing cars down the list is slow.',
        fix: 'Mileage, drivetrain and mpg become fixed-width chips that line up from card to card. Engine and color get their own rows with icons.',
        before: detail('specs-before', 424, 120),
        after: detail('specs-after', 360, 72),
      },
      {
        title: 'Stock Number, VIN and Arrival Date Are Fine Print',
        problem:
          'They’re tiny grey text that wraps mid-phrase, yet staff look them up constantly. (Blurred here.)',
        fix: 'A labeled Stock / VIN / Arrived column with copy buttons. Days in stock is color-coded: amber for aging inventory, teal for new arrivals.',
        before: detail('stock-before', 424, 45),
        after: detail('stock-after', 340, 72),
      },
      {
        title: 'The Location Layout Breaks',
        problem:
          'The pin icon sits alone on one line with the address wrapped below it, and on/off-base status is a separate tag at the top of the card.',
        fix: 'One row holds the PX On-Base / AX Off-Base tag, the pin, the city and the facility.',
        before: detail('location-before', 424, 50),
        after: detail('location-after', 550, 40),
        wide: true,
      },
      {
        title: 'The Filter Sidebar Is Clipped and Shows Internal Codes',
        problem:
          'Inventory counts are cut off (“Used (”), the sidebar scrolls sideways, and database codes like MAS_ON_BASE show to users.',
        fix: 'A base dropdown plus an All / New / Used toggle whose counts fit. Sections open and close, less-used filters start closed, and makes with zero vehicles are greyed out.',
        before: detail('filters-before', 278, 210),
        after: detail('filters-after', 220, 130),
      },
      {
        title: 'The Price Filter Needs Typing',
        problem: 'Empty min and max boxes give no hint of the price range in stock.',
        fix: 'A range slider preset to the inventory’s real range, $24,980 to $68,450.',
        before: detail('slider-before', 278, 80),
        after: detail('slider-after', 220, 90),
      },
      {
        title: 'Few Vehicles Fit on Screen',
        problem: 'Each card is about 255px tall, so only about 2½ vehicles fit in one screen.',
        fix: 'Tighter cards show 4 to 4½ vehicles in about the same height — around 60% more per screen, with no information lost. Compare the full screens above.',
      },
      {
        title: 'Weak Branding and Floating Actions',
        problem:
          'The white header has no brand mark, and the PDF and View vehicle buttons float at the bottom of a tall price column.',
        fix: 'A navy header with a logo and the search inside it. A small PDF icon button sits beside the primary “View Vehicle ›” button at the bottom-right of each card.',
        before: detail('header-before', 1339, 70),
        after: detail('header-after', 1154, 44),
        wide: true,
      },
    ],
    progression: [
      {
        src: `${inv}prototype-1.webp`,
        label: 'Prototype 1 · Structure',
        tab: 'Structure',
        caption:
          'Spec chips, a labeled Stock / VIN / Arrived column, collapsible filter sections and a price range slider.',
        width: 1198,
        height: 849,
        focus: 'Rebuilt the vehicle card and the filter sidebar from the ground up.',
        solves: [
          {
            issue: 1,
            text: 'Badges come off the photo. It keeps one round NEW / PRE-OWNED marker, and marketing badges move to the top-right of the card text.',
          },
          {
            issue: 4,
            text: 'Mileage, drivetrain and mpg become chips that line up from card to card. Engine and color get their own rows.',
          },
          {
            issue: 5,
            text: 'Stock number, VIN and arrival date get their own labeled column instead of grey fine print.',
          },
          {
            issue: 6,
            text: 'Pin, city and facility sit on one row with the PX On-Base / AX Off-Base tag.',
          },
          {
            issue: 7,
            text: 'A base dropdown and an All / New / Used toggle replace the clipped rows. Sections open and close, and zero-count makes are greyed out.',
          },
          { issue: 8, text: 'A price range slider replaces the empty min and max boxes.' },
          { issue: 9, text: 'Tighter cards fit about 4½ vehicles per screen instead of 2½.' },
          {
            issue: 10,
            text: 'A navy header with a logo and the search inside it. A PDF icon button sits beside “View Vehicle”.',
          },
        ],
        stillOpen: 'The price still sits in its own column, away from the vehicle name.',
      },
      {
        src: `${inv}prototype-2.webp`,
        label: 'Prototype 2 · Scanning',
        tab: 'Scanning',
        caption: 'Name and price share one header bar, so each vehicle reads as a single line.',
        width: 1176,
        height: 850,
        focus: 'Made each card readable in one glance, left to right.',
        solves: [
          {
            issue: 2,
            text: 'Name and price share a header bar across the top of the card, so “2026 Audi Q3 … $46,290” reads as one line.',
          },
          {
            text: 'Status badges and the base tag line up in one row above the specs, so a vehicle’s status reads in one place.',
          },
        ],
        stillOpen:
          'MSRP and savings are still small text under the price, and days in stock is plain text.',
      },
      {
        src: `${inv}prototype-3.webp`,
        label: 'Prototype 3 · Pricing',
        tab: 'Pricing',
        caption:
          'Every card shows MSRP and savings the same way, and days in stock becomes a chip.',
        width: 1182,
        height: 830,
        focus: 'Made the pricing read the same way on every card.',
        solves: [
          {
            issue: 3,
            text: 'Pricing becomes labeled rows — “MSRP w/ dest.” and “You save” — in the same place on every card.',
          },
          {
            issue: 5,
            text: 'Days in stock becomes a chip next to the arrival date, so aging inventory stands out.',
          },
          { text: 'Badges move to the right of the card, away from the specs.' },
        ],
        stillOpen: 'Staff still have to select Stock and VIN by hand to copy them.',
      },
      {
        src: `${inv}prototype-4.webp`,
        label: 'Prototype 4 · Daily use',
        tab: 'Daily Use',
        caption:
          'Copy buttons for Stock and VIN, color-coded stock age, badges beside the model line, and savings right under the price.',
        width: 1213,
        height: 826,
        focus:
          'Tuned the card for the tasks sales staff repeat all day. This is the current direction.',
        solves: [
          {
            issue: 5,
            text: 'Copy buttons next to Stock and VIN — one click instead of selecting text.',
          },
          {
            issue: 5,
            text: 'Days in stock is color-coded: amber for aging inventory, teal for new arrivals, so managers spot slow sellers.',
          },
          {
            issue: 3,
            text: 'MSRP and a green “Save $X” chip sit directly under the price in the header.',
          },
          { issue: 1, text: 'Marketing badges move beside the model line in the header.' },
          { issue: 6, text: 'The base tag moves into the location row.' },
        ],
      },
    ],
  },
  {
    id: 'design-system',
    number: '03',
    title: 'Design System — One Shared System Behind Seven Internal Apps',
    name: 'Design System',
    heading: 'A Design System for Internal Applications',
    meta: 'Design system · Angular · Claude AI',
    summary: 'One shared design system and Angular starter kit, now behind seven internal apps.',
    lede: 'The company moved to Microsoft Dynamics 365 and is replacing its legacy internal apps with new ones built around it. With many apps being rebuilt at once, we needed them to look and work the same, so I designed and built one shared design system and Angular starter kit. Seven apps run on it, and building a simple app, from design through development, went from at least two to three months to under one.',
    facts: [
      { label: 'My role', value: 'Designed and built it end to end' },
      { label: 'Team', value: 'Solo' },
      { label: 'Stack', value: 'Angular, Tailwind CSS, Claude AI' },
    ],
    problem:
      'The company started moving to Microsoft Dynamics 365 last year, and every legacy app is being rebuilt to work with it. Those apps had been built one at a time with no shared standard: each looked and behaved differently, and even a simple one took at least two to three months to design and build. Rebuilding every app that way would repeat both the inconsistency and the cost.',
    approach:
      'Designed and built the system end to end in Claude AI — brand, color, type, spacing, tokens and usage rules. Extracted a portable starter kit from the Customer Order Inquiry tool with five shared Angular components: button, badge, section card, field list and progress steps.',
    result:
      'Building a simple app, from design through development, dropped from at least two to three months to under one month. Seven of the new apps run on the system so far, more are in development, and every new one starts from the same kit.',
    decisions: [
      {
        title: 'Closed Sets, Not Free Values',
        text: 'Every color, font size, radius and gap comes from a named list. Arbitrary values like text-[13px] had been the biggest source of drift between apps, so the rule is to round to the nearest step, or add a step on purpose, never inline a new one.',
      },
      {
        title: 'Extracted From a Shipped App',
        text: 'I didn’t design the system in the abstract. I built Customer Order Inquiry first, then pulled out the tokens and components it actually used. Every value in the kit was already working in a real app before it became a rule.',
      },
      {
        title: 'Rules Written for People and for AI',
        text: 'The kit ships with a CLAUDE.md file of usage rules, including a component-first rule: use the shared Button or Badge before writing markup. Developers and Claude read the same rules, so AI-assisted code stays on the system too.',
      },
    ],
    next: 'Next, I’d bring every text and status color up to WCAG AA contrast (the footnote grey and two status colors fall short today), add visible focus states to the shared components, and publish the kit as a versioned package so apps get updates instead of copies.',
    chips: [
      'Custom Email System',
      'Customer Order Inquiry',
      'Document Management',
      'Operations Dashboard',
      'Task List',
      'Vehicle Management',
      'Vendor Disbursement',
    ],
    gallery: [
      {
        title: 'Foundations',
        note: 'Every value comes from a named, closed set: one primary blue, seven inks, six surfaces, a seven-step type scale and Tailwind’s default spacing. No one-off sizes or colors.',
        natural: true,
        shots: [
          dsShot(
            'foundations-color',
            'Color',
            'Brand colors, ink, surfaces and status pills.',
            1816,
            1186,
          ),
          dsShot(
            'foundations-type',
            'Type',
            'Inter for the interface, IBM Plex Mono for every number, on a fixed scale from 10 to 21px.',
            1816,
            916,
          ),
          dsShot(
            'foundations-layout',
            'Spacing, radius and elevation',
            'Spacing steps, three radii, five shadows, the app header and Font Awesome icons.',
            1816,
            1280,
          ),
        ],
      },
      {
        title: 'Components',
        note: 'The five shared Angular components each new app starts with. They replaced button and status-pill markup that had been copied by hand into about 10 feature files.',
        natural: true,
        shots: [
          dsShot(
            'components',
            'Shared components',
            'Button (six variants and two sizes), Badge, SectionCard, FieldList and ProgressSteps.',
            1440,
            292,
          ),
        ],
      },
      {
        title: 'In Use: Four Apps on the System',
        note: 'Four different apps with different jobs, but the same look and feel, built from the same reusable components. Shown with sample data.',
        examples: ['Customer Order Inquiry', 'Document Management', 'Task List'],
        shots: [
          dsShot(
            'app-summary',
            'Customer Order Inquiry',
            'Look up a customer’s orders: one card per order, with a FieldList and a progress column. The starter kit was extracted from this app.',
          ),
          {
            src: 'images/doctree/after-search-results.webp',
            label: 'Document Management',
            caption: 'Find and review documents: a filter sidebar and one results table.',
            width: 2162,
            height: 1352,
          },
          dsShot(
            'app-task-list',
            'Task List',
            'Work through a task queue: filters, Button variants and status color.',
          ),
          dsShot(
            'app-mas-inventory',
            'MAS Inventory',
            'Search vehicles in stock: a filter sidebar and vehicle cards with price, specs and location.',
          ),
        ],
      },
    ],
  },
  {
    id: 'vehicle-management',
    number: '02',
    title: 'Vehicle Management — From the Processing Center to the Ship',
    name: 'Vehicle Management · Transportation',
    heading: 'From the Processing Center to the Ship:\nDrag One, Transfer Many',
    meta: 'Transportation · Interaction design · Angular',
    summary:
      'The Transportation section of an internal vehicle logistics app, whose design and front end I built on my own in 2018: processing-center inventory at a glance, and a booking page where staff drag single vehicles onto a ship or transfer a batch to another sailing.',
    lede: 'Vehicle Management tracks every vehicle from factory order to overseas delivery. In 2018 I designed its Transportation section and built the whole front end on my own, with 2–3 back-end developers building the services behind it. Staff start at a processing center, where eight counters show every vehicle by stage, from arrived to in country. From there they open a booking and fill the ship. The Booking Detail page stays read-only until someone picks one of two modes: ‘Enable Movements’, to drag single vehicles on and off the booking, or ‘Enable Transfer’, to move a checked batch to another ship in one step. Each vehicle’s details and shipping dates are one click away.',
    facts: [
      { label: 'My role', value: 'UX design and front-end development' },
      {
        label: 'Team',
        value: 'Me on design and front end, with 2–3 back-end developers, working with the Transportation team',
      },
      { label: 'Timeline', value: '2018' },
      { label: 'Stack', value: 'Angular, TypeScript, Bootstrap' },
    ],
    context: {
      heading: 'From the Processing Center to the Ship',
      paragraphs: [
        'Vehicles ordered for overseas customers go to a stateside processing center, wait there for a ship, sail, and arrive in the destination country. Each processing center is a port with its own inventory: vehicles on their way in, vehicles that have arrived, some damaged or on hold, some ready to book, some already at the pier.',
        'A booking is space on one sailing from that port: a vessel, a voyage, a destination, a cut-off date and a sail date. Before the cut-off, Transportation staff fill each booking with vehicles that have arrived for that destination. When plans change, for example a vessel fills up or a sailing moves, they shift vehicles to another booking. Only Transportation admins see the buttons that change a booking, and only while it’s current: once the ship sails, the page allows only a sail-date correction and an export, and past sailings are read-only.',
      ],
      flow: [
        { icon: 'warehouse', title: 'Processing Center', sub: 'Inventory by stage, reports and FO# search' },
        { icon: 'list', title: 'Booking List', sub: 'Current, In Transit and Past sailings' },
        { icon: 'ship', title: 'Booking Detail', sub: 'Book, unbook and transfer vehicles' },
      ],
      roles: {
        label: 'Who can change a booking',
        chips: ['Transportation admins: edit', 'Everyone else: view'],
      },
    },
    problem:
      'Staff at each processing center need to know what’s on the lot and what can ship, then put the right vehicles on the right sailing. Booking itself is two very different jobs. Day to day, staff book vehicles one at a time as they arrive. When a sailing changes, they move several vehicles to another ship at once. Every change hits a live shipping record, and most visits are just to check, so the pages had to make both jobs quick without making it easy to book or unbook a vehicle by accident.',
    approach:
      'I built the section as one path, from a processing center’s inventory to a booking, and made the booking page read-only by default with each job behind its own mode, so making a change is always a deliberate choice. The two modes are the heart of the design. ‘Enable Movements’ lets staff drag a vehicle from one list to the other, so they see each change as they make it. ‘Complete Transfer’ turns a batch move into three visible choices: these vehicles, that ship, confirm.',
    approachList: {
      intro: 'How the pieces fit together:',
      items: [
        'Each processing center opens on eight counters, one per stage. Click one to list those vehicles; from Available For Booking, one button opens the center’s bookings.',
        'On a booking, ‘Enable Movements’ opens the available vehicles beside the booked ones. Drag a row across to book it or back to unbook it; each drop saves on its own.',
        '‘Enable Transfer’ swaps that list for the other current bookings at the port. Check the vehicles to move, pick one booking, then press ‘Complete Transfer’.',
        'Only one mode can be on at a time, and any FO# or VIN opens the vehicle’s details in a pop-up without leaving the page.',
      ],
    },
    result:
      'Staff see a processing center’s whole inventory as eight numbers and reach any group of vehicles in one click. Booking or unbooking a vehicle takes one drag that staff can watch happen, with no separate Save, and moving a batch to another ship takes three steps on one page: check the vehicles, pick the booking, press ‘Complete Transfer’. The section has been in use since 2018.',
    chips: ['Interaction design', 'Angular', 'TypeScript', 'Bootstrap', 'Drag and drop'],
    walkthrough: [
      {
        title: 'Processing Center to Booking · Find What’s Ready, Then Pick a Ship',
        shots: [
          vmShot(
            'processing-centers',
            'Step 1 · Processing Centers',
            'Pick the center the vehicles leave from. Each one also has its In-Transit and Booking reports one click away.',
          ),
          vmShot(
            'center-available',
            'Step 2 · Available For Booking',
            'Eight counters, one per stage, with Available For Booking selected. The list shows the vehicles ready to ship, and ‘Booking Vehicles’ sits above it.',
          ),
          vmShot(
            'booking-list',
            'Step 3 · Booking List',
            'The center’s current sailings, each with its cut-off, sail date and vehicle count. Click a Booking # to open it.',
          ),
        ],
        what: 'How staff get from “what’s on the lot” to the ship they’re filling, in four clicks.',
        steps: [
          'Start at Processing Centers and click the center the vehicles leave from.',
          'The center opens on eight counters showing its vehicles by stage: Arrived, Damaged / Hold, Available For Booking, Booked, In Transit To PC, At Pier, Shipped and In Country.',
          'Click Available For Booking. The list below shows every vehicle ready to ship, with arrival date, FO#, VIN, year, make, model and destination. A stop sign marks a damaged or held vehicle; hover it for the reason.',
          'Press ‘Booking Vehicles’. It appears only on this list, and it opens the center’s Booking List.',
          'Under Current, each sailing shows its vessel, voyage, destination, cut-off, sail date and how many vehicles are already booked. Click a Booking # to open Booking Detail.',
        ],
        why: 'The first question at a processing center is what’s ready to ship. The counters answer it before anyone reads a table, and each counter is also a filter. ‘Booking Vehicles’ only appears on the Available For Booking list, so the button shows up at the moment staff are looking at vehicles they can book, and the Booking List’s cut-off dates and vehicle counts help them pick the sailing to fill.',
      },
      {
        title: 'Booking Detail · Read-Only Until You Pick a Mode',
        shots: [
          vmShot(
            'booking-detail',
            'Booking Detail at rest',
            'The booking’s sailing details at the top, its vehicles below, and two mode buttons in between.',
          ),
        ],
        what: 'One page for one sailing: what’s booked on it and when it leaves. Until a mode is on, nothing can be dragged or checked.',
        steps: [
          'Booking Detail opens for the sailing you clicked in the Booking List.',
          'The top of the page shows the booking number, vessel, voyage, departure, destination, cut-off and the estimated and actual sail dates.',
          'Booked Vehicle(s) lists every vehicle on this sailing. Sort it by FO#, VIN, make or model.',
          '‘Enable Movements’ and ‘Enable Transfer’ sit above the list. Pick one to start changing the booking.',
        ],
        why: 'Most visits are to check a booking, not change it. Because the page opens read-only, a stray click or drag can’t book or unbook a vehicle by accident, and anyone who wants to change something has to choose which kind of change first.',
      },
      {
        title: 'Enable Movements · Drag Vehicles On and Off the Booking',
        shots: [
          vmShot(
            'movements-on',
            'Movements on',
            'Available Vehicle(s) opens on the left. Yellow marks a held vehicle and red a damaged one.',
          ),
          vmShot(
            'drag',
            'Dragging a vehicle',
            'A vehicle mid-drag from Available into Booked. A gap opens where it will land.',
          ),
        ],
        what: 'For the everyday job: putting vehicles on a sailing one at a time as they arrive, or taking one off.',
        steps: [
          'Press ‘Enable Movements’. The button turns blue and changes to ‘Disable Movements’.',
          'Available Vehicle(s) opens beside the booked list. It shows the vehicles at this processing center that are going to the same destination, earliest arrival first, with held and damaged vehicles color-coded.',
          'Drag a row into Booked Vehicle(s) to book it, or drag a booked row back to unbook it. A note under the list says “Drag and Drop Vehicles for Instant Moves.”',
          'Each drop saves on its own (booked or unbooked, with today as the assigned date), and both lists re-sort.',
          'Press ‘Disable Movements’ to lock the page again.',
        ],
        why: 'Movements usually happen one vehicle at a time: a vehicle arrives and goes on a ship, or one comes off. That’s why I made it a drag. Drag and drop is intuitive because staff see what they’re doing while they do it, and for one vehicle at a time nothing else is as quick, as clear or as easy to undo.',
        reasons: [
          'It matches how staff already think about a booking: vehicles waiting on one side, vehicles on the ship on the other. Booking a vehicle is moving it from one side to the other, the same move they’d make with cards on a board, so there’s nothing to learn and no instructions to read.',
          'They see the action as it happens. The row follows the pointer, and a gap opens in Booked Vehicle(s) where it will land, so before letting go staff know exactly which vehicle is moving and where it’s going.',
          'The result is on screen, not in a message. When they let go, the vehicle is in the other list and both lists re-sort, so the page itself shows that the booking changed. Nobody has to read a confirmation or trust that something happened behind the scenes.',
          'One gesture does the whole job. Picking the vehicle, choosing where it goes and saving the change are a single drag, instead of selecting a row, pressing a button and then pressing Save.',
          'Mistakes are cheap. A vehicle dropped in the wrong list is just as visible as a correct one, and the fix is the same move in reverse, so saving on every drop is safe.',
          'Every vehicle staff can drag is one they’re allowed to book. The Available list shows only vehicles at this processing center going to this booking’s destination, earliest arrival first, and held or damaged vehicles are colored before anyone picks them up.',
          'Both lists sit side by side, so while they work staff can compare what’s still waiting with what’s already on the ship.',
          'Dragging only works after ‘Enable Movements’ is pressed, so scrolling, clicking or checking a booking can’t move a vehicle by accident, and ‘Disable Movements’ locks the page again.',
        ],
      },
      {
        title: 'Complete Transfer · Move a Batch to Another Booking',
        shots: [
          vmShot(
            'transfer',
            'Transfer mode',
            'Two vehicles checked and booking BK7003 picked, ready for ‘Complete Transfer’.',
          ),
        ],
        what: 'For when a sailing changes: moving several booked vehicles to a different ship in one step.',
        steps: [
          'Press ‘Enable Transfer’. It changes to ‘Complete Transfer’, and movements switch off.',
          'Current Booking List replaces the available vehicles. It lists the other bookings at this processing center that haven’t sailed yet, with vessel, destination and sail date.',
          'Checkboxes appear on Booked Vehicle(s). Check the vehicles to move, or use the header box to check them all.',
          'Pick the booking to move them to, then press ‘Complete Transfer’. The vehicles go to that booking in one request and drop off this list.',
          'If no booking is picked, “Please, select booking #” appears in red and nothing is sent. If no vehicle is checked, nothing is sent either.',
        ],
        why: 'A transfer happens to multiple vehicles at a time: when a sailing changes, a whole group has to move to another ship. That’s why I used checkboxes instead of drag. Select many, pick one, confirm is the fastest safe way to move a batch.',
        reasons: [
          'Checkboxes are built for many. Dragging moves one row per gesture, so moving ten vehicles would take ten drags. With checkboxes staff tick every vehicle that has to move, or all of them with the header box, and move them together.',
          'A drag would have nowhere to land. The ship the vehicles are going to isn’t on the page, so instead of a drop target staff pick it from a list of bookings.',
          'The three choices come in the order people think about them: which vehicles, which ship, go. Each is a single, separate click.',
          'The whole move is visible before it happens. Checkmarks show exactly which vehicles will move and the selected row shows exactly which ship they’re going to, so staff can review everything before anything changes.',
          'Staff can only pick a real destination. The Current Booking List shows only the other bookings at this processing center that haven’t sailed yet, with vessel, destination and sail date, so they can confirm it’s the right ship.',
          'The confirm step matches the risk. One drag changes one vehicle and is undone by dragging it back. A transfer changes many vehicles and sends them to another booking, which is harder to undo, so nothing is sent until ‘Complete Transfer’ is pressed.',
          'Mistakes are caught before they’re sent. With no booking picked, “Please, select booking #” appears in red; with no vehicle checked, nothing is sent.',
          'The button that starts the job finishes it. ‘Enable Transfer’ becomes ‘Complete Transfer’ in the same spot, so staff never hunt for the commit button.',
          'All the vehicles go in one request, and when it’s done they drop off this booking’s list, so the page shows the move happened.',
          'Only one mode is on at a time. Turning on Transfer switches Movements off and clears any checks, so a drag and a transfer can’t get mixed up.',
        ],
      },
      {
        title: 'Vehicle Detail · Every Vehicle One Click Away',
        shots: [
          vmShot(
            'vehicle-popup',
            'Vehicle pop-up',
            'Opens on the Transportation tab with the vehicle’s shipping history. The car image stands in for the vendor’s stock photo.',
          ),
          vmShot(
            'shipping-form',
            'Shipping Information Update Form',
            'The pencil on any row opens the vehicle’s shipping dates, hold and damage details.',
          ),
        ],
        what: 'Whether to book or move a vehicle often depends on its details. Staff can check them, and fix its dates, without leaving the booking.',
        steps: [
          'Click any FO# or VIN in either list. The vehicle opens in a pop-up over the booking, so the lists and the current mode stay as they were.',
          'The top of the pop-up shows VIN ID, VIN, FO number, customer number, requested delivery date and price.',
          'It opens on the Transportation tab: a history from order placed through factory release, arrival at the processing center, booking, at pier and sailing. Production, Comments and Vehicle Options are one tab away.',
          'The pencil in the Edit column opens the Shipping Information Update Form: arrival, Ziebart-tender, at-pier, sail and in-country dates, plus hold and damage details.',
          'Dates lock as the vehicle moves on. Once the ship is in transit, only the in-country date can change, and once the vehicle has arrived, none can.',
        ],
        why: 'Staff check a vehicle’s details right before they book or move it. A pop-up answers those questions without losing their place, and locking dates by status stops anyone from changing a date the vehicle is already past.',
      },
    ],
    decisions: [
      {
        title: 'Enable Movements: Drag So Staff See the Change',
        text: 'Movements usually involve one vehicle at a time, so booking a vehicle is a drag from Available into Booked, and the action looks like what it does. Staff watch the vehicle leave one list and land in the other, with no form to fill and no message to read, and it saves as soon as it lands. Undoing a mistake is the same move in reverse.',
      },
      {
        title: 'Complete Transfer: Select, Pick, Confirm',
        text: 'A transfer happens to multiple vehicles at a time, so I used checkboxes instead of drag: staff tick every vehicle that has to move and pick the ship from a list of bookings, since it isn’t on screen to drop onto. Every choice stays visible until the end, and nothing moves until ‘Complete Transfer’ is pressed, because one click changes many vehicles at once.',
      },
      {
        title: 'Modes Keep Every Change Deliberate',
        text: 'The page is read-only until someone turns a mode on, and only one mode can be on at a time. Turning on Transfer switches Movements off and clears any checks, so a stray drag can’t book a vehicle and a half-finished change in one mode can’t carry over into the other.',
      },
    ],
    next: 'In Transfer mode, checking a vehicle changes the Movements button to ‘Complete Movements’, which looks like a second way to commit, so I’d make each button show only its own mode’s state. I’d also add a keyboard alternative to dragging, such as a Book or Unbook action on each row, show a confirmation after a transfer with the vehicle count and the booking they went to, and let one drag carry several checked vehicles.',
  },
];

/** The case studies shown on the site, in `number` order. Hidden ones get no page or menu entry. */
export const caseStudies: CaseStudy[] = allCaseStudies
  .filter((cs) => !cs.hidden)
  .sort((a, b) => a.number.localeCompare(b.number));

export const experience: Job[] = [
  {
    role: 'UX Engineer / Front-End Developer',
    company: 'OMSC',
    location: 'Long Island, NY',
    period: 'April 2014 – Present',
    bullets: [
      'Lead UX engineering and front-end modernization of IAS and MAS websites using JavaScript, HTML5, and CSS3; launched IAS in Spanish and improved architecture, usability, and performance through GA4, Clarity, and Lighthouse analysis.',
      'Design, develop, and maintain 50+ enterprise applications, including end-to-end UX and front-end development of seven major business applications.',
      'Architected and built a company-wide design system with reusable UI components, standardized design patterns, interaction guidelines, and an Angular starter kit, adopted across seven applications.',
      'Manage Contentful CMS architecture and content experiences, including content models, publishing workflows, and three corporate blog platforms (IAS, MAS, and Relocated USA).',
      'Designed, developed, and modernized three corporate intranets using IBM WebSphere, SharePoint, and Liferay.',
      'Integrate AI-assisted design and development workflows using Claude AI for UX exploration, prototyping, and UI engineering.',
      'Developed the HDMilitary.com e-commerce platform using Magento.',
    ],
  },
  {
    role: 'UX Engineer / Front-End Developer',
    company: 'Instigator',
    location: 'New York, NY',
    period: 'January 2012 – December 2013',
    kind: 'Part-time',
    bullets: [
      'Designed and developed responsive, user-centered websites using HTML, CSS, JavaScript, jQuery, and Bootstrap, translating design concepts into functional web experiences.',
      'Conducted UX research and usability evaluations, including surveys, design reviews, and card sorting; developed user personas, information architecture, and workflows, and validated designs through wireframes and interactive prototypes.',
    ],
  },
  {
    role: 'Assistant Professor',
    company: 'Pratt Institute',
    location: 'New York, NY',
    period: 'August 2008 – May 2014',
    kind: 'Full-time',
    bullets: [
      'Developed and introduced an Information Architecture and UX Design course, teaching user-centered design methods, including design briefs, personas, card sorting, prototyping, and wireframing.',
      'Designed and taught web development courses covering HTML, CSS, XML, database design, WordPress, Drupal, PHP, MySQL, and Adobe Photoshop.',
    ],
  },
  {
    role: 'Usability Specialist Intern',
    company: 'ITAL, University of Texas at Austin',
    period: 'January 2003 – June 2003',
    kind: 'Internship',
    bullets: [
      'Conducted usability evaluations of The University of Texas website, developing test plans, assessing user interactions, and documenting findings to recommend UX improvements.',
      'Produced captioned video content using QuickTime Pro and SMIL.',
    ],
  },
];

export interface Degree {
  degree: string;
  school: string;
  year: string;
  focus?: string;
}

export const education: Degree[] = [
  {
    degree: 'Ph.D., School of Information',
    school: 'University of Texas at Austin',
    year: '2008',
    focus:
      'Human-Computer Interaction, Information Architecture, UX Design, Usability, and Evaluation Methodology.',
  },
  { degree: 'M.A. in Communication', school: 'Ewha Womans University, Seoul, Korea', year: '1998' },
  { degree: 'B.A. in Communication', school: 'Ewha Womans University, Seoul, Korea', year: '1994' },
];

export interface Scholarship {
  name: string;
  /** Who awarded it: a school or a company. */
  from: string;
  years: string;
}

export const scholarships: Scholarship[] = [
  {
    name: 'Catheryne S. Franklin and Temple Foundation Centennial Scholarships',
    from: 'UT Austin School of Information',
    years: '2002–2008',
  },
  { name: 'Dell Research Scholarship', from: 'Dell Inc.', years: '2002–2004' },
];

/* ---------- Home page: case studies and toolkit ---------- */

export const featuredCase: FeaturedCase = {
  id: 'doctree',
  label: 'Document Management System',
  heading: 'From a Collapsible Tree to a One-Click Filter Sidebar',
  summary:
    'I redesigned an internal document management app used to review documents across 300+ types, then rebuilt its front end in Angular. Finding documents went from an open-scan-close loop to checking boxes, by document type or any other field, with review-state tabs always in view.',
  task: {
    before: [
      'Find a type’s group',
      'Expand and scan',
      'Collapse',
      'Repeat for every type',
      'Remember what you checked',
    ],
    after: ['Check the types you need', 'Read one table'],
  },
  compare: {
    before: dtShot('before-search-results', 'Before', 'A tree of groups, opened one at a time.'),
    after: dtShot('after-search-results', 'After', 'Filters, review tabs and one table.'),
  },
  demoUrl: dmsDemoUrl,
};

const allCaseCards: CaseCard[] = [
  {
    id: 'mas-inventory',
    title: 'MAS Inventory: Redesigning the Sales Team’s Vehicle Search',
    text: 'A 10-point UX audit of the sales team’s vehicle search, and four prototypes that fix it.',
    shot: {
      src: 'images/inventory/prototype-4.webp',
      label: 'MAS Inventory',
      caption: 'Prototype 4: a filter sidebar and vehicle cards.',
      alt: 'Prototype 4 of the MAS Inventory search: a filter sidebar and vehicle cards with price, specs, stock number, VIN and location.',
      width: 1213,
      height: 826,
    },
  },
  {
    id: 'design-system',
    title: 'A Design System for Internal Applications',
    text: 'One shared design system and Angular starter kit for the apps being rebuilt for Dynamics 365. A simple app now takes under a month to design and build, down from 2–3 months.',
    shot: {
      src: 'images/design-system/foundations-color.webp',
      label: 'Design system',
      caption: 'Color foundations: brand colors, ink, surfaces and status pills.',
      alt: 'The design system’s color foundations: brand colors, ink, surfaces and status pills.',
      width: 1816,
      height: 1186,
    },
  },
  {
    id: 'vehicle-management',
    title: 'Vehicle Management: From the Processing Center to the Ship',
    text: 'Processing-center inventory at a glance, and a booking page that stays read-only until you pick a mode: drag single vehicles onto a ship, or transfer a checked batch to another sailing.',
    shot: {
      src: 'images/vehicle-management/movements-on.webp',
      label: 'Vehicle Management',
      caption: 'Booking Detail with movements on: available vehicles beside the booked ones.',
      alt: 'The Booking Detail page with movements on: an Available Vehicles table beside a Booked Vehicles table, under the booking’s vessel and sail dates.',
      width: 2160,
      height: 1350,
    },
  },
];

/** Home page cards for the visible case studies, in the same order as the site. */
export const caseCards: CaseCard[] = caseStudies.flatMap(
  (cs) => allCaseCards.find((card) => card.id === cs.id) ?? [],
);

/** A skill group in the Toolkit grid. `key` items are highlighted and listed first. */
export interface SkillGroup {
  group: string;
  note: string;
  key: string[];
  more: string[];
}

export const toolkit: SkillGroup[] = [
  {
    group: 'UX/UI Design & Prototyping',
    note: 'Wireframes, visual design and clickable prototypes.',
    key: ['Figma'],
    more: ['Balsamiq', 'Photoshop', 'Illustrator'],
  },
  {
    group: 'Front-End Development',
    note: 'Production web apps and responsive sites.',
    key: ['Angular', 'TypeScript', 'Tailwind CSS'],
    more: ['HTML5', 'CSS3', 'JavaScript', 'AngularJS', 'Bootstrap'],
  },
  {
    group: 'AI-Assisted Design & Development',
    note: 'Faster prototypes and front-end builds with AI.',
    key: ['Claude AI'],
    more: ['AI-assisted UX design', 'Cursor'],
  },
  {
    group: 'Evaluation',
    note: 'Usage, accessibility and performance, measured.',
    key: ['GA4', 'Microsoft Clarity', 'Google Lighthouse'],
    more: [],
  },
  {
    group: 'CMS & Enterprise Platforms',
    note: 'Public sites, blogs and company intranets.',
    key: [],
    more: [
      'Contentful',
      'WordPress',
      'SharePoint',
      'Liferay',
      'IBM WebSphere',
      'Drupal',
      'Magento',
    ],
  },
  {
    group: 'Development Tools',
    note: 'Version control, debugging and packages.',
    key: ['Git'],
    more: ['Chrome DevTools', 'npm'],
  },
  {
    group: 'Additional Technologies',
    note: 'Libraries, languages and data from earlier projects.',
    key: [],
    more: ['jQuery', 'Dojo', 'PHP', 'Java', 'XML', 'MySQL'],
  },
];
