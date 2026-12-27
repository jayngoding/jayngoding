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
const MARGIN_X = 32;
const MARGIN_TOP = 24;
const MARGIN_BOTTOM = 20;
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
    .replaceAll("\u00b7", "|")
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

  const drawCentered = (text: string, font: PDFFont, size: number, color = DARK) => {
    const s = safe(text);
    const w = font.widthOfTextAtSize(s, size);
    page.drawText(s, {
      x: (PAGE_W - w) / 2,
      y,
      size,
      font,
      color,
    });
    y -= size + 3;
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(18);
    y -= 4;
    const s = safe(title).toUpperCase();
    page.drawText(s, {
      x: MARGIN_X,
      y,
      size: 8.2,
      font: bold,
      color: BLACK,
    });
    y -= 2.5;
    page.drawLine({
      start: { x: MARGIN_X, y },
      end: { x: PAGE_W - MARGIN_X, y },
      thickness: 0.7,
      color: RULE,
    });
    y -= 8.5;
  };

  const drawParagraph = (text: string, size = 8.2, lineHeight = 10.6, color = DARK) => {
    const lines = wrapText(text, regular, size, CONTENT_W);
    for (const line of lines) {
      ensureSpace(lineHeight);
      page.drawText(line, { x: MARGIN_X, y, size, font: regular, color });
      y -= lineHeight;
    }
  };

  const drawBullet = (text: string, size = 8, lineHeight = 10.2) => {
    const indent = 9;
    const lines = wrapText(text, regular, size, CONTENT_W - indent);
    lines.forEach((line, idx) => {
      ensureSpace(lineHeight);
      if (idx === 0) {
        page.drawText("-", { x: MARGIN_X + 1.5, y, size, font: bold, color: DARK });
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

  const drawLeftRight = (
    left: string,
    right: string,
    leftFont: PDFFont,
    rightFont: PDFFont,
    size: number,
    leftColor = BLACK,
    rightColor = MUTED
  ) => {
    ensureSpace(size + 3);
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
    y -= size + 2.5;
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
          location: "Jakarta Selatan, Indonesia",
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
  drawCentered(profile.name.toUpperCase(), bold, 15, BLACK);
  drawCentered(`${profile.role} | ${labels.availability}`, bold, 8.5, DARK);
  drawCentered(
    `${labels.location} | ${profile.email} | ${profile.whatsappDisplay}`,
    regular,
    7.5,
    MUTED
  );
  drawCentered(
    `${profile.linkedinHandle} | ${profile.githubHandle} | ${siteHost}`,
    regular,
    7.5,
    MUTED
  );

  y -= 0.5;
  page.drawLine({
    start: { x: MARGIN_X, y },
    end: { x: PAGE_W - MARGIN_X, y },
    thickness: 1.1,
    color: BLACK,
  });
  y -= 4;

  // SUMMARY
  drawSectionHeading(labels.summary);
  drawParagraph(labels.summaryText, 7.6, 9.4);

  // EXPERIENCE
  drawSectionHeading(labels.experience);
  for (const exp of experiences) {
    drawLeftRight(
      lang === "en" ? exp.role : exp.roleId,
      lang === "en" ? exp.period : exp.periodId,
      bold,
      regular,
      8.1,
      BLACK,
      DARK
    );
    drawLeftRight(
      `${exp.company} - ${lang === "en" ? exp.type : exp.typeId}`,
      lang === "en" ? exp.location : exp.locationId,
      regular,
      regular,
      7.3,
      MUTED,
      MUTED
    );
    const bullets = lang === "en" ? exp.bullets : exp.bulletsId;
    for (const b of bullets) {
      drawBullet(b, 7.4, 9.0);
    }
    drawBullet(`${labels.techLabel} ${exp.stack.join(", ")}`, 7.3, 8.9);
    y -= 2;
  }

  // SELECTED PROJECTS
  drawSectionHeading(labels.projects);
  for (const project of projects) {
    const title = `${project.name} (${lang === "en" ? project.category : project.categoryId})`;
    drawLeftRight(title, project.host, bold, regular, 7.6, BLACK, MUTED);
    const desc = lang === "en" ? project.description : project.descriptionId;
    drawParagraph(`${desc} ${labels.stackLabel} ${project.stack.join(", ")}.`, 7.3, 8.7, DARK);
    y -= 1.2;
  }

  // EDUCATION
  drawSectionHeading(labels.education);
  for (const edu of educations) {
    const left = `${edu.institution} - ${lang === "en" ? edu.degree : edu.degreeId} (${labels.gpaLabel}: ${edu.gpa}/4.00)`;
    drawLeftRight(left, lang === "en" ? edu.period : edu.periodId, bold, regular, 7.6, BLACK, DARK);
    y -= 0.5;
  }

  // AWARDS
  drawSectionHeading(labels.awards);
  for (const award of awards) {
    const line = `${lang === "en" ? award.title : award.titleId} - ${lang === "en" ? award.issuer : award.issuerId} (${lang === "en" ? award.date : award.dateId}). ${lang === "en" ? award.detail : award.detailId}`;
    drawBullet(line, 7.4, 9.0);
  }

  // SKILLS & LANGUAGES
  drawSectionHeading(labels.skills);
  for (const group of skills) {
    const label = lang === "en" ? group.category : group.categoryId;
    drawParagraph(`${label}: ${group.items.join(", ")}`, 7.4, 9.1, DARK);
  }
  drawParagraph(`${labels.languages}: ${labels.languagesValue}`, 7.4, 9.1, DARK);

  const bytes = await doc.save();
  const filename = `Aldi-Jaya-Mulyana-CV-${lang.toUpperCase()}.pdf`;

  return new NextResponse(Buffer.from(bytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
