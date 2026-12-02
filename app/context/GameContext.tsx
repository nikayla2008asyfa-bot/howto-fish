"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

/**
 * Bentuk akun baru How-to Fish.
 * `inventory` tetap disimpan untuk kompatibilitas dengan halaman versi lama
 * selama Shop dan halaman lain dipindahkan ke sistem baru.
 */
export interface Account {
  fisherName: string;
  coins: number;
  inventory: Record<string, boolean>;
  fishCollection: Record<string, number>;
  ownedRods: string[];
  activeRod: string | null;
  fishingInitialized: boolean;
}

interface GameState {
  username: string | null;
  fisherName: string;
  coins: number;
  /** Inventory lama, dipertahankan sementara agar halaman lama tidak rusak. */
  inventory: Record<string, boolean>;
  fishCollection: Record<string, number>;
  ownedRods: string[];
  activeRod: string | null;
  fishingInitialized: boolean;
  isLoggedIn: boolean;
  isReady: boolean;
}

interface GameContextValue extends GameState {
  register: (username: string, fisherName: string) => void;
  login: (username: string) => void;
  logout: () => void;
  /** API lama; akan dipensiunkan setelah halaman Shop lama diganti. */
  buyItem: (itemId: string, price: number) => boolean;
  earnCoins: (amount: number) => void;
  /** Membeli Basic Rod tepat satu kali, saat pertama kali halaman Fish dibuka. */
  ensureBasicRod: () => boolean;
  /** Membeli pancingan dan mencatat kepemilikannya. */
  buyRod: (rodId: string, price: number) => boolean;
  /** Menggunakan pancingan yang sudah dimiliki. */
  equipRod: (rodId: string) => boolean;
  /** Menambahkan satu tangkapan ke koleksi ikan. */
  addFish: (fishId: string) => void;
  /** Mengembalikan akun ke kondisi awal (10 koin, tanpa ikan/pancingan). */
  resetProgress: () => void;
  /** Menjual duplikat saja. Spesimen pertama selalu dipertahankan. */
  sellFish: (fishId: string, quantity: number, pricePerFish: number) => number;
}

const ACCOUNTS_KEY = "htf_accounts";
const CURRENT_USER_KEY = "htf_current_user";
const STARTING_COINS = 10;
const BASIC_ROD_ID = "basic";
const BASIC_ROD_PRICE = 10;

const GameContext = createContext<GameContextValue | null>(null);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Normalisasi sekaligus migrasi akun lama.
 * Saldo dan inventory lama dipertahankan; field baru diberi default.
 * Akun baru tetap dimulai dengan 10 koin.
 */
function normalizeAccount(value: unknown, username: string): Account {
  const raw = isRecord(value) ? value : {};

  const oldInventory = isRecord(raw.inventory)
    ? Object.fromEntries(
        Object.entries(raw.inventory).filter(
          ([, owned]) => typeof owned === "boolean",
        ),
      ) as Record<string, boolean>
    : {};

  const fishCollection = isRecord(raw.fishCollection)
    ? Object.fromEntries(
        Object.entries(raw.fishCollection)
          .filter(([, count]) => typeof count === "number" && Number.isFinite(count) && count >= 0)
          .map(([fishId, count]) => [fishId, Math.floor(count as number)]),
      ) as Record<string, number>
    : {};

  const ownedRods = Array.isArray(raw.ownedRods)
    ? [...new Set(raw.ownedRods.filter((rod): rod is string => typeof rod === "string"))]
    : [];

  const activeRod =
    typeof raw.activeRod === "string" && ownedRods.includes(raw.activeRod)
      ? raw.activeRod
      : null;

  return {
    fisherName:
      typeof raw.fisherName === "string" && raw.fisherName.trim()
        ? raw.fisherName
        : username,
    // Saldo akun lama tidak ditimpa. Angka 10 hanya untuk akun baru.
    coins:
      typeof raw.coins === "number" && Number.isFinite(raw.coins)
        ? Math.max(0, Math.floor(raw.coins))
        : STARTING_COINS,
    inventory: oldInventory,
    fishCollection,
    ownedRods,
    activeRod,
    fishingInitialized: raw.fishingInitialized === true,
  };
}

function loadAccounts(): Record<string, Account> {
  if (typeof window === "undefined") return {};

  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return {};

    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return {};

    return Object.fromEntries(
      Object.entries(parsed).map(([username, account]) => [
        username,
        normalizeAccount(account, username),
      ]),
    );
  } catch {
    return {};
  }
}

function saveAccounts(accounts: Record<string, Account>) {
  try {
    window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Jika browser menolak Local Storage, sesi tetap bisa berjalan di memori.
  }
}

const EMPTY_STATE: GameState = {
  username: null,
  fisherName: "",
  coins: STARTING_COINS,
  inventory: {},
  fishCollection: {},
  ownedRods: [],
  activeRod: null,
  fishingInitialized: false,
  isLoggedIn: false,
  isReady: false,
};

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(EMPTY_STATE);

  // Pulihkan sesi dan migrasikan akun lama saat aplikasi pertama kali dibuka.
  useEffect(() => {
    const accounts = loadAccounts();
    let currentUser: string | null = null;

    try {
      currentUser = window.localStorage.getItem(CURRENT_USER_KEY);
    } catch {
      currentUser = null;
    }

    if (currentUser && accounts[currentUser]) {
      const account = accounts[currentUser];
      // Simpan hasil normalisasi agar field baru tersedia pada pembukaan berikutnya.
      saveAccounts(accounts);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- memulihkan sesi dari Local Storage saat mount.
      setState({
        username: currentUser,
        ...account,
        isLoggedIn: true,
        isReady: true,
      });
    } else {
      setState((previous) => ({ ...previous, isReady: true }));
    }
  }, []);

  function persist(username: string, account: Account) {
    const accounts = loadAccounts();
    accounts[username] = normalizeAccount(account, username);
    saveAccounts(accounts);

    try {
      window.localStorage.setItem(CURRENT_USER_KEY, username);
    } catch {
      // Abaikan kegagalan penyimpanan sesi.
    }
  }

  function setAccountState(username: string, account: Account) {
    persist(username, account);
    setState({
      username,
      ...account,
      isLoggedIn: true,
      isReady: true,
    });
  }

  function register(username: string, fisherName: string) {
    const accounts = loadAccounts();
    const existing = accounts[username];
    const account = existing
      ? normalizeAccount(existing, username)
      : normalizeAccount(
          {
            fisherName,
            coins: STARTING_COINS,
            inventory: {},
            fishCollection: {},
            ownedRods: [],
            activeRod: null,
            fishingInitialized: false,
          },
          username,
        );

    account.fisherName = fisherName.trim() || account.fisherName;
    setAccountState(username, account);
  }

  function login(username: string) {
    const accounts = loadAccounts();
    const account = accounts[username]
      ? normalizeAccount(accounts[username], username)
      : normalizeAccount(
          {
            fisherName: username,
            coins: STARTING_COINS,
            inventory: {},
          },
          username,
        );

    setAccountState(username, account);
  }

  function logout() {
    try {
      window.localStorage.removeItem(CURRENT_USER_KEY);
    } catch {
      // Abaikan kegagalan penghapusan sesi.
    }
    setState({ ...EMPTY_STATE, isReady: true });
  }

  function updateCurrentAccount(
    updater: (account: Account) => Account,
  ): Account | null {
    if (!state.username) return null;

    const current: Account = {
      fisherName: state.fisherName,
      coins: state.coins,
      inventory: state.inventory,
      fishCollection: state.fishCollection,
      ownedRods: state.ownedRods,
      activeRod: state.activeRod,
      fishingInitialized: state.fishingInitialized,
    };
    const updated = updater(current);
    setAccountState(state.username, updated);
    return updated;
  }

  /** Kompatibilitas sementara dengan halaman Shop versi lama. */
  function buyItem(itemId: string, price: number): boolean {
    if (!state.username || state.inventory[itemId] || state.coins < price || price < 0) {
      return false;
    }

    updateCurrentAccount((account) => ({
      ...account,
      coins: account.coins - price,
      inventory: { ...account.inventory, [itemId]: true },
    }));
    return true;
  }

  function earnCoins(amount: number) {
    if (!state.username || !Number.isFinite(amount) || amount === 0) return;

    updateCurrentAccount((account) => ({
      ...account,
      coins: Math.max(0, Math.floor(account.coins + amount)),
    }));
  }

  function ensureBasicRod(): boolean {
    if (!state.username) return false;
    if (state.fishingInitialized) return state.ownedRods.includes(BASIC_ROD_ID);

    const alreadyOwnsBasic = state.ownedRods.includes(BASIC_ROD_ID);
    if (alreadyOwnsBasic) {
      updateCurrentAccount((account) => ({
        ...account,
        activeRod: account.activeRod ?? BASIC_ROD_ID,
        fishingInitialized: true,
      }));
      return true;
    }

    if (state.coins < BASIC_ROD_PRICE) return false;

    updateCurrentAccount((account) => ({
      ...account,
      coins: account.coins - BASIC_ROD_PRICE,
      ownedRods: [...account.ownedRods, BASIC_ROD_ID],
      activeRod: BASIC_ROD_ID,
      fishingInitialized: true,
    }));
    return true;
  }

  function buyRod(rodId: string, price: number): boolean {
    if (
      !state.username ||
      !rodId ||
      state.ownedRods.includes(rodId) ||
      !Number.isFinite(price) ||
      price < 0 ||
      state.coins < price
    ) {
      return false;
    }

    updateCurrentAccount((account) => ({
      ...account,
      coins: account.coins - price,
      ownedRods: [...account.ownedRods, rodId],
    }));
    return true;
  }

  function equipRod(rodId: string): boolean {
    if (!state.username || !state.ownedRods.includes(rodId)) return false;

    updateCurrentAccount((account) => ({ ...account, activeRod: rodId }));
    return true;
  }

  function resetProgress() {
    updateCurrentAccount((account) => ({
      ...account,
      coins: STARTING_COINS,
      inventory: {},
      fishCollection: {},
      ownedRods: [],
      activeRod: null,
      fishingInitialized: false,
    }));
  }

  function addFish(fishId: string) {
    if (!state.username || !fishId) return;

    updateCurrentAccount((account) => ({
      ...account,
      fishCollection: {
        ...account.fishCollection,
        [fishId]: (account.fishCollection[fishId] ?? 0) + 1,
      },
    }));
  }

  /** Mengembalikan total koin hasil penjualan; ikan pertama tidak pernah dijual. */
  function sellFish(
    fishId: string,
    quantity: number,
    pricePerFish: number,
  ): number {
    if (
      !state.username ||
      !fishId ||
      !Number.isFinite(quantity) ||
      !Number.isFinite(pricePerFish) ||
      quantity <= 0 ||
      pricePerFish < 0
    ) {
      return 0;
    }

    const owned = state.fishCollection[fishId] ?? 0;
    const sellable = Math.max(0, owned - 1);
    const amountToSell = Math.min(Math.floor(quantity), sellable);
    if (amountToSell <= 0) return 0;

    const earned = amountToSell * Math.floor(pricePerFish);
    updateCurrentAccount((account) => ({
      ...account,
      coins: account.coins + earned,
      fishCollection: {
        ...account.fishCollection,
        [fishId]: owned - amountToSell,
      },
    }));
    return earned;
  }

  return (
    <GameContext.Provider
      value={{
        ...state,
        register,
        login,
        logout,
        buyItem,
        earnCoins,
        ensureBasicRod,
        buyRod,
        equipRod,
        addFish,
        resetProgress,
        sellFish,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame harus dipakai di dalam <GameProvider>");
  }
  return context;
}
