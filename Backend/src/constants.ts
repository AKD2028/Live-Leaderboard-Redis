const PORT : string = process.env.PORT || '3000';   
const REDIS_URL : string = process.env.REDIS_URL || 'redis://localhost:6379';
const LEADERBOARD_KEY : string=process.env.LEADERBOARD_KEY || "leaderboard"

export {
    PORT,
    REDIS_URL,
    LEADERBOARD_KEY
}