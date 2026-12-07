module.exports = function () {
  const now = new Date();
  return {
    timestamp: now.getTime(),
    year: now.getFullYear()
  };
};
