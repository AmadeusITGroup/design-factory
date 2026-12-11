import { httpResource } from '@angular/common/http';
import { Component, computed, debounced, inject, input, linkedSignal, numberAttribute } from '@angular/core';
import { DfPaginationRouted } from '@design-factory/angular/pagination';
import { DfAlert } from '@design-factory/angular/alert';
import {
  DfProgressIndicatorContentPosition,
  DfProgressIndicatorContentSpinner,
  DfProgressIndicatorDirective
} from '@design-factory/design-factory/progressindicator';
import { Router } from '@angular/router';

const PAGE_SIZE = 8;

interface User {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
}

interface UserResponse {
  users: User[];
  total: number;
}

@Component({
  selector: 'df-demo-pagination-routed',
  templateUrl: './pagination-routed.html',
  imports: [
    DfPaginationRouted,
    DfAlert,
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    DfProgressIndicatorDirective
  ]
})
export class DfDemoPaginationRouted {
  readonly page = input(1, { transform: (value: unknown) => numberAttribute(value, 1) });
  readonly pageSize = PAGE_SIZE;

  private readonly router = inject(Router);

  readonly url = computed(() => this.router.lastSuccessfulNavigation()?.finalUrl?.toString() ?? '');

  readonly progressIndicatorConfig = {
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    content: new DfProgressIndicatorContentSpinner(),
    options: {
      backdrop: true,
      // eslint-disable-next-line @typescript-eslint/no-deprecated
      position: DfProgressIndicatorContentPosition.CENTERED
    }
  };

  readonly userResource = httpResource<UserResponse>(
    () => `https://dummyjson.com/users?limit=${PAGE_SIZE}&skip=${(this.page() - 1) * PAGE_SIZE}`,
    {
      parse: (value) => {
        const data = value as UserResponse;
        if (
          !Array.isArray(data?.users) ||
          typeof data.total !== 'number' ||
          !Number.isFinite(data.total) ||
          data.total < 0
        ) {
          throw new Error('Invalid user directory response');
        }
        return data;
      }
    }
  );
  readonly data = linkedSignal<UserResponse | undefined, UserResponse | undefined>({
    source: () => (this.userResource.hasValue() ? this.userResource.value() : undefined),
    computation: (value, previous) => value ?? previous?.value
  });

  readonly pageRoute = (page: number) => ({
    url: [],
    queryParams: { page }
  });

  readonly debouncedLoading = debounced(this.userResource.isLoading, 200);
  readonly showLoading = computed(() => this.debouncedLoading.value() && this.userResource.isLoading());
}
