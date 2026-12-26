const ArraySplice = ({ nameList }) => {

    var Arr1 = [...nameList];
    var Arr2 = [...nameList];
    Arr1.splice(3,0,"Between Charlie & David");
    Arr2.splice(3,2,"Replace Devid,Eve");

    // const Arr2 = nameList.slice(3, nameList.length);

    return (
        <div>
            <h1>Add or Replace New Names to Existing(Splice)</h1>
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

export default ArraySplice;