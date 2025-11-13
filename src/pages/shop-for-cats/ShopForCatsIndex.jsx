import React from 'react';
import { useLocation } from 'react-router-dom';
import CatFood from './CatFood';

export default function ShopForCatsIndex() {
  const location = useLocation();
  const q = new URLSearchParams(location.search).get('category') || '';
  const cat = q.toLowerCase();

  // For now, map food-related categories to CatFood page
  if (cat.includes('food') || cat === 'catfood' || cat === 'cat-food' || cat.includes('cat-food')) {
    return <CatFood />;
  }

  // default: show CatFood
  return <CatFood />;
}
