// For more information about this file see https://dove.feathersjs.com/guides/cli/databases.html
import { MongoClient } from 'mongodb'
import type { Db } from 'mongodb'
import type { Application } from './declarations'

declare module './declarations' {
  interface Configuration {
    mongodbClient: Promise<Db>
  }
}

export const mongodb = (app: Application) => {
  const connection = app.get('mongodb') as string
  const database = new URL(connection).pathname.substring(1) || 'feathers_chat'
  const mongoClient = MongoClient.connect(connection).then(async (client) => {
    const db = client.db(database)

    // Replaces the old SQL migrations
    await db.collection('users').createIndex({ email: 1 }, { unique: true })
    await db.collection('messages').createIndex({ createdAt: -1 })

    app.hooks({ teardown: [async () => void (await client.close())] })

    return db
  })

  app.set('mongodbClient', mongoClient)
}
