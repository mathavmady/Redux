import React from 'react'
import Navbar from './components/Navbar'
import AddTask from './components/AddTask'
import TasksList from './components/TasksList'

const App = () => {
  return (
    <div><Navbar/>
    <AddTask/>
    <TasksList/></div>
  )
}

export default App