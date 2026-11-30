import{$ as e,$r as t,B as n,Do as r,F as i,Fa as a,G as o,Ha as s,I as c,Ia as l,La as u,Ma as d,P as f,Pa as p,Q as m,Qr as h,U as g,V as _,W as v,X as y,Z as b,di as x,es as S,et as C,hi as w,ml as T,q as E,wc as ee,za as D}from"./index-BK8PZokB.js";import{c as O,l as k}from"./CosmeticPreview-CFGIuRFy.js";import"./CapIcon-D4hZ3-rK.js";import"./PlutoniumIcon-4UQyjOVk.js";import{t as A}from"./RewardClaims-31nruLSH.js";import{s as j}from"./SettingsModal-Bdz8cqvA.js";function M(e){return!e.claimed&&!ee(e)}function N(e,t){return t.size===0?e:e.map(e=>{let n=t.get(e.id);return n===void 0||e.claimed?e:{...e,held:n}})}function P(e){let t=[];for(let n of[`soft`,`hard`]){let r=e.filter(e=>e.currencyType===n);if(r.length===0)continue;let i=r.map(e=>b(e.amount)),a=i.reduce((e,t)=>e+t,0n),o=i.length>1&&i.every(e=>e===i[0])?i[0]:null;t.push({currency:n,total:a,count:r.length,each:o})}return t}function te(e){if(e.length===0)return null;let t=[...new Set(e.map(e=>e.level))].sort((e,t)=>e-t),n,r;t.length>1?(n=`progression.rewards_levels`,r={from:t[0],to:t[t.length-1]}):(n=e.length>1?`progression.rewards_level_many`:`progression.rewards_level_one`,r={level:t[0]});let i=e.filter(e=>!M(e)),a=e.filter(M),o=a.filter(e=>e.held===`trust`),s=a.filter(e=>e.held!==`trust`),c=[...P(o).map(e=>({...e,labelKey:`account_modal.reward_held_trust`})),...P(s).map(e=>({...e,labelKey:`account_modal.reward_held_other_info`}))];return{headingKey:n,headingParams:r,lines:P(i),heldLines:c,claimable:i.length>0,allClaimed:i.every(e=>e.claimed)}}async function F(e,t=new Set){let n=await A(e.filter(e=>!e.claimed&&!t.has(e.id)&&!M(e)));if(n.failed)return{ok:!1,claimedIds:n.claimedIds,held:n.held};let r={soft:0,hard:0};for(let t of e)n.creditedIds.includes(t.id)&&(r[t.currencyType]+=Number(b(t.amount)));return{ok:!0,currency:n.currency,credited:r,claimedIds:n.claimedIds,held:n.held}}var I={pattern:`territory_patterns.pattern`,skin:`territory_patterns.pattern`,flag:`flags`,crown:`crowns`,effect:`effects`},L={pattern:`cosmetics.type_skin`,skin:`cosmetics.type_skin`,flag:`cosmetics.type_flag`,crown:`cosmetics.type_crown`};function R(e,n){let[i=``,a=``,o]=e.flareName.split(`:`),s=[`pattern`,`flag`,`skin`,`crown`,`effect`].includes(i)?t({type:i,name:a,colorPalette:o},n)??null:null;if(s!==null)return{flare:e,resolved:s,name:O(s),typeLabel:k(s)};let c=I[i],l=L[i];return{flare:e,resolved:null,name:c!==void 0&&a!==``?w(c,a):e.flareName,typeLabel:r(l??`progression.unlocked_cosmetic`)}}var z={win_added:`progression.reconcile_win`,win_removed:`progression.reconcile_win_removed`,feats:`progression.reconcile_feats`,daily_cap:`progression.reconcile_daily_cap`,multiplier:`progression.reconcile_multiplier`,reconnect:`progression.reconcile_reconnect`,other:`progression.reconcile_other`},B=`progression.reconcile_team_win`,V=10,H=300,ne=250,re=450,ie=140,ae=300,oe=1100,se=1900,ce=450,U=1e3,W=.4;function G(e,t){return t>1?e*(1-W)/(t-1):0}var le=400,ue=900,de=700,fe=300,pe=900,me=360,K=500,q=120,J=600,Y=e=>1-(1-e)**3,X=-1;function he(){try{return window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches}catch{return!1}}function ge(e,t,n){return e>=100?100:e+Math.min(.999999,o(t,n))}function Z(e){return ge(e.after.level,e.after.xpInLevel,e.after.xpForNext)}function Q(e){return _(C(e.breakdown).map(e=>e.amount),e.breakdown.total)}var $=class extends u{constructor(...e){super(...e),this.view={kind:`hidden`},this.onScreen=!0,this.gameType=null,this.reveal=null,this.barAnimate=!1,this.barDurationMs=re,this.revealedProvisional=null,this.animationToken=0,this.announcedLegend=null,this.timers=[],this.settledView=null,this.claim={status:`idle`,failed:!1},this.claimPressed=!1,this.balanceCount=1,this.claimedIds=new Set,this.refusedHolds=new Map,this.claimToken=0,this.claimTimers=[],this.catalog=[],this.catalogRequested=!1}createRenderRoot(){return this}disconnectedCallback(){this.skipReveal(),this.clearClaimTimers(),this.balanceCount=1,super.disconnectedCallback()}willUpdate(e){if(e.has(`view`)){this.resetClaim();let t=this.view;t.kind===`result`&&t.data.eligible&&(t.data.flares??[]).length>0&&this.loadCatalog();let n=e.get(`view`);if(t.kind===`provisional`&&n?.kind===`provisional`&&n.provisional===t.provisional)return;if(!this.onScreen)this.skipReveal();else if(t.kind===`result`&&t.data.eligible){let e=t.reconciled,n=e?.provisional.response;if(e!==void 0&&n?.eligible&&this.revealedProvisional===e.provisional){if(e.outcome.matched)return;if(t.data.breakdown.total>n.breakdown.total){let e=n.before.prestige===t.data.before.prestige,r=this.reveal;this.startReveal(t.data,{kind:`celebrate`,from:e?r?.position??Z(n):0,countFrom:r?.counted??n.breakdown.total,celebrated:e?r?.level??n.after.level:0,celebratedLegend:e&&(r?.legend??n.after.legend)})}else this.skipReveal()}else this.startReveal(t.data,{kind:`full`})}else t.kind===`provisional`&&t.provisional.response.eligible?(this.revealedProvisional=t.provisional,this.startReveal(t.provisional.response,{kind:`full`})):this.skipReveal()}else e.has(`onScreen`)&&!this.onScreen&&(this.reveal!==null&&this.view.kind===`provisional`&&(this.revealedProvisional=null),this.skipReveal())}clearTimers(){this.animationToken++;for(let e of this.timers)clearTimeout(e);this.timers=[]}later(e,t){this.timers.push(setTimeout(t,e))}startReveal(t,n){if(this.clearTimers(),he()){this.reveal=null;return}let r=this.animationToken,i=(e,t)=>this.later(e,()=>{r===this.animationToken&&this.reveal!==null&&t()}),a=e=>{this.reveal!==null&&(this.reveal={...this.reveal,...e})},o=0,s=(e,t)=>{let n=++o;i(e,()=>a({step:n,caption:t,levelUp:null}))},{breakdown:c}=t,l=C(c),u=l.map(e=>e.amount),d=e(c),f=ge(t.before.level,t.before.xpInLevel,t.before.xpForNext),p=Z(t),m=n.kind===`celebrate`,h=m?Math.min(p,Math.max(f,n.from)):f;if(m&&h>=p&&n.countFrom===t.breakdown.total){this.reveal=null;return}let g=c.total,v=Math.max(1,c.subtotal),b=g<v?g/v:1,x=e=>g<=0?f:f+(p-f)*e/g,S=E(t),w=S.length>0?S[S.length-1].level:null,T=this.view.kind===`result`,ee=T?te(t.rewards??[]):null,D=T&&(t.flares??[]).length>0,O=y(t)||this.milestoneOf(t)!==void 0,k=e=>{if(D&&i(e+de,()=>a({unlockShown:!0})),ee===null)return;let t=e+(D||O?pe:fe);i(t,()=>a({rewardsShown:!0}));let n=t+me,r=Math.max(2,Math.round(K/40));for(let e=1;e<=r;e++)i(n+K*e/r,()=>a({rewardsCount:Y(e/r)}))};this.barAnimate=!1,this.reveal={step:0,caption:m?{kind:`heading`}:null,position:h,level:Math.min(100,Math.floor(h)),levelUp:null,legend:t.after.legend&&(!y(t)||m&&n.celebratedLegend),counted:m?n.countFrom:0,xpText:m?`none`:`before`,linesShown:m?l.length:0,multipliersShown:m?d.length:0,lineValues:m?Q(t):[...u],applying:null,rewardsShown:!1,rewardsCount:0,unlockShown:!1,celebrated:m?n.celebrated:0,celebratedLegend:m&&n.celebratedLegend};let A=h,j=m?Math.max(t.before.level,n.celebrated):t.before.level,M=E(t).map(e=>e.level).filter(e=>e>j&&e<=100).sort((e,t)=>e-t);m&&w!==null&&w<=j&&k(H);let N=(e,n,r,s,c=!1,l=re)=>{let u=A,d=(e,t,n,r)=>{let o=Math.max(2,Math.round(t/40));for(let c=1;c<=o;c++){let l=n+(r-n)*c/o;i(e+t*c/o,()=>a(s(l)))}};if(n<=u)return c?(d(e,l,0,1),e+l):e;A=n;let f=[];for(;M.length>0&&M[0]<=n;)f.push(M.shift());let p=n-u,m=(e,t)=>Math.max(ie,Math.round(l*(t-e)/p)),h=u;for(let n of f){let s=m(h,n);d(e,s,(h-u)/p,(n-u)/p),i(e,()=>{this.barDurationMs=s,this.barAnimate=!0,a({position:n-1e-6,xpText:`none`})}),e+=s;let c=n,l=c>=100&&t.after.legend;i(e,()=>{if(this.barAnimate=!1,l&&this.announceLegend(t)){this.skipReveal();return}a({level:Math.min(100,c),levelUp:c,legend:l})}),c===w&&k(e),e+=l?se:oe;let f=o+1;o=f,i(e,()=>{this.barAnimate=!1,a({position:c,levelUp:null,step:f,caption:r})}),e+=60,h=n}if(n>h){let t=m(h,n);d(e,t,(h-u)/p,1),i(e,()=>{this.barDurationMs=t,this.barAnimate=!0,a({position:n})}),e+=t}return e},P=H,F=0,I=m?n.countFrom:0;(m?[]:l).forEach((e,t)=>{let n={kind:`line`,key:e.key,amount:e.amount};s(P,n),P+=ne,F=Math.min(g,F+e.amount*b);let r=I;I+=e.amount;let o=I;P=N(P,x(F),n,e=>({counted:Math.round(r+(o-r)*e)})),i(P,()=>a({counted:o,linesShown:t+1})),P+=ae});let L=[...u],R=1;(m?[]:d).forEach((e,t)=>{let n={kind:`multiplier`,key:e.key,permille:e.permille};s(P,n),P+=ce,R*=e.permille/1e3;let r=t===d.length-1?g:Math.round(v*R),o=L,c=_(u,r);L=c;let l=I;I=r;let f=e.permille>1e3?`boost`:`cut`;i(P,()=>a({applying:f})),F=Math.max(F,Math.min(g,r));let p=u.length,m=N(P,x(F),n,e=>({counted:Math.round(l+(r-l)*e),lineValues:o.map((t,n)=>{let r=Math.min(1,Math.max(0,(e-G(n,p))/W));return Math.round(t+(c[n]-t)*r)})}),!0,U);P=Math.max(m,P+U),i(P,()=>a({counted:r,lineValues:c,multipliersShown:t+1,applying:null})),P+=le});let z=d.length>0&&!m?{kind:`multiplier`,key:d[d.length-1].key,permille:d[d.length-1].permille}:null,B=I;P=N(P,p,z??{kind:`heading`},e=>({counted:Math.round(B+(g-B)*e)}),m&&B!==g);let V=Q(t);i(P,()=>a({counted:g,lineValues:V,xpText:`after`})),P+=ae;let q=this.payoffCaption(t);q!==null&&(i(P,()=>a({step:X,caption:q,levelUp:null})),P+=ue),i(P,()=>{this.barAnimate=!1,this.reveal=null})}announceSettled(){let e=this.view;e.kind!==`result`||this.reveal!==null||this.settledView!==e&&(this.settledView=e,this.dispatchEvent(new CustomEvent(`xp-reveal-settled`,{detail:e,bubbles:!0})))}announceLegend(e){if(this.announcedLegend===e)return!1;this.announcedLegend=e;let t=new CustomEvent(`xp-legend`,{detail:e,bubbles:!0,composed:!0,cancelable:!0});return!this.dispatchEvent(t)}updated(e){super.updated(e),this.announceSettled();let t=this.view;t.kind===`result`&&t.data.eligible&&this.reveal===null&&this.onScreen&&y(t.data)&&this.announceLegend(t.data)}skipReveal(){this.clearTimers(),this.barAnimate=!1,this.reveal=null}payoffCaption(e){let t=this.view;if(t.kind===`result`&&t.reconciled?.provisional===this.revealedProvisional&&this.adjustedLevel()!==null)return null;if(y(e))return{kind:`legend`};let n=E(e);return n.length===0?null:{kind:`level_up`,level:n[n.length-1].level}}accentOf(e){return e.key===`subscriber`?m(e.permille)?.colors??null:null}panelAccent(t){let n=e(t.breakdown),r=this.reveal,i=r!==null&&r.applying!==null?n[r.multipliersShown]:n.find(e=>this.accentOf(e)!==null),a=i===void 0?null:this.accentOf(i);return a===null?void 0:`--accent-a: ${a[0]}; --accent-b: ${a[1]}`}frame(e,t,n){let i=this.reveal!==null;return s`<section
      data-xp-panel
      data-xp-state=${t}
      data-xp-revealing=${i?`true`:D}
      style=${n??D}
      class="relative mb-4 rounded-lg bg-white/6 p-3 text-left text-white ${i?`cursor-pointer`:``}"
      aria-live="polite"
      aria-busy=${i?`true`:`false`}
      title=${i?r(`progression.tap_to_skip`):D}
      @click=${()=>this.skipReveal()}
    >
      ${i?s`<button
              type="button"
              data-xp-skip
              class="sr-only focus:not-sr-only focus:absolute focus:right-2 focus:top-2 focus:z-10 focus:rounded-sm focus:bg-black/80 focus:px-2 focus:py-1 focus:text-xs focus:font-bold focus:text-white"
              @click=${e=>{e.stopPropagation(),this.skipReveal()}}
            >
              ${r(`progression.skip_reveal`)}
            </button>`:D}
      ${e}
    </section>`}renderNote(e,t){return this.frame(s`<p class="m-0 text-sm text-white/80">${r(e)}</p>`,t)}renderIneligible(e,t){return this.frame(s`${this.renderStatus()}
        <p class="m-0 text-sm text-white/80">
          ${r(g(e,this.gameType))}
        </p>
        ${this.renderReconcileNotes()}`,t)}renderCalculating(){return this.frame(s`<div class="flex items-center gap-2 text-sm text-white/80">
        <span
          class="w-4 h-4 shrink-0 border-2 border-white/30 border-t-white/80 rounded-full animate-spin motion-reduce:animate-none"
          aria-hidden="true"
        ></span>
        <span>${r(`progression.calculating`)}</span>
      </div>`,`calculating`)}captionContent(e){switch(e.kind){case`line`:return s`${r(n[e.key])}
          <span class="text-yellow-300"
            >${r(`progression.xp_total`,{xp:f(e.amount)})}</span
          >`;case`multiplier`:return s`${i(e.key,e.permille)}`;case`heading`:return s`${r(`progression.xp_heading`)}`;case`level_up`:return s`<span class="text-yellow-300"
          >${r(`progression.level_reached`,{level:e.level})}</span
        >`;case`legend`:return s`<span class="text-yellow-300"
          >${r(`progression.legend_reached_title`)}</span
        >`}}renderCaption(e){let t=this.reveal,n=t?.levelUp??null,i=D,a;if(n!==null&&t?.legend)a=`legend`,i=s`<div
        class="xp-levelup-in xp-legend-text text-center text-2xl font-black uppercase italic tracking-wide sm:text-3xl"
        data-xp-caption-levelup=${n}
        data-xp-caption-legend
      >
        ${r(`progression.legend_reached_title`)}
      </div>`;else if(n!==null)a=`lvl-${n}`,i=s`<div
        class="xp-levelup-in text-center text-2xl font-black uppercase italic tracking-wide text-yellow-300 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)] sm:text-3xl"
        data-xp-caption-levelup=${n}
      >
        ${r(`progression.level_reached`,{level:n})}
      </div>`;else{a=`s-${t?.step??X}`;let n=t===null?this.payoffCaption(e)??{kind:`heading`}:t.caption;n?.kind===`multiplier`?i=s`<div
          class="xp-levelup-in xp-bonus-text ${n.permille>1e3?``:`xp-bonus-text-cut`} text-center text-xl font-black uppercase italic tracking-wide sm:text-2xl"
          data-xp-caption-step=${t?.step??X}
        >
          ${this.captionContent(n)}
        </div>`:n!==null&&(i=s`<div
          class="xp-caption-in text-center text-lg font-black uppercase italic tracking-wide sm:text-xl"
          data-xp-caption-step=${t?.step??X}
        >
          ${this.captionContent(n)}
        </div>`)}return s`<div
      class="flex h-9 items-end justify-center overflow-visible"
      data-xp-caption
    >
      ${j(a,i)}
    </div>`}renderSegmentedBar(e,t,n){return s`<div
      data-xp-bar
      class="relative h-3 w-full overflow-hidden rounded-sm bg-white/15 ${t?`xp-bar-flash`:``}"
      role="progressbar"
      aria-label=${r(`progression.xp_bar_label`)}
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow=${Math.round(e)}
      aria-valuetext=${n===``?D:n}
    >
      <div
        data-xp-bar-fill
        class="h-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.7)] ${this.barAnimate?`xp-bar-filling transition-[width] ease-linear`:``}"
        style="width: ${e}%; transition-duration: ${this.barDurationMs}ms"
      ></div>
      ${Array.from({length:V-1},(e,t)=>s`<span
            aria-hidden="true"
            class="absolute top-0 h-full w-[3px] -translate-x-1/2 bg-zinc-900"
            style="left: ${(t+1)*100/V}%"
          ></span>`)}
    </div>`}renderFull(e){let{after:t}=e,n=this.reveal,i=this.view.kind===`provisional`,a=n?.position??Z(e),o=n?.level??Math.min(100,Math.floor(a)),l=n===null?t.legend:n.legend,u=a>=100?100:Math.max(0,(a-Math.floor(a))*100),d=n?.levelUp??null,p=n===null||n.xpText===`after`?c(t.xpInLevel,t.xpForNext):n.xpText===`before`?c(e.before.xpInLevel,e.before.xpForNext):``,m=n?.counted??e.breakdown.total,h=n?.applying??null,g=n===null?t.prestige:e.before.prestige,_=d===null?o:d-1,v=d??(o<100?o+1:null),y=(e,t)=>s`<level-badge
        .level=${e}
        .prestige=${g}
        .legend=${t}
        .size=${40}
      ></level-badge>`,b=n===null?``:`xp-badge-in`;return this.frame(s`
        ${this.renderStyles()} ${this.renderStatus()}
        ${this.renderCaption(e)}
        <!-- Every box here is a fixed size, so nothing moves while the
             numbers and the level change. -->
        <div class="mt-1 flex items-start gap-3">
          <!-- The level the player is on. The same width as the next level's
               badge on the right, so the bar, and the counter under it, are
               centred in the panel like the caption above. -->
          <div class="grid h-10 w-10 shrink-0 place-items-center">
            ${j(`${_}-${l&&_>=100}`,s`<span
                data-xp-current-badge
                data-level=${_}
                class="inline-block ${b}"
                >${y(_,l&&_>=100)}</span
              >`)}
          </div>
          <div class="@container min-w-0 flex-1 pt-3.5">
            ${this.renderSegmentedBar(u,d!==null,p)}
            <!-- The counter centred under the bar, the level's progress at
                 its right end. A bar too narrow for both side by side (a
                 phone) stacks them, centred, so they never run together.
                 Fixed heights either way: nothing moves during the reveal. -->
            <div
              data-xp-counter-row
              class="mt-1 flex h-9 flex-col items-center @min-[16rem]:grid @min-[16rem]:h-5 @min-[16rem]:grid-cols-[1fr_auto_1fr] @min-[16rem]:gap-x-2"
            >
              <span class="hidden @min-[16rem]:block"></span>
              <span
                data-xp-total
                class="text-sm font-bold tabular-nums transition-colors ${h===`boost`?`xp-accent-text`:h===`cut`?`text-sky-300`:`text-white/90`}"
              >
                ${r(`progression.xp_total`,{xp:f(m)})}
              </span>
              <span
                data-xp-header-level
                class="max-w-full truncate text-center text-[11px] tabular-nums text-white/60 @min-[16rem]:text-right"
              >
                ${p}
              </span>
            </div>
          </div>
          <div class="relative grid h-10 w-10 shrink-0 place-items-center">
            ${d===null?D:j(`${d}-${l}`,s`<span
                        aria-hidden="true"
                        class="xp-burst pointer-events-none absolute inset-0 rounded-full border-2 border-yellow-200 shadow-[0_0_12px_rgba(250,204,21,0.9)]"
                      ></span
                      ><span
                        aria-hidden="true"
                        class="xp-burst-late pointer-events-none absolute inset-0 rounded-full border border-white/80"
                      ></span>`)}
            ${v===null?D:j(`${v}-${d!==null}-${l}`,s`<span
                      data-xp-next-badge
                      data-level=${v}
                      class="relative inline-block ${d===null?`opacity-60 ${b}`:l?`xp-legend-pop`:`xp-badge-pop`}"
                      >${y(v,d!==null&&l&&v>=100)}</span
                    >`)}
          </div>
        </div>
        ${this.renderBonuses(e)}
        <div data-xp-recap>${this.renderRecap(e)}</div>
        ${this.renderReconcileNotes()}
      `,i?`provisional`:`result`,this.panelAccent(e))}renderStatus(){let e=this.view;return e.kind===`provisional`?s`<div
        data-xp-provisional
        class="mb-1 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-wider text-amber-300"
      >
        ${e.confirming?s`<span
                data-xp-confirming
                class="h-3 w-3 shrink-0 animate-spin rounded-full border-2 border-amber-300/30 border-t-amber-300 motion-reduce:animate-none"
                aria-hidden="true"
              ></span>`:D}
        <span
          >${r(e.confirming?`progression.provisional_confirming`:`progression.provisional_label`)}</span
        >
      </div>`:e.kind===`result`&&e.reconciled?.outcome.matched?s`<div
        data-xp-confirmed
        class="mb-1 text-center text-[11px] font-bold uppercase tracking-wider text-green-400"
      >
        ${r(`progression.xp_confirmed`)}
      </div>`:D}adjustedLevel(){let e=this.view;if(e.kind!==`result`||e.reconciled===void 0)return null;let t=e.reconciled.provisional.response;return!t.eligible||E(t).length===0?null:e.data.eligible?e.data.after.prestige===t.after.prestige&&e.data.after.level<t.after.level?e.data.after.level:null:t.before.level}renderReconcileNotes(){let e=this.view,t=[];if(e.kind===`provisional`){if(!e.provisional.response.eligible)return D;e.provisional.teamWinPending&&t.push({key:`progression.provisional_team_win_pending`}),e.provisional.featsPending&&t.push({key:`progression.provisional_feats_pending`})}else if(e.kind===`result`&&e.reconciled!==void 0){let{outcome:n}=e.reconciled;if(n.matched)return D;n.provisionalTotal!==null&&t.push({key:`progression.provisional_was`,params:{xp:f(n.provisionalTotal)}});let r=e.reconciled.provisional.inputs.gameMode===T.Team;for(let i of n.differences){let n=i===`win_added`&&r?B:z[i];n===void 0||!e.data.eligible&&i===e.data.reason||t.push({key:n})}let i=this.adjustedLevel();i!==null&&t.push({key:`progression.reconcile_level_adjusted`,params:{level:String(i)}})}else return D;return t.length===0?D:s`<div data-xp-reconcile class="mt-3 space-y-0.5">
      ${t.map(e=>s`<p
            data-xp-note=${e.key}
            class="m-0 text-center text-xs text-white/60"
          >
            ${r(e.key,e.params)}
          </p>`)}
    </div>`}renderStyles(){return s`<style>
      @keyframes xp-caption-in {
        from {
          opacity: 0;
          transform: translateY(70%) skewX(-8deg);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      .xp-caption-in {
        animation: xp-caption-in 220ms ease-out;
      }
      @keyframes xp-levelup-in {
        0% {
          opacity: 0;
          transform: scale(2.2) skewX(-8deg);
        }
        55% {
          opacity: 1;
          transform: scale(0.92) skewX(-8deg);
        }
        100% {
          transform: scale(1) skewX(0);
        }
      }
      .xp-levelup-in {
        animation: xp-levelup-in 420ms cubic-bezier(0.2, 0.9, 0.3, 1.2);
      }
      @keyframes xp-bar-flash {
        0%,
        100% {
          filter: brightness(1);
          box-shadow: none;
        }
        50% {
          filter: brightness(1.9);
          box-shadow: 0 0 16px 2px rgba(255, 255, 255, 0.85);
        }
      }
      .xp-bar-flash {
        animation: xp-bar-flash 450ms ease-in-out 2;
      }
      /* While the bar fills, its leading edge glows white-hot and a sheen
         runs along the fill. Both are pseudo-elements clipped to the fill;
         the sheen moves by transform, one tile per loop. */
      [data-xp-panel] [data-xp-bar-fill] {
        position: relative;
        overflow: hidden;
      }
      [data-xp-panel] [data-xp-bar-fill]::after {
        content: "";
        position: absolute;
        top: 0;
        bottom: 0;
        right: 0;
        width: 42px;
        pointer-events: none;
        background: linear-gradient(
          90deg,
          rgba(255, 255, 255, 0),
          rgba(255, 250, 210, 0.95)
        );
        opacity: 0;
        transition: opacity 160ms ease-out;
      }
      [data-xp-panel] .xp-bar-filling::after {
        opacity: 1;
      }
      [data-xp-panel] .xp-bar-filling::before {
        content: "";
        position: absolute;
        top: 0;
        bottom: 0;
        left: -48px;
        right: 0;
        pointer-events: none;
        background-image: repeating-linear-gradient(
          115deg,
          rgba(255, 255, 255, 0) 0 10px,
          rgba(255, 255, 255, 0.28) 10px 14px,
          rgba(255, 255, 255, 0) 14px 24px
        );
        background-size: 48px 100%;
        animation: xp-bar-sheen 420ms linear infinite;
      }
      @keyframes xp-bar-sheen {
        to {
          transform: translateX(48px);
        }
      }
      @keyframes xp-badge-pop {
        0% {
          transform: scale(1);
        }
        30% {
          transform: scale(1.45);
        }
        60% {
          transform: scale(0.95);
        }
        100% {
          transform: scale(1);
        }
      }
      .xp-badge-pop {
        animation: xp-badge-pop 650ms ease-out;
      }
      /* A level badge moving on after a level-up. No end opacity, so the
         next level's badge settles at its own dimmed opacity. */
      @keyframes xp-badge-in {
        from {
          opacity: 0;
          transform: scale(0.6);
        }
        to {
          transform: none;
        }
      }
      .xp-badge-in {
        animation: xp-badge-in 280ms cubic-bezier(0.2, 0.9, 0.3, 1.2);
      }
      @keyframes xp-legend-pop {
        0% {
          transform: scale(1) rotate(0);
          filter: brightness(1);
        }
        25% {
          transform: scale(1.8) rotate(-8deg);
          filter: brightness(2);
        }
        50% {
          transform: scale(1.3) rotate(6deg);
        }
        100% {
          transform: scale(1.15) rotate(0);
          filter: brightness(1.2);
        }
      }
      .xp-legend-pop {
        animation: xp-legend-pop 1100ms cubic-bezier(0.2, 0.9, 0.3, 1.2)
          forwards;
      }
      @keyframes xp-burst {
        from {
          transform: scale(0.6);
          opacity: 1;
        }
        to {
          transform: scale(2.4);
          opacity: 0;
        }
      }
      .xp-burst {
        animation: xp-burst 700ms ease-out forwards;
      }
      .xp-burst-late {
        opacity: 0;
        animation: xp-burst 700ms ease-out 180ms forwards;
      }
      /* A multiplier's wipe: a bright band runs across the caption, then
         across each card in turn (each card's own delay comes from its
         --wipe-delay), and the card's value turns over as it passes. In the
         bonus's colours: --accent-a to --accent-b, set on the panel for a
         subscription tier (Sovereign gold, Warlord cyan, Vanguard green),
         lime otherwise; blue for a cut. */
      @keyframes xp-wipe {
        from {
          background-position: 100% 0;
        }
        to {
          background-position: 0 0;
        }
      }
      @keyframes xp-text-wipe {
        from {
          background-position:
            100% 0,
            0 0;
        }
        to {
          background-position:
            0 0,
            0 0;
        }
      }
      .xp-bonus-text {
        background:
          linear-gradient(
            100deg,
            transparent 42%,
            #ffffff 50%,
            transparent 58%
          ),
          linear-gradient(
            90deg,
            var(--accent-a, #bef264),
            var(--accent-b, #bef264)
          );
        background-size:
          300% 100%,
          100% 100%;
        background-position:
          100% 0,
          0 0;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        filter: drop-shadow(
          0 0 8px color-mix(in srgb, var(--accent-a, #a3e635) 55%, transparent)
        );
      }
      .xp-bonus-text-cut {
        --accent-a: #7dd3fc;
        --accent-b: #7dd3fc;
      }
      .xp-levelup-in.xp-bonus-text {
        animation:
          xp-levelup-in 420ms cubic-bezier(0.2, 0.9, 0.3, 1.2),
          xp-text-wipe 900ms ease-in-out 250ms both;
      }
      /* The bonus line under the counter, in the same colours. */
      .xp-bonus-line {
        background: linear-gradient(
          90deg,
          var(--accent-a, #bef264),
          var(--accent-b, #bef264)
        );
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }
      .xp-accent-text {
        color: var(--accent-b, #bef264);
      }
      .xp-card-wipe {
        --wipe-glow: color-mix(
          in srgb,
          var(--accent-a, #bef264) 60%,
          transparent
        );
      }
      .xp-card-wipe.xp-wipe-cut {
        --wipe-glow: rgba(125, 211, 252, 0.55);
      }
      .xp-card-wipe::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        background: linear-gradient(
          100deg,
          transparent 36%,
          var(--wipe-glow) 46%,
          rgba(255, 255, 255, 0.7) 50%,
          var(--wipe-glow) 54%,
          transparent 64%
        );
        background-size: 300% 100%;
        background-position: 100% 0;
        animation: xp-wipe var(--wipe-ms, 400ms) ease-in-out
          var(--wipe-delay, 0ms) both;
      }
      .xp-card-boosted {
        border-color: color-mix(
          in srgb,
          var(--accent-a, #a3e635) 40%,
          transparent
        ) !important;
      }
      .xp-card-boosted [data-xp-card-value] {
        color: var(--accent-b, #d9f99d);
        text-shadow: 0 0 8px
          color-mix(in srgb, var(--accent-a, #a3e635) 50%, transparent);
      }
      .xp-card-cut {
        border-color: rgba(125, 211, 252, 0.35) !important;
      }
      .xp-card-cut [data-xp-card-value] {
        color: #bae6fd;
      }
      /* A card phasing in: it rises out of a blur, flares, overshoots a
         touch and settles, and a shine sweeps across it. */
      @keyframes xp-card-in {
        0% {
          opacity: 0;
          transform: translateY(18px) scale(0.82);
          filter: blur(8px) brightness(2.2);
        }
        55% {
          opacity: 1;
          transform: translateY(-3px) scale(1.05);
          filter: blur(0) brightness(1.7);
        }
        100% {
          opacity: 1;
          transform: none;
          filter: none;
        }
      }
      .xp-card-in {
        animation: xp-card-in 560ms cubic-bezier(0.2, 0.8, 0.3, 1) both;
      }
      @keyframes xp-card-shine {
        from {
          background-position: 100% 0;
        }
        to {
          background-position: 0 0;
        }
      }
      .xp-shine {
        position: relative;
      }
      .xp-card-in.xp-shine::after,
      .xp-card-in .xp-shine::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        background: linear-gradient(
          100deg,
          transparent 40%,
          rgba(255, 255, 255, 0.4) 50%,
          transparent 60%
        );
        background-size: 300% 100%;
        animation: xp-card-shine 750ms ease-out 150ms both;
      }
      /* Inside a space that is sliding open: wait for it to open first. */
      .xp-card-in.xp-after-slide,
      .xp-after-slide .xp-badge-pop {
        animation-delay: 260ms;
      }
      .xp-card-in.xp-after-slide.xp-shine::after {
        animation-delay: 410ms;
      }
      /* A cosmetic unlocked: the divider draws, the half wipes in from it,
         its preview pops. The rewards row's claimed state rises in. */
      @keyframes xp-unlock-sep {
        from {
          transform: scaleY(0);
        }
      }
      .xp-unlock-sep {
        animation: xp-unlock-sep 220ms ease-out both;
      }
      @keyframes xp-unlock-in {
        from {
          clip-path: inset(0 100% 0 0);
        }
        to {
          clip-path: inset(0 0 0 0);
        }
      }
      .xp-unlock-in {
        animation: xp-unlock-in 480ms cubic-bezier(0.2, 0.8, 0.2, 1) 120ms both;
      }
      @keyframes xp-unlock-pop {
        from {
          transform: scale(0.4);
          opacity: 0;
        }
      }
      .xp-unlock-pop {
        animation: xp-unlock-pop 420ms cubic-bezier(0.2, 0.9, 0.3, 1.35) 300ms
          both;
      }
      @keyframes xp-claimed-in {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
      }
      .xp-claimed-in {
        animation: xp-claimed-in 280ms ease-out both;
      }
      @keyframes xp-check-in {
        from {
          transform: scale(0.3);
          opacity: 0;
        }
      }
      .xp-check-in {
        animation: xp-check-in 380ms cubic-bezier(0.2, 0.9, 0.3, 1.5) both;
      }
      .xp-legend-text {
        background: linear-gradient(90deg, #fde047, #f0abfc, #fde047);
        background-size: 200% 100%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        filter: drop-shadow(0 0 10px rgba(250, 204, 21, 0.8));
      }
      @media (prefers-reduced-motion: reduce) {
        [data-xp-panel] .xp-bar-filling::before,
        [data-xp-panel] .xp-bar-filling::after {
          display: none;
        }
        .xp-caption-in,
        .xp-levelup-in,
        .xp-bar-flash,
        .xp-badge-pop,
        .xp-badge-in,
        .xp-legend-pop,
        .xp-burst,
        .xp-burst-late,
        .xp-levelup-in.xp-bonus-text,
        .xp-card-wipe::before,
        .xp-card-in,
        .xp-card-in.xp-shine::after,
        .xp-card-in .xp-shine::after,
        .xp-unlock-sep,
        .xp-unlock-in,
        .xp-unlock-pop,
        .xp-claimed-in,
        .xp-check-in {
          animation: none;
        }
      }
    </style>`}renderRecap(e){let t=this.reveal;return s`
      ${this.renderLevelUp(e)} ${this.renderRewards(e)}
      ${this.renderBreakdown(e)}
      ${e.breakdown.leftEarly?this.collapsible(t===null,s`<p
                data-xp-left-early
                class="m-0 mt-3 text-xs text-amber-300"
              >
                ${r(`progression.left_early`)}
              </p>`):D}
    `}slotClass(e){return this.reveal===null?``:e?`xp-card-in`:`invisible`}slideSlotClass(e){return this.reveal===null?``:e?`xp-card-in xp-after-slide`:`invisible`}collapsible(e,t){return s`<div
      data-xp-collapsible=${e?`open`:`closed`}
      class="grid transition-[grid-template-rows] duration-300 ease-out ${e?`grid-rows-[1fr]`:`grid-rows-[0fr]`}"
    >
      <div class="min-h-0 ${e?``:`overflow-hidden`}">${t}</div>
    </div>`}renderLegendMoment(e){let t=this.reveal,n=t===null||t.legend,i=t?.celebratedLegend??!1;return this.collapsible(n,s`<div
        data-xp-legend
        data-xp-slot-hidden=${n?D:`true`}
        class="xp-shine mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-xl border border-yellow-300/50 bg-gradient-to-r from-transparent via-fuchsia-500/15 to-transparent px-3 py-2.5 ${i?``:this.slideSlotClass(n)}"
      >
        <level-badge
          .level=${100}
          .prestige=${e.after.prestige}
          .legend=${!0}
          .size=${48}
        ></level-badge>
        <div class="min-w-0">
          <div
            class="text-[10px] font-bold uppercase tracking-[0.18em] text-yellow-300"
          >
            ${r(`progression.legend`)}
          </div>
          <div class="text-sm text-white/80">
            ${r(`progression.legend_reached_body`,{xp:f(e.after.lifetimeXp)})}
          </div>
        </div>
        ${this.renderUnlocks(e,!0)}
      </div>`)}milestoneOf(e){return[...E(e)].reverse().find(e=>v(e.level))}renderLevelUp(e){if(y(e))return this.renderLegendMoment(e);let t=E(e).filter(e=>v(e.level));if(t.length===0)return this.renderUnlockCard(e);let n=this.reveal,i=t.filter(e=>n===null||n.level>=e.level),a=i.length>0?i[i.length-1]:t[t.length-1],o=i.length>0,c=n!==null&&a.level<=n.celebrated;return this.collapsible(o,s`<div
        data-xp-levelup
        data-xp-milestone=${a.level}
        data-xp-slot-hidden=${o?D:`true`}
        class="xp-shine mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-xl border border-yellow-400/30 bg-gradient-to-r from-transparent via-yellow-400/15 to-transparent px-3 py-2 ${c?``:this.slideSlotClass(o)}"
      >
        <span
          data-xp-level-reached=${a.level}
          class="grid h-11 w-11 shrink-0 place-items-center rounded-full shadow-[0_0_16px_rgba(250,204,21,0.55)] ${n!==null&&o&&!c?`xp-badge-pop`:``}"
        >
          <level-badge
            .level=${a.level}
            .prestige=${a.prestige}
            .size=${40}
          ></level-badge>
        </span>
        <div class="min-w-0">
          <div
            class="text-[10px] font-bold uppercase tracking-[0.18em] text-yellow-300"
          >
            ${r(`progression.new_milestone`)}
          </div>
          <div class="text-lg font-black leading-tight text-white">
            ${r(`progression.level`,{level:a.level})}
          </div>
        </div>
        ${this.renderUnlocks(e,!0)}
      </div>`)}unlocks(e){return this.view.kind===`result`?(e.flares??[]).map(e=>R(e,this.catalog)):[]}loadCatalog(){this.catalogRequested||(this.catalogRequested=!0,h().then(e=>{this.catalog=x(e,!1,null)}).catch(()=>{}))}renderUnlocks(e,t){let n=this.unlocks(e);if(n.length===0)return D;let i=this.reveal,a=i===null||i.unlockShown,o=i!==null&&a,c=a?``:`invisible`;return s`${n.map(e=>s`${t?s`<span
                  aria-hidden="true"
                  class="hidden w-px self-stretch bg-yellow-400/30 sm:block ${c} ${o?`xp-unlock-sep`:``}"
                ></span>`:D}
          <div
            data-xp-unlock=${e.flare.flareName}
            data-xp-slot-hidden=${a?D:`true`}
            class="flex min-w-0 basis-full items-center justify-center gap-2.5 sm:basis-auto ${c} ${o?`xp-unlock-in`:``}"
          >
            <span
              class="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-lg border border-purple-400/60 bg-white/5 p-0.5 shadow-[0_0_14px_rgba(192,132,252,0.45)] ${o?`xp-unlock-pop`:``}"
            >
              ${e.resolved===null?s`<span
                      aria-hidden="true"
                      class="text-xl text-purple-200"
                      >★</span
                    >`:s`<cosmetic-preview
                      class="block h-full w-full"
                      .resolved=${e.resolved}
                      size="card"
                    ></cosmetic-preview>`}
            </span>
            <div class="min-w-0 text-left">
              <div
                class="text-[10px] font-bold uppercase tracking-[0.18em] text-purple-300"
              >
                ${r(`progression.unlocked`)}
              </div>
              <div
                data-xp-unlock-name
                class="truncate text-base font-black leading-tight text-white"
              >
                ${e.name}
              </div>
              <div class="truncate text-[11px] text-white/55">
                ${r(`progression.unlock_in_locker`,{type:e.typeLabel})}
              </div>
            </div>
          </div>`)}`}renderUnlockCard(e){if((e.flares??[]).length===0)return D;let t=this.reveal,n=t===null||t.unlockShown;return this.collapsible(n,s`<div
        data-xp-unlock-card
        class="xp-shine mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-xl border border-purple-400/30 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent px-3 py-2"
      >
        ${this.renderUnlocks(e,!1)}
      </div>`)}renderRewards(e){let t=te(this.rewardsOf(e));if(t===null)return D;let n=this.reveal,i=n===null||n.rewardsShown,a=n===null?1:n.rewardsCount;return this.collapsible(i,s`<div
        data-xp-rewards
        data-xp-slot-hidden=${i?D:`true`}
        class="xp-shine mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 ${this.slideSlotClass(i)}"
      >
        <div class="min-w-0 flex-[1_1_220px]">
          <div
            data-xp-rewards-heading
            class="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/50"
          >
            ${r(t.headingKey,t.headingParams)}
          </div>
          <div class="flex flex-wrap items-center gap-x-4 gap-y-1">
            ${t.lines.map(e=>this.renderRewardLine(e,a))}
            ${t.heldLines.map(e=>this.renderRewardLine(e,a,e.labelKey))}
          </div>
        </div>
        <div data-xp-claim-area class="ml-auto flex items-center gap-2">
          ${this.renderClaim(e,t)}
        </div>
      </div>`)}renderRewardLine(e,t,n){let i=e.currency===`soft`,a=t>=1?e.total.toLocaleString():Math.round(Number(e.total)*t).toLocaleString();return s`<div
      data-xp-reward=${e.currency}
      ?data-xp-reward-held-line=${n!==void 0}
      class="flex items-center gap-1.5"
    >
      ${i?s`<cap-icon .size=${24}></cap-icon>`:s`<plutonium-icon .size=${20}></plutonium-icon>`}
      <span
        data-xp-reward-amount
        class="text-xl font-black tabular-nums ${i?`text-amber-700`:`text-green-400`}"
        >+${a}</span
      >
      <span class="text-[13px] font-bold text-white/80"
        >${r(i?`cosmetics.soft`:`cosmetics.hard`)}</span
      >
      ${e.each===null?D:s`<span data-xp-reward-each class="text-xs text-white/45"
              >${r(`progression.rewards_each`,{count:e.count,amount:e.each.toLocaleString()})}</span
            >`}
      ${n===void 0?D:s`<span
              data-xp-reward-held
              class="text-xs font-bold text-white/60"
              >${r(n)}</span
            >`}
    </div>`}renderClaim(e,t){let n=this.claim;if(!t.claimable)return D;if(n.status===`claimed`||n.status===`idle`&&t.allClaimed){let e=n.status===`claimed`?n.to:null,r=n.status===`claimed`?n.from:null;return this.renderClaimed(t,r,e)}let i=n.status===`claiming`;return s`<div class="flex flex-col items-end gap-1">
      <span
        data-xp-claim
        class="inline-flex transition-transform duration-75 ${this.claimPressed&&!i?`scale-95`:``}"
        @pointerdown=${e=>{e.stopPropagation(),this.claimPressed=!0}}
        @pointerup=${()=>this.claimPressed=!1}
        @pointerleave=${()=>this.claimPressed=!1}
        @pointercancel=${()=>this.claimPressed=!1}
        @click=${t=>{t.stopPropagation(),this.claimRewards(e)}}
      >
        <o-button
          variant="primary"
          size="sm"
          translationKey=${i?`progression.rewards_claiming`:`account_modal.claim`}
          .disable=${i}
          .icon=${i?s`<span
                  data-xp-claim-spinner
                  aria-hidden="true"
                  class="h-3.5 w-3.5 shrink-0 animate-spin rounded-full border-2 border-white/35 border-t-white motion-reduce:animate-none"
                ></span>`:void 0}
        ></o-button>
      </span>
      ${n.status===`idle`&&n.failed?s`<span
              data-xp-claim-error
              role="alert"
              class="text-xs text-red-300"
              >${r(`account_modal.claim_failed`)}</span
            >`:D}
    </div>`}renderClaimed(e,t,n){let i=this.balanceCount,a=e=>n===null?``:Math.round((t?.[e]??n[e])+(n[e]-(t?.[e]??n[e]))*i).toLocaleString(),o=e.lines.some(e=>e.currency===`hard`);return s`<div
      data-xp-claimed
      class="xp-claimed-in flex flex-col items-end gap-0.5"
    >
      <span
        class="inline-flex items-center gap-1.5 text-sm font-extrabold text-emerald-400"
      >
        <svg
          class="xp-check-in h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3.2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
        </svg>
        ${r(`progression.rewards_claimed`)}
      </span>
      ${n===null?D:s`<span
              data-xp-balance
              class="text-[11px] tabular-nums text-white/50"
              >${o?r(`progression.rewards_balance`,{caps:a(`soft`),plutonium:a(`hard`)}):r(`progression.rewards_balance_caps`,{caps:a(`soft`)})}</span
            >`}
    </div>`}resetClaim(){this.claimToken++,this.clearClaimTimers(),this.claim={status:`idle`,failed:!1},this.claimPressed=!1,this.balanceCount=1,this.claimedIds=new Set,this.refusedHolds=new Map}rewardsOf(e){return this.view.kind===`result`?N(e.rewards??[],this.refusedHolds):[]}clearClaimTimers(){for(let e of this.claimTimers)clearTimeout(e);this.claimTimers=[]}async claimRewards(e){if(this.claim.status!==`idle`)return;let t=this.claimToken;this.claim={status:`claiming`};let n=await F(this.rewardsOf(e),this.claimedIds);if(t!==this.claimToken)return;for(let e of n.claimedIds)this.claimedIds.add(e);if(n.held.length>0){let e=new Map(this.refusedHolds);for(let{id:t,held:r}of n.held)e.set(t,r);this.refusedHolds=e}if(!n.ok){this.claim={status:`idle`,failed:!0};return}let r=await S();if(t!==this.claimToken)return;let i=n.currency??(r===!1?null:r.player.currency??null),a=i===null||n.currency===null?i:{soft:i.soft-n.credited.soft,hard:i.hard-n.credited.hard};this.claim={status:`claimed`,from:a,to:i},this.countBalance(),r!==!1&&this.dispatchEvent(new CustomEvent(`rewards-changed`,{detail:{currency:i,rewards:r.player.rewards??[]},bubbles:!0,composed:!0}))}countBalance(){if(this.clearClaimTimers(),he()){this.balanceCount=1;return}this.balanceCount=0;let e=Math.max(2,Math.round(J/30));for(let t=1;t<=e;t++)this.claimTimers.push(setTimeout(()=>this.balanceCount=Y(t/e),q+J*t/e))}renderXpCard(e,t,n,r){return s`<div
      class="w-[calc(50%-0.25rem)] min-w-0 sm:w-[calc(25%-0.375rem)] ${this.slotClass(r.shown)}"
      data-xp-slot-hidden=${r.shown?D:`true`}
    >
      <div
        data-xp-card
        title=${e}
        class="xp-shine h-full rounded-xl border bg-white/5 px-2 py-2.5 text-center ${n}"
        style=${r.style??D}
      >
        <div
          data-xp-line=${r.line??D}
          class="truncate text-[10px] font-bold uppercase tracking-wider text-blue-200/55"
        >
          ${e}
        </div>
        <div
          data-xp-card-value
          class="mt-1 truncate text-lg font-black leading-none tabular-nums"
        >
          ${t}
        </div>
      </div>
    </div>`}renderBonuses(t){let n=e(t.breakdown);if(n.length===0)return D;let r=this.reveal;return this.collapsible(r===null||r.multipliersShown>0,s`<div
        data-xp-bonuses
        class="mt-1 flex min-h-5 flex-wrap items-center justify-center gap-x-5"
      >
        ${n.map((e,t)=>{let n=r===null||t<r.multipliersShown,a=this.accentOf(e);return s`<span
            data-xp-multiplier=${e.key}
            data-xp-tier=${e.key===`subscriber`?m(e.permille)?.tier??D:D}
            data-xp-slot-hidden=${n?D:`true`}
            style=${a===null?D:`--accent-a: ${a[0]}; --accent-b: ${a[1]}`}
            class="inline-block text-sm font-bold uppercase italic tracking-wide ${e.permille>1e3?`xp-bonus-line`:`text-sky-300`} ${this.slideSlotClass(n)}"
            >${i(e.key,e.permille)}</span
          >`})}
      </div>`)}renderBreakdown(e){let t=C(e.breakdown);if(t.length===0)return s``;let i=this.reveal,a=i?.lineValues??Q(e),o=i?.applying??null;return s`<div
      data-xp-breakdown
      class="mt-3 flex flex-wrap justify-center gap-2"
    >
      ${t.map((e,s)=>{let c=i===null||s<i.linesShown,l=a[s]>e.amount?`xp-card-boosted`:a[s]<e.amount?`xp-card-cut`:``,u=o!==null&&c,d=u?`xp-card-wipe ${o===`cut`?`xp-wipe-cut`:``}`:``,p=u?`--wipe-delay: ${Math.round(G(s,t.length)*U)}ms; --wipe-ms: ${Math.round(W*U)}ms`:void 0;return this.renderXpCard(r(n[e.key]),r(`progression.xp_total`,{xp:f(a[s])}),`text-yellow-300 border-yellow-400/20 ${l} ${d}`,{line:e.key,shown:c,style:p})})}
    </div>`}render(){let e=this.view;switch(e.kind){case`hidden`:return D;case`signed_out`:return this.renderNote(`progression.sign_in_to_earn`,`signed_out`);case`awaiting_end`:return this.renderNote(`progression.awaiting_end`,`awaiting_end`);case`provisional`:return e.provisional.response.eligible?this.renderFull(e.provisional.response):this.renderIneligible(e.provisional.response.reason,`provisional_ineligible`);case`calculating`:return this.renderCalculating();case`result`:return e.data.eligible?this.renderFull(e.data):this.renderIneligible(e.data.reason,`ineligible`)}}};d([a({attribute:!1})],$.prototype,`view`,void 0),d([a({attribute:!1})],$.prototype,`onScreen`,void 0),d([a({attribute:!1})],$.prototype,`gameType`,void 0),d([p()],$.prototype,`reveal`,void 0),d([p()],$.prototype,`barAnimate`,void 0),d([p()],$.prototype,`barDurationMs`,void 0),d([p()],$.prototype,`claim`,void 0),d([p()],$.prototype,`claimPressed`,void 0),d([p()],$.prototype,`balanceCount`,void 0),d([p()],$.prototype,`catalog`,void 0),$=d([l(`game-xp-panel`)],$);export{$ as GameXpPanel};