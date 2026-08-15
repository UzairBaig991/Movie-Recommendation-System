const RecommenderConfig = require('../models/RecommenderConfig');

const DEFAULT = { content: 0.42, item: 0.28, collaborative: 0.20, popularity: 0.10 };

async function getWeights() {
  let cfg = await RecommenderConfig.findOne().lean();
  if (!cfg) {
    const created = await RecommenderConfig.create({ weights: DEFAULT });
    return created.weights;
  }
  return cfg.weights || DEFAULT;
}

async function setWeights(weights) {
  const updated = await RecommenderConfig.findOneAndUpdate({}, { weights }, { upsert: true, new: true, setDefaultsOnInsert: true }).lean();
  return updated.weights;
}

module.exports = { getWeights, setWeights };
