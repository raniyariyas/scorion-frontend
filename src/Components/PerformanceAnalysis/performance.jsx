import React, { useState } from 'react';
import { User, BookOpen, TrendingUp, Award, Calendar, Target, AlertCircle, CheckCircle, BarChart3 } from 'lucide-react';

const PerformanceAnalysisPage = () => {
  // Mock student data
  const [studentData] = useState({
    student: {
      name: "Aarav Kumar",
      rollNumber: "2024-CS-042",
      class: "X-A",
      profileImage: null
    },
    subjects: [
      { id: 1, name: "Mathematics", marks: 85, maxMarks: 100, grade: "A" },
      { id: 2, name: "Science", marks: 78, maxMarks: 100, grade: "B+" },
      { id: 3, name: "English", marks: 92, maxMarks: 100, grade: "A+" },
      { id: 4, name: "Computer Science", marks: 88, maxMarks: 100, grade: "A" },
      { id: 5, name: "Social Science", marks: 75, maxMarks: 100, grade: "B+" },
      { id: 6, name: "Hindi", marks: 82, maxMarks: 100, grade: "A" }
    ],
    attendance: 92,
    overallGrade: "A",
    improvements: [
      {
        id: 1,
        subject: "Science",
        suggestion: "Focus more on practical experiments and concept clarity",
        priority: "medium",
        icon: "📚"
      },
      {
        id: 2,
        subject: "Social Science",
        suggestion: "Improve map work and historical timeline understanding",
        priority: "medium",
        icon: "🗺️"
      },
      {
        id: 3,
        subject: "Mathematics",
        suggestion: "Maintain excellent performance through regular practice",
        priority: "low",
        icon: "✅"
      },
      {
        id: 4,
        subject: "General",
        suggestion: "Increase attendance to above 95% for better performance",
        priority: "high",
        icon: "📅"
      }
    ]
  });

  // Calculate statistics
  const calculateAverage = () => {
    const total = studentData.subjects.reduce((sum, subject) => sum + subject.marks, 0);
    return (total / studentData.subjects.length).toFixed(2);
  };

  const getGradeColor = (grade) => {
    const colors = {
      'A+': 'text-purple-600 bg-purple-100',
      'A': 'text-blue-600 bg-blue-100',
      'B+': 'text-indigo-600 bg-indigo-100',
      'B': 'text-cyan-600 bg-cyan-100',
      'C': 'text-yellow-600 bg-yellow-100'
    };
    return colors[grade] || 'text-gray-600 bg-gray-100';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'border-red-300 bg-red-50',
      medium: 'border-yellow-300 bg-yellow-50',
      low: 'border-green-300 bg-green-50'
    };
    return colors[priority] || 'border-gray-300 bg-gray-50';
  };

  const getPerformanceLevel = (average) => {
    if (average >= 90) return { text: 'Excellent', color: 'text-purple-600', bgColor: 'bg-purple-100' };
    if (average >= 80) return { text: 'Very Good', color: 'text-blue-600', bgColor: 'bg-blue-100' };
    if (average >= 70) return { text: 'Good', color: 'text-indigo-600', bgColor: 'bg-indigo-100' };
    if (average >= 60) return { text: 'Average', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    return { text: 'Needs Improvement', color: 'text-red-600', bgColor: 'bg-red-100' };
  };

  const average = calculateAverage();
  const performanceLevel = getPerformanceLevel(average);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white py-8 px-4 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <BarChart3 size={32} />
            <h1 className="text-3xl md:text-4xl font-bold">Performance Analysis</h1>
          </div>
          <p className="text-blue-100 text-sm md:text-base">Comprehensive academic performance overview and insights</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Student Info Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-purple-100">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Profile Picture */}
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              {studentData.student.profileImage ? (
                <img src={studentData.student.profileImage} alt="Student" className="w-full h-full rounded-full object-cover" />
              ) : (
                <User size={40} />
              )}
            </div>
            
            {/* Student Details */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{studentData.student.name}</h2>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-gray-600">
                <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg">
                  <BookOpen size={18} className="text-blue-600" />
                  <span className="font-medium">Roll: {studentData.student.rollNumber}</span>
                </div>
                <div className="flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-lg">
                  <Award size={18} className="text-purple-600" />
                  <span className="font-medium">Class: {studentData.student.class}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Overall Average Card */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white transform transition hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <Target size={28} />
              <div className={`px-3 py-1 rounded-full ${performanceLevel.bgColor} ${performanceLevel.color} text-xs font-semibold`}>
                {performanceLevel.text}
              </div>
            </div>
            <h3 className="text-sm font-medium opacity-90 mb-1">Overall Average</h3>
            <p className="text-4xl font-bold">{average}%</p>
          </div>

          {/* Attendance Card */}
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white transform transition hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <Calendar size={28} />
              {studentData.attendance >= 90 ? (
                <CheckCircle size={24} className="text-green-300" />
              ) : (
                <AlertCircle size={24} className="text-yellow-300" />
              )}
            </div>
            <h3 className="text-sm font-medium opacity-90 mb-1">Attendance</h3>
            <p className="text-4xl font-bold">{studentData.attendance}%</p>
          </div>

          {/* Grade Level Card */}
          <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl shadow-lg p-6 text-white transform transition hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <Award size={28} />
              <div className="text-3xl">🏆</div>
            </div>
            <h3 className="text-sm font-medium opacity-90 mb-1">Overall Grade</h3>
            <p className="text-4xl font-bold">{studentData.overallGrade}</p>
          </div>

          {/* Total Subjects Card */}
          <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl shadow-lg p-6 text-white transform transition hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <BookOpen size={28} />
              <TrendingUp size={24} />
            </div>
            <h3 className="text-sm font-medium opacity-90 mb-1">Total Subjects</h3>
            <p className="text-4xl font-bold">{studentData.subjects.length}</p>
          </div>
        </div>

        {/* Subject-wise Performance */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-purple-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <BookOpen className="text-purple-600" size={28} />
            Subject-wise Performance
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {studentData.subjects.map((subject) => (
              <div 
                key={subject.id} 
                className="border-2 border-gray-100 rounded-xl p-5 hover:border-purple-300 transition-all hover:shadow-md bg-gradient-to-br from-white to-gray-50"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-gray-800 text-lg">{subject.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${getGradeColor(subject.grade)}`}>
                    {subject.grade}
                  </span>
                </div>
                
                <div className="flex items-end gap-2 mb-3">
                  <span className="text-3xl font-bold text-gray-800">{subject.marks}</span>
                  <span className="text-lg text-gray-500 mb-1">/ {subject.maxMarks}</span>
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${(subject.marks / subject.maxMarks) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Improvement Suggestions */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-purple-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <TrendingUp className="text-purple-600" size={28} />
            Improvement Suggestions
          </h2>
          
          <div className="space-y-4">
            {studentData.improvements.map((improvement) => (
              <div 
                key={improvement.id} 
                className={`border-l-4 rounded-lg p-5 ${getPriorityColor(improvement.priority)} transition-all hover:shadow-md`}
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{improvement.icon}</span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="font-bold text-gray-800 text-lg">{improvement.subject}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                        improvement.priority === 'high' ? 'bg-red-200 text-red-800' :
                        improvement.priority === 'medium' ? 'bg-yellow-200 text-yellow-800' :
                        'bg-green-200 text-green-800'
                      }`}>
                        {improvement.priority} Priority
                      </span>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{improvement.suggestion}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          <p className="flex items-center justify-center gap-2">
            <AlertCircle size={16} />
            This analysis is based on current performance metrics and is updated in real-time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PerformanceAnalysisPage;