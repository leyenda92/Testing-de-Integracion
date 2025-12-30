const { User } = require('../../src/models');

module.exports.createUser = (attrs = {}) => {
  return User.create({
    email: attrs.email || 'test@test.com',
    role: attrs.role || 'USER'
  });
};
