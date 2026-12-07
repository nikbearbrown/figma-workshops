// Run via Figma MCP in a new Slides file. Define rowIndex, section and slides from presenter-source.json before executing.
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

const grid=figma.getSlideGrid();
if(grid.length!==rowIndex) throw new Error("Existing slide grid does not match this section");
if(rowIndex>0) figma.createSlideRow();
const built=[];
for(let i=0;i<slides.length;i++){
 const d=slides[i], node=figma.createSlide(rowIndex,i);
 node.name=d[1];
 const W=node.width,H=node.height, k=W/1920;
 const dark=!!d[4], bg=dark?"101010":"F4F3F1", ink=dark?"FFFFFF":"111111";
 node.fills=fill(bg);
 const T=(name,t,x,y,w,s,c,b)=>txt(node,name,t,x*k,y*k,w*k,s*k,c,b);
 const R=(name,x,y,w,h,c)=>shape(node,name,x*k,y*k,w*k,h*k,c);
 R("Northeastern red rule",0,0,1920,18,"C8102E");
 T("Context",d[0],110,86,1400,27,dark?"FF8B9F":"A50C25",true);
 T("Title",d[1],106,155,1650,90,ink,true);
 const cols=i===1||i===2||i===3;
 if(cols){
  d[2].forEach((line,j)=>{
   const x=110+j*864;
   R("Specimen panel "+(j+1),x,420,810,320,"FFFFFF");
   R("Panel rule",x,420,810,8,j?"C8102E":"545454");
   T("Specimen text "+(j+1),line,x+42,479,718,43,"111111",true);
  });
 }else{
  d[2].forEach((line,j)=>{
    R("Step mark "+(j+1),115,441+j*146,18,56,"C8102E");
    T("Takeaway "+(j+1),line,163,437+j*146,1500,44,ink,false);
  });
 }
 if("notes" in node){try{node.notes=d[3]}catch(e){}}
 T("Footer","NORTHEASTERN UNIVERSITY  /  COLLEGE OF ENGINEERING",110,992,1300,24,dark?"EEEEEE":"545454",true);
 T("Number",String(i+1).padStart(2,"0")+" / "+String(slides.length).padStart(2,"0"),1614,992,230,24,dark?"EEEEEE":"545454",true);
 built.push(node);
}
const row=figma.currentPage.children[0].children[rowIndex];row.name=section;
await $fig.done();
for(const [par,p,x,y,w] of items){
 const n=p.node;par.appendChild(n);
 if(w){n.resize(w,n.height);n.textAutoResize="HEIGHT";}
 n.x=x;n.y=y;
}
const invalid=items.filter(([par,p,x,y])=>p.node.x<0||p.node.y<0||p.node.x+p.node.width>par.width+2||p.node.y+p.node.height>par.height+2).map(([,p])=>p.node.name);
return {section,created:built.map(x=>({id:x.id,title:x.name,width:x.width,height:x.height})),invalid};
