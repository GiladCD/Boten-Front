import{Ar as e,Do as t,Dr as n,Er as r,Fa as i,Ha as a,Ht as o,Ia as s,La as c,Ma as l,Mr as u,Na as d,Or as f,Pa as p,Qn as m,Ra as h,Sr as ee,Tr as te,Ui as ne,Un as g,Ut as re,Wa as ie,Wt as ae,_l as _,al as oe,bo as v,cc as se,eo as ce,go as le,hl as ue,jr as de,kl as y,kr as fe,oo as pe,ot as me,pl as he,so as ge,wr as _e,xl as b,za as x,zs as S}from"./index-BK8PZokB.js";import{n as C,t as w}from"./Format-Dhp90E0J.js";import{St as T}from"./PlayerPalette-Dp4yL-zh.js";import{$t as ve,Dt as E,G as ye,S as be,b as D,et as xe,it as Se,nn as Ce,q as we,x as Te,y as Ee}from"./gl-DCzyU0C1.js";import{r as De}from"./UserSettingModal-DXMII4w3.js";import{t as O}from"./Sounds-L18SmxpR.js";import{t as k}from"./repeat-CRVQC9xL.js";import{t as Oe}from"./purify.es-D5DU1GtK.js";import{o as ke}from"./SavedGamesApi-CEzCMDDI.js";var Ae=class{constructor(e,t,n,r,i,a,o){this.view=e,this.gameMap=t,this.userSettings=n,this.gameMapType=r,this.gameMapSize=i,this.mapLoader=a,this.abortSignal=o}init(){this.gameMap.layers?.length&&je(this.gameMapType,this.gameMapSize,this.mapLoader,this.gameMap.layers).then(e=>{this.abortSignal.aborted||(this.view.setMapLayers(this.gameMap.layers,e),De(this.userSettings,this.gameMap.layers,(e,t)=>this.view.setLayerVisible(e,t),(e,t)=>this.view.setLayerAlpha(e,t)))}).catch(e=>console.warn(`[MapLayerController] Failed to load layer images:`,e))}};async function je(e,t,n,r){let i=n.getMapData(e),a=t===he.Compact,o=new Map;return await Promise.all(r.map(async t=>{try{o.set(t.id,await i.layerImage(t.id,a))}catch(n){console.warn(`[MapLoader] Failed to load layer "${t.id}" for map ${e}: ${n}`)}})),o}var Me=class{constructor(e,t){this.eventBus=e,this.view=t}init(){this.eventBus.on(E,e=>this.view.setAltView(e.alternateView)),this.eventBus.on(ve,e=>this.view.setGridView(e.enabled))}};function A(e){return e/10}function Ne(e,t,n){return n-(t-1-e)}var j=null;function M(e){let t=e.code===`Space`||e.key===` `;if(!t&&e.key!==`Enter`)return;let n=e.currentTarget;if(t&&e.type===`keyup`){let e=j!==null&&j===n;if(j=null,!e)return}else t&&!e.repeat&&(j=n,n?.addEventListener(`focusout`,()=>{j===n&&(j=null)},{once:!0}));e.stopPropagation()}function Pe(e){e.preventDefault(),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}var Fe=`pointer-events-none absolute bottom-0 start-0 h-0.5 w-(--time-left) motion-reduce:hidden`,Ie=`bg-yellow-400 transition-[width] duration-100 ease-linear`;function Le(e,t=Ie){let n=Math.min(Math.max(e,0),1);return a`<span
    aria-hidden="true"
    data-time-left=${n}
    class="${Fe} ${t}"
    style=${`--time-left: ${n*100}%`}
  ></span>`}var Re=`pointer-events-none absolute inset-0 bg-linear-to-l from-current/40 via-current/10 via-55% to-transparent opacity-50 animate-event-arrive motion-reduce:animate-none`;function ze(e){return Oe.sanitize(e,{ALLOWED_TAGS:[`span`,`img`],ALLOWED_ATTR:[`src`,`alt`,`class`,`style`],ALLOWED_URI_REGEXP:/^https:\/\/cdn\.jsdelivr\.net\/gh\/twitter\/twemoji/,ADD_ATTR:[`style`]})}var N=re(class extends ae{constructor(){super(...arguments),this.key=x}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(me(e),this.key=t),n}}),Be=``,Ve=``,P=``,He=/[-]/g,Ue=/([][^-]*)/;function We(e,n,r,i){let a={...n},o=(e,t)=>{let r=n[e];typeof r==`string`&&(a[e]=t+r.replace(He,``)+Ve)};return r.forEach(e=>o(e,Be)),i!==void 0&&o(i,P),t(e,a).split(Ue).map((e,t)=>{if(t%2==0)return{text:e,strong:!1};let n=e.slice(1);return e[0]===P?{text:n,strong:!1,emoji:!0}:{text:n,strong:!0}}).filter(e=>e.text!==``)}var Ge={"events_display.atom_bomb_inbound":`events_display.atom_bomb_inbound_count`,"events_display.hydrogen_bomb_inbound":`events_display.hydrogen_bomb_inbound_count`,"events_display.mirv_inbound_alarm":`events_display.mirv_inbound_alarm_count`},Ke=new Set([_.NUKE_INBOUND,_.HYDROGEN_BOMB_INBOUND,_.MIRV_INBOUND,_.NUKE_DETONATED,_.NAVAL_INVASION_INBOUND,_.CRUISE_MISSILE_INBOUND,_.AIRSTRIKE_INBOUND,_.ATTACK_REQUEST,_.ALLIANCE_ACCEPTED,_.ALLIANCE_REJECTED,_.ALLIANCE_BROKEN,_.RENEW_ALLIANCE,_.CONQUERED_PLAYER,_.CHAT,_.DONATION_RECEIVED]),F=e=>Ke.has(e.type)&&!e.minor,I=(e,t)=>e.createdAt-t.createdAt,qe=e=>e.filter(e=>!F(e)).sort(I).slice(-4);function L(e,t,n,r){let i=We(e,t,n,r);return{description:i.map(e=>e.text).join(``),parts:i}}var Je={[_.ATTACK_FAILED]:`sword`,[_.ATTACK_CANCELLED]:`sword`,[_.ATTACK_REQUEST]:`target`,[_.CONQUERED_PLAYER]:`sword`,[_.MIRV_INBOUND]:`mirv`,[_.NUKE_INBOUND]:`atom-bomb`,[_.NUKE_DETONATED]:`atom-bomb`,[_.HYDROGEN_BOMB_INBOUND]:`hydrogen-bomb`,[_.NAVAL_INVASION_INBOUND]:`boat`,[_.SAM_MISS]:`sam-launcher`,[_.SAM_HIT]:`sam-launcher`,[_.CAPTURED_ENEMY_UNIT]:`sword`,[_.UNIT_DESTROYED]:`explosion`,[_.ALLIANCE_ACCEPTED]:`alliance`,[_.ALLIANCE_REJECTED]:`alliance`,[_.ALLIANCE_REQUEST]:`alliance-request`,[_.ALLIANCE_BROKEN]:`break-alliance`,[_.ALLIANCE_EXPIRED]:`alliance`,[_.DONATION_SENT]:`donate-gold`,[_.DONATION_RECEIVED]:`donate-gold`,[_.CHAT]:`chat`,[_.RENEW_ALLIANCE]:`alliance`,[_.CRUISE_MISSILE_INBOUND]:`cruise-missile`,[_.AIRSTRIKE_INBOUND]:`airstrike`},Ye=new Set([_.CONQUERED_PLAYER,_.DONATION_RECEIVED]),Xe=`hud-panel rounded-lg sm:max-lg:landscape:rounded-l-none overflow-x-hidden overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgb(255_255_255_/_0.35)_transparent]`,Ze=`relative overflow-clip not-first:shadow-[inset_0_1px_var(--color-hud-line)]`,Qe=`grid animate-event-out`,R=`relative grid w-full grid-cols-[1.25rem_minmax(0,1fr)] gap-x-2 ps-2 pe-2.5 text-start animate-hud-rise motion-reduce:animate-none`,$e=`pointer-fine:hover:bg-white/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,et=`flex items-center justify-center`,tt=`min-w-0 wrap-anywhere`,nt={important:{body:`py-1.5`,icon:`h-5 lg:h-6`,iconSize:16,text:`text-[15px]/5 lg:text-base/6 text-white/80`,strong:`font-bold text-white`},routine:{body:`py-1`,icon:`h-4 lg:h-5`,iconSize:14,text:`text-[13px]/4 lg:text-sm/5 text-white/70`,strong:`font-semibold text-white`}},rt=`text-[13px]/5 lg:text-sm/6 text-white/80`,it=`inline-block text-[1.33em] leading-[0] translate-y-[0.1em] text-white`,at=`text-yellow-400`,ot=`col-start-3 row-start-1 min-w-[3ch] text-end font-semibold tabular-nums`,st=`pointer-events-none absolute inset-0 bg-hud-alarm bg-linear-to-l from-red-600/55 via-red-700/28 via-60% to-red-700/18 shadow-hud-alarm animate-event-alarm motion-reduce:animate-none`,ct=`text-[15px]/5 lg:text-base/6 font-bold text-white`,lt=`text-yellow-300`,ut=`items-center gap-1 text-yellow-300`,dt=`hud-sheet:not-first:hidden animate-event-alarm-sign motion-reduce:animate-none`,z=e=>e.type===_.MIRV_INBOUND,B=class extends c{updated(e){super.updated(e),this._eventsContainer&&this._shouldScrollToBottom&&(this._eventsContainer.scrollTop=this._eventsContainer.scrollHeight),this._importantEventsContainer&&this._shouldScrollImportantToBottom&&(this._importantEventsContainer.scrollTop=this._importantEventsContainer.scrollHeight)}constructor(){super(),this.active=!1,this.events=[],this.leaving=[],this.drawn=new Set,this.nextEventID=0,this.userSettings=new S,this._isVisible=!1,this._shouldScrollToBottom=!0,this._shouldScrollImportantToBottom=!0,this.updateMap=[[T.DisplayEvent,this.onDisplayMessageEvent.bind(this)],[T.DisplayChatEvent,this.onDisplayChatEvent.bind(this)],[T.AllianceRequest,this.onAllianceRequestEvent.bind(this)],[T.AllianceRequestReply,this.onAllianceRequestReplyEvent.bind(this)],[T.BrokeAlliance,this.onBrokeAllianceEvent.bind(this)],[T.TargetPlayer,this.onTargetPlayerEvent.bind(this)],[T.Emoji,this.onEmojiMessageEvent.bind(this)],[T.UnitIncoming,this.onUnitIncomingEvent.bind(this)],[T.AllianceExpired,this.onAllianceExpiredEvent.bind(this)],[T.DonateEvent,this.onDonateEvent.bind(this)]],this.initGeneration=0,this.allianceConfirmationUnsub=null,this.onAllianceRequestSentConfirmationBound=this.onAllianceRequestSentConfirmation.bind(this),this.events=[]}unsubscribeBus(){this.allianceConfirmationUnsub?.(),this.allianceConfirmationUnsub=null}init(){this.unsubscribeBus();let e=++this.initGeneration,t=this.eventBus;return t&&(t.on(Se,this.onAllianceRequestSentConfirmationBound),this.allianceConfirmationUnsub=()=>t.off?.(Se,this.onAllianceRequestSentConfirmationBound)),()=>{e===this.initGeneration&&this.dispose()}}dispose(){this.initGeneration++,this.unsubscribeBus(),this.events=[],this.leaving=[],this.drawn.clear(),this.active=!1,this._isVisible=!1,this.requestUpdate()}onAllianceRequestSentConfirmation(e){let t=this.game.myPlayer();!t||e.requestor.id()!==t.id()||e.recipient.isRequestingAllianceWith(e.requestor)||this.addEvent({...L(`events_display.alliance_request_sent`,{name:e.recipient.displayName()},[`name`]),type:_.ALLIANCE_REQUEST,createdAt:this.game.ticks(),focusID:e.recipient.smallID()})}tick(){if(this.active=!0,this._eventsContainer){let e=this._eventsContainer;this._shouldScrollToBottom=e.scrollHeight-e.scrollTop-e.clientHeight<5}else this._shouldScrollToBottom=!0;if(this._importantEventsContainer){let e=this._importantEventsContainer;this._shouldScrollImportantToBottom=e.scrollHeight-e.scrollTop-e.clientHeight<5}else this._shouldScrollImportantToBottom=!0;!this._isVisible&&!this.game.inSpawnPhase()&&(this._isVisible=!0,this.requestUpdate());let e=this.game.myPlayer();if(!e||!e.isAlive()){this._isVisible&&(this._isVisible=!1,this.leaving=[],this.requestUpdate());return}let t=this.nextEventID,n=this.game.updatesSinceLastTick();if(n)for(let[e,t]of this.updateMap)n[e]?.forEach(t);let r=this._isVisible&&!this.game.config().isReplay()&&!this.game.isCatchingUp();for(let e of this.events)r&&(e.id>=t||e.joined)&&F(e)&&(e.spoken=e.description,e.spokenAt=this.game.ticks()),e.joined=!1;let i=this.events.filter(e=>{let t=this.game.ticks()-e.createdAt,n=t>=80||t<0;if(e.missileGroup)return this.keepMissileGroup(e,n);if(e.requestedAt!==void 0)return t>=0&&this.isRequestOpen(e);let r=(e.type===_.NUKE_INBOUND||e.type===_.HYDROGEN_BOMB_INBOUND||e.type===_.MIRV_INBOUND||e.type===_.NAVAL_INVASION_INBOUND)&&e.unitView!==void 0&&!e.unitView.isActive(),i=!n&&!r;return!i&&e.onDelete&&e.onDelete(),i}),a=i.filter(e=>e.requestedAt===void 0);if(a.length>30){let e=new Set(a.slice(0,-30));i=i.filter(t=>!e.has(t))}this.events.length!==i.length&&(this.foldAway(this.events.filter(e=>!i.includes(e))),this.events=i,this.requestUpdate());let o=this.game.ticks();this.leaving=this.leaving.filter(e=>e.createdAt<=o),this.requestUpdate()}foldAway(e){if(!this._isVisible||document.hidden||g())return;let t=qe(this.events),n=this.game.ticks();this.leaving=[...this.leaving,...e.filter(e=>e.createdAt<=n&&this.drawn.has(e)&&(F(e)||t.includes(e)))]}endLeaving(e,t){e.target===e.currentTarget&&(this.leaving=this.leaving.filter(e=>e!==t),this.requestUpdate())}addEvent(e){this.events=[...this.events,{...e,id:this.nextEventID++}],this.requestUpdate()}keepMissileGroup(e,t){let n=e.missileGroup,r=n.units.length;return n.units=n.units.filter(e=>e.isActive()),!t&&n.units.length>0?(n.units.length!==r&&(e.unitView=n.units[0],Object.assign(e,this.missileGroupSentence(n))),!0):(e.onDelete?.(),!1)}isRequestOpen(e){let t=this.game.playerBySmallID(e.focusID);return this.requestTicksLeft(e.requestedAt)>=0&&t.isAlive()&&this.game.myPlayer()?.isRequestingAllianceWith(t)===!0}requestTicksLeft(e){return Ne(e,this.game.ticks(),this.game.config().allianceRequestDuration())}missileGroupSentence(e){return e.units.length===1?L(e.messageKey,{name:e.senderName},[`name`]):L(e.countKey,{name:e.senderName,count:e.units.length},[`name`])}addInboundMissile(e,t,n,r){let i=e.owner(),a=i.smallID(),o=this.events.find(e=>e.type===r&&e.missileGroup?.senderID===a);if(o){let t=o.missileGroup;t.units.some(t=>t.id()===e.id())||(t.units.push(e),o.joined=z(o)),Object.assign(o,this.missileGroupSentence(t)),o.createdAt=this.game.ticks(),this.events=[...this.events],this.requestUpdate();return}let s={senderID:a,senderName:i.displayName(),messageKey:t,countKey:n,units:[e]};this.addEvent({...this.missileGroupSentence(s),type:r,unsafeDescription:!1,highlight:!0,createdAt:this.game.ticks(),unitView:e,missileGroup:s})}resolveParams(e){let n=e.params??{};if((e.message===`events_display.missile_intercepted`||e.message===`events_display.unit_destroyed`)&&typeof n.unit==`string`&&n.unit.startsWith(`unit_type.`)&&(n={...n,unit:t(n.unit)}),n.name===void 0||e.focusPlayerID===void 0)return n;let r=this.game.playerBySmallID(e.focusPlayerID);return r.isPlayer()?{...n,name:r.displayName()}:n}onDisplayMessageEvent(e){let t=this.game.myPlayer();if(e.playerID!==null&&(!t||t.smallID()!==e.playerID)||e.message===`events_display.received_gold_from_captured_ship`)return;let n={description:e.message};if(e.message.startsWith(`events_display.`)){let t=this.resolveParams(e),r=Object.keys(t).filter(e=>typeof t[e]==`string`);n=L(e.message,t,r)}let r=e.unitID===void 0?void 0:this.game.unit(e.unitID);this.addEvent({...n,createdAt:this.game.ticks(),highlight:!0,type:e.messageType,unsafeDescription:!0,unitView:r,focusID:e.focusPlayerID})}onDisplayChatEvent(e){let n=this.game.myPlayer();if(e.playerID===null||!n||n.smallID()!==e.playerID)return;let r=t(`chat.${e.category}.${e.key}`),i=r;if(e.target)try{let t=this.game.player(e.target)?.displayName()??e.target;i=r.replace(`[P1]`,t)}catch(t){console.warn(`Failed to resolve player for target ID '${e.target}'`,t);return}let a=``,o;if(e.recipient!==null){let t=this.game.player(e.recipient);a=t?t.displayName():``,o=t?.smallID()}let s=!e.isFrom;this.addEvent({...L(s?`chat.to`:`chat.from`,{user:a,msg:i},[`user`]),createdAt:this.game.ticks(),highlight:!s,minor:s,type:_.CHAT,unsafeDescription:!1,focusID:o}),s||this.eventBus.emit(new O(`message`))}onAllianceRequestEvent(e){let t=this.game.myPlayer();if(!t||e.requestorID!==t.smallID())return;let n=this.events.find(t=>t.type===_.ALLIANCE_REQUEST&&t.focusID===e.recipientID&&t.requestedAt===void 0);if(n){n.requestedAt=e.createdAt,this.requestUpdate();return}let r=this.game.playerBySmallID(e.recipientID);this.addEvent({...L(`events_display.alliance_request_sent`,{name:r.displayName()},[`name`]),type:_.ALLIANCE_REQUEST,createdAt:this.game.ticks(),focusID:e.recipientID,requestedAt:e.createdAt})}onAllianceRequestReplyEvent(e){let n=this.game.myPlayer();if(!n||e.request.requestorID!==n.smallID())return;this.events=this.events.filter(t=>t.requestedAt===void 0||t.focusID!==e.request.recipientID);let r=this.game.playerBySmallID(e.request.recipientID);this.addEvent({...L(`events_display.alliance_request_status`,{name:r.displayName(),status:e.accepted?t(`events_display.alliance_accepted`):t(`events_display.alliance_rejected`)},[`name`]),type:e.accepted?_.ALLIANCE_ACCEPTED:_.ALLIANCE_REJECTED,highlight:!0,createdAt:this.game.ticks(),focusID:e.request.recipientID}),this.eventBus.emit(new O(e.accepted?`alliance-accepted`:`alliance-declined`))}onBrokeAllianceEvent(e){let n=this.game.myPlayer();if(!n)return;let r=this.game.playerBySmallID(e.betrayedID),i=this.game.playerBySmallID(e.traitorID);if(!r.isDisconnected())if(!r.isTraitor()&&i===n){this.eventBus.emit(new O(`alliance-broken`));let n=Math.round((1-this.game.config().traitorDefenseDebuff())*100),i=Math.floor(A(this.game.config().traitorDuration())),a=i===1?t(`events_display.duration_second`):t(`events_display.duration_seconds_plural`,{seconds:i});this.addEvent({...L(`events_display.betrayal_description`,{name:r.displayName(),malusPercent:n,durationText:a},[`name`]),type:_.ALLIANCE_BROKEN,highlight:!0,createdAt:this.game.ticks(),focusID:e.betrayedID})}else r===n&&(this.eventBus.emit(new O(`alliance-broken`)),this.addEvent({...L(`events_display.betrayed_you`,{name:i.displayName()},[`name`]),type:_.ALLIANCE_BROKEN,highlight:!0,createdAt:this.game.ticks(),focusID:e.traitorID}))}onAllianceExpiredEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.player1ID===t.smallID()?e.player2ID:e.player2ID===t.smallID()?e.player1ID:null;if(n===null)return;let r=this.game.playerBySmallID(n);!r||!t.isAlive()||!r.isAlive()||this.addEvent({...L(`events_display.alliance_expired`,{name:r.displayName()},[`name`]),type:_.ALLIANCE_EXPIRED,highlight:!0,createdAt:this.game.ticks(),focusID:n})}onDonateEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.recipientId===t.id(),r=e.senderId===t.id();if(!n&&!r)return;let i=n?this.game.player(e.senderId):this.game.player(e.recipientId),a=e.donationType===`gold`,o=n?a?`events_display.received_gold_from_player`:`events_display.received_troops_from_player`:a?`events_display.sent_gold_to_player`:`events_display.sent_troops_to_player`,s={name:i.displayName(),[a?`gold`:`troops`]:a?w(e.amount):C(Number(e.amount))};this.addEvent({...L(o,s,[`name`,`gold`,`troops`]),type:n?_.DONATION_RECEIVED:_.DONATION_SENT,icon:a?`donate-gold`:`donate-troops`,highlight:!0,createdAt:this.game.ticks(),focusID:i.smallID()})}onTargetPlayerEvent(e){let t=this.game.playerBySmallID(e.playerID),n=this.game.myPlayer();if(!n||!n.isFriendly(t))return;let r=this.game.playerBySmallID(e.targetID);this.addEvent({...L(`events_display.attack_request`,{name:t.displayName(),target:r.displayName()},[`name`,`target`]),type:_.ATTACK_REQUEST,highlight:!0,createdAt:this.game.ticks(),focusID:e.targetID})}emitGoToPlayerEvent(e){let t=this.game.playerBySmallID(e);t&&this.eventBus.emit(new ye(t))}emitGoToUnitEvent(e){this.eventBus.emit(new we(e))}onEmojiMessageEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.emoji.recipientID===`AllPlayers`?oe:this.game.playerBySmallID(e.emoji.recipientID),r=this.game.playerBySmallID(e.emoji.senderID);if(n===t){if(!this.userSettings.emojis())return;let t=r.displayName();this.addEvent({description:`${t}: ${e.emoji.message}`,parts:[{text:t,strong:!0},{text:`: `,strong:!1},{text:e.emoji.message,strong:!1,emoji:!0}],type:_.CHAT,icon:`emoji`,highlight:!0,createdAt:this.game.ticks(),focusID:e.emoji.senderID})}else r===t&&n!==`AllPlayers`?this.addEvent({...L(`events_display.sent_emoji`,{name:n.displayName(),emoji:e.emoji.message},[`name`],`emoji`),type:_.CHAT,icon:`emoji`,minor:!0,createdAt:this.game.ticks(),focusID:n.smallID()}):r===t&&this.addEvent({...L(`events_display.sent_emoji_all`,{emoji:e.emoji.message},[],`emoji`),type:_.CHAT,icon:`emoji`,minor:!0,createdAt:this.game.ticks()})}onUnitIncomingEvent(e){let t=this.game.myPlayer();if(!t||t.smallID()!==e.playerID)return;let n=this.game.unit(e.unitID),r=Ge[e.message];if(n&&r){this.addInboundMissile(n,e.message,r,e.messageType);return}let i={description:e.message};if(e.message.startsWith(`events_display.`)&&n){let t={name:n.owner().displayName()};e.messageType===_.NAVAL_INVASION_INBOUND&&(t.troops=C(n.troops())),i=L(e.message,t,[`name`,`troops`])}this.addEvent({...i,type:e.messageType,unsafeDescription:!1,highlight:!0,createdAt:this.game.ticks(),unitView:n})}getEventDescription(e){return e.unsafeDescription?o(ze(e.description)):e.description}renderBetrayalDebuffTimer(){let e=this.game.myPlayer();if(!e||!e.isTraitor())return a``;let n=e.getTraitorRemainingTicks(),r=Math.ceil(A(n));if(r<=0)return a``;let i=nt.important;return a`
      <li data-betrayal-debuff class=${Ze}>
        <div class="${R} ${i.body}">
          <span class="${et} ${i.icon} ${at}">
            <of-icon name="traitor" size=${i.iconSize}></of-icon>
          </span>
          <span class="${tt} ${i.text}">
            ${t(`events_display.betrayal_debuff_ends`,{time:r})}
          </span>
        </div>
        ${Le(n/this.game.config().traitorDuration())}
      </li>
    `}renderEventRow(e,t){let n=nt[t],r=this.leaving.includes(e),i=t===`important`&&Ye.has(e.type),o=ge(e.type),s=Object.keys(v).find(e=>v[e]===o),c=z(e),l=t===`important`&&s!==`info`&&!c,u=t=>N(e.createdAt,a`<span class="${t} ${ut} ${n.icon}">
          <of-icon
            name="warning"
            size=${n.iconSize}
            class=${dt}
          ></of-icon>
          <of-icon
            name="warning"
            size=${n.iconSize}
            class=${dt}
          ></of-icon>
        </span>`),d=a`
      <span class="${et} ${n.icon} ${c?lt:o}">
        <of-icon
          name=${e.icon??Je[e.type]}
          size=${n.iconSize}
        ></of-icon>
      </span>
      <span
        class="${tt} ${c?ct:i?rt:n.text}"
      >
        ${c?a`${u(`float-end ms-2 flex`)}${u(`me-1 inline-flex align-top`)}`:``}
        ${e.parts?e.parts.map(e=>e.strong?a`<strong dir="auto" class=${n.strong}
                      >${e.text}</strong
                    >`:e.emoji?a`<span data-emoji class=${it}>${e.text}</span>`:e.text):this.getEventDescription(e)}
      </span>
      ${e.requestedAt===void 0?``:a`<span
              data-row-seconds
              aria-hidden="true"
              class="${ot} ${n.text}"
              >${le(Math.ceil(A(this.requestTicksLeft(e.requestedAt))))}</span
            >`}
    `,{focusID:f,unitView:p}=e,m=f?()=>this.emitGoToPlayerEvent(f):p?()=>this.emitGoToUnitEvent(p):void 0;return a`
      <li
        data-event-row
        data-tier=${t}
        data-tone=${s}
        ?data-quiet=${i}
        ?data-request-pending=${e.requestedAt!==void 0}
        ?data-alarm=${c}
        ?data-leaving=${r}
        ?inert=${r}
        class="${Ze} ${r?Qe:``}"
        @animationend=${t=>this.endLeaving(t,e)}
        @animationcancel=${t=>this.endLeaving(t,e)}
      >
        ${l?a`<span data-tint class="${Re} ${o}"></span>`:``}
        ${c?N(e.createdAt,a`<span data-alarm-fill class=${st}></span>`):``}
        ${m?a`<button
                type="button"
                class="${R} ${n.body} ${$e}"
                @mousedown=${Pe}
                @click=${m}
              >
                ${d}
              </button>`:a`<div class="${R} ${n.body}">${d}</div>`}
      </li>
    `}render(){if(!this.active||!this._isVisible)return this.drawn.clear(),a``;let e=this.game.myPlayer(),n=!!(e&&e.isTraitor()&&e.getTraitorRemainingTicks()>0),r=[...this.events,...this.leaving].filter(F).sort(I),i=[...qe(this.events),...this.leaving.filter(e=>!F(e))].sort(I);this.drawn=new Set([...r,...i]);let o=this.events.filter(e=>e.spoken!==void 0);return a`
      <div
        class="flex flex-col gap-1 w-full min-[1200px]:w-96"
        @keydown=${M}
        @keyup=${M}
      >
        <div
          role="log"
          aria-relevant="additions"
          aria-label=${t(`events_display.log_label`)}
          class="sr-only"
        >
          ${k(o.filter(e=>!z(e)),e=>e.id,e=>a`<p>${e.spoken}</p>`)}
        </div>
        <div aria-live="assertive" class="sr-only">
          ${k(o.filter(z),e=>`${e.id}-${e.spokenAt}`,e=>a`<p>${e.spoken}</p>`)}
        </div>
        ${i.length>0?a`
                <div
                  class="${Xe} max-h-[12vh] lg:max-h-[22vh] events-container"
                >
                  <ul role="list" class="pointer-events-auto">
                    ${k(i,e=>e.id,e=>this.renderEventRow(e,`routine`))}
                  </ul>
                </div>
              `:``}
        ${r.length>0||n?a`
                <div
                  class="${Xe} max-h-[30vh] lg:max-h-[40vh] important-events-container"
                >
                  <ul role="list" class="pointer-events-auto">
                    ${k(r,e=>e.id,e=>this.renderEventRow(e,`important`))}
                    ${n?this.renderBetrayalDebuffTimer():``}
                  </ul>
                </div>
              `:``}
      </div>
    `}createRenderRoot(){return this}};l([p()],B.prototype,`_isVisible`,void 0),l([d(`.events-container`)],B.prototype,`_eventsContainer`,void 0),l([d(`.important-events-container`)],B.prototype,`_importantEventsContainer`,void 0),B=l([s(`events-display`)],B);var ft={playerType:`leaderboard.desc_playerType`,tiles:`leaderboard.desc_owned`,goldIncomePerMin:`leaderboard.desc_goldIncomePerMin`,shipTradeGoldPerMin:`leaderboard.desc_shipTradeGoldPerMin`,piracyGoldPerMin:`leaderboard.desc_piracyGoldPerMin`,trainTradeGoldPerMin:`leaderboard.desc_trainTradeGoldPerMin`,maxtroops:`leaderboard.desc_maxtroops`},pt=`fixed z-9400 hud-modal rounded-lg max-w-62 px-2.5 py-1.5 pointer-events-none text-white animate-hud-rise motion-reduce:animate-none`,mt=`text-[13px] font-bold`,ht=`text-xs text-white/70`,gt=`mt-1 border-t border-white/12 pt-1 text-[11px] text-white/55`,_t=6,V=8,H=class extends c{constructor(...e){super(...e),this.column=null,this.anchor=null,this.hint=!1,this.tooltipId=``,this.portal=null}createRenderRoot(){return this}disconnectedCallback(){this.removePortal(),super.disconnectedCallback()}updated(){let e=this.column,n=this.anchor;if(e===null||n===null||!n.isConnected){this.removePortal();return}this.portal===null&&(this.portal=document.createElement(`div`),document.body.appendChild(this.portal));let r=ft[e.id];h(a`<div
        id=${this.tooltipId}
        class=${pt}
        role="tooltip"
        data-column-tooltip
      >
        <div class=${mt}>${t(e.labelKey)}</div>
        ${r===void 0?x:a`<div class=${ht}>${t(r)}</div>`}
        ${this.hint?a`<div class=${gt}>
                ${t(`leaderboard.columns_hint`)}
              </div>`:x}
      </div>`,this.portal);let i=this.portal.firstElementChild,o=n.getBoundingClientRect(),s=Math.max(V,Math.min(o.left+(o.width-i.offsetWidth)/2,window.innerWidth-V-i.offsetWidth)),c=o.bottom+_t,l=c+i.offsetHeight+V<=window.innerHeight?c:o.top-_t-i.offsetHeight;i.style.left=`${s}px`,i.style.top=`${l}px`}removePortal(){this.portal?.remove(),this.portal=null}};l([i({attribute:!1})],H.prototype,`column`,void 0),l([i({attribute:!1})],H.prototype,`anchor`,void 0),l([i({type:Boolean})],H.prototype,`hint`,void 0),l([i({attribute:!1})],H.prototype,`tooltipId`,void 0),H=l([s(`column-tooltip`)],H);var vt=600,yt=2*vt,bt=240,U=new class{constructor(){this.history=new Map}record(e,t,n){let r=this.history.get(e);(!r||r.length>0&&r[r.length-1].tick>n)&&(r=[],this.history.set(e,r)),r.push({...t,tick:n});let i=n-yt;for(;r.length>0&&r[0].tick<i;)r.shift();r.length>bt&&r.splice(0,r.length-bt)}forget(e){this.history.delete(e)}resetAll(){this.history.clear()}goldIncomePerMin(e){return this.rate(e,e=>e.income)}shipTradeGoldPerMin(e){return this.rate(e,e=>e.trade)}trainTradeGoldPerMin(e){return this.rate(e,e=>e.train)}piracyGoldPerMin(e){return this.rate(e,e=>e.piracy)}rate(e,t){let n=this.history.get(e);if(!n||n.length<2)return 0;let r=n[0],i=n[n.length-1],a=(i.tick-r.tick)/vt;return a<=0?0:(t(i)-t(r))/a}};function W(e){return{width:`auto`,widest:()=>[`88.8M`],align:`end`,kinds:[`player`,`team`],isHideable:!0,...e,isOrderable:e.value!==void 0}}function G(e,t,n,r){return W({id:e,labelKey:t,headerVisual:{kind:`icon`,icon:r},widest:()=>[`888`],align:`center`,value:e=>e.totalUnitLevels(n),cell:e=>w(e.value)})}var xt={kind:`icon`,icon:`troops`},St=[W({id:`rank`,labelKey:`leaderboard.rank`,headerVisual:{kind:`text`,text:`#`},width:`30px`,widest:()=>[],align:`center`,isHideable:!1,cell:e=>String(e.position)}),W({id:`clan`,labelKey:`leaderboard.clan`,headerVisual:{kind:`icon`,icon:`clan`},width:`80px`,widest:()=>[],align:`center`,kinds:[`player`],cell:e=>e.clanTag??``}),W({id:`player`,labelKey:`leaderboard.player`,headerVisual:{kind:`icon`,icon:`player`},width:`calc(var(--stats-name, 100px) + var(--stats-chip, 0.75rem) - var(--stats-end-track, 0px))`,widest:()=>[],align:`start`,headerAlign:`center`,kinds:[`player`],isHideable:!1,cell:e=>e.name}),W({id:`playerType`,labelKey:`leaderboard.playerType`,headerVisual:{kind:`text`,text:`leaderboard.type`},menuIcon:`player-type`,kinds:[`player`],widest:()=>[t(`player_type.player`),t(`player_type.nation`),t(`player_type.bot`)],align:`center`,value:e=>{switch(e.type()){case b.Human:return 0;case b.Nation:return 1;case b.Bot:return 2;default:return 3}},cell:e=>{switch(e.value){case 0:return t(`player_type.player`);case 1:return t(`player_type.nation`);case 2:return t(`player_type.bot`);default:return`?`}}}),W({id:`team`,labelKey:`leaderboard.team`,headerVisual:{kind:`icon`,icon:`team`},width:`calc(var(--stats-name, 100px) + var(--stats-chip, 0.75rem) - var(--stats-end-track, 0px))`,widest:()=>[],align:`start`,headerAlign:`center`,kinds:[`team`],isHideable:!1,cell:e=>e.name}),W({id:`tiles`,labelKey:`leaderboard.owned`,headerVisual:{kind:`icon`,icon:`land`},widest:()=>[`99.9%`],value:e=>e.numTilesOwned(),cell:(e,t)=>{let n=t.numLandTiles()-t.numTilesWithFallout(),r=n>0?e.value/n*100:0;return`${r.toFixed(r<9.995?2:1)}%`}}),W({id:`gold`,labelKey:`leaderboard.gold`,headerVisual:{kind:`icon`,icon:`gold`},headerAlign:`center`,widest:()=>[`888.8M`],value:e=>Number(e.gold()),cell:e=>w(e.value)}),W({id:`goldIncomePerMin`,labelKey:`leaderboard.goldIncomePerMin`,headerVisual:{kind:`icon`,icon:`gold`,superscript:{text:`/m`}},value:e=>U.goldIncomePerMin(e.smallID()),cell:e=>w(e.value)}),W({id:`shipTradeGoldPerMin`,labelKey:`leaderboard.shipTradeGoldPerMin`,headerVisual:{kind:`icon`,icon:`port`,superscript:{text:`/m`}},value:e=>U.shipTradeGoldPerMin(e.smallID()),cell:e=>w(e.value)}),W({id:`piracyGoldPerMin`,labelKey:`leaderboard.piracyGoldPerMin`,headerVisual:{kind:`icon`,icon:`warship`,superscript:{text:`/m`}},value:e=>U.piracyGoldPerMin(e.smallID()),cell:e=>w(e.value)}),W({id:`trainTradeGoldPerMin`,labelKey:`leaderboard.trainTradeGoldPerMin`,headerVisual:{kind:`icon`,icon:`factory`,superscript:{text:`/m`}},value:e=>U.trainTradeGoldPerMin(e.smallID()),cell:e=>w(e.value)}),W({id:`troops`,labelKey:`leaderboard.troops`,headerVisual:xt,value:e=>e.troops(),cell:e=>C(e.value)}),W({id:`maxtroops`,labelKey:`leaderboard.maxtroops`,headerVisual:{...xt,superscript:{icon:`max`}},headerAlign:`center`,value:(e,t)=>t.config().maxTroops(e),cell:e=>C(e.value)}),G(`cities`,`leaderboard.cities`,y.City,`city`),G(`ports`,`leaderboard.ports`,y.Port,`port`),G(`factories`,`leaderboard.factories`,y.Factory,`factory`),G(`silos`,`leaderboard.launchers`,y.MissileSilo,`missile-silo`),G(`sams`,`leaderboard.sams`,y.SAMLauncher,`sam-launcher`),G(`warships`,`leaderboard.warships`,y.Warship,`warship`),W({id:`allies`,labelKey:`leaderboard.allies`,headerVisual:{kind:`icon`,icon:`alliance`,color:`text-green-400`},widest:()=>[`88`],align:`center`,value:e=>e.allies().length,cell:e=>w(e.value)}),W({id:`betrayals`,labelKey:`leaderboard.betrayals`,headerVisual:{kind:`icon`,icon:`traitor`,color:`text-red-400`},widest:()=>[`88`],align:`center`,value:e=>e.betrayals(),cell:e=>w(e.value)})];function K(e){return St.filter(t=>t.kinds.includes(e))}function Ct(e){for(let t of e.playerViews()){if(!t.isAlive()){U.forget(t.smallID());continue}U.record(t.smallID(),{income:t.goldEarned(),trade:t.tradeGold(),train:t.trainGold(),piracy:t.piracyGold()},e.ticks())}}function wt(e,t,n){let r=new Map;for(let i of n)i.value!==void 0&&r.set(i.id,i.value(e,t));return r}new Map(St.map(e=>[e.id,e]));var Tt=300,Et=50,Dt=600,Ot=class{constructor(e){this.last=null,this.jumpTicks=e}next(e,t,n){let r=this.last;return this.last={sort:e,tick:t,speed:n},r!==null&&r.sort===e&&t>=r.tick&&t-r.tick<=this.jumpTicks*Math.max(n,r.speed)}forget(){this.last=null}},kt=class{constructor(){this.index=new Map,this.moves=new Map}note(e){let t=new Map;this.moves=new Map,e.forEach((e,n)=>{t.set(e,n);let r=this.index.get(e);r!==void 0&&r!==n&&this.moves.set(e,{from:r,to:n})}),this.index=t}take(){let e=this.moves;return this.moves=new Map,e}drop(){this.moves=new Map}forget(){this.index=new Map,this.moves=new Map}},At=class{constructor(){this.history=[],this.trends=new Map}note(e,t){let n=t.ticks();if(this.history[this.history.length-1]?.tick===n)return;for(this.history.push({tick:n,ranks:e});this.history.length>1&&this.history[1].tick<=n-Tt;)this.history.shift();this.trends=new Map;let[r]=this.history,i=this.history.filter(e=>e.tick>n-Et);if(!(r.tick>n-Tt||t.ticksSinceStart()<Dt))for(let[e,t]of r.ranks){let n=i.map(t=>t.ranks.get(e));n.every(e=>e!==void 0&&e<t)?this.trends.set(e,`up`):n.every(e=>e!==void 0&&e>t)&&this.trends.set(e,`down`)}}shown(e){return e.filter(e=>this.trends.has(e)).length*2>e.length?new Map:this.trends}forget(){this.history=[],this.trends=new Map}},jt=24,Mt=180,Nt=4,Pt=4,Ft=3,It={duration:220,easing:`cubic-bezier(0.22, 1, 0.36, 1)`},Lt=3e3,Rt=300,zt={up:`leaderboard.trend_up`,down:`leaderboard.trend_down`},Bt={player:`leaderboard.players_table`,team:`leaderboard.teams_table`},Vt=.8,Ht=.95,Ut=`relative mt-1 text-xs md:text-[13px] text-white 2xl:[--stats-name:10rem] max-[360px]:[--stats-chip:0px]`,Wt=`[scrollbar-width:thin] [scrollbar-color:rgb(255_255_255_/_0.35)_transparent]`,Gt=`h-5.5 md:h-6 lg:h-6.5 border-b border-white/15 font-bold`,Kt=`min-w-0 whitespace-nowrap`,qt=`flex h-full w-full items-center gap-0.5`,q=`px-0.75`,Jt=`group cursor-pointer pointer-fine:hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Yt={sorted:`text-white`,other:`text-white/70`},Xt=15,Zt=`shrink-0 transition-transform duration-200 motion-reduce:transition-none`,Qt={start:{button:q,chevron:``},center:{button:`relative px-2.5`,chevron:`absolute end-0 top-1/2 -translate-y-1/2`},end:{button:q,chevron:`order-first`}},$t={none:`rotate-90 opacity-0 pointer-fine:group-hover:opacity-60`,desc:`rotate-90 text-aquarius`,asc:`-rotate-90 text-aquarius`},en=`h-6 md:h-7 pb-px not-last:border-b not-last:border-white/5`,tn={me:`bg-hud-panel bg-linear-to-r from-malibu-blue/25 to-malibu-blue/25 backdrop-blur-hud font-bold text-white`,mate:`font-bold text-white`,other:``},nn=`data-climbing:z-1 data-climbing:bg-hud-panel`,rn=`data-climbing:bg-hud-panel`,an={me:`pointer-fine:hover:from-malibu-blue/35 pointer-fine:hover:to-malibu-blue/35`,mate:`pointer-fine:hover:bg-white/6`,other:`pointer-fine:hover:bg-white/6`},on=`border-s-2 border-aquarius`,sn=`sticky z-2`,cn=[`top-0`,`top-(--stats-row)`,`top-[calc(2*var(--stats-row))]`],ln=[`bottom-0`,`bottom-(--stats-row)`,`bottom-[calc(2*var(--stats-row))]`],un=`bg-hud-panel backdrop-blur-hud`,dn=`pointer-fine:hover:bg-linear-to-r pointer-fine:hover:from-white/6 pointer-fine:hover:to-white/6`,fn={bottom:`before:absolute before:inset-x-1 before:top-0 before:border-t before:border-dashed before:border-white/30`,top:`after:absolute after:inset-x-1 after:bottom-0 after:border-b after:border-dashed after:border-white/30`},pn=`flex min-w-0 items-center px-0.75 tabular-nums`,mn={start:`justify-start text-start`,center:`justify-center text-center`,end:`justify-end text-end`},hn={rank:`text-[11px] md:text-xs`,player:`md:text-sm`,team:`md:text-sm`},gn=`font-medium text-white`,_n=`me-1 size-2 shrink-0 rounded-xs inset-ring inset-ring-black/40 max-[360px]:hidden`,vn=`relative ms-auto shrink-0 ps-1 text-[11px]`,yn=`text-white/55`,bn={rank:`text-white/55`,player:gn,team:gn},xn=`text-white/70`,Sn=`text-white/40`,Cn={attack:{icon:`sword`,tone:`text-red-400`,label:`leaderboard.mark_attacking_you`},traitor:{icon:`traitor`,tone:`text-orange-400`,label:`leaderboard.mark_traitor`},ally:{icon:`alliance`,tone:`text-green-400`,label:`leaderboard.mark_ally`},embargo:{icon:`embargo`,tone:`text-amber-400`,label:`leaderboard.mark_embargo`},offline:{icon:`disconnected`,tone:`text-white/50`,label:`leaderboard.mark_disconnected`}},wn=`ms-1 flex shrink-0`,Tn=11,En=`border-s border-white/8`,Dn=`border-s border-white/12`,On=`absolute inset-x-0.75 bottom-px md:bottom-0.5 h-[3px] overflow-hidden rounded-full bg-black/40 max-[360px]:hidden`,kn={ok:`bg-malibu-blue`,high:`bg-amber-400`,full:`bg-red-500`},An=`grid col-span-full h-0 overflow-hidden invisible`,jn=`flex flex-col px-0.75 font-bold tabular-nums whitespace-nowrap`,Mn=`me-px h-1 w-1.25 shrink-0 [&+span]:shrink-0`,Nn={up:`bg-green-400 [clip-path:polygon(50%_0,100%_100%,0_100%)]`,down:`bg-red-400 [clip-path:polygon(0_0,100%_0,50%_100%)]`},Pn=`inline-flex items-baseline gap-0.5`,Fn=`w-3.5 text-[11px] font-bold leading-0 text-white/55`,In=`-ms-1 text-white/55`;function Ln(e,n){let r=e.headerVisual;if(r===void 0)return a`<span>${t(e.labelKey)}</span>`;if(r.kind===`text`)return a`<span>${t(r.text)}</span>`;let i=r.superscript;return a`<span class=${Pn}>
    <of-icon
      class=${r.color??x}
      name=${r.icon}
      size=${n}
    ></of-icon>
    ${i===void 0?x:`icon`in i?a`<of-icon
              class=${In}
              name=${i.icon}
              size=${n-5}
            ></of-icon>`:a`<span class=${Fn}>${t(i.text)}</span>`}
  </span>`}function Rn(e){let t=e>=Ht?`full`:e>=Vt?`high`:`ok`;return a`<div
    class=${On}
    aria-hidden="true"
    data-gauge
    data-gauge-level=${t}
  >
    <div
      class="h-full ${kn[t]}"
      style="width: ${e*100}%"
    ></div>
  </div>`}var J=class extends c{constructor(...e){super(...e),this.game=null,this.speed=1,this.visible=!1,this.short=!1,this.userSettings=new S,this.rows=[],this.pointerMovedAt=null,this.sortKey=null,this.sortOrder=`desc`,this.scrollOffsetPx=0,this.tip=null,this.rowHeightPx=jt,this.viewportHeightPx=Mt,this.clock=new Ot(Rt),this.moves=new kt,this.trends=new At,this.glides=new Set,this.latestGlide=new WeakMap,this.leaving=[],this.folding=new WeakSet}createRenderRoot(){return this}willUpdate(e){e.has(`visible`)&&!this.visible&&(this.tip=null,this.leaving=[]);let t=this.tip;t&&!this.visibleColumns().some(e=>e.id===t.column.id)&&(this.tip=null),e.has(`visible`)&&!this.visible&&this.clock.forget(),e.has(`visible`)&&!this.visible&&(this.pointerMovedAt=null),e.has(`visible`)&&this.visible&&(this.scrollOffsetPx=0,this.updateStats())}updated(){let e=this.querySelector(`.stats-table-scroll`);if(!(e instanceof HTMLElement))return;let t=e.querySelector(`.stats-table-row:not([data-leaving])`),n=t instanceof HTMLElement?t.offsetHeight:0,r=e.clientHeight,i=!1;n>0&&n!==this.rowHeightPx&&(this.rowHeightPx=n,i=!0),r>0&&r!==this.viewportHeightPx&&(this.viewportHeightPx=r,i=!0),this.foldLeavingRows(e),i&&this.requestUpdate(),this.glideMovedRows(e)}glideMovedRows(e){let t=this.moves.take();if(t.size===0||!(`animate`in e)||g())return;let n=[...e.querySelectorAll(`.stats-table-row`)].flatMap(e=>{let n=t.get(e.dataset.key??``);return n===void 0?[]:[{row:e,...n}]}),r=this.scrollOffsetPx-this.rowHeightPx,i=this.scrollOffsetPx+this.viewportHeightPx;if(n.filter(({to:e})=>{let t=e*this.rowHeightPx;return t>=r&&t<i}).length>Pt)return;let a=this.heldBlock(this.rows.findIndex(({row:e})=>e.pinned)).edge!==null;for(let{row:e,from:t,to:r}of n){if((e.hasAttribute(`data-me`)||e.hasAttribute(`data-near`))&&(a||this.outOfView(t)||this.outOfView(r)))continue;let n=Math.max(-3,Math.min(Ft,t-r)),i=e.animate([{transform:`translateY(${n*this.rowHeightPx}px)`},{transform:`none`}],It);e.toggleAttribute(`data-climbing`,r<t),this.glides.add(i),this.latestGlide.set(e,i);let o=()=>{this.glides.delete(i),this.latestGlide.get(e)===i&&e.removeAttribute(`data-climbing`)};i.finished.then(o,o)}}stopGlides(){for(let e of this.glides)e.cancel();this.glides.clear()}outOfView(e){let t=e*this.rowHeightPx;return t<this.scrollOffsetPx||t+this.rowHeightPx>this.scrollOffsetPx+this.viewportHeightPx}onScroll(e){this.scrollOffsetPx=e.target.scrollTop}refresh(){this.visible&&this.updateStats()}seeked(){this.clock.forget()}visibleColumns(){let e=this.userSettings.statsColumns(this.tableKind);return K(this.tableKind).filter(t=>!t.isHideable||e.includes(t.id))}setSort(e){this.sortKey===e?this.sortOrder=this.sortOrder===`asc`?`desc`:`asc`:(this.sortKey=e,this.sortOrder=`desc`),this.updateStats(!1)}tooltipId(){return`${this.tableKind}-column-tooltip`}hideTip(e){this.tip?.column.id===e.id&&(this.tip=null)}hideMouseTip(e){if(this.tip?.column.id!==e.id)return;this.tip=null;let t=document.activeElement;if(!(t instanceof HTMLElement)||!this.contains(t)||!t.matches(`:focus-visible`))return;let n=t.closest(`[role="columnheader"]`)?.dataset.column,r=this.visibleColumns().find(e=>e.id===n);r&&(this.tip={column:r,anchor:t,hint:!1})}onContextMenu(e){e.preventDefault();let t=e.target;!(t instanceof Element)||!t.closest(`.stats-table-header`)||this.dispatchEvent(new CustomEvent(`columns-menu`,{detail:{x:e.clientX,y:e.clientY,header:t.closest(`[role="columnheader"]`)},bubbles:!0}))}onListPointerMove(e){e.pointerType===`mouse`&&(this.pointerMovedAt=performance.now())}onListPointerLeave(){this.pointerMovedAt!==null&&(this.pointerMovedAt=null,this.updateStats())}holdingOrder(){return this.pointerMovedAt!==null&&performance.now()-this.pointerMovedAt<Lt}inDrawnOrder(e){let t=this.rows.length,n=new Map(this.rows.map(({row:e},t)=>[e.key,t]));return e.sort((e,r)=>(n.get(e.row.key)??t)-(n.get(r.row.key)??t))}updateStats(e=this.holdingOrder()){if(this.game===null)return;let t=this.visibleColumns(),n=t.filter(e=>e.isOrderable);n.length>0&&!n.some(e=>e.id===this.sortKey)&&(this.sortKey=(n.find(e=>e.id===`tiles`)??n.find(e=>e.id!==`playerType`)??n[0]).id,this.sortOrder=`desc`);let r=this.sortKey,i=this.buildRows(this.game,t),a=this.sortOrder===`asc`?1:-1,o=this.rows,s=(n.length===0||r===null?i:i.sort((e,t)=>a*((e.values.get(r)??0)-(t.values.get(r)??0)))).map((e,t)=>({row:e,position:t+1}));this.rows=e?this.inDrawnOrder(s):s;let c=this.clock.next(`${r} ${this.sortOrder}`,this.game.ticks(),this.speed);c||(this.stopGlides(),this.moves.forget(),this.trends.forget()),this.moves.note(this.rows.map(({row:e})=>e.key)),this.noteTrends(this.game),this.leaving=this.findLeavingRows(o,c),this.leaving.length>0&&this.moves.drop(),this.requestUpdate()}heldBlock(e){if(e<0)return{from:0,to:0,edge:null};let t=Math.round(this.viewportHeightPx/this.rowHeightPx),n=e>=t,r=n?e-1:e,i=n&&t>=7?Math.min(e+2,this.rows.length):e+1,a=r*this.rowHeightPx,o=i*this.rowHeightPx,s=null;return a<this.scrollOffsetPx?s=`top`:o>this.scrollOffsetPx+this.viewportHeightPx&&(s=`bottom`),{from:r,to:i,edge:s}}noteTrends(e){this.trends.note(new Map(this.rows.map(({row:e,position:t})=>[e.key,t])),e)}shownTrends(e){return this.trends.shown(e.flatMap(e=>`placed`in e?[e.placed.row.key]:[]))}findLeavingRows(e,t){if(!t||g()||typeof Element.prototype.animate!=`function`)return[];let n=new Set(this.rows.map(({row:e})=>e.key)),r=Math.floor(this.scrollOffsetPx/this.rowHeightPx),i=(this.scrollOffsetPx+this.viewportHeightPx)/this.rowHeightPx,a=[],o=0;return e.forEach(({row:e,position:t},s)=>{n.has(e.key)||(s>=r&&s<i&&a.push({placed:{row:{...e,marks:void 0,troopFill:void 0,onClick:void 0},position:t,leaving:!0},at:s-o}),o++)}),o===0?this.leaving.filter(({placed:e})=>!n.has(e.row.key)):a}placeLeavingRows(e){let t=e=>`placed`in e&&!e.placed.leaving?e.index:-1;for(let{placed:n,at:r}of this.leaving){let i=e.findIndex(e=>t(e)===r),a=e.findIndex(e=>t(e)===r-1);if(i>=0)e.splice(i,0,{placed:n,index:r});else if(a>=0){let t=a+1;for(;t<e.length;t++){let n=e[t];if(!(`placed`in n)||!n.placed.leaving)break}e.splice(t,0,{placed:n,index:r})}}}foldLeavingRows(e){let t=new Set;for(let n of e.querySelectorAll(`[data-leaving]`)){let e=n.dataset.leaving;if(t.add(e),this.folding.has(n))continue;this.folding.add(n);let r=()=>{this.leaving=this.leaving.filter(({placed:t})=>t.row.key!==e),this.requestUpdate()};n.animate({height:`0px`,paddingBottom:`0px`,borderBottomWidth:`0px`,opacity:0},{duration:220,easing:`ease-in`,fill:`forwards`}).finished.then(r,r)}t.size<this.leaving.length&&(this.leaving=this.leaving.filter(({placed:e})=>t.has(e.row.key)))}renderHeaderCell(e,n){let r=t(e.labelKey),i=Ln(e,Xt),o=this.sortKey===e.id,s=e.headerAlign??e.align,c=`${qt} ${mn[s]} ${Yt[o?`sorted`:`other`]}`,l=Qt[s];return a`
      <div
        class="stats-table-header-cell ${Kt} ${n>0?Dn:``}"
        role="columnheader"
        aria-label=${e.isOrderable?x:r}
        data-column=${e.id}
        data-align=${s}
        ?data-rule=${n>0}
        aria-sort=${e.isOrderable?o?this.sortOrder===`asc`?`ascending`:`descending`:`none`:x}
        @pointerenter=${t=>{if(t.pointerType===`mouse`){let n=t.currentTarget;this.tip={column:e,anchor:n,hint:!0}}}}
        @pointerleave=${()=>this.hideMouseTip(e)}
        @contextmenu=${()=>this.hideMouseTip(e)}
      >
        ${e.isOrderable?a`<button
                type="button"
                class="${c} ${l.button} ${Jt}"
                aria-label=${r}
                aria-describedby=${this.tip?.column.id===e.id&&ft[e.id]!==void 0?this.tooltipId():x}
                @mousedown=${e=>{e.preventDefault()}}
                @click=${()=>this.setSort(e.id)}
                @focus=${t=>{let n=t.currentTarget;n.matches(`:focus-visible`)&&(this.tip={column:e,anchor:n,hint:!1})}}
                @blur=${()=>this.hideTip(e)}
                @keydown=${M}
                @keyup=${M}
              >
                ${i}
                <of-icon
                  class="${Zt} ${l.chevron} ${$t[o?this.sortOrder:`none`]}"
                  name="chevron-right"
                  size="10"
                ></of-icon>
              </button>`:a`<span class="${c} ${q}">${i}</span>`}
      </div>
    `}renderCell(e,t,n,r,i,o,s,c,l,u=[]){let d=e.id===`clan`&&n===``,f=d||e.value!==void 0&&e.id!==`playerType`&&r===0,p=i===`other`?bn[e.id]??xn:``;f&&(p=Sn);let m=e.id===`player`||e.id===`team`,h=c!==void 0;return a`
      <div
        class="stats-table-cell ${pn} ${h?`relative`:``} ${mn[e.align]} ${hn[e.id]??``} ${p} ${t>0?En:``} ${t===0&&i===`me`?on:``}"
        role="cell"
        data-column=${e.id}
        data-align=${e.align}
        ?data-rule=${t>0}
        ?data-zero=${f}
      >
        ${m&&o!==void 0?a`<span
                class=${_n}
                style="background: ${o}"
                aria-hidden="true"
                data-chip
              ></span>`:x}
        ${h?Rn(c):x}
        ${e.id===`rank`?this.renderTrend(l):x}
        <span
          class="min-w-0 truncate"
          dir=${m?`auto`:x}
          title=${m?n:x}
          >${d?`–`:n}</span
        >${u.map(e=>this.renderMark(e))}
        ${m&&s!==void 0?this.renderAlive(s):x}
      </div>
    `}renderAlive({count:e,total:n}){let r=t(`leaderboard.players_alive`);return a`<span
      class="${vn} ${e===0?Sn:yn}"
      title="${r} ${e}/${n}"
      data-alive
      ?data-zero=${e===0}
      ><span class="sr-only">${r} </span>${e}/${n}</span
    >`}renderMark(e){let{icon:n,tone:r,label:i}=Cn[e],o=t(i);return a`<span
      class="${wn} ${r}"
      role="img"
      aria-label=${o}
      title=${o}
      data-mark=${e}
      ><of-icon name=${n} size=${Tn}></of-icon
    ></span>`}renderTrend(e){if(e===void 0)return x;let n=t(zt[e]);return a`<span
      class="${Mn} ${Nn[e]}"
      role="img"
      aria-label=${n}
      title=${n}
      data-trend=${e}
    ></span>`}renderRow(e,t,{row:n,position:r,leaving:i=!1},o,s,c){let l=n.pinned?`me`:n.emphasized?`mate`:`other`,u=t.some(e=>e.id===`troops`)?`troops`:`maxtroops`,d=!i&&o>=s.from&&o<s.to,f=d&&!n.pinned,p=f&&s.edge!==null,m=s.edge===`bottom`?s.from:s.to-1,h=d&&s.to-s.from>1&&o===m?s.edge:null;return a`
      <div
        class="stats-table-row grid col-span-full ${en} ${d?rn:nn} ${tn[l]} ${d?`${sn} ${cn[o-s.from]} ${ln[s.to-1-o]}`:``} ${p?un:``} ${h===null?``:fn[h]} ${n.onClick?`cursor-pointer ${p?dn:an[l]}`:``} ${i?`overflow-hidden`:``}"
        style="grid-template-columns: subgrid; grid-column: 1 / -1;"
        role="row"
        aria-rowindex=${i?x:r+1}
        aria-hidden=${i?`true`:x}
        data-leaving=${i?n.key:x}
        translate="no"
        data-key=${n.key}
        ?data-me=${l===`me`}
        ?data-mate=${l===`mate`}
        ?data-near=${f}
        ?data-gap=${h!==null}
        @click=${n.onClick??x}
      >
        ${k(t,e=>e.id,(t,a)=>{let o=n.values.get(t.id)??0;return this.renderCell(t,a,i&&t.id===`rank`?``:t.cell({...n,position:r,value:o},e),o,l,n.color,n.alive,t.id===u?n.troopFill:void 0,c,t.id===`player`?n.marks:void 0)})}
        <div aria-hidden="true"></div>
      </div>
    `}render(){let e=this.game;if(!this.visible||e===null)return a``;let n=this.visibleColumns(),r=Math.max(0,Math.floor(this.scrollOffsetPx/this.rowHeightPx)-Nt),i=Math.min(this.rows.length,Math.ceil((this.scrollOffsetPx+this.viewportHeightPx)/this.rowHeightPx)+Nt),o=this.heldBlock(this.rows.findIndex(({row:e})=>e.pinned)),s=[],c=0,l=e=>{e>c&&s.push({spacer:(e-c)*this.rowHeightPx,from:c})},u=e=>{l(e),s.push({placed:this.rows[e],index:e}),c=e+1};for(let e=o.from;e<o.to;e++)e<r&&u(e);for(let e=r;e<i;e++)u(e);for(let e=o.from;e<o.to;e++)e>=i&&u(e);l(this.rows.length);let d=this.shownTrends(s);this.placeLeavingRows(s);let f=[...n.map(e=>e.width),`minmax(0px, max-content)`].join(` `);return a`
      <div class="stats-table ${Ut}">
        <!-- The room a host leaves at the table's end for a button over the
             header row (--stats-end-track) is kept outside the sideways
             scroll: it stays at the visible end, over no column. -->
        <div
          class="overflow-x-auto me-(--stats-end-track) ${Wt}"
          @contextmenu=${this.onContextMenu}
        >
          <div
            class="stats-table-content grid w-max min-w-full"
            style="grid-template-columns: ${f};"
            role="table"
            aria-label=${t(Bt[this.tableKind])}
            aria-rowcount=${this.rows.length+1}
          >
            <div
              class="stats-table-header grid col-span-full ${Gt}"
              style="grid-template-columns: subgrid; grid-column: 1 / -1;"
              role="row"
              aria-rowindex="1"
            >
              ${k(n,e=>e.id,(e,t)=>this.renderHeaderCell(e,t))}
            </div>

            <div
              class=${An}
              style="grid-template-columns: subgrid; grid-column: 1 / -1;"
              aria-hidden="true"
              data-sizer
            >
              ${n.map((e,t)=>a`<div
                    class="${jn} ${t>0?En:``}"
                  >
                    ${e.widest().map(e=>a`<span>${e}</span>`)}
                  </div>`)}
            </div>

            <div
              class="stats-table-scroll stats-rows grid col-span-full overflow-y-scroll overflow-x-hidden [overflow-anchor:none] ${Wt} ${this.short?`[--stats-max-rows:5]`:``}"
              style="grid-template-columns: subgrid; grid-column: 1 / -1;"
              role="rowgroup"
              @scroll=${this.onScroll}
              @pointerenter=${this.onListPointerMove}
              @pointermove=${this.onListPointerMove}
              @pointerleave=${this.onListPointerLeave}
            >
              ${k(s,e=>`spacer`in e?`spacer-${e.from}`:`${e.placed.leaving?`leaving`:`row`}-${e.placed.row.key}`,t=>`spacer`in t?a`<div
                        class="stats-table-spacer col-span-full"
                        style="height: ${t.spacer}px"
                        aria-hidden="true"
                      ></div>`:this.renderRow(e,n,t.placed,t.index,o,t.placed.leaving?void 0:d.get(t.placed.row.key)))}
            </div>
          </div>
        </div>
        <column-tooltip
          .column=${this.tip?.column??null}
          .anchor=${this.tip?.anchor??null}
          .hint=${this.tip?.hint??!1}
          .tooltipId=${this.tooltipId()}
        ></column-tooltip>
      </div>
    `}};l([i({type:Boolean})],J.prototype,`visible`,void 0),l([i({type:Boolean})],J.prototype,`short`,void 0),l([p()],J.prototype,`sortKey`,void 0),l([p()],J.prototype,`sortOrder`,void 0),l([p()],J.prototype,`scrollOffsetPx`,void 0),l([p()],J.prototype,`tip`,void 0);var zn=`group ms-auto grid h-6 shrink-0 self-start place-items-center rounded-md px-2 text-[11px] leading-4 tabular-nums text-white/70 cursor-copy select-all transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Bn=`col-start-1 row-start-1 transition-opacity duration-150 motion-reduce:transition-none group-data-copied:opacity-0`,Vn=`col-start-1 row-start-1 inline-flex items-center gap-1 font-semibold text-aquarius opacity-0 group-data-copied:animate-hud-copied motion-reduce:group-data-copied:animate-hud-copied-swap`;function Hn(e,n=``){return a`
    <button
      type="button"
      class="${zn} ${n}"
      data-game-id
      translate="no"
      title=${t(`common.click_to_copy`)}
      aria-label=${`${t(`help_modal.game_id_tooltip`)} ${e}`}
      @mousedown=${e=>{navigator.clipboard&&e.preventDefault()}}
      @click=${n=>{let r=n.currentTarget;navigator.clipboard?.writeText(e).then(()=>{r.toggleAttribute(`data-copied`,!0),r.nextElementSibling.textContent=t(`common.copied`)},()=>getSelection()?.selectAllChildren(r.firstElementChild))}}
      @animationend=${e=>{let t=e.currentTarget;t.removeAttribute(`data-copied`),t.nextElementSibling.textContent=``}}
      @keydown=${M}
      @keyup=${M}
    >
      <span class=${Bn}>${e}</span>
      <span class=${Vn}>
        <of-icon name="check" size="12"></of-icon>
        ${t(`common.copied`)}
      </span>
    </button>
    <span class="sr-only" role="status" data-game-id-status></span>
  `}var Un=`fixed left-(--menu-x) top-(--menu-y) z-9500 hud-modal rounded-xl p-1 flex flex-col w-max max-w-[calc(100vw-1rem)] max-h-[calc(100dvh-1rem)] text-white whitespace-nowrap animate-hud-rise motion-reduce:animate-none hud-sheet:inset-x-0 hud-sheet:top-auto hud-sheet:bottom-0 hud-sheet:w-auto hud-sheet:max-w-none hud-sheet:max-h-[85dvh] hud-sheet:rounded-b-none hud-sheet:pb-[calc(0.25rem+env(safe-area-inset-bottom))] hud-sheet:pl-[calc(0.25rem+env(safe-area-inset-left))] hud-sheet:pr-[calc(0.25rem+env(safe-area-inset-right))]`,Wn=`fixed inset-0 z-9500 hidden bg-black/50 hud-sheet:block`,Gn=`flex shrink-0 items-center gap-2 ps-2`,Kn=`min-h-0 overflow-y-auto overscroll-contain`,qn=`not-first:mt-1 not-first:border-t not-first:border-white/12`,Jn=`px-2 pt-2 pb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-aquarius`,Yn=`grid grid-cols-[repeat(2,minmax(0,auto))] gap-x-1 hud-sheet:flex hud-sheet:flex-wrap hud-sheet:landscape:block hud-sheet:landscape:columns-3`,Xn=`flex min-w-0 flex-col hud-sheet:grow hud-sheet:basis-0 hud-sheet:min-w-min hud-sheet:landscape:break-inside-avoid`,Zn=`col-span-2 grid grid-cols-subgrid hud-sheet:flex hud-sheet:w-full hud-sheet:flex-wrap hud-sheet:gap-x-1 hud-sheet:[&>label]:grow hud-sheet:[&>label]:basis-0 hud-sheet:[&>label]:min-w-min hud-sheet:landscape:break-inside-avoid`,Qn=`col-span-full px-2 pt-1.5 pb-0.5 text-[11px] leading-4 font-semibold uppercase tracking-[0.08em] text-white/45 hud-sheet:w-full`,$n=`relative flex h-7 cursor-pointer items-center gap-2 rounded-lg px-2 text-[13px] text-white/70 transition-colors hover:bg-white/10 active:bg-white/15 has-checked:text-white has-disabled:cursor-default has-disabled:opacity-60 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-aquarius hud-sheet:h-auto hud-sheet:min-h-9 hud-sheet:py-1 hud-sheet:landscape:min-h-8`,er=`flex w-8 shrink-0 items-center justify-end`,tr=16,nr=`min-w-0 flex-1 truncate hud-sheet:whitespace-normal`,rr=`ms-2 shrink-0 text-aquarius invisible peer-checked:visible`,ir=`mt-1 hidden max-sm:side-bar:flex shrink-0 items-center gap-2 border-t border-white/12 pt-1 ps-2`,ar=`text-[11px] text-white/55`,Y=8,X=[[{title:`leaderboard.group_identity`,columns:[`clan`,`playerType`]}],[{title:`leaderboard.group_economy`,columns:[`tiles`,`gold`,`goldIncomePerMin`,`shipTradeGoldPerMin`,`piracyGoldPerMin`,`trainTradeGoldPerMin`]},{title:`leaderboard.group_units`,columns:[`cities`,`ports`,`factories`,`silos`,`sams`,`warships`]}],[{title:`leaderboard.group_military`,columns:[`troops`,`maxtroops`]}],[{title:`leaderboard.group_diplomacy`,columns:[`allies`,`betrayals`]}]],or=new Set(X.flat().flatMap(e=>e.columns)),Z=class extends c{constructor(...e){super(...e),this.tables=[],this.gameId=``,this.open=!1,this.anchor=null,this.menuButton=null,this.returnFocus=null,this.returnRow=null,this.closedByHeaderPress=!1,this.portal=null,this.menuResize=typeof ResizeObserver>`u`?null:new ResizeObserver(([e])=>{this.anchor!==null&&this.place(e.target,this.anchor)}),this.userSettings=new S,this.onDocumentPointerDown=e=>{this.closedByHeaderPress=!1;let t=e.target;if(!this.open||this.portal?.contains(t))return;let n=t instanceof Element?t:null;if(n?.closest(`[data-column-menu-button]`))return;let r=n!==null&&n.closest(`.stats-table-header`)!==null;if(e.button===2&&r){e.preventDefault();return}this.closedByHeaderPress=r,this.close()},this.onDocumentPointerUp=()=>{this.closedByHeaderPress=!1},this.onFocusOut=e=>{let t=e.relatedTarget;this.open&&!(t instanceof Node&&this.portal?.contains(t))&&this.close()},this.onKeyDown=e=>{e.key===`Escape`&&(e.stopPropagation(),this.closeAndReturnFocus())},this.onViewportChange=e=>{let t=e.target;this.open&&!(t instanceof Node&&this.portal?.contains(t))&&this.renderPortal()}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),document.addEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.addEventListener(`pointerup`,this.onDocumentPointerUp,!0),document.addEventListener(`pointercancel`,this.onDocumentPointerUp,!0),window.addEventListener(`resize`,this.onViewportChange),window.addEventListener(`scroll`,this.onViewportChange,!0)}disconnectedCallback(){document.removeEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.removeEventListener(`pointerup`,this.onDocumentPointerUp,!0),document.removeEventListener(`pointercancel`,this.onDocumentPointerUp,!0),window.removeEventListener(`resize`,this.onViewportChange),window.removeEventListener(`scroll`,this.onViewportChange,!0),this.close(),this.removePortal(),super.disconnectedCallback()}updated(e){this.renderPortal(),e.has(`open`)&&this.open&&this.portal?.querySelector(this.returnFocus===null?`[data-column-menu]`:`input:enabled`)?.focus()}openFrom(e){if(this.open){this.closeAndReturnFocus();return}this.show(e,e)}toggleAt(e,t,n=null){if(this.closedByHeaderPress){this.closedByHeaderPress=!1;return}if(this.open){this.close();return}this.show({x:e,y:t},n)}show(e,t){let n=document.activeElement;this.returnFocus=n instanceof HTMLElement&&n.matches(`:focus-visible`)&&t!==null&&t.contains(n)?n:null,this.returnRow=this.returnFocus?.closest(`.stats-table-header`)??null,this.anchor=e,this.menuButton=this.getRootNode().querySelector(`[data-column-menu-button]`),this.menuButton?.setAttribute(`aria-expanded`,`true`),this.open=!0}close(){this.menuButton?.setAttribute(`aria-expanded`,`false`),this.menuButton=null,this.anchor=null,this.returnFocus=null,this.returnRow=null,this.open=!1}closeAndReturnFocus(){let e=this.focusToReturn();this.close(),e?.focus()}focusToReturn(){let e=this.returnFocus;return e===null||e.isConnected?e:(this.returnRow?.isConnected?this.returnRow:null)?.querySelector(`button`)??this.menuButton}toggle(e,t){let n=this.userSettings.statsColumns(e),r=n.includes(t);if(r&&n.length===1)return;let i=K(e).map(e=>e.id).filter(e=>e===t?!r:n.includes(e));this.userSettings.setStatsColumns(e,i),this.requestUpdate(),this.dispatchEvent(new Event(`columns-changed`,{bubbles:!0,composed:!0}))}renderSection(e){let n=this.userSettings.statsColumns(e),r=K(e).filter(e=>e.isHideable),i=t(Bt[e]),o=X.map((e,t)=>e.map((e,n)=>({title:e.title,columns:r.filter(r=>e.columns.includes(r.id)||t===0&&n===0&&!or.has(r.id))})).filter(e=>e.columns.length>0)).filter(e=>e.length>0);return a`
      <div
        class=${qn}
        role="group"
        aria-label=${i}
        data-column-section=${e}
      >
        ${this.tables.length>1?a`<div class=${Jn} aria-hidden="true">${i}</div>`:x}
        <div class=${Yn}>
          ${o.map(t=>t.map(r=>this.renderGroup(e,r,n,t.length===1)))}
        </div>
      </div>
    `}renderGroup(e,n,r,i){let o=t(n.title);return a`
      <div class=${i?Zn:Xn} role="group" aria-label=${o}>
        <div class=${Qn} aria-hidden="true">${o}</div>
        ${n.columns.map(t=>this.renderItem(e,t,r))}
      </div>
    `}renderItem(e,n,r){let i=r.includes(n.id),o=t(n.labelKey);return a`
      <label class=${$n} data-column=${n.id}>
        <input
          type="checkbox"
          class="peer sr-only"
          .checked=${i}
          ?disabled=${i&&r.length===1}
          @change=${t=>{this.toggle(e,n.id),t.target.matches(`:focus-visible`)||this.portal?.querySelector(`[data-column-menu]`)?.focus()}}
        />
        <span class=${er} aria-hidden="true">
          ${n.menuIcon===void 0?Ln(n,tr):a`<of-icon
                  name=${n.menuIcon}
                  size=${tr}
                ></of-icon>`}
        </span>
        <span class=${nr} title=${o}>${o}</span>
        <of-icon class=${rr} name="check" size="14"></of-icon>
      </label>
    `}renderPortal(){let e=this.anchor;if(!this.open||e===null||!this.isConnected){this.removePortal();return}this.portal===null&&(this.portal=document.createElement(`div`),this.portal.className=`column-picker-portal`,document.body.appendChild(this.portal));let n=t(`leaderboard.configure_columns`),r=t(`common.close`);h(a`
        <!--
          Closed once the press ends, not as it starts: gone any sooner, the
          release and a right-click's context menu would land on the map.
          Until then the press keeps focus in the menu.
        -->
        <div
          class=${Wn}
          data-column-scrim
          @pointerdown=${e=>e.preventDefault()}
          @click=${()=>this.close()}
          @contextmenu=${e=>{e.preventDefault(),this.close()}}
        ></div>
        <div
          class="column-picker-popover ${Un}"
          role="dialog"
          aria-label=${n}
          tabindex="-1"
          data-column-menu
          @keydown=${this.onKeyDown}
          @focusout=${this.onFocusOut}
        >
          <div class=${Gn}>
            <span class="${D} hud-caps">${n}</span>
            <button
              type="button"
              class="${Ee} ms-auto"
              aria-label=${r}
              title=${r}
              @mousedown=${e=>e.preventDefault()}
              @keydown=${M}
              @keyup=${M}
              @click=${()=>this.closeAndReturnFocus()}
            >
              <of-icon name="close" size="14"></of-icon>
            </button>
          </div>
          <div class=${Kn}>
            <!--
              Keyed: the player table opens above the team table when the
              spawn phase ends, and a focused box must stay its table's.
            -->
            ${k(this.tables,e=>e,e=>this.renderSection(e))}
          </div>
          ${this.gameId?a`
                  <div class=${ir} data-menu-game-id>
                    <span class=${ar} aria-hidden="true">
                      ${t(`help_modal.game_id_tooltip`)}
                    </span>
                    ${Hn(this.gameId)}
                  </div>
                `:x}
        </div>
      `,this.portal);let i=this.portal.lastElementChild;this.place(i,e),this.menuResize?.observe(i)}place(e,t){let{width:n,height:r}=e.getBoundingClientRect(),i,a,o;if(t instanceof HTMLElement){let e=t.getBoundingClientRect();i=e.left,a=e.bottom+4,o=e.top-4-r}else i=t.x,a=t.y,o=t.y-r;let s=window.innerWidth-Y-n,c=window.innerHeight-Y-r,l=a>c&&o>=Y?o:a;e.style.setProperty(`--menu-x`,`${Math.max(Y,Math.min(i,s))}px`),e.style.setProperty(`--menu-y`,`${Math.max(Y,Math.min(l,c))}px`)}removePortal(){this.menuResize?.disconnect(),this.portal?.remove(),this.portal=null}render(){return null}};l([i({attribute:!1})],Z.prototype,`tables`,void 0),l([i({attribute:!1})],Z.prototype,`gameId`,void 0),l([p()],Z.prototype,`open`,void 0),Z=l([s(`column-picker`)],Z);var sr=class extends J{constructor(...e){super(...e),this.eventBus=null,this.tableKind=`player`}refresh(){this.game!==null&&Ct(this.game),super.refresh()}buildRows(e,t){let n=e.myPlayer(),r=new Set((n?.incomingAttacks()??[]).filter(e=>!e.retreating).map(e=>e.attackerID)),i=t.some(e=>e.id===`troops`||e.id===`maxtroops`);return e.playerViews().filter(e=>e.isAlive()).map(a=>{let o=wt(a,e,t);return{key:a.id(),name:a.name(),clanTag:a.clanTag(),color:a.territoryColor().toRgbString(),values:o,emphasized:n!==null&&(a===n||a.isOnSameTeam(n)),pinned:a===n,marks:this.marks(a,n,r),troopFill:i?this.troopFill(a,e,o):void 0,onClick:()=>{this.eventBus!==null&&this.eventBus.emit(new ye(a))}}})}troopFill(e,t,n){let r=n.get(`troops`)??e.troops(),i=n.get(`maxtroops`)??t.config().maxTroops(e);return Math.min(1,r/Math.max(i,1))}marks(e,t,n){if(e===t)return[];let r=[];return n.has(e.smallID())&&r.push(`attack`),e.isTraitor()&&r.push(`traitor`),t?.isAlive()&&(e.isAlliedWith(t)?r.push(`ally`):e.hasEmbargoAgainst(t)&&r.push(`embargo`)),e.isDisconnected()&&r.push(`offline`),r.slice(0,2)}};sr=l([s(`player-stats`)],sr);var cr=`flex min-h-12 w-full items-center gap-3 rounded-lg px-2 py-1 text-start transition-colors disabled:opacity-60 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Q=`${cr} text-white hover:bg-white/6 active:bg-white/10`,lr=`${cr} text-red-400 hover:bg-red-500/15 active:bg-red-500/25`,ur=class{constructor(e=!0,t=!1,n=!1){this.isVisible=e,this.shouldPause=t,this.isPaused=n}},$=class extends c{constructor(...e){super(...e),this.isVisible=!1,this.alternateView=!1,this.shouldPause=!1,this.wasPausedWhenOpened=!1,this.gameConfig=null,this.mapNationCount=null,this.game=null,this.saveStatus=null,this.isDesktopQuery=typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(`(min-width: 640px)`):null,this.handleMediaChange=()=>{this.isAnimating=!1;let e=this.renderRoot?.querySelector(`details[data-game-modifiers]`);if(e){e.classList.remove(`is-closing`),e.open=this.isDesktop;let t=e.querySelector(`.details-grid-wrapper`);t&&(t.style.transition=`none`,t.style.gridTemplateRows=``,t.offsetHeight,t.style.transition=``)}this.requestUpdate()},this.handleOutsideClick=e=>{this.isVisible&&this.modalOverlay&&e.target===this.modalOverlay&&this.closeModal()},this.handleKeyDown=e=>{this.isVisible&&e.key===`Escape`&&this.closeModal()},this.isAnimating=!1,this.onSummaryClick=e=>{let t=e.currentTarget?.closest(`details`);if(!t||this.isAnimating){e.preventDefault();return}!t.open||window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches||(e.preventDefault(),this.isAnimating=!0,t.classList.add(`is-closing`))},this.onTransitionEnd=e=>{if(e.propertyName!==`grid-template-rows`)return;let t=e.currentTarget.closest(`details`);t?.classList.contains(`is-closing`)&&(t.classList.remove(`is-closing`),t.open=this.isDesktop),this.isAnimating=!1}}init(){this.eventBus.on(E,e=>{this.alternateView=e.alternateView,this.requestUpdate()}),this.eventBus.on(ur,e=>{this.isVisible=e.isVisible,this.shouldPause=e.shouldPause,this.wasPausedWhenOpened=e.isPaused,this.saveStatus!==`saving`&&(this.saveStatus=null),this.pauseGame(!0)})}get isDesktop(){return this.isDesktopQuery?.matches??!0}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`click`,this.handleOutsideClick,!0),window.addEventListener(`keydown`,this.handleKeyDown),this.isDesktopQuery?.addEventListener(`change`,this.handleMediaChange)}disconnectedCallback(){window.removeEventListener(`click`,this.handleOutsideClick,!0),window.removeEventListener(`keydown`,this.handleKeyDown),this.isDesktopQuery?.removeEventListener(`change`,this.handleMediaChange),super.disconnectedCallback()}get open(){return this.isVisible}openModal(){this.isVisible=!0,this.requestUpdate()}closeModal({keepPause:e=!1}={}){this.isVisible=!1,this.requestUpdate(),e||this.pauseGame(!1)}pauseGame(e){e?ie.gameplayStop():this.wasPausedWhenOpened||ie.gameplayStart(),this.shouldPause&&!this.wasPausedWhenOpened&&this.eventBus.emit(new xe(e))}onTerrainButtonClick(){this.alternateView=!this.alternateView,this.eventBus.emit(new E(this.alternateView)),this.requestUpdate()}onOpenSettingsButtonClick(){let e=document.getElementById(`game-settings`);if(e===null||typeof e.open!=`function`){console.warn(`In-game settings modal (#game-settings) not found`);return}this.closeModal({keepPause:!0}),e.open({tab:`gameplay`,onReturn:()=>this.openModal()})}onRenderDebugGuiButtonClick(){this.eventBus.emit(new Ce),this.closeModal()}onOpenGraphicsButtonClick(){document.getElementById(`game-settings`)?.openGraphicsPanel(()=>this.openModal())&&this.closeModal({keepPause:!0})}canSave(){let e=this.game;return e!==null&&e.config().gameConfig().gameType===ue.Singleplayer&&e.config().gameConfig().tutorial!==!0&&e.config().gameConfig().gameMap!==`Custom`&&!e.config().isReplay()&&ne(m()?.response??!1)}async onSaveButtonClick(){let e=this.game;if(!(e===null||this.saveStatus===`saving`)){this.saveStatus=`saving`;try{let t=await e.worker.snapshot(se.gitCommit()),n=e.config().gameConfig().gameMap,r=await ke(t,{name:dr(pe(n)??n,new Date),map:n,tick:e.ticks()});this.saveStatus=typeof r==`string`?r:`saved`}catch(e){console.warn(`Failed to save the game`,e),this.saveStatus=`request_failed`}}}renderSaveRow(){if(!this.canSave())return null;let e=this.saveStatus,n=t(e===null?`saved_games.save_desc`:`saved_games.save_status.${e}`);return a`
      <button
        class=${Q}
        data-save-game
        ?disabled=${e===`saving`}
        @click="${this.onSaveButtonClick}"
      >
        <of-icon name="save" size="20" class="text-white/70"></of-icon>
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="text-sm font-semibold">
            ${t(`saved_games.save_label`)}
          </div>
          <div
            class="text-xs text-white/55"
            data-save-status
            aria-live="polite"
          >
            ${n}
          </div>
        </div>
      </button>
    `}onExitButtonClick(){ce()}renderHeaderBadges(){let e=this.gameConfig??this.game?.config().gameConfig()??null;if(e===null)return null;let t=this.visibleAt;return a`
      <div
        class="flex flex-wrap items-center gap-2 px-2 pt-1"
        data-header-badges
      >
        <span class="border rounded-md ${_e}"
          >${n(e)}</span
        >
        <span class="border rounded-md ${te}"
          >${f(e.gameType,t)}</span
        >
      </div>
    `}getModifierData(){let t=this.gameConfig??this.game?.config().gameConfig()??null;if(t===null)return{c:null,settings:[],cheats:[],hasModifiers:!1,isSplitView:!1};let n=u(t,this.mapNationCount),r=(t.disabledUnits?.length??0)>0,i=e(t),a=i.length>0;return{c:t,settings:n,cheats:i,hasModifiers:n.length>0||r||a,isSplitView:r||a||n.length>=5}}renderMobileSummary(e){return a`
      <summary
        @click=${this.onSummaryClick}
        class="flex cursor-pointer list-none items-center justify-between px-2 py-1 select-none ${D} hover:text-white [&::-webkit-details-marker]:hidden sm:hidden"
      >
        <div class="flex items-center gap-2">
          <span>${t(`user_setting.modifiers`)}</span>
          <span
            class="rounded-full border border-white/10 bg-white/6 px-2 py-0.5 text-[10px] font-bold tracking-normal text-white/70"
          >
            ${e}
          </span>
        </div>
        <svg
          class="size-3.5 shrink-0 text-white/55 transition-transform duration-200 group-open:-rotate-90 group-[.is-closing]:rotate-0"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M9.78 12.78a.75.75 0 0 1-1.06 0L4.47 8.53a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 1.06L6.06 8l3.72 3.72a.75.75 0 0 1 0 1.06Z"
            clip-rule="evenodd"
          />
        </svg>
      </summary>
    `}renderAccordionStyles(){return a`
      <style>
        @media (max-width: 639px) {
          details[data-game-modifiers] > .details-grid-wrapper {
            display: grid;
            grid-template-rows: 0fr;
            transition: grid-template-rows 0.3s ease-out;
          }

          details[data-game-modifiers][open] > .details-grid-wrapper {
            grid-template-rows: 1fr;
          }

          details[data-game-modifiers].is-closing > .details-grid-wrapper {
            grid-template-rows: 0fr;
          }

          details[data-game-modifiers]
            > .details-grid-wrapper
            > .details-grid-inner {
            overflow: hidden;
          }
        }

        @media (min-width: 640px) {
          details[data-game-modifiers] > .details-grid-wrapper {
            display: block;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          details[data-game-modifiers] > .details-grid-wrapper {
            transition: none !important;
          }
        }
      </style>
    `}renderModifierContent(e,n,i){let o=t(`public_lobby.custom_default_settings`);return a`
      <div class="flex flex-col gap-3 ${i?``:`pt-2 sm:pt-0`}">
        <div>
          <div
            class="${i?``:`hidden sm:block `}mb-1 px-2 ${D}"
          >
            ${t(`user_setting.modifiers`)}
          </div>
          ${n.length>0?a`<div
                  class="flex flex-wrap gap-1.5 px-2"
                  data-modifier-tags
                >
                  ${n.map(e=>a`<span class=${ee}
                        >${de(e)}</span
                      >`)}
                </div>`:a`<div
                  class="px-2 text-sm text-white/70"
                  data-standard-settings
                >
                  ${o}
                </div>`}
        </div>
        ${r(e,`px-2`,`flat`)}
        ${fe(e,`px-2`,`flat`)}
      </div>
    `}renderModifiers(){let{c:e,settings:t,cheats:n,hasModifiers:r,isSplitView:i}=this.getModifierData();if(!r||e===null)return null;if(!i)return a`
        <div data-game-modifiers>
          ${this.renderModifierContent(e,t,!0)}
        </div>
      `;let o=t.length+(e.disabledUnits?.length??0)+n.length;return a`
      ${this.renderAccordionStyles()}
      <details class="group" data-game-modifiers ?open=${this.isDesktop}>
        ${this.renderMobileSummary(o)}
        <div
          class="details-grid-wrapper"
          @transitionend=${this.onTransitionEnd}
          @transitioncancel=${this.onTransitionEnd}
        >
          <div class="details-grid-inner">
            ${this.renderModifierContent(e,t,!1)}
          </div>
        </div>
      </details>
    `}renderGameInfo(e){let t=this.renderHeaderBadges(),n=this.renderModifiers();return t===null&&n===null?null:a`
      <div
        class="mt-2 flex flex-col gap-3 border-t border-white/10 pt-2 ${e?`sm:col-start-1 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:border-t-0 sm:border-e sm:pe-6 sm:pt-0`:``}"
      >
        ${t} ${n}
      </div>
    `}renderTopActions(){return a`
      ${this.renderSaveRow()}

      <button
        type="button"
        data-open-graphics
        class=${Q}
        @click=${this.onOpenGraphicsButtonClick}
      >
        <of-icon name="graphics" size="20" class="text-white/70"></of-icon>
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="text-sm font-semibold">
            ${t(`user_setting.tab_graphics`)}
          </div>
        </div>
        <of-icon
          name="chevron-right"
          size="16"
          class="text-white/55 rtl:-scale-x-100"
        ></of-icon>
      </button>

      <button
        class=${Q}
        data-open-settings
        @click="${this.onOpenSettingsButtonClick}"
      >
        <of-icon name="settings" size="20" class="text-white/70"></of-icon>
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="text-sm font-semibold">
            ${t(`user_setting.open_settings_label`)}
          </div>
          <div class="text-xs text-white/55">
            ${t(`user_setting.open_settings_desc`)}
          </div>
        </div>
        <of-icon
          name="chevron-right"
          size="16"
          class="text-white/55 rtl:-scale-x-100"
        ></of-icon>
      </button>

      <button
        class=${Q}
        role="switch"
        aria-checked=${this.alternateView}
        data-toggle-terrain
        @click="${this.onTerrainButtonClick}"
      >
        <of-icon name="terrain" size="20" class="text-white/70"></of-icon>
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="text-sm font-semibold">
            ${t(`user_setting.toggle_terrain`)}
          </div>
          <div class="text-xs text-white/55">
            ${t(`user_setting.toggle_view_desc`)}
          </div>
        </div>
        ${be(this.alternateView)}
      </button>
    `}renderBottomActions(){return a`
      <div class="mt-2 border-t border-white/10 pt-2">
        <div class="px-2 py-1 ${D}">
          ${t(`user_setting.development_only`)}
        </div>

        <button class=${Q} @click="${this.onRenderDebugGuiButtonClick}">
          <of-icon name="debug" size="20" class="text-white/70"></of-icon>
          <div class="flex min-w-0 flex-1 flex-col">
            <div class="text-sm font-semibold">
              ${t(`user_setting.render_debug_gui`)}
            </div>
            <div class="text-xs text-white/55">
              ${t(`user_setting.render_debug_gui_desc`)}
            </div>
          </div>
          <of-icon
            name="chevron-right"
            size="16"
            class="text-white/55 rtl:-scale-x-100"
          ></of-icon>
        </button>
      </div>

      <div class="mt-2 border-t border-white/10 pt-2">
        <button class=${lr} @click="${this.onExitButtonClick}">
          <of-icon name="exit" size="20"></of-icon>
          <div class="flex min-w-0 flex-1 flex-col">
            <div class="text-sm font-semibold">
              ${t(`user_setting.exit_game_label`)}
            </div>
            <div class="text-xs text-white/55">
              ${t(`user_setting.exit_game_info`)}
            </div>
          </div>
        </button>
      </div>
    `}render(){if(!this.isVisible)return null;let{isSplitView:e}=this.getModifierData();return a`
      <div
        class="modal-overlay fixed inset-0 z-2000 flex items-center justify-center bg-black/60 p-3 backdrop-blur-xs"
        @contextmenu=${e=>e.preventDefault()}
      >
        <div
          class="hud-modal flex max-h-[86dvh] w-full ${e?`max-w-[420px] sm:max-w-3xl`:`max-w-[420px]`} flex-col overflow-hidden text-white animate-hud-rise motion-reduce:animate-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-menu-title"
        >
          ${Te({title:t(`user_setting.game_menu_title`),titleId:`settings-menu-title`,onClose:()=>this.closeModal()})}

          <div class="overflow-y-auto p-3">
            <div
              class="${e?`grid grid-cols-1 sm:grid-cols-[1fr_360px] sm:gap-x-6`:`flex flex-col`}"
            >
              <div
                class="flex flex-col ${e?`sm:col-start-2 sm:row-start-1`:``}"
              >
                ${this.renderTopActions()}
              </div>

              ${this.renderGameInfo(e)}

              <div
                class="flex flex-col ${e?`sm:col-start-2 sm:row-start-2`:``}"
              >
                ${this.renderBottomActions()}
              </div>
            </div>
          </div>
        </div>
      </div>
    `}};l([p()],$.prototype,`isVisible`,void 0),l([p()],$.prototype,`alternateView`,void 0),l([d(`.modal-overlay`)],$.prototype,`modalOverlay`,void 0),l([i({type:Boolean})],$.prototype,`shouldPause`,void 0),l([i({type:Boolean})],$.prototype,`wasPausedWhenOpened`,void 0),l([i({attribute:!1})],$.prototype,`gameConfig`,void 0),l([i({attribute:!1})],$.prototype,`mapNationCount`,void 0),l([i({type:Number})],$.prototype,`visibleAt`,void 0),l([i({attribute:!1})],$.prototype,`game`,void 0),l([p()],$.prototype,`saveStatus`,void 0),$=l([s(`settings-modal`)],$);function dr(e,t){let n=e=>String(e).padStart(2,`0`),r=`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}`,i=`${n(t.getHours())}:${n(t.getMinutes())}`;return`${e.slice(0,47)} ${r} ${i}`}export{U as a,ze as c,M as d,Pe as f,Ae as g,Me as h,J as i,Re as l,A as m,ur as n,B as o,Ne as p,Hn as r,N as s,$ as t,Le as u};