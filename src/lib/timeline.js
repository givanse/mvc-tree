export var DIAGRAM_MIN_WIDTH = 1132;

export var DECADE_STARTS = ['1970', '1980', '1990', '2000', '2010', '2020'];

export function yearNumber(year) {
  var parsed = parseInt(year, 10);
  if (isNaN(parsed)) {
    return 0;
  }
  return parsed;
}

export function decadeForYear(year) {
  var decade = Math.floor(yearNumber(year) / 10) * 10;
  return String(decade);
}

export function nodeKindLabel(node) {
  if (node.kind === 'technology') {
    return 'Technology';
  }
  return 'Pattern';
}

export function nodeMatchesFilters(node, query, decade) {
  if (decade && decadeForYear(node.year) !== decade) {
    return false;
  }

  var needle = String(query || '').trim().toLowerCase();
  if (!needle) {
    return true;
  }

  var haystack = [
    node.name || '',
    node.year || '',
    node.author || ''
  ].join(' ').toLowerCase();

  return haystack.indexOf(needle) !== -1;
}

export function timelineGroups(nodes, query, decade) {
  var groups = [];
  var byDecade = {};

  DECADE_STARTS.forEach(function(start) {
    byDecade[start] = [];
  });

  nodes.forEach(function(node) {
    if (!nodeMatchesFilters(node, query, decade)) {
      return;
    }
    var start = decadeForYear(node.year);
    if (!byDecade[start]) {
      byDecade[start] = [];
    }
    byDecade[start].push(node);
  });

  DECADE_STARTS.forEach(function(start) {
    if (byDecade[start].length) {
      groups.push({
        decade: start,
        nodes: byDecade[start]
      });
    }
  });

  return groups;
}

export function defaultTreeView() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'full';
  }
  if (window.matchMedia('(min-width: ' + DIAGRAM_MIN_WIDTH + 'px)').matches) {
    return 'full';
  }
  return 'timeline';
}
