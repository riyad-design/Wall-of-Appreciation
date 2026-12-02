(function(){
  var COLORS=[["Kuning","#ffe66d"],["Pink","#ffa8cf"],["Mint","#93e6c4"],["Biru","#93cffb"],["Jingga","#ffbb80"],["Ungu","#cdb8ff"]];
  var MOODS=["\uD83D\uDC9B","\uD83D\uDD25","\uD83D\uDE4F","\uD83D\uDE02","\uD83C\uDF89","\u2615"];
  var MAXW=30;
  var KEY="tembok-apresiasi-v1", THEME_KEY="tembok-apresiasi-tema", WP_KEY="tembok-apresiasi-wp", DIM_KEY="tembok-apresiasi-redup", DRAFT_KEY="tembok-apresiasi-draf";
  var $=function(s){return document.querySelector(s)};
  var wall=$("#wall"), form=$("#form"), msg=$("#msg"), who=$("#who"), err=$("#err"), counter=$("#counter"), st=$("#status");
  var sendbtn=$("#sendbtn"), cancelbtn=$("#cancel"), toast=$("#toast"), root=document.documentElement, pad=form;
  var color=COLORS[0][1], mood=MOODS[0], filter="semua", sort="terbaru", query="", editId=null, stT, toastT, undoCb=null;
  var calm=matchMedia("(prefers-reduced-motion: reduce)").matches;

  function say(t){st.textContent=t; clearTimeout(stT); stT=setTimeout(function(){st.textContent="";},5000);}
  function wc(t){t=t.trim(); return t?t.split(/\s+/).length:0;}
  function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
  function fmt(t){
    var d=new Date(t);
    return d.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"short",year:"numeric"})+" pukul "+d.toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"});
  }
  function isMine(n){return n.mine===true||(n.mine===undefined&&!/^s\d$/.test(n.id));}

  function seed(){
    var now=Date.now(), d=86400000;
    return [
      {id:"s1",text:"Terima kasih sudah sabar mengajari dari nol. Magang di sini seru banget!",name:"Rani",color:COLORS[1][1],mood:MOODS[0],r:-2.5,likes:7,liked:false,pinned:true,t:now-5*d},
      {id:"s2",text:"Kopi pagi + standup 10 menit = hari yang mulus.",name:"Dimas",color:COLORS[0][1],mood:MOODS[5],r:2,likes:4,liked:false,t:now-3*d},
      {id:"s3",text:"Jangan takut salah. Yang penting berani bertanya.",name:"Mbak Sari",color:COLORS[2][1],mood:MOODS[2],r:-1,likes:11,liked:false,t:now-2*d},
      {id:"s4",text:"Semangat buat semua yang lagi ngerjain laporan akhir!",name:"Bayu",color:COLORS[3][1],mood:MOODS[1],r:3,likes:5,liked:false,t:now-d}
    ];
  }
  function load(){
    try{var raw=localStorage.getItem(KEY); if(raw){var x=JSON.parse(raw); if(Array.isArray(x)) return x;}}catch(e){}
    return seed();
  }
  var notes=load();
  function save(){try{localStorage.setItem(KEY,JSON.stringify(notes));}catch(e){say("Penyimpanan browser penuh, perubahan tidak tersimpan.");}}

  /* Effects */
  function burst(x,y,count,heart){
    if(calm||!Element.prototype.animate) return;
    for(var i=0;i<count;i++){(function(){
      var el=document.createElement("span"), a=Math.random()*Math.PI*2, d=70+Math.random()*130;
      el.style.cssText="position:fixed;left:"+x+"px;top:"+y+"px;z-index:60;pointer-events:none;"+(heart?"color:#e63462;font-size:16px;line-height:1":"width:8px;height:12px;border-radius:2px;background:"+COLORS[i%6][1]);
      if(heart) el.textContent="\u2665";
      document.body.appendChild(el);
      var dx=Math.cos(a)*d, dy=Math.sin(a)*d;
      el.animate([
        {transform:"translate(0,0) rotate(0deg)",opacity:1},
        {transform:"translate("+dx+"px,"+(dy-60)+"px) rotate("+(Math.random()*540)+"deg)",opacity:1,offset:.55},
        {transform:"translate("+dx*1.1+"px,"+(dy+130)+"px) rotate(900deg)",opacity:0}
      ],{duration:heart?800:1100+Math.random()*500,easing:"cubic-bezier(.2,.8,.4,1)"}).onfinish=function(){el.remove();};
    })();}
  }
  function showToast(text,undoFn){
    $("#toasttxt").textContent=text; undoCb=undoFn; toast.hidden=false;
    clearTimeout(toastT); toastT=setTimeout(function(){toast.hidden=true;},6500);
  }
  $("#undo").addEventListener("click",function(){var f=undoCb; undoCb=null; toast.hidden=true; if(f) f();});
  function copyText(t){
    function fb(){
      var ta=document.createElement("textarea"); ta.value=t; ta.style.cssText="position:fixed;opacity:0"; document.body.appendChild(ta); ta.select();
      try{document.execCommand("copy"); say("Pesan disalin.");}catch(e){say("Gagal menyalin pesan.");} ta.remove();
    }
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){say("Pesan disalin.");},fb);} else fb();
  }

  /* Pickers */
  function setColor(hex){
    color=hex; pad.style.setProperty("--c",hex);
    var i=$('#swatches input[value="'+hex+'"]'); if(i) i.checked=true;
  }
  function setMood(m){
    mood=m||""; document.querySelectorAll("#moods input").forEach(function(i){i.checked=(i.value===mood);});
  }
  COLORS.forEach(function(c,i){
    var l=document.createElement("label");
    l.innerHTML='<input type="radio" name="warna" value="'+c[1]+'"'+(i===0?" checked":"")+' aria-label="'+c[0]+'"><span style="--s:'+c[1]+'"></span>';
    l.firstChild.addEventListener("change",function(){setColor(c[1]);});
    $("#swatches").appendChild(l);
  });
  MOODS.forEach(function(m,i){
    var l=document.createElement("label");
    l.innerHTML='<input type="radio" name="mood" value="'+m+'" aria-label="Suasana '+(i+1)+'"'+(i===0?" checked":"")+'><span>'+m+'</span>';
    l.firstChild.addEventListener("change",function(){mood=m;});
    $("#moods").appendChild(l);
  });
  var chips=$("#chips");
  [["semua","Semua",null]].concat(COLORS.map(function(c){return [c[1],c[0],c[1]];})).forEach(function(f){
    var b=document.createElement("button");
    b.type="button"; b.className="chip"; b.dataset.f=f[0]; b.setAttribute("aria-pressed",f[0]===filter);
    b.innerHTML=(f[2]?'<i style="--s:'+f[2]+'"></i>':"")+f[1];
    b.addEventListener("click",function(){filter=f[0]; syncChips(); render();});
    chips.appendChild(b);
  });
  function syncChips(){chips.querySelectorAll(".chip").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.f===filter);});}
  $("#sort").addEventListener("change",function(e){sort=e.target.value; render();});
  $("#q").addEventListener("input",function(e){query=e.target.value.trim().toLowerCase(); render();});

  /* Render */
  function btn(cls,label,text,fn){
    var b=document.createElement("button"); b.type="button"; if(cls) b.className=cls;
    b.setAttribute("aria-label",label); b.title=label; b.textContent=text; b.addEventListener("click",fn); return b;
  }
  function stats(){return notes.length+" pesan, "+notes.reduce(function(s,n){return s+n.likes;},0)+" suka";}
  function render(mode){
    var list=notes.filter(function(n){
      return (filter==="semua"||n.color===filter)&&(!query||(n.text+" "+n.name).toLowerCase().indexOf(query)>-1);
    });
    list.sort(function(a,b){
      if(!!a.pinned!==!!b.pinned) return b.pinned?1:-1;
      return sort==="suka"?(b.likes-a.likes||b.t-a.t):b.t-a.t;
    });
    $("#total").textContent=stats();
    wall.innerHTML="";
    if(!list.length){
      var e=document.createElement("div"); e.className="empty";
      e.textContent=notes.length?"Tidak ada pesan yang cocok dengan pencarian atau warna ini.":"Tembok masih kosong. Tulis pesan pertama di kertas catatan.";
      wall.appendChild(e); return;
    }
    list.forEach(function(n,i){
      var mine=isMine(n);
      var el=document.createElement("article"); el.className="note"+(n.pinned?" pinned":""); el.dataset.id=n.id;
      el.style.setProperty("--c",n.color); el.style.setProperty("--r",n.r+"deg");
      if(mode==="init"){el.style.setProperty("--d",Math.min(i*0.07,0.8)+"s");}
      else if(mode===n.id){el.style.setProperty("--d","0s");}
      else{el.style.animation="none";}
      el.addEventListener("pointermove",function(ev){
        if(ev.pointerType!=="mouse"||calm) return;
        var b=el.getBoundingClientRect();
        el.style.setProperty("--rx",(-((ev.clientY-b.top)/b.height-.5)*10)+"deg");
        el.style.setProperty("--ry",(((ev.clientX-b.left)/b.width-.5)*12)+"deg");
      });
      el.addEventListener("pointerleave",function(){el.style.setProperty("--rx","0deg"); el.style.setProperty("--ry","0deg");});
      if(mine){var tg=document.createElement("span"); tg.className="tag"; tg.textContent="Pesanmu"; el.appendChild(tg);}
      if(n.mood){var m=document.createElement("span"); m.className="mood"; m.textContent=n.mood; el.appendChild(m);}
      var p=document.createElement("p"); p.className="text"; p.textContent=n.text;
      var foot=document.createElement("div"); foot.className="foot";
      var by=document.createElement("div"); by.className="by";
      var w=document.createElement("div"); w.className="who"; w.textContent=n.name;
      var dt=document.createElement("div"); dt.className="date"; dt.textContent=fmt(n.t)+(n.edited?" (diedit)":"");
      by.appendChild(w); by.appendChild(dt);
      var acts=document.createElement("div"); acts.className="acts";
      var like=btn("like","Suka pesan dari "+n.name,"\u2665 "+n.likes,function(){
        n.liked=!n.liked; n.likes+=n.liked?1:-1;
        like.setAttribute("aria-pressed",n.liked); like.textContent="\u2665 "+n.likes; save();
        $("#total").textContent=stats();
        like.classList.remove("pop"); void like.offsetWidth; like.classList.add("pop");
        if(n.liked){var r=like.getBoundingClientRect(); burst(r.left+r.width/2,r.top,8,true);}
      });
      like.setAttribute("aria-pressed",!!n.liked);
      var pin=btn("pin","Sematkan pesan dari "+n.name,"\uD83D\uDCCC",function(){n.pinned=!n.pinned; save(); render();});
      pin.setAttribute("aria-pressed",!!n.pinned);
      acts.appendChild(like); acts.appendChild(pin);
      acts.appendChild(btn("","Salin pesan dari "+n.name,"\uD83D\uDCCB",function(){copyText(n.text);}));
      if(mine){
        acts.appendChild(btn("","Edit pesanmu","\u270E",function(){startEdit(n);}));
        acts.appendChild(btn("","Hapus pesanmu","\u2715",function(){
          el.classList.add("out");
          setTimeout(function(){
            var idx=notes.indexOf(n); if(idx<0) return;
            notes.splice(idx,1); save(); if(editId===n.id) endEdit(); render();
            showToast("Pesanmu dihapus.",function(){notes.splice(Math.min(idx,notes.length),0,n); save(); render(n.id);});
          },280);
        }));
      }
      foot.appendChild(by); foot.appendChild(acts);
      el.appendChild(p); el.appendChild(foot); wall.appendChild(el);
    });
  }

  /* Composer: word limit, draft, edit mode */
  function updCount(){var n=wc(msg.value); counter.textContent=n+"/"+MAXW+" kata"; counter.classList.toggle("full",n>=MAXW);}
  function saveDraft(){if(editId) return; try{localStorage.setItem(DRAFT_KEY,JSON.stringify({t:msg.value,n:who.value}));}catch(e){}}
  msg.addEventListener("input",function(){
    if(wc(msg.value)>MAXW){
      msg.value=msg.value.trim().split(/\s+/).slice(0,MAXW).join(" ");
      err.textContent="Maksimal "+MAXW+" kata per pesan.";
    }else if(msg.value.trim()){err.textContent="";}
    updCount(); saveDraft();
  });
  who.addEventListener("input",saveDraft);
  msg.addEventListener("keydown",function(e){
    if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault(); form.requestSubmit?form.requestSubmit():form.dispatchEvent(new Event("submit",{cancelable:true}));}
  });
  function startEdit(n){
    editId=n.id; msg.value=n.text; who.value=n.name==="Anonim"?"":n.name;
    setColor(n.color); setMood(n.mood); updCount(); err.textContent="";
    sendbtn.textContent="Simpan perubahan"; cancelbtn.hidden=false;
    form.scrollIntoView({behavior:calm?"auto":"smooth",block:"center"}); msg.focus();
  }
  function endEdit(){
    editId=null; msg.value=""; updCount(); err.textContent="";
    sendbtn.textContent="Tempel di tembok"; cancelbtn.hidden=true;
    try{localStorage.removeItem(DRAFT_KEY);}catch(e){}
  }
  cancelbtn.addEventListener("click",endEdit);
  form.addEventListener("submit",function(e){
    e.preventDefault();
    var text=msg.value.trim();
    if(!text){err.textContent="Tulis pesanmu dulu sebelum menempel."; msg.focus(); return;}
    if(wc(text)>MAXW){err.textContent="Maksimal "+MAXW+" kata per pesan."; return;}
    var name=who.value.trim()||"Anonim", r=sendbtn.getBoundingClientRect();
    if(editId){
      var t=notes.filter(function(x){return x.id===editId;})[0];
      if(t){t.text=text; t.name=name; t.color=color; t.mood=mood; t.edited=true; save(); var id=t.id; endEdit(); render(id); say("Pesanmu diperbarui.");}
      else endEdit();
      return;
    }
    var n={id:uid(),text:text,name:name,color:color,mood:mood,r:+(Math.random()*8-4).toFixed(1),likes:0,liked:false,pinned:false,mine:true,t:Date.now()};
    notes.unshift(n); save();
    filter="semua"; sort="terbaru"; query=""; $("#sort").value="terbaru"; $("#q").value=""; syncChips();
    msg.value=""; updCount(); err.textContent="";
    try{localStorage.removeItem(DRAFT_KEY);}catch(e){}
    render(n.id); burst(r.left+r.width/2,r.top+r.height/2,28,false);
    wall.scrollIntoView({behavior:calm?"auto":"smooth",block:"start"});
  });
  try{var dr=JSON.parse(localStorage.getItem(DRAFT_KEY)||"null"); if(dr){msg.value=dr.t||""; who.value=dr.n||"";}}catch(e){}

  /* Wallpaper from the user's computer */
  var wpEl=$("#wp"), fileIn=$("#wpfile");
  function setWp(data){wpEl.style.backgroundImage='url("'+data+'")'; wpEl.classList.add("on"); document.body.classList.add("has-wp");}
  function clearWp(){wpEl.classList.remove("on"); document.body.classList.remove("has-wp"); try{localStorage.removeItem(WP_KEY);}catch(e){}}
  $("#wpbtn").addEventListener("click",function(){fileIn.click();});
  fileIn.addEventListener("change",function(){
    var f=fileIn.files[0]; if(!f) return;
    if(!/^image\//.test(f.type)){say("File harus berupa gambar (JPG, PNG, atau WebP)."); fileIn.value=""; return;}
    var url=URL.createObjectURL(f), img=new Image();
    img.onload=function(){
      var sc=Math.min(1,1920/Math.max(img.width,img.height)), c=document.createElement("canvas");
      c.width=Math.round(img.width*sc); c.height=Math.round(img.height*sc);
      c.getContext("2d").drawImage(img,0,0,c.width,c.height);
      var data=c.toDataURL("image/jpeg",0.82); URL.revokeObjectURL(url); setWp(data);
      try{localStorage.setItem(WP_KEY,data); say("Wallpaper dipasang dan disimpan.");}
      catch(e){say("Wallpaper dipasang, tapi terlalu besar untuk disimpan. Berlaku sampai halaman ditutup.");}
    };
    img.onerror=function(){URL.revokeObjectURL(url); say("Gambar tidak bisa dibuka. Coba file lain.");};
    img.src=url; fileIn.value="";
  });
  $("#wpreset").addEventListener("click",function(){clearWp(); say("Wallpaper dikembalikan ke tembok polos.");});
  var dim=$("#dim");
  dim.addEventListener("input",function(){
    root.style.setProperty("--dim",dim.value/100);
    try{localStorage.setItem(DIM_KEY,dim.value);}catch(e){}
  });
  try{var dv=localStorage.getItem(DIM_KEY); if(dv!==null) dim.value=dv;}catch(e){}
  root.style.setProperty("--dim",dim.value/100);
  try{var wp=localStorage.getItem(WP_KEY); if(wp) setWp(wp);}catch(e){}

  /* Tools: random spotlight, export, import */
  $("#rand").addEventListener("click",function(){
    var els=wall.querySelectorAll(".note");
    if(!els.length){say("Belum ada pesan untuk disorot."); return;}
    var el=els[Math.floor(Math.random()*els.length)];
    el.scrollIntoView({behavior:calm?"auto":"smooth",block:"center"});
    el.classList.remove("spot"); el.style.animation=""; void el.offsetWidth; el.classList.add("spot");
    setTimeout(function(){el.classList.remove("spot"); el.style.animation="none";},3000);
  });
  $("#export").addEventListener("click",function(){
    var a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([JSON.stringify(notes,null,2)],{type:"application/json"}));
    a.download="tembok-pesan.json"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href);},1000);
    say("Semua pesan diekspor ke tembok-pesan.json.");
  });
  var impIn=$("#impfile");
  $("#import").addEventListener("click",function(){impIn.click();});
  impIn.addEventListener("change",function(){
    var f=impIn.files[0]; impIn.value=""; if(!f) return;
    if(f.size>2000000){say("File terlalu besar untuk diimpor."); return;}
    var rd=new FileReader();
    rd.onload=function(){
      try{
        var arr=JSON.parse(rd.result); if(!Array.isArray(arr)) throw 0;
        var hex=COLORS.map(function(c){return c[1];}), added=0;
        arr.forEach(function(o){
          if(!o||typeof o.text!=="string"||!o.text.trim()) return;
          var id=String(o.id||uid()); if(notes.some(function(x){return x.id===id;})) return;
          notes.push({id:id,text:o.text.trim().split(/\s+/).slice(0,MAXW).join(" "),name:String(o.name||"Anonim").slice(0,24),
            color:hex.indexOf(o.color)>-1?o.color:hex[0],mood:MOODS.indexOf(o.mood)>-1?o.mood:"",
            r:isFinite(o.r)?Math.max(-5,Math.min(5,+o.r)):0,likes:Math.max(0,(+o.likes||0)|0),liked:!!o.liked,pinned:!!o.pinned,
            mine:typeof o.mine==="boolean"?o.mine:undefined,edited:!!o.edited,t:+o.t||Date.now()});
          added++;
        });
        save(); render(); say(added+" pesan berhasil diimpor.");
      }catch(e){say("File tidak valid. Pakai file hasil Ekspor dari tembok ini.");}
    };
    rd.readAsText(f);
  });

  /* Theme */
  var themeBtn=$("#theme");
  function current(){return root.dataset.theme||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");}
  function label(){themeBtn.textContent=current()==="light"?"Mode gelap":"Mode terang";}
  try{var saved=localStorage.getItem(THEME_KEY); if(saved) root.dataset.theme=saved;}catch(e){}
  themeBtn.addEventListener("click",function(){
    var next=current()==="light"?"dark":"light"; root.dataset.theme=next;
    try{localStorage.setItem(THEME_KEY,next);}catch(e){}
    label();
  });
  label(); updCount(); render("init");
})();
