export default defineEventHandler(async (event) => {
  const data = await redis.get('report:data')
  return data ? JSON.parse(data) : []
})
