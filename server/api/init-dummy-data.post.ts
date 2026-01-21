export default defineEventHandler(async (event) => {
  // const redis = useRedis() // removed
  
  // Clean existing data
  await redis.del('report:data')

  const dummyData = []
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  
  for (let i = 0; i < 50; i++) {
    dummyData.push({
      id: i,
      month: months[i % 12],
      sales: Math.floor(Math.random() * 10000) + 1000,
      expenses: Math.floor(Math.random() * 5000) + 500,
      profit: 0 // to be calculated or edited
    })
  }
  
  // Calculate profit for dummy data
  dummyData.forEach(row => {
    row.profit = row.sales - row.expenses
  })

  await redis.set('report:data', JSON.stringify(dummyData))

  return { success: true, message: 'Dummy data generated', count: dummyData.length }
})


