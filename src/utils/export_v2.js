import { jsPDF } from "jspdf";
import { QUESTIONS } from "../data/questions.js";
import { VALUES_LIST } from "../data/dimensionsMap.js";

export function createReportPdfDocument(results, answers, notes = {}, tradeoffAnswers = {}, selectedValues = [], includeGabarito = true, participantName = "Participante", aiInsight = "") {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4"
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  const palette = {
    ink: [36, 24, 58],
    muted: [111, 101, 128],
    purple: [105, 57, 177],
    deepPurple: [42, 23, 79],
    lightPurple: [247, 243, 253],
    border: [226, 218, 239],
    track: [235, 230, 242],
    white: [255, 255, 255]
  };
  const setTextColor = (color) => doc.setTextColor(...color);
  const setFillColor = (color) => doc.setFillColor(...color);
  const setDrawColor = (color) => doc.setDrawColor(...color);

  doc.setProperties({
    title: "Quizpolis - Relatorio de perfil multidimensional",
    subject: "Resumo dos resultados do questionario",
    author: "Quizpolis"
  });

  setFillColor(palette.deepPurple);
  doc.rect(0, 0, pageWidth, 39, "F");
  setFillColor([77, 42, 126]);
  doc.circle(197, 8, 25, "F");
  setFillColor([126, 87, 194]);
  doc.rect(0, 0, 4, 39, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(17);
  setTextColor(palette.white);
  doc.text("QUIZPOLIS", margin, 15);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  setTextColor([224, 213, 244]);
  doc.text("RELATORIO DE PERFIL MULTIDIMENSIONAL", margin, 23);
  doc.setFontSize(8);
  setTextColor([198, 180, 226]);
  const dateText = new Date().toLocaleDateString("pt-BR", { dateStyle: "long" });
  doc.text(`${dateText}  |  ${participantName}`, margin, 31);

  const profileY = 47;
  setFillColor(palette.lightPurple);
  setDrawColor(palette.border);
  doc.roundedRect(margin, profileY, contentWidth, 35, 3, 3, "FD");
  setTextColor(palette.purple);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("PERFIL PREDOMINANTE", margin + 6, profileY + 9);
  setTextColor(palette.ink);
  doc.setFontSize(18);
  doc.text(String(results.generalLabel || "Perfil multidimensional").toUpperCase(), margin + 6, profileY + 19, {
    maxWidth: contentWidth - 12
  });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  setTextColor(palette.muted);
  doc.text(
    "Uma sintese das tendencias observadas; nao define identidade politica ou filiacao partidaria.",
    margin + 6,
    profileY + 29,
    { maxWidth: contentWidth - 12 }
  );

  const cardsY = 89;
  const cardGap = 6;
  const cardWidth = (contentWidth - cardGap) / 2;
  const cardHeight = 49;
  const valuesX = margin;
  const pragmatismX = margin + cardWidth + cardGap;

  [valuesX, pragmatismX].forEach((x) => {
    setFillColor(palette.white);
    setDrawColor(palette.border);
    doc.roundedRect(x, cardsY, cardWidth, cardHeight, 3, 3, "FD");
  });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  setTextColor(palette.purple);
  doc.text("VALORES PRIORITARIOS", valuesX + 5, cardsY + 8);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  setTextColor(palette.ink);

  const values = selectedValues.slice(0, 4).map((valueId) => {
    const value = VALUES_LIST.find((item) => item.id === valueId);
    return value ? value.text : String(valueId);
  });
  if (values.length === 0) values.push("Nenhum valor selecionado");
  values.forEach((value, index) => {
    const lineY = cardsY + 17 + index * 7;
    setFillColor(palette.lightPurple);
    doc.circle(valuesX + 8, lineY - 1, 2, "F");
    setTextColor(palette.ink);
    doc.text(value, valuesX + 13, lineY, { maxWidth: cardWidth - 18 });
  });

  const pragmatism = results.pragmatism || {};
  const pragmatismScore = Number.isFinite(pragmatism.score)
    ? Math.max(0, Math.min(100, pragmatism.score))
    : 50;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  setTextColor(palette.purple);
  doc.text("ESTILO DE DECISAO", pragmatismX + 5, cardsY + 8);
  doc.setFontSize(15);
  setTextColor(palette.ink);
  doc.text(`${pragmatismScore}/100`, pragmatismX + 5, cardsY + 19);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  setTextColor(palette.muted);
  doc.text(String(pragmatism.style || "Pragmatismo moderado"), pragmatismX + 34, cardsY + 18, {
    maxWidth: cardWidth - 39
  });

  const meterX = pragmatismX + 5;
  const meterY = cardsY + 24;
  const meterWidth = cardWidth - 10;
  setFillColor(palette.track);
  doc.roundedRect(meterX, meterY, meterWidth, 2.5, 1.25, 1.25, "F");
  setFillColor(palette.purple);
  if (pragmatismScore > 0) {
    doc.roundedRect(meterX, meterY, meterWidth * pragmatismScore / 100, 2.5, 1.25, 1.25, "F");
  }
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  setTextColor(palette.muted);
  const pragmatismDescription = doc.splitTextToSize(
    String(pragmatism.description || "Indicador do estilo de decisao nas questoes contextuais."),
    cardWidth - 10
  ).slice(0, 2);
  doc.text(pragmatismDescription, pragmatismX + 5, cardsY + 33);

  const axesTitleY = 148;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  setTextColor(palette.ink);
  doc.text("POSICIONAMENTO POR EIXO", margin, axesTitleY);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  setTextColor(palette.muted);
  doc.text("Escala de 0 a 100; a marca central indica 50.", margin, axesTitleY + 5);

  const axisEntries = Object.entries(results.dimensions || {});
  const axisStartY = axesTitleY + 12;
  const axisRowHeight = 18;
  axisEntries.forEach(([axisKey, axis], index) => {
    const rowY = axisStartY + index * axisRowHeight;
    const score = Number.isFinite(axis.score) ? Math.max(0, Math.min(100, axis.score)) : 50;
    const barX = margin + 1;
    const barY = rowY + 5.5;
    const barWidth = contentWidth - 2;
    const barHeight = 3.2;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    setTextColor(palette.ink);
    doc.text(String(axis.name || axisKey), margin, rowY + 3.5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    setTextColor(palette.muted);
    doc.text(String(axis.label || ""), margin + 42, rowY + 3.5);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    setTextColor(palette.purple);
    doc.text(`${Math.round(score)}/100`, pageWidth - margin, rowY + 3.5, { align: "right" });

    setFillColor(palette.track);
    doc.roundedRect(barX, barY, barWidth, barHeight, 1.6, 1.6, "F");
    setFillColor(palette.purple);
    if (score > 0) {
      doc.roundedRect(barX, barY, barWidth * score / 100, barHeight, 1.6, 1.6, "F");
    }
    setDrawColor([75, 58, 95]);
    doc.setLineWidth(0.35);
    doc.line(barX + barWidth / 2, barY - 0.7, barX + barWidth / 2, barY + barHeight + 0.7);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    setTextColor(palette.muted);
    doc.text(String(axis.leftLabel || ""), barX, rowY + 13);
    doc.text(String(axis.rightLabel || ""), barX + barWidth, rowY + 13, { align: "right" });
  });

  const footerY = pageHeight - 10;
  setDrawColor(palette.border);
  doc.setLineWidth(0.25);
  doc.line(margin, footerY - 4, pageWidth - margin, footerY - 4);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  setTextColor(palette.muted);
  doc.text("QUIZPOLIS  |  Relatorio informativo baseado nas respostas deste questionario.", margin, footerY);
  doc.text("1", pageWidth - margin, footerY, { align: "right" });

  if (typeof aiInsight === "string" && aiInsight.trim()) {
    let pageNumber = 2;
    const drawInsightHeader = () => {
      setFillColor(palette.deepPurple);
      doc.rect(0, 0, pageWidth, 39, "F");
      setFillColor([126, 87, 194]);
      doc.rect(0, 0, 4, 39, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(15);
      setTextColor(palette.white);
      doc.text("QUIZPOLIS", margin, 15);
      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      setTextColor([224, 213, 244]);
      doc.text("ANALISE PERSONALIZADA COM IA", margin, 24);
      doc.setFontSize(8);
      setTextColor([198, 180, 226]);
      doc.text(`${dateText}  |  ${participantName}`, margin, 31);
    };
    const drawInsightFooter = () => {
      setDrawColor(palette.border);
      doc.setLineWidth(0.25);
      doc.line(margin, footerY - 4, pageWidth - margin, footerY - 4);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);
      setTextColor(palette.muted);
      doc.text("QUIZPOLIS  |  Interpretacao gerada por IA; pode conter imprecisoes.", margin, footerY);
      doc.text(String(pageNumber), pageWidth - margin, footerY, { align: "right" });
    };

    doc.addPage();
    drawInsightHeader();
    let cursorY = 51;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    setTextColor(palette.ink);

    aiInsight.trim().split(/\r?\n/).forEach((paragraph) => {
      if (!paragraph.trim()) {
        cursorY += 3;
        return;
      }

      const lines = doc.splitTextToSize(paragraph.trim(), contentWidth);
      lines.forEach((line) => {
        if (cursorY > footerY - 13) {
          drawInsightFooter();
          doc.addPage();
          pageNumber += 1;
          drawInsightHeader();
          cursorY = 51;
          doc.setFont("helvetica", "normal");
          doc.setFontSize(10);
          setTextColor(palette.ink);
        }
        doc.text(line, margin, cursorY);
        cursorY += 5;
      });
      cursorY += 2;
    });

    drawInsightFooter();
  }

  return doc;
}

export function exportToPDF(results, answers, notes = {}, tradeoffAnswers = {}, selectedValues = [], includeGabarito = true, participantName = "Participante", aiInsight = "") {
  const doc = createReportPdfDocument(results, answers, notes, tradeoffAnswers, selectedValues, includeGabarito, participantName, aiInsight);
  doc.save(`Quizpolis_Relatorio_V2_${new Date().getTime()}.pdf`);
}

export async function exportToImage(element, includeAiInsight = true) {
  if (!element || typeof element.getBoundingClientRect !== "function") {
    throw new Error("Não foi possível localizar o relatório para exportar.");
  }

  const { default: html2canvas } = await import("html2canvas");
  const canvas = await html2canvas(element, {
    backgroundColor: "#020617",
    logging: false,
    scale: 2,
    useCORS: true,
    windowWidth: 1024,
    onclone: (clonedDocument) => {
      const clonedReport = clonedDocument.getElementById("report-content");
      if (clonedReport) {
        clonedReport.style.width = "896px";
        clonedReport.style.maxWidth = "896px";
      }
      if (!includeAiInsight) {
        clonedDocument.getElementById("ai-insight-content")?.remove();
      }
    }
  });
  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob((result) => {
      if (result) resolve(result);
      else reject(new Error("Não foi possível criar o arquivo de imagem."));
    }, "image/png");
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Quizpolis_Relatorio_V2_${Date.now()}.png`;
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportToText(results, answers, notes, tradeoffAnswers, selectedValues) {
  // Simplificado para V2
  let content = "QUIZPOLIS V2 — DIAGNÓSTICO\n";
  content += "=================================\n\n";
  content += `PERFIL: ${results.generalLabel}\n\n`;
  content += `Pragmatismo: ${results.pragmatism.score}/100 - ${results.pragmatism.style}\n`;
  content += `${results.pragmatism.description}\n\n`;

  content += "DIMENSÕES:\n";
  Object.keys(results.dimensions).forEach(key => {
    const a = results.dimensions[key];
    content += `- ${a.name}: ${a.score}/100 (${a.label})\n`;
  });

  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Quizpolis_V2_${new Date().getTime()}.txt`;
  link.click();
}

export function exportToJSON(results, answers, notes, tradeoffAnswers, selectedValues) {
  const data = {
    metadata: {
      generatedAt: new Date().toISOString(),
      version: "2.0"
    },
    diagnostic: results,
    rawAnswers: answers,
    tradeoffAnswers,
    selectedValues,
    notes
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Quizpolis_Backup_V2_${new Date().getTime()}.json`;
  link.click();
}
