// Portfolio sessions never read or clear the original game save keys.
const prefix='portfolio-fall-in-korea:';
window.portfolioGameStorage={
 getItem(key){return localStorage.getItem(prefix+key);},
 setItem(key,value){localStorage.setItem(prefix+key,value);},
};
try { await import('./src/app-v4.js'); }
catch(error) {
 if (!document.getElementById('retry-load')) throw error;
 parent.postMessage({type:'fall-in-korea-load-error'},location.origin);
}
