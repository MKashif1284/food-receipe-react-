export default function SearchBar({search,setSearch, onSearch }) {
    return (
        <div className="search-box">
            <input value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Food..." />
            <button onClick={onSearch}>Search</button>
        </div>
    );
}