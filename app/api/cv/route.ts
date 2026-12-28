import { NextRequest, NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import {
  awards,
  educations,
  experiences,
  profile,
  projects,
  skills,
} from "../../data/portfolio";

type Lang = "en" | "id";

const PAGE_W = 595.28; // A4 width in pt (210mm)
const PAGE_H = 841.89; // A4 height in pt (297mm)
const MARGIN_X = 36; // 0.5 inch (1.27 cm)
const MARGIN_TOP = 36; // 0.5 inch (1.27 cm)
const MARGIN_BOTTOM = 42; // 0.5 inch + footer clearance
const CONTENT_W = PAGE_W - MARGIN_X * 2;

const BLACK = rgb(0.06, 0.06, 0.08);
const DARK = rgb(0.18, 0.18, 0.2);
const MUTED = rgb(0.38, 0.38, 0.42);
const RULE = rgb(0.68, 0.68, 0.72);

// Standard Helvetica (WinAnsi) safe text sanitizer
function safe(text: string): string {
  return text
    .replaceAll("\u2013", "-")
    .replaceAll("\u2014", " - ")
    .replaceAll("\u2022", "-")
    .replaceAll("\u2018", "'")
    .replaceAll("\u2019", "'")
    .replaceAll("\u201c", '"')
    .replaceAll("\u201d", '"');
}

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = safe(text).split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function GET(request: NextRequest) {
  const langParam = request.nextUrl.searchParams.get("lang");
  const lang: Lang = langParam === "id" ? "id" : "en";
  const isInline = request.nextUrl.searchParams.get("inline") === "1";

  const doc = await PDFDocument.create();
  doc.setTitle(`${profile.name} - Curriculum Vitae (${lang.toUpperCase()})`);
  doc.setAuthor(profile.name);
  doc.setSubject("Software Engineer Resume / CV");
  doc.setKeywords([
    "Aldi Jaya Mulyana",
    "jayngoding",
    "Software Engineer",
    "Go",
    "Rust",
    "Laravel",
    "Next.js",
    "Svelte",
    "Vue.js",
    "PostgreSQL",
    "Oracle DB",
    "Kafka",
    "OpenAI API",
    "Gemini API",
    "LangChain",
    "n8n",
  ]);

  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  let page: PDFPage = doc.addPage([PAGE_W, PAGE_H]);
  let y = PAGE_H - MARGIN_TOP;

  const ensureSpace = (needed: number) => {
    if (y - needed < MARGIN_BOTTOM) {
      page = doc.addPage([PAGE_W, PAGE_H]);
      y = PAGE_H - MARGIN_TOP;
    }
  };

  const drawCentered = (text: string, font: PDFFont, size: number, color = DARK, gap = 4) => {
    const s = safe(text);
    const w = font.widthOfTextAtSize(s, size);
    page.drawText(s, {
      x: (PAGE_W - w) / 2,
      y,
      size,
      font,
      color,
    });
    y -= size + gap;
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(36);
    y -= 8;
    const s = safe(title).toUpperCase();
    page.drawText(s, {
      x: MARGIN_X,
      y,
      size: 12,
      font: bold,
      color: BLACK,
    });
    y -= 4;
    page.drawLine({
      start: { x: MARGIN_X, y },
      end: { x: PAGE_W - MARGIN_X, y },
      thickness: 0.8,
      color: RULE,
    });
    y -= 13;
  };

  const drawParagraph = (text: string, size = 10, lineHeight = 11.5, color = DARK) => {
    const lines = wrapText(text, regular, size, CONTENT_W);
    for (const line of lines) {
      ensureSpace(lineHeight);
      page.drawText(line, { x: MARGIN_X, y, size, font: regular, color });
      y -= lineHeight;
    }
  };

  const drawBullet = (text: string, size = 10, lineHeight = 11.5) => {
    const indent = 11;
    const lines = wrapText(text, regular, size, CONTENT_W - indent);
    lines.forEach((line, idx) => {
      ensureSpace(lineHeight);
      if (idx === 0) {
        page.drawText("-", { x: MARGIN_X + 2, y, size, font: bold, color: DARK });
      }
      page.drawText(line, {
        x: MARGIN_X + indent,
        y,
        size,
        font: regular,
        color: DARK,
      });
      y -= lineHeight;
    });
  };

  const drawLabeledLine = (label: string, value: string, size = 10, lineHeight = 11.5) => {
    const labelText = `${safe(label)} `;
    const labelW = bold.widthOfTextAtSize(labelText, size);
    const words = safe(value).split(/\s+/);
    const lines: string[] = [];
    let current = "";
    let firstLine = true;

    for (const word of words) {
      const maxW = firstLine ? CONTENT_W - labelW : CONTENT_W;
      const candidate = current ? `${current} ${word}` : word;
      if (regular.widthOfTextAtSize(candidate, size) <= maxW) {
        current = candidate;
      } else {
        lines.push(current);
        current = word;
        firstLine = false;
      }
    }
    if (current) lines.push(current);

    lines.forEach((line, idx) => {
      ensureSpace(lineHeight);
      if (idx === 0) {
        page.drawText(labelText, { x: MARGIN_X, y, size, font: bold, color: BLACK });
        page.drawText(line, { x: MARGIN_X + labelW, y, size, font: regular, color: DARK });
      } else {
        page.drawText(line, { x: MARGIN_X, y, size, font: regular, color: DARK });
      }
      y -= lineHeight;
    });
  };

  const drawBoldBullet = (
    boldPrefix: string,
    rest: string,
    size = 10,
    lineHeight = 11.5
  ) => {
    const indent = 11;
    const prefixText = `${safe(boldPrefix)} `;
    const prefixW = bold.widthOfTextAtSize(prefixText, size);
    const words = safe(rest).split(/\s+/);
    const lines: string[] = [];
    let current = "";
    let firstLine = true;

    for (const word of words) {
      const maxW = firstLine ? CONTENT_W - indent - prefixW : CONTENT_W - indent;
      const candidate = current ? `${current} ${word}` : word;
      if (regular.widthOfTextAtSize(candidate, size) <= maxW) {
        current = candidate;
      } else {
        lines.push(current);
        current = word;
        firstLine = false;
      }
    }
    if (current) lines.push(current);

    lines.forEach((line, idx) => {
      ensureSpace(lineHeight);
      if (idx === 0) {
        page.drawText("-", { x: MARGIN_X + 1.5, y, size, font: bold, color: DARK });
        page.drawText(prefixText, {
          x: MARGIN_X + indent,
          y,
          size,
          font: bold,
          color: BLACK,
        });
        page.drawText(line, {
          x: MARGIN_X + indent + prefixW,
          y,
          size,
          font: regular,
          color: DARK,
        });
      } else {
        page.drawText(line, {
          x: MARGIN_X + indent,
          y,
          size,
          font: regular,
          color: DARK,
        });
      }
      y -= lineHeight;
    });
  };

  const drawLeftRight = (
    left: string,
    right: string,
    leftFont: PDFFont,
    rightFont: PDFFont,
    size: number,
    leftColor = BLACK,
    rightColor = MUTED,
    gap = 3.5
  ) => {
    ensureSpace(size + gap);
    const l = safe(left);
    const r = safe(right);
    const rw = rightFont.widthOfTextAtSize(r, size);
    page.drawText(l, { x: MARGIN_X, y, size, font: leftFont, color: leftColor });
    page.drawText(r, {
      x: PAGE_W - MARGIN_X - rw,
      y,
      size,
      font: rightFont,
      color: rightColor,
    });
    y -= size + gap;
  };

  const labels =
    lang === "en"
      ? {
          availability: "Remote / Hybrid / Full-time (UTC+7)",
          location: profile.location,
          summary: "Summary",
          summaryText:
            "Backend-focused Software Engineer (3+ years experience) who delivered 9 live enterprise portals, payment gateways, and operational systems - cutting API response times by ~30% and query latency by ~65% for corporate clients. Experienced with Go, Rust, Laravel, Next.js, PostgreSQL, Oracle DB, and Kafka. Open to remote, hybrid, and full-time roles.",
          experience: "Work Experience",
          projects: "Selected Projects",
          education: "Education",
          awards: "Honors & Awards",
          skills: "Technical Skills",
          languages: "Languages",
          languagesValue: profile.languages,
          techLabel: "Technologies:",
          stackLabel: "Stack:",
          gpaLabel: "GPA",
        }
      : {
          availability: "Remote / Hybrid / Full-time (WIB)",
          location: profile.location,
          summary: "Ringkasan Profesional",
          summaryText:
            "Software Engineer berfokus backend (pengalaman 3+ tahun) yang telah merilis 9 portal enterprise, payment gateway, dan sistem operasional aktif - memangkas waktu respons API hingga ~30% dan latensi query hingga ~65% untuk klien korporat. Terampil dengan Go, Rust, Laravel, Next.js, PostgreSQL, Oracle DB, dan Kafka. Terbuka untuk posisi remote, hybrid, dan full-time.",
          experience: "Pengalaman Kerja",
          projects: "Proyek Pilihan",
          education: "Pendidikan",
          awards: "Penghargaan & Prestasi",
          skills: "Keahlian Teknis",
          languages: "Bahasa",
          languagesValue: profile.languagesId,
          techLabel: "Teknologi:",
          stackLabel: "Stack:",
          gpaLabel: "IPK",
        };

  const siteHost = profile.siteUrl.replace(/^https?:\/\//, "");

  // HEADER
  drawCentered(profile.name.toUpperCase(), bold, 18, BLACK, 5);
  drawCentered(`${profile.role} \u00b7 ${labels.availability}`, bold, 11, DARK, 4);
  drawCentered(
    `${labels.location} | ${profile.email} | ${profile.whatsappDisplay}`,
    regular,
    10,
    MUTED,
    3.5
  );
  drawCentered(
    `${profile.linkedinHandle} | ${profile.githubHandle} | ${siteHost}`,
    regular,
    10,
    MUTED,
    5
  );

  y -= 1;
  page.drawLine({
    start: { x: MARGIN_X, y },
    end: { x: PAGE_W - MARGIN_X, y },
    thickness: 1.2,
    color: BLACK,
  });
  y -= 6;

  // SUMMARY
  drawSectionHeading(labels.summary);
  drawParagraph(labels.summaryText, 10, 11.5);

  // EXPERIENCE
  drawSectionHeading(labels.experience);
  for (const exp of experiences) {
    ensureSpace(44);
    drawLeftRight(
      lang === "en" ? exp.role : exp.roleId,
      lang === "en" ? exp.period : exp.periodId,
      bold,
      regular,
      10.5,
      BLACK,
      DARK,
      3
    );
    drawLeftRight(
      `${exp.company} \u00b7 ${lang === "en" ? exp.type : exp.typeId}`,
      lang === "en" ? exp.location : exp.locationId,
      regular,
      regular,
      10,
      MUTED,
      MUTED,
      3.5
    );
    const bullets = lang === "en" ? exp.bullets : exp.bulletsId;
    for (const b of bullets) {
      drawBullet(b, 10, 11.5);
    }
    drawBoldBullet(labels.techLabel, exp.stack.join(", "), 10, 11.5);
    y -= 4.5;
  }

  // SELECTED PROJECTS
  drawSectionHeading(labels.projects);
  for (const project of projects) {
    const title = `${project.name} (${lang === "en" ? project.category : project.categoryId})`;
    const desc = lang === "en" ? project.description : project.descriptionId;
    const descFull = `${desc} ${labels.stackLabel} ${project.stack.join(", ")}.`;
    const descLines = wrapText(descFull, regular, 10, CONTENT_W);
    ensureSpace(14 + descLines.length * 11.5);
    drawLeftRight(title, project.host, bold, regular, 10.5, BLACK, MUTED, 3);
    for (const line of descLines) {
      page.drawText(line, { x: MARGIN_X, y, size: 10, font: regular, color: DARK });
      y -= 11.5;
    }
    y -= 4;
  }

  // EDUCATION
  drawSectionHeading(labels.education);
  for (const edu of educations) {
    ensureSpace(26);
    drawLeftRight(
      edu.institution,
      lang === "en" ? edu.period : edu.periodId,
      bold,
      regular,
      10.5,
      BLACK,
      DARK,
      3
    );
    drawParagraph(
      `${lang === "en" ? edu.degree : edu.degreeId} (${labels.gpaLabel}: ${edu.gpa}/4.00)`,
      10,
      11.5,
      DARK
    );
    y -= 2.5;
  }

  // AWARDS
  drawSectionHeading(labels.awards);
  for (const award of awards) {
    ensureSpace(24);
    const title = lang === "en" ? award.title : award.titleId;
    const issuer = lang === "en" ? award.issuer : award.issuerId;
    const date = lang === "en" ? award.date : award.dateId;
    const detail = lang === "en" ? award.detail : award.detailId;
    drawBoldBullet(title, ` - ${issuer} (${date}). ${detail}`, 10, 11.5);
    y -= 2;
  }

  // SKILLS & LANGUAGES
  drawSectionHeading(labels.skills);
  for (const group of skills) {
    const label = lang === "en" ? group.category : group.categoryId;
    drawLabeledLine(`${label}:`, group.items.join(", "), 10, 11.5);
  }
  drawLabeledLine(`${labels.languages}:`, labels.languagesValue, 10, 11.5);

  // PAGE FOOTER / SEPARATOR ON EACH PAGE
  const allPages = doc.getPages();
  const totalPages = allPages.length;
  allPages.forEach((p, idx) => {
    const footerY = 20;
    p.drawLine({
      start: { x: MARGIN_X, y: footerY + 10 },
      end: { x: PAGE_W - MARGIN_X, y: footerY + 10 },
      thickness: 0.5,
      color: RULE,
    });
    const leftText = safe(`${profile.name} \u00b7 Curriculum Vitae`);
    const rightText =
      lang === "en"
        ? `Page ${idx + 1} of ${totalPages}`
        : `Halaman ${idx + 1} dari ${totalPages}`;
    const rw = regular.widthOfTextAtSize(rightText, 8.5);
    p.drawText(leftText, {
      x: MARGIN_X,
      y: footerY,
      size: 8.5,
      font: regular,
      color: MUTED,
    });
    p.drawText(rightText, {
      x: PAGE_W - MARGIN_X - rw,
      y: footerY,
      size: 8.5,
      font: regular,
      color: MUTED,
    });
  });

  const bytes = await doc.save();
  const filename = `Aldi-Jaya-Mulyana-CV-${lang.toUpperCase()}.pdf`;

  return new NextResponse(Buffer.from(bytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${isInline ? "inline" : "attachment"}; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
