import type { CategoryHeaderProps } from "./types";

const CategoryHeader: React.FC<CategoryHeaderProps> = ({title}) => (
    <div className="font-bold text-center py-2 mt-4 bg-gray-100">
        {title}
    </div>
)

export default CategoryHeader;