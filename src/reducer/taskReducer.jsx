function taskReducer(state, action) {
    switch (action.type) {
        case "Delete_Task":
            return state.filter((task) => task.id !== action.payload)
        case "Change_status":
            return state.map((task) => task.id === action.payload.id ? { ...task, status: action.payload.status } : task)
        case "ADD_TASK":
            return [...state, action.payload]
        case "EDIT_TASK":
            return state.map((task) =>
                task.id === action.payload.id ? action.payload : task
            )
        default:
            return state;
    }
}
export default taskReducer