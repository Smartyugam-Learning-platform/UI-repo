// Originals stay separate from the serialised workflow and audit records.
function database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("learnplay.admin.materials", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("files");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveOriginal(id: string, file: File) {
  const db = await database();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction("files", "readwrite");
      tx.oncomplete = () => resolve();
      tx.onabort = () => reject(tx.error);
      tx.objectStore("files").add(file, id);
    });
  } finally {
    db.close();
  }
}

export async function downloadOriginal(id: string, name: string) {
  const db = await database();
  try {
    const file = await new Promise<File>((resolve, reject) => {
      const req = db.transaction("files").objectStore("files").get(id);
      req.onsuccess = () =>
        req.result ? resolve(req.result) : reject(new Error("Missing file"));
      req.onerror = () => reject(req.error);
    });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
  } finally {
    db.close();
  }
}
