import { DfSearchService } from './search.service';
import { describe, expect, it } from 'vitest';

const ITEMS: string[] = ['cat', 'dog', 'duck', 'one', 'two', 'studio'];
const ITEMS_2: string[] = ['tinky winky', 'dipsy', 'laa-laa', 'po'];
const ITEMS_MATCHED: string[] = ['dog', 'duck', 'studio'];
const ITEMS_MATCHED_2: string[] = ['dipsy'];

describe('SearchPipe', () => {
  const service = new DfSearchService();

  it('should correctly return items matching term', () => {
    expect(service.search(ITEMS, 'd')).toEqual(ITEMS_MATCHED);
    // recompute cache when the initial set changes
    expect(service.search(ITEMS_2, 'd')).toEqual(ITEMS_MATCHED_2);
  });

  it('should correctly return all items when term is empty or whitespace', () => {
    expect(service.search(ITEMS, '   ')).toEqual(ITEMS);
    expect(service.search(ITEMS, '')).toEqual(ITEMS);
  });
});
