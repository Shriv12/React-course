import React from 'react'
import Hoc from './Hoc'

function Greet({name}) {
  return <h1>Hello {name}!</h1>
}

const EnhancedGreet = Hoc(Greet)

export default EnhancedGreet