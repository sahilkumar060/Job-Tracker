import React, { createContext, useState, useEffect } from "react";


export const ApplicationContext = createContext();

export function ApplicationProvider({ children }) {

  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem("applications");
    return saved ? JSON.parse(saved) : [];
  });


  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications));
  }, [applications]);


  const addApplication = (newApp) => {
    setApplications((prev) => [...prev, { id: Date.now(), ...newApp }]);
  };

  return (
    <ApplicationContext.Provider
      value={{ applications, setApplications, addApplication }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}
