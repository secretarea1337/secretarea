import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  GithubAuthProvider,
  OAuthProvider, 
  signInWithPopup, 
  signOut as firebaseSignOut, 
  onAuthStateChanged as firebaseOnAuthStateChanged 
} from 'firebase/auth';
import { initializeFirestore, getFirestore, setLogLevel } from 'firebase/firestore';

export const firebaseConfig = {
  apiKey: "AIzaSyCs7GCq4TKOqjaEo7OsoQ6RkGhaT1m0bXw",
  authDomain: (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_FIREBASE_AUTH_DOMAIN) || "secretarea-1337.firebaseapp.com",
  projectId: "secretarea-1337",
  storageBucket: "secretarea-1337.firebasestorage.app",
  messagingSenderId: "58466402021",
  appId: "1:58466402021:web:ba224f579527f3b4ae1e0c"
};

// Initialize Firebase App
export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

try {
  setLogLevel('silent');
} catch {}

// Initialize Firebase Auth & Firestore
export const auth = getAuth(app);
export const db = (() => {
  try {
    return initializeFirestore(app, {
      experimentalAutoDetectLongPolling: true,
      useFetchStreams: false,
      ignoreUndefinedProperties: true
    } as any);
  } catch {
    return getFirestore(app);
  }
})();

function decodeFirestoreRestValue(val: any): any {
  if (!val || typeof val !== 'object') return undefined;
  if ('nullValue' in val) return null;
  if ('stringValue' in val) return String(val.stringValue);
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('timestampValue' in val) return String(val.timestampValue);
  if ('arrayValue' in val) {
    const values = val.arrayValue?.values;
    return Array.isArray(values) ? values.map(decodeFirestoreRestValue) : [];
  }
  if ('mapValue' in val) {
    return decodeFirestoreRestFields(val.mapValue?.fields);
  }
  return undefined;
}

export function decodeFirestoreRestFields(fields: Record<string, any> | undefined): Record<string, any> {
  const result: Record<string, any> = {};
  if (!fields || typeof fields !== 'object') return result;
  for (const [key, raw] of Object.entries(fields)) {
    const decoded = decodeFirestoreRestValue(raw);
    if (decoded !== undefined) {
      result[key] = decoded;
    }
  }
  return result;
}

export async function fetchFirestoreDocRest(collectionPath: string, docId: string): Promise<Record<string, any> | null> {
  try {
    const url = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/${encodeURIComponent(collectionPath)}/${encodeURIComponent(docId)}?key=${encodeURIComponent(firebaseConfig.apiKey)}`;
    const res = await fetch(url, { method: 'GET' });
    if (!res.ok) return null;
    const json = await res.json();
    if (!json || !json.fields) return null;
    return decodeFirestoreRestFields(json.fields);
  } catch {
    return null;
  }
}

export async function fetchFirestoreCollectionRest(collectionPath: string, pageSize = 300): Promise<Array<{ id: string; data: Record<string, any> }>> {
  try {
    const url = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/${encodeURIComponent(collectionPath)}?pageSize=${pageSize}&key=${encodeURIComponent(firebaseConfig.apiKey)}`;
    const res = await fetch(url, { method: 'GET' });
    if (!res.ok) return [];
    const json = await res.json();
    if (!json || !Array.isArray(json.documents)) return [];
    return json.documents
      .map((d: any) => {
        const nameParts = typeof d?.name === 'string' ? d.name.split('/') : [];
        const id = nameParts[nameParts.length - 1] || '';
        return { id, data: decodeFirestoreRestFields(d?.fields) };
      })
      .filter((entry: { id: string; data: Record<string, any> }) => Boolean(entry.id));
  } catch {
    return [];
  }
}

// Augment auth instance to preserve compatibility with existing call sites
if (typeof (auth as any).onAuthStateChanged !== 'function') {
  (auth as any).onAuthStateChanged = (cb: (user: any) => void) => firebaseOnAuthStateChanged(auth, cb);
}
if (typeof (auth as any).signOut !== 'function') {
  (auth as any).signOut = () => firebaseSignOut(auth);
}

// Authentication Providers
export const googleProvider = new GoogleAuthProvider();
export const discordProvider = new OAuthProvider('discord.com');
export const githubProvider = new GithubAuthProvider();

// Sign-in helper functions
export const signInWithGoogle = async () => {
  try {
    return await signInWithPopup(auth, googleProvider);
  } catch (error: any) {
    if (error?.code === 'auth/unauthorized-domain' || error?.message?.includes('unauthorized-domain')) {
      const host = typeof window !== 'undefined' ? window.location.hostname : '';
      console.warn(`[Firebase Auth] Domain '${host}' is not in your Firebase Console Authorized Domains list. Please add it in Firebase Console -> Authentication -> Settings -> Authorized Domains.`);
    }
    throw error;
  }
};

export const signInWithDiscord = async () => {
  try {
    return await signInWithPopup(auth, discordProvider);
  } catch (error: any) {
    if (error?.code === 'auth/unauthorized-domain' || error?.message?.includes('unauthorized-domain')) {
      const host = typeof window !== 'undefined' ? window.location.hostname : '';
      console.warn(`[Firebase Auth] Domain '${host}' is not in your Firebase Console Authorized Domains list. Please add it in Firebase Console -> Authentication -> Settings -> Authorized Domains.`);
    }
    throw error;
  }
};

export const signInWithGithub = async () => {
  try {
    return await signInWithPopup(auth, githubProvider);
  } catch (error: any) {
    if (error?.code === 'auth/unauthorized-domain' || error?.message?.includes('unauthorized-domain')) {
      const host = typeof window !== 'undefined' ? window.location.hostname : '';
      console.warn(`[Firebase Auth] Domain '${host}' is not in your Firebase Console Authorized Domains list. Please add it in Firebase Console -> Authentication -> Settings -> Authorized Domains.`);
    }
    throw error;
  }
};

// Export standalone auth methods for flexibility
export const onAuthStateChanged = (cb: (user: any) => void) => firebaseOnAuthStateChanged(auth, cb);
export const signOut = () => firebaseSignOut(auth);
export const logout = signOut;

export default app;
