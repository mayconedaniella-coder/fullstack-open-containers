const redis = require('redis')
const { REDIS_URL } = require('../util/config')

let set
let get

if (!REDIS_URL) {
  const redisIsDisabled = () => {
    console.log('No REDIS_URL set, Redis is disabled')
    return null
  }
  set = redisIsDisabled
  get = redisIsDisabled
} else {
  const client = redis.createClient({
    url: REDIS_URL,
    socket: {
      reconnectStrategy: (retries) => Math.min(retries * 200, 3000),
    },
  })

  client.on('error', (err) => console.log('Redis Client Error', err))

  const ready = client.connect().then(() => {
    console.log('Connected to Redis')
  }).catch((err) => {
    console.log('Redis initial connect error', err)
  })

  get = async (...args) => {
    await ready
    if (!client.isOpen) await client.connect()
    return client.get(...args)
  }

  set = async (...args) => {
    await ready
    if (!client.isOpen) await client.connect()
    return client.set(...args)
  }
}

module.exports = {
  get,
  set,
}
