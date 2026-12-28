import { useState } from "react"
import useTaskStore from "../store/taskStore"

function CreateTask({ handleCloseModal }) {
    const addTask  = useTaskStore((state)=>state.addTask)
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [priority, setPriority] = useState("")
    const [status, setStatus] = useState("")
    const handleCreateTask = () => {
        const newTask = {
            id: Date.now(),
            title: title,
            description: description,
            priority: priority,
            status: status,
        };
        addTask(newTask)
   
    };
    return (
        <div className="flex items-center fixed inset-0 z-50 justify-center bg-black/50">
            <div className="bg-white w-150 h-150 rounded-3xl p-5">
                <div className=" flex justify-between">
                    <div>
                        <h1 className="text-2xl font-bold  text-violet-500">Create New Task</h1>
                    </div>
                    <div>
                        <button className="cursor-pointer" onClick={handleCloseModal}>X</button>
                    </div>


                </div>
                <div className="mt-8">
                    <h2 className="font-bold text-amber-500">Title *</h2>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter task title..."
                        className="w-full h-10 border border-gray-400 pl-3 rounded-2xl mt-1" />
                </div>
                <div className="mt-8">
                    <h3 className="font-bold text-amber-500">Description</h3>
                    <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Enter description..."
                        className=" w-full h-20 border border-gray-400 pl-3 rounded-2xl mt-1 text-t" />
                </div>
                <div className="flex gap-5 mt-8">
                    <div className="flex flex-col flex-1">
                        <label className="font-bold text-violet-500">Priority</label>
                        <select defaultValue={priority} onChange={(e) => setPriority(e.target.value)} name="" id="" className="w-full h-10 border px-2 rounded-xl border-gray-400">
                            <option value="" disabled hidden className="text-gray-400">Select Priority</option>
                            <option value="low" className="text-red-500 font-bold"> Low</option>
                            <option value="med" className="text-orange-500 font-bold">Medium</option>
                            <option value="high" className="text-green-500 font-bold"> High</option>
                        </select>
                    </div>
                    <div className="flex flex-col flex-1">
                        <label className="font-bold  text-violet-500">Status</label>
                        <select defaultValue={status} onChange={(e) => setStatus(e.target.value)} name="" id="" className=" w-full h-10 border rounded-xl border-gray-400  pl-2">
                            <option value="" disabled hidden className=""> Select Status</option>
                            <option value="todo" className="font-bold text-blue-600">To Do</option>
                            <option value="progress" className="font-bold text-orange-600">In Progress</option>
                            <option value="done" className="font-bold text-green-600">Done</option>
                        </select>

                    </div>


                </div>
                <div className="mt-10 border-b pb-8 border-gray-300 -mx-4 ">
                    <label className="font-bold text-amber-500 mx-4" >Duo date <span className="text-violet-500">(optional)</span></label>
                    <input type="text" placeholder="Select date..."
                        className="w-140 mt-2 h-10 border border-gray-400 pl-3 rounded-xl mx-4 " />

                </div>
                <div className="w-full flex justify-end mt-3 items-center ">
                    <div className="mr-5">
                        <button className="bg-gray-200 text-black w-20 h-10 rounded-3xl " onClick={handleCloseModal}>Cancel</button>
                    </div>
                    <div className="">
                        <button className="h-10 w-30 bg-violet-500 text-white rounded-3xl font-bold" onClick={() => { handleCreateTask(); handleCloseModal(); }}>Create Task</button>
                    </div>
                </div>

            </div>


        </div>
    )
}
export default CreateTask