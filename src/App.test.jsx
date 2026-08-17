import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('FocusBoard', () => {
  it('shows all tasks by default', () => {
    render(<App />);
    expect(screen.getByTestId('app-shell')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Review onboarding flow' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Refresh empty states' })).toBeInTheDocument();
    expect(screen.getByText('Showing 5 of 5 tasks')).toBeInTheDocument();
  });
  it('tracks selected tasks', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('checkbox', { name: 'Select Review onboarding flow' }));
    expect(screen.getByText('1 selected')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Clear selection' }));
    expect(screen.getByText('0 selected')).toBeInTheDocument();
  });
  it('searches tasks by title or owner', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByRole('textbox', { name: 'Search tasks' }), 'Maya');
    expect(screen.getByRole('heading', { name: 'Review onboarding flow' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Write release notes' })).not.toBeInTheDocument();
    expect(screen.getByText('Showing 2 of 5 tasks')).toBeInTheDocument();
  });
  it('filters tasks by status', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'To do' }));
    expect(screen.getByRole('heading', { name: 'Write release notes' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Refresh empty states' })).not.toBeInTheDocument();
    expect(screen.getByText('Showing 2 of 5 tasks')).toBeInTheDocument();
  });
});
