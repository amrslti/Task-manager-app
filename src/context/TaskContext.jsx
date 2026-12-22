import { createContext, useReducer } from "react";
export const TaskContext = createContext();
import taskReducer from "../reducer/taskReducer";

export function TaskProvider({ children }) {
    const intialTasks = [{
        id: 1,
        title: "Design homepage",
        description: "Redsign new homepage UI and UX content",
        status: "todo",
        priority: "high"
    },
    {
        id: 2,
        title: "New release",
        description: "Prepare release note and blog content",
        status: "progress",
        priority: "high"

    },
    {
        id: 3,
        title: "Community",
        description: "Make a post and engagement",
        status: "done",
        priority: "medium"

    },
    {
        id: 4,
        title: "Edit video",
        description: "How to breakdown a big projects into tasks",
        status: "todo",
        priority: "medium"

    },
    {
        id: 5,
        title: "SEO content",
        description: "Blog : What is work delivery",
        status: "todo",
        priority: "high"

    },
    {
        id: 6,
        title: "SEO content",
        description: "Blog : What is work delivery",
        status: "progress",
        priority: "low"


    },
    {
        id: 7,
        title: "Guest post",
        description: "Create a new guest post on forum",
        status: "progress",
        priority: "low"

    },
    {
        id: 8,
        title: "Email marketing",
        description: "New letter and inform new users",
        status: "done",
        priority: "high"

    },
    {
        id: 9,
        title: "Video editing",
        description: "Introduce a new feature for the product ",
        status: "done",
        priority: "medium"

    },
    {
        id: 10,
        title: "Backlink exchange",
        description: "Research and reach out to prospects ",
        status: "todo",
        priority: "low"

    },
    {
        id: 11,
        title: "Social media plan",
        description: "Banner design, content calendar and topics ",
        status: "progress",
        priority: "medium"


    },
    {
        id: 12,
        title: "In-app marketing",
        description: "Review workflow and improve content",
        status: "done",
        priority: "low"



    }
    ];
    const [tasks, dispatch] = useReducer(taskReducer, intialTasks);
    return (
        <TaskContext.Provider value={{ tasks, dispatch }}>
            {children}
        </TaskContext.Provider>
    );
}