import express from "express";
import { connect } from "@nats-io/transport-node"
import axios from "axios";

const app = express();

const startServer = async () => {
  const nc = await connect({ servers: process.env.NATS_URL });
  const newTodos = nc.subscribe("new-todo", { queue: "todo-broadcasters"} );
  const doneTodos = nc.subscribe("done-todo", { queue: "todo-broadcasters"});

  (async () => {
    for await (const todo of newTodos) {
      const newTodo = JSON.parse(todo.string())

      const creationTime = new Date(newTodo.createdAt).toLocaleString()
  
      await axios.post(process.env.DISCORD_URL, {
        content: `---\nNew todo\n\nContent: ${newTodo.content} \nCreated at: ${creationTime}\n---`
      })
    }
    console.log("subscription closed");
  })();

  (async () => {
    for await (const todo of doneTodos) {
      const doneTodo = JSON.parse(todo.string())

      console.log(doneTodo)

      const creationTime = new Date(doneTodo.createdAt).toLocaleString()
      const doneTime = new Date(doneTodo.updatedAt).toLocaleString()

      await axios.post(process.env.DISCORD_URL, {
        content: `---\nTodo done\n\nContent: ${doneTodo.content} \nCreated at: ${creationTime} \nDone at: ${doneTime}\n---`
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