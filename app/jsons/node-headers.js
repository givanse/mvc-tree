export default {
  data: [
    {
      type: 'node-header',
      id: '0',
      attributes: {
        title: 'Classic MVC',
        row: '0'
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'classic-mvc'}
        }
      }
    },
    {
      type: 'node-header',
      id: '7',
      attributes: {
        title: 'Model-View',
        row: '0'
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'model-view'}
        }
      }
    },
    {
      type: 'node-header',
      id: '1',
      attributes: {
        title: 'Presentation Model / MVVM',
        row: '0'
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'pm-mvvm'}
        }
      }
    },
    {
      type: 'node-header',
      id: '2',
      attributes: {
        title: 'MVP / Mediator',
        row: '0'
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'mvp'}
        }
      }
    },
    {
      type: 'node-header',
      id: '5',
      attributes: {
        title: 'Related Advances',
        row: '0'
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'related-advances'}
        }
      }
    },
    {
      type: 'node-header',
      id: '6',
      attributes: {
        title: 'Server MVC',
        row: '0'
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'server-mvc'}
        }
      }
    }
  ]
};
