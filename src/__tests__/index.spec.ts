import { describe, expect, it } from 'rstack/test';

import { EditorState } from '@codemirror/state';
import { tags } from '@lezer/highlight';

import {
  carbonDark,
  carbonLight,
  carbonVariables,
  createCarbonVariablesTheme,
  createHighlightStyle,
  darkPalette,
  lightPalette
} from '@/index';

describe('palettes', () => {
  it('define the same token keys for light and dark mode', () => {
    expect(Object.keys(lightPalette).toSorted()).toEqual(Object.keys(darkPalette).toSorted());
  });

  it('use Carbon White / Gray 100 backgrounds as fallbacks', () => {
    expect(lightPalette.background).toBe('#ffffff');
    expect(darkPalette.background).toBe('#161616');
  });
});

describe('themes', () => {
  it.each([
    ['light', carbonLight],
    ['dark', carbonDark],
    ['variables', carbonVariables],
    ['variables (dark)', createCarbonVariablesTheme(true)]
  ])('%s theme can be loaded into an editor state', (_, theme) => {
    expect(() => EditorState.create({ extensions: theme })).not.toThrow();
  });
});

describe('CSS custom property names', () => {
  it.each([
    [tags.name, '--cds-syntax-name'],
    [tags.variableName, '--cds-syntax-variable-name'],
    [tags.heading1, '--cds-syntax-heading-1']
  ])('converts the palette key of %s to %s', (tag, variable) => {
    const spec = createHighlightStyle().specs.find(item => item.tag === tag);
    expect(spec?.color).toBe(`var(${variable})`);
  });
});
