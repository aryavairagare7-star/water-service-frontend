import React from "react";

const StatsCard = ({ title, value, icon, bgColor }) => {
  return (
    <div className={`card text-white ${bgColor} shadow-sm mb-3`}>
      <div className="card-body d-flex align-items-center gap-3">
        <div className="fs-3">{icon}</div>
        <div>
          <h6 className="card-title mb-0">{title}</h6>
          <h4 className="card-text">{value}</h4>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;