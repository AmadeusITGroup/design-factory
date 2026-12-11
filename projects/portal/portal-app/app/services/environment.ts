import { isDevMode } from '@angular/core';
import { VERSION } from '../../version';

function getEnvironment(): 'dev' | 'pr' | 'staging' | 'production' {
  if (isDevMode()) {
    return 'dev';
  }

  if (VERSION.includes('-PR.')) {
    return 'pr';
  }

  if (VERSION === '0.0.0-SNAPSHOT') {
    return 'staging';
  }

  return 'production';
}

const ENVIRONMENT = getEnvironment();

export const isProduction = () => ENVIRONMENT === 'production';
export const isStaging = () => ENVIRONMENT === 'staging';
