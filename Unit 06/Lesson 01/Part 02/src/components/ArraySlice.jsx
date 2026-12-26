const ArraySlice = ({ nameList }) => {

    const Arr1 = nameList.slice(2, 5);

    const Arr2 = nameList.slice(3,nameList.length);

    return (
        <div>
            <h1>Slice Name Arrays to Two Arrays(Slice)</h1>
            <h3>Original Name List</h3>
            <table border={1} cellPadding={5}>

                {nameList.map((name, index) => (
                    <tr>
                        <td key={index}>{index}</td>
                        <td>{name}</td>
                    </tr>
                ))}

            </table>

            <h3>Array 01</h3>
            <table border={1} cellPadding={5}>

                {Arr1.map((name, index) => (
                    <tr>
                        <td key={index}>{index}</td>
                        <td>{name}</td>
                    </tr>
                ))}

            </table>

            <h3>Array 02</h3>
            <table border={1} cellPadding={5}>

                {Arr2.map((name, index) => (
                    <tr>
                        <td key={index}>{index}</td>
                        <td>{name}</td>
                    </tr>
                ))}

            </table>
        </div>
    )
}

export default ArraySlice;