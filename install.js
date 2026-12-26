if('serviceWorker' in navigator&&location.protocol==='https:'&&location.hostname!=='localhost'){
 navigator.serviceWorker.register('./sw.js').catch(()=>console.info('Offline mode unavailable'))
}
window.addEventListener('beforeinstallprompt',e=>{
 e.preventDefault();let b=document.createElement('button');b.textContent='두원 설치';b.className='go';b.style.cssText='display:block;margin:6px auto';b.onclick=async()=>{await e.prompt();await e.userChoice;b.remove()};document.body.prepend(b)
})
