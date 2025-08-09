import { newSpecPage } from '@stencil/core/testing';
import { DataGraph } from '../data-graph';

describe('data-graph', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [DataGraph],
      html: `<data-graph></data-graph>`,
    });
    expect(page.root).toEqualHtml(`
      <data-graph>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </data-graph>
    `);
  });
});
