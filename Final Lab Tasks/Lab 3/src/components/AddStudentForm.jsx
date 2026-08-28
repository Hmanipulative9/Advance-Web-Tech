import React, { useState, useEffect, useContext } from 'react';
import { StudentContext } from '../context/StudentContext';

const PREDEFINED_COLORS = ['purple', 'blue', 'cyan', 'emerald', 'orange', 'rose', 'violet', 'amber', 'teal', 'pink', 'indigo'];

export default function AddStudentForm() {
  const { students, addStudent } = useContext(StudentContext);

  // Form states
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [major, setMajor] = useState('');
  const [gpa, setGpa] = useState('');
  const [courses, setCourses] = useState('');

  // Validation errors state
  const [errors, setErrors] = useState({});

  // Success Notification state
  const [successMessage, setSuccessMessage] = useState('');

  // Task 4: Auto-dismiss success notification after 3 seconds
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Reset validation errors
    const newErrors = {};

    // 1. Name validation
    if (!name.trim()) {
      newErrors.name = 'Full Name is required';
    }

    // 2. ID validation (numeric + unique)
    const formattedId = `STU-2026-${studentId.trim()}`;
    if (!studentId.trim()) {
      newErrors.studentId = 'Student ID digit suffix is required';
    } else if (!/^\d+$/.test(studentId.trim())) {
      newErrors.studentId = 'Student ID must contain only digits';
    } else {
      const exists = students.some(s => s.id === formattedId || s.id === studentId.trim());
      if (exists) {
        newErrors.studentId = 'Student ID must be unique';
      }
    }

    // 3. Major validation
    if (!major.trim()) {
      newErrors.major = 'Major is required';
    }

    // 4. GPA validation (number 0.0 - 4.0)
    const gpaVal = parseFloat(gpa);
    if (!gpa.trim()) {
      newErrors.gpa = 'GPA is required';
    } else if (isNaN(gpaVal) || gpaVal < 0 || gpaVal > 4.0) {
      newErrors.gpa = 'GPA must be a number between 0.0 and 4.0';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Parse comma-separated courses and assign random colors
    const courseList = courses
      .split(',')
      .map(c => c.trim())
      .filter(c => c.length > 0)
      .map(cName => ({
        name: cName,
        color: PREDEFINED_COLORS[Math.floor(Math.random() * PREDEFINED_COLORS.length)]
      }));

    // Construct new student object
    const newStudent = {
      id: formattedId,
      name: name.trim(),
      major: major.trim(),
      gpa: gpaVal,
      credits: Math.floor(Math.random() * 40) + 80, // Generate random credits (80-120)
      enrolledCourses: courseList,
    };

    // Add to global context
    addStudent(newStudent);

    // Reset Form
    setName('');
    setStudentId('');
    setMajor('');
    setGpa('');
    setCourses('');
    setErrors({});

    // Trigger Notification
    setSuccessMessage('Student registered successfully!');
  };

  return (
    <div 
      className="add-student-form-container" 
      style={{ 
        backgroundColor: 'var(--card-bg)', 
        border: '1px solid var(--border-color)', 
        color: 'var(--text-color)',
        padding: '20px', 
        borderRadius: 'var(--border-radius)', 
        marginBottom: '25px' 
      }}
    >
      <h2 style={{ marginTop: 0, borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>Register New Student</h2>
      
      {/* Success Notification Alert */}
      {successMessage && (
        <div className="success-notification" style={{ backgroundColor: '#d4edda', border: '1px solid #c3e6cb', color: '#155724', padding: '10px 15px', borderRadius: '4px', marginBottom: '15px', fontWeight: 'bold' }}>
          ✅ {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Full Name */}
        <div className="form-group" style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Full Name</label>
          <input 
            type="text" 
            className="form-control" 
            style={{ 
              width: '100%', 
              padding: '8px', 
              border: errors.name ? '1px solid #e74c3c' : '1px solid var(--border-input)', 
              borderRadius: '4px',
              backgroundColor: 'var(--card-bg)',
              color: 'var(--text-color)',
              boxSizing: 'border-box'
            }}
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          />
          {errors.name && <span className="error-text" style={{ color: '#e74c3c', fontSize: '12px', display: 'block', marginTop: '4px' }}>{errors.name}</span>}
        </div>

        {/* Student ID */}
        <div className="form-group" style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Student ID (Suffix Digit - e.g. 098)</label>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-input)', borderRight: 'none', padding: '8px', borderRadius: '4px 0 0 4px', fontSize: '14px', color: 'var(--text-muted)' }}>STU-2026-</span>
            <input 
              type="text" 
              className="form-control" 
              style={{ 
                width: '100%', 
                padding: '8px', 
                border: errors.studentId ? '1px solid #e74c3c' : '1px solid var(--border-input)', 
                borderRadius: '0 4px 4px 0',
                backgroundColor: 'var(--card-bg)',
                color: 'var(--text-color)',
                boxSizing: 'border-box'
              }}
              value={studentId} 
              onChange={(e) => setStudentId(e.target.value)} 
              placeholder="e.g. 055"
            />
          </div>
          {errors.studentId && <span className="error-text" style={{ color: '#e74c3c', fontSize: '12px', display: 'block', marginTop: '4px' }}>{errors.studentId}</span>}
        </div>

        {/* Major */}
        <div className="form-group" style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Major</label>
          <input 
            type="text" 
            className="form-control" 
            style={{ 
              width: '100%', 
              padding: '8px', 
              border: errors.major ? '1px solid #e74c3c' : '1px solid var(--border-input)', 
              borderRadius: '4px',
              backgroundColor: 'var(--card-bg)',
              color: 'var(--text-color)',
              boxSizing: 'border-box'
            }}
            value={major} 
            onChange={(e) => setMajor(e.target.value)} 
            placeholder="e.g. Cyber Security"
          />
          {errors.major && <span className="error-text" style={{ color: '#e74c3c', fontSize: '12px', display: 'block', marginTop: '4px' }}>{errors.major}</span>}
        </div>

        {/* GPA */}
        <div className="form-group" style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>GPA (0.0 - 4.0)</label>
          <input 
            type="text" 
            className="form-control" 
            style={{ 
              width: '100%', 
              padding: '8px', 
              border: errors.gpa ? '1px solid #e74c3c' : '1px solid var(--border-input)', 
              borderRadius: '4px',
              backgroundColor: 'var(--card-bg)',
              color: 'var(--text-color)',
              boxSizing: 'border-box'
            }}
            value={gpa} 
            onChange={(e) => setGpa(e.target.value)} 
            placeholder="e.g. 3.75"
          />
          {errors.gpa && <span className="error-text" style={{ color: '#e74c3c', fontSize: '12px', display: 'block', marginTop: '4px' }}>{errors.gpa}</span>}
        </div>

        {/* Courses */}
        <div className="form-group" style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Enrolled Courses (comma-separated)</label>
          <input 
            type="text" 
            className="form-control" 
            style={{ 
              width: '100%', 
              padding: '8px', 
              border: '1px solid var(--border-input)', 
              borderRadius: '4px',
              backgroundColor: 'var(--card-bg)',
              color: 'var(--text-color)',
              boxSizing: 'border-box'
            }}
            value={courses} 
            onChange={(e) => setCourses(e.target.value)} 
            placeholder="e.g. Data Structures, Cyber Forensics"
          />
          <span style={{ color: 'var(--text-muted)', fontSize: '11px', display: 'block', marginTop: '4px' }}>Optional. Separate multiple courses using commas.</span>
        </div>

        <button 
          type="submit" 
          className="submit-btn" 
          style={{ 
            backgroundColor: 'var(--primary-color)', 
            color: '#ffffff', 
            border: 'none', 
            padding: '10px 20px', 
            borderRadius: '4px', 
            cursor: 'pointer', 
            fontWeight: 'bold',
            fontSize: '14px'
          }}
        >
          Add Student
        </button>
      </form>
    </div>
  );
}
