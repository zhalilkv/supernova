# Supernova — Full Stack Project Guide

## React + Redux Toolkit + Styled Components | Node.js + Express | MongoDB | Telegram Bot

---

## СТРУКТУРА ПРОЕКТА

supernova/
├── frontend/
│ ├── public/
│ ├── src/
│ │ ├── components/ ← переиспользуемые UI компоненты
│ │ │ ├── Button.jsx
│ │ │ ├── Card.jsx
│ │ │ ├── Input.jsx
│ │ │ ├── Navbar.jsx
│ │ │ └── Footer.jsx
│ │ ├── pages/
│ │ │ ├── Home.jsx
│ │ │ ├── Courses.jsx
│ │ │ ├── CourseDetail.jsx
│ │ │ └── Enroll.jsx
│ │ ├── store/
│ │ │ ├── index.js
│ │ │ └── coursesSlice.js
│ │ ├── styles/
│ │ │ └── globalStyles.js
│ │ ├── App.jsx
│ │ └── main.jsx
├── backend/
│ ├── models/
│ │ └── Enrollment.js
│ ├── routes/
│ │ └── enrollments.js
│ ├── bot/
│ │ └── telegram.js
│ ├── .env
│ └── server.js
└── README.md
