import { useState  , memo} from "react"

function Navbar({ handleOpenModal, setPriorityFilter, setSortOrder, handleisOpenStatistics }) {
    const [isOpenFilter, setIsOpenFilter] = useState(false)
    const handleOpenFilter = () => {
        setIsOpenFilter(!isOpenFilter)
    }
    const [isSortOpen, setIsSortOpen] = useState(false)
    return (
        <div className="flex justify-between  py-5 px-15">
            <div>
                <button className="bg-blue-500 text-white pr-3 pl-2 py-1 rounded-4xl cursor-pointer" onClick={handleOpenModal}> +New Task</button>
            </div>
            <div>
                <div className="flex justify-between w-100  ">
                    <button className="bg-white px-3 py-1 mx-2 rounded-4xl text-gray-600 cursor-pointer ">Search</button>
                    <div className="relative">
                        <button className="bg-white px-3 py-1 mx-2 rounded-4xl text-gray-600 cursor-pointer" onClick={handleOpenFilter}>Filter</button>
                        {isOpenFilter && (
                            <div className="absolute top-full lef-0 mt-2 flex flex-col bg-white  h-25   justify-evenly">
                                <button className="bg-red-400 text-white px-2 py-1 mt-1 cursor-pointer"
                                    onClick={() => { setPriorityFilter("low"); handleOpenFilter(); }}>Low</button>
                                <button className="bg-orange-300 text-white px-2 py-1 mt-1 cursor-pointer"
                                    onClick={() => { setPriorityFilter("medium"); handleOpenFilter(); }}>Medium</button>
                                <button className="bg-green-500 text-white px-2 py-1 mt-1 cursor-pointer"
                                    onClick={() => { setPriorityFilter("high"); handleOpenFilter(); }}>High</button>
                                <button className="bg-violet-400 text-white px-2 py-1 mt-1 cursor-pointer"
                                    onClick={() => { setPriorityFilter("all"); handleOpenFilter(); }}>Show all</button>
                            </div>
                        )}
                    </div>

                    <div className="relarive ">
                        <button className="bg-white px-3 py-1 mx-2 rounded-4xl text-gray-600 cursor-pointer"
                            onClick={() => setIsSortOpen(!isSortOpen)}>
                            sort
                        </button>
                        {isSortOpen && (
                            <div className="absolute  mt-2 flex flex-col gap-1 bg-white  h-25 ml-0 justify-evenly  w-18 text-center">
                                <button className="bg-green-500 text-white p-2 cursor-pointer"
                                    onClick={() => { setSortOrder("high-low"); setIsSortOpen(!isSortOpen); }}> High to Low</button>
                                <button className="bg-red-300 text-white p-2 cursor-pointer"
                                    onClick={() => { setSortOrder("low-high"); setIsSortOpen(!isSortOpen); }}> Low to High</button>
                            </div>
                        )}
                    </div>


                    <button className="bg-white px-3 py-1 mx-2 rounded-4xl text-gray-600 cursor-pointer" onClick={handleisOpenStatistics}>Statistics</button>
                    <button className="bg-white px-3 py-1 mx-2 rounded-4xl text-gray-600 cursor-pointer">Customize</button>
                </div>
            </div>



        </div>
    )
}
export default memo (Navbar)