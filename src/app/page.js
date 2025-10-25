"use client"
import { useState } from "react";
import Buttons from "./components/Buttons";

export default function Home() {
  const [valueInput, setValueInput] = useState("")
  const handle = (value) => {
    let v = valueInput + value
    setValueInput(v)
  }

  const CE = ()=>{
    setValueInput("")
  }

  const delet = ()=>{
    setValueInput(()=> valueInput.slice(0, -1))
  }
  const findResult = () => {
    try {
      let v = eval(valueInput)
      setValueInput(v)
    } catch (error) {
      setValueInput("Error")
    }
  }
  return (
    <div dir="ltr" className="w-1/3 min-w-[450px] max-md:w-2/3 max-md:min-w-[300px] flex flex-col bg-neutral-600 rounded-xl overflow-hidden">
      <input dir="ltr" value={valueInput} className="w-full text-5xl text-white px-6 py-2 text-left " />
      <div >
        <Buttons CE={CE} Delete={delet} handle={handle} result={findResult} />
      </div>
    </div>
  );
}
