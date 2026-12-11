import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the ZenTech brand', () => {
  render(<App />);
  expect(screen.getAllByText(/ZenTech Digital/i).length).toBeGreaterThan(0);
});
