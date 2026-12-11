import { postSortRowsFn } from './tableaggrid-advanced';
import { IRowNode, PostSortRowsParams } from 'ag-grid-community';
import { describe, expect, it } from 'vitest';

describe('postSortRowsFn', () => {
  it('should reorder rows correctly', () => {
    const mockRowNodes: IRowNode[] = [
      { data: { id: '1', section: 'expandable', maker: 1 } } as IRowNode,
      { data: { id: '2', section: 'expanded', expandedfrom: '1', maker: 8 } } as IRowNode,
      { data: { id: '3', section: 'expandable', maker: 2 } } as IRowNode,
      { data: { id: '4', section: 'expanded', expandedfrom: '3', maker: 9 } } as IRowNode,
      { data: { id: '5', maker: 4 } } as IRowNode,
      { data: { id: '6', maker: 3 } } as IRowNode
    ];

    const params: PostSortRowsParams = {
      nodes: mockRowNodes
    } as PostSortRowsParams;
    //mocking sorting by column
    mockRowNodes.sort((a, b) => a.data.maker - b.data.maker);
    expect(mockRowNodes.map((node) => node.data.id)).toEqual(['1', '3', '6', '5', '2', '4']);
    //fixing sorting to have every expanded row after its expandable row
    postSortRowsFn(params);
    expect(mockRowNodes.map((node) => node.data.id)).toEqual(['1', '2', '3', '4', '6', '5']);
  });
});
