import {
    GraphQLSchema,
    GraphQLObjectType,
    GraphQLString,
    GraphQLFloat,
    GraphQLID,
    GraphQLNonNull,
    GraphQLList,
    GraphQLInputObjectType,
} from "graphql";

const EventType = new GraphQLObjectType({
    name: "Event",
    fields: {
        _id: { type: new GraphQLNonNull(GraphQLID) },
        title: { type: new GraphQLNonNull(GraphQLString) },
        description: { type: new GraphQLNonNull(GraphQLString) },
        price: { type: new GraphQLNonNull(GraphQLFloat) },
        date: { type: new GraphQLNonNull(GraphQLString) },
    },
});

const EventInputType = new GraphQLInputObjectType({
    name: "EventInput",
    fields: {
        title: { type: new GraphQLNonNull(GraphQLString) },
        description: { type: new GraphQLNonNull(GraphQLString) },
        price: { type: new GraphQLNonNull(GraphQLFloat) },
        date: { type: new GraphQLNonNull(GraphQLString) },
    },
});

const RootQuery = new GraphQLObjectType({
    name: "RootQuery",
    fields: {
        events: {
            type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(EventType))),
            resolve: () => {
                // mock data
                return [
                    { _id: "1", title: "Demo", description: "Test", price: 10, date: "2025-09-29" },
                ];
            },
        },
    },
});


const RootMutation = new GraphQLObjectType({
    name: "RootMutation",
    fields: {
        createEvent: {
            type: EventType,
            args: {
                input: { type: EventInputType },
            },
            resolve: (_, { input }) => {
                console.log(input)
                return {
                    _id: "2",
                    ...input,
                };
            },
        },
    },
});

export const schema = new GraphQLSchema({
    query: RootQuery,
    mutation: RootMutation,
});

// const schema = buildSchema(
//     `
//         type Event {
//             _id: ID!
//             title: String!
//             description: String!
//             price: Float!
//             date: String!
//         }

//         input EventInput {
//             title: String!
//             description: String!
//             price: Float!
//             date: String!
//         }

//         type RootQuery {
//             events: [Event!]!
//         }

//         type RootMutation {
//             createEvent(input: EventInput): Event
//         }

//         schema {
//             query: RootQuery
//             mutation: RootMutation
//         }
//     `
// )

// export { schema };
