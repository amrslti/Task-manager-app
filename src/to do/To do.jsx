import {  useMemo, useState, memo } from "react"
import useTaskStore from "../store/taskStore";



function Todo({ priorityFilter, sortOrder, handleOpenEdit, handleEditTask }) {
    const tasks = useTaskStore((state)=>state.tasks)
    const deleteTask  =useTaskStore((state)=>state.deleteTask)
    const changeStatus  = useTaskStore((state)=>state.changeStatus)
    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            return (
                task.status === "todo" && (priorityFilter === "all" || task.priority === priorityFilter)
            );
        });
    }, [tasks, priorityFilter]);

    const sortedTasks = useMemo(() => {
        return [...filteredTasks].sort((a, b) => {
            const priorityOrder = {
                high: 3,
                medium: 2,
                low: 1,
            };
            if (sortOrder === "high-low") {
                return priorityOrder[b.priority] - priorityOrder[a.priority];
            }
            if (sortOrder === "low-high") {
                return priorityOrder[a.priority] - priorityOrder[b.priority];
            }
            return 0;
        });
    }, [filteredTasks , sortOrder])

    const [openMenuId, setOpenMenuId] = useState(null)
    const [showStatusMenu, setShowStatusMenu] = useState(false)
    return (
        <div className="w-full bg-white min-h-auto px-4 pb-5 ">
            <h1 className="text-center py-2 border-b border-gray-400 text-blue-600 font-bold">
                To DO
            </h1>
            {sortedTasks.map((task) => (
                <div key={task.id} className="py-5  border-t-4 border-l-4 border-blue-600 rounded-xl px-4 mt-4 
                shadow-[0_10px_6px_5px_rgba(0,0,0,0.25),inset_0_8px_15px_0px_rgba(59,130,246,0.35)]">
                    <div className="flex justify-between">
                        <h1 className="font-bold ">
                            {task.title}
                        </h1>
                        <button className="font-black text-gray-400 cursor-pointer"
                            onClick={() => setOpenMenuId(openMenuId === task.id ? null : task.id)}>...</button>
                    </div>
                    {openMenuId === task.id && (
                        <div className="flex flex-col gap-1 items-end">
                            <button className="text-white bg-blue-500 px-2 rounded-2xl cursor-pointer"
                                onClick={() => { handleEditTask(task); handleOpenEdit(); setOpenMenuId(false); }}>Edit Task</button>
                            <button className="text-white bg-red-700 px-2 rounded-2xl cursor-pointer"
                                onClick={() => deleteTask(task.id)}>Delete Task</button>
                            <button className="text-white bg-purple-600 px-2 rounded-2xl cursor-pointer"
                                onClick={() => setShowStatusMenu(showStatusMenu === task.id ? null : task.id)}>Change status</button>
                            {showStatusMenu === task.id && (
                                <div className="flex flex-col gap-1 items-end">
                                    <button className="text-white bg-orange-600 px-2 rounded-2xl cursor-pointer mt-3"
                                        onClick={() =>changeStatus(task.id , "progress")}>In Progress</button>
                                    <button className="text-white bg-green-700 px-2 rounded-2xl cursor-pointer"
                                        onClick={() => changeStatus(task.id , "done")}>Done</button>
                                </div>
                            )}
                        </div>
                    )}

                    <p>{task.description}</p>
                    <div className="flex justify-between pt-5 items-center">
                        <div className="flex">
                            <img src="/prof-1.jpg" alt="" className="w-8 h-8 rounded-full object-cover  -mr-3" />
                            <img src="/prof-2.jpg" alt="" className="w-8 h-8 rounded-full object-cover -mr-3 " />
                            <img src="/prof-3.jpg" alt="" className="w-8 h-8 rounded-full object-cover" />
                        </div>
                        <div><p className="text-blue-600 font-bold">0/5</p></div>
                    </div>
                </div>
            ))}


        </div>
    )
}
export default memo (Todo)