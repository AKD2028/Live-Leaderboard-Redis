import express from 'express'
import {Redis} from 'ioredis'
import { LEADERBOARD_KEY, REDIS_URL } from './constants.js'
import type { Request,Response } from 'express'

const redis=new Redis(REDIS_URL)

const app=express()
app.use(express.json())


type scorePayload={
    id : string,
    score : number
}

app.post('/leaderboard/score',async(
    req : Request<{},unknown,scorePayload>,
    res : Response
)=>{

    const newScore=await redis.zincrby(LEADERBOARD_KEY,req.body.score,req.body.id)

    res.status(200)
        .json({
            message : "Score added successfully",
            newScore
        })
})

app.get('/leaderboard',async(
    req : Request,
    res : Response
)=>{

    const top10=await redis.zrevrange(LEADERBOARD_KEY,0,9,"WITHSCORES")

    res.status(200)
        .json(top10)

})

app.get('/leaderboard/rank/:id',async(
    req : Request<{id : string}>,
    res : Response
)=>{

    const rank=await redis.zrevrank(LEADERBOARD_KEY,req.params.id,"WITHSCORE")

    if (!rank)
    {
        res.status(400)
            .json({
                message : "Bad Request"
            })
        return
    }

    res.status(200)
        .json({
            rank
        })


})

export default app
