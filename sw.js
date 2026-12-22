self.addEventListener('fetch',e=>{
 if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('<h2>You are offline. Connect to the internet and try again.</h2>',{headers:{'Content-Type':'text/html'}})));
});
