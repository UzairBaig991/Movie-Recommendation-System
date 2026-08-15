async function connectDB() {
  if (process.env.USE_MEMORY_DB === 'true') {
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const memoryServer = await MongoMemoryServer.create();
      const memoryUri = memoryServer.getUri();
      console.log('MongoMemoryServer ready at', memoryUri);
      return memoryUri;
    } catch (error) {
      console.warn('MongoMemoryServer unavailable; continuing in local-file mode.');
    }
  }

  console.log('Using local file storage mode. No external database required.');
  return null;
}

module.exports = connectDB;
