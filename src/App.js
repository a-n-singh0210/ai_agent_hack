import React, { useState } from 'react';
import Dashboard from './Dashboard.jsx';
import UpgradeNow from './UpgradeNow.jsx';
import ScheduleDemo from './ScheduleDemo.jsx';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  // Simple routing function
  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  // Render the appropriate component based on currentPage
  const renderPage = () => {
    switch (currentPage) {
      case 'upgrade':
        return <UpgradeNow navigateTo={navigateTo} />;
      case 'demo':
        return <ScheduleDemo navigateTo={navigateTo} />;
      default:
        return <Dashboard navigateTo={navigateTo} />;
    }
  };

  return (
    <div>
      {renderPage()}
    </div>
  );
}

export default App;
