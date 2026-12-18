import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { ApplicationContext } from '../context/ApplicationContext';

function Applications() {
  const { applications, addApplication } = useContext(ApplicationContext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      status: 'Applied',
    },
  });

  const onSubmit = (data) => {
    addApplication({ ...data, id: Date.now() });
    reset();
  };

  const statusStyles = {
    Applied: 'bg-blue-100 text-blue-700',
    Interview: 'bg-amber-100 text-amber-700',
    Selected: 'bg-emerald-100 text-emerald-700',
    Rejected: 'bg-rose-100 text-rose-700',
  };

  const formfields = [
    { name: 'companyName', placeholder: 'Company Name *', type: 'text', required: 'Company name is required' },
    { name: 'jobRole', placeholder: 'Job Role *', type: 'text', required: 'Job role is required' },
    { name: 'location', placeholder: 'Location', type: 'text' },
    { name: 'date', type: 'date' },
    { name: 'status', type: 'select' },
    { name: 'salary', placeholder: 'Salary/Stipend', type: 'number' },
    { name: 'jobUrl', placeholder: 'Job URL', type: 'text' },
    { name: 'notes', placeholder: 'Notes', type: 'textarea' },
  ];

  return (
    <div className="space-y-6 p-2">
      <div>
        <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
          Manage Your Opportunities
        </span>
        <h2 className="text-2xl font-bold text-gray-900 mt-1">Applications</h2>
      </div>

      <div className="flex flex-col lg:flex-row justify-between gap-6">

        <div className="w-full lg:w-[35%] border border-gray-200 p-6 rounded-xl bg-white shadow-sm h-fit">
          <h3 className="font-bold text-xl text-gray-800 mb-4">Add Application</h3>
          <form id="jobForm" className="grid gap-3" onSubmit={handleSubmit(onSubmit)}>
            {formfields.map((field) => (
              <div key={field.name} className="flex flex-col">
                {field.type === 'textarea' ? (
                  <textarea
                    rows="3"
                    className="border border-gray-200 p-2.5 rounded-lg text-sm focus:outline-blue-600"
                    placeholder={field.placeholder}
                    {...register(field.name)}
                  />
                ) : field.type === 'select' ? (
                  <select
                    className="border border-gray-200 p-2.5 rounded-lg text-sm focus:outline-blue-600"
                    {...register(field.name)}
                  >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                ) : (
                  <input
                    type={field.type}
                    className={`border p-2.5 rounded-lg text-sm focus:outline-blue-600 ${errors[field.name] ? 'border-red-500' : 'border-gray-200'
                      }`}
                    placeholder={field.placeholder}
                    {...register(field.name, { required: field.required })}
                  />
                )}

                {errors[field.name] && (
                  <span className="text-red-500 text-xs mt-1">{errors[field.name].message}</span>
                )}
              </div>
            ))}

            <button
              type="submit"
              className="text-white py-2.5 mt-2 bg-blue-700 hover:bg-blue-800 font-medium rounded-lg transition-colors cursor-pointer"
            >
              Add Application
            </button>
          </form>
        </div>


        <div className="w-full lg:w-[65%] border border-gray-200 rounded-xl bg-white shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Recently Added ({applications.length})
          </h2>

          {applications.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-10">
              No applications added yet. Fill out the form to add one!
            </p>
          ) : (
            <div className="space-y-3">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="p-4 border border-gray-100 rounded-lg hover:bg-gray-50 flex justify-between items-center transition-colors"
                >
                  <div>
                    <p className="font-bold text-gray-800">
                      {app.jobRole}{' '}
                      <span className="text-blue-600">@ {app.companyName}</span>
                    </p>
                    <div className="flex flex-wrap gap-3 text-xs text-gray-500 mt-1">
                      {app.location && <span>📍 {app.location}</span>}
                      {app.date && <span>📅 {app.date}</span>}
                      {app.salary && <span>💰 ₹{app.salary}</span>}
                      {app.jobUrl && (
                        <a
                          href={app.jobUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          🔗 Job Link
                        </a>
                      )}
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[app.status] || 'bg-gray-100 text-gray-700'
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

export default Applications;
