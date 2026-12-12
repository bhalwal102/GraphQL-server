import { pool } from './mariadb.js'
import { v4 as uuidv4 } from 'uuid'

const validStates = ['todo', 'doing', 'done']

const formatTodo = (row) => ({
    ...row,
    dueDate: row.dueDate ? new Date(row.dueDate).toISOString().split('T')[0] : null,
    createdAt: new Date(row.createdAt).toISOString(),
    updatedAt: new Date(row.updatedAt).toISOString(),
})

export const getAllTodos = async (state) => {
    if (state !== undefined) {
        if (!validStates.includes(state)) {
            throw new Error('State must be todo, doing, or done.')
        }
        const rows = await pool.query('SELECT * FROM todoitems WHERE state = ?', [state])
        return rows.map(formatTodo)
    }

    const rows = await pool.query('SELECT * FROM todoitems')
    return rows.map(formatTodo)
}

export const getTodoById = async (id) => {
    const rows = await pool.query('SELECT * FROM todoitems WHERE id = ?', [id])
    if (rows.length === 0) {
        throw new Error('Todo not found.')
    }
    return formatTodo(rows[0])
}

export const addTodo = async ({ title, description, state = 'todo', dueDate }) => {
    if (!title || !title.trim()) {
        throw new Error('Title must be a non-empty string.')
    }
    if (!validStates.includes(state)) {
        throw new Error('State must be todo, doing, or done.')
    }

    const id = uuidv4()
    const now = new Date()
    const cleanTitle = title.trim()

    await pool.query(
        'INSERT INTO todoitems (id, title, description, state, dueDate, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [id, cleanTitle, description || null, state, dueDate || null, now, now]
    )

    const rows = await pool.query(
        'SELECT * FROM todoitems WHERE title = ? ORDER BY createdAt DESC LIMIT 1',
        [cleanTitle]
    )
    return formatTodo(rows[0])
}

export const updateTodo = async ({ id, title, description, state, dueDate }) => {
    const existingRows = await pool.query('SELECT * FROM todoitems WHERE id = ?', [id])
    if (existingRows.length === 0) {
        throw new Error('Todo not found.')
    }

    const current = existingRows[0]

    if (title !== undefined && (!title || !title.trim())) {
        throw new Error('Title must be a non-empty string.')
    }
    if (state !== undefined && !validStates.includes(state)) {
        throw new Error('State must be todo, doing, or done.')
    }

    const updatedTitle = title !== undefined ? title.trim() : current.title
    const updatedDescription = description !== undefined ? description : current.description
    const updatedState = state !== undefined ? state : current.state
    const updatedDueDate = dueDate !== undefined ? dueDate : current.dueDate
    const now = new Date()

    await pool.query(
        'UPDATE todoitems SET title = ?, description = ?, state = ?, dueDate = ?, updatedAt = ? WHERE id = ?',
        [updatedTitle, updatedDescription, updatedState, updatedDueDate, now, id]
    )

    return getTodoById(id)
}

export const deleteTodo = async (id) => {
    const result = await pool.query('DELETE FROM todoitems WHERE id = ?', [id])
    if (result.affectedRows === 0) {
        throw new Error('Todo not found.')
    }
    return true
}