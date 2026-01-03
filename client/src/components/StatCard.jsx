import Card from './Card';
import './StatCard.css';

const StatCard = ({ title, value, icon, color = 'primary', trend, className = '' }) => {
  return (
    <Card className={`stat-card stat-card-${color} ${className}`} hover>
      <div className="stat-card-content">
        <div className="stat-card-header">
          <h3 className="stat-card-title">{title}</h3>
          {icon && <div className="stat-card-icon">{icon}</div>}
        </div>
        <div className="stat-card-value">{value}</div>
        {trend && (
          <div className={`stat-card-trend trend-${trend.type}`}>
            {trend.text}
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatCard;
