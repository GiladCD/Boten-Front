import{Di as e,Do as t,Fa as n,Gi as r,Gr as i,Ha as a,Ia as o,La as s,Ma as c,Ml as l,Pa as u,Qr as d,Zi as f,_ as p,bl as m,d as h,do as g,f as _,g as v,h as y,ll as b,m as x,ml as S,p as C,qc as w,tt as T,u as E,v as D,vo as O,xl as k,za as A,zs as j}from"./index-C4aKJQEo.js";import{n as M,t as N}from"./OwnLevelBadge-ntrOklOQ.js";import{t as P}from"./repeat-BI83rWQU.js";import{i as F,o as I,r as L,t as R}from"./StillCardBackdrop-CWRy6CZF.js";var z=class extends s{constructor(...e){super(...e),this.feed=x,this.unsubscribe=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.syncHost(),v()&&(this.unsubscribe=p.subscribe(e=>{this.feed=e,this.syncHost()}))}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.unsubscribe=null}syncHost(){this.style.display=this.feed.mode===`off`?`none`:`block`}render(){let e=this.feed;if(e.mode===`off`)return A;let n=e.totals,r;return r=e.mode===`ended`?a`<div class="text-[12.5px] text-white">
        ${n?t(`jingle_jam.thanks_short`,{amount:y(n.raisedPence)}):t(`jingle_jam.thanks`)}
      </div>`:e.mode===`live`&&n?a`<div class="text-[12.5px] leading-tight">
          ${n.approx?a`<span class="text-white/60"
                  >${t(`jingle_jam.approx`)}</span
                >`:A}
          <b class="text-white text-sm font-black tabular-nums"
            >${y(n.raisedPence)}</b
          >
          <span class="text-white/65"
            >${t(`jingle_jam.raised_for`)}</span
          >
        </div>
        ${h(e)?a`<div class="mt-1 flex items-center gap-2">
                <div class="min-w-0 flex-1">
                  ${_(D(n.matchPence,n.matchCapPence),!0)}
                </div>
                <span class="shrink-0 text-[11px] tabular-nums text-white/60"
                  >${t(`jingle_jam.matched_short`,{matched:y(n.matchPence),cap:y(n.matchCapPence)})}</span
                >
              </div>`:A}`:a`<div class="text-[12.5px] text-white">
        ${t(`jingle_jam.tracker_static`)}
      </div>`,a`<div
      class="flex min-h-12 items-center gap-3 rounded-xl border border-white/10 border-l-[3px] border-l-cyber-yellow bg-white/[0.03] px-3 py-2"
      data-mode="${e.mode}"
    >
      ${C(`sm`)}
      <div class="min-w-0 flex-1">${r}</div>
      ${e.mode===`ended`?A:E(e.donateUrl,`sm`)}
    </div>`}};c([u()],z.prototype,`feed`,void 0),z=c([o(`jj-tracker`)],z);function B(e,t){return e===t||e!==void 0&&t!==void 0&&e.level===t.level&&e.prestige===t.prestige&&e.legend===t.legend}var V=class extends s{constructor(...t){super(...t),this.gameMode=S.FFA,this.clients=[],this.teamPreview=[],this.teamMaxSize=0,this.lobbyCreatorClientID=``,this.currentClientID=``,this.teamCount=2,this.nameReveals=[],this.anonymizeNames=!1,this.nationCount=0,this.isPublicGame=!1,this.showTeamColors=!1,this._clanUpdateTimeout=null,this._teamClanTags=new Map,this._viewerFriends=new Set,this._ownHiddenBadge=N(),this._cosmetics=e(),this._catalogueRequest=new F(()=>d(),e=>{this._cosmetics=e}),this._onArtLoaded=()=>this.requestUpdate(),this.userSettings=new j}get theme(){return I.current()}get activePlayers(){return this.clients.filter(e=>!e.spectator)}get spectators(){return this.clients.filter(e=>e.spectator===!0)}get effectiveNationCount(){return this.isPublicGame&&this.teamCount===`Humans Vs Nations`?this.activePlayers.length:this.nationCount}willUpdate(e){if(e.has(`clients`)&&this._cosmetics===null&&this.clients.some(e=>e.cardBackground!==void 0)&&this._catalogueRequest.request(),e.has(`clients`)||e.has(`currentClientID`)){let e=this.currentClientID?this.clients.find(e=>e.clientID===this.currentClientID):void 0;this._viewerFriends=new Set(e?.friends??[])}if((e.has(`currentClientID`)||e.has(`clients`))&&this.currentClientID){let e=this.currentClientID;M().then(t=>{this.currentClientID===e&&(B(t,this._ownHiddenBadge)||(this._ownHiddenBadge=t))})}if(e.has(`gameMode`)||e.has(`clients`)||e.has(`teamCount`)||e.has(`nationCount`)||e.has(`isPublicGame`)){let e=this.getTeamList();this.computeTeamPreview(e),this.showTeamColors=e.length<=7}}disconnectedCallback(){super.disconnectedCallback(),this._clanUpdateTimeout!==null&&(window.clearTimeout(this._clanUpdateTimeout),this._clanUpdateTimeout=null)}render(){return a`
      <div class="border-t border-white/10 pt-6">
        <div class="flex justify-between items-center mb-4">
          <div
            class="text-xs font-bold text-white/40 uppercase tracking-widest"
          >
            ${this.activePlayers.length}
            ${this.activePlayers.length===1?t(`host_modal.player`):t(`host_modal.players`)}
            <span style="margin: 0 8px;">•</span>
            ${this.effectiveNationCount}
            ${this.effectiveNationCount===1?t(`host_modal.nation_player`):t(`host_modal.nation_players`)}
          </div>
        </div>
        <div
          class="players-list block rounded-lg border border-white/10 bg-white/5 p-2"
        >
          ${this.gameMode===S.Team?this.renderTeamMode():this.renderFreeForAll()}
        </div>
        ${this.renderSpectators()}
      </div>
    `}renderSpectators(){let e=this.spectators;return e.length===0?a``:a`
      <div class="mt-4">
        <div
          class="text-xs font-bold text-white/40 uppercase tracking-widest mb-4"
        >
          ${e.length}
          ${e.length===1?t(`host_modal.spectator`):t(`host_modal.spectators`)}
        </div>
        <div
          class="players-list block rounded-lg border border-white/10 bg-white/5 p-2"
        >
          ${P(e,e=>e.clientID??e.username,e=>a`<span
                class="player-tag ${this.isCurrentPlayer(e)?`current-player`:``}"
                style=${T(this.tagBackdrop(e))}
              >
                <span class="text-white"
                  >${this.renderLevelBadge(e,!1)}${this.getClientDisplayName(e)}
                  ${this.renderVerifiedBadge(e)}</span
                >
              </span>`)}
        </div>
      </div>
    `}createRenderRoot(){return this}renderTeamMode(){let e=this.teamPreview.filter(e=>e.players.length>0||e.team===b.Nations),n=this.teamPreview.filter(e=>e.players.length===0&&e.team!==b.Nations),r=this.anyVisibleLevelBadge(this.activePlayers);return a` <div
      class="flex flex-col md:flex-row gap-3 md:gap-4 items-stretch"
    >
      <div
        class="w-full md:w-60 bg-gray-800 p-2 border border-gray-700 rounded-lg"
      >
        <div class="font-bold mb-1.5 text-gray-300 text-sm">
          ${t(`host_modal.players`)}
        </div>
        ${P(this.activePlayers,e=>e.clientID??e.username,e=>{let t=this.getClientDisplayName(e);return a`<div
              class="px-2 py-1 rounded-sm mb-1 text-xs text-white border break-words
                ${this.isCurrentPlayer(e)?`bg-malibu-blue/20 border-sky-500/40`:`bg-gray-700/70 border-transparent`}"
              style=${T(this.tagBackdrop(e))}
            >
              ${this.renderLevelBadge(e,r)}${t}
              ${this.renderVerifiedBadge(e)}
              ${this.renderFriendBadge(e)}
            </div>`})}
      </div>
      <div class="flex-1 flex flex-col gap-3 md:gap-4 md:pr-1">
        <div>
          <div class="font-semibold text-gray-200 mb-1 text-sm">
            ${t(`host_modal.assigned_teams`)}
          </div>
          <div class="w-full grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
            ${P(e,e=>e.team,e=>this.renderTeamCard(e,!1))}
          </div>
        </div>
        <div>
          ${n.length>0?a`<div class="font-semibold text-gray-200 mb-1 text-sm">
                  ${t(`host_modal.empty_teams`)}
                </div>`:``}
          <div class="w-full grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
            ${P(n,e=>e.team,e=>this.renderTeamCard(e,!0))}
          </div>
        </div>
      </div>
    </div>`}renderRevealToggle(e){if(!this.onToggleNameReveal||!this.anonymizeNames)return a``;let n=this.nameReveals.includes(e);return a`<button
      @click=${()=>this.onToggleNameReveal?.(e)}
      title=${t(`host_modal.toggle_name_reveal`)}
      style="background:none;border:none;cursor:pointer;font-size:13px;line-height:1;margin-left:4px;opacity:${n?`1`:`0.35`};"
    >
      👁
    </button>`}renderFreeForAll(){return a`${P(this.activePlayers,e=>e.clientID??e.username,e=>{let n=this.getClientDisplayName(e);return a`<span
          class="player-tag ${this.isCurrentPlayer(e)?`current-player`:``}"
          style=${T(this.tagBackdrop(e))}
        >
          <span class="text-white"
            >${this.renderLevelBadge(e,!1)}${n}
            ${this.renderVerifiedBadge(e)}
            ${this.renderFriendBadge(e)}</span
          >
          ${this.renderRevealToggle(e.clientID)}
          ${e.clientID===this.lobbyCreatorClientID?a`<span class="host-badge"
                  >(${t(`host_modal.host_badge`)})</span
                >`:this.onKickPlayer?a`<button
                    class="remove-player-btn"
                    @click=${()=>this.onKickPlayer?.(e.clientID)}
                    aria-label=${t(`host_modal.remove_player`,{username:n})}
                  >
                    <svg
                      class="h-2.5 w-2.5 stroke-white"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.5"
                      stroke-linecap="round"
                    >
                      <line x1="4" y1="4" x2="12" y2="12" />
                      <line x1="12" y1="4" x2="4" y2="12" />
                    </svg>
                  </button>`:a``}
        </span>`})} `}renderTeamCard(e,n=!1){let r=e.team===b.Nations?this.effectiveNationCount:e.players.length,i=e.team===b.Nations?this.effectiveNationCount:this.teamMaxSize,o=this._teamClanTags.get(e.team)??null,s=g(e.team,o),c=this.anyVisibleLevelBadge(e.players);return a`
      <div
        class="bg-gray-800 border rounded-xl flex flex-col
          ${this.teamContainsCurrentPlayer(e)?`border-sky-500/60`:`border-gray-700`}"
      >
        <div
          class="px-2 py-1 font-bold flex items-center justify-between text-white rounded-t-xl text-[13px] gap-2 bg-gray-700/70"
        >
          <div class="flex items-center gap-1.5 min-w-0">
            ${this.showTeamColors?a` <span
                    class="inline-block w-2.5 h-2.5 rounded-full border-2 border-white/90 shadow-inner bg-(--bg) shrink-0"
                    style="--bg:${this.teamHeaderColor(e.team)};"
                  ></span>`:null}
            <span class="truncate">${s}</span>
          </div>
          <span class="text-white/90 font-bold text-[13px] shrink-0"
            >${r}/${i}</span
          >
        </div>
        <div class="p-2 ${n?``:`flex flex-col gap-1.5`}">
          ${n?a`<div class="text-[11px] italic text-gray-400">
                  ${t(`host_modal.empty_team`)}
                </div>`:P(e.players,e=>e.clientID??e.username,e=>{let n=this.getClientDisplayName(e);return a` <div
                      class="px-2 py-1 rounded-sm text-xs flex items-center justify-between border
                      ${this.isCurrentPlayer(e)?`bg-malibu-blue/20 border-sky-500/40`:`bg-gray-700/70 border-transparent`}"
                      style=${T(this.tagBackdrop(e))}
                    >
                      <span class="flex items-center gap-1 min-w-0">
                        ${this.renderLevelBadge(e,c)}
                        <span class="truncate text-white">${n}</span>
                        ${this.renderVerifiedBadge(e)}
                        ${this.renderFriendBadge(e)}
                      </span>
                      ${this.renderRevealToggle(e.clientID)}
                      ${e.clientID===this.lobbyCreatorClientID?a`<span class="ml-2 text-[11px] text-green-300"
                              >(${t(`host_modal.host_badge`)})</span
                            >`:this.onKickPlayer?a`<button
                                class="remove-player-btn ml-2"
                                @click=${()=>this.onKickPlayer?.(e.clientID)}
                                aria-label=${t(`host_modal.remove_player`,{username:n})}
                              >
                                <svg
                                  class="h-2.5 w-2.5 stroke-white"
                                  viewBox="0 0 16 16"
                                  fill="none"
                                  stroke="currentColor"
                                  stroke-width="2.5"
                                  stroke-linecap="round"
                                >
                                  <line x1="4" y1="4" x2="12" y2="12" />
                                  <line x1="12" y1="4" x2="4" y2="12" />
                                </svg>
                              </button>`:a``}
                    </div>`})}
        </div>
      </div>
    `}getTeamList(){if(this.gameMode!==S.Team)return[];let e=this.activePlayers.length+this.effectiveNationCount,t=this.teamCount;if(t===`Humans Vs Nations`)return[b.Humans,b.Nations];let n;return n=typeof t==`number`?Math.max(2,t):Math.max(2,Math.ceil(e/(t===`Duos`?2:t===`Trios`?3:t===`Quads`?4:2))),n<8?[b.Red,b.Blue,b.Yellow,b.Green,b.Purple,b.Orange,b.Teal].slice(0,n):Array.from({length:n},(e,t)=>`Team ${t+1}`)}teamHeaderColor(e){try{return this.theme.teamColor(e).toHex()}catch{return`#3b3f46`}}computeTeamPreview(e=[]){if(this.gameMode!==S.Team){this.teamPreview=[],this.teamMaxSize=0,this._teamClanTags.clear(),this._clanUpdateTimeout!==null&&(window.clearTimeout(this._clanUpdateTimeout),this._clanUpdateTimeout=null);return}if(this.teamCount===`Humans Vs Nations`){this.teamMaxSize=this.activePlayers.length,this.teamPreview=[{team:b.Humans,players:[...this.activePlayers]},{team:b.Nations,players:[]}],this.triggerClanUpdate();return}let t=f(this.activePlayers.map(e=>new m(e.username,k.Human,e.clientID,e.clientID,!1,e.clanTag,e.friends??[],e.teamIndex??null)),e,this.teamCount,this.effectiveNationCount),n=new Map;for(let t of e)n.set(t,[]);for(let[e,r]of t.entries()){if(r===`kicked`)continue;let t=n.get(r);if(!t)continue;let i=this.clients.find(t=>t.clientID===e.clientID);i&&t.push(i)}this.teamCount===`Duos`?this.teamMaxSize=2:this.teamCount===`Trios`?this.teamMaxSize=3:this.teamCount===`Quads`?this.teamMaxSize=4:this.teamMaxSize=Math.max(1,Math.ceil((this.activePlayers.length+this.effectiveNationCount)/e.length)),this.teamPreview=e.map(e=>({team:e,players:n.get(e)??[]})),this.triggerClanUpdate()}triggerClanUpdate(){this._teamClanTags.size===0?this.updateTeamClanTags():this.scheduleClanUpdate()}scheduleClanUpdate(){this._clanUpdateTimeout===null&&(this._clanUpdateTimeout=window.setTimeout(()=>{this.updateTeamClanTags(),this._clanUpdateTimeout=null,this.requestUpdate()},500))}updateTeamClanTags(){this._teamClanTags.clear();for(let e of this.teamPreview){let t=O(e.players);this._teamClanTags.set(e.team,t)}}isCurrentPlayer(e){return!!this.currentClientID&&e.clientID===this.currentClientID}teamContainsCurrentPlayer(e){return e.players.some(e=>this.isCurrentPlayer(e))}getClientDisplayName(e){let t=l(e.username,e.clanTag);return!this.userSettings.anonymousNames()||this.currentClientID&&e.clientID===this.currentClientID?t:l(r(e.username,k.Human)??e.username,e.clanTag)}tagBackdrop(e){if(this.userSettings.anonymousNames()&&!this.isCurrentPlayer(e))return;let t=R(e.cardBackground,this._cosmetics,this._onArtLoaded);return t===null?void 0:L(t,this.isCurrentPlayer(e))}renderVerifiedBadge(e){let n=this.userSettings.anonymousNames()&&!this.isCurrentPlayer(e);return e.verified!==!0||n?a``:a`<svg
      viewBox="0 0 24 24"
      class="inline-block w-3.5 h-3.5 align-[-2px] text-blue-400 shrink-0"
      aria-label=${t(`username.verified_heading`)}
    >
      <circle cx="12" cy="12" r="10" fill="currentColor"></circle>
      <path
        d="M7.5 12.5l3 3 6-6.5"
        stroke="white"
        stroke-width="2.2"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
      ></path>
    </svg>`}visibleLevelBadge(e){return this.isCurrentPlayer(e)?w(e.levelBadge)??this._ownHiddenBadge:this.userSettings.anonymousNames()?void 0:w(e.levelBadge)}anyVisibleLevelBadge(e){return e.some(e=>this.visibleLevelBadge(e)!==void 0)}renderLevelBadge(e,t){let n=this.visibleLevelBadge(e);return n===void 0?t?a`<span
            class="lobby-level-slot inline-block w-6 h-6 align-[-7px] shrink-0 mr-1.5"
            aria-hidden="true"
          ></span>`:a``:a`<level-badge
      stagger
      class="inline-block align-[-7px] shrink-0 mr-1.5"
      .level=${n.level}
      .prestige=${n.prestige}
      ?legend=${n.legend}
      size="24"
    ></level-badge>`}renderFriendBadge(e){return!this._viewerFriends.has(e.clientID)||this.isCurrentPlayer(e)||this.anonymizeNames||this.userSettings.anonymousNames()?a``:a`<svg
      viewBox="0 0 24 24"
      class="lobby-friend-badge inline-block w-4 h-4 align-[-3px] text-emerald-400 shrink-0"
      fill="currentColor"
      aria-label=${t(`friends.lobby_marker`)}
    >
      <title>${t(`friends.lobby_marker`)}</title>
      <circle cx="9" cy="8" r="3.6"></circle>
      <path
        d="M9 13.2c-3.4 0-6.3 1.7-6.3 3.9V20h12.6v-2.9c0-2.2-2.9-3.9-6.3-3.9z"
      ></path>
      <circle cx="17.4" cy="8.6" r="2.9"></circle>
      <path
        d="M17.4 13.4c-.7 0-1.3.06-1.9.18 1.2 1 1.9 2.24 1.9 3.52V20h5.4v-2.6c0-1.9-2.4-4-5.4-4z"
      ></path>
    </svg>`}};c([n({type:String})],V.prototype,`gameMode`,void 0),c([n({type:Array})],V.prototype,`clients`,void 0),c([u()],V.prototype,`teamPreview`,void 0),c([u()],V.prototype,`teamMaxSize`,void 0),c([n({type:String})],V.prototype,`lobbyCreatorClientID`,void 0),c([n({type:String})],V.prototype,`currentClientID`,void 0),c([n({attribute:`team-count`})],V.prototype,`teamCount`,void 0),c([n({type:Function})],V.prototype,`onKickPlayer`,void 0),c([n({type:Function})],V.prototype,`onToggleNameReveal`,void 0),c([n({type:Array})],V.prototype,`nameReveals`,void 0),c([n({type:Boolean})],V.prototype,`anonymizeNames`,void 0),c([n({type:Number})],V.prototype,`nationCount`,void 0),c([n({type:Boolean})],V.prototype,`isPublicGame`,void 0),c([u()],V.prototype,`showTeamColors`,void 0),c([u()],V.prototype,`_ownHiddenBadge`,void 0),c([u()],V.prototype,`_cosmetics`,void 0),V=c([o(`lobby-player-view`)],V);function H(){if(!i.isAvailable())return;let e=t(`public_lobby.invite_friends`);return a`<button
    data-test-invite-friends
    type="button"
    @click=${()=>void i.openInviteDialog()}
    class="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 rounded-lg px-2 py-1 border border-white/10 text-white/60 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors"
    title=${e}
    aria-label=${e}
  >
    <svg
      class="w-4 h-4"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zM16 7a1 1 0 00-2 0v2h-2a1 1 0 000 2h2v2a1 1 0 002 0v-2h2a1 1 0 000-2h-2V7z"
      ></path>
    </svg>
    ${e}
  </button>`}export{H as t};