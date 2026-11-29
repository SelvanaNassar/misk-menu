
import { useState } from "react";

import MenuHero from "../components/menu/MenuHero";
import CategoryFilter from "../components/menu/CategoryFilter";
import MenuGrid from "../components/menu/MenuGrid";
import DishDetails from "../components/menu/DishDetails";

import Footer from "../components/layout/Footer";

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDish, setSelectedDish] = useState(null);

  return (
    <main className="min-h-screen bg-ivory">
      <MenuHero />

      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <MenuGrid
        selectedCategory={selectedCategory}
        onDishSelect={setSelectedDish}
      />

      <Footer />

      {selectedDish && (
        <DishDetails
          dish={selectedDish}
          onClose={() => setSelectedDish(null)}
        />
      )}
    </main>
  );
}
