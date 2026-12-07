// Run via Figma MCP in a new Design file. Define spec from specimen-source.json before executing.
const hex=h=>({r:parseInt(h.slice(0,2),16)/255,g:parseInt(h.slice(2,4),16)/255,b:parseInt(h.slice(4,6),16)/255});
const fill=h=>[{type:"SOLID",color:hex(h)}];
const F=(bold=false)=>({family:"Lato",style:bold?"Bold":"Regular"});
const items=[];
function txt(parent,name,value,x,y,width,size,color,bold=false){
 const p=$fig.text({name,characters:value,fontName:F(bold),fontSize:size,fills:fill(color)});
 items.push([parent,p,x,y,width]);
}
function shape(parent,name,x,y,width,height,c){
 const p=$fig.rectangle({name,width,height,fills:fill(c)});
 items.push([parent,p,x,y,null]);
}

const red="C8102E",ink="151515",gray="545454",pale="F3F2F0",line="DDDBD8";
const frames=[];
for(let i=0;i<spec.length;i++){
 const [week,tag,title,subtitle,cols]=spec[i];
 const f=$fig.frame({name:"Workshop "+week+" / "+tag,width:1280,height:760,x:(i%2)*1352,y:Math.floor(i/2)*832,fills:fill(pale)});
 frames.push(f);
 const T=(n,t,x,y,w,s,c=ink,b=false)=>txt(f,n,t,x,y,w,s,c,b);
 const R=(n,x,y,w,h,c)=>shape(f,n,x,y,w,h,c);
 R("Brand rule",0,0,1280,12,red);T("Category","WORKSHOP "+week+" / "+tag.toUpperCase(),64,49,1150,21,"A50C25",true);
 T("Main title",title,62,94,1170,55,ink,true);
 T("Source caption",subtitle,65,177,1135,25,gray);
 if(!cols.length){
  const x=246,w=760;
  for(let j=0;j<=4;j++){const xx=x+w*j/4;R("Axis tick "+j,xx,290,1,286,line);T("Scale "+j,25*j+"%",xx-18,587,74,17,gray)}
  [[90,18,20,"A"],[50,24,48,"B"]].forEach(([v,num,den,label],j)=>{
   const y=340+130*j;
   T("Section "+label,"Section "+label,64,y+7,160,28,ink,true);R("Bar track "+label,x,y,w,55,"E8E6E3");R("Rate bar "+label,x,y,w*v/100,55,j?"545454":red);
   T("Exact rate "+label,v+"%  ·  "+num+"/"+den,x+w*v/100+14,y+10,208,24,ink,true);
  });
  T("Text equivalent","A has the higher rate. B has more completions.",64,644,1120,26,gray,true);
 }else{
  const gap=20,width=(1152-gap*(cols.length-1))/cols.length;
  cols.forEach((c,j)=>{
   const [h,...rest]=c.split("|");const x=64+j*(width+gap);
   R("Panel "+(j+1),x,274,width,310,"FFFFFF");R("Panel rule",x,274,width,7,j===0?red:gray);
   T("Panel label",h,x+21,301,width-42,22,"A50C25",true);
   rest.forEach((t,k)=>T("Editable line "+(k+1),t,x+21,360+k*62,width-42,cols.length>3?23:27,ink,k===0));
  });
 }
 T("Footer","NORTHEASTERN UNIVERSITY  /  COLLEGE OF ENGINEERING  ·  EDITABLE TEACHING SPECIMEN",64,708,1160,16,gray,true);
}
await $fig.done();
for(const [par,p,x,y,w] of items){const node=p.node;par.node.appendChild(node);if(w){node.resize(w,node.height);node.textAutoResize="HEIGHT"}node.x=x;node.y=y;}
const bad=items.filter(([par,p])=>p.node.x+p.node.width>par.node.width+1||p.node.y+p.node.height>par.node.height+1).map(([,p])=>p.node.name);
return {frames:frames.map(f=>({id:f.node.id,name:f.node.name,editableLayers:f.node.children.length})),bad};
