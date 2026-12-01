import test from 'node:test'
import assert from 'node:assert/strict'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

test('Todo component renders incomplete and completed states', async () => {
  const server = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  })

  try {
    const { default: Todo } = await server.ssrLoadModule('/src/Todos/Todo.jsx')
    const noop = () => () => {}

    const notDoneHtml = renderToStaticMarkup(
      React.createElement(Todo, {
        todo: { _id: '1', text: 'Learn Docker multi-stage builds', done: false },
        onClickDelete: noop,
        onClickComplete: noop,
      })
    )
    assert.match(notDoneHtml, /Learn Docker multi-stage builds/)
    assert.match(notDoneHtml, /This todo is not done/)
    assert.match(notDoneHtml, /Set as done/)

    const doneHtml = renderToStaticMarkup(
      React.createElement(Todo, {
        todo: { _id: '2', text: 'Ship container to production', done: true },
        onClickDelete: noop,
        onClickComplete: noop,
      })
    )
    assert.match(doneHtml, /Ship container to production/)
    assert.match(doneHtml, /This todo is done/)
    assert.doesNotMatch(doneHtml, /Set as done/)
  } finally {
    await server.close()
  }
})
