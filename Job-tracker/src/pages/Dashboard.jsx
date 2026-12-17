import React, { useContext } from 'react';
import Statscard from '../components/Statscard';
import { ApplicationContext } from '../context/ApplicationContext';

function Dashboard() {
  const { applications } = useContext(ApplicationContext);

  const statusStyles = {
    Interview: 'bg-amber-100 text-amber-800',
    Applied: 'bg-blue-100 text-blue-800',
    Selected: 'bg-green-100 text-green-800',
    Rejected: 'bg-red-100 text-red-800',
  };

  const total = applications.length;
  const statuses = [
    { label: 'Applied', color: 'bg-blue-600' },
    { label: 'Interview', color: 'bg-amber-500' },
    { label: 'Selected', color: 'bg-green-600' },
    { label: 'Rejected', color: 'bg-red-500' },
  ];


  const recentApplications = [...applications].reverse().slice(0, 5);

  return (
    <div className="space-y-6 p-2">

      <div>
        <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
          Overview
        </span>
        <h1 className="font-bold text-2xl text-gray-900 mt-1">
          Welcome Back, Sahil
        </h1>
        <p className="text-gray-500 text-sm">
          Track your job applications and upcoming interviews in one place.
        </p>
      </div>

      <Statscard />


      <div className="flex flex-col lg:flex-row justify-between gap-6">

        <div className="w-full lg:w-[60%] border border-gray-200 rounded-xl p-6 bg-white shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Applications Overview
          </h2>

          {total === 0 ? (
            <div className="h-48 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg text-gray-400 text-sm">
              Add applications to see your progress breakdown
            </div>
          ) : (
            <div className="space-y-4">
              {statuses.map(({ label, color }) => {
                const count = applications.filter((app) => app.status === label).length;
                const percentage = Math.round((count / total) * 100);

                return (
                  <div key={label}>
                    <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
                      <span>{label}</span>
                      <span>
                        {count} ({percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2.5">
                      <div
                        className={`${color} h-2.5 rounded-full transition-all duration-300`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>


        <div className="w-full lg:w-[40%] border border-gray-200 rounded-xl p-6 bg-white shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Recent Applications
          </h2>

          {recentApplications.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-12">
              No recent applications found.
            </p>
          ) : (
            <div className="divide-y divide-gray-100">
              {recentApplications.map((app) => (
                <div
                  key={app.id}
                  className="py-3 first:pt-0 last:pb-0 flex justify-between items-center"
                >
                  <div>
                    <p className="font-semibold text-gray-800">{app.companyName}</p>
                    <p className="text-sm text-gray-500">{app.jobRole}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[app.status] || 'bg-gray-100 text-gray-800'
                      }`}
                  >
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
