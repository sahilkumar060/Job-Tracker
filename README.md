Job Application Tracker

A clean, responsive frontend web application built with React to help job seekers organize, monitor, and analyze their job search progress in one place.

✨ Features

• Dashboard Overview: View real-time metrics (total applications, scheduled interviews, offers/selections, and rejections) using dynamic stats cards.

• Application Management: Add and track job applications with validated inputs powered by React Hook Form.

• Interview Tracking: Dedicated view to filter and monitor upcoming and ongoing interview stages.

• Search & Filtering: Quickly locate specific companies, roles, or application statuses via the navigation search bar.

• Analytics View: Visualize application breakdowns and track overall job search performance.

• Persistent Storage: Automatically syncs all application data with browser LocalStorage so progress is saved across page reloads, with an option in Settings to reset data.

🛠️ Tech Stack

• Frontend: React.js

• Routing: React Router (NavLink)

• State Management: React Context API (ApplicationContext)

• Forms & Validation: React Hook Form

• Styling: Tailwind CSS

• Storage: Browser LocalStorage

src/
├── components/       # Reusable UI components (Navbar, Sidebar, Statscard)
├── context/          # Global state management (ApplicationContext)
├── pages/            # Main application views (Dashboard, Applications, Interview, Analytics, Settings)
├── App.jsx           # Main routing and layout setup
└── main.jsx          # Application entry point


🚀 Getting Started

1. Clone the repositorybash
git clone https://github.com/sahilkumar060/Job-Tracker.git
cd job-tracker

2. Install dependenciesbash
npm install

3. Start the development serverbash
npm run dev
