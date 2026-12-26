const ArrayFlat = ({ nameList }) => {

    const newNameList = [...nameList.slice(0, 3), [nameList[3], nameList[4], nameList.slice(5, nameList.length)]];

    var Arr1 = newNameList.flat();
    var Arr2 = newNameList.flat(2);


    return (
        <div>
            <h1>Array Flat</h1>
            <h3>Original Name Lst</h3>
            <table border={1} cellPadding={5}>


                <tr>
                    <td>{JSON.stringify(newNameList)}</td>
                </tr>


            </table>

            <h3>Array 01</h3>
            <table border={1} cellPadding={5}>

                <tr>
                    <td>{JSON.stringify(Arr1)}</td>
                </tr>

            </table>

            <h3>Array 02</h3>
            <table border={1} cellPadding={5}>

                <tr>
                    <td>{JSON.stringify(Arr2)}</td>
                </tr>

            </table>
        </div>
    )
}

export default ArrayFlat;