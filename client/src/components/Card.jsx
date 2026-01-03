import './Card.css';

const Card = ({ children, className = '', padding = 'medium', hover = false, ...props }) => {
  const paddingClass = `card-padding-${padding}`;
  const hoverClass = hover ? 'card-hover' : '';
  const classes = `card ${paddingClass} ${hoverClass} ${className}`.trim();
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default Card;



