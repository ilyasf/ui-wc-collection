import { newE2EPage } from '@stencil/core/testing';

describe('data-graph', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<data-graph></data-graph>');

    const element = await page.find('data-graph');
    expect(element).toHaveClass('hydrated');
  });
});
