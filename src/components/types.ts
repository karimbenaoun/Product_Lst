

export interface Product {
  category: string;
  name: string;
  price: number;
  isInStock: boolean;
}

export interface CategoryHeaderProps{
    title: string;
}

export interface SearchBarProps{
    value: string;
    onChange: (value: string) => void;
}

export interface FilterCheckBoxProps{
    checked: boolean;
    onChange: (checked: boolean)=> void;
}

export interface ProductItemProps {
  name: string;
  price: number;
  isInStock: boolean;
}

