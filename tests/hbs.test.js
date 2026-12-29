import { describe, expect, it } from 'vitest';
import { hbsToHtml } from '../src/lib/hbs.js';

describe('hbsToHtml', function() {
  it('converts a single-line link-to-blank helper', function() {
    var html = hbsToHtml(
      "{{link-to-blank 'Models-Views-Controllers' 'papers/Models-Views-Controllers.pdf'}}"
    );
    expect(html).toContain('href="papers/Models-Views-Controllers.pdf"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('Models-Views-Controllers');
    expect(html).toContain('glyphicon-new-window');
    expect(html).toContain('opens in new tab');
  });

  it('converts a multiline helper and escaped quotes', function() {
    var html = hbsToHtml(
      "{{link-to-blank 'A note on Dynabook requirements'\n" +
      "                'papers/A_note_on_Dynabook_requirements.pdf'}}\n" +
      "{{link-to-blank 'Interface Builder\\'s Alternative Lisp timeline' 'http://example.com/'}}"
    );
    expect(html).toContain('papers/A_note_on_Dynabook_requirements.pdf');
    expect(html).toContain("Interface Builder's Alternative Lisp timeline");
  });

  it('loads Ember 2.0 and React encyclopedia articles', async function() {
    var articles = await import('../src/lib/articles.js');
    var ember2 = articles.articleHtmlFor({ id: 'ember-2', kind: 'technology' });
    var react = articles.articleHtmlFor({ id: 'react', kind: 'technology' });

    expect(ember2).toContain('Road to Ember 2.0 RFC');
    expect(ember2).toContain(
      'https://github.com/emberjs/rfcs/blob/master/text/0015-the-road-to-ember-2-0.md#onward'
    );
    expect(react).toContain('open sourced by Facebook in 2013');
    expect(react).toContain('virtual DOM');

    var uiToolkit = articles.articleHtmlFor({ id: 'ui-toolkit', kind: 'technology' });
    expect(uiToolkit).toContain('Unity 6');
    expect(uiToolkit).toContain('href="#mvvm"');

    var umg = articles.articleHtmlFor({ id: 'umg', kind: 'technology' });
    expect(umg).toContain('Unreal Engine 4.5');
    expect(umg).toContain('href="#document-view"');

    var uikit = articles.articleHtmlFor({ id: 'uikit', kind: 'technology' });
    var mva = articles.articleHtmlFor({ id: 'mva', kind: 'dpattern' });
    expect(uikit).toContain('iPhone SDK');
    expect(uikit).toContain('href="#mva"');
    expect(uikit).toContain('Massive View Controller');
    expect(uikit).toContain('SwiftUI');
    expect(uikit).toContain('href="#swiftui"');
    expect(mva).toContain('href="#uikit"');

    var swiftui = articles.articleHtmlFor({ id: 'swiftui', kind: 'technology' });
    expect(swiftui).toContain('WWDC in June 2019');
    expect(swiftui).toContain('view controllers traditionally do');
    expect(swiftui).toContain('href="#uikit"');

    var burbeck = articles.articleHtmlFor({ id: 'mvc-burbeck', kind: 'dpattern' });
    var hmvc = articles.articleHtmlFor({ id: 'hmvc', kind: 'dpattern' });
    var mvc2003 = articles.articleHtmlFor({ id: 'mvc-2003', kind: 'dpattern' });
    expect(burbeck).toContain('Steve Burbeck');
    expect(burbeck).toContain('papers/Applications_Programming_in_Smalltalk-80_How_to_use_Model-View-Controller_MVC.pdf');
    expect(hmvc).toContain('JavaWorld');
    expect(hmvc).toContain('href="#pac"');
    expect(hmvc).toContain('Kohana, CodeIgniter, FuelPHP');
    expect(mvc2003).toContain('Its Past and Present');
    expect(mvc2003).toContain('papers/The_Model-View-Controller_MVC_Its_Past_and_Present.pdf');
  });

  it('converts double-quoted helper text', function() {
    var html = hbsToHtml(
      '{{link-to-blank "Ian\'s Dolphin Smalltalk Pages" \'http://www.idb.me.uk/idb/about.html\'}}'
    );
    expect(html).toContain("Ian's Dolphin Smalltalk Pages");
  });
});
