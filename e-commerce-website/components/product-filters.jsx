
"use client"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"

export function ProductFilters({
  categories = [],
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  sortBy,
  onSortByChange,
}) {
  return (
    <div className="space-y-8 p-4 bg-white rounded-lg shadow-sm">

      
      <div>
        <h3 className="mb-4 text-lg font-bold text-primary">
          Categories
        </h3>

        {categories.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No categories available
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={
                  selectedCategory === category
                    ? "default"
                    : "outline"
                }
                size="sm"
                onClick={() => onCategoryChange(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        )}
      </div>

     
      <div>
        <h3 className="mb-4 text-lg font-bold text-primary">
          Price Range
        </h3>

        <Slider
          min={0}
          max={5000}
          step={10}
          value={priceRange}
          onValueChange={onPriceRangeChange}
        />

        <div className="mt-2 text-sm text-muted-foreground">
          ₹{priceRange[0]} – ₹{priceRange[1]}
        </div>
      </div>

      
      <div>
        <h3 className="mb-4 text-lg font-bold text-primary">
          Sort By
        </h3>

        <RadioGroup
          value={sortBy}
          onValueChange={onSortByChange}
          className="space-y-2"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="featured" id="featured" />
            <Label htmlFor="featured">Featured</Label>
          </div>

          <div className="flex items-center space-x-2">
            <RadioGroupItem value="price-low" id="price-low" />
            <Label htmlFor="price-low">Price: Low to High</Label>
          </div>

          <div className="flex items-center space-x-2">
            <RadioGroupItem value="price-high" id="price-high" />
            <Label htmlFor="price-high">Price: High to Low</Label>
          </div>
        </RadioGroup>
      </div>

    </div>
  )
}
