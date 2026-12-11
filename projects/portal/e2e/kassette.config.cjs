const path = require('node:path');

/**
 * @returns {import('@amadeus-it-group/kassette').ConfigurationSpec}
 */
exports.getConfiguration = () => ({
  port: 4201,
  mocksFolder: path.join(__dirname, 'mocks'),
  mode: 'remote',
  delay: 0,
  hook: ({ mock }) => {
    if (mock.request.hostname === 'dummyjson.com' && mock.request.pathname === '/users') {
      mock.setMode('local');
      mock.setLocalPath(['dummyjson.com', 'users', mock.request.method]);
    }
  }
});
