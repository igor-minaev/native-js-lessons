// не меняем исходные данные => создаем новую версию данных
// исходные данные =>
// делаем копию исходников =>
// вносим изменения в копию =>
// используем копию

const numbers = [1, 2, 3, 4, 5, 6, 7, 8]
numbers.push(100)
console.log(numbers)

const copy1 = [...numbers, 100]
const copy2 = numbers.map(n => n)
const copy3 = numbers.slice()
const copy4 = JSON.parse(JSON.stringify(numbers))
const copy5 = numbers.filter(n => true)
const copy6 = Array.from(numbers)
const copy7 = Object.values(numbers)
const copy8 = structuredClone(numbers)
const copy9 = []
numbers.forEach(n => copy9.push(n))

const copy10 = numbers.concat()
const copy11 = numbers.flat()
// const copy12 = numbers.reverse().toReversed()
const copy13 = numbers.toSpliced()
const copy14 = numbers.toSorted()
const copy15 = numbers.join().split(",").map(s => Number(s))


const users = [
    {
        id: crypto.randomUUID(),
        name: "Bob",
        isStudent: true
    },
    {
        id: crypto.randomUUID(),
        name: "Alex",
        isStudent: true
    },
    {
        id: 3,
        name: "Helen",
        isStudent: true
    },
    {
        id: crypto.randomUUID(),
        name: "Donald",
        isStudent: true
    }
]

const copyUsers = [...users]  //поверхностная копия
const deepCopyUsers = users.map(u => ({...u})) //глубокая копия
const deepCopyUsers2 = structuredClone(users) //глубокая копия

const superUser = {
    name: "Clementina DuBuque",
    username: "Moriah.Stanton",
    email: "Rey.Padberg@karina.biz",
    address: {
        street: "Kattie Turnpike",
        suite: "Suite 198",
        city: "Lebsackbury",
        zipcode: "31428-2261",
        geo: {
            lat: "-38.2386",
            lng: "57.2232"
        }
    },
    phone: "024-648-3804",
    website: 'ambrose.net',
    company: {
        name: "Hoeger LLC",
        catchPhrase: "Centralized empowering task-force",
        bs: "target end-to-end models"
    }
}

const copySuperUser = {...superUser, company: {...superUser.company, bs: "xzcdvx"}}

// CRUD

function deleteUser(userId) {
    return users.filter(u => u.id !== userId)
}

function createUser(usedName) {
    const newUser = {
        id: crypto.randomUUID(),
        name: usedName,
        isStudent: true
    }
    return [...users, newUser]
}

function updateUserStatus(userId) {
    return users.map(u => userId === u.id ? {...u, isStudent: !u.isStudent} : u)
}

console.log(users)

const nextStateUsers = updateUserStatus(3)

if(users !== nextStateUsers){
    console.clear()
    console.log(nextStateUsers)
}

