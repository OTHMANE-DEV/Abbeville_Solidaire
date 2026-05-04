'use strict';

/**
 * documentation router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::documentation.documentation', {
  config: {
    find: {
      auth: false, // Autoriser l'accès public
    },
    findOne: {
      auth: false, // Autoriser l'accès public
    },
  },
});