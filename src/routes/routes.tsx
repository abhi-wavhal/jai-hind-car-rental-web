import { createBrowserRouter, createMemoryRouter, RouteObject } from 'react-router-dom';
import { RootLayout } from '../components/layout/RootLayout/RootLayout';
import {
  HomePage,
  ExploreCarsPage,
  HowItWorksPage,
  AboutPage,
  FaqsPage,
  ContactPage,
  PrivacyPolicyPage,
  TermsPage,
  VehicleDetailPage,
  NotFoundPage,
} from '../pages';
import { DesignSystemPreview } from '../dev/DesignSystemPreview';
import { FleetPreview } from '../dev/FleetPreview';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'explore-cars', element: <ExploreCarsPage /> },
      { path: 'how-it-works', element: <HowItWorksPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'faqs', element: <FaqsPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'privacy-policy', element: <PrivacyPolicyPage /> },
      { path: 'terms-and-conditions', element: <TermsPage /> },
      { path: 'cars/:vehicleSlug', element: <VehicleDetailPage /> },
      ...(import.meta.env.DEV
        ? [
            {
              path: '__design-system',
              element: <DesignSystemPreview />,
            },
            {
              path: '__fleet-preview',
              element: <FleetPreview />,
            },
          ]
        : []),
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);

export const createTestRouter = (initialEntries: string[] = ['/']) => {
  return createMemoryRouter(routes, { initialEntries });
};
