// Must be imported before anything that loads the `config` module
import { config } from 'dotenv'

// Loads .env (and .env.test when NODE_ENV=test); real environment variables always win
if (process.env.NODE_ENV === 'test') {
  config({ path: '.env.test', quiet: true })
}
config({ quiet: true })

// Run tests against a separate database
if (process.env.NODE_ENV === 'test' && process.env.MONGODB_TEST_URI) {
  process.env.MONGODB_URI = process.env.MONGODB_TEST_URI
}
