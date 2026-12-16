import { test } from '../../test';

for (const name of ['basic', 'no-controls', 'no-wrap']) {
  test(`${name} a11y${name === 'no-controls' ? ' @legacy' : ''}`, async ({ legacy, page, axe, snapshot, setView }) => {
    // The wrapped carousel turns the wrapping off with a query parameter instead of a dedicated route
    await page.goto(
      legacy ? `/carousel/${name}` : `/carousel/basic?caption=full${name === 'no-wrap' ? '&loop=false' : ''}`
    );
    await snapshot.expectA11y(page.locator('#carousel-example'), { suffix: name });
    await axe();

    await setView({ theme: 'dark' });
    await axe();
  });
}
