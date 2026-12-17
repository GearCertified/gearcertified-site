/* Shows the chat button; loads nova.js on the first tap. */
(function(){
if(document.getElementById("gcChatBtn"))return;
var b=document.createElement("button");b.type="button";b.id="gcChatBtn";b.className="notranslate";b.setAttribute("translate","no");
b.setAttribute("aria-haspopup","dialog");b.setAttribute("aria-expanded","false");b.setAttribute("aria-label","Chat with Nova, our AI assistant, online");b.setAttribute("title","Chat with us \u2013 we\u2019re online");
b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19v1a2 2 0 0 1-2 2h-3"/><rect x="10" y="20.5" width="4" height="3" rx="1.5" fill="currentColor"/></svg><i class="gcc-on" aria-hidden="true"></i>';
var busy=false;
function load(){if(busy)return;busy=true;var s=document.createElement("script");s.src="nova.js";
s.onload=function(){b.removeEventListener("click",load);b.click()};
s.onerror=function(){busy=false;s.remove()};
document.body.appendChild(s)}
b.addEventListener("click",load);
document.body.appendChild(b);
})();
