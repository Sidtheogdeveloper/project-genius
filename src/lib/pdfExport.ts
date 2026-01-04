import jsPDF from 'jspdf';
import { ProjectOutput } from '@/types/project';

export async function exportProjectToPDF(output: ProjectOutput): Promise<void> {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - 2 * margin;
  let yPos = margin;

  const colors = {
    primary: [20, 120, 140] as [number, number, number],
    text: [30, 40, 50] as [number, number, number],
    muted: [100, 110, 120] as [number, number, number],
    accent: [230, 160, 30] as [number, number, number],
    light: [245, 247, 250] as [number, number, number],
  };

  const checkPageBreak = (height: number) => {
    if (yPos + height > pageHeight - margin) {
      pdf.addPage();
      yPos = margin;
      return true;
    }
    return false;
  };

  const addHeading = (text: string, level: 1 | 2 | 3 = 1) => {
    const sizes = { 1: 18, 2: 14, 3: 12 };
    const spacing = { 1: 12, 2: 8, 3: 6 };
    
    checkPageBreak(20);
    
    pdf.setFontSize(sizes[level]);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(...colors.primary);
    pdf.text(text, margin, yPos);
    yPos += spacing[level];
  };

  const addParagraph = (text: string, indent: number = 0) => {
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(...colors.text);
    
    const lines = pdf.splitTextToSize(text, contentWidth - indent);
    
    for (const line of lines) {
      checkPageBreak(6);
      pdf.text(line, margin + indent, yPos);
      yPos += 5;
    }
    yPos += 2;
  };

  const addBulletPoint = (text: string, indent: number = 0) => {
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(...colors.text);
    
    const bulletIndent = indent + 5;
    const textIndent = bulletIndent + 5;
    const lines = pdf.splitTextToSize(text, contentWidth - textIndent);
    
    checkPageBreak(6);
    pdf.text('•', margin + bulletIndent, yPos);
    
    for (let i = 0; i < lines.length; i++) {
      if (i > 0) checkPageBreak(6);
      pdf.text(lines[i], margin + textIndent, yPos);
      yPos += 5;
    }
  };

  const addLabelValue = (label: string, value: string, indent: number = 0) => {
    checkPageBreak(8);
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(...colors.muted);
    pdf.text(label + ':', margin + indent, yPos);
    
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(...colors.text);
    const labelWidth = pdf.getTextWidth(label + ': ');
    const valueLines = pdf.splitTextToSize(value, contentWidth - indent - labelWidth - 5);
    
    for (let i = 0; i < valueLines.length; i++) {
      if (i === 0) {
        pdf.text(valueLines[i], margin + indent + labelWidth, yPos);
      } else {
        yPos += 5;
        checkPageBreak(6);
        pdf.text(valueLines[i], margin + indent + labelWidth, yPos);
      }
    }
    yPos += 6;
  };

  const addScoreBox = (label: string, score: number, x: number, y: number) => {
    const boxWidth = 35;
    const boxHeight = 25;
    
    // Background
    pdf.setFillColor(...colors.light);
    pdf.roundedRect(x, y, boxWidth, boxHeight, 3, 3, 'F');
    
    // Score
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    const scoreColor = score >= 8 ? [40, 160, 100] : score >= 6 ? [200, 160, 40] : [200, 80, 60];
    pdf.setTextColor(...(scoreColor as [number, number, number]));
    pdf.text(`${score}/10`, x + boxWidth / 2, y + 12, { align: 'center' });
    
    // Label
    pdf.setFontSize(7);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(...colors.muted);
    const labelLines = pdf.splitTextToSize(label, boxWidth - 4);
    pdf.text(labelLines, x + boxWidth / 2, y + 18, { align: 'center' });
  };

  const addSection = (number: string, title: string) => {
    checkPageBreak(15);
    yPos += 5;
    
    // Section header background
    pdf.setFillColor(...colors.light);
    pdf.roundedRect(margin - 2, yPos - 5, contentWidth + 4, 10, 2, 2, 'F');
    
    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(...colors.primary);
    pdf.text(`${number} ${title}`, margin, yPos);
    yPos += 10;
  };

  // ===== HEADER =====
  pdf.setFillColor(...colors.primary);
  pdf.rect(0, 0, pageWidth, 40, 'F');
  
  pdf.setFontSize(24);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(255, 255, 255);
  pdf.text('ProjectGenius', margin, 18);
  
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  pdf.text('AI Project Advisor - Comprehensive Analysis Report', margin, 28);
  
  pdf.setFontSize(8);
  pdf.text(`Generated: ${new Date().toLocaleDateString('en-IN', { 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  })}`, pageWidth - margin - 40, 28);
  
  yPos = 55;

  // ===== PROJECT TITLE =====
  pdf.setFontSize(20);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(...colors.primary);
  const titleLines = pdf.splitTextToSize(output.title, contentWidth);
  for (const line of titleLines) {
    pdf.text(line, margin, yPos);
    yPos += 10;
  }
  yPos += 5;

  // ===== SECTIONS =====

  // 1. Problem Statement
  addSection('1.', 'Problem Statement');
  addParagraph(output.problemStatement);

  // 2. Proposed Solution
  addSection('2.', 'Proposed Solution');
  addParagraph(output.proposedSolution);

  // 3. Tech Stack
  addSection('3.', 'Tech Stack');
  if (output.techStack.frontend.length > 0) {
    addLabelValue('Frontend', output.techStack.frontend.join(', '));
  }
  if (output.techStack.backend.length > 0) {
    addLabelValue('Backend', output.techStack.backend.join(', '));
  }
  if (output.techStack.database.length > 0) {
    addLabelValue('Database', output.techStack.database.join(', '));
  }
  if (output.techStack.aiModels.length > 0) {
    addLabelValue('AI/ML Models', output.techStack.aiModels.join(', '));
  }
  if (output.techStack.apis.length > 0) {
    addLabelValue('APIs/Tools', output.techStack.apis.join(', '));
  }

  // 4. Core Features
  addSection('4.', 'Core Features');
  for (const feature of output.coreFeatures) {
    addBulletPoint(feature);
  }

  // 5. Innovation
  addSection('5.', 'Innovation / Uniqueness');
  addParagraph(output.innovation);

  // 6. Feasibility
  addSection('6.', 'Feasibility Analysis');
  addLabelValue('Time Feasibility', output.feasibility.time);
  addLabelValue('Skill Feasibility', output.feasibility.skill);
  addLabelValue('Resource Feasibility', output.feasibility.resource);
  addLabelValue('Risk Level', output.feasibility.riskLevel);

  // 7. Evaluation Scores
  addSection('7.', 'Hackathon / Evaluation Perspective');
  checkPageBreak(40);

  const scoreStartX = margin + 10;
  const scoreY = yPos;
  addScoreBox('Problem Relevance', output.evaluation.problemRelevance, scoreStartX, scoreY);
  addScoreBox('Technical Depth', output.evaluation.technicalDepth, scoreStartX + 40, scoreY);
  addScoreBox('Innovation', output.evaluation.innovation, scoreStartX + 80, scoreY);
  addScoreBox('Presentation', output.evaluation.presentationPotential, scoreStartX + 120, scoreY);

  yPos = scoreY + 35;
  addLabelValue('Overall Impression', output.evaluation.overallImpression);

  // 8. Improvements
  addSection('8.', 'Improvement Suggestions');
  for (const improvement of output.improvements) {
    addBulletPoint(improvement);
  }

  // 9. Viva Questions
  addSection('9.', 'Viva / Interview Questions');

  addHeading('Basic Questions', 3);
  for (const q of output.vivaQuestions.basic) {
    addBulletPoint(`Q: ${q.question}`);
    addParagraph(`Hint: ${q.hint}`, 10);
  }

  addHeading('Intermediate Questions', 3);
  for (const q of output.vivaQuestions.intermediate) {
    addBulletPoint(`Q: ${q.question}`);
    addParagraph(`Hint: ${q.hint}`, 10);
  }

  addHeading('Advanced Questions', 3);
  for (const q of output.vivaQuestions.advanced) {
    addBulletPoint(`Q: ${q.question}`);
    addParagraph(`Hint: ${q.hint}`, 10);
  }

  // 10. Extensions
  addSection('10.', 'Extensions & Future Scope');
  addLabelValue('Final Year Project', output.extensions.finalYear);
  addLabelValue('Startup Idea', output.extensions.startup);
  addLabelValue('Research Paper', output.extensions.research);

  // 11. Portfolio Value
  if (output.portfolioValue) {
    addSection('11.', 'Portfolio Value');
    addLabelValue('Skills Demonstrated', output.portfolioValue.skillsDemonstrated.join(', '));
    addLabelValue('Industry Relevance', output.portfolioValue.industryRelevance);
    
    addHeading('Interview Talking Points', 3);
    for (const point of output.portfolioValue.interviewTalkingPoints) {
      addBulletPoint(point);
    }
    
    addLabelValue('Resume Description', output.portfolioValue.resumeDescription);
  }

  // ===== FOOTER ON LAST PAGE =====
  const totalPages = pdf.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    pdf.setPage(i);
    pdf.setFontSize(8);
    pdf.setTextColor(...colors.muted);
    pdf.text(
      `Page ${i} of ${totalPages} | Generated by ProjectGenius`,
      pageWidth / 2,
      pageHeight - 10,
      { align: 'center' }
    );
  }

  // Save the PDF
  const fileName = output.title
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .replace(/\s+/g, '_')
    .substring(0, 50);
  pdf.save(`${fileName}_ProjectGenius.pdf`);
}
