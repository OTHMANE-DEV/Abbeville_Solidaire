const path = require('path');

module.exports = {
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
  },
  localePath: path.resolve('./src/i18n/locales'),
  ns: ['common', 'nav', 'home', 'about', 'activities', 'events', 'welcome', 'contact', 'membership', 'partners', 'resources', 'values', 'projects'],
  defaultNS: 'common',
};
