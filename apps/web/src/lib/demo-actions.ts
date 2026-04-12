export const DEMO_ACTION_EVENT = 'orion:demo-action';

export function emitDemoAction(message: string): void {
  if (typeof window === 'undefined') {
    return;
  }

  window.dispatchEvent(new CustomEvent<string>(DEMO_ACTION_EVENT, { detail: message }));
}
