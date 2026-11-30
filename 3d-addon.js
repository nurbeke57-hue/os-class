/* 3D addon: «Сабақ таңдау» терезесіне 3D сабақтарының батырмаларын қосады */
(function(){
  var pick=document.getElementById("kr-pick"),x=document.getElementById("kr-pick-x");
  if(!pick||!x||document.getElementById("d3-box"))return;
  var L=[
    {id:"kr-go-3d", t:"🌐 3D панорама және виртуалды тур (1-сабақ)", f:"3d.html"},
    {id:"kr-go-3d2",t:"🛠️ 3D панорама жасау (2-сабақ)", f:"3d1.html"}
  ];
  var st=document.createElement("style");
  st.textContent="#d3-box{border:0;margin:0;padding:0;max-width:none;max-height:none;width:100%;height:100%;background:var(--bg);overflow:hidden}#d3-box:not([open]){display:none}#d3-box[open]{display:flex;flex-direction:column}#d3-box::backdrop{background:#000}#d3-bar2{flex:none;display:flex;padding:calc(env(safe-area-inset-top,0px) + .4rem) .8rem .4rem;background:var(--card);border-bottom:1px solid var(--line)}#d3-fr{flex:1;border:0;width:100%;min-height:0;background:var(--bg)}";
  document.head.appendChild(st);
  var box=document.createElement("dialog");
  box.id="d3-box";box.setAttribute("aria-label","3D панорама");
  box.innerHTML='<div id="d3-bar2"><button type="button" class="kr-btn" id="d3-close">← Артқа</button></div><iframe id="d3-fr" title="3D панорама" allowfullscreen></iframe>';
  document.body.appendChild(box);
  var fr=document.getElementById("d3-fr"),opener=null;
  L.forEach(function(o){
    var b=document.createElement("button");
    b.type="button";b.id=o.id;b.className="kr-btn kr-opt";b.textContent=o.t;
    pick.insertBefore(b,x);
    b.onclick=function(){opener=document.getElementById("kr-open");pick.close();fr.src=o.f;box.showModal()};
  });
  document.getElementById("d3-close").onclick=function(){box.close()};
  box.addEventListener("close",function(){fr.src="about:blank";opener&&opener.focus&&opener.focus()});
})();
