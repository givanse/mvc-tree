<script>
  import { buildGridLines, buildYearLine } from '@svg-layout/lines';
  import { generatePathToChild, generateBindingPath } from '@svg-layout/path-factory';
  import { focusEntry } from '../lib/scroll.js';

  let { data, selectedId = '', lastViewedId = '', openNode } = $props();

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

  function groupClass(nodeId, extraClass) {
    var names = ['g_' + nodeId];
    if (extraClass) {
      names.push(extraClass);
    }
    if (selectedId === nodeId) {
      names.push('is-selected');
    }
    if (lastViewedId === nodeId) {
      names.push('is-last-viewed');
    }
    return names;
  }

  function isFirstTechnologyGroup(index) {
    if (index === 0) {
      return true;
    }
    return technologyGroups[index].node.id !== technologyGroups[index - 1].node.id;
  }

  function activateNode(nodeId) {
    openNode(nodeId);
    window.location.hash = nodeId;
    focusEntry(nodeId);
  }

  function onNodeClick(event) {
    activateNode(event.currentTarget.getAttribute('data-node-id'));
  }

  function onNodeKey(event) {
    if (event.key !== 'Enter' && event.key !== ' ') {
      return;
    }
    event.preventDefault();
    activateNode(event.currentTarget.getAttribute('data-node-id'));
  }
</script>

<svg
  id="mvc_tree"
  xmlns="http://www.w3.org/2000/svg"
  version="1.1"
  width={svgenv.viewBoxW}
  height={svgenv.viewBoxH}
  viewBox={svgenv.viewBox}
  preserveAspectRatio="xMinYMin"
  aria-label="MVC family tree diagram"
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
      class={['line line-dashed', ...binding.classNames]}
    ></path>
  {/each}

  {#each data.dpatterns as node (node.id)}
    <g
      class={groupClass(node.id)}
      data-node-id={node.id}
      tabindex="0"
      role="link"
      aria-label={node.name + ', ' + node.year + (lastViewedId === node.id ? ', Last viewed' : '')}
      onclick={onNodeClick}
      onkeydown={onNodeKey}
    >
      <rect class="node_design" x={node.x_padded} y={node.y_padded} ry="7" rx="7" r="7" height={node.height} width={node.width}></rect>
      <text class="node_txt" x={node.cx} y={node.y_padded}><tspan dy="16.8">{node.name}</tspan><tspan x={node.cx} dy="16.8">{node.year}</tspan><tspan x={node.cx} dy="16.8" class="node_txt_auth">{node.author}</tspan></text>
    </g>
    {#if lastViewedId === node.id}
      <rect class="last-viewed-bg" x={node.cx - 50} y={node.y_padded - 10} width="100" height="18"></rect>
      <text class="last-viewed-label" x={node.cx} y={node.y_padded + 4}>Last viewed</text>
    {/if}
  {/each}

  {#each technologyGroups as group, index}
    <g
      class={groupClass(group.node.id, group.classNameTech)}
      data-node-id={group.node.id}
      tabindex="0"
      role="link"
      aria-label={group.node.name + ', ' + group.node.year + (lastViewedId === group.node.id ? ', Last viewed' : '')}
      onclick={onNodeClick}
      onkeydown={onNodeKey}
    >
      <ellipse class="node_tech" cx={group.node.cx} cy={group.node.cy} rx={group.node.rx} ry={group.node.ry}></ellipse>
      <text class="node_txt" x={group.node.cx} y={group.node.y_padded}><tspan dy="32">{group.node.name}</tspan><tspan x={group.node.cx} dy="16.8">{group.node.year}</tspan></text>
    </g>
    {#if lastViewedId === group.node.id && isFirstTechnologyGroup(index)}
      <rect class="last-viewed-bg" x={group.node.cx - 50} y={group.node.y_padded - 10} width="100" height="18"></rect>
      <text class="last-viewed-label" x={group.node.cx} y={group.node.y_padded + 4}>Last viewed</text>
    {/if}
  {/each}
</svg>
