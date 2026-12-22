import { useContext } from "react"
import { TaskContext } from "../context/TaskContext"

function Statistics({ handleisOpenStatistics }) {
    const { tasks } = useContext(TaskContext)
    const totalTasks = tasks.length;
    const todoTasks = tasks.filter((task) => task.status === "todo").length;
    const progressTasks = tasks.filter((task) => task.status === "progress").length;
    const doneTasks = tasks.filter((task) => task.status === "done").length;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="w-150 h-80 bg-white rounded-2xl p-4">
                <div className="flex justify-between pt-3 px-2 " >
                    <div>
                        <h1 className="text-3xl font-bold">Task Statistics </h1>
                    </div>
                    <div className="pt-1">
                        <button className="cursor-pointer" onClick={handleisOpenStatistics}>X</button>
                    </div>

                </div>
                <div className="grid grid-cols-2 gap-4 mt-10">
                    <div className="rounded-xl bg-gray-200 p-6"> Total Tasks {totalTasks}</div>
                    <div className="rounded-xl bg-blue-200 p-6">To Do {todoTasks}</div>
                    <div className="rounded-xl bg-orange-200 p-6">In Progress {progressTasks}</div>
                    <div className="rounded-xl bg-green-200 p-6"> Done {doneTasks}</div>

                </div>


            </div>

        </div>
    )
}
export default Statistics