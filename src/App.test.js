import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Pocket Notes home screen', () => {
  render(<App />);
  expect(
    screen.getByText(/Send and receive messages without keeping your phone online/)
  ).toBeInTheDocument();
});
