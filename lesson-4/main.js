const todolistId_1 = crypto.randomUUID()
const todolistId_2 = crypto.randomUUID()

let todolists = [
    {
        id: todolistId_1,
        title: "What to learn",
    },
    {
        id: todolistId_2,
        title: "What to buy",
    }
]

let tasks = {
    [todolistId_1]: [
        {id: crypto.randomUUID(), title: "HTML", isDone: true},
        {id: crypto.randomUUID(), title: "CSS", isDone: true},
        {id: crypto.randomUUID(), title: "REACT", isDone: false},
    ],
    [todolistId_2]: [
        {id: crypto.randomUUID(), title: "Milk", isDone: true},
        {id: crypto.randomUUID(), title: "Bread", isDone: true},
        {id: crypto.randomUUID(), title: "Cola", isDone: false}
    ]
}

const map = new Map()
map.set(false, "TRUE")
map.set(todolists[0], tasks[todolists[0].id])


const array = [1, 2, 3, 44, 5, 2, 44, 6, 7, 2, 2]

const set = new Set(array)
const unicArray = Array.from(set)

function deleteTodolist(id) {
    todolists = todolists.filter(t => t.id !== id)
    const copyTasks = {...tasks}
    delete tasks[id]
    tasks = copyTasks
}

function addTodolist(title) {
    const id = crypto.randomUUID()
    const newTodo = {
        id,
        title
    }
    tasks = {...tasks, [id]: []}

}





