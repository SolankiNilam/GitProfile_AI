import type { Message } from '../types';

const CHAT_HISTORY_KEY = 'gitprofile-ai-chat-history';

// The storage is a dictionary mapping a login string (or '__general__') to a Message array.
type ChatHistoryStore = {
  [login: string]: Message[];
};

function getStore(): ChatHistoryStore {
  try {
    const historyJson = sessionStorage.getItem(CHAT_HISTORY_KEY);
    return historyJson ? JSON.parse(historyJson) : {};
  } catch (error) {
    console.error("Failed to parse chat history from sessionStorage", error);
    return {};
  }
}

function saveStore(store: ChatHistoryStore): void {
  try {
    sessionStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(store));
  } catch (error) {
    console.error("Failed to save chat history to sessionStorage", error);
  }
}

/**
 * Retrieves the chat history for a specific GitHub login.
 * @param login The GitHub login, or '__general__' for the non-profile chat.
 * @returns An array of messages or an empty array if no history is found.
 */
export function getChatHistory(login: string): Message[] {
  const store = getStore();
  return store[login] || [];
}

/**
 * Saves the chat history for a specific GitHub login.
 * @param login The GitHub login, or '__general__' for the non-profile chat.
 * @param messages The array of messages to save.
 */
export function saveChatHistory(login: string, messages: Message[]): void {
  const store = getStore();
  store[login] = messages;
  saveStore(store);
}
