import { useState, type JSX } from "react";
import type { Product } from "./components/types";
import SearchBar from "./components/SearchBar";
import FilterCheckBox from "./components/FilterCheckBox";
import ListHeader from "./components/ListHeader";
import CategoryHeader from "./components/CategoryHeader";
import ProductItem from "./components/ProductItem";
function ProductList(): JSX.Element {
  const [searchText, setSearchText] = useState<string>("");
  const [isInStockOnly, setIsInStockOnly] = useState<boolean>(false);

  const products: Product[] = [
    { category: "Fruits", name: "Apple", price: 1, isInStock: true },
    { category: "Fruits", name: "Dragonfruit", price: 1, isInStock: true },
    { category: "Fruits", name: "Passionfruit", price: 2, isInStock: false },
    { category: "Vegetables", name: "Spinach", price: 2, isInStock: true },
    { category: "Vegetables", name: "Pumpkin", price: 4, isInStock: false },
    { category: "Vegetables", name: "Peas", price: 1, isInStock: true },
  ];
  
  const filteredProducts = products.filter((product: Product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchText.toLowerCase());
    const matchesStock = !isInStockOnly || product.isInStock
    return matchesSearch && matchesStock
  });
  const categories: string[] = [...new Set(filteredProducts.map(p => p.category))];

  return(
    <div className="max-w-md mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg">
      <SearchBar value={searchText} onChange={setSearchText}/>
      <FilterCheckBox checked={isInStockOnly} onChange={setIsInStockOnly} />
      <ListHeader />
      {categories.map((category: string)=>{
        const categoryProducts = filteredProducts.filter(p => p.category === category);
    
        if(categoryProducts.length === 0) return null;

        return (
          <div key={category}>
            <CategoryHeader title={category}/>
            {categoryProducts.map((product: Product, idx: number) => (
              <ProductItem
                key={`${product.name}-${idx}`}
                name={product.name}
                price={product.price}
                isInStock={product.isInStock} />
            ))}
          </div>
        );
      })}

    </div>
  );
}

export default ProductList;
