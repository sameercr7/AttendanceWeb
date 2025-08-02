import React, { useState } from "react";
import "./App.css";
import Login from "./components/Login";
import Layout from "./components/Layout";
import Dashboard from "./components/Dashboard";
import Projects from "./components/Projects";
import LeaveManagement from "./components/LeaveManagement";
import TeamManagement from "./components/TeamManagement";
import { Toaster } from "./components/ui/toaster";

function App() {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleLogin = (role, userData) => {
    setUserRole(role);
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setUserRole(null);
    setCurrentPage('dashboard');
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard user={user} userRole={userRole} />;
      case 'projects':
        return <Projects user={user} userRole={userRole} />;
      case 'leave':
        return <LeaveManagement user={user} userRole={userRole} />;
      case 'team':
        return userRole === 'admin' ? <TeamManagement user={user} userRole={userRole} /> : <Dashboard user={user} userRole={userRole} />;
      default:
        return <Dashboard user={user} userRole={userRole} />;
    }
  };

  if (!user) {
    return (
      <div className="App">
        <Login onLogin={handleLogin} />
        <Toaster />
      </div>
    );
  }

  return (
    <div className="App">
      <Layout
        user={user}
        userRole={userRole}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onLogout={handleLogout}
      >
        {renderContent()}
      </Layout>
      <Toaster />
    </div>
  );
}

export default App;