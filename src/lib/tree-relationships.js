function namesOrNone(names) {
  if (!names.length) {
    return 'none';
  }
  return names.join(', ');
}

function childNames(node, byId) {
  return (node.children || []).map(function(childId) {
    var child = byId[childId];
    return child ? child.name : '';
  }).filter(function(name) {
    return Boolean(name);
  });
}

function relatedNames(node) {
  return (node.related || []).map(function(related) {
    return related.name;
  }).filter(function(name) {
    return Boolean(name);
  });
}

export function relationshipItems(data) {
  return data.gridNodes.map(function(node) {
    return {
      id: node.id,
      text: node.name + ', ' + node.year + '. Evolved into: ' + namesOrNone(childNames(node, data.byId)) + '. Related: ' + namesOrNone(relatedNames(node)) + '.'
    };
  });
}
