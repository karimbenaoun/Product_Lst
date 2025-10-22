import type { FilterCheckBoxProps } from "./types";

const FilterCheckBox: React.FC<FilterCheckBoxProps> = ({checked, onChange})=> (
    <label className="flex items-center gap-2 mb-4 cursor-pointer">
        <input
            type="checkbox"
            checked= {checked}
            onChange={(e)=> onChange(e.target.checked)}
            className="cursor-pointer"
        />
        <span>Show only products in stock</span>
    </label>
);

export default FilterCheckBox;