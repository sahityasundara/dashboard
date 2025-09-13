import React from 'react';
import Widget from './Widget';
import './Category.css';

const Category = ({ category, onRemoveWidget, onAddWidgetClick }) => {
  return (
    <div className="dashboard-category">
      <div className="category-header">
        <h3>{category.name}</h3>
        {}
        {category.id !== "cspm-executive" && ( 
            <button className="add-widget-btn-small" onClick={() => onAddWidgetClick(category.id)}>
                Add Widget +
            </button>
        )}
      </div>
      <div className="category-widgets-grid">
        {category.widgets.map((widget) => (
          <Widget
            key={widget.id}
            widget={widget}
            categoryId={category.id}
            onRemove={onRemoveWidget}
          />
        ))}
        {}
        {}
      </div>
    </div>
  );
};

export default Category;