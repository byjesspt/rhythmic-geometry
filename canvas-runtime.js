// Adaptador Canvas 2D: disponibiliza apenas as funções p5 usadas pelo sketch.
// O sketch.js original continua editável no p5.js Web Editor.
(() => {
  "use strict";
  let element, interval = 1000 / 24, previous = -Infinity;
  function resize(w,h){
    if (!element) throw new Error("Canvas ainda não criado");
    w = Math.max(1,Math.round(w)); h = Math.max(1,Math.round(h));
    element.width = w; element.height = h;
    window.width=w; window.height=h;
    window.drawingContext=element.getContext("2d");
  }
  window.createCanvas = (w,h) => {
    element=document.createElement("canvas");
    element.setAttribute("aria-label","Visualização audiovisual das polirritmias");
    resize(w,h);
    return { elt:element, parent(target){ target.appendChild(element); return this; } };
  };
  window.resizeCanvas=resize;
  // A obra usa pixelDensity(1) para equilibrar nitidez e desempenho.
  window.pixelDensity=() => 1;
  window.frameRate=fps => { if(Number.isFinite(fps)&&fps>0)interval=1000/fps; };
  window.saveCanvas=(name="rhythmic-geometry",format="png")=>{
    if(!element)return;
    element.toBlob(blob=>{
      if(!blob)return;
      const link=document.createElement("a");
      const url=URL.createObjectURL(blob);
      link.href=url; link.download=name+"."+format;
      document.body.appendChild(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),2000);
    },"image/png");
  };
  function render(now){
    if (now-previous>=interval-1){
      previous=now;
      window.draw();
    }
    requestAnimationFrame(render);
  }
  window.addEventListener("DOMContentLoaded",()=>{
    if(typeof window.setup!=="function"||typeof window.draw!=="function")return;
    window.setup();
    requestAnimationFrame(render);
  },{once:true});
})();
