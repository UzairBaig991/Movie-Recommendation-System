const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'local-db.json');

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(DATA_FILE)) {
    const initial = {
      users: [],
      movies: [],
      recommenderConfigs: []
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2));
  }
}

function readStore() {
  ensureStore();
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  try {
    const parsed = JSON.parse(raw);
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      movies: Array.isArray(parsed.movies) ? parsed.movies : [],
      recommenderConfigs: Array.isArray(parsed.recommenderConfigs) ? parsed.recommenderConfigs : []
    };
  } catch (error) {
    return { users: [], movies: [], recommenderConfigs: [] };
  }
}

function writeStore(data) {
  ensureStore();
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj || {}));
}

function applySelect(doc, selectExpr) {
  if (!doc) return doc;
  if (!selectExpr) return clone(doc);
  const parts = String(selectExpr).split(/\s+/).filter(Boolean);
  const excludes = parts.filter(part => part.startsWith('-')).map(part => part.slice(1));
  const includes = parts.filter(part => !part.startsWith('-'));
  const result = clone(doc);

  if (excludes.length) {
    excludes.forEach(field => delete result[field]);
  }

  if (includes.length) {
    Object.keys(result).forEach(key => {
      if (!includes.includes(key)) delete result[key];
    });
  }

  return result;
}

function normalizeDoc(doc, modelName) {
  if (!doc) return doc;
  const normalized = clone(doc);
  if (!normalized._id) normalized._id = createId();
  if (modelName === 'User' && !normalized.role) normalized.role = 'user';
  return normalized;
}

function createQueryResult(docs) {
  const query = Array.isArray(docs) ? docs.slice() : [];
  query.select = function selectFn(selector) {
    this._selected = selector;
    return this;
  };
  query.lean = function leanFn() {
    const selected = this._selected;
    return this.map(item => applySelect(item, selected));
  };
  query.limit = function limitFn(limit) {
    return createQueryResult(this.slice(0, limit));
  };
  query.sort = function sortFn() {
    return this;
  };
  return query;
}

function singleDocWrapper(doc) {
  if (!doc) return null;
  const wrapped = clone(doc);
  wrapped.select = function selectFn(selector) {
    return applySelect(this, selector);
  };
  wrapped.lean = function leanFn() {
    return clone(this);
  };
  wrapped.toObject = function toObjectFn() {
    return clone(this);
  };
  return wrapped;
}

function modelFactory(modelName, defaultValues = {}) {
  return {
    async create(payload) {
      const data = readStore();
      const collection = data[modelName === 'User' ? 'users' : modelName === 'Movie' ? 'movies' : 'recommenderConfigs'];
      const item = normalizeDoc({ ...defaultValues, ...payload, _id: payload && payload._id ? payload._id : createId() }, modelName);
      collection.push(item);
      writeStore(data);
      return singleDocWrapper(item);
    },

    async findOne(query = {}) {
      const data = readStore();
      const collection = data[modelName === 'User' ? 'users' : modelName === 'Movie' ? 'movies' : 'recommenderConfigs'];
      const match = collection.find(item => {
        return Object.keys(query).every(key => {
          const value = query[key];
          if (typeof value === 'object' && value && !Array.isArray(value) && value.$in) {
            return value.$in.includes(item[key]);
          }
          return item[key] === value;
        });
      });
      return match ? singleDocWrapper(match) : null;
    },

    async findById(id) {
      const data = readStore();
      const collection = data[modelName === 'User' ? 'users' : modelName === 'Movie' ? 'movies' : 'recommenderConfigs'];
      const item = collection.find(doc => String(doc._id) === String(id));
      return item ? singleDocWrapper(item) : null;
    },

    async find(query = {}) {
      const data = readStore();
      const collection = data[modelName === 'User' ? 'users' : modelName === 'Movie' ? 'movies' : 'recommenderConfigs'];
      const items = collection.filter(item => {
        if (!query || Object.keys(query).length === 0) return true;
        return Object.keys(query).every(key => {
          const value = query[key];
          if (value && typeof value === 'object' && !Array.isArray(value) && value.$in) {
            return value.$in.includes(item[key]);
          }
          return item[key] === value;
        });
      });
      return createQueryResult(items.map(item => singleDocWrapper(item)));
    },

    async findOneAndUpdate(filter = {}, update = {}, options = {}) {
      const data = readStore();
      const collection = data[modelName === 'User' ? 'users' : modelName === 'Movie' ? 'movies' : 'recommenderConfigs'];
      const index = collection.findIndex(item => {
        return Object.keys(filter).every(key => item[key] === filter[key]);
      });

      if (index >= 0) {
        const current = collection[index];
        const next = { ...current, ...update, _id: current._id };
        if (update.$set) {
          Object.assign(next, update.$set);
        }
        collection[index] = normalizeDoc(next, modelName);
        writeStore(data);
        return singleDocWrapper(collection[index]);
      }

      if (options.upsert) {
        const item = normalizeDoc({ ...defaultValues, ...update, ...filter, _id: createId() }, modelName);
        collection.push(item);
        writeStore(data);
        return singleDocWrapper(item);
      }

      return null;
    },

    async findByIdAndUpdate(id, update, options = {}) {
      const data = readStore();
      const collection = data[modelName === 'User' ? 'users' : modelName === 'Movie' ? 'movies' : 'recommenderConfigs'];
      const index = collection.findIndex(doc => String(doc._id) === String(id));
      if (index < 0) return null;
      const current = collection[index];
      const next = { ...current, ...update, _id: current._id };
      if (update.$set) Object.assign(next, update.$set);
      collection[index] = normalizeDoc(next, modelName);
      writeStore(data);
      return singleDocWrapper(collection[index]);
    },

    async deleteOne(filter = {}) {
      const data = readStore();
      const collection = data[modelName === 'User' ? 'users' : modelName === 'Movie' ? 'movies' : 'recommenderConfigs'];
      const index = collection.findIndex(item => Object.keys(filter).every(key => item[key] === filter[key]));
      if (index >= 0) {
        collection.splice(index, 1);
        writeStore(data);
      }
      return { deletedCount: index >= 0 ? 1 : 0 };
    },

    async updateOne(filter = {}, update = {}, options = {}) {
      const data = readStore();
      const collection = data[modelName === 'User' ? 'users' : modelName === 'Movie' ? 'movies' : 'recommenderConfigs'];
      const index = collection.findIndex(item => Object.keys(filter).every(key => item[key] === filter[key]));
      if (index >= 0) {
        const current = collection[index];
        const next = { ...current, _id: current._id };
        if (update.$set) Object.assign(next, update.$set);
        collection[index] = normalizeDoc(next, modelName);
        writeStore(data);
        return { n: 1, ok: 1 };
      }

      if (options.upsert) {
        const item = normalizeDoc({ ...defaultValues, ...update, ...filter, _id: createId() }, modelName);
        collection.push(item);
        writeStore(data);
        return { n: 1, ok: 1 };
      }

      return { n: 0, ok: 1 };
    }
  };
}

module.exports = { modelFactory, readStore, writeStore, applySelect };
