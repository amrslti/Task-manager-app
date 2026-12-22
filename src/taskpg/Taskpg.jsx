import { useContext, useState } from "react"
import CreateTask from "../createtask/CreateTask"
import Navbar from "../navbar/Navbar"
import TaskProgram from "../taskprogram/Taskprogram"
import { TaskContext } from "../context/TaskContext";
import EditTask from "../edit task/EditTask";
import Statistics from "../Statistics/Statistics";

function Taskpg() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const handleOpenModal = () => {
        setIsModalOpen(true)
    }
    const handleCloseModal = () => {
        setIsModalOpen(false)
    }
    const { dispatch } = useContext(TaskContext)
    const [priorityFilter, setPriorityFilter] = useState("all")
    const [sortOrder, setSortOrder] = useState("none")
    const [isEditOpen, setIsEditOpen] = useState(false)
    const handleOpenEdit = () => {
        setIsEditOpen(!isEditOpen)

    }
    const [selectedTask, setSelectedTask] = useState(null)
    const handleEditTask = (task) => {
        setSelectedTask(task)
    }
    const [isOpenStatistics, setIsOpenStatistics] = useState(false)
    const handleisOpenStatistics = () => {
        setIsOpenStatistics(!isOpenStatistics)
    }
    return (

        <div className=" bg-gray-200 min-h-screen">
            <Navbar handleOpenModal={handleOpenModal} setPriorityFilter={setPriorityFilter} setSortOrder={setSortOrder} handleisOpenStatistics={handleisOpenStatistics} />
            <TaskProgram priorityFilter={priorityFilter} sortOrder={sortOrder} handleOpenEdit={handleOpenEdit} handleEditTask={handleEditTask} />
            {isModalOpen && <CreateTask handleCloseModal={handleCloseModal} dispatch={dispatch} />}
            {isEditOpen && <EditTask handleOpenEdit={handleOpenEdit} task={selectedTask} dispatch={dispatch} />}
            {isOpenStatistics && <Statistics handleisOpenStatistics={handleisOpenStatistics} />}



        </div>
    )
}
export default Taskpg