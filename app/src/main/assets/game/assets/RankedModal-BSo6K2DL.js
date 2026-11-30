import{Bn as e,Do as t,Ha as n,Ia as r,Ma as i,Oa as a,Pa as o,Ui as s,Vn as c,Wa as l,es as u,vr as d,xr as f,yr as p}from"./index-BK8PZokB.js";var m=class extends c{isRankedEligible(){return s(this.userMeResponse)||this.portalSignedIn}constructor(){super(),this.routerName=`ranked`,this.elo=`...`,this.elo2v2=`...`,this.userMeResponse=!1,this.errorMessage=null,this.loading=!0,this.showTrustRequired=!1,this.portalSignedIn=!1,this.handleUserMeResponse=e=>{this.errorMessage=null,this.userMeResponse=e.detail,this.updateElo()},this.id=`page-ranked`}connectedCallback(){super.connectedCallback(),document.addEventListener(`userMeResponse`,this.handleUserMeResponse)}disconnectedCallback(){document.removeEventListener(`userMeResponse`,this.handleUserMeResponse),super.disconnectedCallback()}updateElo(){if(this.errorMessage){this.elo=t(`map_component.error`),this.elo2v2=t(`map_component.error`);return}if(this.isRankedEligible()){let e=this.userMeResponse?this.userMeResponse.player.leaderboard:void 0,n=t(`matchmaking_modal.no_elo`);this.elo=e?.oneVone?.elo??n,this.elo2v2=e?.twoVtwo?.elo??n}}async onOpen(){this.loading=!0,this.showTrustRequired=!1,this.elo=`...`,this.elo2v2=`...`,this.errorMessage=null;try{let e=await u();this.userMeResponse=e,this.portalSignedIn=l.isOnGamePortal()&&await l.getUserProfile()!==null}catch(e){console.warn(`Failed to fetch user profile for ranked modal`,e),this.userMeResponse=!1,this.errorMessage=t(`map_component.error`),this.elo=t(`map_component.error`),this.elo2v2=t(`map_component.error`)}finally{this.loading=!1,this.updateElo()}}createRenderRoot(){return this}renderHeaderSlot(){return e({title:t(`mode_selector.ranked_title`),onBack:()=>this.close(),ariaLabel:t(`common.back`)})}renderBody(){return n`
      <div class="custom-scrollbar p-6">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderCard(t(`mode_selector.ranked_1v1_title`),this.errorMessage??(this.isRankedEligible()?t(`matchmaking_modal.elo`,{elo:this.elo}):t(`mode_selector.ranked_title`)),()=>this.handleRanked(`1v1`))}
          ${this.renderCard(t(`mode_selector.ranked_2v2_title`),this.errorMessage??(this.isRankedEligible()?t(`matchmaking_modal.elo`,{elo:this.elo2v2}):t(`mode_selector.ranked_title`)),()=>this.handleRanked(`2v2`))}
          ${this.renderCard(t(`mode_selector.ranked_clanwars_title`),this.errorMessage??t(`mode_selector.ranked_clanwars_subtitle`),()=>this.handleRanked(`clanwars`),!0)}
        </div>
        <p class="mt-6 text-xs text-white/60 leading-relaxed text-center">
          ${t(`mode_selector.ranked_pairing_note`)}
        </p>
        ${this.showTrustRequired?p(this.isRankedEligible(),()=>this.showTrustRequired=!1,`ranked`):``}
      </div>
    `}renderCard(e,r,i,a=!1){let o=this.trustKnown()?d(f(this.userMeResponse),{tooltipTitle:t(`mode_selector.ranked_trust_tooltip_title`)}):``;return n`
      <button
        @click=${i}
        class="${a?`sm:col-span-2 `:``}relative flex flex-col w-full h-28 sm:h-32 rounded-2xl bg-malibu-blue border-0 transition-all duration-200 hover:bg-aquarius hover:scale-[1.03] hover:shadow-[var(--shadow-action-card-hover)] active:bg-malibu-blue/80 active:scale-[0.98] p-6 items-center justify-center gap-3"
      >
        <div class="flex flex-col items-center gap-1 text-center">
          <h3
            class="text-lg sm:text-xl font-bold text-white uppercase tracking-widest leading-tight"
          >
            ${e}
          </h3>
          <p
            class="text-xs text-white/80 uppercase tracking-wider whitespace-pre-line leading-tight"
          >
            ${r}
          </p>
        </div>
        ${o}
      </button>
    `}trustKnown(){return!this.loading&&this.errorMessage===null}async handleRanked(e){if(this.trustKnown()&&!f(this.userMeResponse)){this.showTrustRequired=!0;return}if(await a()===!1){this.close(),window.showPage?.(`page-account`);return}document.dispatchEvent(new CustomEvent(`open-matchmaking`,{detail:{mode:e}}))}};i([o()],m.prototype,`elo`,void 0),i([o()],m.prototype,`elo2v2`,void 0),i([o()],m.prototype,`userMeResponse`,void 0),i([o()],m.prototype,`errorMessage`,void 0),i([o()],m.prototype,`loading`,void 0),i([o()],m.prototype,`showTrustRequired`,void 0),i([o()],m.prototype,`portalSignedIn`,void 0),m=i([r(`ranked-modal`)],m);export{m as RankedModal};