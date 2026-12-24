const ArrayFind = ({ nameList, numberList }) => {

    const max = numberList.find((num) => (num > 5));
    const nameWithR = nameList.find((name)=>(name.includes('R')));

    return (
        <div>
            <h1>First Number - Greater that 5 (find)</h1>
            <table border={1} cellPadding={5}>
                <tr>
                    {numberList.map((num, index) => (
                        <td align="center" key={index}>{num}</td>
                    ))}
                </tr>
            </table>
            <hr/>
            <p>{max}</p>

            <h1>First Name - Includes letter 'r' (find)</h1>
            <table border={1} cellPadding={5}>
                <tr>
                    {nameList.map((name, index) => (
                        <td align="center" key={index}>{name}</td>
                    ))}
                </tr>
            </table>
            <hr/>
            <p>{nameWithR}</p>

        </div>
    )
}

export default ArrayFind;