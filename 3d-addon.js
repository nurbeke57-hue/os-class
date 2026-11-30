/* 3D addon: добавляет в «Сабақ таңдау» кнопку, которая открывает 3d.html */
(function(){
  var pick=document.getElementById("kr-pick"),x=document.getElementById("kr-pick-x");
  if(!pick||!x||document.getElementById("kr-go-3d"))return;
  var st=document.createElement("style");
  st.textContent="#d3-box{border:0;margin:0;padding:0;max-width:none;max-height:none;width:100%;height:100%;background:var(--bg);overflow:hidden}#d3-box:not([open]){display:none}#d3-box[open]{display:flex;flex-direction:column}#d3-box::backdrop{background:#000}#d3-bar2{flex:none;display:flex;padding:calc(env(safe-area-inset-top,0px) + .4rem) .8rem .4rem;background:var(--card);border-bottom:1px solid var(--line)}#d3-fr{flex:1;border:0;width:100%;min-height:0;background:var(--bg)}";
  document.head.appendChild(st);
  var b=document.createElement("button");
  b.type="button";b.id="kr-go-3d";b.className="kr-btn kr-opt";
  b.textContent="🌐 3D панорама және виртуалды тур (информатика)";
  pick.insertBefore(b,x);
  var box=document.createElement("dialog");
  box.id="d3-box";box.setAttribute("aria-label","3D панорама және виртуалды тур");
  box.innerHTML='<div id="d3-bar2"><button type="button" class="kr-btn" id="d3-close">← Артқа</button></div><iframe id="d3-fr" title="3D панорама және виртуалды тур" allowfullscreen></iframe>';
  document.body.appendChild(box);
  var fr=document.getElementById("d3-fr"),opener=null;
  b.onclick=function(){opener=document.getElementById("kr-open");pick.close();fr.src="3d.html";box.showModal()};
  document.getElementById("d3-close").onclick=function(){box.close()};
  box.addEventListener("close",function(){fr.src="about:blank";opener&&opener.focus&&opener.focus()});
})();
