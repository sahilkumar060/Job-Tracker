import React, { useContext } from 'react';
import { ApplicationContext } from '../context/ApplicationContext';

function Interview() {
  const { applications } = useContext(ApplicationContext);

  const interviews = applications.filter(
    (app) => app.status?.toLowerCase() === 'interview'
  );

  return (
    <div className="space-y-6 p-2">

      <div>
        <span className="text-blue-600 uppercase text-sm font-semibold tracking-wider">
          Prepare for your next Opportunity
        </span>
        <h2 className="font-bold text-2xl text-gray-900 mt-1">Interview</h2>
      </div>


      <div className="border py-6 px-6 border-gray-200 rounded-xl bg-white shadow-sm">
        <h3 className="font-bold text-xl text-gray-800 mb-5">
          Upcoming Interviews ({interviews.length})
        </h3>

        {interviews.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-10">
            No upcoming interviews scheduled yet. Keep applying!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {interviews.map((app) => (
              <div
                key={app.id || app.companyName}
                className="border border-gray-200 p-4 rounded-xl bg-white hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="text-lg font-bold text-gray-800">
                      {app.companyName}
                    </h4>
                    <span className="px-2.5 py-0.5 text-xs font-medium bg-amber-100 text-amber-800 rounded-full">
                      {app.status}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-blue-600 mt-1">
                    {app.jobRole}
                  </p>

                  <div className="mt-3 space-y-1 text-xs text-gray-500">
                    {app.date && <p>📅 Date: {app.date}</p>}
                    {app.location && <p>📍 {app.location}</p>}
                    {app.notes && (
                      <p className="text-gray-600 italic mt-2 bg-gray-50 p-2 rounded">
                        "{app.notes}"
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Interview;
