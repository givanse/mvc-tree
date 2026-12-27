<script>
  import { buildGridLines, buildYearLine } from '@svg-layout/lines';
  import { generatePathToChild, generateBindingPath } from '@svg-layout/path-factory';
  import { isOverlayHidden } from '../lib/overlays.js';

  let { data, overlayChecked } = $props();

  let svgenv = $derived(data.svgenv);
  let gridLines = $derived(svgenv.showGrid ? buildGridLines(svgenv) : []);

  let yearLines = $derived(data.rowDividers.map(function(divider) {
    return buildYearLine(svgenv, divider.year, divider.row);
  }));

  let childPaths = $derived(data.dpatterns.flatMap(function(node) {
    return (node.children || []).map(function(childId) {
      var child = data.byId[childId];
      return child ? generatePathToChild(svgenv, node, child) : null;
    }).filter(Boolean);
  }));

  let bindingPaths = $derived(data.gridNodes.flatMap(function(node) {
    return (node.related || []).map(function(related) {
      return {
        path: generateBindingPath(svgenv, node, related),
        classNames: related.classNames || []
      };
    }).filter(function(binding) {
      return binding.path;
    });
  }));

  let technologyGroups = $derived(data.technologies.flatMap(function(node) {
    var classNames = node.classNames && node.classNames.length ? node.classNames : [''];
    return classNames.map(function(classNameTech) {
      return { node: node, classNameTech: classNameTech };
    });
  }));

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
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<svg
  id="mvc_tree"
  xmlns="http://www.w3.org/2000/svg"
  version="1.1"
  width="100%"
  height="100%"
  viewBox={svgenv.viewBox}
  preserveAspectRatio="xMinYMin"
  onclick={onTreeClick}
>
  {#each gridLines as line}
    <path d={line} fill="none" class="grid_line"></path>
  {/each}

  {#each yearLines as line}
    <text x={line.x} y={line.y} class="year_line_txt"><tspan dy="4.233003616333008">{line.year}</tspan></text>
    <path d={line.path} fill="none" class="year_line_path"></path>
  {/each}

  {#each data.headers as node (node.id)}
    <g>
      <rect class="node_header" x={node.x_padded} y={node.y_padded} height={node.height} width={node.width}></rect>
      <text class="node_header_title" x={node.cx} y={node.cy}>{#each node.titleLines as line (line.text)}<tspan x={node.cx} dy={line.dy}>{line.text}</tspan>{/each}</text>
    </g>
  {/each}

  {#each childPaths as d}
    <path {d} class="line"></path>
  {/each}

  {#each bindingPaths as binding}
    <path
      d={binding.path}
      class={['line line-dashed', ...binding.classNames, { hidden: isOverlayHidden(binding.classNames, overlayChecked) }]}
    ></path>
  {/each}

  {#each data.dpatterns as node (node.id)}
    <g class={'g_' + node.id} data-node-id={node.id}>
      <rect class="node_design" x={node.x_padded} y={node.y_padded} ry="7" rx="7" r="7" height={node.height} width={node.width}></rect>
      <text class="node_txt" x={node.cx} y={node.y_padded}><tspan dy="16.8">{node.name}</tspan><tspan x={node.cx} dy="16.8">{node.year}</tspan><tspan x={node.cx} dy="16.8" class="node_txt_auth">{node.author}</tspan></text>
    </g>
  {/each}

  {#each technologyGroups as group}
    <g
      class={['g_' + group.node.id, group.classNameTech, { hidden: isOverlayHidden([group.classNameTech], overlayChecked) }]}
      data-node-id={group.node.id}
    >
      <ellipse class="node_tech" cx={group.node.cx} cy={group.node.cy} rx={group.node.rx} ry={group.node.ry}></ellipse>
      <text class="node_txt" x={group.node.cx} y={group.node.y_padded}><tspan dy="32">{group.node.name}</tspan><tspan x={group.node.cx} dy="16.8">{group.node.year}</tspan></text>
    </g>
  {/each}
</svg>
