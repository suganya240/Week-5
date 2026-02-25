export default function ATMDeposite({onChange,isDeposite}){
    const choice=["Deposite","Cash Back"];
    return(
        <label className="label huge">
            <h3>{choice[Number(isDeposite)]}</h3>
            <input type="number" width="200" onChange={onChange}></input>
            <input type="submit" value="Submit"></input>
        </label>
    );
};