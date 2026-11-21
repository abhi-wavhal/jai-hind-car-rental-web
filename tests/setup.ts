import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock window.scrollTo for jsdom
if (typeof window !== 'undefined') {
  window.scrollTo = vi.fn();
}

// Workaround for Node 22/24 + jsdom + React Router v7:
// JSDOM replaces globalThis.AbortController with its own instance, which Node's
// native Undici Request implementation rejects when signal instanceof check fails.
const OriginalRequest = globalThis.Request;
if (OriginalRequest) {
  globalThis.Request = class Request extends OriginalRequest {
    constructor(input: RequestInfo | URL, init?: RequestInit) {
      if (init && init.signal) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { signal, ...rest } = init;
        super(input, rest);
      } else {
        super(input, init);
      }
    }
  } as typeof OriginalRequest;
}
