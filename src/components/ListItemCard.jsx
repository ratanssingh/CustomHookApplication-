import React from 'react';

const ListItemCard = ({ title, subtitle }) => {
  return (
    <div className="list-item-card">
      <h3>{title}</h3>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
};

export default ListItemCard;