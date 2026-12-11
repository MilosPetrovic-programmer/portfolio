import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Footer } from './Footer';

describe('Footer', () => {
  it('wraps contact links on narrow screens without nested interactive elements', () => {
    const { container } = render(<Footer />);
    const footer = screen.getByRole('contentinfo');
    const emailLink = screen.getByRole('link', {
      name: 'milos.petrovic.programer@gmail.com',
    });

    expect(emailLink).toHaveAttribute(
      'href',
      'mailto:milos.petrovic.programer@gmail.com'
    );
    expect(emailLink.parentElement).toHaveClass('flex-wrap');
    expect(container.querySelectorAll('a button, button a')).toHaveLength(0);
    expect(footer).toHaveTextContent('LinkedIn');
  });
});
