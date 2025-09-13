import React, { useState, useEffect } from 'react';
import './AddWidgetModal.css';

const AddWidgetModal = ({
  isOpen,
  onClose,
  allCategories,
  availableWidgets,
  onAddWidget,
  selectedCategoryForModal,
  onToggleWidgetInModal,
  searchTerm,
  onSearchTermChange
}) => {
  const [newWidgetName, setNewWidgetName] = useState('');
  const [newWidgetText, setNewWidgetText] = useState('');
  const [selectedCategoryForNewWidget, setSelectedCategoryForNewWidget] = useState(selectedCategoryForModal);
  const [tab, setTab] = useState('existing'); // 'existing' or 'custom'

  useEffect(() => {
    setSelectedCategoryForNewWidget(selectedCategoryForModal || (allCategories.length > 0 ? allCategories[0].id : null));
  }, [selectedCategoryForModal, allCategories]);

  if (!isOpen) return null;

  const currentCategoryWidgets = allCategories.find(cat => cat.id === selectedCategoryForNewWidget)?.widgets || [];

  const handleSubmitNewWidget = () => {
    if (newWidgetName && newWidgetText && selectedCategoryForNewWidget) {
      onAddWidget(newWidgetName, newWidgetText, selectedCategoryForNewWidget);
      setNewWidgetName('');
      setNewWidgetText('');
    } else {
      alert('Please fill in all fields for the new widget.');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Add Widget</h3>
          <span className="close-btn" onClick={onClose}>&times;</span>
        </div>

        <div className="modal-tabs">
          <button
            className={tab === 'existing' ? 'active' : ''}
            onClick={() => setTab('existing')}
          >
            Existing Widgets
          </button>
          <button
            className={tab === 'custom' ? 'active' : ''}
            onClick={() => setTab('custom')}
          >
            Create Custom Widget
          </button>
        </div>

        {tab === 'existing' && (
          <div className="modal-body">
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search widgets..."
                value={searchTerm}
                onChange={(e) => onSearchTermChange(e.target.value)}
              />
            </div>
            <div className="category-selection-for-existing">
                <label>Add to Category:</label>
                <select
                    value={selectedCategoryForNewWidget || ''}
                    onChange={(e) => setSelectedCategoryForNewWidget(e.target.value)}
                >
                    {allCategories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                </select>
            </div>
            <div className="available-widgets-list">
              {availableWidgets.length > 0 ? (
                availableWidgets.map((widget) => {
                  const isChecked = currentCategoryWidgets.some(w => w.id === widget.id);
                  return (
                    <div key={widget.id} className="widget-item">
                      <input
                        type="checkbox"
                        id={`widget-${widget.id}`}
                        checked={isChecked}
                        onChange={() => onToggleWidgetInModal(widget.id, selectedCategoryForNewWidget)}
                      />
                      <label htmlFor={`widget-${widget.id}`}>
                        <strong>{widget.name}</strong> <span className="widget-category-tag">({widget.category})</span>
                        <p>{widget.description}</p>
                      </label>
                    </div>
                  );
                })
              ) : (
                <p>No widgets found.</p>
              )}
            </div>
          </div>
        )}

        {tab === 'custom' && (
          <div className="modal-body custom-widget-form">
            <div className="form-group">
              <label htmlFor="newWidgetName">Widget Name:</label>
              <input
                id="newWidgetName"
                type="text"
                value={newWidgetName}
                onChange={(e) => setNewWidgetName(e.target.value)}
                placeholder="e.g., My Custom Alert Feed"
              />
            </div>
            <div className="form-group">
              <label htmlFor="newWidgetText">Widget Content (Text):</label>
              <textarea
                id="newWidgetText"
                value={newWidgetText}
                onChange={(e) => setNewWidgetText(e.target.value)}
                placeholder="Enter text or a brief description for this widget."
                rows="4"
              ></textarea>
            </div>
            <div className="form-group">
                <label htmlFor="targetCategory">Add to Category:</label>
                <select
                    id="targetCategory"
                    value={selectedCategoryForNewWidget || ''}
                    onChange={(e) => setSelectedCategoryForNewWidget(e.target.value)}
                >
                    {allCategories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                </select>
            </div>
            <div className="modal-footer">
              <button className="confirm-btn" onClick={handleSubmitNewWidget}>Add Custom Widget</button>
              <button className="cancel-btn" onClick={onClose}>Cancel</button>
            </div>
          </div>
        )}

        {tab === 'existing' && (
          <div className="modal-footer">
              <button className="cancel-btn" onClick={onClose}>Done</button>
          </div>
        )}

      </div>
    </div>
  );
};

export default AddWidgetModal;