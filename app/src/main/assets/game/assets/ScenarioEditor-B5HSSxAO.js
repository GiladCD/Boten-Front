import{$i as e,Aa as t,Ba as n,Do as r,El as i,Fa as a,Fr as o,Ga as s,Gt as c,Ha as l,Ia as u,Jt as d,La as f,Lr as p,Ma as m,Na as h,Pa as g,Rl as _,Rr as ee,Ut as te,Vr as ne,Wt as re,at as ie,cc as v,cl as ae,dl as y,ec as oe,fo as b,hl as se,kl as x,ml as ce,ot as le,pl as S,ul as C,yo as ue,za as w,zs as de}from"./index-Dkp-oZkG.js";import{D as fe,E as pe,W as me,d as he,k as ge}from"./PlayerPalette-B7dICMST.js";import{Ut as _e,gn as ve,n as ye,r as be}from"./gl-TTdj3G8j.js";import{t as xe}from"./RenderSettings-CRxXDxFH.js";import{t as Se}from"./GameView-DvOYOEo6.js";import{t as Ce}from"./countries-Ci0UFs6g.js";import{t as we}from"./WebGLFrameBuilder-BwPk1_pT.js";import{n as T}from"./WorkerClient-DIu0g0th.js";import{A as E,B as Te,C as Ee,D,E as O,F as De,H as k,I as A,L as Oe,M as j,N as ke,O as M,P as N,R as Ae,S as je,T as Me,U as Ne,V as Pe,_ as P,b as Fe,c as Ie,f as Le,j as F,k as Re,l as ze,m as Be,n as Ve,o as I,r as He,u as Ue,v as We,w as Ge,x as Ke,y as L,z as qe}from"./ScenariosApi-D_dXGiPZ.js";import{n as Je,t as Ye}from"./ReplayCamera-CFgrZPkO.js";import{scenarioGameStart as Xe}from"./ScenarioStart-DwJoP_bv.js";var R=te(class extends re{constructor(e){if(super(e),e.type!==c.PROPERTY&&e.type!==c.ATTRIBUTE&&e.type!==c.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!ie(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===n||t===w)return t;let r=e.element,i=e.name;if(e.type===c.PROPERTY){if(t===r[i])return n}else if(e.type===c.BOOLEAN_ATTRIBUTE){if(!!t===r.hasAttribute(i))return n}else if(e.type===c.ATTRIBUTE&&r.getAttribute(i)===t+``)return n;return le(e),t}});function z(e,t,{terrain:n=!0}={}){if(n){let n=[];e.terrain.forEach((e,t)=>{e!==0&&n.push(t)}),B(n,n.map(t=>e.terrain[t]),t),t({type:`end_terrain_edit`})}let r=e.nations.map(()=>[]);e.owners.forEach((e,t)=>{e!==0&&r[e-1].push(t)}),e.nations.forEach((e,n)=>{t({type:`add_nation`,id:e.id,name:e.name,flag:e.flag}),t({type:`set_nation`,id:e.id,troops:e.troops,gold:e.gold,playable:e.playable}),r[n].length>0&&t({type:`set_owner`,tiles:r[n],owner:e.id})});for(let n of e.structures)t({type:`place_structure`,unit:n.type,tile:n.tile,nation:n.nation,level:n.level});for(let n of e.warships)t({type:`place_warship`,tile:n.tile,nation:n.nation});for(let n of e.alliances)t({type:`add_alliance`,nations:n})}function B(e,t,n,r=Pe){for(let i=0;i<e.length;i+=r)n({type:`set_terrain`,tiles:e.slice(i,i+r),terrain:t.slice(i,i+r)})}var Ze=class{constructor(e,t,n=Pe){this.doc=e,this.send=t,this.terrainBatch=n,this.undoStack=[],this.redoStack=[],this.open=[],this.openTerrain=!1}apply(e){this.run(e),this.redoStack=[]}commit(){this.open.length>0&&this.undoStack.push(this.closeStep())}canUndo(){return this.open.length>0||this.undoStack.length>0}canRedo(){return this.redoStack.length>0}undo(){this.commit();let e=this.undoStack.pop();e!==void 0&&this.redoStack.push(this.applyStep(e))}redo(){let e=this.redoStack.pop();e!==void 0&&this.undoStack.push(this.applyStep(e))}applyStep(e){for(let t of e)this.run(t);return this.closeStep()}run(e){this.open.push(this.applyEdit(e)),e.type===`set_terrain`&&(this.openTerrain=!0)}closeStep(){this.openTerrain&&this.send({type:`end_terrain_edit`});let e=this.open.reverse().flat();return this.open=[],this.openTerrain=!1,e}applyEdit(e){let t=this.doc;switch(e.type){case`add_nation`:{let n=Fe.parse(e.nation),r=e.index??t.nations.length;if(t.nations.some(e=>e.id===n.id))throw Error(`nation ${n.id} already exists`);if(t.nations.length>=400)throw Error(`a scenario has at most 400 nations`);if(r<0||r>t.nations.length)throw Error(`no place ${r} in the nation list`);t.nations.splice(r,0,n);let i=t.owners;for(let e=0;e<i.length;e++)i[e]>r&&i[e]++;return this.send({type:`add_nation`,id:n.id,name:n.name,flag:n.flag}),this.send({type:`set_nation`,id:n.id,troops:n.troops,gold:n.gold,playable:n.playable}),[{type:`remove_nation`,id:n.id}]}case`remove_nation`:{let n=N(t,e.id),r=n+1,i=[],a=t.owners;for(let e=0;e<a.length;e++)a[e]===r?(i.push(e),a[e]=0):a[e]>r&&a[e]--;let o=t.structures.filter(t=>t.nation===e.id);t.structures=t.structures.filter(t=>t.nation!==e.id);let s=this.removeWarships(t=>t.nation===e.id),c=t.alliances.filter(t=>t.includes(e.id));t.alliances=t.alliances.filter(t=>!t.includes(e.id));let[l]=t.nations.splice(n,1);return this.send({type:`remove_nation`,id:e.id}),[{type:`add_nation`,nation:l,index:n},...i.length>0?[{type:`set_owner`,tiles:i,owner:e.id}]:[],...o.map(e=>({type:`place_structure`,structure:e})),...s,...c.map(e=>({type:`add_alliance`,nations:e}))]}case`set_nation`:{let{type:n,id:r,...i}=k.parse(e),a=t.nations[N(t,r)],o=Object.keys(i).filter(e=>i[e]!==void 0),s=Object.fromEntries(o.map(e=>[e,i[e]])),c=Object.fromEntries(o.map(e=>[e,a[e]]));return Object.assign(a,s),this.send({type:n,id:r,...s}),[{type:n,id:r,...c}]}case`set_owner`:{let n=e.owner===null?0:N(t,e.owner)+1;for(let r of e.tiles)if(M(t,r),n!==0&&!E(t.terrain[r]))throw Error(`tile ${r} can't be owned`);let r=new Map;for(let i of e.tiles){let e=t.owners[i];e!==n&&(r.has(e)||r.set(e,[]),r.get(e).push(i),t.owners[i]=n)}let i=this.removeStructures(e=>t.owners[e.tile]!==N(t,e.nation)+1);return this.send({type:`set_owner`,tiles:e.tiles,owner:e.owner}),[...this.ownerEdits(r),...i]}case`place_structure`:{let n=Ke.parse(e.structure);Ge(t,n);let{type:r,...i}=n;return this.send({type:`place_structure`,unit:r,...i}),[{type:`remove_structure`,tile:n.tile}]}case`add_alliance`:{let n=Ee(t,...e.nations);return this.send({type:`add_alliance`,nations:n}),[{type:`remove_alliance`,nations:n}]}case`remove_alliance`:{let n=O(t,...e.nations);if(n===-1)throw Error(`${e.nations.join(` and `)} are not allies`);let[r]=t.alliances.splice(n,1);return this.send({type:`remove_alliance`,nations:r}),[{type:`add_alliance`,nations:r}]}case`set_config`:{let n=L.parse(e.config),r=t.config;t.config=n;let i=n.disabledUnits??[],a=t.structures.filter(e=>i.includes(e.type));t.structures=t.structures.filter(e=>!i.includes(e.type));let o=Te(n)?[]:t.warships;o.length>0&&(t.warships=[]);let s=D(n)?[]:t.alliances;s.length>0&&(t.alliances=[]);for(let e of a)this.send({type:`remove_structure`,tile:e.tile});for(let e of o)this.send({type:`remove_warship`,tile:e.tile});for(let e of s)this.send({type:`remove_alliance`,nations:e});return[{type:`set_config`,config:r},...a.map(e=>({type:`place_structure`,structure:e})),...o.map(e=>({type:`place_warship`,warship:e})),...s.map(e=>({type:`add_alliance`,nations:e}))]}case`remove_structure`:{M(t,e.tile);let n=Ae(t,e.tile);if(n===void 0)throw Error(`tile ${e.tile} has no structure`);return t.structures=t.structures.filter(e=>e!==n),this.send({type:`remove_structure`,tile:e.tile}),[{type:`place_structure`,structure:n}]}case`place_warship`:{let n=je.parse(e.warship);return Me(t,n),this.send({type:`place_warship`,...n}),[{type:`remove_warship`,tile:n.tile}]}case`remove_warship`:{M(t,e.tile);let n=qe(t,e.tile);if(n===void 0)throw Error(`tile ${e.tile} has no warship`);return t.warships=t.warships.filter(e=>e!==n),this.send({type:`remove_warship`,tile:e.tile}),[{type:`place_warship`,warship:n}]}case`set_terrain`:{if(e.tiles.length!==e.terrain.length)throw Error(`${e.tiles.length} tiles but ${e.terrain.length} terrain values`);let n=new Map;e.tiles.forEach((r,i)=>{if(M(t,r),!Re(e.terrain[i]))throw Error(`${e.terrain[i]} is not an authored terrain`);n.set(r,e.terrain[i])});let r=[...n.keys()],i=r.map(e=>t.terrain[e]),a=new Map,o=new Set;for(let[e,r]of n){if(V(t.terrain[e])===V(r))continue;o.add(e);let n=t.owners[e];n!==0&&(a.has(n)||a.set(n,[]),a.get(n).push(e),t.owners[e]=0)}let s=[...this.removeStructures(e=>o.has(e.tile)),...this.removeWarships(e=>o.has(e.tile))],c=[];for(let e=0;e<r.length;e+=this.terrainBatch){let a=r.slice(e,e+this.terrainBatch);for(let e of a)t.terrain[e]=n.get(e);let o=this.removeStructures(e=>e.type===x.Port&&!j(t,e.tile));for(let e of o)s.push(e);c.unshift({type:`set_terrain`,tiles:a,terrain:i.slice(e,e+this.terrainBatch)})}return B(r,[...n.values()],this.send,this.terrainBatch),[...c,...this.ownerEdits(a),...s]}}}removeStructures(e){let t=this.doc.structures.filter(e);return this.doc.structures=this.doc.structures.filter(t=>!e(t)),t.map(e=>({type:`place_structure`,structure:e}))}removeWarships(e){let t=this.doc.warships.filter(e);return this.doc.warships=this.doc.warships.filter(t=>!e(t)),t.map(e=>({type:`place_warship`,warship:e}))}ownerEdits(e){return[...e].map(([e,t])=>({type:`set_owner`,tiles:t,owner:e===0?null:this.doc.nations[e-1].id}))}};function V(e){return e===0?`water`:e===159?`impassable`:`land`}var Qe=32;function H(){return{gameID:`SCENARIO`,lobbyCreatedAt:0,config:{gameMap:C,gameMapSize:S.Normal,gameMode:ce.FFA,gameType:se.Singleplayer,difficulty:y.Medium,nations:`disabled`,bots:0,donateGold:!1,donateTroops:!1,infiniteGold:!1,infiniteTroops:!1,instantBuild:!1,randomSpawn:!1},players:[]}}function U(e,t){let n=(e,t)=>({width:e,height:t,num_land_tiles:0});return{id:`Scenario`,name:`Scenario`,translation_key:`map.scenario`,categories:[`fictional`],nations:[],map:n(e,t),map4x:n(e/2,t/2),map16x:n(e/4,t/4)}}function $e(e,t){let n=(e,t)=>new Uint8Array(e*t).fill(Qe);return{map:C,mapSize:S.Normal,manifest:U(e,t),mapBin:n(e,t),map4xBin:n(e/2,t/2)}}function et(e,t){let{width:n,height:r}=t.manifest.map;if(!F(n,r))throw Error(`a ${n}x${r} map can't be a scenario`);let i=A(e,n,r);t.mapBin.forEach((e,t)=>{i.terrain[t]=Ne(e)});let a=U(n,r);return a.map.num_land_tiles=t.manifest.map.num_land_tiles,a.map4x.num_land_tiles=t.manifest.map4x.num_land_tiles,{doc:i,files:{map:C,mapSize:S.Normal,manifest:a,mapBin:t.mapBin,map4xBin:t.map4xBin}}}async function tt(e,t,n){let r=await t(n??$e(e.width,e.height));return z(e,r,{terrain:n===void 0}),r}function nt(e){return e&128?(e&31)==31?2:1:0}var W=Uint8Array.from({length:256},(e,t)=>nt(t));W.map(e=>1<<e);function rt(e,t,n,r){let i=Math.max(1,Math.floor(t/2)),a=Math.max(1,Math.floor(n/2)),o=new Uint8Array(i*a*4);for(let s=0;s<a;s++){let a=Math.min(2*s,n-1)*t;for(let n=0;n<i;n++){let c=a+Math.min(2*n,t-1),l=e[c],u=W[l];if(u===2)continue;let d=(l&64)!=0,f,p,m,h=255;if(u===0)if(h=0,d)[f,p,m]=[100,143,255];else{let e=Math.min(l&31,10);[f,p,m]=[71-e,133-e,181-e]}else{let e=r?r[c]:2*(l&31);d?[f,p,m]=[204,203,158]:e<20?[f,p,m]=[190,220-e,138]:e<40?[f,p,m]=[200+e,183+e,138+e]:f=p=m=230+(e>>2)}let g=(s*i+n)*4;o[g]=f,o[g+1]=p,o[g+2]=m,o[g+3]=h}}return{rgba:o,width:i,height:a}}function it(e,t,n){let r=new Uint8Array(t*n),i=new Uint8Array(t*n),{pix:a}=e,o=null;if(e.kind===`nrgba8`){o=new Uint8Array(256*256);for(let e=0;e<256;e++)for(let t=0;t<256;t++)o[e*256+t]=Math.floor(t*257*e/255)>>8}let s=e.kind===`rgba64`?8:0;for(let c=0;c<n;c++){let n=c*e.width*4,l=c*t;for(let e=0;e<t;e++,n+=4,l++){let e=a[n+3]>>s,t=a[n]>>s,c=a[n+1]>>s,u=a[n+2]>>s;if(o!==null){let n=e*256;t=o[n+t],c=o[n+c],u=o[n+u]}if(e<20||u===106)continue;if(t===0&&c===0&&u===0){r[l]=159;continue}let d=Math.min(200,Math.max(140,u))-140;i[l]=d,r[l]=128|d+1>>1}}return{terrain:r,elevation:i}}function at(e,t){let n=e=>Math.min(P,e-e%4),r={width:n(e),height:n(t)};return r.width<100||r.height<100?null:r}function ot(e,t,n,r){let i=A(e,t,n);return i.terrain.set(it({kind:`nrgba8`,width:t,height:n,pix:r},t,n).terrain),i}function st(e,t,n){let r=new OffscreenCanvas(t,n).getContext(`2d`,{willReadFrequently:!0});if(r===null)throw Error(`no 2d canvas`);r.drawImage(e,0,0);let{data:i}=r.getImageData(0,0,t,n);return new Uint8Array(i.buffer,i.byteOffset,i.length)}function ct(e){return createImageBitmap(e,{colorSpaceConversion:`none`,premultiplyAlpha:`none`})}async function G(e,t,{scenario:n,gitCommit:r,startEngine:i=ut,renderThumbnail:a=pt}){let o=structuredClone(e),s=await t({type:`export_terrain`});if(s===void 0)throw Error(`export_terrain wrote no files`);let c=await i(lt(o),dt(s)),l;try{let e=[];z(o,t=>e.push(c.command(t)),{terrain:!1}),e.push(c.command({type:`finalize`})),await Promise.all(e),l=await c.snapshot(r)}finally{c.close()}return Be({header:{scenario:n,engineCommit:r,nations:o.nations.map(({id:e,name:t,flag:n,playable:r})=>({id:e,name:t,flag:n,playable:r}))},files:s,snapshot:l,thumbnail:await a(s)})}function lt(e){let t=H();return{...t,config:{...t.config,...e.config}}}async function ut(e,t){let n=new T(e,void 0,void 0,t);return await n.initialize(),{command:e=>n.editorCommand(e),snapshot:e=>n.snapshot(e),close:()=>n.cleanup()}}function dt(e){return{...e,mapBin:e.mapBin?.slice(),map4xBin:e.map4xBin?.slice(),map16xBin:e.map16xBin?.slice()}}function ft(e){let{width:t,height:n}=e.manifest.map4x,{rgba:r}=rt(e.map4xBin,t,n);return new Uint8ClampedArray(r.buffer)}async function pt(e){let t=ft(e),n=Math.max(1,Math.floor(e.manifest.map4x.width/2)),r=new OffscreenCanvas(n,t.length/4/n);r.getContext(`2d`).putImageData(new ImageData(t,n,r.height),0,0);let i=await r.convertToBlob({type:`image/webp`,quality:.45});if(i.type!==`image/webp`)throw Error(`this browser can't encode a webp thumbnail`);return new Uint8Array(await i.arrayBuffer())}function mt(e,t,n,r,i,a,o){let s=[],c=new Set,l=Math.abs(n-e),u=-Math.abs(r-t),d=e<n?1:-1,f=t<r?1:-1,p=l+u,m=e,h=t;for(;ht(s,c,m,h,i,a,o),!(m===n&&h===r);){let e=2*p;e>=u&&(p+=u,m+=d),e<=l&&(p+=l,h+=f)}return s}function ht(e,t,n,r,i,a,o){let s=i*i+i,c=Math.max(0,n-i),l=Math.min(a-1,n+i),u=Math.max(0,r-i),d=Math.min(o-1,r+i);for(let i=u;i<=d;i++){let o=i-r;for(let r=c;r<=l;r++){let c=r-n;if(c*c+o*o>s)continue;let l=i*a+r;if(t!==null){if(t.has(l))continue;t.add(l)}e.push(l)}}}var K=class{constructor(e,t,n,r){this.editor=e,this.radius=t,this.changes=n,this.edit=r,this.last=null,this.pending=new Set,this.changed=!1}moveTo(e,t){let{width:n,height:r}=this.editor.doc,i=this.last??{x:e,y:t},a=mt(i.x,i.y,e,t,this.radius,n,r);for(let e of a)this.changes(e)&&this.pending.add(e);this.last={x:e,y:t}}flush(){if(this.pending.size===0)return;let e=[...this.pending];this.pending.clear(),this.editor.apply(this.edit(e)),this.changed=!0}end(){return this.flush(),this.editor.commit(),this.changed}},gt=class extends K{constructor(e,t,n){let{doc:r}=e;super(e,n,e=>r.terrain[e]!==t,e=>({type:`set_terrain`,tiles:e,terrain:e.map(()=>t)}))}},_t=class extends K{constructor(e,t,n){let{doc:r}=e;super(e,n,e=>{let n=r.owners[e];return t===null?n!==0:E(r.terrain[e])&&(n===0||r.nations[n-1].id!==t)},e=>({type:`set_owner`,tiles:e,owner:t}))}};function vt(e,t,n,r,i,a){let o=yt(e,t,a);if(o!==null)return o;if(e.config.disabledUnits?.includes(n))return`disabled`;if(n===x.Warship)return i===null?`no_nation`:e.terrain[t]===0?e.warships.length>=1e3?`too_many`:{type:`place_warship`,warship:{nation:i,tile:t}}:`land`;let s=e.owners[t];return s===0?`unowned`:n===x.Port&&!j(e,t)?`no_shore`:{type:`place_structure`,structure:{type:n,tile:t,nation:e.nations[s-1].id,level:n===x.DefensePost?1:r}}}function yt(e,t,n){let r=t%e.width,i=Math.floor(t/e.width),a=null,o=n*n,s=t=>{let n=t%e.width-r,a=Math.floor(t/e.width)-i,s=n*n+a*a;return s>o?!1:(o=s,!0)};for(let t of e.structures)s(t.tile)&&(a={type:`remove_structure`,tile:t.tile});for(let t of e.warships)s(t.tile)&&(a={type:`remove_warship`,tile:t.tile});return a}var bt=1.0015,q=50,J=8,xt=10,Y=100,St={[x.City]:`unit_type.city`,[x.DefensePost]:`unit_type.defense_post`,[x.SAMLauncher]:`unit_type.sam_launcher`,[x.MissileSilo]:`unit_type.missile_silo`,[x.Port]:`unit_type.port`,[x.Factory]:`unit_type.factory`,[x.SonarStation]:`unit_type.sonar_station`,[x.OilRig]:`unit_type.oil_rig`,[x.Warship]:`unit_type.warship`},Ct={disabled:`scenario_editor.unit_disabled`,unowned:`scenario_editor.structure_unowned`,no_shore:`scenario_editor.structure_no_shore`,no_nation:`scenario_editor.warship_no_nation`,land:`scenario_editor.warship_land`,too_many:`scenario_editor.warship_too_many`},wt=[[x.City,`unit_type.city`],[x.DefensePost,`unit_type.defense_post`],[x.Port,`unit_type.port`],[x.Warship,`unit_type.warship`],[x.TransportShip,`unit_type.boat`],[x.MissileSilo,`unit_type.missile_silo`],[x.SAMLauncher,`unit_type.sam_launcher`],[x.AtomBomb,`unit_type.atom_bomb`],[x.HydrogenBomb,`unit_type.hydrogen_bomb`],[x.MIRV,`unit_type.mirv`],[x.Factory,`unit_type.factory`]],Tt=5,X=Ce.filter(e=>e.code!==`xx`&&e.restricted!==!0),Et={unauthorized:`scenario_editor.error_unauthorized`,entitlement:`scenario_editor.error_entitlement`,limit:`scenario_editor.error_limit`,conflict:`scenario_editor.error_conflict`,rejected:`scenario_editor.error_rejected`,not_found:`scenario_editor.draft_not_found`,request_failed:`scenario_editor.error_request_failed`};function Z(e){return r(Et[e])}var Q=1e3;function Dt(e){return{...e,mapBin:e.mapBin?.slice(),map4xBin:e.map4xBin?.slice()}}var $=class extends f{constructor(...t){super(...t),this.draftId=null,this.status=`start`,this.error=``,this.drafts=[],this.listError=``,this.localDrafts=[],this.moving=null,this.name=``,this.width=Q,this.height=Q,this.stockMap=``,this.stockSize=null,this.doc=null,this.tool=`pan`,this.terrainKind=`land`,this.elevation=0,this.brushRadius=2,this.unitType=x.City,this.structureLevel=1,this.unitProblem=null,this.nationId=null,this.playMenu=!1,this.settingsOpen=!1,this.settingsRemoved=null,this.starting=!1,this.publishing=!1,this.publishedVersion=null,this.editor=null,this.sessionDoc=null,this.saver=null,this.session=null,this.camera=null,this.gestures=null,this.stroke=null,this.pendingClick=null,this.hover=null,this.hudBus=new e,this.abort=new AbortController}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`keydown`,e=>this.onKey(e),{signal:this.abort.signal}),window.addEventListener(`beforeunload`,e=>{this.saver?.pending()&&e.preventDefault()},{signal:this.abort.signal}),this.draftId===null?this.listDrafts():this.openDraft(this.draftId)}disconnectedCallback(){super.disconnectedCallback(),this.abort.abort(),this.saver?.flush(),this.endSession()}async listDrafts(){let[e,t]=await Promise.all([I(),Le.list().catch(e=>(console.error(`scenario editor: listing local drafts failed:`,e),[]))]);typeof e==`string`?(this.drafts=[],this.listError=Z(e)):(this.drafts=e,this.listError=``),this.localDrafts=t}async moveDraft(e){if(this.moving===null){this.moving=e;try{let n=await ze(e);typeof n==`string`&&t(Z(n))}catch(e){console.error(`scenario editor: moving the draft failed:`,e),t(r(`scenario_editor.move_failed`))}finally{this.moving=null}await this.listDrafts()}}async openDraft(e){this.status=`loading`;try{let t=await Ie(e);if(this.abort.signal.aborted)return;if(typeof t==`string`){this.fail(Z(t));return}let n=t??await this.blankDraft(e);if(this.abort.signal.aborted)return;if(typeof n==`string`){this.fail(Z(n));return}this.setDraft(e);let r=this.startSession(n);t===null&&this.saveDraft(),await r}catch(e){console.error(`scenario editor: opening the draft failed:`,e),this.fail(r(`scenario_editor.open_failed`))}}async blankDraft(e){let t=await I();if(typeof t==`string`)return t;let n=t.find(t=>t.id===e);if(n===void 0)return`not_found`;let r=A(n.name,Q,Q);return{...r,meta:{...r.meta,description:n.description}}}async createBlank(){if(!F(this.width,this.height))return;let e=A(this.draftName(),this.width,this.height);await this.create(async()=>({doc:e}))}async createFromStock(){let e=_.find(e=>e.type===this.stockMap);e!==void 0&&await this.create(async()=>et(this.draftName(),await ee(p,e.type,S.Normal)))}async create(e){this.status=`loading`;try{let{doc:t,files:n}=await e(),r=await He(t.meta);if(this.abort.signal.aborted)return;if(typeof r==`string`){this.fail(Z(r));return}this.setDraft(r.id);let i=this.startSession(t,n);this.saveDraft(),await i}catch(e){console.error(`scenario editor: creating the draft failed:`,e),this.fail(r(`scenario_editor.create_failed`))}}draftName(){return this.name.trim()||r(`scenario_editor.untitled`)}setDraft(e){this.draftId=e,this.saver=new Ve(e,()=>this.editor?.doc??this.sessionDoc,()=>this.requestUpdate()),history.replaceState(history.state,``,window.location.pathname+window.location.search+d(e))}fail(e){this.endSession(),this.error=e,this.status=`error`}async pickStockMap(e){this.stockMap=e,this.stockSize=null;let t=_.find(t=>t.type===e);if(t!==void 0)try{let{width:n,height:r}=(await o(t.type)).map;this.stockMap===e&&(this.stockSize={width:n,height:r})}catch(e){console.error(`scenario editor: loading the map's manifest failed:`,e)}}async resize(){let e=this.doc,t=this.draftId;if(!(e===null||t===null||this.starting)&&F(this.width,this.height)&&!(this.width===e.width&&this.height===e.height)){this.endStroke(),this.status=`loading`;try{let t=Oe(e,this.width,this.height),n=this.startSession(t);this.saveDraft(),await n}catch(e){console.error(`scenario editor: resizing failed:`,e),this.fail(r(`scenario_editor.open_failed`))}}}async createFromHeightmap(e){let n=e.files?.[0];if(e.value=``,n===void 0||this.status!==`start`)return;let i,a=null;try{a=await ct(n);let e=at(a.width,a.height);if(e===null){t(r(`scenario_editor.import_heightmap_too_small`,{width:a.width,height:a.height,min:100}));return}let{width:o,height:s}=e;i=ot(this.draftName(),o,s,st(a,o,s))}catch(e){console.error(`scenario editor: reading the heightmap failed:`,e),t(r(`scenario_editor.import_heightmap_failed`));return}finally{a?.close()}this.status!==`start`||this.abort.signal.aborted||await this.create(async()=>({doc:i}))}undoOrRedo(e){let t=this.editor;t===null||this.status!==`ready`||this.starting||this.stroke===null&&((e?!t.canRedo():!t.canUndo())||(e?t.redo():t.undo(),this.settingsRemoved=null,this.saveDraft(),this.requestUpdate()))}saveDraft(){this.saver?.changed()}selectedNation(){return this.doc?.nations.find(e=>e.id===this.nationId)??null}applyEdit(e){let t=this.editor;t===null||this.status!==`ready`||this.starting||(this.endStroke(),this.settingsRemoved=null,t.apply(e),t.commit(),this.saveDraft(),this.requestUpdate())}addNation(){let e=this.doc;if(e===null||e.nations.length>=400)return;let t=De(e,e=>r(`scenario_editor.new_nation_name`,{n:e}));this.applyEdit({type:`add_nation`,nation:t}),this.nationId=t.id}setNation(e,t){let n={type:`set_nation`,id:e.id,...t};if(Object.keys(t).every(n=>t[n]===e[n])||!k.safeParse(n).success){this.requestUpdate();return}this.applyEdit(n)}onKey(e){let t=e.target;if(t instanceof HTMLInputElement&&(t.type===`text`||t.type===`number`))return;let n=t instanceof HTMLInputElement||t instanceof HTMLSelectElement;if(!e.metaKey&&(e.key===`[`||e.key===`]`)){if(n)return;this.setBrushRadius(this.brushRadius+(e.key===`]`?1:-1));return}if(!(e.ctrlKey||e.metaKey)||e.altKey)return;let r=e.key.toLowerCase();if(r===`z`)this.undoOrRedo(e.shiftKey);else if(r===`y`)this.undoOrRedo(!0);else return;e.preventDefault()}onPlay(){let e=this.doc?.nations.filter(e=>e.playable)??[];e.length===1?this.testPlay(e[0].id):this.playMenu=!this.playMenu,this.playMenu&&(this.settingsOpen=!1)}toggleSettings(){this.settingsOpen=!this.settingsOpen,this.settingsRemoved=null,this.settingsOpen&&(this.playMenu=!1)}setSetting(e,t){let n=this.doc;if(n===null)return;let r={...n.config,[e]:t};if(t===void 0&&delete r[e],JSON.stringify(t)===JSON.stringify(n.config[e])||!L.safeParse(r).success){this.requestUpdate();return}let i=this.counts(n);this.applyEdit({type:`set_config`,config:r});let a=this.counts(n),o={structures:i.structures-a.structures,warships:i.warships-a.warships,alliances:i.alliances-a.alliances};this.settingsRemoved=Object.values(o).some(e=>e>0)?o:null}counts(e){return{structures:e.structures.length,warships:e.warships.length,alliances:e.alliances.length}}async testPlay(e){let n=this.editor,i=this.session?.worker??null,a=this.draftId,o=this.saver;if(!(n===null||i===null||a===null||o===null)&&!(this.status!==`ready`||this.starting)){this.endStroke(),this.playMenu=!1,this.starting=!0;try{let r=await o.flush();if(r!==null){t(Z(r));return}let c=await G(n.doc,e=>i.editorCommand(e),{scenario:{id:a,version:0},gitCommit:v.gitCommit()}),l=document.querySelector(`username-input`),u=await Xe(c,e,{username:(l?.resolvedName()??s()).name,clanTag:l?.getClanTag()??null});if(this.abort.signal.aborted)return;ue(d(a)),this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:u,bubbles:!0,composed:!0,cancelable:!0}))}catch(e){console.error(`scenario editor: test play failed:`,e),t(r(`scenario_editor.play_failed`))}finally{this.starting=!1}}}async publish(){let e=this.editor,n=this.session?.worker??null,i=this.draftId,a=this.saver;if(!(e===null||n===null||i===null||a===null)&&!(this.status!==`ready`||this.starting)){this.endStroke(),this.playMenu=!1,this.starting=!0,this.publishing=!0;try{let r=await a.flush();if(r!==null){t(Z(r));return}let o=await I();if(typeof o==`string`){t(Z(o));return}let s=o.find(e=>e.id===i);if(s===void 0){t(Z(`not_found`));return}let c=(s.latestVersion??0)+1,l=await Ue(i,await G(e.doc,e=>n.editorCommand(e),{scenario:{id:i,version:c},gitCommit:v.gitCommit()}));if(this.abort.signal.aborted)return;if(typeof l==`string`){t(Z(l));return}this.publishedVersion=l.version}catch(e){console.error(`scenario editor: publishing failed:`,e),t(r(`scenario_editor.publish_failed`))}finally{this.starting=!1,this.publishing=!1}}}async startSession(e,t){this.endSession(),this.status=`loading`,this.sessionDoc=e,this.doc=null,this.editor=null,this.width=e.width,this.height=e.height;let n={abort:new AbortController,worker:null,view:null,canvas:null,rafId:null};this.session=n;let{signal:r}=n.abort;if(await Promise.all([be(),this.updateComplete]),r.aborted)return;let i=new de,a=H(),o=new ve(a.config,!1),s=null,c=null,l=this.querySelector(`player-info-overlay`),u=await tt(e,async e=>{let t=await ne(Dt(e),{oilPockets:!1});if(r.aborted)throw new DOMException(`closed`,`AbortError`);let u=new T(a,void 0,void 0,e);if(n.worker=u,await u.initialize(),r.aborted)throw u.cleanup(),new DOMException(`closed`,`AbortError`);let d=new Se(u,o,t,void 0,``,null,a.gameID,[]);return s=d,c=this.createView(n,t.gameMap,d,o,i),u.start(e=>{if(`errMsg`in e){console.error(`scenario editor: engine error:`,e.errMsg);return}d.update(e),c?.update(d),l?.tick()}),e=>{u.editorCommand(e).catch(t=>{console.error(`scenario editor: command failed:`,e.type,t)})}},t).catch(e=>{if(r.aborted)return null;throw e});u===null||r.aborted||(this.editor=new Ze(e,u),this.settingsRemoved=null,this.doc=e,this.status=`ready`,l!==null&&s!==null&&(l.game=s,l.eventBus=this.hudBus,l.transform=this.transform(n.canvas),l.init()))}createView(e,t,n,r,i){let a=t.width(),o=t.height(),s=document.createElement(`canvas`);s.className=`absolute inset-0 w-full h-full`,this.querySelector(`#scenario-editor-canvas`).replaceChildren(s),e.canvas=s;let c=xe();he(c,i.graphicsOverrides());let l=null,u;try{u=new ye(s,{mapWidth:a,mapHeight:o,unitTypes:[...me],players:[],maxPlayers:1024},()=>{let e=new Uint8Array(a*o);for(let n=0;n<e.length;n++)e[n]=t.terrainByte(n);return e},new Float32Array(4096*2*4),r,c,e=>(l=e,0),()=>{l=null})}catch(e){throw e instanceof fe&&ge(e.glStatus),e}e.view=u;let d=new we(u);u.onContextRestored=()=>d.restoreContext(n);let f=new Je(a,o);f.fit(s.clientWidth,s.clientHeight),this.camera=f,this.gestures=new Ye(f);let p=null,m=t=>{f.step(p===null?0:t-p),p=t,u.setCameraState(f.x,f.y,f.zoom*pe());let n=l;l=null,n?.(t),e.rafId=requestAnimationFrame(m),this.stroke?.confirmed&&this.stroke.brush.flush(),this.placeBrushPreview(s)};return e.rafId=requestAnimationFrame(m),d}transform(e){return{screenToWorldCoordinates:(t,n)=>{let r=e.getBoundingClientRect(),i=this.camera.worldAt(t-r.left,n-r.top,r.width,r.height);return new ae(Math.floor(i.x),Math.floor(i.y))}}}endSession(){let t=this.session;t!==null&&(this.session=null,t.abort.abort(),t.rafId!==null&&cancelAnimationFrame(t.rafId),t.view?.dispose(),t.canvas?.remove(),t.worker?.cleanup(),this.stroke=null,this.pendingClick=null,this.camera=null,this.gestures=null,this.hudBus=new e)}onPointerDown(e){let t=e.currentTarget;t.setPointerCapture(e.pointerId);let n=t.getBoundingClientRect(),r=e.clientX-n.left,i=e.clientY-n.top,a=this.stroke;if(a!==null)a.confirmed?this.endStroke():this.stroke=null,this.gestures?.down(a.pointerId,a.x,a.y);else if(this.tool===`units`)this.pendingClick=e.button===0&&this.gestures?.active===!1?{pointerId:e.pointerId,x:r,y:i}:null;else if(this.tool!==`pan`&&e.button===0&&this.gestures?.active===!1&&this.startStroke(e.pointerId,e.pointerType!==`touch`,r,i,n))return;this.gestures?.down(e.pointerId,r,i)}startStroke(e,t,n,r,i){let a=this.editor;if(a===null||this.status!==`ready`||this.starting)return!1;this.settingsRemoved=null;let o=this.terrainKind===`water`?0:this.terrainKind===`land`?ke(this.elevation):159,s=this.tool===`terrain`?new gt(a,o,this.brushRadius):new _t(a,this.selectedNation()?.id??null,this.brushRadius);return this.stroke={pointerId:e,brush:s,x:n,y:r,startX:n,startY:r,confirmed:t},this.paint(n,r,i),!0}paint(e,t,n){let r=this.stroke,i=this.camera;if(r===null||i===null)return;r.x=e,r.y=t;let a=i.worldAt(e,t,n.width,n.height);r.brush.moveTo(Math.floor(a.x),Math.floor(a.y))}endStroke(){let e=this.stroke;e!==null&&(this.stroke=null,e.brush.end()&&this.saveDraft(),this.requestUpdate())}onPointerMove(e){let t=e.currentTarget.getBoundingClientRect();this.hover={x:e.clientX-t.left,y:e.clientY-t.top};let n=this.pendingClick;n?.pointerId===e.pointerId&&Math.hypot(this.hover.x-n.x,this.hover.y-n.y)>J&&(this.pendingClick=null);let r=this.stroke;if(r?.pointerId===e.pointerId){if(e.buttons&1){let{x:e,y:n}=this.hover;Math.hypot(e-r.startX,n-r.startY)>J&&(r.confirmed=!0),this.paint(e,n,t);return}this.endStroke(),this.gestures?.down(e.pointerId,this.hover.x,this.hover.y)}let i=this.gestures;this.status===`ready`&&i?.active===!1&&this.hudBus.emit(new _e(e.clientX,e.clientY)),i?.move(e.pointerId,e.clientX-t.left,e.clientY-t.top,t.width,t.height)}onPointerCancel(e){this.pendingClick=null,this.stroke?.pointerId===e.pointerId&&!this.stroke.confirmed&&(this.stroke=null),this.onPointerUp(e)}onPointerUp(e){this.stroke?.pointerId===e.pointerId&&this.endStroke();let t=this.pendingClick;if(t?.pointerId===e.pointerId){this.pendingClick=null;let n=e.currentTarget.getBoundingClientRect();this.clickUnit(t.x,t.y,n)}this.gestures?.up(e.pointerId),e.pointerType!==`mouse`&&(this.hover=null)}clickUnit(e,t,n){let r=this.doc,i=this.camera;if(r===null||i===null)return;let a=i.worldAt(e,t,n.width,n.height),o=Math.floor(a.x),s=Math.floor(a.y);if(o<0||s<0||o>=r.width||s>=r.height)return;let c=vt(r,s*r.width+o,this.placedType(r),this.structureLevel,this.selectedNation()?.id??null,xt/i.zoom);if(typeof c==`string`){this.unitProblem=c;return}this.unitProblem=null,this.applyEdit(c)}setBrushRadius(e){this.brushRadius=Math.max(0,Math.min(q,e))}placeBrushPreview(e){let t=this.brushPreview,n=this.camera,r=this.hover;if(t===null)return;if(this.tool===`pan`||r===null||n===null){t.style.display=`none`;return}let i=e.clientWidth,a=e.clientHeight,o=n.worldAt(r.x,r.y,i,a),s=(Math.floor(o.x)+.5-n.x)*n.zoom+i/2,c=(Math.floor(o.y)+.5-n.y)*n.zoom+a/2,l=(2*(this.stroke?.brush.radius??(this.tool===`units`?0:this.brushRadius))+1)*n.zoom;t.style.display=`block`,t.style.left=`${s-l/2}px`,t.style.top=`${c-l/2}px`,t.style.width=`${l}px`,t.style.height=`${l}px`}onWheel(e){e.preventDefault();let t=e.currentTarget.getBoundingClientRect();this.camera?.zoomAt(e.clientX-t.left,e.clientY-t.top,bt**+-e.deltaY,t.width,t.height)}onDoubleClick(e){if(this.tool!==`pan`)return;let t=e.currentTarget;this.camera?.fit(t.clientWidth,t.clientHeight)}render(){return l`
      <!-- Below the game's modals (z-[9999] and up), like the replay viewer. -->
      <div class="fixed inset-0 z-[9000] bg-black text-white">
        <div id="scenario-editor-canvas" class="absolute inset-0"></div>
        <div
          class="absolute inset-0 touch-none ${this.tool===`pan`?`cursor-grab active:cursor-grabbing`:`cursor-crosshair`}"
          @pointerdown=${this.onPointerDown}
          @pointermove=${this.onPointerMove}
          @pointerup=${this.onPointerUp}
          @pointercancel=${this.onPointerCancel}
          @pointerleave=${()=>this.hover=null}
          @wheel=${this.onWheel}
          @dblclick=${this.onDoubleClick}
          @contextmenu=${e=>{this.tool!==`pan`&&e.preventDefault()}}
        ></div>
        ${this.status===`ready`?l`
                <!-- The frame loop places it (placeBrushPreview). -->
                <div
                  id="scenario-editor-brush"
                  class="pointer-events-none absolute hidden rounded-full border border-white/80 shadow-[0_0_0_1px_rgba(0,0,0,0.6)]"
                ></div>
              `:w}
        <!-- Its offset puts the hover card below the bar. -->
        <player-info-overlay
          style="--game-health-offset: 3.5rem"
        ></player-info-overlay>
        ${this.status===`ready`?this.renderBar():w}
        ${this.status===`ready`?this.renderTools():w}
        ${this.status===`ready`?this.renderNations():w}
        ${this.status===`start`?this.renderStart():w}
        ${this.status===`loading`?this.renderPanel(l`<p>${r(`scenario_editor.loading`)}</p>`):w}
        ${this.status===`error`?this.renderPanel(l`
                <p class="mb-4">${this.error}</p>
                <a class="underline" href=${b()}>
                  ${r(`scenario_editor.exit`)}
                </a>
              `):w}
      </div>
    `}renderPanel(e){return l`
      <div class="absolute inset-0 flex items-center justify-center p-4">
        <div
          class="w-full max-w-lg max-h-full overflow-y-auto rounded-lg bg-zinc-900 p-6 shadow-xl"
        >
          ${e}
        </div>
      </div>
    `}sizeInputs(){let e=F(this.width,this.height);return l`
      <label class="flex items-center gap-1">
        ${r(`scenario_editor.width`)}
        <input
          type="number"
          step="4"
          class="w-24 rounded bg-zinc-800 px-2 py-1 text-white"
          .value=${String(this.width)}
          @input=${e=>this.width=Number(e.target.value)}
        />
      </label>
      <label class="flex items-center gap-1">
        ${r(`scenario_editor.height`)}
        <input
          type="number"
          step="4"
          class="w-24 rounded bg-zinc-800 px-2 py-1 text-white"
          .value=${String(this.height)}
          @input=${e=>this.height=Number(e.target.value)}
        />
      </label>
      ${e?w:l`<p class="w-full text-sm text-red-400">
              ${r(`scenario_editor.size_rule`,{max:P.toLocaleString()})}
            </p>`}
    `}renderStart(){let e=`rounded bg-blue-600 px-3 py-1 hover:bg-blue-500 disabled:opacity-50`,t=this.stockSize,n=t!==null&&F(t.width,t.height),i=_.filter(e=>e.hidden!==!0).map(e=>({type:e.type,name:r(e.translationKey)})).sort((e,t)=>e.name.localeCompare(t.name));return this.renderPanel(l`
      <h1 class="mb-4 text-2xl font-bold">
        ${r(`scenario_editor.title`)}
      </h1>
      ${this.listError===``?w:l`<p class="mb-4 text-sm text-red-400">${this.listError}</p>`}
      ${this.drafts.length>0?l`
              <h2 class="mb-2 font-semibold">
                ${r(`scenario_editor.drafts`)}
              </h2>
              <ul class="mb-4 flex flex-col gap-1">
                ${this.drafts.map(e=>l`
                    <li>
                      <button
                        class="w-full rounded bg-zinc-800 px-3 py-2 text-left hover:bg-zinc-700"
                        @click=${()=>void this.openDraft(e.id)}
                      >
                        ${e.name}
                        <span class="text-sm text-zinc-400">
                          ${e.latestVersion===null?r(`scenario_editor.unpublished`):r(`scenario_editor.version`,{version:e.latestVersion})}
                        </span>
                      </button>
                    </li>
                  `)}
              </ul>
            `:w}
      ${this.localDrafts.length>0?l`
              <h2 class="mb-1 font-semibold">
                ${r(`scenario_editor.local_drafts`)}
              </h2>
              <p class="mb-2 text-sm text-zinc-400">
                ${r(`scenario_editor.local_drafts_hint`)}
              </p>
              <ul class="mb-4 flex flex-col gap-1">
                ${this.localDrafts.map(t=>l`
                    <li
                      class="flex items-center gap-2 rounded bg-zinc-800 px-3 py-2"
                    >
                      <span class="min-w-0 flex-1 truncate">${t.name}</span>
                      <button
                        class=${e}
                        ?disabled=${this.moving!==null}
                        @click=${()=>void this.moveDraft(t.id)}
                      >
                        ${r(this.moving===t.id?`scenario_editor.moving`:`scenario_editor.move_to_account`)}
                      </button>
                    </li>
                  `)}
              </ul>
            `:w}
      <h2 class="mb-2 font-semibold">
        ${r(`scenario_editor.new_scenario`)}
      </h2>
      <label class="mb-3 flex flex-col gap-1">
        ${r(`scenario_editor.name`)}
        <input
          class="rounded bg-zinc-800 px-2 py-1 text-white"
          maxlength="64"
          .value=${this.name}
          @input=${e=>this.name=e.target.value}
        />
      </label>
      <div class="mb-2 flex flex-wrap items-center gap-3">
        ${this.sizeInputs()}
        <button
          class=${e}
          ?disabled=${!F(this.width,this.height)}
          @click=${()=>void this.createBlank()}
        >
          ${r(`scenario_editor.create_blank`)}
        </button>
      </div>
      <div class="mt-4 flex flex-wrap items-center gap-3">
        <select
          class="rounded bg-zinc-800 px-2 py-1 text-white"
          .value=${this.stockMap}
          @change=${e=>void this.pickStockMap(e.target.value)}
        >
          <option value="">
            ${r(`scenario_editor.pick_stock_map`)}
          </option>
          ${i.map(e=>l`<option value=${e.type}>${e.name}</option>`)}
        </select>
        <button
          class=${e}
          ?disabled=${!n}
          @click=${()=>void this.createFromStock()}
        >
          ${r(`scenario_editor.create_from_stock`)}
        </button>
        ${t===null?w:l`<p class="w-full text-sm ${n?``:`text-red-400`}">
                ${r(n?`scenario_editor.stock_size`:`scenario_editor.stock_too_large`,{width:t.width,height:t.height,max:P.toLocaleString()})}
              </p>`}
      </div>
      <div class="mt-4 flex flex-wrap items-center gap-3">
        <label class="${e} cursor-pointer">
          ${r(`scenario_editor.create_from_heightmap`)}
          <input
            type="file"
            accept="image/png"
            class="hidden"
            @change=${e=>void this.createFromHeightmap(e.target)}
          />
        </label>
        <p class="w-full text-sm text-zinc-400">
          ${r(`scenario_editor.heightmap_hint`,{min:100,max:P.toLocaleString()})}
        </p>
      </div>
    `)}renderBar(){let e=this.doc,t=`rounded bg-zinc-700 px-3 py-1 hover:bg-zinc-600 disabled:opacity-50`;return l`
      <div
        class="absolute top-0 left-0 right-0 flex flex-wrap items-center gap-3 bg-zinc-900/90 px-4 py-2"
      >
        <span class="font-semibold">${e.meta.name}</span>
        ${this.sizeInputs()}
        <button
          class=${t}
          ?disabled=${!F(this.width,this.height)||this.width===e.width&&this.height===e.height}
          @click=${()=>void this.resize()}
        >
          ${r(`scenario_editor.resize`)}
        </button>
        ${this.renderSaveState()}
        <button
          class=${t}
          aria-expanded=${this.settingsOpen}
          @click=${()=>this.toggleSettings()}
        >
          ${r(`scenario_editor.settings`)}
        </button>
        <button
          class=${t}
          aria-expanded=${this.playMenu}
          ?disabled=${this.starting}
          @click=${()=>this.onPlay()}
        >
          ${r(this.starting&&!this.publishing?`scenario_editor.starting`:`scenario_editor.play`)}
        </button>
        ${this.publishedVersion===null?w:l`<span class="text-sm text-green-400">
                ${r(`scenario_editor.published`,{version:this.publishedVersion})}
              </span>`}
        <button
          class=${t}
          ?disabled=${this.starting}
          @click=${()=>void this.publish()}
        >
          ${r(this.publishing?`scenario_editor.publishing`:`scenario_editor.publish`)}
        </button>
        <a class=${t} href=${b()}>
          ${r(`scenario_editor.exit`)}
        </a>
      </div>
      ${this.playMenu?this.renderPlayMenu():w}
      ${this.settingsOpen?this.renderSettings():w}
    `}renderSaveState(){let e=this.saver;if(e===null)return w;let t=e.error;return t===null?l`<span class="ml-auto text-sm text-zinc-400">
      ${r(e.pending()?`scenario_editor.saving`:`scenario_editor.saved`)}
    </span>`:l`
        <span class="ml-auto text-sm text-red-400">
          ${r(`scenario_editor.save_failed`,{error:Z(t)})}
        </span>
        <button
          class="rounded bg-zinc-700 px-3 py-1 hover:bg-zinc-600"
          @click=${()=>void e.flush()}
        >
          ${r(`scenario_editor.retry`)}
        </button>
      `}renderPlayMenu(){let e=this.doc.nations.filter(e=>e.playable),t=`rounded bg-zinc-700 px-2 py-1 hover:bg-zinc-600 disabled:opacity-50`;return l`
      <div
        class="absolute top-14 left-1/2 flex max-h-[calc(100%-4.5rem)] w-64 -translate-x-1/2 flex-col gap-2 overflow-y-auto rounded-lg bg-zinc-900/90 p-3 text-sm"
      >
        ${e.length===0?l`<p>${r(`scenario_editor.play_no_playable`)}</p>`:l`
                <h2 class="font-semibold">
                  ${r(`scenario_editor.play_as`)}
                </h2>
                <ul class="flex flex-col gap-1">
                  ${e.map(e=>l`<li>
                        <button
                          class="${t} w-full truncate text-left"
                          @click=${()=>void this.testPlay(e.id)}
                        >
                          ${e.name}
                        </button>
                      </li>`)}
                </ul>
              `}
        <button class=${t} @click=${()=>this.playMenu=!1}>
          ${r(`common.cancel`)}
        </button>
      </div>
    `}renderSettings(){let e=this.doc.config,t=`rounded bg-zinc-800 px-2 py-1 text-white`,n=e=>e.target,i=(t,i)=>l`<label class="flex items-center gap-2">
        <input
          type="checkbox"
          .checked=${R(e[t])}
          @change=${e=>this.setSetting(t,n(e).checked)}
        />
        ${r(i)}
      </label>`,a=e.disabledUnits??[],o=e.doomsdayClock?.enabled===!0,s=e.overtime?.enabled===!0;return l`
      <!-- Inert while a test play starts, as the nations panel is. Above
           the nations panel, which it overlaps on a narrow screen. -->
      <div
        class="absolute top-14 left-1/2 z-10 flex max-h-[calc(100%-4.5rem)] w-72 -translate-x-1/2 flex-col gap-2 overflow-y-auto rounded-lg bg-zinc-900/90 p-3 text-sm ${this.starting?`opacity-50`:``}"
        ?inert=${this.starting}
      >
        <h2 class="font-semibold">
          ${r(`scenario_editor.settings`)}
        </h2>
        ${this.settingsRemoved===null?w:l`<p class="text-amber-300" role="status">
                ${r(`scenario_editor.settings_removed`,this.settingsRemoved)}
              </p>`}
        <label class="flex flex-col gap-1">
          ${r(`difficulty.difficulty`)}
          <select
            class=${t}
            @change=${e=>this.setSetting(`difficulty`,e.target.value)}
          >
            ${Object.values(y).map(t=>l`<option value=${t} .selected=${t===e.difficulty}>
                  ${r(`difficulty.${t.toLowerCase()}`)}
                </option>`)}
          </select>
        </label>
        ${i(`instantBuild`,`game_settings.instant_build`)}
        ${i(`infiniteGold`,`game_settings.infinite_gold`)}
        ${i(`infiniteTroops`,`game_settings.infinite_troops`)}
        ${i(`donateGold`,`host_modal.donate_gold`)}
        ${i(`donateTroops`,`host_modal.donate_troops`)}
        <label class="flex items-center gap-2">
          <input
            type="checkbox"
            .checked=${R(e.waterNukes===!0)}
            @change=${e=>this.setSetting(`waterNukes`,n(e).checked||void 0)}
          />
          ${r(`game_settings.water_nukes`)}
        </label>
        <div class="flex items-center gap-2">
          <label class="flex flex-1 items-center gap-2">
            <input
              type="checkbox"
              .checked=${R(o)}
              @change=${e=>this.setSetting(`doomsdayClock`,n(e).checked?{enabled:!0,speed:`normal`}:void 0)}
            />
            ${r(`game_settings.doomsday_clock`)}
          </label>
          ${o?l`<select
                  class=${t}
                  @change=${e=>this.setSetting(`doomsdayClock`,{enabled:!0,speed:e.target.value})}
                >
                  ${oe.map(t=>l`<option
                        value=${t}
                        .selected=${t===(e.doomsdayClock?.speed??`normal`)}
                      >
                        ${r(`doomsday_clock_speed.${t}`)}
                      </option>`)}
                </select>`:w}
        </div>
        ${this.numberSetting(`game_settings.max_timer`,e.maxTimerValue??void 0,{min:1,max:120,step:`1`,start:30},e=>this.setSetting(`maxTimerValue`,e))}
        ${this.numberSetting(`game_settings.gold_multiplier`,e.goldMultiplier??void 0,{min:.1,max:1e3,step:`any`,start:2},e=>this.setSetting(`goldMultiplier`,e))}
        ${this.numberSetting(`game_settings.custom_alliances`,e.customAllianceDuration??void 0,{min:0,max:15,step:`1`,start:Tt},e=>this.setSetting(`customAllianceDuration`,e))}
        ${e.customAllianceDuration===0?l`<p class="text-zinc-400">
                ${r(`public_game_modifier.disable_alliances`)}
              </p>`:w}
        ${this.numberSetting(`game_settings.overtime`,s?e.overtime?.startMinutes:void 0,{min:1,max:120,step:`1`,start:30},e=>this.setSetting(`overtime`,e===void 0?void 0:{enabled:!0,startMinutes:e}),s)}
        <div class="flex flex-col gap-1 border-t border-zinc-700 pt-2">
          ${r(`game_settings.disable_units`)}
          ${wt.map(([e,t])=>l`<label class="flex items-center gap-2">
                <input
                  type="checkbox"
                  .checked=${R(a.includes(e))}
                  @change=${t=>{let r=a.filter(t=>t!==e);n(t).checked&&r.push(e),this.setSetting(`disabledUnits`,r.length>0?r:void 0)}}
                />
                ${r(t)}
              </label>`)}
        </div>
      </div>
    `}numberSetting(e,t,n,i,a=t!==void 0){return l`
      <div class="flex items-center gap-2">
        <label class="flex flex-1 items-center gap-2">
          <input
            type="checkbox"
            .checked=${R(a)}
            @change=${e=>i(e.target.checked?n.start:void 0)}
          />
          ${r(e)}
        </label>
        <input
          type="number"
          min=${n.min}
          max=${n.max}
          step=${n.step}
          class="w-20 rounded bg-zinc-800 px-2 py-1 text-white disabled:opacity-50"
          aria-label=${r(e)}
          ?disabled=${!a}
          .value=${R(a?String(t??n.start):``)}
          @change=${e=>i(e.target.valueAsNumber)}
        />
      </div>
    `}renderTools(){let e=this.editor,t=`rounded px-2 py-1 disabled:opacity-50 aria-pressed:bg-blue-600 bg-zinc-700 hover:bg-zinc-600 aria-pressed:hover:bg-blue-500`,n=(e,n,i,a)=>l`<button
        class="${t} flex-1"
        aria-pressed=${e===n}
        @click=${a}
      >
        ${r(i)}
      </button>`,i=(e,t)=>n(e,this.tool,t,()=>this.tool=e),a=(e,t)=>n(e,this.terrainKind,t,()=>this.terrainKind=e);return l`
      <div
        class="absolute bottom-2 left-2 flex w-64 flex-col gap-2 rounded-lg bg-zinc-900/90 p-3 text-sm ${this.starting?`opacity-50`:``}"
        ?inert=${this.starting}
      >
        <div class="grid grid-cols-2 gap-1">
          ${i(`pan`,`scenario_editor.tool_pan`)}
          ${i(`terrain`,`scenario_editor.tool_terrain`)}
          ${i(`territory`,`scenario_editor.tool_territory`)}
          ${i(`units`,`scenario_editor.tool_units`)}
        </div>
        <div class="flex gap-1">
          <button
            class="${t} flex-1"
            ?disabled=${!e.canUndo()}
            @click=${()=>this.undoOrRedo(!1)}
          >
            ${r(`scenario_editor.undo`)}
          </button>
          <button
            class="${t} flex-1"
            ?disabled=${!e.canRedo()}
            @click=${()=>this.undoOrRedo(!0)}
          >
            ${r(`scenario_editor.redo`)}
          </button>
        </div>
        ${this.tool===`terrain`?l`
                <div class="flex gap-1">
                  ${a(`water`,`scenario_editor.water`)}
                  ${a(`land`,`scenario_editor.land`)}
                  ${a(`impassable`,`scenario_editor.impassable`)}
                </div>
                ${this.terrainKind===`land`?l`<label class="flex flex-col gap-1">
                        ${r(`scenario_editor.elevation`,{value:this.elevation})}
                        <input
                          type="range"
                          min="0"
                          max=${30}
                          .value=${String(this.elevation)}
                          @input=${e=>this.elevation=Number(e.target.value)}
                        />
                      </label>`:w}
              `:w}
        ${this.tool===`units`?this.renderUnitTool():w}
        ${this.tool===`terrain`||this.tool===`territory`?l`
                <label
                  class="flex flex-col gap-1"
                  title=${r(`scenario_editor.brush_size_keys`)}
                >
                  ${r(`scenario_editor.brush_size`,{value:this.brushRadius})}
                  <input
                    type="range"
                    min="0"
                    max=${q}
                    .value=${String(this.brushRadius)}
                    @input=${e=>this.setBrushRadius(Number(e.target.value))}
                  />
                </label>
              `:w}
      </div>
    `}unitTypes(e){let t=e.config.disabledUnits??[];return[...i.types.filter(e=>e!==x.OilRig),x.Warship].filter(e=>!t.includes(e))}placedType(e){let t=this.unitTypes(e);return t.includes(this.unitType)?this.unitType:t[0]??this.unitType}renderUnitTool(){let e=this.doc,t=this.unitTypes(e),n=this.placedType(e),i=n===x.Warship,a=!i&&n!==x.DefensePost,o=this.selectedNation();return l`
      <label class="flex flex-col gap-1">
        ${r(`scenario_editor.unit_type`)}
        <select
          class="rounded bg-zinc-800 px-2 py-1 text-white"
          @change=${e=>{this.unitType=e.target.value,this.unitProblem=null}}
        >
          ${t.map(e=>l`<option value=${e} .selected=${e===n}>
                ${r(St[e])}
              </option>`)}
        </select>
      </label>
      ${i?o===null?w:l`<p>
                ${r(`scenario_editor.warship_for`,{nation:o.name})}
              </p>`:l`<label
              class="flex flex-col gap-1 ${a?``:`opacity-50`}"
            >
              ${r(`scenario_editor.structure_level`)}
              <input
                type="number"
                min="1"
                max=${Y}
                step="1"
                class="rounded bg-zinc-800 px-2 py-1 text-white"
                ?disabled=${!a}
                .value=${R(String(a?this.structureLevel:1))}
                @change=${e=>{let t=e.target.valueAsNumber;Number.isInteger(t)&&(this.structureLevel=Math.max(1,Math.min(Y,t))),this.requestUpdate()}}
              />
            </label>`}
      <p class="text-zinc-400">
        ${r(i?`scenario_editor.warship_hint`:`scenario_editor.structure_hint`)}
      </p>
      ${this.unitProblem===null?w:l`<p class="text-red-400">
              ${r(Ct[this.unitProblem],{max:We})}
            </p>`}
    `}renderNations(){let e=this.doc,t=this.selectedNation(),n=`rounded px-2 py-1 disabled:opacity-50 aria-pressed:bg-blue-600 bg-zinc-700 hover:bg-zinc-600 aria-pressed:hover:bg-blue-500`,i=(e,r)=>l`<li>
        <button
          class="${n} w-full truncate text-left"
          aria-pressed=${(t?.id??null)===e}
          @click=${()=>this.nationId=e}
        >
          ${r}
        </button>
      </li>`;return l`
      <!-- Inert while a test play starts, whose export reads the document:
           applyEdit ignores edits then, and an input mustn't show one. -->
      <div
        class="absolute top-14 right-2 flex max-h-[calc(100%-4.5rem)] w-64 flex-col gap-2 overflow-y-auto rounded-lg bg-zinc-900/90 p-3 text-sm ${this.starting?`opacity-50`:``}"
        ?inert=${this.starting}
      >
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-semibold">
            ${r(`scenario_editor.nations`,{count:e.nations.length,max:400})}
          </h2>
          <button
            class=${n}
            ?disabled=${e.nations.length>=400}
            @click=${()=>this.addNation()}
          >
            ${r(`scenario_editor.add_nation`)}
          </button>
        </div>
        <ul class="flex max-h-60 shrink-0 flex-col gap-1 overflow-y-auto">
          ${i(null,r(`scenario_editor.nobody`))}
          ${e.nations.map(e=>i(e.id,e.name))}
        </ul>
        ${t===null?w:this.renderNation(t)}
      </div>
    `}renderNation(e){let t=`rounded bg-zinc-800 px-2 py-1 text-white`,n=e=>e.target,i=e.flag===null||X.some(t=>t.code===e.flag)?X:[{code:e.flag,name:e.flag},...X];return l`
      <div class="flex flex-col gap-2 border-t border-zinc-700 pt-2">
        <label class="flex flex-col gap-1">
          ${r(`scenario_editor.name`)}
          <input
            class=${t}
            maxlength="64"
            .value=${R(e.name)}
            @change=${t=>this.setNation(e,{name:n(t).value.trim()})}
          />
        </label>
        <label class="flex flex-col gap-1">
          ${r(`scenario_editor.flag`)}
          <select
            class=${t}
            @change=${t=>this.setNation(e,{flag:t.target.value||null})}
          >
            <option value="" .selected=${e.flag===null}>
              ${r(`scenario_editor.no_flag`)}
            </option>
            ${i.map(t=>l`<option value=${t.code} .selected=${t.code===e.flag}>
                  ${t.name}
                </option>`)}
          </select>
        </label>
        <label class="flex flex-col gap-1">
          ${r(`scenario_editor.troops`)}
          <input
            type="number"
            min="0"
            step="1"
            class=${t}
            .value=${R(String(e.troops))}
            @change=${t=>this.setNation(e,{troops:n(t).valueAsNumber})}
          />
        </label>
        <label class="flex flex-col gap-1">
          ${r(`scenario_editor.gold`)}
          <input
            type="number"
            min="0"
            step="1"
            class=${t}
            .value=${R(String(e.gold))}
            @change=${t=>this.setNation(e,{gold:n(t).valueAsNumber})}
          />
        </label>
        <label
          class="flex items-center gap-2"
          title=${r(`scenario_editor.playable_hint`)}
        >
          <input
            type="checkbox"
            .checked=${R(e.playable)}
            @change=${t=>this.setNation(e,{playable:n(t).checked})}
          />
          ${r(`scenario_editor.playable`)}
        </label>
        ${this.renderAllies(e)}
        <button
          class="rounded bg-red-700 px-2 py-1 hover:bg-red-600"
          @click=${()=>this.applyEdit({type:`remove_nation`,id:e.id})}
        >
          ${r(`scenario_editor.remove_nation`)}
        </button>
      </div>
    `}renderAllies(e){let t=this.doc,n=t.nations.filter(t=>t.id!==e.id);return n.length===0||!D(t.config)?w:l`
      <div
        class="flex flex-col gap-1"
        title=${r(`scenario_editor.allies_hint`)}
      >
        ${r(`scenario_editor.allies`)}
        <ul class="flex max-h-40 flex-col gap-1 overflow-y-auto">
          ${n.map(n=>{let r=O(t,e.id,n.id)!==-1;return l`<li>
              <label class="flex items-center gap-2">
                <input
                  type="checkbox"
                  .checked=${R(r)}
                  @change=${()=>this.applyEdit({type:r?`remove_alliance`:`add_alliance`,nations:[e.id,n.id]})}
                />
                <span class="truncate">${n.name}</span>
              </label>
            </li>`})}
        </ul>
      </div>
    `}};m([a({type:String})],$.prototype,`draftId`,void 0),m([g()],$.prototype,`status`,void 0),m([g()],$.prototype,`error`,void 0),m([g()],$.prototype,`drafts`,void 0),m([g()],$.prototype,`listError`,void 0),m([g()],$.prototype,`localDrafts`,void 0),m([g()],$.prototype,`moving`,void 0),m([g()],$.prototype,`name`,void 0),m([g()],$.prototype,`width`,void 0),m([g()],$.prototype,`height`,void 0),m([g()],$.prototype,`stockMap`,void 0),m([g()],$.prototype,`stockSize`,void 0),m([g()],$.prototype,`doc`,void 0),m([g()],$.prototype,`tool`,void 0),m([g()],$.prototype,`terrainKind`,void 0),m([g()],$.prototype,`elevation`,void 0),m([g()],$.prototype,`brushRadius`,void 0),m([g()],$.prototype,`unitType`,void 0),m([g()],$.prototype,`structureLevel`,void 0),m([g()],$.prototype,`unitProblem`,void 0),m([g()],$.prototype,`nationId`,void 0),m([g()],$.prototype,`playMenu`,void 0),m([g()],$.prototype,`settingsOpen`,void 0),m([g()],$.prototype,`settingsRemoved`,void 0),m([g()],$.prototype,`starting`,void 0),m([g()],$.prototype,`publishing`,void 0),m([g()],$.prototype,`publishedVersion`,void 0),m([h(`#scenario-editor-brush`)],$.prototype,`brushPreview`,void 0),$=m([u(`scenario-editor`)],$);export{$ as ScenarioEditor};