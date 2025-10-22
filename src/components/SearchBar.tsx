import type { SearchBarProps } from "./types";

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => (
  <input 
    type="text"
    placeholder="search..."
    value={value}
    onChange={(e)=> onChange(e.target.value)}
    className="w-full px-3 py-2 boarder boarder-grey-300 rounded mb-3"
  />
);

export default SearchBar;
