import { TaskProvider } from "./context/TaskContext"
import Taskpg from "./taskpg/Taskpg"


function App() {

  return (
    <>
      <TaskProvider>
        <Taskpg />

      </TaskProvider>



    </>
  )
}

export default App
