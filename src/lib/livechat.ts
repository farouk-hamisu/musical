declare global {
  interface Window {
    Tawk_API?: {
      maximize?: () => void;
      toggle?: () => void;
      showWidget?: () => void;
      onLoad?: (cb: () => void) => void;
    };
  }
}

// Opens the Tawk.to live chat widget (falls back to the maximised widget if the
// API isn't hydrated yet).
export function openLiveChat(): void {
  const auto = () => window.Tawk_API?.maximize?.();
  if (window.Tawk_API?.maximize) {
    auto();
  } else if (window.Tawk_API?.onLoad) {
    window.Tawk_API.onLoad(auto);
  } else {
    window.open('https://tawk.to/chat/6a787ea871efb41d4ba54e33/1jvjatgtp', '_blank', 'noopener');
  }
}