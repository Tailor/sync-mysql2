'use strict';

jest.mock('then-mysql2', function () {
  return jest.fn().mockImplementation(function () {
    this.query = jest.fn(function () {
      return Promise.resolve('query-result');
    });
    this.call = jest.fn(function () {
      return Promise.resolve('call-result');
    });
    this.dispose = jest.fn();
  });
});

var MySql = require('then-mysql2');
var init = require('../worker');

require('../');

test('queue-call runs the stored procedure, not a query', function () {
  var handle = init({host: 'stand-in'});
  var db = MySql.mock.instances[MySql.mock.instances.length - 1];

  var id = handle({type: 'queue-call', name: 'my_proc', args: [1, 'a']});
  expect(db.call).toHaveBeenCalledWith('my_proc', [1, 'a']);
  expect(db.query).not.toHaveBeenCalled();
  return handle({type: 'end', id: id}).then(function (result) {
    expect(result).toBe('call-result');
  });
});
