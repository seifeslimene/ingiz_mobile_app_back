module.exports = {
  lang: 'en-US',
  title: 'Ingiz backend API',
  description: 'Ingiz backend wrote in typescript',
  base: process.env.DEPLOY_ENV === 'gh-pages' ? '/ingiz-backend-api/' : '/',
  themeConfig: {
    sidebar: [
      ['/', 'Introduction'],
      '/docs/development',
      '/docs/architecture',
      // '/docs/tech',
      // '/docs/routing',
      // '/docs/state',
      // '/docs/linting',
      // '/docs/editors',
      // '/docs/production',
      // '/docs/troubleshooting',
    ],
  },
};
