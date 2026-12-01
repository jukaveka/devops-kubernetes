import express from "express";
const app = express();

import bodyParser from "body-parser";
import cors from "cors";
import logger from "pino-http";
import { connect } from "@nats-io/transport-node";

import { connectToDatabase, testDatabaseConnection } from "./db.mjs";
import { Todo } from "./models.mjs";

await connectToDatabase()
const nc = await connect({ servers: process.env.NATS_URL })

app.use(bodyParser.json())
if (process.env.NODE_ENV === "development") {
  app.use(cors({ origin: process.env.DEV_FRONTEND_URL }))
}
app.use(logger())

app.get("/todos", async (req, res) => {
  const todos = await Todo.findAll({ order: [["done", "ASC"], ["id", "ASC"]] })
  return res.json(todos)
})

app.post("/todos", async (req, res) => {
  const content = req.body.todo

  req.log.info(`todo: ${content}`)

  if (!content ) {
    const errorMessage = "Malformatted request: todo is required."
    req.log.error(errorMessage)
    return res.status(400).json({ error: errorMessage })
  } else if (content.length > 140) {
    const errorMessage = "Malformatted request: todo item max length is 140 characters."
    req.log.error(errorMessage)
    return res.status(400).json({ error: errorMessage })
  }

  const newTodo = await Todo.create({ content })
  await nc.publish("new-todo", JSON.stringify(newTodo))
  return res.status(200).send(newTodo)
})

app.put("/todos/:id", async (req, res) => {
  const todo = await Todo.findByPk(req.params.id)
  todo.done = true
  await todo.save()
  await nc.publish("done-todo", JSON.stringify(todo))

  return res.status(200).send(todo)
})


app.get("/healthz", async (req, res) => {
  const result = await testDatabaseConnection()

  if (!result.ready) {
    req.log.error(`Database connection is not ready. Error: ${result.error.information}`)
    return res.status(500).json({ message: "Server is not ready to handle requests.", error: result.error?.name })
  }

  return res.status(200).send("Server is ready to handle requests.")
})

const port = process.env.PORT

app.listen(port, () => {
  console.log(`Server started in port ${port}`)
});
