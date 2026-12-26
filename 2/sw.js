// 届いた知らせを出し、押されたら店の商品ページを開く
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('push',e=>{const d=e.data.json(),o={body:d.body,data:d,tag:d.tag||d.url,silent:!!d.silent,requireInteraction:true,actions:(d.hoka||[]).map(([t],i)=>({action:String(i),title:t}))};if(!d.silent)o.vibrate=[200,100,200];e.waitUntil(registration.showNotification(d.title,o))});
addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data,u=e.action===''?d.url:d.hoka[+e.action][1];if(/^https:/.test(u))e.waitUntil(clients.openWindow(u))});
