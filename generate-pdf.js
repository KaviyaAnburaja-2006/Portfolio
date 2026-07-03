const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const doc = new PDFDocument({ margin: 40, size: 'A4' });
const outputPath = path.join(__dirname, 'public', 'Kaviya_A_Resume.pdf');
const stream = fs.createWriteStream(outputPath);

doc.pipe(stream);

// Title
doc.fontSize(18).font('Helvetica-Bold').text('Kaviya A', { align: 'center' });
doc.fontSize(10).font('Helvetica').text('Final-Year AI & Data Science Student | Java Developer', { align: 'center' });

// Contact Info
doc.fontSize(8.5).font('Helvetica').text('Email: kaviyaanburaja2006@gmail.com | Phone: 9751841402', { align: 'center' });
doc.fontSize(8.5).text('GitHub: https://github.com/KaviyaAnburaja-2006', { align: 'center' });
doc.fontSize(8.5).text('LinkedIn: https://www.linkedin.com/in/kaviya-a-ab75a22a1', { align: 'center' });
doc.fontSize(8.5).text('LeetCode: https://leetcode.com/u/Kaviya_2706/', { align: 'center' });

doc.moveTo(40, doc.y + 8).lineTo(555, doc.y + 8).stroke();
doc.moveDown(0.3);

// PROFILE SECTION
doc.fontSize(11).font('Helvetica-Bold').text('PROFILE', { indent: 0 });
doc.fontSize(9.5).font('Helvetica').text('Final-year AI & Data Science student with strong skills in Core Java, SQL, OOP, DSA, Machine Learning, NLP, and Data Analytics, seeking a Software/Java Developer role.', { align: 'left' });

doc.moveDown(0.4);

// EDUCATION SECTION
doc.fontSize(11).font('Helvetica-Bold').text('EDUCATION');
doc.fontSize(9.5).font('Helvetica-Bold').text('Dr. N.G.P Institute of Technology - B.Tech Artificial Intelligence & Data Science');
doc.fontSize(9).font('Helvetica').text('2023-2027 | CGPA: 8.00');
doc.fontSize(9.5).font('Helvetica-Bold').text('Victory Higher Secondary School - Higher Secondary');
doc.fontSize(9).font('Helvetica').text('2023 | 85.3%');
doc.fontSize(9.5).font('Helvetica-Bold').text('St. Theresa\'s Girls Higher Secondary School - SSLC');
doc.fontSize(9).font('Helvetica').text('2021');

doc.moveDown(0.4);

// EXPERIENCE SECTION
doc.fontSize(11).font('Helvetica-Bold').text('EXPERIENCE');
doc.fontSize(9.5).font('Helvetica-Bold').text('Data Analyst Intern - I-Bacus Technology');
doc.fontSize(9).font('Helvetica').text('Python, Pandas, NumPy, Matplotlib, Exploratory Data Analysis, Business Insights, Data Visualization.');

doc.moveDown(0.4);

// PROJECTS SECTION
doc.fontSize(11).font('Helvetica-Bold').text('PROJECTS');
doc.fontSize(9).font('Helvetica').text('• Email Validation - Python, Tkinter, email validation, analytics dashboard.');
doc.text('• Spam Detection System - Python, NLP, TF-IDF, Naive Bayes, Streamlit.');
doc.text('• Skill Sync Analyzer - Python, React.js, Flask, Scikit-learn, NLP, resume screening.');
doc.text('• Synthetic Biometric Voting System - Java, React.js, MySQL, fingerprint authentication.');

doc.moveDown(0.4);

// SKILLS SECTION
doc.fontSize(11).font('Helvetica-Bold').text('SKILLS');
doc.fontSize(9).font('Helvetica').text('Java, Python, C, SQL, HTML, CSS, JavaScript, Machine Learning, Deep Learning, NLP, Power BI, OOP, DSA, DBMS, Git, GitHub, VS Code, MySQL.');

doc.moveDown(0.4);

// CERTIFICATIONS SECTION
doc.fontSize(11).font('Helvetica-Bold').text('CERTIFICATIONS');
doc.fontSize(9).font('Helvetica').text('• NPTEL - Design & Implementation of Human-Computer Interface (Elite)');
doc.text('• NPTEL - Privacy & Security in Online Social Media');
doc.text('• Deloitte - Data Analytics Job Simulation');

doc.moveDown(0.4);

// ACHIEVEMENTS SECTION
doc.fontSize(11).font('Helvetica-Bold').text('ACHIEVEMENTS');
doc.fontSize(9).font('Helvetica').text('• DevSpark\'25 - 24-Hour Hackathon');
doc.text('• CRYPTERA 2026 - Final Round');
doc.text('• Skill Sync Analyzer Hackathon Participant');
doc.text('• VANET Workshop - CIT Pinnacle 2K24');

doc.end();

stream.on('finish', () => {
  console.log('✅ Professional PDF resume generated: Kaviya_A_Resume.pdf');
});

