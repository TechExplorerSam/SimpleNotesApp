import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import App from './App';

const sampleNotes = [
  {
    groupName: 'Work',
    Notes: 'Review the roadmap',
    createdon: '2026-12-08T10:00:00.000Z',
    creationTime: '10:00 AM',
  },
  {
    groupName: 'Work',
    Notes: 'Send the invoice',
    createdon: '2026-12-07T10:00:00.000Z',
    creationTime: '10:00 AM',
  },
];

const openWorkGroup = () => {
  localStorage.setItem(
    'submittedGroups',
    JSON.stringify([{ groupname: 'Work', color: '#B38BFA', notes: sampleNotes }])
  );
  render(<App />);
  fireEvent.click(screen.getByText('Work'));
}

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState({}, '', '/');
});

afterEach(() => {
  cleanup();
});

it('renders the Pocket Notes home screen', () => {
  render(<App />);
  expect(
    screen.getByText(/Send and receive messages without keeping your phone online/)
  ).toBeInTheDocument();
});

it('filters notes by their text', () => {
  openWorkGroup();
  const search = screen.getByRole('searchbox', { name: 'Search notes' });

  expect(screen.getByText('Review the roadmap')).toBeInTheDocument();
  expect(screen.getByText('Send the invoice')).toBeInTheDocument();

  fireEvent.change(search, { target: { value: 'roadmap' } });

  expect(screen.getByText('Review the roadmap')).toBeInTheDocument();
  expect(screen.queryByText('Send the invoice')).not.toBeInTheDocument();
});

it('deletes a note after confirmation and persists the change', () => {
  openWorkGroup();
  const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);

  fireEvent.click(screen.getAllByRole('button', { name: 'Delete note' })[0]);

  expect(screen.queryByText('Review the roadmap')).not.toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem('submittedGroups'))[0].notes).toHaveLength(1);
  expect(confirm).toHaveBeenCalledWith('Delete this note?');
  confirm.mockRestore();
});
