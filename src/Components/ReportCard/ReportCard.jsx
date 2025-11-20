import React, { useState } from 'react';
import { Download, User } from 'lucide-react';

const ReportCard = () => {
  const [studentInfo] = useState({
    name: 'Aarav Kumar',
    rollNumber: '2024-CS-042',
    class: 'X',
    division: 'A',
    academicYear: '2024-2025',
    attendance: 92,
    profilePhoto: null
  });

  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Mathematics', maxMarks: 100, obtained: 85 },
    { id: 2, name: 'Science', maxMarks: 100, obtained: 78 },
    { id: 3, name: 'English', maxMarks: 100, obtained: 92 },
    { id: 4, name: 'Computer Science', maxMarks: 100, obtained: 88 },
    { id: 5, name: 'Social Science', maxMarks: 100, obtained: 75 }
  ]);

  const [remarks, setRemarks] = useState('Excellent academic performance. Shows great potential in technical subjects. Recommended for advanced courses.');

  // Grade calculation function
  const calculateGrade = (percentage) => {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B+';
    if (percentage >= 60) return 'B';
    if (percentage >= 50) return 'C';
    return 'Fail';
  };

  // Calculate subject-wise grade
  const getSubjectGrade = (obtained, maxMarks) => {
    const percentage = (obtained / maxMarks) * 100;
    return calculateGrade(percentage);
  };

  // Calculate totals
  const calculateTotals = () => {
    const totalMax = subjects.reduce((sum, sub) => sum + sub.maxMarks, 0);
    const totalObtained = subjects.reduce((sum, sub) => sum + sub.obtained, 0);
    const percentage = ((totalObtained / totalMax) * 100).toFixed(2);
    const grade = calculateGrade(parseFloat(percentage));
    
    return { totalMax, totalObtained, percentage, grade };
  };

  const totals = calculateTotals();

  // Handle marks change
  const handleMarksChange = (id, value) => {
    const numValue = Math.max(0, Math.min(100, parseInt(value) || 0));
    setSubjects(subjects.map(sub => 
      sub.id === id ? { ...sub, obtained: numValue } : sub
    ));
  };

  // Download report as PDF (simplified version)
  const downloadReport = () => {
    window.print();
  };

  return (
    <div className="report-container">
      <div className="report-card">
        {/* Header */}
        <div className="report-header">
          <h1>Student Report Card</h1>
          <p className="school-name">Springfield International School</p>
          <p className="academic-year">Academic Year: {studentInfo.academicYear}</p>
        </div>

        {/* Student Information */}
        <div className="student-info-section">
          <div className="profile-photo">
            {studentInfo.profilePhoto ? (
              <img src={studentInfo.profilePhoto} alt="Student" />
            ) : (
              <User size={60} />
            )}
          </div>
          <div className="student-details">
            <div className="detail-row">
              <span className="label">Student Name:</span>
              <span className="value">{studentInfo.name}</span>
            </div>
            <div className="detail-row">
              <span className="label">Roll Number:</span>
              <span className="value">{studentInfo.rollNumber}</span>
            </div>
            <div className="detail-row">
              <span className="label">Class / Division:</span>
              <span className="value">{studentInfo.class} - {studentInfo.division}</span>
            </div>
            <div className="detail-row">
              <span className="label">Attendance:</span>
              <span className="value">{studentInfo.attendance}%</span>
            </div>
          </div>
        </div>

        {/* Marks Table */}
        <div className="marks-section">
          <h2>Academic Performance</h2>
          <div className="table-responsive">
            <table className="marks-table">
              <thead>
                <tr>
                  <th>Subject Name</th>
                  <th>Max Marks</th>
                  <th>Marks Obtained</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {subjects.map(subject => {
                  const grade = getSubjectGrade(subject.obtained, subject.maxMarks);
                  const isFail = grade === 'Fail';
                  return (
                    <tr key={subject.id} className={isFail ? 'fail-row' : ''}>
                      <td>{subject.name}</td>
                      <td>{subject.maxMarks}</td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          max={subject.maxMarks}
                          value={subject.obtained}
                          onChange={(e) => handleMarksChange(subject.id, e.target.value)}
                          className="marks-input"
                        />
                      </td>
                      <td>
                        <span className={`grade-badge ${isFail ? 'fail' : ''}`}>
                          {grade}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary Section */}
        <div className="summary-section">
          <div className="summary-card">
            <h3>Total Marks</h3>
            <p className="summary-value">{totals.totalObtained} / {totals.totalMax}</p>
          </div>
          <div className="summary-card">
            <h3>Percentage</h3>
            <p className="summary-value">{totals.percentage}%</p>
          </div>
          <div className="summary-card">
            <h3>Overall Grade</h3>
            <p className={`summary-value grade-${totals.grade.replace('+', 'plus')}`}>
              {totals.grade}
            </p>
          </div>
        </div>

        {/* Teacher Remarks */}
        <div className="remarks-section">
          <h2>Teacher's Remarks</h2>
          <textarea
            className="remarks-textarea"
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            placeholder="Enter teacher's remarks here..."
            rows="4"
          />
        </div>

        {/* Download Button */}
        <div className="actions-section">
          <button className="download-btn" onClick={downloadReport}>
            <Download size={20} />
            Download Report Card (PDF)
          </button>
        </div>

        {/* Footer */}
        <div className="report-footer">
          <div className="signature-block">
            <p>_____________________</p>
            <p>Class Teacher</p>
          </div>
          <div className="signature-block">
            <p>_____________________</p>
            <p>Principal</p>
          </div>
        </div>
      </div>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .report-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .report-card {
          max-width: 1000px;
          margin: 0 auto;
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
          padding: 40px;
        }

        .report-header {
          text-align: center;
          border-bottom: 3px solid #667eea;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }

        .report-header h1 {
          font-size: 2.5rem;
          color: #2d3748;
          margin-bottom: 10px;
        }

        .school-name {
          font-size: 1.2rem;
          color: #667eea;
          font-weight: 600;
        }

        .academic-year {
          color: #718096;
          margin-top: 5px;
        }

        .student-info-section {
          display: flex;
          gap: 30px;
          align-items: center;
          background: #f7fafc;
          padding: 25px;
          border-radius: 8px;
          margin-bottom: 30px;
        }

        .profile-photo {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }

        .student-details {
          flex: 1;
        }

        .detail-row {
          display: flex;
          padding: 10px 0;
          border-bottom: 1px solid #e2e8f0;
        }

        .detail-row:last-child {
          border-bottom: none;
        }

        .label {
          font-weight: 600;
          color: #4a5568;
          min-width: 150px;
        }

        .value {
          color: #2d3748;
          font-weight: 500;
        }

        .marks-section {
          margin-bottom: 30px;
        }

        .marks-section h2 {
          color: #2d3748;
          margin-bottom: 20px;
          font-size: 1.5rem;
        }

        .table-responsive {
          overflow-x: auto;
        }

        .marks-table {
          width: 100%;
          border-collapse: collapse;
          background: white;
        }

        .marks-table thead {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .marks-table th,
        .marks-table td {
          padding: 15px;
          text-align: left;
          border-bottom: 1px solid #e2e8f0;
        }

        .marks-table th {
          font-weight: 600;
          text-transform: uppercase;
          font-size: 0.875rem;
          letter-spacing: 0.5px;
        }

        .marks-table tbody tr:hover {
          background: #f7fafc;
        }

        .marks-input {
          width: 80px;
          padding: 8px;
          border: 2px solid #e2e8f0;
          border-radius: 6px;
          font-size: 1rem;
          text-align: center;
          transition: border-color 0.3s;
        }

        .marks-input:focus {
          outline: none;
          border-color: #667eea;
        }

        .grade-badge {
          display: inline-block;
          padding: 6px 16px;
          border-radius: 20px;
          font-weight: 600;
          background: #48bb78;
          color: white;
          font-size: 0.875rem;
        }

        .grade-badge.fail {
          background: #f56565;
        }

        .fail-row {
          background: #fff5f5;
        }

        .summary-section {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }

        .summary-card {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 25px;
          border-radius: 12px;
          text-align: center;
          color: white;
        }

        .summary-card h3 {
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 10px;
          opacity: 0.9;
        }

        .summary-value {
          font-size: 2rem;
          font-weight: 700;
        }

        .remarks-section {
          margin-bottom: 30px;
        }

        .remarks-section h2 {
          color: #2d3748;
          margin-bottom: 15px;
          font-size: 1.5rem;
        }

        .remarks-textarea {
          width: 100%;
          padding: 15px;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          font-size: 1rem;
          font-family: inherit;
          resize: vertical;
          transition: border-color 0.3s;
        }

        .remarks-textarea:focus {
          outline: none;
          border-color: #667eea;
        }

        .actions-section {
          text-align: center;
          margin-bottom: 30px;
        }

        .download-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 15px 40px;
          font-size: 1rem;
          font-weight: 600;
          border-radius: 8px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .download-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
        }

        .report-footer {
          display: flex;
          justify-content: space-around;
          padding-top: 40px;
          border-top: 2px solid #e2e8f0;
        }

        .signature-block {
          text-align: center;
        }

        .signature-block p:first-child {
          margin-bottom: 10px;
          color: #2d3748;
        }

        .signature-block p:last-child {
          font-weight: 600;
          color: #4a5568;
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .report-card {
            padding: 20px;
          }

          .report-header h1 {
            font-size: 1.8rem;
          }

          .student-info-section {
            flex-direction: column;
            text-align: center;
          }

          .detail-row {
            flex-direction: column;
            text-align: center;
            gap: 5px;
          }

          .label {
            min-width: auto;
          }

          .marks-table {
            font-size: 0.875rem;
          }

          .marks-table th,
          .marks-table td {
            padding: 10px;
          }

          .summary-section {
            grid-template-columns: 1fr;
          }

          .report-footer {
            flex-direction: column;
            gap: 30px;
          }
        }

        @media print {
          .report-container {
            background: white;
            padding: 0;
          }

          .download-btn {
            display: none;
          }

          .marks-input {
            border: none;
            pointer-events: none;
          }

          .remarks-textarea {
            border: 1px solid #e2e8f0;
            pointer-events: none;
          }
        }
      `}</style>
    </div>
  );
};

export default ReportCard;