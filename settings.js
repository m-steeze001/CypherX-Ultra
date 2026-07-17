/**
 * Change the MASTER_PASSWORD to something secure
 * This password is required for:
 * - Pairing new sessions
 * - Accessing paired sessions via web
 */

module.exports = {
  // Web dashboard password — required to pair sessions and access settings
  MASTER_PASSWORD: process.env.MASTER_PASSWORD || 'Abcd1234',

  // PostgreSQL connection string (auto-set by Heroku Postgres add-on)
  DATABASE_URL: process.env.DATABASE_URL || 2349049645291  // Session access code settings (don't change if you don't know what you're doing)
  ACCESS_CODE_LENGTH: 8,
  // Server port (auto-set by Heroku)
  PORT: process.env.PORT ||2349049645291
  // Your GitHub username (must have forked the repo)  GITHUB_USERNAME: process.env.GITHUB_USERNAME || 'just abuka',};
