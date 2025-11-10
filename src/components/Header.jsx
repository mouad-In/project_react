function Header(params) {
    const number = 10;
    const number2 = 20;
    const p = { code: 1, p_name: "casque", prix: 19 + "dh", }
    function somme(a, b) {
        return a + b;
    }
    let styled = {
        color: "blue",
        backgroundColor: "green",
        padding: "10px",
        borderRadius: "1em"

    }
    return (
        <div>
            <h1>this is your note in react</h1>
            <p>number : {number}</p>
            <p>and yor note in database its between 10 and 20 </p>
            <p>yor note {number - number2}</p>


        </div>
    );
}
export default Header