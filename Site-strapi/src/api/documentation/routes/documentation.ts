/**
 * documentation router with public access configuration
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::documentation.documentation', {
  config: {
    find: {
      auth: false,
      policies: [],
      middlewares: [],
    },
    findOne: {
      auth: false,
      policies: [],
      middlewares: [],
    },
  },
});