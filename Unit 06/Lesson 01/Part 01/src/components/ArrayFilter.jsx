const ArrayFilter = ({ nameList }) => {

    const filteredNames = nameList.filter((name) => name.toLowerCase().startsWith('c'));

    return (
        <div>
            <h1>Filtered Name List (Filter)</h1>
            <ul>
                {filteredNames.map((name, index) => (<li key={index}>{name}</li>))}
            </ul>
        </div>
    )
}

export default ArrayFilter;