import { describe, expect, it } from 'vitest';
import { loadTreeData } from '../src/lib/data.js';
import { relationshipItems } from '../src/lib/tree-relationships.js';

describe('relationshipItems', function() {
  it('lists one sentence per unique grid node', function() {
    var data = loadTreeData();
    var items = relationshipItems(data);

    expect(data.gridNodes.length).toBe(45);
    expect(items.length).toBe(45);
    expect(items.map(function(item) {
      return item.id;
    })).toEqual(data.gridNodes.map(function(node) {
      return node.id;
    }));
  });

  it('describes MVC 1979 children and empty related list', function() {
    var data = loadTreeData();
    var mvc = relationshipItems(data).find(function(item) {
      return item.id === 'mvc79';
    });

    expect(mvc.text).toBe('MVC, 1979. Evolved into: MVC Burbeck, MVP. Related: none.');
  });

  it('writes none when a node has no children or related nodes', function() {
    var data = loadTreeData();
    var tmve = relationshipItems(data).find(function(item) {
      return item.id === 'tmve';
    });
    var react = relationshipItems(data).find(function(item) {
      return item.id === 'react';
    });

    expect(tmve.text).toBe('TMVE, 1979. Evolved into: MVC. Related: none.');
    expect(react.text).toContain('React, 2013. Evolved into: none. Related:');
    expect(react.text).toContain('MVW');
  });
});
