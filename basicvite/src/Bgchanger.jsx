import { useState } from "react";


function Bgchanger() {
  const [color, setColor] = useState('orange')
  console.log(color);
  // this can also done by using setColor instead of using a new function
  function changeColor(color){
    setColor(color)
  }
  
  
  return (
    <>
      <div className="  h-screen flex items-end"
      style={{backgroundColor: color}}>
        <div className="w-full flex justify-center">
          <div className="bg-white rounded-xl flex justify-center gap-5 p-2 w-55">
            <button onClick={() => changeColor('red')} className="px-2 py-1 rounded-xl bg-red-600 text-white font-bold">
              Red
            </button>
            <button onClick={() => changeColor('blue')} className="px-2 py-1 rounded-xl bg-blue-600 text-white font-bold">
              Blue
            </button>
            <button onClick={() => changeColor('yellow')} className="px-2 py-1 rounded-xl bg-yellow-600 font-bold">
              yellow
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Bgchanger;
