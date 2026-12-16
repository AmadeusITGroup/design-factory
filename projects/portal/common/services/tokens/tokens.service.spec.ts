import { TokensService } from './tokens.service';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { signal } from '@angular/core';

const tier0 = {
  color: {
    blue: { $value: '#0000ff', $type: 'color' },
    red: { $value: '#ff0000', $type: 'color' }
  }
};

const tier1 = {
  theme: {
    primary: { $value: '#0000ff', $type: 'color' },
    secondary: { $value: '#ff0000', $type: 'color' }
  }
};

const tier2 = {
  color: {
    primary: {
      background: { $value: '{theme.primary}', $type: 'color' },
      foreground: { $value: '#ffffff', $type: 'color' }
    },
    secondary: {
      background: { $value: '{theme.secondary}', $type: 'color' },
      foreground: { $value: '#000000', $type: 'color' }
    }
  }
};

const tier3 = {
  df: {
    button: {
      primaryDark: {
        background: { $value: '{color.primary.background}', $type: 'color' }
      },
      blueNavy: {
        background: { $value: '{df.button.primaryDark.background}', $type: 'color' }
      },
      secondary: {
        background: { $value: '{theme.secondary}', $type: 'color' }
      }
    }
  }
};

const tierFull = {
  color: {
    ...tier0.color,
    ...tier2.color
  },
  ...tier1,
  ...tier3
};

describe('TokensService', () => {
  let service: TokensService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [TokensService] });
    service = TestBed.inject(TokensService);
    vi.spyOn(service as unknown as { getTokens: (typeof service)['getTokens'] }, 'getTokens').mockImplementation(
      (tier: undefined | 0 | 1 | 2 | 3) => {
        switch (tier) {
          case undefined: {
            return signal(tierFull as any);
          }
          case 0: {
            return signal(tier0 as any);
          }
          case 1: {
            return signal(tier1);
          }
          case 2: {
            return signal(tier2);
          }
          case 3: {
            return signal(tier3);
          }
          //Just for sonar
          default: {
            return signal(tier0);
          }
        }
      }
    );
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getTokenValue', () => {
    it('should retrieve token from tier 0', () => {
      const resultDefined = service.getTokenValue('color/blue', 0)();
      expect(resultDefined).toBeDefined();
      expect(resultDefined.$value).toBe('#0000ff');
      expect(resultDefined.$type).toBe('color');

      const resultNotFound = service.getTokenValue('non/existent/path', 0)();
      expect(resultNotFound).toBeDefined();
      expect(resultNotFound.$value).toBe('');
      expect(resultNotFound.$value).toBe('');
    });

    it('should retrieve token from tier 1', () => {
      const resultDefined = service.getTokenValue('theme/primary', 1)();
      expect(resultDefined).toBeDefined();
      expect(resultDefined.$value).toBe('#0000ff');
      expect(resultDefined.$type).toBe('color');
      const resultNotDefined = service.getTokenValue('non/existent/path', 1)();
      expect(resultNotDefined).toBeDefined();
      expect(resultNotDefined.$value).toBe('');
      expect(resultNotDefined.$type).toBe('');
    });

    it('should retrieve token from tier 2 and resolve reference to tier 1', () => {
      const result = service.getTokenValue('color/primary/background', 2)();
      expect(result).toBeDefined();
      expect(result.$value).toBe('#0000ff');
      expect(result.$type).toBe('color');
      const resultNotFound = service.getTokenValue('non/existent/path', 2)();
      expect(resultNotFound).toBeDefined();
      expect(resultNotFound.$value).toBe('');
      expect(resultNotFound.$type).toBe('');
    });

    it('should retrieve token from tier 3 and resolve reference to tier 2', () => {
      const result1 = service.getTokenValue('df/button/primaryDark/background', 3)();
      const result2 = service.getTokenValue('df/button/blueNavy/background', 3)();
      const result3 = service.getTokenValue('df/button/secondary/background', 3)();
      expect(result1).toBeDefined();
      expect(result2).toBeDefined();
      expect(result3).toBeDefined();
      expect(result1.$value).toBe('#0000ff');
      expect(result2.$value).toBe('#0000ff');
      expect(result3.$value).toBe('#ff0000');
      expect(result1.$type).toBe('color');
      expect(result2.$type).toBe('color');
      expect(result3.$type).toBe('color');
      const resultNotFound = service.getTokenValue('non/existent/path', 3)();
      expect(resultNotFound).toBeDefined();
      expect(resultNotFound.$value).toBe('');
      expect(resultNotFound.$type).toBe('');
    });
  });

  describe('getTokenValueForTheme', () => {
    it('resolves tier 2 references against an explicit theme', () => {
      expect(service.getTokenValueForTheme('df/color/dataVisualization/categorical/default/sky', 'light').$value).toBe(
        '#104ea4'
      );
      expect(service.getTokenValueForTheme('df/color/dataVisualization/categorical/default/sky', 'dark').$value).toBe(
        '#61a2ff'
      );
      expect(service.getTokenValueForTheme('missing/path', 'light')).toEqual({ $value: '', $type: '' });
    });
  });

  describe('getTokensGroupedByDepth', () => {
    it('should group tier 2 tokens by depth', () => {
      const result = service.getTokensGroupedByDepth(2, 'color', 1)();
      const expectedResult = {
        primary: [
          {
            path: 'color/primary/background',
            searchPath: 'color/primary/background',
            type: 'color',
            value: '#0000ff'
          },
          {
            path: 'color/primary/foreground',
            searchPath: 'color/primary/foreground',
            type: 'color',
            value: '#ffffff'
          }
        ],
        secondary: [
          {
            path: 'color/secondary/background',
            searchPath: 'color/secondary/background',
            type: 'color',
            value: '#ff0000'
          },
          {
            path: 'color/secondary/foreground',
            searchPath: 'color/secondary/foreground',
            type: 'color',
            value: '#000000'
          }
        ]
      };
      expect(result).toStrictEqual(expectedResult);
    });

    it('should group tier 2 tokens by depth excluding backgrounds tokens', () => {
      const result = service.getTokensGroupedByDepth(2, 'color', 1, 'background')();
      const expectedResult = {
        primary: [
          {
            path: 'color/primary/foreground',
            searchPath: 'color/primary/foreground',
            type: 'color',
            value: '#ffffff'
          }
        ],
        secondary: [
          {
            path: 'color/secondary/foreground',
            searchPath: 'color/secondary/foreground',
            type: 'color',
            value: '#000000'
          }
        ]
      };
      expect(result).toStrictEqual(expectedResult);
    });
  });

  describe('getTier2ColorTokensGrouped', () => {
    it('should group tier 2 tokens by keys', () => {
      const result = service.getTier2ColorTokensGrouped('', ['background', 'foreground'])();
      const expectedResult = {
        background: [
          {
            path: 'color/primary/background',
            searchPath: 'color/primary/background',
            type: 'color',
            value: '#0000ff'
          },
          {
            path: 'color/secondary/background',
            searchPath: 'color/secondary/background',
            type: 'color',
            value: '#ff0000'
          }
        ],
        foreground: [
          {
            path: 'color/primary/foreground',
            searchPath: 'color/primary/foreground',
            type: 'color',
            value: '#ffffff'
          },
          {
            path: 'color/secondary/foreground',
            searchPath: 'color/secondary/foreground',
            type: 'color',
            value: '#000000'
          }
        ]
      };
      expect(result).toStrictEqual(expectedResult);
    });
  });

  describe('getTier3ButtonTokensGrouped', () => {
    it('should group tokens tier 3 by depth', () => {
      const result = service.getTier3ButtonTokensGrouped()();
      const expectedResult = [
        [
          'primaryDark',
          [
            [
              'background',
              [
                {
                  path: 'df/button/primaryDark/background',
                  searchPath: 'df/button/primarydark/background',
                  type: 'color',
                  value: '#0000ff'
                }
              ]
            ]
          ]
        ],
        [
          'blueNavy',
          [
            [
              'background',
              [
                {
                  path: 'df/button/blueNavy/background',
                  searchPath: 'df/button/bluenavy/background',
                  type: 'color',
                  value: '#0000ff'
                }
              ]
            ]
          ]
        ],
        [
          'secondary',
          [
            [
              'background',
              [
                {
                  path: 'df/button/secondary/background',
                  searchPath: 'df/button/secondary/background',
                  type: 'color',
                  value: '#ff0000'
                }
              ]
            ]
          ]
        ]
      ];

      expect(result).toStrictEqual(expectedResult);
    });
  });
});
