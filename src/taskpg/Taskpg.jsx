import { useCallback,  useState } from "react"
import CreateTask from "../createtask/CreateTask"
import Navbar from "../navbar/Navbar"
import TaskProgram from "../taskprogram/Taskprogram"
import EditTask from "../edit task/EditTask";
import Statistics from "../Statistics/Statistics";

function Taskpg() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const handleOpenModal = useCallback(() => {
        setIsModalOpen(true)
    } , [])
    const handleCloseModal = () => {
        setIsModalOpen(false)
    }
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
    const handleisOpenStatistics = useCallback(() => {
        setIsOpenStatistics(!isOpenStatistics)
    } )
    return (

        <div className=" bg-gray-200 min-h-screen">
            <Navbar handleOpenModal={handleOpenModal} setPriorityFilter={setPriorityFilter} setSortOrder={setSortOrder} handleisOpenStatistics={handleisOpenStatistics} />
            <TaskProgram priorityFilter={priorityFilter} sortOrder={sortOrder} handleOpenEdit={handleOpenEdit} handleEditTask={handleEditTask} />
            {isModalOpen && <CreateTask handleCloseModal={handleCloseModal}  />}
            {isEditOpen && <EditTask handleOpenEdit={handleOpenEdit} task={selectedTask}  />}
            {isOpenStatistics && <Statistics handleisOpenStatistics={handleisOpenStatistics} />}



        </div>
    )
}
export default Taskpg