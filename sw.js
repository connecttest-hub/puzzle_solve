self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(clients.claim());});
self.addEventListener('notificationclick',function(e){
e.notification.close();
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(function(list){
for(let c of list){if('focus' in c)return c.focus();}
if(clients.openWindow)return clients.openWindow('./connect_chat_v5.html');}));});
