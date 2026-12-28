import { useMemo } from "react"
import useTaskStore from "../store/taskStore";

function Statistics({ handleisOpenStatistics }) {
    const data = useTaskStore((state)=>state.tasks);

    const stats = useMemo(() => {
        return {
             totalTasks : data.length,
             todoTasks : data.filter((task) => task.status === "todo").length,
             progressTasks : data.filter((task) => task.status === "progress").length,
             doneTasks : data.filter((task) => task.status === "done").length,
        }
    } , [data]);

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
                    <div className="rounded-xl bg-gray-200 p-6"> Total Tasks {stats.totalTasks}</div>
                    <div className="rounded-xl bg-blue-200 p-6">To Do {stats.todoTasks}</div>
                    <div className="rounded-xl bg-orange-200 p-6">In Progress {stats.progressTasks}</div>
                    <div className="rounded-xl bg-green-200 p-6"> Done {stats.doneTasks}</div>

                </div>


            </div>

        </div>
    )
}
export default Statistics