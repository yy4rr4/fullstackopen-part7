import { useEffect, useState } from 'react'
import anecdoteService from '../services/anecdotes'

export const useField = (type) => {
  const [value, setValue] = useState('')

  const onChange = (event) => {
    setValue(event.target.value)
  }

  const reset = () => {
    setValue('')
  }

  return { input: { type, value, onChange }, reset }
}

export const useAnecdotes = () => {
  const [anecdotes, setAnecdotes] = useState([])

  useEffect(() => {
    anecdoteService.getAll().then((data) => setAnecdotes(data))
  }, [])

  const addAnecdote = (anecdote) => {
    anecdoteService.createNew(anecdote).then((created) => {
      setAnecdotes((prev) => prev.concat(created))
    })
  }

  const deleteAnecdote = (id) => {
    anecdoteService.remove(id).then(() => {
      setAnecdotes((prev) => prev.filter((a) => a.id !== id))
    })
  }

  return { anecdotes, addAnecdote, deleteAnecdote }
}
