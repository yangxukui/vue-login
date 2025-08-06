'use strict'
const merge = require('webpack-merge')
const prodEnv = require('./prod.env')
const dev_request_host = 'http://localhost:8081'

module.exports = merge(prodEnv, {
  NODE_ENV: '"development"'
})
