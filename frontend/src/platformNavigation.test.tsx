import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { PLATFORM_TRANSLATIONS } from './locales/platformTranslations';
import { SCHEME_EXPLORER_TRANSLATIONS } from './locales/schemeExplorerTranslations';
import { ELIGIBILITY_ASSISTANT_TRANSLATIONS } from './locales/eligibilityAssistantTranslations';

describe('SwarSathi 2.0 Phase 9 Citizen Platform UI & Navigation', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/');
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          status: 'ok',
          service: 'swarsathi-backend',
          version: '0.1.0',
        }),
      }),
    );
  });

  afterEach(() => {
    window.history.replaceState({}, '', '/');
    vi.unstubAllGlobals();
  });

  it('renders the citizen-focused landing page on / with clear sections, authentic hero image, and independent disclaimer', async () => {
    render(<App />);
    expect(await screen.findByText('Service Online')).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: 'Government Services, Made Easier for Everyone.',
      }),
    ).toBeInTheDocument();

    // Hero photograph renders with descriptive alt and bundled src
    const heroImg = screen.getByRole('img', {
      name: PLATFORM_TRANSLATIONS['en-IN'].hero.imageAlt,
    }) as HTMLImageElement;
    expect(heroImg).toBeInTheDocument();
    expect(heroImg.getAttribute('src')).toBeTruthy();

    // Service discovery cards distinguish live Old Age Pension from upcoming categories
    expect(screen.getAllByText('Old Age Pension').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Widow Pension').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Disability Pension').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Voice Guided · Available Now/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Category Overview · Upcoming/i).length).toBe(2);
    expect(screen.getByText(/Explore Directory/i)).toBeInTheDocument();

    // Core sections & independent disclaimer footer
    expect(screen.getByText('How SwarSathi Works')).toBeInTheDocument();
    expect(screen.getByText('Available Languages')).toBeInTheDocument();
    expect(screen.getByText('How Citizen Data Is Protected')).toBeInTheDocument();
    expect(screen.getByText('Frequently Asked Questions')).toBeInTheDocument();
    expect(
      screen.getByText(/It is not affiliated with, endorsed by, or an official portal/i),
    ).toBeInTheDocument();
  });

  it('navigates across /schemes, /eligibility, /documents, /assistant, /help, /apply/pension, and supports browser back navigation', async () => {
    render(<App />);
    await screen.findByText('Service Online');

    // Start with Your Voice -> launches /apply/pension
    fireEvent.click(screen.getByRole('button', { name: /Start with Your Voice/i }));
    expect(window.location.pathname).toBe('/apply/pension');
    expect(screen.getByText('Choose your language.')).toBeInTheDocument();

    // Navigate via header links to /schemes
    fireEvent.click(screen.getByRole('link', { name: 'Explore Schemes' }));
    expect(window.location.pathname).toBe('/schemes');
    expect(
      screen.getByRole('heading', { name: SCHEME_EXPLORER_TRANSLATIONS['en-IN'].pageHeading }),
    ).toBeInTheDocument();

    // Navigate to /eligibility and test Smart Eligibility Assistant entry
    fireEvent.click(screen.getByRole('link', { name: 'Eligibility Assistant' }));
    expect(window.location.pathname).toBe('/eligibility');
    expect(
      screen.getByRole('heading', {
        name: ELIGIBILITY_ASSISTANT_TRANSLATIONS['en-IN'].welcome.heading,
      }),
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', {
        name: ELIGIBILITY_ASSISTANT_TRANSLATIONS['en-IN'].welcome.startCta,
      }),
    );
    expect(
      screen.getByText(
        ELIGIBILITY_ASSISTANT_TRANSLATIONS['en-IN'].questions.service_need.prompt,
      ),
    ).toBeInTheDocument();

    // Navigate to /documents
    fireEvent.click(screen.getByRole('link', { name: 'Document Guide' }));
    expect(window.location.pathname).toBe('/documents');
    expect(
      screen.getByRole('heading', { name: PLATFORM_TRANSLATIONS['en-IN'].documentsSection.heading }),
    ).toBeInTheDocument();

    // Navigate to /assistant
    fireEvent.click(screen.getByRole('link', { name: 'Voice Assistant' }));
    expect(window.location.pathname).toBe('/assistant');
    expect(
      screen.getByRole('heading', { name: PLATFORM_TRANSLATIONS['en-IN'].assistantPage.heading }),
    ).toBeInTheDocument();

    // Navigate to /help
    fireEvent.click(screen.getByRole('link', { name: 'Help' }));
    expect(window.location.pathname).toBe('/help');
    expect(
      screen.getByRole('heading', { name: PLATFORM_TRANSLATIONS['en-IN'].helpPage.heading }),
    ).toBeInTheDocument();

    // Simulate browser Back (popstate) to /assistant
    act(() => {
      window.history.pushState({}, '', '/assistant');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(
      screen.getByRole('heading', { name: PLATFORM_TRANSLATIONS['en-IN'].assistantPage.heading }),
    ).toBeInTheDocument();
  });

  it('localizes all platform navigation and landing content cleanly across Tamil, Kannada, Hindi, and English', async () => {
    render(<App />);
    await screen.findByText('Service Online');

    const languageSelect = screen.getByLabelText('Language');

    // Tamil
    fireEvent.change(languageSelect, { target: { value: 'ta-IN' } });
    expect(
      screen.getByRole('heading', { name: PLATFORM_TRANSLATIONS['ta-IN'].hero.heading }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: PLATFORM_TRANSLATIONS['ta-IN'].nav.schemes }),
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Government Services, Made Easier for Everyone.'),
    ).not.toBeInTheDocument();

    // Kannada
    fireEvent.change(languageSelect, { target: { value: 'kn-IN' } });
    expect(
      screen.getByRole('heading', { name: PLATFORM_TRANSLATIONS['kn-IN'].hero.heading }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: PLATFORM_TRANSLATIONS['kn-IN'].nav.documents }),
    ).toBeInTheDocument();

    // Hindi
    fireEvent.change(languageSelect, { target: { value: 'hi-IN' } });
    expect(
      screen.getByRole('heading', { name: PLATFORM_TRANSLATIONS['hi-IN'].hero.heading }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: PLATFORM_TRANSLATIONS['hi-IN'].nav.assistant }),
    ).toBeInTheDocument();
  });

  it('provides visible keyboard focus rings and mobile menu toggle accessibility', async () => {
    render(<App />);
    await screen.findByText('Service Online');

    const primaryCta = screen.getByRole('button', { name: /Start with Your Voice/i });
    expect(primaryCta.className).toContain('min-h-[54px]');
    expect(primaryCta.className).toContain('focus-visible:outline-2');

    const menuButton = screen.getByRole('button', { name: /Open navigation menu/i });
    expect(menuButton.className).toContain('min-h-[48px]');
    fireEvent.click(menuButton);
    expect(screen.getByRole('navigation', { name: 'Mobile Navigation' })).toBeInTheDocument();
  });
});
