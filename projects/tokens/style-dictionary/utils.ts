import type { TransformedToken } from 'style-dictionary/types';

export const EOL = '\n';

export type Tier3Key = keyof typeof tier3ScopingMap;
export const tier3ScopingMap = {
  //needing .btn-close because the alert uses it// TODO: remove when wrapping alert
  //needing .ng-arrow-wrapper because of select component // TODO remove when wrapping select
  button: `.btn,${EOL}  .df-btn,${EOL}  .btn-close,${EOL}  .ng-arrow-wrapper,${EOL}  .df-topnav-drawer-button`,
  badge: `.badge,${EOL}  .df-badge,${EOL}  .df-tag,${EOL}  .df-tag-button`,
  footer: '.df-app-footer',
  navbar: '.navbar',
  topnav: '.df-topnav',
  link: `a,${EOL}  .df-app-footer,${EOL}  button.df-collapse,${EOL}  .breadcrumb` //collapse is a button styled as a link
}; //needed also for breadcrumbs because we use a link token

export const splitTokens = (
  allTokens: TransformedToken[]
): { rootTokens: TransformedToken[]; groupedT3: Record<Tier3Key, TransformedToken[]> } => {
  const rootTokens: TransformedToken[] = [];
  const tier3Tokens: TransformedToken[] = [];

  // divide tokens in tier 3 and root tokens (all the remaining)
  allTokens.forEach((token) => {
    if (token.path[1] && Object.keys(tier3ScopingMap).includes(token.path[1])) {
      tier3Tokens.push(token);
    } else {
      rootTokens.push(token);
    }
  });

  //grouping tokens into on object having as key the tier3 key and value the array of tokens
  const groupedT3 = tier3Tokens.reduce(
    (acc, token) => {
      const key = token.path[1] as Tier3Key;
      if (acc[key]) {
        acc[key].push(token);
      } else {
        acc[key] = [token];
      }
      return acc;
    },
    {} as Record<Tier3Key, TransformedToken[]>
  );

  return { rootTokens, groupedT3 };
};
