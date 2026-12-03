import{Aa as e,Do as t,Fa as n,Ha as r,Ia as i,K as a,La as o,Ma as s,No as c,Pa as l,Po as u,Wa as d,es as f,ts as p,wc as m}from"./index-Dkp-oZkG.js";import"./CapIcon-DZ5RjDhG.js";import"./PlutoniumIcon-D-ECVQwI.js";var h=class extends o{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.claiming=!1}createRenderRoot(){return this}emitChanged(e){this.dispatchEvent(new CustomEvent(`rewards-changed`,{detail:e,bubbles:!0,composed:!0}))}async handleClaim(n){if(!this.claiming){this.claiming=!0;try{let r=await u(n.id);if(r===!1){await e(t(`account_modal.claim_failed`));return}if(p(),r!==`not_found`&&`held`in r){let e=await f(),t=e===!1?this.rewards:e.player.rewards??[];this.emitChanged({currency:e===!1?null:e.player.currency??null,rewards:t.map(e=>e.id===n.id&&m(e)?{...e,held:r.held}:e)});return}if(r===`not_found`){let e=await f();this.emitChanged({currency:e===!1?null:e.player.currency??null,rewards:e===!1?this.rewards.filter(e=>e.id!==n.id):e.player.rewards??[]});return}this.emitChanged({currency:r.currency,rewards:this.rewards.filter(e=>e.id!==n.id)})}finally{this.claiming=!1}}}async handleClaimAll(){if(!this.claiming){this.claiming=!0;try{let n=await c();if(n===!1){await e(t(`account_modal.claim_failed`));return}p(),this.emitChanged({currency:n.currency,rewards:n.held})}finally{this.claiming=!1}}}formatAmount(e){try{return BigInt(e).toLocaleString()}catch{return e}}rewardLabel(e){let n=a(e.reason);return n===void 0?e.note?e.note:e.reason===`subscription_signup_bonus`?t(`account_modal.reward_signup_bonus`):e.reason===`subscription_monthly_bonus`?t(`account_modal.reward_monthly_bonus`):e.reason===`subscription_daily`?t(`account_modal.reward_daily`):e.reason:t(n)}renderReward(e){let n=e.currencyType===`hard`;return r`
      <div
        class="flex items-center justify-between gap-4 p-3 rounded-lg bg-white/5 border border-white/10"
      >
        <div class="flex items-center gap-3 min-w-0">
          ${n?r`<plutonium-icon .size=${20}></plutonium-icon>`:r`<cap-icon .size=${20}></cap-icon>`}
          <div class="flex flex-col min-w-0">
            <span
              class="text-sm font-bold ${n?`text-green-400`:`text-amber-700`}"
              >+${this.formatAmount(e.amount)}</span
            >
            <span class="text-xs text-white/60 truncate"
              >${this.rewardLabel(e)}</span
            >
          </div>
        </div>
        ${m(e)?r`<o-button
                variant="primary"
                size="xs"
                translationKey="account_modal.claim"
                .disable=${this.claiming}
                @click=${()=>this.handleClaim(e)}
              ></o-button>`:r`<span
                data-reward-held
                class="shrink-0 text-xs font-bold text-white/60 text-right"
                >${e.held===`trust`?t(`account_modal.reward_held_trust`):``}</span
              >`}
      </div>
    `}trustNoteKey(){let e=d.isOnGamePortal();return this.signedIn?e?`account_modal.reward_held_trust_info_crazygames`:`account_modal.reward_held_trust_info`:e?`account_modal.reward_held_trust_info_signed_out_crazygames`:`account_modal.reward_held_trust_info_signed_out`}otherHoldNoteKey(){return`account_modal.reward_held_other_info`}renderHeldNotes(){let e=this.rewards.filter(e=>!m(e)),n=new Set;return e.some(e=>e.held===`trust`)&&n.add(this.trustNoteKey()),e.some(e=>e.held!==`trust`)&&n.add(this.otherHoldNoteKey()),[...n].map(e=>r`<p data-reward-held-note class="mt-3 text-xs text-white/60">
          ${t(e)}
        </p>`)}render(){if(this.rewards.length===0)return r``;let e=this.rewards.filter(m);return r`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <div class="flex items-center justify-between gap-4 mb-4">
          <h3 class="text-lg font-bold text-white flex items-center gap-2">
            <span>🎁</span>
            ${t(`account_modal.unclaimed_rewards`)}
          </h3>
          ${e.length>1?r`<o-button
                  variant="primary"
                  size="xs"
                  translationKey="account_modal.claim_all"
                  .disable=${this.claiming}
                  @click=${this.handleClaimAll}
                ></o-button>`:``}
        </div>
        <div class="flex flex-col gap-2">
          ${this.rewards.map(e=>this.renderReward(e))}
        </div>
        ${this.renderHeldNotes()}
      </div>
    `}};s([n({type:Array})],h.prototype,`rewards`,void 0),s([n({type:Boolean})],h.prototype,`signedIn`,void 0),s([l()],h.prototype,`claiming`,void 0),h=s([i(`rewards-panel`)],h);