import React from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import { router as defaultRouter } from '../routes/routes';

export interface AppProps {
  router?: ReturnType<typeof createBrowserRouter>;
}

export const App: React.FC<AppProps> = ({ router = defaultRouter }) => {
  return (
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
};

export default App;
