import React from 'react';
import './Widget.css';

const Widget = ({ widget, categoryId, onRemove }) => {
  const renderWidgetContent = (widget) => {
    switch (widget.type) {
      case 'summary-chart':
        return (
          <div className="widget-content summary-chart">
            <div className="chart-circle">
              <span className="total">{widget.data.total}</span>
            </div>
            <div className="chart-legend">
              <div className="legend-item blue">Connected ({widget.data.connected})</div>
              <div className="legend-item grey">Not Connected ({widget.data.notConnected})</div>
            </div>
          </div>
        );
      case 'risk-gauge':
        return (
          <div className="widget-content risk-gauge">
            <div className="gauge-circle">
              <span className="total">{widget.data.total}</span>
            </div>
            <div className="gauge-legend">
              <div className="legend-item red">Failed ({widget.data.failed})</div>
              <div className="legend-item orange">Warning ({widget.data.warning})</div>
              <div className="legend-item grey">Not available ({widget.data.notAvailable})</div>
              <div className="legend-item green">Passed ({widget.data.passed})</div>
            </div>
          </div>
        );
      case 'empty-graph':
        return (
          <div className="widget-content empty-graph">
            <p className="no-data">{widget.data.content}</p>
          </div>
        );
      case 'progress-bar-stack':
        const totalVulnerabilities = widget.data.totalVulnerabilities || widget.data.totalImages;
        return (
          <div className="widget-content progress-bar-stack">
            <div className="progress-value">{totalVulnerabilities}</div>
            <p className="progress-label">{widget.data.totalVulnerabilities ? "total vulnerabilities" : "total images"}</p>
            <div className="progress-bar-container">
              {widget.data.critical > 0 && <div className="progress-segment critical" style={{ width: `${(widget.data.critical / totalVulnerabilities) * 100}%` }}></div>}
              {widget.data.high > 0 && <div className="progress-segment high" style={{ width: `${(widget.data.high / totalVulnerabilities) * 100}%` }}></div>}
              {widget.data.medium > 0 && <div className="progress-segment medium" style={{ width: `${(widget.data.medium / totalVulnerabilities) * 100}%` }}></div>}
              {widget.data.low > 0 && <div className="progress-segment low" style={{ width: `${(widget.data.low / totalVulnerabilities) * 100}%` }}></div>}
            </div>
            <div className="progress-legend">
              {widget.data.critical > 0 && <span className="critical">Critical ({widget.data.critical})</span>}
              {widget.data.high > 0 && <span className="high">High ({widget.data.high})</span>}
              {widget.data.medium > 0 && <span className="medium">Medium ({widget.data.medium})</span>}
              {widget.data.low > 0 && <span className="low">Low ({widget.data.low})</span>}
            </div>
          </div>
        );
      case 'text-display':
        return (
          <div className="widget-content text-display">
            <p>{widget.data.content}</p>
          </div>
        );
      default:
        return (
          <div className="widget-content default-display">
            <p>Widget content for: {widget.name}</p>
            <p>Type: {widget.type || 'Unknown'}</p>
            {widget.data && <pre>{JSON.stringify(widget.data, null, 2)}</pre>}
          </div>
        );
    }
  };

  return (
    <div className="widget">
      <div className="widget-header">
        <h4>{widget.name}</h4>
        <span className="remove-widget-icon" onClick={() => onRemove(categoryId, widget.id)}>×</span>
      </div>
      {renderWidgetContent(widget)}
    </div>
  );
};

export default Widget;