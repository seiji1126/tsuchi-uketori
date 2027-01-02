// 届いた知らせを出し、押されたら判断ページを開く。d.mada は「まだ開いていなければ鳴らし直す」合図（押すか消すかしてあれば何もしない）
const mita=async(t,f)=>{const c=await caches.open('mita'),k='mita?'+encodeURIComponent(t);return f==='put'?c.put(k,new Response('1')):f==='delete'?c.delete(k):!!await c.match(k)};
const dasu=(d,title,o)=>registration.showNotification(title,{requireInteraction:true,silent:!!d.silent,...(d.silent?{}:{vibrate:[200,100,200,100,400]}),...o});
// 判断ページ（hin.html）のために、届いた品をスマホの中に残す。新しい方から100件（速報と精査後で2件なので約50品）。外へは送らない
const hozon=async(d,t)=>{if(!d.z)return;const c=await caches.open('hin');await c.put(`hin?w=${d.z.w}&t=${encodeURIComponent(t)}`,new Response(JSON.stringify({t,u:d.url.split('#')[1],z:d.z,o:Date.now()})));
  const k=await c.keys();await Promise.all(k.slice(0,Math.max(0,k.length-100)).map(x=>c.delete(x)));new BroadcastChannel('hin').postMessage(t)};
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('push',e=>{const d=e.data.json(),tag=d.tag||d.url;e.waitUntil((async()=>{
  for(const n of await registration.getNotifications())if(n.tag==='user_visible_auto_notification')n.close();
  if(d.mada){const[n]=await registration.getNotifications({tag});if(!n||await mita(tag))return;return dasu({silent:false},n.title,{body:n.body,data:n.data,tag,renotify:true})}
  if(!d.silent)await mita(tag,'delete');
  const nokosu=hozon(d,tag).catch(()=>{});
  await dasu(d,d.title,{body:d.body,data:{url:d.url,hoka:d.hoka},tag,actions:(d.hoka||[]).map(([t],i)=>({action:String(i),title:t}))});await nokosu})())});
addEventListener('notificationclose',e=>e.waitUntil(mita(e.notification.tag,'put')));
addEventListener('notificationclick',e=>{const d=e.notification.data,t=e.notification.tag,u=e.action===''?d.url:d.hoka[+e.action][1];e.notification.close();e.waitUntil(Promise.all([mita(t,'put'),/^https:/.test(u)&&clients.openWindow(u)]))});
