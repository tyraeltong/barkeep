import React from "react";

const COLORS = {
  restaurant: "#e07b54",
  park: "#5a9e6f",
  museum: "#7b68c8",
  bar: "#c0a040",
  cafe: "#a0734f",
  shop: "#4a9ec0",
  landmark: "#c06080",
  other: "#888",
};

export default function CategoryBadge({ category }) {
  const color = COLORS[category] || COLORS.other;
  return (
    <span
      className="category-badge"
      style={{ backgroundColor: color }}
    >
      {category}
    </span>
  );
}
