// Section definitions shared by the admin editor and the save API.
// kind "object" = one record, kind "list" = an ordered array of records.
// Field types: text, textarea, url, select, image, file, video, images (list of
// image URLs), strings (list of short strings), group (nested object), list
// (nested array of objects).

const projectFields = [
  { name: "title", label: "Title", type: "text", required: true },
  { name: "company", label: "Company (company projects only)", type: "text" },
  { name: "period", label: "Period", type: "text", placeholder: "e.g. Oct 2026 – Present" },
  { name: "category", label: "Category badge", type: "text" },
  { name: "description", label: "Description", type: "textarea" },
  { name: "tech", label: "Tech tags", type: "strings" },
  { name: "images", label: "Screenshots (slider order)", type: "images" },
  { name: "logo", label: "Logo (shown when there are no screenshots)", type: "image" },
  { name: "demo", label: "Demo video", type: "video" },
  { name: "link", label: "Link URL", type: "url" },
  { name: "linkLabel", label: "Link button text", type: "text", placeholder: "GitHub" },
];

export const SECTIONS = [
  {
    key: "header",
    label: "Header",
    kind: "object",
    fields: [
      { name: "name", label: "Name (after “Hi I'm”)", type: "text" },
      { name: "title", label: "Headline", type: "text" },
      { name: "intro", label: "Intro paragraph", type: "textarea" },
      { name: "profileImage", label: "Profile photo", type: "image" },
      { name: "resumeUrl", label: "Resume (PDF)", type: "file", accept: "application/pdf" },
    ],
  },
  {
    key: "about",
    label: "About",
    kind: "object",
    fields: [
      { name: "image", label: "Photo", type: "image" },
      { name: "paragraphs", label: "Paragraphs (one per box)", type: "paragraphs" },
    ],
  },
  {
    key: "infoCards",
    label: "About cards",
    kind: "list",
    itemTitle: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "more_description", label: "More description", type: "textarea" },
      { name: "icon", label: "Icon (light mode)", type: "image" },
      { name: "iconDark", label: "Icon (dark mode)", type: "image" },
    ],
  },
  {
    key: "tools",
    label: "Tools",
    kind: "list",
    itemTitle: "name",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "icon", label: "Icon", type: "image" },
    ],
  },
  {
    key: "education",
    label: "Education",
    kind: "list",
    itemTitle: "title",
    fields: [
      { name: "title", label: "Institution", type: "text", required: true },
      { name: "description", label: "Degree", type: "text" },
      { name: "more_description", label: "Years", type: "text" },
      { name: "icon", label: "Logo", type: "image" },
    ],
  },
  {
    key: "companyProjects",
    label: "Company projects",
    kind: "list",
    itemTitle: "title",
    fields: projectFields,
  },
  {
    key: "personalProjects",
    label: "Personal projects",
    kind: "list",
    itemTitle: "title",
    fields: projectFields.filter((f) => f.name !== "company"),
  },
  {
    key: "publications",
    label: "Publications",
    kind: "list",
    itemTitle: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: ["Published", "Accepted", "Under Review", "Preprint"],
      },
      { name: "publisher", label: "Venue / publisher", type: "textarea" },
      { name: "issueDate", label: "Year", type: "text" },
      { name: "volume", label: "Volume", type: "text" },
      { name: "pages", label: "Pages", type: "text" },
      { name: "doi", label: "Paper link (DOI / arXiv URL)", type: "url" },
      { name: "abstract", label: "Abstract", type: "textarea" },
      { name: "tags", label: "Tags", type: "strings" },
    ],
  },
  {
    key: "achievements",
    label: "Achievements",
    kind: "list",
    itemTitle: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "Short description", type: "textarea" },
      { name: "more_description", label: "Details", type: "textarea" },
      { name: "skills_gained", label: "Skills gained", type: "textarea" },
      { name: "backgroundImage", label: "Certificate (PDF)", type: "file", accept: "application/pdf" },
      { name: "icon", label: "Icon (light mode)", type: "image" },
      { name: "iconDark", label: "Icon (dark mode)", type: "image" },
    ],
  },
  {
    key: "experiences",
    label: "Experience",
    kind: "list",
    itemTitle: "title",
    fields: [
      { name: "title", label: "Organization", type: "text", required: true },
      { name: "description", label: "Card text (role and dates; new line allowed)", type: "textarea" },
      { name: "icon", label: "Logo", type: "image" },
      { name: "link", label: "Link URL", type: "url" },
      {
        name: "detail",
        label: "Detail pop-up (leave empty for no pop-up)",
        type: "group",
        fields: [
          { name: "role", label: "Role", type: "text" },
          { name: "period", label: "Period", type: "text" },
          { name: "location", label: "Location", type: "text" },
          { name: "summary", label: "Summary", type: "textarea" },
          {
            name: "projects",
            label: "Projects",
            type: "list",
            itemTitle: "name",
            fields: [
              { name: "name", label: "Name", type: "text" },
              { name: "description", label: "Description", type: "textarea" },
              { name: "points", label: "Bullet points", type: "strings" },
              { name: "tech", label: "Tech", type: "strings" },
            ],
          },
          { name: "pipeline", label: "Pipeline steps", type: "strings" },
          {
            name: "timeline",
            label: "Timeline",
            type: "list",
            itemTitle: "title",
            fields: [
              { name: "date", label: "Date", type: "text" },
              { name: "title", label: "Title", type: "text" },
              { name: "detail", label: "Detail", type: "textarea" },
            ],
          },
          { name: "techStack", label: "Tech stack", type: "strings" },
        ],
      },
    ],
  },
  {
    key: "sectionText",
    label: "Section intros",
    kind: "object",
    fields: [
      { name: "education", label: "Education intro", type: "textarea" },
      { name: "projects", label: "Projects intro", type: "textarea" },
      { name: "publications", label: "Publications intro", type: "textarea" },
      { name: "achievements", label: "Achievements intro", type: "textarea" },
      { name: "experiences", label: "Experience intro", type: "textarea" },
    ],
  },
  {
    key: "footer",
    label: "Footer",
    kind: "object",
    fields: [
      { name: "email", label: "Email", type: "text" },
      { name: "displayName", label: "Name next to social icons", type: "text" },
      { name: "facebookUrl", label: "Facebook URL", type: "url" },
      { name: "instagramUrl", label: "Instagram URL", type: "url" },
      { name: "copyright", label: "Copyright line", type: "text" },
      {
        name: "links",
        label: "Footer links",
        type: "list",
        itemTitle: "label",
        fields: [
          { name: "label", label: "Label", type: "text" },
          { name: "url", label: "URL", type: "url" },
        ],
      },
    ],
  },
];

export const SECTION_KEYS = SECTIONS.map((s) => s.key);

export function getSection(key) {
  return SECTIONS.find((s) => s.key === key);
}

// Shape check used by the save API: object sections must be plain objects,
// list sections arrays of plain objects.
export function isValidSectionValue(section, value) {
  const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
  if (section.kind === "object") return isObj(value);
  return Array.isArray(value) && value.every(isObj);
}
