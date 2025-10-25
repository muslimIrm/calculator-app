

export default function ButtonC ({value, handleClick, c="", result=false}) {
    const handle = ()=>{
        if(result){
            handleClick()
        }else{
            handleClick(value)
        }
    }
    return(
        <>
            <button className={`btn ${c}`} onClick={handle}>{value}</button>
        </>
    )
}