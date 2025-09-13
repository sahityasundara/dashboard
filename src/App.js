import React, { useReducer, useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Category from './components/Category';
import AddWidgetModal from './components/AddWidgetModal';
import { dashboardReducer, initialDashboardState } from './dashboardReducer';

function App() {
  const [dashboardState, dispatch] = useReducer(dashboardReducer, initialDashboardState);
  const [isAddWidgetModalOpen, setIsAddWidgetModalOpen] = useState(false);
  const [selectedCategoryForModal, setSelectedCategoryForModal] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

 
  const openAddWidgetModal = (categoryId) => {
    setSelectedCategoryForModal(categoryId);
    setIsAddWidgetModalOpen(true);
  };

  const closeAddWidgetModal = () => {
    setIsAddWidgetModalOpen(false);
    setSelectedCategoryForModal(null);
    setSearchTerm(''); 
  };

  const handleAddWidget = (widgetName, widgetText, targetCategoryId, widgetType = 'text-display') => {
    const newWidget = {
      id: `custom-widget-${Date.now()}`, // Unique ID
      name: widgetName,
      type: widgetType,
      data: { content: widgetText },
      description: widgetText,
    };
    dispatch({ type: 'ADD_WIDGET_TO_CATEGORY', payload: { categoryId: targetCategoryId, widget: newWidget } });
    closeAddWidgetModal();
  };

  const handleRemoveWidget = (categoryId, widgetId) => {
    dispatch({ type: 'REMOVE_WIDGET_FROM_CATEGORY', payload: { categoryId, widgetId } });
  };

  const handleToggleWidgetInModal = (widgetId, targetCategoryId) => {
    
    const category = dashboardState.dashboard.categories.find(cat => cat.id === targetCategoryId);
    const widgetExists = category?.widgets.some(w => w.id === widgetId);

    if (widgetExists) {
      dispatch({ type: 'REMOVE_WIDGET_FROM_CATEGORY', payload: { categoryId: targetCategoryId, widgetId } });
    } else {
      const widgetToAdd = dashboardState.dashboard.availableWidgets.find(w => w.id === widgetId);
      if (widgetToAdd) {
        dispatch({ type: 'ADD_WIDGET_TO_CATEGORY', payload: { categoryId: targetCategoryId, widget: widgetToAdd } });
      }
    }
  };

   const filteredAvailableWidgets = dashboardState.dashboard.availableWidgets.filter(widget =>
    widget.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    widget.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    widget.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <Header />
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h2>CNAPP Dashboard</h2>
          <div className="dashboard-actions">
            <button className="add-widget-btn" onClick={() => openAddWidgetModal(null)}>
              Add Widget +
            </button>
            <div className="date-filter">
              <span>Last 2 days</span> ▼
            </div>
          </div>
        </div>

        {}
        {dashboardState.dashboard.categories.map((category) => (
          <Category
            key={category.id}
            category={category}
            onRemoveWidget={handleRemoveWidget}
            onAddWidgetClick={() => openAddWidgetModal(category.id)}
                     allCategories={dashboardState.dashboard.categories}
          />
        ))}
      </div>

      <AddWidgetModal
        isOpen={isAddWidgetModalOpen}
        onClose={closeAddWidgetModal}
              allCategories={dashboardState.dashboard.categories}
        availableWidgets={filteredAvailableWidgets}
        onAddWidget={handleAddWidget}
        selectedCategoryForModal={selectedCategoryForModal}
        onToggleWidgetInModal={handleToggleWidgetInModal}
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
      />
    </div>
  );
}

export default App;