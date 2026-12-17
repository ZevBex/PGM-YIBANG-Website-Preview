// Keep artwork out of URLs. A tab-local key points to a short-lived file bundle.
window.clubFiles=async function(files){
  const key='pgm-rfq', ttl=3600000;
  const db=await new Promise((resolve,reject)=>{
    const open=indexedDB.open(key,1);
    open.onupgradeneeded=()=>open.result.createObjectStore('bundles',{keyPath:'id'}).createIndex('expiry','expiry');
    open.onsuccess=()=>resolve(open.result);
    open.onerror=()=>reject(open.error);
  });
  try{
    const id=files?Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'):sessionStorage.getItem(key);
    if(!id)throw Error('Missing draft');
    const data=await new Promise((resolve,reject)=>{
      const tx=db.transaction('bundles','readwrite'),store=tx.objectStore('bundles');
      const expired=store.index('expiry').openKeyCursor(IDBKeyRange.upperBound(Date.now()));
      expired.onsuccess=()=>{const c=expired.result;if(c){store.delete(c.primaryKey);c.continue();}};
      let read;
      if(files){
        const previous=sessionStorage.getItem(key);
        if(previous)store.delete(previous);
        store.put({id,expiry:Date.now()+ttl,files});
      }else read=store.get(id);
      tx.oncomplete=()=>resolve(read?.result);
      tx.onabort=()=>reject(tx.error);
    });
    if(files){sessionStorage.setItem(key,id);return id;}
    if(!data||data.expiry<Date.now())throw Error('Draft expired');
    return data.files;
  }finally{db.close();}
};