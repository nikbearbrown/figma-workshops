from pathlib import Path
from urllib.parse import urlsplit,unquote
import html,json,re,subprocess,sys
P=Path(__file__).resolve().parent
W=json.loads((P/'workshops.json').read_text())
e=html.escape
def p(x,cl=''):return f'<p class="{cl}">{e(x)}</p>'
def a(url,x):return f'<a href="{e(url)}">{e(x)}</a>'
def slide(k,t,b,notes,dark=False):
 h='h1' if dark else 'h2'
 return f'<section class="slide{" dark" if dark else ""}" aria-roledescription="slide" data-title="{e(t)}" data-notes="{e(notes)}">{p(k,"kicker")}<{h} tabindex="-1">{e(t)}</{h}>{b}<p class="deck-foot">Northeastern University · College of Engineering · Figma Workshops</p></section>'
def contrast(left,right):
 return '<div class="grid">'+''.join(f'<article class="card"><p class="kicker">{e(k)}</p><h3>{e(t)}</h3>{p(text)}</article>' for k,t,text in (left,right))+'</div>'
def page(title,body,depth=1,deck=False,script=''):
 back='../'*depth
 nav='<progress id="progress" aria-label="Slide progress"></progress><nav id="viewer" aria-label="Slide controls"><button id="back">Previous</button><output id="status" aria-live="polite"></output><button id="next">Next</button><select id="jump" aria-label="Go to slide"></select><button id="toggle" aria-expanded="false" aria-controls="notes">Notes</button><button id="full">Full screen</button></nav><aside id="notes" hidden aria-label="Presenter notes"></aside>' if deck else ''
 code=(f'<script src="{back}deck.js"></script>' if deck else '')+(f'<script>{script}</script>' if script else '')
 return f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(title)}</title><link rel="stylesheet" href="{back}deck.css"><style>textarea{{width:100%;font:inherit;padding:.5em}} .slot{{margin-bottom:1rem}} .wide{{overflow-wrap:anywhere}} @media print{{textarea{{min-height:5em}}}} @media(prefers-reduced-motion:reduce){{*{{animation:none!important}}}}</style></head><body><main>{body}</main>{nav}{code}</body></html>'
files={}
def put(name,body): files[name]=body.rstrip()+'\n'
copyjs="""for (const button of document.querySelectorAll('[data-copy]')) button.onclick=async()=>{
 const box=document.getElementById(button.dataset.copy);
 const text=(box.id==='prompt1' ? document.getElementById('starter').textContent+'\\n\\n' : '')+box.value;
 try{await navigator.clipboard.writeText(text);document.getElementById('copy-status').textContent='Copied. Use only the workshop starter or approved material.'}
 catch{box.value=text;box.focus();box.select();document.getElementById('copy-status').textContent='Selected. Press your keyboard’s Copy shortcut.'}
};
document.getElementById('download').onclick=()=>{
 const fields=['artifact','observation','revision'];
 const parts=fields.flatMap(id=>['## '+document.querySelector('label[for="'+id+'"]').textContent,document.getElementById(id).value.trim(),'']);
 const url=URL.createObjectURL(new Blob([['# '+document.querySelector('h1').textContent,'',...parts].join('\\n')],{type:'text/markdown;charset=utf-8'}));
 const link=document.createElement('a');link.href=url;link.download=document.body.querySelector('main').dataset.result||'breakout-result.md';
 document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
};"""
mcp='https://developers.figma.com/docs/figma-mcp-server/'
edu='https://www.figma.com/education/apply'
mk='https://help.figma.com/hc/en-us/articles/31304529835671-Attach-files-to-a-prompt-in-the-Figma-agent-and-Figma-Make'
for n,title,why,doc,tracks in W:
 menu=''.join(f'<li>{a("../handouts/"+n+"-"+s+".html",label)}</li>' for s,label,*_ in tracks)
 opener=[
 slide('Part A · 0–3 min',title,p(why,'intro')+p('One shared opener · one breakout lab · one whole-group discussion.'),'Lead presenter opens in the main room. No tool installs or account verification during the first 20 minutes.',True),
 slide('Part A · 3–7 min','You already do design work',contrast(('Before','60% completed','Section B; no source count shown.'),('After checking','24 of 48 completed (50%)','Corrected synthetic data. The original denominator was 40.'))+p('What can you check now that you could not check before?','activity'),'Show a buried headline, then swap it for a takeaway. Reveal 24/40 versus 24/48: which question does the audience now ask?'),
 slide('Part A · 7–10 min','Name the audience and the task',p('I make ___ for ___, and they need to ___.','intro')+p('Examples: students need to find a deadline; an audience needs to read a chart; a reviewer needs to try a failure path.'),'Give everyone a minute to pick a real task or use a supplied starter. No building yet.'),
 slide('Part A · 10–12 min','Figma makes design choices visible',p('Example: a new faculty member wants to find AI guidance. Which layout would you try first?','intro')+contrast(('Layout A','Grouped by office','College committees | Teaching support | Student services'),('Layout B','Grouped by task','Find AI guidance | Get an education account | Attend a workshop')),'Show two arrangements of the same three labels. Ask for a first click before revealing yours.'),
 slide('Part A · 12–15 min','MCP connects an assistant to tools',p('Your brief and source files → Claude Code or Codex → Figma MCP → a file you are allowed to use.','intro')+p('MCP is a connection, not an AI model, an account, or a credit pack.')+f'<p>{a(mcp,"Official setup")} · {a(mcp+"write-to-canvas/","Write-to-canvas requirements")}</p>','Show a duplicate frame. Ask for one named edit, then inspect the actual result. Supported write access uses the remote server and appropriate permissions; otherwise use the prepared example.'),
 slide('Part A · 15–17 min','Get Education access ahead of time',p('Apply with your institution address and follow SheerID verification. At Northeastern, try @northeastern.edu rather than the @neu.edu alias; this is local experience, not a guarantee.')+f'<p>{a(edu,"Figma for Education application")}</p>','Check the account, tool availability, permissions and credits before the event. Offer a normal editable Figma copy or paper/HTML fallback, not a sign-up detour.'),
 slide('Part A · 17–20 min','Same task, two workflows',contrast(('External assistant with MCP','Edit an exact frame','Use the project brief and existing Figma frame. Move Find AI guidance into the first position. Open the frame and verify the edit.'),('Figma Make','Try the clickable journey','Use the same brief and design reference. Build a prototype where Find AI guidance opens a labeled demo destination. Verify the link in preview.'))+p('Both can take context. Permissions and usage limits still apply.')+f'<p>{a(mk,"Figma Make attachments and context")}</p>','Show the same example in both forms. Outside-client model usage is separate from Figma access; Make actions can still consume Figma AI credits.'),
 slide('Part B · 20–80 or 20–50 min','Go to your breakout lab',f'<ul>{menu}</ul>'+p('Join one room, open its handout, and do each step while the lead does it.'),'Producer opens staffed rooms only. The lead screenshares; participants copy and run the prompt, build alongside it, and share a result or blocker before rejoining.'),
 slide('Part C · Last 10 minutes','What did you change, and why?',p('Show one result from each room. What did people notice or do? What broke? What would you change next?','intro')+p('Discussion only. Save all lab work before returning.'),'At 80 or 50 minutes rejoin; invite one short example per staffed room, discuss patterns and close on time. No extra build task.')]
 put(f'lectures/{n}.html',page(title,''.join(opener),deck=True))
 for slug,label,starter,draft,rev,check,result,skill in tracks:
  f=f'{n}-{slug}'
  source=f'<p>{a("https://github.com/nikbearbrown/"+skill,"Optional matching skill")}</p>' if skill else f'<p>{a("../../workshop-03-kit-return-lab.md","Original learning lab")}</p>'
  supplemental=''
  if n=='01' and slug=='data-visualization': supplemental=f'<p>{a("../../completion-rates-corrected.csv","Corrected starter CSV")} · {a("../../completion-rates-initial.csv","Superseded CSV for the error check")}</p>'
  plan=p('Standard lab (60 min): 0–8 open starter and show a worked step; 8–30 build along; 30–45 peer test; 45–55 revise and rerun; 55–60 share and save.')
  plan+=p('Compact lab (30 min): 0–4 open prebuilt starter; 4–15 make one scoped edit with the lead; 15–24 check and revise; 24–30 share and save.')
  if n=='03': supplemental+=f'<p>{a("../../workshop-03-facilitator.md","Facilitator examples and scoring (do not reveal the key early)")}</p>'
  demo=[
   slide('Part B · Room '+label,'What we will make',p(why,'intro')+p(result), 'Start with the audience task. Show the target result without pretending the starter has been tested.',True),
   slide('01 · Set up','Open the handout and starter',p(starter,'activity')+f'<p>{a("../handouts/"+f+".html","Participant handout")}</p>'+source+supplemental,'Read the starter aloud. Share only duplicates or fictional inputs. For no write access use a sketch or text equivalent, and label the route used.'),
   slide('02 · Follow along','Run the first prompt together',p(draft,'activity')+p('Pause while everyone copies the prompt and makes their own version.'),'Model your own choice aloud. Participants decide what to keep; do not let the agent decide whether the work succeeds.'),
   slide('03 · Human check','Look for a result that can fail',p(check,'intro')+p(rev,'activity'),'Ask a partner to try without a walkthrough. Keep one concrete observation; if there is no peer, use the named check and mark it self-tested.'),
   slide('04 · Save before rejoining','Share the result or the blocker',p(result,'intro')+plan,'Ask each participant to save their own output with the check and revision. Agree on one example to discuss in the main room.')]
  put(f'labs/{f}.html',page(label,''.join(demo),deck=True))
  inputs=''.join(f'<p><label for="{id}">{e(t)}</label><br><textarea id="{id}" rows="3"></textarea></p>' for id,t in [('artifact','Result, link or attached file'),('observation','Human check: what happened?'),('revision','What I changed, or where I got stuck')])
  hand=f'<article class="slide">{p("Participant handout · Workshop "+n,"kicker")}<h1>{e(label)}</h1>{p(result,"intro")}{plan}<h2>1. Open the starter</h2><p id="starter">{e(starter)}</p>{source}{supplemental if n!="03" else ""}<h2>2. Run this when the lead does</h2><label for="prompt1">Draft prompt</label><textarea id="prompt1" readonly rows="4">{e(draft)}</textarea><p><button type="button" data-copy="prompt1">Copy starter and prompt</button></p><h2>3. Test and revise</h2>{p(check)}<label for="prompt2">Revision prompt</label><textarea id="prompt2" readonly rows="4">{e(rev)}</textarea><p><button type="button" data-copy="prompt2">Copy revision prompt</button> <span id="copy-status" aria-live="polite"></span></p><h2>4. Save and share before returning</h2>{inputs}<p><button id="download" type="button">Download my result notes</button></p>{p("Share your work or partial result using the room lead’s instructions. Do not share private data or publish from the lab.")}<p>{a("../index.html","Back to workshop map")}</p></article>'
  put(f'handouts/{f}.html',page(label,hand,script=copyjs).replace('<main>','<main data-result="'+f+'-result.md">',1))
blocks=[]
for n,title,why,doc,tracks in W:
 tr=''.join(f'<li><strong>{e(label)}</strong>: {a("labs/"+n+"-"+slug+".html","Room-lead slides")} · {a("handouts/"+n+"-"+slug+".html","Handout")}</li>' for slug,label,*_ in tracks)
 blocks.append(f'<article class="slide slot" id="workshop-{n}">{p("Workshop "+n,"kicker")}<h2>{e(title)}</h2>{p(why)}<p>{a("lectures/"+n+".html","Main-room presenter deck")} · {a("../"+doc,"Background and research")}</p><ul>{tr}</ul></article>')
top='<header class="slide dark" style="min-height:0">'+p('Northeastern University · College of Engineering','kicker')+'<h1>Figma workshop teaching kit</h1>'+p('One speaker teaches the concepts. One lead per breakout supervises a follow-along lab. Everyone returns for a discussion.','intro')+f'<p>{a("facilitator.md","Facilitator run of show")}</p></header>'
put('index.html',page('Figma workshop teaching kit',top+''.join(blocks),depth=0))
put('facilitator.md',"""# Facilitator run of show

| Part | 90 minutes | 60 minutes | Who leads |
| --- | --- | --- | --- |
| Shared lecture: everyday design jobs, then Figma, MCP, Education and Make | 0–20 | 0–20 | One main-room presenter |
| Guided breakout lab: demo, follow along, check, revise and save | 20–80 | 20–50 | One instructor or TA per staffed room |
| Discussion only: results, design choices and blockers | 80–90 | 50–60 | Main-room presenter |

The two timing variants preserve the same opening and closing. For 60 minutes give each room the starter and one scoped edit. Participants choose **one** track. Offer only rooms that have a named lead; consolidate low-enrollment rooms or run one common room if understaffed. Schedule no new build during discussion.

## Staff and preflight

- **Presenter:** run the main-room deck through the breakout handoff, then resume at the debrief slide. Do not run account setup live.
- **Producer:** create one room for each staffed track; post each handout in the meeting chat, assign the room leads, and confirm that the presenter can reopen the final slide. Tell everyone where to share a result privately. Test screen sharing, captions, room controls and return flow with the actual meeting account.
- **Room lead:** share the worked example and pause at every prompt so each participant can do it too. Open a duplicate, not a source file. Have participants save one artifact, one observed check and one revision or blocker. Bring one result back with consent rather than publishing anyone’s work.
- **Accessibility and access:** offer a link and a text or keyboard route, captions where supported, and a handout that works without MCP. Do not require breakout participants to get a new account, install an AI client, disclose inputs, or purchase credits during class. A manually edited frame, paper sketch or equivalent text can demonstrate the same design judgment; label what was not tested live.
- **Workshop 3:** do not reveal the fresh case in the shared demo or use AI during the attempt. Use the separately linked facilitator key from the appropriate room deck; score route and reason separately. A fresh case is immediate application, not retention or proof of effectiveness.

## Teams or Zoom

- **Teams:** the organizer should use the desktop app and appoint an eligible in-organization presenter as a breakout-room manager if needed. A room lead can teach in their assigned room without managing all rooms. Rehearse using the actual tenant and participant types. [Microsoft instructions](https://support.microsoft.com/en-us/teams/meetings/manage-breakout-rooms-in-microsoft-teams).
- **Zoom:** enable breakout rooms in meeting settings; have the host or co-host on desktop assign rooms or preassign as appropriate. Rehearse with the actual host account. [Zoom instructions](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0062540).
- **Fallback:** if room assignment fails, use one guided lab in the main room with solo or paired check-ins. Keep the final 10 minutes for discussion.

Near the end of the lab broadcast: “Save your output, check and revision or blocker; we return in two minutes.” In the closing discussion ask what someone could verify, what the participant changed and what got in the way.
""")

# Assemble the three distributions from shared source without runtime shared files.
S=P.parent
folders=['01-educators-and-students','02-design-assistant','03-learning-experience-design']
specimens=json.loads((P/'worked-examples.json').read_text())
repo=S.parent
plans={}
for i,(n,title,why,doc,tracks) in enumerate(W):
 dest=S/folders[i]
 def setfile(k,t):plans[dest/k]=(t.rstrip()+'\n').encode() if isinstance(t,str) else t
 for f in ('deck.css','deck.js'):setfile(f,(P/f).read_bytes())
 for key in ('shared-opening.md','shared-debrief.md'):setfile('notes/'+key,(P/'source'/key).read_text())
 local_overview=(dest/'notes/overview.md')
 assert local_overview.is_file()
 deckName='week-'+n+'-'+folders[i].split('-',1)[1]+'-neu.html'

 setfile('notes/facilitator.md',files['facilitator.md']+
  '\n## This workshop\n\n'+why+'\n\nOpen the [lecture](../slides/'+deckName+'), then use the [track list](../README.md#breakout-tracks). '
  'Choose one room lead per track, share the corresponding handout, and use its worked example to rehearse before class.\n\n'
  'At the end of the breakout, each participant hands in a result, check, and revision or blocker using the agreed private submission channel.\n')
 openhtml=files[f'lectures/{n}.html']
 for slug, *_ in tracks:openhtml=openhtml.replace(f'../handouts/{n}-{slug}.html',f'../handouts/{slug}.html')
 setfile('slides/'+deckName,openhtml)
 lit=[];mrows=[]
 for j,(slug,label,starter,draft,rev,check,result,skill) in enumerate(tracks):
  key=f'{n}-{slug}.html'
  setfile('labs/'+slug+'.md',f'# Worked example: {label}\n\n**Starter.** {starter}\n\n**One possible result, not a live run.** {specimens[i][j]}\n\n**Test before keeping it.** {check}\n\n**Save.** {result}\n')
  t=files['labs/'+key]
  t=t.replace('../handouts/'+key,'../handouts/'+slug+'.html').replace('../../workshop-03-kit-return-lab.md','../notes/kit-return-lab.md').replace('../../workshop-03-facilitator.md','../notes/learning-facilitator.md')
  t=t.replace('../../completion-rates-', '../starters/completion-rates-')
  t=t.replace('Participant handout</a></p>','Participant handout</a> · <a href="'+slug+'.md">Worked example and check</a></p>')
  setfile('labs/week-'+n+'-'+slug+'-neu.html',t)
  t=files['handouts/'+key].replace('../../completion-rates-','../starters/completion-rates-').replace('../../workshop-03-kit-return-lab.md','../notes/kit-return-lab.md')
  setfile('handouts/'+slug+'.html',t)
  lit.append(f'<li><strong>{e(label)}</strong>: {a("labs/week-"+n+"-"+slug+"-neu.html","Room-lead slides")} · {a("handouts/"+slug+".html","Participant handout")}</li>')
  mrows.append(f'| {label} | [Lab deck](labs/week-{n}-{slug}-neu.html) · [Worked example](labs/{slug}.md) | [Follow-along handout](handouts/{slug}.html) |')
 if n=='01':
  for f in ('completion-rates-initial.csv','completion-rates-corrected.csv'):setfile('starters/'+f,(S/f).read_bytes())
 head='<header class="slide dark" style="min-height:0">'+p('Northeastern University · College of Engineering','kicker')+f'<h1>{e(title)}</h1>'+p(why,'intro')+p('90 minutes standard or 60 minutes compact. One shared lecture, one guided breakout per person, then a whole-group discussion.')+'</header>'
 sec='<article class="slide"><h2>Teach the workshop</h2><p>'+a('slides/'+deckName,'Open the presenter deck')+' · '+a('notes/facilitator.md','Facilitator notes')+' · '+a('README.md','Course overview')+'</p><p>'+a('figma/README.md','Native Figma versions and exports')+'</p><h2>Breakout tracks</h2><ul>'+''.join(lit)+'</ul><h2>Final discussion</h2>'+p('Come back to the main room. Share one result, check, revision, or blocker from each room. No new build.')+'</article>'
 setfile('index.html',page(title,head+sec,depth=0))
 extra03='\nFor room leads: [kit-return lab](notes/kit-return-lab.md) and [separate facilitator key](notes/learning-facilitator.md). Do not show the key or fresh case early.\n' if n=='03' else ''
 setfile('README.md',f"""# Workshop {n}: {title}

{why}

**Status:** Teaching draft; not yet run with participants.

To teach from a downloaded copy, open [index.html](index.html) in a browser. It links everything needed to run the workshop. No server is required. Follow the [facilitator guide](notes/facilitator.md) for staffing and the host setup, and use the text or paper route if the live Figma connection is unavailable.

| Session | Standard | Compact | What happens |
| --- | --- | --- | --- |
| Main-room lecture | 0–20 min | 0–20 min | Everyday design work, Figma, MCP, Education and Make. [Presenter slides](slides/{deckName}). |
| Guided breakout | 20–80 min | 20–50 min | One room lead demos while everyone follows the handout. Shorten only this block. |
| Final discussion | 80–90 min | 50–60 min | One example per room; compare what people made and checked. No new work. |

[Native Figma versions and exports](figma/README.md) complement the HTML teaching deck and handouts.

## Breakout tracks

Choose one track. The room lead demonstrates, participants run the same prompts and make their own result, then each saves an artifact or partial result with one check and a revision or blocker before returning.

| Track | Room lead | Participant |
| --- | --- | --- |
"""+'\n'.join(mrows)+f"""

## Notes and preparation

- [Workshop background and research](notes/overview.md)
- [Facilitator run of show](notes/facilitator.md)
- [Opening notes](notes/shared-opening.md) and [discussion notes](notes/shared-debrief.md)
{extra03}"""+'\n'+(P/'related-skills.md').read_text())
if '--check' not in sys.argv:
 for f,b in plans.items():
  f.parent.mkdir(parents=True,exist_ok=True)
  f.write_bytes(b)
else:
 for f,b in plans.items():assert f.read_bytes()==b,f
for f,b in plans.items():
 if f.suffix!='.html':continue
 t=b.decode(); top=f.relative_to(S).parts[0]
 for rel in re.findall(r'(?:href|src)="([^"]+)"',t):
  u=urlsplit(html.unescape(rel))
  if not u.scheme and u.path:
   q=(f.parent/unquote(u.path)).resolve()
   assert q.is_file() and q.is_relative_to(S/top),(f,rel)
 for js in re.findall(r'<script>(.*?)</script>',t,re.S):
  subprocess.run(['node','--check'],input=js,text=True,check=True)
assert sum(f.suffix=='.html' and f.parent.name=='labs' for f in plans)==13
assert sum(f.suffix=='.html' and f.parent.name=='handouts' for f in plans)==13
assert sum(f.suffix=='.html' and f.parent.name=='slides' for f in plans)==3
print('Verified 3 standalone course folders: 3 lecture decks, 13 breakout decks, 13 worked examples, 13 handouts and local navigation.')
