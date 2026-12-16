import { computed, inject, Service, signal, Signal } from '@angular/core';
import tier0 from '@design-factory/tokens/figma/t0.json';
import tier1 from '@design-factory/tokens/figma/t1.json';
import tier2Light from '@design-factory/tokens/figma/t2-light.json';
import tier2Dark from '@design-factory/tokens/figma/t2-dark.json';
import tier3 from '@design-factory/tokens/figma/t3.json';
import { DfThemeService } from '@design-factory/angular/theme';

export type TokenValueType = {
  $value: string;
  $type: string;
};

export type Token = {
  path: string;
  value: string;
  type: string;
  searchPath: string;
};

export type TierNumber = 0 | 1 | 2 | 3;

const tokensLight = {
  df: {
    ...tier0.df,
    ...tier1.df,
    ...tier2Light.df,
    ...tier3.df
  }
};

const tokensDark = {
  df: {
    ...tier0.df,
    ...tier1.df,
    ...tier2Dark.df,
    ...tier3.df
  }
};

@Service()
export class TokensService {
  private readonly themeService = inject(DfThemeService);

  /**
   * Get the value of a token by its path and tier
   * @param path The path to the token as a string with token fields separated by a slash '/' (e.g. 'color/blue')
   * @param tier The tier of the token (0, 1, 2, 3)
   * @returns The value of the token as {@link TokenValueType} or an object of same type with empty string as `$value` and `$type`.
   * */
  getTokenValue(path: string, tier?: TierNumber): Signal<TokenValueType> {
    switch (tier) {
      case undefined:
        return computed(() => {
          let token: TokenValueType;
          try {
            token = this.traversePath(this.getTokens()(), path) as TokenValueType;
          } catch {
            token = { $value: '', $type: '' };
          }
          return token.$value ? token : this.getTokenValue(this.convertValueToPath(token.$value))();
        });
      case 0:
      case 1: {
        return computed(() => {
          let token: TokenValueType;
          try {
            token = this.traversePath(this.getTokens(tier)(), path) as TokenValueType;
          } catch {
            token = { $value: '', $type: '' };
          }
          return token;
        });
      }
      case 2: {
        return computed(() => {
          let token: TokenValueType;
          try {
            token = this.traversePath(this.getTokens(tier)(), path) as TokenValueType;
          } catch {
            token = { $value: '', $type: '' };
          }
          return this.getTokenValue(this.convertValueToPath(token.$value), 1)();
        });
      }
      case 3: {
        return computed(() => {
          const tokenJson = this.getTokens(tier)();
          let result: TokenValueType;
          try {
            result = this.traversePath(tokenJson, path) as TokenValueType;
          } catch {
            result = { $value: '', $type: '' };
          }

          // If it's not a reference (doesn't start with '{'), return it directly
          if (!result.$value.startsWith('{')) {
            return result;
          }
          // Convert the reference to a path
          const referencePath = this.convertValueToPath(result.$value);
          // Try reference in tier 3

          const resultSameTier = this.getTokenValue(referencePath, 3)();
          if (resultSameTier.$value === '') {
            //no self reference => check in tier 2
            const token = this.getTokenValue(referencePath, 2)();
            if (token.$value === '') {
              //no reference in tier 2, we try tier 1
              // we need it for the tier 3 buttons that doesn't use tier 2 (mirror case in buttons)
              return this.getTokenValue(referencePath, 1)();
            }
            return token;
          } else {
            return resultSameTier;
          }
        });
      }
      //Just for sonar
      default: {
        return signal({ $value: '', $type: '' });
      }
    }
  }

  getTokenValueForTheme(path: string, theme: 'light' | 'dark'): TokenValueType {
    const tokenJson = theme === 'dark' ? tokensDark : tokensLight;
    let token: TokenValueType;
    try {
      token = this.traversePath(tokenJson, path) as TokenValueType;
    } catch {
      return { $value: '', $type: '' };
    }
    if (!token?.$value) return { $value: '', $type: '' };
    return token.$value.startsWith('{')
      ? this.getTokenValueForTheme(this.convertValueToPath(token.$value), theme)
      : token;
  }

  /**
   * Get all tokens from a tier grouped by a specific depth. The depth indicates which key to use from the path.
   * If tha path is `color/primary/background`, the depth 0 will group by the first key, in this case `color`.
   * @param tier The tier of the tokens
   * @param filter The filter to apply on the token paths
   * @param depth The depth at which to group the tokens
   * @param exclude Optional string to exclude tokens that contain this string in their path
   *
   * @returns An object where the keys are the groups and the values are the tokens
   */
  getTokensGroupedByDepth(
    tier: 1 | 2 | 3,
    filter: string,
    depth: number,
    exclude?: string
  ): Signal<{
    [tokenName: string]: Token[];
  }> {
    return computed(() => {
      const tokens = this.getTokens(tier)();
      const filteredTokens = this.findAllTokenValuePaths(tokens).filter((token) => token.path.includes(filter));
      return this.groupByDepth(
        exclude ? filteredTokens.filter((t) => !t.path.includes(exclude)) : filteredTokens,
        depth
      )();
    });
  }

  /**
   * Get color tier 2 tokens grouped
   * @param status The status of the color (e.g. primary, secondary, etc.) used to filter the path
   * @param [gropingKeys=['foreground', 'background', 'border']]  The keys to use for grouping.
   */
  getTier2ColorTokensGrouped(
    status: string,
    gropingKeys = ['foreground', 'background', 'border']
  ): Signal<{
    [tokenName: string]: Token[];
  }> {
    return computed(() => {
      const tokens = this.getTokens(2)();
      return this.groupByKeys(
        this.findAllTokenValuePaths(tokens)
          .filter((token) => token.path.includes(`color/${status}`))
          .filter((token) => !token.path.startsWith('internal'))
          .map((token) => {
            return {
              ...token,
              value: token.value.startsWith('{')
                ? this.getTokenValue(this.convertValueToPath(token.value), 1)().$value
                : token.value
            };
          }),
        gropingKeys
      );
    });
  }

  /**
   * Get color tier 3 tokens grouped
   * Returns Buttons token that have a special structure. First getting all the buttons tokens and grouping them, it splits
   * the tokens into 2 variants, creating another level of nesting.
   */
  getTier3ButtonTokensGrouped(): Signal<[string, [string, Token[]][]][]> {
    return computed(() => {
      return Object.entries(this.getTokensGroupedByDepth(3, 'button', 2)()).map(([key, value]) => {
        return [key, Object.entries(this.groupByDepth(value, 3)())];
      });
    });
  }

  /**
   * Group tokens by keys: groups tokens having the key included in the path.
   * If the keys are ['key1', 'key2'], the function will return an object with keys 'key1' and 'key2' and for each key
   * there will be an {@link Token[]} where the tokens' path will include the corresponding key.
   * @param tokens array of tokens to group
   * @param keys keys to use for grouping
   */
  groupByKeys(tokens: Token[], keys: string[]): { [tokenName: string]: Token[] } {
    return tokens
      .map((token) => ({
        ...token,
        path: token.path.split('/')
      }))
      .reduce((groups: { [tokenName: string]: Token[] }, item) => {
        keys.forEach((key) => {
          if (item.path.includes(key)) {
            if (groups[key]) {
              groups[key].push({ ...item, path: item.path.join('/') });
            } else {
              groups[key] = [{ ...item, path: item.path.join('/') }];
            }
          }
        });
        return groups;
      }, {});
  }

  private getTokens(tier?: TierNumber) {
    switch (tier) {
      case undefined:
        return computed(() => {
          return this.themeService.applied() === 'dark' ? tokensDark : tokensLight;
        });
      case 0: {
        return signal(tier0);
      }
      case 1: {
        return signal(tier1);
      }
      case 2: {
        return computed(() => (this.themeService.applied() === 'dark' ? tier2Dark : tier2Light));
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

  /**
   * Group tokens by a specific depth. The depth indicates which key to use from the path.
   * Before doing so makes sure that the value is the final value. This method also check if the value is a reference and converts it.
   * @param tokens Tokens to group
   * @param depth The depth at which to group the tokens
   */
  private groupByDepth(tokens: Token[], depth: number): Signal<{ [tokenName: string]: Token[] }> {
    return computed(() => {
      return tokens
        .map((token) => {
          if (token.value.startsWith('{')) {
            //only tier 3 and tier 2 use references
            const path = this.convertValueToPath(token.value);
            const resT3 = this.getTokenValue(path, 3)();
            if (resT3.$value !== '') {
              return { ...token, value: resT3.$value };
            }
            const resT2 = this.getTokenValue(path, 2)();
            if (resT2.$value !== '') {
              return { ...token, value: resT2.$value };
            }
            // only for completion since only tier 3 and tier 2 use references
            const resT1 = this.getTokenValue(path, 1)();
            if (resT1.$value !== '') {
              return { ...token, value: resT1.$value };
            }
            // only for completion since only tier 3 and tier 2 use references
            return token;
          } else {
            return token;
          }
        })
        .map((token) => ({
          ...token,
          path: token.path.split('/')
        }))
        .reduce((groups: { [tokenName: string]: Token[] }, item) => {
          if (groups[item.path[depth]]) {
            groups[item.path[depth]].push({ ...item, path: item.path.join('/') });
          } else {
            groups[item.path[depth]] = [{ ...item, path: item.path.join('/') }];
          }
          return groups;
        }, {});
    });
  }

  /**
   * Traverse a nested object using a path. with `path='a/b/c'` will return `obj['a']['b']['c']`.
   * If the path is not found, an error is thrown.
   * @param obj The object to traverse
   * @param path The path to traverse
   * @returns The value at the end of the path
   */
  private traversePath<T>(obj: T, path: string): unknown {
    return path.split('/').reduce((acc, key) => {
      if (acc && typeof acc === 'object' && key in acc) {
        return (acc as Record<string, unknown>)[key];
      } else {
        throw new Error(`No token found with the path ${path}`);
      }
    }, obj as unknown);
  }

  /**
   * Finds all paths to TokenValueType objects in a nested object
   * @param obj The object to search
   * @param currentPath The current path being explored (used in recursion)
   * @returns Array of paths to all TokenValueType objects
   */
  private findAllTokenValuePaths(obj: any, currentPath = ''): Token[] {
    // Array to store all paths
    const paths: Token[] = [];

    // Base case: if obj is null or not an object, return empty array
    if (!obj || typeof obj !== 'object') {
      return paths;
    }

    // Check if current object is a TokenValueType
    if ('$value' in obj && '$type' in obj) {
      paths.push({
        path: currentPath,
        value: obj['$value'],
        type: obj['$type'],
        searchPath: currentPath.toLowerCase()
      });
      return paths;
    }

    // Recursive case: explore all properties of the object
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        // Build the new path - if it's the first key, don't add a slash
        const newPath = currentPath ? `${currentPath}/${key}` : key;

        // Recursively search this property and add any paths found
        const childPaths = this.findAllTokenValuePaths(obj[key], newPath);
        paths.push(...childPaths);
      }
    }

    return paths;
  }

  private convertValueToPath(value: string): string {
    return value.replace(/{/, '').replace(/}/, '').replace(/\./g, '/');
  }
}
