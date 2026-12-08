'use client';

export interface GeminiOpenPayload {
  prompt?: string;
  autoSend?: boolean;
  label?: string;
}

const contextStore = new Map<string, { label: string; summary: string }>();
const contextListeners = new Set<() => void>();
const openListeners = new Set<(payload: GeminiOpenPayload) => void>();

export function registerGeminiPanelContext(key: string, label: string, summary: string): void {
  contextStore.set(key, { label, summary });
  contextListeners.forEach((fn) => fn());
}

export function unregisterGeminiPanelContext(key: string): void {
  if (contextStore.delete(key)) {
    contextListeners.forEach((fn) => fn());
  }
}

export function getGeminiContextEntries(): Array<{ key: string; label: string; summary: string }> {
  return Array.from(contextStore.entries()).map(([key, v]) => ({ key, ...v }));
}

export function getCombinedGeminiContext(pathname: string): string {
  const parts = [`Ścieżka panelu: ${pathname}`];
  for (const { label, summary } of contextStore.values()) {
    parts.push(`[${label}]\n${summary}`);
  }
  return parts.join('\n\n').slice(0, 2400);
}

export function subscribeGeminiContext(listener: () => void): () => void {
  contextListeners.add(listener);
  return () => contextListeners.delete(listener);
}

export function openGeminiAssistant(payload: GeminiOpenPayload = {}): void {
  openListeners.forEach((fn) => fn(payload));
}

export function subscribeGeminiOpen(listener: (payload: GeminiOpenPayload) => void): () => void {
  openListeners.add(listener);
  return () => openListeners.delete(listener);
}
