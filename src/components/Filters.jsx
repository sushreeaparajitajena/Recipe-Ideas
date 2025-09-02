import React from "react";

const Filters = () => {
  return (
    <div className="filters">
      <select>
        <option>⏱️ Quick Meals &lt; 30 min</option>
        <option>30–60 min</option>
        <option>Slow Cook</option>
      </select>

      <select>
        <option>🍽️ Comfort</option>
        <option>Healthy</option>
        <option>Adventurous</option>
      </select>

      <select>
        <option>🚫 No Restrictions</option>
        <option>No Seafood</option>
        <option>No Dairy</option>
      </select>
    </div>
  );
};

export default Filters;
