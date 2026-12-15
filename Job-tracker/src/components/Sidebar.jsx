import React from 'react';
import { NavLink } from 'react-router-dom';

function Sidebar() {
  const sideItems = [
    { id: 1, value: 'Dashboard', to: '/', icon: '📊' },
    { id: 2, value: 'Applications', to: '/applications', icon: '📄' },
    { id: 3, value: 'Interviews', to: '/interview', icon: '🎯' },
    { id: 4, value: 'Analytics', to: '/analytics', icon: '📈' },
    { id: 5, value: 'Settings', to: '/setting', icon: '⚙️' },
  ];

  return (
    <aside className="sticky top-0 h-screen w-20 md:w-64 bg-blue-950 py-8 px-3 md:px-4 flex flex-col justify-between transition-all duration-300 shrink-0">
      <div>

        <div className="mb-10 px-2 flex items-center justify-center md:justify-start">
          <span className="bg-blue-700 py-1 px-3 rounded-xl text-white text-2xl font-bold md:mr-3">
            ✓
          </span>
          <span className="hidden md:inline text-white text-2xl font-bold">
            JobTracker
          </span>
        </div>


        <ul className="space-y-2">
          {sideItems.map((item) => (
            <li key={item.id}>
              <NavLink
                to={item.to}
                title={item.value}
                className={({ isActive }) =>
                  `flex items-center justify-center md:justify-start py-3 px-3 md:px-4 rounded-lg transition-colors ${isActive
                    ? 'bg-blue-700 text-white font-medium'
                    : 'text-gray-400 hover:bg-blue-800 hover:text-white'
                  }`
                }
              >
                <span className="md:mr-4 text-lg">{item.icon}</span>
                <span className="hidden md:inline">{item.value}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>


      <div className="hidden md:block text-center p-5 rounded-2xl bg-blue-600/90 text-white text-sm shadow-sm">
        <p className="leading-relaxed">
          Keep tracking your applications and stay consistent!
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
