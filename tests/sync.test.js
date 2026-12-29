import test from 'node:test';
import assert from 'node:assert/strict';
import {DEFAULT_ENDPOINTS,fillEndpoints,validEndpoint} from '../src/sync.js';
test('public endpoints valid and fill blanks while preserving settings',()=>{
 assert.ok(validEndpoint(DEFAULT_ENDPOINTS.url));
 assert.ok(validEndpoint(DEFAULT_ENDPOINTS.loginUrl));
 assert.notEqual(DEFAULT_ENDPOINTS.url,DEFAULT_ENDPOINTS.loginUrl);
 assert.deepEqual(fillEndpoints({url:'',loginUrl:'',token:''}),{...DEFAULT_ENDPOINTS,token:''});
 const custom='https://script.google.com/macros/s/other/exec';
 assert.equal(fillEndpoints({url:custom,token:'session'}).url,custom);
 assert.equal(fillEndpoints({url:custom,token:'session'}).token,'session');
});
