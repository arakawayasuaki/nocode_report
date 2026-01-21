export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  
  // Validation could go here
  if (!Array.isArray(body)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid data format',
    })
  }

  await redis.set('report:data', JSON.stringify(body))
  return { success: true }
})
