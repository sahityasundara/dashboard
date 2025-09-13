
import { initialDashboardState } from './data/initialDashboardState';

export function dashboardReducer(state, action) {
  switch (action.type) {
    case 'ADD_WIDGET_TO_CATEGORY': {
      const { categoryId, widget } = action.payload;
      return {
        ...state,
        categories: state.categories.map((category) =>
          category.id === categoryId
            ? { ...category, widgets: [...category.widgets, widget] }
            : category
        ),
      };
    }
    case 'REMOVE_WIDGET_FROM_CATEGORY': {
      const { categoryId, widgetId } = action.payload;
      return {
        ...state,
        categories: state.categories.map((category) =>
          category.id === categoryId
            ? { ...category, widgets: category.widgets.filter((w) => w.id !== widgetId) }
            : category
        ),
      };
    }
    case 'TOGGLE_WIDGET_VISIBILITY': {
        const { widgetId, targetCategoryId } = action.payload;
        const category = state.categories.find(cat => cat.id === targetCategoryId);

        if (!category) return state; 

        const widgetExists = category.widgets.some(w => w.id === widgetId);

        if (widgetExists) {
          
            return {
                ...state,
                categories: state.categories.map(cat =>
                    cat.id === targetCategoryId
                        ? { ...cat, widgets: cat.widgets.filter(w => w.id !== widgetId) }
                        : cat
                )
            };
        } else {
        
            const widgetToAdd = state.availableWidgets.find(w => w.id === widgetId);
            if (!widgetToAdd) {
                console.warn(`Widget with ID ${widgetId} not found in availableWidgets to add.`);
                return state;
            }
            return {
                ...state,
                categories: state.categories.map(cat =>
                    cat.id === targetCategoryId
                        ? { ...cat, widgets: [...cat.widgets, widgetToAdd] }
                        : cat
                )
            };
        }
    }
    default:
      return state;
  }
}

export { initialDashboardState };