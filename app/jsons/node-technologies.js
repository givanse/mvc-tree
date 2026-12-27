export default {
  data: [ 
    {
      type: 'node-technology',
      id: 'interface-builder',
      attributes: {
        name: 'Interface Builder',
        year: '1986',
        row: 3,
        classNames: ['tech_hist']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'related-advances'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'hypercard',
      attributes: {
        name: 'HyperCard',
        year: '1987',
        row: 4,
        classNames: ['tech_hist']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'related-advances'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'action',
      attributes: {
        name: 'Action!',
        year: '1988',
        row: 6,
        classNames: ['tech_hist']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'related-advances'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'nextstep',
      attributes: {
        name: 'NeXTstep',
        year: '1988',
        row: 7,
        classNames: ['tech_sig']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'classic-mvc'}
        },
        related: {
          data: [{'id': 'www', 'type': 'node-technology'},
                 {'id': 'interface-builder', 'type': 'node-technology'}] 
        }
      }
    },
    {
      type: 'node-technology',
      id: 'www',
      attributes: {
        name: 'WorldWideWeb',
        year: '1990',
        row: 8,
        classNames: ['tech_hist']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'related-advances'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'dolphin',
      attributes: {
        name: 'Dolphin',
        year: '1996',
        row: 13,
        classNames: ['tech_smalltalk']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'mvp'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'msaccess',
      attributes: {
        name: 'MS-Access',
        year: '1995',
        row: 12,
        classNames: ['tech_ms']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'related-advances'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'javabeans',
      attributes: {
        name: 'JavaBeans',
        year: '1996',
        row: 13,
        classNames: ['tech_hist']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'related-advances'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'swing',
      attributes: {
        name: 'SWING',
        year: '1998',
        row: 14,
        classNames: ['tech_sig', 'tech_java']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'model-view'}
        },
        related: {
          data: [{'id': 'javabeans', 'type': 'node-technology'}]
        }
      }
    },
    {
      type: 'node-technology',
      id: 'struts',
      attributes: {
        name: 'Struts',
        year: '2000',
        row: 15,
        classNames: ['tech_sig', 'tech_java']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'server-mvc'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'drupal',
      attributes: {
        name: 'Drupal',
        year: '2001',
        row: 16,
        classNames: ['tech_php']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'related-advances'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'jsf',
      attributes: {
        name: 'JSF',
        year: '2004',
        row: 18,
        classNames: ['tech_java']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'server-mvc'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'rails',
      attributes: {
        name: 'Rails',
        year: '2004',
        row: 19,
        classNames: ['tech_sig', 'tech_ruby']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'server-mvc'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'cakephp',
      attributes: {
        name: 'Cake PHP',
        year: '2005',
        row: 20,
        classNames: ['tech_php']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'server-mvc'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'django',
      attributes: {
        name: 'DJango',
        year: '2005',
        row: 21,
        classNames: ['tech_python']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'server-mvc'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'qt',
      attributes: {
        name: 'Qt 4',
        year: '2005',
        row: 21,
        classNames: ['tech_sig']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'model-view'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'zend',
      attributes: {
        name: 'Zend',
        year: '2006',
        row: 22,
        classNames: ['tech_php']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'server-mvc'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'wpf',
      attributes: {
        name: 'WPF',
        year: '2006',
        row: 22,
        classNames: ['tech_ms']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'pm-mvvm'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'silverlight',
      attributes: {
        name: 'Silverlight',
        year: '2007',
        row: 23,
        classNames: ['tech_ms']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'pm-mvvm'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'sproutcore',
      attributes: {
        name: 'Sproutcore',
        year: '2007',
        row: 23,
        classNames: ['tech_sig', 'tech_js']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'classic-mvc'}
        },
        related: {
          data: [{'id': 'ember', 'type': 'node-technology'}] 
        }
      }
    },
    {
      type: 'node-technology',
      id: 'aspnet',
      attributes: {
        name: 'APS.NET MVC',
        year: '2008',
        row: 24,
        classNames: ['tech_ms']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'server-mvc'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'angular',
      attributes: {
        name: 'Angular.js',
        year: '2009',
        row: 25,
        classNames: ['tech_js']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'pm-mvvm'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'backbone',
      attributes: {
        name: 'Backbone',
        year: '2010',
        row: 26,
        classNames: ['tech_js']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'model-view'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'knockout',
      attributes: {
        name: 'Knockout.js',
        year: '2010',
        row: 26,
        classNames: ['tech_js']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'pm-mvvm'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'ember',
      attributes: {
        name: 'Ember.js',
        year: '2011',
        row: 27,
        classNames: ['tech_js']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'pm-mvvm'}
        },
        related: {
          data: [{'id': 'ember-2', 'type': 'node-technology'}]
        }
      }
    },
    {
      type: 'node-technology',
      id: 'react',
      attributes: {
        name: 'React',
        year: '2013',
        row: 29,
        classNames: ['tech_js']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'related-advances'}
        },
        related: {
          data: [{'id': 'mvw', 'type': 'node-dpattern'}]
        }
      }
    },
    {
      type: 'node-technology',
      id: 'ember-2',
      attributes: {
        name: 'Ember 2.0',
        year: '2015',
        row: 32,
        classNames: ['tech_js']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'pm-mvvm'}
        }
      }
    },
    {
      type: 'node-technology',
      id: 'umg',
      attributes: {
        name: 'UMG',
        year: '2014',
        row: 31,
        classNames: ['tech_sig']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'model-view'}
        },
        related: {
          data: [{'id': 'document-view', 'type': 'node-dpattern'}]
        }
      }
    },
    {
      type: 'node-technology',
      id: 'unity-ui',
      attributes: {
        name: 'Unity UI',
        year: '2014',
        row: 30,
        classNames: ['tech_sig']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'mvp'}
        },
        related: {
          data: [{'id': 'mvp', 'type': 'node-dpattern'},
                 {'id': 'mva', 'type': 'node-dpattern'},
                 {'id': 'ui-toolkit', 'type': 'node-technology'}]
        }
      }
    },
    {
      type: 'node-technology',
      id: 'ui-toolkit',
      attributes: {
        name: 'UI Toolkit',
        year: '2024',
        row: 33,
        classNames: ['tech_sig']
      },
      relationships: {
        column: {
          data: {type: 'column', id: 'pm-mvvm'}
        },
        related: {
          data: [{'id': 'mvvm', 'type': 'node-dpattern'},
                 {'id': 'data_binding', 'type': 'node-dpattern'}]
        }
      }
    }
  ]
};
