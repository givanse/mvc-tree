import { module, test } from 'qunit';
import { hbsToHtml } from 'mvc-tree/utils/article-html';
import { articleHtmlFor } from 'mvc-tree/utils/articles';

module('Unit | utils/article-html', function () {
  test('ports link-to-blank to a new-window anchor', function (assert) {
    let html = hbsToHtml(
      "{{link-to-blank 'Models-Views-Controllers' 'papers/Models-Views-Controllers.pdf'}}",
    );
    assert.true(html.includes('href="papers/Models-Views-Controllers.pdf"'));
    assert.true(html.includes('target="_blank"'));
    assert.true(html.includes('Models-Views-Controllers'));
  });

  test('loads TMVE article from app/templates', function (assert) {
    let html = articleHtmlFor({ id: 'tmve', kind: 'dpattern' });
    assert.true(html.includes('Thing-Model-View-Editor'));
    assert.true(html.includes('papers/Thing-Model-View-Editor.pdf'));
  });

  test('loads Ember 2.0 and React articles from app/templates', function (assert) {
    let ember2 = articleHtmlFor({ id: 'ember-2', kind: 'technology' });
    assert.true(ember2.includes('Road to Ember 2.0 RFC'));
    assert.true(
      ember2.includes(
        'https://github.com/emberjs/rfcs/blob/master/text/0015-the-road-to-ember-2-0.md#onward',
      ),
    );

    let react = articleHtmlFor({ id: 'react', kind: 'technology' });
    assert.true(react.includes('open sourced by Facebook in 2013'));
    assert.true(react.includes('virtual DOM'));

    let unityUi = articleHtmlFor({ id: 'unity-ui', kind: 'technology' });
    assert.true(unityUi.includes('Unity 4.6'));
    assert.true(unityUi.includes('href="#mvp"'));

    let uiToolkit = articleHtmlFor({ id: 'ui-toolkit', kind: 'technology' });
    assert.true(uiToolkit.includes('Unity 6'));
    assert.true(uiToolkit.includes('href="#mvvm"'));

    let umg = articleHtmlFor({ id: 'umg', kind: 'technology' });
    assert.true(umg.includes('Unreal Engine 4.5'));
    assert.true(umg.includes('href="#document-view"'));

    let burbeck = articleHtmlFor({ id: 'mvc-burbeck', kind: 'dpattern' });
    assert.true(burbeck.includes('Steve Burbeck'));
    assert.true(
      burbeck.includes(
        'papers/Applications_Programming_in_Smalltalk-80_How_to_use_Model-View-Controller_MVC.pdf',
      ),
    );

    let hmvc = articleHtmlFor({ id: 'hmvc', kind: 'dpattern' });
    assert.true(hmvc.includes('JavaWorld'));
    assert.true(hmvc.includes('href="#pac"'));
    assert.true(hmvc.includes('Kohana, CodeIgniter, FuelPHP'));

    let mvc2003 = articleHtmlFor({ id: 'mvc-2003', kind: 'dpattern' });
    assert.true(mvc2003.includes('Its Past and Present'));
    assert.true(
      mvc2003.includes(
        'papers/The_Model-View-Controller_MVC_Its_Past_and_Present.pdf',
      ),
    );
  });
});
