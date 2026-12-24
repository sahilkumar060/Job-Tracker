import React from 'react';
import Statscard from '../components/Statscard';
import { ApplicationContext } from '../context/ApplicationContext';
import { useContext } from 'react';

function Analytics() {
  const { applications } = useContext(ApplicationContext);
  const total = applications.length;
  const statuses = [
    { label: 'Applied', color: 'bg-blue-600' },
    { label: 'Interview', color: 'bg-amber-500' },
    { label: 'Selected', color: 'bg-green-600' },
    { label: 'Rejected', color: 'bg-red-500' },
  ];


  return (
    <div className="space-y-6 p-4">

      <div>
        <span className="uppercase text-blue-600 text-sm font-semibold">
          Understand Your Progress
        </span>
        <h2 className="text-2xl font-bold mt-1">Analytics</h2>
      </div>

      <Statscard />

      <div className="border border-gray-200 bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Application Status
        </h3>

        <div className="">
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

      </div>
    </div>
  );
}

export default Analytics;
