const SearchBar = ({ onSearch }) => {

    const searchHandle = (event) => {
        onSearch(event.target.value);
    };

    return (
        <div>
            <input
                type="text"
                placeholder="Search..."
                onChange={searchHandle}
            />
        </div>
    );
};

export default SearchBar;