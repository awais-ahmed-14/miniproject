/**
 * utils/asyncHandler.js
 * Wraps an async route handler so any rejected promise (thrown error)
 * is passed to next(err) automatically, instead of every controller
 * needing its own try/catch block.
 */

function asyncHandler(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}

module.exports = asyncHandler;