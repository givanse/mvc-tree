import { describe, expect, it } from 'vitest';
import { loadTreeData } from '../src/lib/data.js';
import { decadeForYear, nodeMatchesFilters, timelineGroups } from '../src/lib/timeline.js';

describe('timeline filters', function() {
  it('maps years onto decade starts, including 2001?', function() {
    expect(decadeForYear('1979')).toBe('1970');
    expect(decadeForYear('2001?')).toBe('2000');
    expect(decadeForYear('2024')).toBe('2020');
  });

  it('matches name, year, and author', function() {
    var data = loadTreeData();
    var mvc = data.byId.mvc79;
    var react = data.byId.react;

    expect(nodeMatchesFilters(mvc, 'reenskaug', '')).toBe(true);
    expect(nodeMatchesFilters(mvc, '1979', '')).toBe(true);
    expect(nodeMatchesFilters(react, 'react', '')).toBe(true);
    expect(nodeMatchesFilters(react, 'mvc', '')).toBe(false);
    expect(nodeMatchesFilters(mvc, '', '1970')).toBe(true);
    expect(nodeMatchesFilters(react, '', '1970')).toBe(false);
  });

  it('groups matching nodes by decade', function() {
    var data = loadTreeData();
    var groups = timelineGroups(data.gridNodes, '', '1970');
    expect(groups.length).toBe(1);
    expect(groups[0].decade).toBe('1970');
    expect(groups[0].nodes.length).toBe(2);
  });
});
