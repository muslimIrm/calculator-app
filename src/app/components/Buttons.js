import ButtonC from "./Button"


export default function Buttons({ Delete, handle, result, CE}) {
    return (
        <div className=" grid grid-cols-4 !gap-2 p-6">

            <ButtonC c="y" value={"+"} handleClick={handle} />
            <ButtonC value={"7"} handleClick={handle} />
            <ButtonC value={"8"} handleClick={handle} />
            <ButtonC value={"9"} handleClick={handle} />
            <ButtonC c="y" value={"-"} handleClick={handle} />
            <ButtonC value={"4"} handleClick={handle} />
            <ButtonC value={"5"} handleClick={handle} />
            <ButtonC value={"6"} handleClick={handle} />
            <ButtonC c="y" value={"*"} handleClick={handle} />
            <ButtonC value={"1"} handleClick={handle} />
            <ButtonC value={"2"} handleClick={handle} />
            <ButtonC value={"3"} handleClick={handle} />
            <ButtonC c="y" value={"/"} handleClick={handle} />
            <ButtonC value={"00"} handleClick={handle} />
            <ButtonC value={"0"} handleClick={handle} />
            <ButtonC value={"."} handleClick={handle} />
            <ButtonC c="y" value={"="} handleClick={result} result={true} />
            <button className={`btn y`} onClick={CE}>CE</button>
            <button className={`btn y`} onClick={Delete}>Delete</button>



        </div>
    )
}