import './StatusBadge.css';

const StatusBadge = ({ status, className = '' }) => {
  const statusLower = status?.toLowerCase() || '';

  const statusConfig = {
    pending: { label: 'Pending', class: 'badge-pending' },
    approved: { label: 'Approved', class: 'badge-approved' },
    rejected: { label: 'Rejected', class: 'badge-rejected' },
    submitted: { label: 'Submitted', class: 'badge-submitted' },
  };

  const config = statusConfig[statusLower] || { label: status, class: 'badge-default' };

  return (
    <span className={`badge ${config.class} ${className}`.trim()}>
      {config.label}
    </span>
  );
};

export default StatusBadge;
