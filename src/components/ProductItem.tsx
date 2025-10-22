import type { ProductItemProps } from './types';

const ProductItem: React.FC<ProductItemProps> = ({name, price, isInStock}) => (

    <div className="flex justify-between py-2 px-4">
        <span className={`${!isInStock ? 'text-red-500' : 'text-black'}`}>
            {name}
        </span>
        <span className={`${!isInStock ? 'text-red-500' : 'text-black'}`}>
            {price}
        </span>
    </div>
)

export default ProductItem;