(function(){
document.addEventListener('contextmenu',function(e){if(e.target&&e.target.tagName==='IMG')e.preventDefault();});
document.addEventListener('dragstart',function(e){if(e.target&&e.target.tagName==='IMG')e.preventDefault();});
function fit(){var ws=document.querySelectorAll('.pw[data-w]');for(var i=0;i<ws.length;i++){var w=ws[i],p=w.firstElementChild;if(!p)continue;p.style.zoom=(w.clientWidth/parseFloat(w.getAttribute('data-w')));}}
fit();window.addEventListener('resize',fit);window.addEventListener('orientationchange',function(){setTimeout(fit,200)});document.addEventListener('DOMContentLoaded',fit);window.addEventListener('load',fit);
})();