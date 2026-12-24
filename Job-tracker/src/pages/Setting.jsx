import React, { useContext } from 'react';
import { ApplicationContext } from '../context/ApplicationContext';

function Setting() {
  const { applications, setApplications } = useContext(ApplicationContext);

  const handleClearData = () => {
    if (applications.length === 0) return;

    const isConfirmed = window.confirm(
      'Are you sure you want to delete all job applications? This action cannot be undone.'
    );

    if (isConfirmed) {
      setApplications([]);
      localStorage.removeItem('applications');
    }
  };

  return (
    <div className="space-y-6 p-2">

      <div>
        <span className="uppercase text-blue-600 text-sm font-semibold tracking-wider">
          Customize your Experience
        </span>
        <h2 className="text-2xl font-bold text-gray-900 mt-1">Settings</h2>
      </div>


      <div className="border p-6 w-full max-w-md border-gray-200 bg-white rounded-2xl shadow-sm">
        <h3 className="font-bold text-xl text-gray-800">Data Management</h3>
        <p className="text-gray-600 text-sm mt-1.5 mb-4">
          Permanently remove all saved job applications from your browser storage.
        </p>
        <button
          onClick={handleClearData}
          disabled={applications.length === 0}
          className={`py-2 px-4 rounded-lg text-sm font-medium text-white transition-colors ${applications.length === 0
            ? 'bg-gray-300 cursor-not-allowed'
            : 'bg-red-600 hover:bg-red-700 cursor-pointer'
            }`}
        >
          Delete All Applications ({applications.length})
        </button>
      </div>
    </div>
  );
}

export default Setting;
