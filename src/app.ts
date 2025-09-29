import { schema } from '@/graphql/schema';
import express from 'express';
import { graphqlHTTP } from 'express-graphql'
import { graphql } from 'graphql';

const events = () => {
    return ["Romantic", "Sailing", 'All-Night Coding']
}

const app = express()
app.use(
    "/graphql",
    graphqlHTTP({
        schema: schema,
        // rootValue: {
        //     events: events,
        //     createEvent: (args1: { name: string, test: string }) => {
        //         console.log(args1)
        //         const eventName = args1.name
        //         const test = args1.test
        //         return eventName
        //     }
        // },
        graphiql: true
    }),
);

app.get("/heath", (req, res) => {
    res.send("App oke")
})

export default app