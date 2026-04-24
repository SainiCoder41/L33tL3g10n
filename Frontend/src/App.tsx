/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeProvider';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Legion } from './pages/Legion';
import { Forge } from './pages/Forge';
import { Codex } from './pages/Codex';
import { Arena } from './pages/Arena';
import { Events } from './pages/Events';

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="l33tl3g10n-theme">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="legion" element={<Legion />} />
            <Route path="forge" element={<Forge />} />
            <Route path="codex" element={<Codex />} />
            <Route path="arena" element={<Arena />} />
            <Route path="events" element={<Events />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}




