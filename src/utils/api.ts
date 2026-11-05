import { Guest, Wish } from '../types';
import { getStoredGuests, saveStoredGuests, getStoredWishes, saveStoredWishes } from './storage';

// Fetch all guests
export async function fetchGuests(): Promise<Guest[]> {
  try {
    const res = await fetch('/api/guests');
    if (res.ok) {
      const data: Guest[] = await res.json();
      saveStoredGuests(data); // Cache in localStorage
      return data;
    }
  } catch (e) {
    console.warn('API /api/guests unreachable, falling back to local storage', e);
  }
  return getStoredGuests();
}

// Save (Add or Update) a guest
export async function saveGuest(guest: Guest): Promise<void> {
  // Update local storage first for snappy UI
  const localGuests = getStoredGuests();
  const existingIdx = localGuests.findIndex(g => g.id === guest.id);
  let updatedGuests: Guest[];
  if (existingIdx >= 0) {
    updatedGuests = localGuests.map(g => (g.id === guest.id ? guest : g));
  } else {
    updatedGuests = [guest, ...localGuests];
  }
  saveStoredGuests(updatedGuests);

  // Sync to Neon DB
  try {
    await fetch('/api/guests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(guest)
    });
  } catch (e) {
    console.error('Failed to sync guest to Neon DB:', e);
  }
}

// Delete a guest
export async function deleteGuest(id: string): Promise<void> {
  const localGuests = getStoredGuests().filter(g => g.id !== id);
  saveStoredGuests(localGuests);

  try {
    await fetch(`/api/guests/${id}`, {
      method: 'DELETE'
    });
  } catch (e) {
    console.error('Failed to delete guest from Neon DB:', e);
  }
}

// Fetch all wishes
export async function fetchWishes(): Promise<Wish[]> {
  try {
    const res = await fetch('/api/wishes');
    if (res.ok) {
      const data: Wish[] = await res.json();
      saveStoredWishes(data);
      return data;
    }
  } catch (e) {
    console.warn('API /api/wishes unreachable, falling back to local storage', e);
  }
  return getStoredWishes();
}

// Send a new wish
export async function sendWish(wish: Wish): Promise<void> {
  const localWishes = [wish, ...getStoredWishes()];
  saveStoredWishes(localWishes);

  try {
    await fetch('/api/wishes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(wish)
    });
  } catch (e) {
    console.error('Failed to send wish to Neon DB:', e);
  }
}

// Like a wish
export async function likeWish(id: string): Promise<void> {
  const localWishes = getStoredWishes().map(w => w.id === id ? { ...w, likes: w.likes + 1 } : w);
  saveStoredWishes(localWishes);

  try {
    await fetch('/api/wishes?action=like', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, action: 'like' })
    });
  } catch (e) {
    console.error('Failed to like wish in Neon DB:', e);
  }
}

