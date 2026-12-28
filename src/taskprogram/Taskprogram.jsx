import Done from "../done/Done"
import InProgress from "../progress/InProgress"
import Todo from "../to do/To do"
import { memo } from "react"
function TaskProgram({ priorityFilter, sortOrder, handleOpenEdit, handleEditTask }) {



    return (
        <div className="grid grid-cols-3  items-start px-8 w-full h-auto gap-5">
            <Todo priorityFilter={priorityFilter} sortOrder={sortOrder} handleOpenEdit={handleOpenEdit} handleEditTask={handleEditTask} />
            <InProgress priorityFilter={priorityFilter} sortOrder={sortOrder} handleOpenEdit={handleOpenEdit} handleEditTask={handleEditTask} />
            <Done priorityFilter={priorityFilter} sortOrder={sortOrder} handleOpenEdit={handleOpenEdit} handleEditTask={handleEditTask} />
        </div>
    )
}
export default memo (TaskProgram)