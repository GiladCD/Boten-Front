import{Aa as e,Do as t,Fa as n,Ha as r,Hi as i,Ia as a,Io as o,La as s,Ma as c,Pa as l,Qo as u,Ra as d,Wa as f,Za as p,ba as m,ca as h,cs as g,ka as _,ls as v,os as y,qs as b,wa as x,za as S,zo as C,zs as w}from"./index-BMtCleIg.js";import{n as T,t as E}from"./LinkResult-BIGj0bb-.js";import{n as D}from"./OwnLevelBadge--xa0Uirw.js";import{t as O}from"./StyledSelect-C3qTKI5I.js";import{t as k}from"./ProfileMenuModal-B5tdtgIU.js";var A=class extends s{constructor(...e){super(...e),this.typedWord=``,this.portal=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.portal=document.createElement(`div`),document.body.appendChild(this.portal)}disconnectedCallback(){super.disconnectedCallback(),this.portal&&=(d(r``,this.portal),this.portal.remove(),null)}render(){return this.portal&&d(this.renderOverlay(),this.portal),r``}confirmWord(){return t(`account_modal.delete_account_confirm_word`)}wordMatches(){return this.typedWord.trim().toUpperCase()===this.confirmWord().toUpperCase()}renderOverlay(){let e=this.confirmWord();return r`
      <div
        class="fixed inset-0 z-[10020] flex items-center justify-center bg-black/80"
        @click=${e=>{e.target===e.currentTarget&&this.handleCancel()}}
      >
        <div
          class="relative mx-4 w-full max-w-md p-6 rounded-2xl border border-red-500/50 bg-surface shadow-2xl"
        >
          <h2 class="text-lg font-bold text-white mb-2">
            ${t(`account_modal.delete_account_title`)}
          </h2>
          <p class="text-sm font-medium text-red-300 mb-5">
            ${t(`account_modal.delete_account_warning`)}
          </p>
          <label class="block mb-5">
            <span class="text-white/50 text-xs">
              ${t(`account_modal.delete_account_type_to_confirm`,{word:e})}
            </span>
            <input
              type="text"
              .value=${this.typedWord}
              @input=${e=>this.typedWord=e.target.value}
              placeholder=${e}
              autocomplete="off"
              class="mt-1.5 w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-red-500/50 text-sm"
            />
          </label>
          <div class="flex gap-3">
            <button
              @click=${()=>this.handleCancel()}
              class="flex-1 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white/80 transition-all"
            >
              ${t(`common.cancel`)}
            </button>
            <button
              @click=${()=>this.handleConfirm()}
              ?disabled=${!this.wordMatches()}
              class="flex-1 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl bg-red-600 text-white hover:bg-red-700 transition-all disabled:opacity-50 disabled:pointer-events-none border-0"
            >
              ${t(`account_modal.delete_account_confirm_button`)}
            </button>
          </div>
        </div>
      </div>
    `}handleConfirm(){this.wordMatches()&&this.dispatchEvent(new CustomEvent(`confirm`))}handleCancel(){this.dispatchEvent(new CustomEvent(`cancel`))}};c([l()],A.prototype,`typedWord`,void 0),A=c([a(`delete-account-dialog`)],A);var j=class extends s{constructor(...e){super(...e),this.audiences=[],this.audience=``,this.token=null,this.busy=!1,this.copied=!1,this.errorKey=null,this.expiryTimer=null,this.handleAudienceChange=e=>{this.audience=e,this.clearToken(),this.errorKey=null},this.handleGenerate=async()=>{if(this.busy)return;this.busy=!0,this.errorKey=null,this.clearToken();let e=this.audience,t=await o(e);if(this.busy=!1,e!==this.audience)return;if(!t.ok){this.errorKey=t.code===`rate_limited`?`account_modal.identity_token_rate_limited`:t.code===`logged_out`?`account_modal.identity_token_logged_out`:`account_modal.identity_token_failed`;return}this.token=t.data.token;let n=Date.parse(t.data.expiresAt)-Date.now();this.expiryTimer=setTimeout(()=>this.clearToken(),Math.max(n,0))},this.handleCopy=async()=>{if(this.token)try{await p(this.token,()=>this.copied=!0,()=>this.copied=!1)}catch{}}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.loadAudiences()}disconnectedCallback(){this.clearToken(),super.disconnectedCallback()}async loadAudiences(){let e=await u();this.audiences=e,e.includes(this.audience)||(this.audience=e[0]??``,this.clearToken())}render(){return this.audiences.length===0?S:r`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <div class="text-white font-medium">
          ${t(`account_modal.identity_token_title`)}
        </div>
        <div class="text-white/50 text-sm mt-1">
          ${t(`account_modal.identity_token_desc`)}
        </div>
        <div class="mt-4 flex items-center gap-3">
          ${O({options:this.audiences.map(e=>({value:e,label:e})),value:this.audience,onChange:this.handleAudienceChange,ariaLabel:t(`account_modal.identity_token_site`),className:`flex-1`})}
          <o-button
            variant="primary"
            size="sm"
            translationKey="account_modal.identity_token_generate"
            .disable=${this.busy}
            @click=${this.handleGenerate}
          ></o-button>
        </div>
        ${this.errorKey?r`<div class="text-red-400 text-sm mt-3">
                ${t(this.errorKey)}
              </div>`:S}
        ${this.token?this.renderToken(this.token):S}
      </div>
    `}renderToken(e){return r`
      <div class="mt-4 flex items-center gap-3">
        <input
          type="text"
          readonly
          .value=${e}
          aria-label=${t(`account_modal.identity_token_title`)}
          @focus=${e=>e.target.select()}
          class="flex-1 min-w-0 px-3 py-1.5 bg-black/40 border border-white/20 rounded-lg text-white text-xs font-mono focus:outline-none focus:border-blue-500"
        />
        <o-button
          variant="secondary"
          size="sm"
          translationKey=${this.copied?`account_modal.identity_token_copied`:`account_modal.identity_token_copy`}
          @click=${this.handleCopy}
        ></o-button>
      </div>
      <div class="text-white/50 text-xs mt-2">
        ${t(`account_modal.identity_token_note`,{site:this.audience})}
      </div>
    `}clearToken(){this.expiryTimer!==null&&(clearTimeout(this.expiryTimer),this.expiryTimer=null),this.token=null,this.copied=!1}};c([l()],j.prototype,`audiences`,void 0),c([l()],j.prototype,`audience`,void 0),c([l()],j.prototype,`token`,void 0),c([l()],j.prototype,`busy`,void 0),c([l()],j.prototype,`copied`,void 0),c([l()],j.prototype,`errorKey`,void 0),j=c([a(`identity-token-card`)],j);var M={levelHidden:{save:e=>y(e),failedKey:`account_modal.level_visibility_failed`},searchHidden:{save:e=>v(e),failedKey:`account_modal.search_visibility_failed`}},N=class extends s{constructor(...n){super(...n),this.player=null,this.user=null,this.email=``,this.consentBusy=!1,this.privacyBusy={levelHidden:!1,searchHidden:!1},this.deleteDialogOpen=!1,this.deleteBusy=!1,this.handleDeleteAccount=async()=>{if(this.deleteDialogOpen=!1,this.deleteBusy)return;this.deleteBusy=!0;let n=await C();if(this.deleteBusy=!1,n.ok){h(),await e(t(`account_modal.delete_account_scheduled`)),window.location.replace(`/`);return}if(n.code===`logged_out`){h(),window.location.replace(`/`);return}n.code===`forbidden`&&n.message!==void 0?await e(n.message):n.code===`rate_limited`?await e(t(`account_modal.delete_account_rate_limited`)):await e(t(`account_modal.delete_account_failed`))},this.handleEmailInput=e=>{this.email=e.target.value},this.handleSubmit=async()=>{if(!this.email){await e(t(`account_modal.enter_email_address`));return}await e(await x(this.email)?t(`account_modal.recovery_email_sent`,{email:this.email}):t(`account_modal.failed_to_send_recovery_email`))},this.handleLinkGoogle=async()=>{await m()||await e(t(`account_modal.link_google_failed`))}}createRenderRoot(){return this}closeDialogs(){this.deleteDialogOpen=!1}disconnectedCallback(){this.closeDialogs(),super.disconnectedCallback()}isSteamPrimary(){return i(this.user??void 0)}render(){return r`
      <div class="flex flex-col gap-6">
        ${this.renderMarketingCard()} ${this.renderPrivacyCard()}
        ${this.renderStoreCard()}
        <identity-token-card></identity-token-card>
        ${this.renderDeleteAccountCard()}
      </div>
    `}renderMarketingCard(){let e=this.player?.marketingConsent;if(!e)return S;let n=e.hasEmail,i=e.consented===`approved`,a=!n&&this.isSteamPrimary();return r`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <!-- Centred against the title+description block, like the delete card. -->
        <div class="flex items-center justify-between gap-4">
          <div class="flex-1">
            <div class="text-white font-medium">
              ${t(`account_modal.marketing_title`)}
            </div>
            <div class="text-white/50 text-sm mt-1">
              ${t(n?`account_modal.marketing_desc`:a?`account_modal.marketing_no_email_steam`:`account_modal.marketing_no_email`)}
            </div>
          </div>
          ${n||a?r`<button
                  role="switch"
                  aria-checked=${i?`true`:`false`}
                  aria-label=${t(`account_modal.marketing_title`)}
                  ?disabled=${this.consentBusy||a}
                  @click=${()=>this.setConsent(!i)}
                  class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-malibu-blue/50 disabled:opacity-60 ${i?`bg-malibu-blue shadow-[var(--shadow-malibu-blue-pill)]`:`bg-white/15`}"
                >
                  <span
                    class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${i?`translate-x-6`:`translate-x-1`}"
                  ></span>
                </button>`:S}
        </div>
        ${n||this.isSteamPrimary()?S:this.renderEmailBinding()}
      </div>
    `}renderPrivacyCard(){let e=this.player?.levelHidden,n=this.player?.searchHidden;return e===void 0&&n===void 0?S:r`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <div
          class="text-xs text-white/40 uppercase tracking-widest font-bold mb-4"
        >
          ${t(`account_modal.privacy_title`)}
        </div>
        ${e===void 0?S:r`${this.renderPrivacySwitchRow(t(`account_modal.level_visibility_title`),t(`account_modal.level_visibility_desc`),!e,this.privacyBusy.levelHidden,e=>this.setPrivacyShown(`levelHidden`,e))}
              ${this.renderLevelPreview(!e)}`}
        ${n===void 0?S:r`<div
                class=${e===void 0?``:`mt-4 pt-4 border-t border-white/10`}
              >
                ${this.renderPrivacySwitchRow(t(`account_modal.search_visibility_title`),t(`account_modal.search_visibility_desc`),!n,this.privacyBusy.searchHidden,e=>this.setPrivacyShown(`searchHidden`,e))}
              </div>`}
      </div>
    `}renderStoreCard(){return b()?r`
      <div
        class="bg-white/5 rounded-xl border border-white/10 p-6"
        data-store-settings
      >
        <div
          class="text-xs text-white/40 uppercase tracking-widest font-bold mb-4"
        >
          ${t(`account_modal.store_settings_title`)}
        </div>
        ${this.renderPrivacySwitchRow(t(`account_modal.sale_banners_title`),t(`account_modal.sale_banners_desc`),!new w().hideSaleBanners(),!1,e=>this.setSaleBannersShown(e))}
      </div>
    `:S}setSaleBannersShown(e){new w().setHideSaleBanners(!e),this.requestUpdate()}renderPrivacySwitchRow(e,t,n,i,a){return r`
      <div class="flex items-center justify-between gap-4">
        <div class="flex-1">
          <div class="text-white font-medium">${e}</div>
          <div class="text-white/50 text-sm mt-1">${t}</div>
        </div>
        <button
          role="switch"
          aria-checked=${n?`true`:`false`}
          aria-label=${e}
          ?disabled=${i}
          @click=${()=>a(!n)}
          class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-malibu-blue/50 disabled:opacity-60 ${n?`bg-malibu-blue shadow-[var(--shadow-malibu-blue-pill)]`:`bg-white/15`}"
        >
          <span
            class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${n?`translate-x-6`:`translate-x-1`}"
          ></span>
        </button>
      </div>
    `}renderLevelPreview(e){let n=this.player?.progress;return n===void 0?S:r`
      <div
        class="level-visibility-preview mt-4 flex items-center gap-3 rounded-lg bg-black/20 border border-white/5 px-4 py-3"
        aria-hidden="true"
      >
        <span
          class="text-[10px] uppercase tracking-widest font-bold text-white/40"
          >${t(`account_modal.level_visibility_others_see`)}</span
        >
        <span class="flex items-center gap-1.5 text-white font-semibold">
          ${e?r`<level-badge
                  class="shrink-0"
                  .level=${n.level}
                  .prestige=${n.prestige}
                  ?legend=${n.legend}
                  size="24"
                ></level-badge>`:S}
          ${this.player?.username??``}
        </span>
        ${e?S:r`<span class="ml-auto text-xs text-white/40"
                >${t(`account_modal.level_visibility_hidden`)}</span
              >`}
      </div>
    `}renderEmailBinding(){return r`
      <div class="mt-4 space-y-3">
        ${this.renderEmailField()}
        <div class="flex items-center gap-4 py-1">
          <div class="h-px bg-white/10 flex-1"></div>
          <span
            class="text-[10px] uppercase tracking-widest text-white/30 font-bold"
          >
            ${t(`account_modal.or`)}
          </span>
          <div class="h-px bg-white/10 flex-1"></div>
        </div>
        ${this.user?.google?S:T(this.handleLinkGoogle,b()?`account_modal.link_google_on_web`:`account_modal.link_google`)}
      </div>
    `}renderEmailField(){return r`
      <input
        type="email"
        .value=${this.email}
        @input=${this.handleEmailInput}
        placeholder=${t(`account_modal.email_placeholder`)}
        class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-malibu-blue/50 focus:border-malibu-blue/50 transition-all font-medium hover:bg-white/10"
      />
      <o-button
        variant="primary"
        width="block"
        size="md"
        translationKey="account_modal.get_magic_link"
        @click=${this.handleSubmit}
      ></o-button>
    `}renderDeleteAccountCard(){return f.isOnGamePortal()||_.isOnSteam()?S:r`
      <div class="bg-white/5 rounded-xl border border-red-500/30 p-6">
        <!-- The button is one line against a two-line block, so centre it
             rather than pinning it to the first line. -->
        <div class="flex items-center justify-between gap-4">
          <div class="flex-1">
            <div class="text-white font-medium">
              ${t(`account_modal.delete_account_title`)}
            </div>
            <div class="text-white/50 text-sm mt-1">
              ${t(`account_modal.delete_account_desc`)}
            </div>
          </div>
          <o-button
            variant="danger"
            size="sm"
            translationKey="account_modal.delete_account_title"
            .disable=${this.deleteBusy}
            @click=${()=>{this.deleteDialogOpen=!0}}
          ></o-button>
        </div>
      </div>
      ${this.deleteDialogOpen?r`<delete-account-dialog
              @confirm=${this.handleDeleteAccount}
              @cancel=${()=>{this.deleteDialogOpen=!1}}
            ></delete-account-dialog>`:S}
    `}async setConsent(e){let t=this.player?.marketingConsent;if(!t||!t.hasEmail||this.consentBusy)return;let n=t.consented,r=e?`approved`:`denied`;n!==r&&(this.consentBusy=!0,t.consented=r,this.requestUpdate(),await g(e)||(t.consented=n),this.consentBusy=!1,this.requestUpdate())}async setPrivacyShown(n,r){let i=this.player;if(!i||i[n]===void 0||this.privacyBusy[n])return;let a=i[n],o=!r;if(a===o)return;let s=M[n];this.privacyBusy={...this.privacyBusy,[n]:!0},i[n]=o;let c=await s.save(o);i[n]=c.ok?c.hidden:a,this.privacyBusy={...this.privacyBusy,[n]:!1},c.ok&&n===`levelHidden`&&D(),!c.ok&&c.code===`failed`&&await e(t(s.failedKey))}};c([n({attribute:!1})],N.prototype,`player`,void 0),c([n({attribute:!1})],N.prototype,`user`,void 0),c([l()],N.prototype,`email`,void 0),c([l()],N.prototype,`consentBusy`,void 0),c([l()],N.prototype,`privacyBusy`,void 0),c([l()],N.prototype,`deleteDialogOpen`,void 0),c([l()],N.prototype,`deleteBusy`,void 0),N=c([a(`account-settings-panel`)],N);var P=class extends k{constructor(...e){super(...e),this.routerName=`account-settings`,this.titleKey=`account_settings_modal.title`}renderSignedIn(e){return r`
      <div class="custom-scrollbar mr-1">
        <div class="p-6">
          <account-settings-panel
            .player=${e.player}
            .user=${e.user}
          ></account-settings-panel>
        </div>
      </div>
    `}onOpenExtra(e){E(e)}onClose(){this.querySelector(`account-settings-panel`)?.closeDialogs()}};P=c([a(`account-settings-modal`)],P);export{P as AccountSettingsModal};