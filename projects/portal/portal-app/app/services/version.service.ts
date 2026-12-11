import { computed, inject, Service } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { VERSION } from '../../version';
import { NAVIGATION } from './navigation.service';
import { isProduction } from './environment';

interface FetchedVersion {
  text: string;
  url: string;
  latest?: boolean;
}

export interface DfVersion {
  text: string;
  href: string;
  active: boolean;
  latest?: boolean;
}

function getMajorVersion(version?: string): number {
  if (version == null) {
    return 0;
  }
  const majorVersion = parseInt(version.split('.')[0], 10);
  return Number.isNaN(majorVersion) ? 0 : majorVersion;
}

function getFullUrlForVersion(version: FetchedVersion, targetUrl: string): string {
  const majorVersion = getMajorVersion(version.text);
  return majorVersion >= 19 ? `${version.url.slice(0, -1)}${targetUrl}` : `${version.url}#${targetUrl}`;
}

/**
 * Service to manage demo application versions
 */
@Service()
export class DemoVersionService {
  readonly #navigation = inject(NAVIGATION);

  readonly #versionsResource = httpResource<FetchedVersion[]>(() =>
    isProduction() ? '../../assets/versions.json' : undefined
  );
  readonly #fetchedVersions = computed(() => (this.#versionsResource.hasValue() ? this.#versionsResource.value() : []));
  readonly #latestMajor = computed(() => getMajorVersion(this.#fetchedVersions().find((v) => v.latest)?.text));

  /**
   * Whether the current version is deprecated
   */
  readonly isCurrentVersionDeprecated = computed(() => {
    const currentMajor = getMajorVersion(VERSION);
    const latestMajor = this.#latestMajor();

    return isProduction() && currentMajor + 2 < latestMajor;
  });

  /**
   * Whether to display version selector
   */
  readonly displayVersions = computed(() => isProduction());

  /**
   * List of available versions with URLs
   */
  readonly versions = computed<DfVersion[]>(() => {
    const { url } = this.#navigation();
    const fetchedVersions = this.#fetchedVersions();

    return fetchedVersions.map((version) => ({
      text: version.text,
      latest: version.latest,
      href: getFullUrlForVersion(version, url),
      active: version.text.startsWith(VERSION.split('.')[0])
    }));
  });
}
