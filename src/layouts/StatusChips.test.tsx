import { screen } from '@testing-library/react';
import { schoolApi } from '@/api/endpoints';
import { renderPage, startMockBackend } from '@/test/render';
import { StatusChips } from './StatusChips';

describe('Рядок стану кабінету', () => {
  beforeEach(async () => {
    sessionStorage.clear();
    await startMockBackend();
  });

  it('без змін даних — лише що діє, без попередження', async () => {
    renderPage(<StatusChips />);
    expect(await screen.findByText(/Діє: основний розклад з/)).toBeInTheDocument();
    expect(
      screen.queryByText(/Дані змінилися після побудови чинного розкладу/),
    ).not.toBeInTheDocument();
  });

  it('дані закладу змінилися після побудови чинного розкладу — попередження', async () => {
    const profile = await schoolApi.getProfile();
    await schoolApi.putProfile({ shelter_capacity: (profile.shelter_capacity ?? 100) - 10 });
    renderPage(<StatusChips />);
    expect(
      await screen.findByText(/Дані змінилися після побудови чинного розкладу/),
    ).toBeInTheDocument();
  });
});
