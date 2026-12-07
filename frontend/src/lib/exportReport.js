import { jsPDF } from "jspdf";

const sanitize = (value) => {
  if (value === null || value === undefined) return "";
  if (Array.isArray(value)) return value.join(" | ");
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
};

const formatKey = (key) => key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export function exportAnalysisCsv(profile, analysis) {
  const now = new Date();
  const timestamp = now.toISOString().replace(/[:.-]/g, "");
  const filename = `financial-report-${timestamp}.csv`;

  const rows = [];
  rows.push(["Section", "Key", "Value"]);

  if (profile) {
    Object.entries(profile).forEach(([key, value]) => {
      rows.push(["Profile", formatKey(key), sanitize(value)]);
    });
  }

  if (analysis) {
    rows.push(["", "", ""]);
    rows.push(["Analysis", "Financial Health Score", sanitize(analysis.financial_health_score)]);
    rows.push(["Analysis", "Risk Level", sanitize(analysis.risk_level)]);

    if (analysis.ratios) {
      Object.entries(analysis.ratios).forEach(([key, value]) => {
        rows.push(["Ratios", formatKey(key), sanitize(value)]);
      });
    }

    const sections = [
      ["Budget Insights", analysis.budget_insights],
      ["Investment Suggestions", analysis.investment_suggestions],
      ["Risk Warnings", analysis.risk_warnings],
      ["Action Plan", analysis.action_plan],
      ["Spending Insights", analysis.spending_insights]
    ];

    sections.forEach(([title, items]) => {
      if (items?.length) {
        items.forEach((item, idx) => {
          rows.push([title, `Item ${idx + 1}`, sanitize(item)]);
        });
      }
    });
  }

  const csvContent = rows
    .map((row) =>
      row
        .map((cell) => {
          const escaped = String(cell).replace(/"/g, '""');
          return `"${escaped}"`;
        })
        .join(",")
    )
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const addSectionHeader = (doc, label, y, maxWidth, margin) => {
  doc.setFillColor(99, 102, 241);
  doc.rect(margin, y - 8, maxWidth, 22, "F");
  doc.setFontSize(12);
  doc.setTextColor(255, 255, 255);
  doc.text(label, margin + 10, y + 8);
  doc.setTextColor(0, 0, 0);
  return y + 28;
};

const drawLogo = (doc, margin) => {
  const size = 30;
  doc.setFillColor(99, 102, 241);
  doc.circle(margin + size / 2, margin + size / 2, size / 2, "F");
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text("AI", margin + 10, margin + 20);
  doc.setTextColor(0, 0, 0);
};

export async function exportAnalysisPdf(profile, analysis, options = {}) {
  const { chartImages = [] } = options;
  const now = new Date();
  const timestamp = now.toISOString().replace(/[:.-]/g, "");
  const filename = `financial-report-${timestamp}.pdf`;

  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const margin = 40;
  const maxWidth = doc.internal.pageSize.getWidth() - margin * 2;
  let y = margin;

  drawLogo(doc, margin);
  doc.setFontSize(18);
  doc.setFont(undefined, "bold");
  doc.text("AI Financial Advisor Report", margin + 60, margin + 22);

  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  doc.text(`Generated: ${new Date().toLocaleString()}`, margin + 60, margin + 40);
  y = margin + 60;

  const addText = (text, options = {}) => {
    const { size = 12, style = "normal", indent = 0 } = options;
    doc.setFontSize(size);
    doc.setFont(undefined, style);
    doc.setTextColor(26, 32, 44);
    const lines = doc.splitTextToSize(text, maxWidth - indent);
    lines.forEach((line) => {
      if (y > doc.internal.pageSize.getHeight() - margin) {
        doc.addPage();
        y = margin;
      }
      doc.text(line, margin + indent, y);
      y += size * 1.3;
    });
  };

  if (profile) {
    y = addSectionHeader(doc, "Profile", y, maxWidth, margin);
    Object.entries(profile).forEach(([key, value]) => {
      addText(`${formatKey(key)}: ${sanitize(value)}`, { indent: 10 });
    });
  }

  if (analysis) {
    y = addSectionHeader(doc, "Analysis", y, maxWidth, margin);
    addText(`Financial Health Score: ${sanitize(analysis.financial_health_score)}`, { indent: 10 });
    addText(`Risk Level: ${sanitize(analysis.risk_level)}`, { indent: 10 });

    if (analysis.ratios) {
      y = addSectionHeader(doc, "Ratios", y, maxWidth, margin);
      Object.entries(analysis.ratios).forEach(([key, value]) => {
        addText(`${formatKey(key)}: ${sanitize(value)}`, { indent: 10 });
      });
    }

    const sections = [
      ["Budget Insights", analysis.budget_insights],
      ["Investment Suggestions", analysis.investment_suggestions],
      ["Risk Warnings", analysis.risk_warnings],
      ["Action Plan", analysis.action_plan],
      ["Spending Insights", analysis.spending_insights]
    ];

    sections.forEach(([title, items]) => {
      if (items?.length) {
        y = addSectionHeader(doc, title, y, maxWidth, margin);
        items.forEach((item) => {
          addText(`• ${sanitize(item)}`, { indent: 10 });
        });
      }
    });
  }

  if (chartImages.length) {
    y = addSectionHeader(doc, "Charts", y, maxWidth, margin);
    for (const { title, dataUrl } of chartImages) {
      if (y > doc.internal.pageSize.getHeight() - 260) {
        doc.addPage();
        y = margin;
      }
      doc.setFontSize(12);
      doc.setFont(undefined, "bold");
      doc.text(title, margin, y);
      y += 18;
      const imgProps = doc.getImageProperties(dataUrl);
      const aspectRatio = imgProps.width / imgProps.height;
      const imgWidth = Math.min(maxWidth, imgProps.width);
      const imgHeight = imgWidth / aspectRatio;
      doc.addImage(dataUrl, "PNG", margin, y, imgWidth, imgHeight);
      y += imgHeight + 18;
    }
  }

  doc.save(filename);
}
