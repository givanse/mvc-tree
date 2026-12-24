import { useState } from 'react';
import { articleHtmlFor } from '../lib/articles.js';

function DefinitionItems({ definitions }) {
  return (definitions || []).map(function(definition, index) {
    return <li key={index} className="list-group-item"><b>{definition.term}</b>: {definition.text}</li>;
  });
}

function CompareSelect({ compareOptions, value, onChange }) {
  return (
    <select
      className="form-control c-select"
      value={value}
      onChange={function(event) {
        onChange(event.target.value);
      }}
    >
      <option value="" hidden>compare to:</option>
      {compareOptions.map(function(pattern) {
        return <option key={pattern.id} value={pattern.id}>{pattern.name}</option>;
      })}
    </select>
  );
}

export default function ArticlePanel({ node, dpatterns }) {
  const [selectedCompareId, setSelectedCompareId] = useState('');

  const compareOptions = dpatterns.filter(function(pattern) {
    return pattern.id !== node.id && pattern.definitions && pattern.definitions.length;
  }).sort(function(a, b) {
    if (a.name < b.name) {
      return -1;
    }
    if (a.name > b.name) {
      return 1;
    }
    return 0;
  });

  const comparedPattern = compareOptions.find(function(pattern) {
    return pattern.id === selectedCompareId;
  });

  const compareSelect = <CompareSelect compareOptions={compareOptions} value={selectedCompareId} onChange={setSelectedCompareId} />;

  return (
    <div id={node.id} className="row text_box_info" itemScope itemType="http://schema.org/WebPageElement">
      <div className={'panel ' + (node.author ? 'panel-primary' : 'panel-info')}>
        <div className="panel-heading">
          <h3 className="panel-title" itemProp="headline">{node.year} {node.name}</h3>
          <div className="pull-right button_top">
            <a href="#top" aria-label="Back to top">
              <span className="glyphicon glyphicon-triangle-top" aria-hidden="true"></span>
            </a>
          </div>
        </div>
        <div className="panel-body">
          <div itemProp="text" dangerouslySetInnerHTML={{ __html: articleHtmlFor(node) }}></div>
          {node.definitions && node.definitions.length ? (
            <div itemScope itemType="http://schema.org/Table">
              <h4 className="bg-info text-info">Pattern Elements</h4>
              <div>
                <div className="col-xs-12 col-md-6"></div>
                <div className="hidden-sm col-md-6">{compareSelect}</div>
              </div>
              <div className="col-xs-12 col-md-6">
                <ul className="list-group"><DefinitionItems definitions={node.definitions} /></ul>
              </div>
              <div className="col-md-6">
                <div className="visible-sm-block">{compareSelect}</div>
                <ul className="list-group compare_to"><DefinitionItems definitions={comparedPattern && comparedPattern.definitions} /></ul>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
