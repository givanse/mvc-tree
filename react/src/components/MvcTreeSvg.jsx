import { useMemo } from 'react';
import { buildGridLines, buildYearLine } from '@svg-layout/lines';
import { generatePathToChild, generateBindingPath } from '@svg-layout/path-factory';
import { isOverlayHidden } from '../lib/overlays.js';

function buildLayout(data) {
  var svgenv = data.svgenv;

  var gridLines = svgenv.showGrid ? buildGridLines(svgenv) : [];

  var yearLines = data.rowDividers.map(function(divider) {
    return buildYearLine(svgenv, divider.year, divider.row);
  });

  var childPaths = data.dpatterns.flatMap(function(node) {
    return (node.children || []).map(function(childId) {
      var child = data.byId[childId];
      return child ? generatePathToChild(svgenv, node, child) : null;
    }).filter(Boolean);
  });

  var bindingPaths = data.gridNodes.flatMap(function(node) {
    return (node.related || []).map(function(related) {
      return {
        path: generateBindingPath(svgenv, node, related),
        classNames: related.classNames || []
      };
    }).filter(function(binding) {
      return binding.path;
    });
  });

  var technologyGroups = data.technologies.flatMap(function(node) {
    var classNames = node.classNames && node.classNames.length ? node.classNames : [''];
    return classNames.map(function(classNameTech) {
      return { node: node, classNameTech: classNameTech };
    });
  });

  return {
    gridLines: gridLines,
    yearLines: yearLines,
    childPaths: childPaths,
    bindingPaths: bindingPaths,
    technologyGroups: technologyGroups
  };
}

function joinClasses(classes) {
  return classes.filter(Boolean).join(' ');
}

function onTreeClick(event) {
  var group = event.target.closest && event.target.closest('g[data-node-id]');
  if (!group) {
    return;
  }
  var nodeId = group.getAttribute('data-node-id');
  var panel = document.getElementById(nodeId);
  window.location.hash = nodeId;
  if (panel && typeof panel.scrollIntoView === 'function') {
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function MvcTreeSvg({ data, overlayChecked }) {
  const svgenv = data.svgenv;
  const layout = useMemo(function() {
    return buildLayout(data);
  }, [data]);

  return (
    <svg
      id="mvc_tree"
      xmlns="http://www.w3.org/2000/svg"
      version="1.1"
      width="100%"
      height="100%"
      viewBox={svgenv.viewBox}
      preserveAspectRatio="xMinYMin"
      onClick={onTreeClick}
    >
      {layout.gridLines.map(function(line, index) {
        return <path key={index} d={line} fill="none" className="grid_line"></path>;
      })}

      {layout.yearLines.map(function(line) {
        return [
          <text key={'txt' + line.year} x={line.x} y={line.y} className="year_line_txt"><tspan dy="4.233003616333008">{line.year}</tspan></text>,
          <path key={'path' + line.year} d={line.path} fill="none" className="year_line_path"></path>
        ];
      })}

      {data.headers.map(function(node) {
        return (
          <g key={node.id}>
            <rect className="node_header" x={node.x_padded} y={node.y_padded} height={node.height} width={node.width}></rect>
            <text className="node_header_title" x={node.cx} y={node.cy}>
              {node.titleLines.map(function(line) {
                return <tspan key={line.text} x={node.cx} dy={line.dy}>{line.text}</tspan>;
              })}
            </text>
          </g>
        );
      })}

      {layout.childPaths.map(function(d, index) {
        return <path key={index} d={d} className="line"></path>;
      })}

      {layout.bindingPaths.map(function(binding, index) {
        return (
          <path
            key={index}
            d={binding.path}
            className={joinClasses(['line line-dashed'].concat(binding.classNames, isOverlayHidden(binding.classNames, overlayChecked) ? 'hidden' : ''))}
          ></path>
        );
      })}

      {data.dpatterns.map(function(node) {
        return (
          <g key={node.id} className={'g_' + node.id} data-node-id={node.id}>
            <rect className="node_design" x={node.x_padded} y={node.y_padded} ry="7" rx="7" r="7" height={node.height} width={node.width}></rect>
            <text className="node_txt" x={node.cx} y={node.y_padded}><tspan dy="16.8">{node.name}</tspan><tspan x={node.cx} dy="16.8">{node.year}</tspan><tspan x={node.cx} dy="16.8" className="node_txt_auth">{node.author}</tspan></text>
          </g>
        );
      })}

      {layout.technologyGroups.map(function(group) {
        return (
          <g
            key={group.node.id + ' ' + group.classNameTech}
            className={joinClasses(['g_' + group.node.id, group.classNameTech, isOverlayHidden([group.classNameTech], overlayChecked) ? 'hidden' : ''])}
            data-node-id={group.node.id}
          >
            <ellipse className="node_tech" cx={group.node.cx} cy={group.node.cy} rx={group.node.rx} ry={group.node.ry}></ellipse>
            <text className="node_txt" x={group.node.cx} y={group.node.y_padded}><tspan dy="32">{group.node.name}</tspan><tspan x={group.node.cx} dy="16.8">{group.node.year}</tspan></text>
          </g>
        );
      })}
    </svg>
  );
}
