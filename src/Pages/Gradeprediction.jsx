import React, { useState } from 'react';
import { GraduationCap, User, Hash, Calendar, FileText, TrendingUp, Award } from 'lucide-react';

const GradePredictionInput = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    rollNumber: '',
    attendance: '',
    internalMarks: '',
    assignmentScore: '',
    previousGPA: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Student name is required';
    }

    if (!formData.rollNumber.trim()) {
      newErrors.rollNumber = 'Roll number is required';
    }

    if (!formData.attendance) {
      newErrors.attendance = 'Attendance is required';
    } else if (formData.attendance < 0 || formData.attendance > 100) {
      newErrors.attendance = 'Attendance must be between 0 and 100';
    }

    if (!formData.internalMarks) {
      newErrors.internalMarks = 'Internal marks are required';
    } else if (formData.internalMarks < 0 || formData.internalMarks > 100) {
      newErrors.internalMarks = 'Internal marks must be between 0 and 100';
    }

    if (!formData.assignmentScore) {
      newErrors.assignmentScore = 'Assignment score is required';
    } else if (formData.assignmentScore < 0 || formData.assignmentScore > 100) {
      newErrors.assignmentScore = 'Assignment score must be between 0 and 100';
    }

    if (!formData.previousGPA) {
      newErrors.previousGPA = 'Previous semester GPA is required';
    } else if (formData.previousGPA < 0 || formData.previousGPA > 10) {
      newErrors.previousGPA = 'GPA must be between 0 and 10';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      console.log('Form Data Submitted:', formData);
      console.log('Student Name:', formData.studentName);
      console.log('Roll Number:', formData.rollNumber);
      console.log('Attendance:', formData.attendance + '%');
      console.log('Internal Marks:', formData.internalMarks);
      console.log('Assignment Score:', formData.assignmentScore);
      console.log('Previous Semester GPA:', formData.previousGPA);
      
      // Show success message
      alert('Grade prediction data submitted successfully! Check console for details.');
    } else {
      console.log('Form validation failed. Please check all fields.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-600 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <GraduationCap className="text-white" size={48} />
            <h1 className="text-4xl md:text-5xl font-bold text-white">Grade Prediction Input</h1>
          </div>
          <p className="text-blue-100 text-lg">Enter student details to predict academic performance</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
          <div className="space-y-6">
            {/* Student Name */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2 text-sm">
                <User size={18} className="text-purple-600" />
                Student Name
              </label>
              <input
                type="text"
                name="studentName"
                value={formData.studentName}
                onChange={handleChange}
                className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                  errors.studentName ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder="Enter full name"
              />
              {errors.studentName && (
                <p className="text-red-500 text-sm mt-1">{errors.studentName}</p>
              )}
            </div>

            {/* Roll Number */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2 text-sm">
                <Hash size={18} className="text-purple-600" />
                Roll Number
              </label>
              <input
                type="text"
                name="rollNumber"
                value={formData.rollNumber}
                onChange={handleChange}
                className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                  errors.rollNumber ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder="Enter roll number"
              />
              {errors.rollNumber && (
                <p className="text-red-500 text-sm mt-1">{errors.rollNumber}</p>
              )}
            </div>

            {/* Two Column Layout for Numbers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Attendance */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2 text-sm">
                  <Calendar size={18} className="text-purple-600" />
                  Attendance (%)
                </label>
                <input
                  type="number"
                  name="attendance"
                  value={formData.attendance}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  step="0.01"
                  className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                    errors.attendance ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="0-100"
                />
                {errors.attendance && (
                  <p className="text-red-500 text-sm mt-1">{errors.attendance}</p>
                )}
              </div>

              {/* Internal Marks */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2 text-sm">
                  <FileText size={18} className="text-purple-600" />
                  Internal Marks
                </label>
                <input
                  type="number"
                  name="internalMarks"
                  value={formData.internalMarks}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  step="0.01"
                  className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                    errors.internalMarks ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="0-100"
                />
                {errors.internalMarks && (
                  <p className="text-red-500 text-sm mt-1">{errors.internalMarks}</p>
                )}
              </div>
            </div>

            {/* Two Column Layout for Scores */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Assignment Score */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2 text-sm">
                  <TrendingUp size={18} className="text-purple-600" />
                  Assignment Score
                </label>
                <input
                  type="number"
                  name="assignmentScore"
                  value={formData.assignmentScore}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  step="0.01"
                  className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                    errors.assignmentScore ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="0-100"
                />
                {errors.assignmentScore && (
                  <p className="text-red-500 text-sm mt-1">{errors.assignmentScore}</p>
                )}
              </div>

              {/* Previous Semester GPA */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2 text-sm">
                  <Award size={18} className="text-purple-600" />
                  Previous Semester GPA
                </label>
                <input
                  type="number"
                  name="previousGPA"
                  value={formData.previousGPA}
                  onChange={handleChange}
                  min="0"
                  max="10"
                  step="0.01"
                  className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                    errors.previousGPA ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="0-10"
                />
                {errors.previousGPA && (
                  <p className="text-red-500 text-sm mt-1">{errors.previousGPA}</p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-4 rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-lg"
            >
              <GraduationCap size={24} />
              Predict Grade
            </button>
          </div>

          {/* Info Text */}
          <div className="mt-6 text-center text-gray-500 text-sm">
            <p>All fields are required for accurate grade prediction</p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-white text-sm">
          <p>Powered by AI-driven prediction algorithms</p>
        </div>
      </div>
    </div>
  );
};

export default GradePredictionInput;