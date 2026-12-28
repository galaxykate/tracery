// Minimal dependency-free regression test for baseEngModifiers.firstS.
// Run with: node tests/mods-eng-basic.test.js
var assert = require("assert");
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var source = fs.readFileSync(path.join(__dirname, "..", "js", "tracery", "mods-eng-basic.js"), "utf8");
var context = { console: { log: function() {} } };
vm.runInNewContext(source, context);
var mods = context.baseEngModifiers;

assert.strictEqual(mods.firstS("bar"), "bars", "single word must not get a trailing space");
assert.strictEqual(mods.firstS("bar baz"), "bars baz", "first word of a phrase is pluralized");
assert.strictEqual(mods.firstS("cat dog food"), "cats dog food", "only the first word is pluralized");

console.log("mods-eng-basic firstS tests passed");
