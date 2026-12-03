import express from 'express'
const app = express()

// app.get('/', (req,res)=>{
//     res.send("Server is ready")
// })

app.get('/api/jokes', (req,res)=>{

    const jokes = [
    {
        id:1,
        title: 'A joke',
        content: `How many developers does it take to screw in a lightbulb? None—it's a hardware problem.`
    },
    {
        id:2,
        title: 'A joke',
        content: `There are 10 types of people in this world: those who understand binary and those who don't.`
    },
    {
        id:3,
        title: 'A joke',
        content: `Why do programmers prefer dark mode? Because light attracts bugs`
    },
     {
        id:4,
        title: 'A joke',
        content: `1. A SQL query walks into a bar, walks up to two tables, and asks, "Can I join you?"`
    }]
    res.send(jokes)

})

const port = process.env.PORT || 3000

app.listen(port, ()=>{
    console.log(`Sever at http://localhost:${port}`);
})