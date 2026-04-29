import React from 'react'

function Hoc(WrappedComponent) {
  return function HigherOrder(props){
    console.log(`${WrappedComponent} along with its props`);
    
    return <WrappedComponent {...props}/>
  }
}

export default Hoc