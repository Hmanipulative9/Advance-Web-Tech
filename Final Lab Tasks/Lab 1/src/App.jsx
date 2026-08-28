import React from 'react';
import DashboardHeader from './components/DashboardHeader';
import StudentCard from './components/StudentCard';
import StatBadge from './components/StatBadge';

// Mock student records without avatars
const STUDENTS_DATA = [
  {
    id: 'STU-2026-081',
    name: 'Aria Vance',
    major: 'Computer Science',
    gpa: 3.95,
    credits: 104,
    enrolledCourses: [
      { name: 'Advanced Web Tech', color: 'purple' },
      { name: 'Artificial Intelligence', color: 'blue' },
      { name: 'Database Systems', color: 'cyan' },
    ],
  },
  {
    id: 'STU-2026-092',
    name: 'Liam Chen',
    major: 'Data Science',
    gpa: 3.82,
    credits: 92,
    enrolledCourses: [
      { name: 'Machine Learning', color: 'emerald' },
      { name: 'Big Data Analytics', color: 'orange' },
      { name: 'Linear Algebra', color: 'pink' },
    ],
  },
  {
    id: 'STU-2026-074',
    name: 'Elena Rostova',
    major: 'Cyber Security',
    gpa: 3.70,
    credits: 88,
    enrolledCourses: [
      { name: 'Network Security', color: 'rose' },
      { name: 'Cryptography', color: 'violet' },
      { name: 'Ethical Hacking', color: 'amber' },
    ],
  },
  {
    id: 'STU-2026-045',
    name: 'Marcus Brody',
    major: 'Software Engineering',
    gpa: 3.48,
    credits: 112,
    enrolledCourses: [
      { name: 'Software Architecture', color: 'blue' },
      { name: 'DevOps & CI/CD', color: 'teal' },
      { name: 'Human-Computer Interaction', color: 'indigo' },
    ],
  },
];

export default function App() {
  return (
    <div className="app-container">
      <DashboardHeader />

      <main className="dashboard-content">
        {/* StatBadge reused here at the top dashboard level */}
        <div className="dashboard-summary">
          <StatBadge label="Total Students" value={STUDENTS_DATA.length} />
          <StatBadge label="Current Semester" value="Fall 2026" />
        </div>

        <div className="student-list">
          {STUDENTS_DATA.map((student) => (
            <StudentCard
              key={student.id}
              id={student.id}
              name={student.name}
              major={student.major}
              gpa={student.gpa}
              credits={student.credits}
              enrolledCourses={student.enrolledCourses}
            />
          ))}
        </div>
      </main>

      <footer className="dashboard-footer">
        <p>Student Dashboard Portal - Lab 01</p>
      </footer>
    </div>
  );
}
