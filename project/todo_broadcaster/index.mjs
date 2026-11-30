import express from "express";
import { connect } from "@nats-io/transport-node"
import axios from "axios";

const app = express();

const startServer = async () => {
  const nc = await connect({ servers: process.env.NATS_URL });
  const newTodos = nc.subscribe("new-todo");

  (async () => {
    for await (const todo of newTodos) {
      const newTodo = JSON.parse(todo.string())

      const creationTime = new Date(newTodo.createdAt).toLocaleString()
  
      await axios.post(process.env.DISCORD_URL, {
        content: `---\nNew todo\n\nContent: ${newTodo.content} \nCreated at:${creationTime}\n---`
      })
    }
    console.log("subscription closed");
  })();

  const port = process.env.PORT

  app.listen(port, () => {
    console.log("Todo broadcaster ready for connections on port", port)
  })
}

await startServer()