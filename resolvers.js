import { getAllUsers, getUserById, addUser } from './databases/usersdb.js'
import { getAllTodos, getTodoById, addTodo, updateTodo, deleteTodo } from './databases/todosdb.js'
import { login } from './services/authServices.js'

export const resolvers = {
    Query: {
        getAllUsers: (parent, args, context) => {
            if(!context.user) {
                throw new Error('Not authenticated')
            }
            return getAllUsers()
        },
        getUserById: (_, args) => getUserById(args.id),

        getAllTodos: (_, args) => getAllTodos(args.state),
        getTodoById: (_, args) => getTodoById(args.id),
    },
    Mutation: {
        login: (_, { username, password }) => login(username, password),
        addUser: (_, args) => addUser(args),

        addTodo: (_, args) => addTodo(args),
        updateTodo: (_, args) => updateTodo(args),
        deleteTodo: (_, args) => deleteTodo(args.id),
    }
}