type Callback<T = unknown> = (error: string | null, value?: T | null) => void;

interface DBInterface {
  getItem: (key: string, callback: Callback) => void;
  setItem: (key: string, value: unknown, callback?: () => void) => void;
  removeItem: (key: string, callback?: () => void) => void;
}

export default function localStorageDB(): DBInterface | void {
  const indexedDB =
    window.indexedDB ||
    (window as any).mozIndexedDB ||
    (window as any).webkitIndexedDB ||
    (window as any).msIndexedDB;

  if (!indexedDB) {
    console.error("IndexedDB is not supported in this browser.");
    return;
  }

  let db: IDBDatabase | null = null;
  const request = indexedDB.open("flexDB", 1);

  request.onsuccess = function (event) {
    db = (event.target as IDBOpenDBRequest).result;
  };

  request.onerror = function (event) {
    console.error("IndexedDB request error", event);
  };

  request.onupgradeneeded = function (event) {
    const target = event.target as IDBOpenDBRequest;
    const dbUpgrade = target.result;
    if (!dbUpgrade.objectStoreNames.contains("s")) {
      const store = dbUpgrade.createObjectStore("s", {
        keyPath: "k",
      });
      if (store.transaction) {
        store.transaction.oncomplete = function () {
          db = dbUpgrade;
        };
      }
    }
  };

  function getValue(key: string, callback: Callback): void {
    if (!db) {
      setTimeout(() => getValue(key, callback), 100);
      return;
    }

    const transaction = db.transaction("s", "readonly");
    const store = transaction.objectStore("s");
    const request = store.get(key);

    request.onsuccess = function (event) {
      const result = (event.target as IDBRequest).result;
      callback(null, result?.v ?? null);
    };

    request.onerror = function () {
      callback("Failed to retrieve item");
    };
  }

  function setValue(key: string, value: unknown, callback?: () => void): void {
    if (!db) {
      setTimeout(() => setValue(key, value, callback), 100);
      return;
    }

    const transaction = db.transaction("s", "readwrite");

    transaction.oncomplete = function () {
      callback?.();
    };

    transaction.onerror = function (event) {
      console.error("Can't set item", event);
      callback?.();
    };

    transaction.objectStore("s").put({ k: key, v: value });
  }

  function removeValue(key: string, callback?: () => void): void {
    if (!db) {
      setTimeout(() => removeValue(key, callback), 100);
      return;
    }

    const transaction = db.transaction("s", "readwrite");

    transaction.oncomplete = function () {
      callback?.();
    };

    transaction.onerror = function (event) {
      console.error("Can't remove item", event);
      callback?.();
    };

    transaction.objectStore("s").delete(key);
  }

  return {
    getItem: getValue,
    setItem: setValue,
    removeItem: removeValue,
  };
}
