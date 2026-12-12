export const typeDefs = `
    """
    Authentication payload returned after a successful login.
    Contains JWT token and related metadata.
    """
    type LoginResponse {
        "The username used for login"
        username: String!
        "The access token generated for the authenticated user"
        access_token: String!
        "The type of authentication token (typically 'Bearer ')"
        token_type: String!
        "Time remaining until the access token expires"
        expires_in: String!
    }

    """
    Represents a user record stored in the system
    """
    type User {
        "Unique identifier for the user"
        id: ID!
        "The user's name"
        name: String!   
    }

    """
    Allowed states for a Todo item
    """
    enum TodoState {
        todo
        doing
        done
    }

    """
    Represents a Todo item stored in the MariaDB todoitems table
    """
    type Todo {
        "Unique identifier for the todo (UUID)"
        id: ID!
        "Required task title"
        title: String!
        "Optional task description"
        description: String
        "Current state of the task (default: 'todo')"
        state: TodoState!
        "Optional due date (YYYY-MM-DD)"
        dueDate: String
        "Task creation timestamp (ISO 8601)"
        createdAt: String!
        "Last update timestamp (ISO 8601)"
        updatedAt: String!
    }

    """
    Root query type defining the available read operations
    """
    type Query {
        """
        Retrieve all user records from the database.
        Returns a list of users.
        """ 
        getAllUsers: [User!]!

        """
        Retrieve a specific user by their ID.

        Arguments:
        - id: the unique identifier of the user.
        """
        getUserById(id: ID!): User!

        """
        Retrieve all todos from the database, optionally filtered by state.

        Arguments:
        - state: optional filter ('todo', 'doing', or 'done').

        Returns a list of Todo items.
        """
        getAllTodos(state: TodoState): [Todo!]!

        """
        Retrieve a specific todo item by its ID.

        Arguments:
        - id: the unique identifier (UUID) of the todo.

        Returns the matching Todo item.
        """
        getTodoById(id: ID!): Todo!
    }

    """
    Root mutation type defining operations that modify data.
    """
    type Mutation {
        """
        Authenticate a user and return an access token.

        Arguments:
        - username: The username of the user
        - password: The user's password

        Returns a LoginResponse containing the authentication token and related metadata.
        """
        login(username: String!, password: String!): LoginResponse!

        """
        Add a new user to the database.

        Arguments:
        - name: the name of the person

        Returns the newly created User object.
        """
        addUser(name: String!): User!

        """
        Create a new todo item in the database.

        Arguments:
        - title: Required task title
        - description: Optional task description
        - state: Optional task state (defaults to 'todo')
        - dueDate: Optional due date (YYYY-MM-DD)

        Returns the newly created Todo item.
        """
        addTodo(
            title: String!
            description: String
            state: TodoState
            dueDate: String
        ): Todo!

        """
        Update an existing todo item by its ID.

        Arguments:
        - id: The unique identifier (UUID) of the todo to update
        - title: Optional new title
        - description: Optional new description
        - state: Optional new state ('todo', 'doing', or 'done')
        - dueDate: Optional new due date (YYYY-MM-DD)

        Returns the updated Todo item.
        """
        updateTodo(
            id: ID!
            title: String
            description: String
            state: TodoState
            dueDate: String
        ): Todo!

        """
        Delete a todo item from the database by its ID.

        Arguments:
        - id: The unique identifier (UUID) of the todo to delete

        Returns true if the todo was successfully deleted.
        """
        deleteTodo(id: ID!): Boolean!
    }
`