const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./CosmeticRenderCanvas-yAqh4N34.js","./index-Dkp-oZkG.js","./rolldown-runtime-BpQH8Ho1.js","./vendor-D71FA9ib.js","./index-FeAmu_NJ.css","./PlayerPalette-B7dICMST.js","./RenderSettings-CRxXDxFH.js","./render-settings-03wfeD4z.js","./WebGLFrameBuilder-BwPk1_pT.js"])))=>i.map(i=>d[i]);
import{Di as e,Do as t,Fa as n,Fi as r,Ha as i,Ia as a,La as o,Ma as s,Pa as c,Ur as l,b as u,hi as d,za as f}from"./index-Dkp-oZkG.js";import"./PlayerCard-CF2hA1b8.js";import{i as p,n as m,o as h,r as g,s as _,t as v}from"./CosmeticPreview-CPnX2crc.js";var y=[{name:`Red`,hex:`#eb3333`},{name:`Blue`,hex:`#2962ff`},{name:`Teal`,hex:`#06b6d4`},{name:`Purple`,hex:`#9234ea`},{name:`Yellow`,hex:`#e7b008`},{name:`Orange`,hex:`#ff7f0e`},{name:`Green`,hex:`#41be52`}],b=`default`,x=class extends o{constructor(...e){super(...e),this.resolved=null,this.selectedPrimary=b,this.selectedSecondary=b,this.paletteSecondary=null,this.onKeyDown=e=>{e.key===`Escape`&&this.resolved&&(e.stopImmediatePropagation(),e.preventDefault(),this.close())}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),l(()=>import(`./CosmeticRenderCanvas-yAqh4N34.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url).catch(e=>console.warn(`Failed to load the cosmetic preview:`,e)),window.addEventListener(`keydown`,this.onKeyDown,{capture:!0})}disconnectedCallback(){window.removeEventListener(`keydown`,this.onKeyDown,{capture:!0}),super.disconnectedCallback()}skinPalettes(){if(!this.resolved)return[];if(this.resolved.type===`skin`)return[{name:b,label:t(`territory_patterns.pattern.default`),primaryColor:b,secondaryColor:b}];if(this.resolved.type!==`pattern`)return[];let n=this.resolved.cosmetic,r=e(),i=[],a=new Set;if(this.resolved.colorPalette&&(i.push(this.resolved.colorPalette),a.add(this.resolved.colorPalette.name)),n?.colorPalettes&&r?.colorPalettes)for(let e of n.colorPalettes){if(e.isArchived||a.has(e.name))continue;let t=r.colorPalettes[e.name];t&&(i.push(t),a.add(e.name))}return i.map(e=>({name:e.name,label:d(`territory_patterns.color_palette`,e.name),primaryColor:e.primaryColor,secondaryColor:e.secondaryColor}))}teamPalettes(){if(!this.resolved)return[];let e=this.resolved.type===`pattern`;return!e&&this.resolved.type!==`skin`?[]:y.map(n=>({name:n.name,label:t(`team_colors.${n.name.toLowerCase()}`),primaryColor:n.hex,secondaryColor:e?this.paletteSecondary??u(n.hex).darken(.125).toHex():n.hex}))}updated(e){if(super.updated(e),e.has(`resolved`)&&this.resolved){let e=this.skinPalettes()[0];this.selectedPrimary=e?.primaryColor??b,this.selectedSecondary=e?.secondaryColor??b,this.paletteSecondary=this.resolved.type===`pattern`?e?.secondaryColor??null:null}}selectPalette(e,t){this.selectedPrimary=e.primaryColor,this.selectedSecondary=e.secondaryColor,t&&this.resolved?.type===`pattern`&&(this.paletteSecondary=e.secondaryColor)}get canvasEl(){return this.querySelector(`cosmetic-render-canvas`)}close(){this.resolved=null,this.dispatchEvent(new CustomEvent(`close-preview`,{bubbles:!0}))}customColors(){return this.resolved?this.resolved.type===`skin`?this.selectedPrimary===b?null:[this.selectedPrimary]:this.resolved.type===`pattern`?this.selectedPrimary===b||this.selectedSecondary===b?null:[this.selectedPrimary,this.selectedSecondary]:null:null}renderSwatch(e,t){let n=this.selectedPrimary===e.primaryColor&&this.selectedSecondary===e.secondaryColor,r=n?`ring-2 ring-cyan-400 ring-offset-2 ring-offset-zinc-900 border-white`:``;if(e.primaryColor===b)return i`<button
        type="button"
        title=${e.label}
        aria-label=${e.label}
        aria-pressed=${n?`true`:`false`}
        class="group relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer ${n?`${r} bg-white/25 text-white shadow-sm`:`border-white/30 bg-white/10 text-white/70 hover:bg-white/20 hover:text-white`}"
        @click=${()=>this.selectPalette(e,t)}
      >
        <svg
          class="w-3.5 h-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      </button>`;let a=e.primaryColor!==e.secondaryColor;return i`<button
      type="button"
      title=${e.label}
      aria-label=${e.label}
      aria-pressed=${n?`true`:`false`}
      class="group relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/40 overflow-hidden transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer ${r}"
      @click=${()=>this.selectPalette(e,t)}
    >
      <div
        class="w-full h-full"
        style=${a?`background-image: linear-gradient(135deg, ${e.primaryColor} 0 calc(50% - 0.5px), rgba(255,255,255,0.55) calc(50% - 0.5px) calc(50% + 0.5px), ${e.secondaryColor} calc(50% + 0.5px) 100%);`:`background-color: ${e.primaryColor};`}
      ></div>
    </button>`}renderPaletteGroup(e,n,r){return n.length===0?f:i`<div class="flex items-center gap-2.5">
      <span class="font-bold text-white/70 whitespace-nowrap"
        >${t(e)}</span
      >
      <div class="flex items-center gap-2.5 p-1.5">
        ${n.map(e=>this.renderSwatch(e,r))}
      </div>
    </div>`}render(){if(!this.resolved)return f;let e=p(this.resolved),n=_(this.resolved),r=this.skinPalettes(),a=this.teamPalettes(),o=this.resolved.cosmetic,s=o?.artist,c=g(o?.aiDisclosed,s);return i`<div
      data-cosmetic-preview-modal
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200"
      @click=${e=>{e.target===e.currentTarget&&this.close()}}
    >
      <div
        class="relative flex flex-col w-full max-w-3xl h-[600px] max-h-[85vh] rounded-2xl bg-zinc-900 border border-white/15 shadow-2xl overflow-hidden"
      >
        <!-- Header -->
        <div
          class="flex items-center justify-between gap-4 px-6 py-3 border-b border-white/10 bg-zinc-900/90"
        >
          <div class="flex items-center gap-3 min-w-0">
            <h2 class="text-lg font-bold text-white tracking-wide truncate">
              ${e}
            </h2>
            <span
              class="rounded-full px-2.5 py-0.5 text-xs font-black uppercase tracking-wider border ${h(this.resolved)}"
            >
              ${n}
            </span>
            ${s||c?i`<div class="flex min-w-0 flex-col items-start gap-y-0.5">
                    ${s?i`<span
                            class="truncate text-xs text-white/60 max-w-full"
                          >
                            ${t(`cosmetics.artist_label`)}
                            <span class="text-white/90 font-medium"
                              >${s}</span
                            >
                          </span>`:f}
                    ${c?i`<span
                            class="truncate text-xs text-white/60 max-w-full"
                          >
                            ${t(c)}
                          </span>`:f}
                  </div>`:f}
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <div
              class="flex items-center gap-1 p-1 rounded-lg bg-white/5 border border-white/10"
            >
              <button
                type="button"
                aria-label=${t(`user_setting.zoom_out`)}
                title=${t(`user_setting.zoom_out`)}
                class="flex h-7 w-7 items-center justify-center rounded-md text-white/80 hover:bg-white/15 hover:text-white transition active:scale-90 cursor-pointer text-sm font-bold"
                @click=${()=>this.canvasEl?.zoomOut()}
              >
                −
              </button>
              <button
                type="button"
                aria-label=${t(`user_setting.zoom_in`)}
                title=${t(`user_setting.zoom_in`)}
                class="flex h-7 w-7 items-center justify-center rounded-md text-white/80 hover:bg-white/15 hover:text-white transition active:scale-90 cursor-pointer text-sm font-bold"
                @click=${()=>this.canvasEl?.zoomIn()}
              >
                +
              </button>
            </div>
            <button
              type="button"
              aria-label=${t(`common.close`)}
              title=${t(`common.close`)}
              class="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-white/70 hover:bg-white/15 hover:text-white transition-colors"
              @click=${()=>this.close()}
            >
              ✕
            </button>
          </div>
        </div>

        <!-- WebGL Canvas Viewport -->
        <div class="flex-1 p-3 bg-zinc-950/60 min-h-0">
          <cosmetic-render-canvas
            .resolved=${this.resolved}
            .customColors=${this.customColors()}
            class="block h-full w-full"
          ></cosmetic-render-canvas>
        </div>

        <!-- Skin colors (catalog palettes) and team colors (team-game look) -->
        ${r.length+a.length>1?i`
                <div
                  class="flex flex-wrap items-center gap-x-6 gap-y-1 px-6 py-2 border-t border-white/10 bg-zinc-900/80 text-xs text-white/80 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  ${this.renderPaletteGroup(`store.preview_skin_colors`,r,!0)}
                  ${this.renderPaletteGroup(`store.preview_team_colors`,a,!1)}
                </div>
              `:f}
      </div>
    </div>`}};s([n({attribute:!1})],x.prototype,`resolved`,void 0),s([c()],x.prototype,`selectedPrimary`,void 0),s([c()],x.prototype,`selectedSecondary`,void 0),s([c()],x.prototype,`paletteSecondary`,void 0),x=s([a(`cosmetic-preview-modal`)],x);var S={common:`text-white/60`,uncommon:`text-green-300`,rare:`text-sky-300`,epic:`text-purple-300`,legendary:`text-orange-300`},C=class extends o{constructor(...e){super(...e),this.entry=null,this.view=null,this.note=``,this.returnFocusTo=null,this.onKeyDown=e=>{if(e.key===`Tab`){let t=[...this.querySelectorAll(`[role='dialog'] button:not([disabled])`)];if(t.length===0)return;let n=t[0],r=t[t.length-1],i=document.activeElement,a=i instanceof HTMLElement&&this.contains(i);e.shiftKey&&(i===n||!a)?(e.preventDefault(),r.focus()):!e.shiftKey&&(i===r||!a)&&(e.preventDefault(),n.focus());return}e.key===`Escape`&&(e.stopPropagation(),e.preventDefault(),this.onClose?.())}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback();let e=document.activeElement;this.returnFocusTo=e instanceof HTMLElement&&e!==document.body?e:null,window.addEventListener(`keydown`,this.onKeyDown,{capture:!0})}disconnectedCallback(){window.removeEventListener(`keydown`,this.onKeyDown,{capture:!0}),super.disconnectedCallback(),this.returnFocusTo?.isConnected&&this.returnFocusTo.focus(),this.returnFocusTo=null}firstUpdated(e){super.firstUpdated(e),this.querySelector(`[data-card-preview-close]`)?.focus()}render(){let e=this.entry;if(e===null||this.view===null)return f;let n=r(e.type,e.item),a=String(e.item.rarity);return i`<div
      class="fixed inset-0 z-[10000] flex items-center justify-center p-4"
    >
      <div
        data-card-preview-backdrop
        class="absolute inset-0 bg-black/80"
        @click=${()=>this.onClose?.()}
      ></div>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="card-item-preview-title"
        class="relative flex w-full max-w-4xl flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900 p-4 text-white shadow-2xl sm:p-6"
      >
        <div class="flex items-start justify-between gap-3">
          <div class="flex min-w-0 flex-col">
            <span
              class="text-[11px] font-black uppercase tracking-wider ${S[a]??S.common}"
              >${t(`cosmetics.${a}`)} ·
              ${t(`win_modal.loadout_type_${e.type}`)}</span
            >
            <h2
              id="card-item-preview-title"
              class="truncate text-xl font-black text-white"
            >
              ${n}
            </h2>
          </div>
          <button
            type="button"
            data-card-preview-close
            aria-label=${t(`inventory_card.preview_close`)}
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-lg font-bold text-white hover:bg-white/10"
            @click=${()=>this.onClose?.()}
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>
        <player-card
          size="account"
          animated
          class="block w-full"
          .view=${this.view}
        ></player-card>
        ${this.note?i`<p class="text-xs text-white/60">${this.note}</p>`:f}
      </div>
    </div>`}};s([n({attribute:!1})],C.prototype,`entry`,void 0),s([n({attribute:!1})],C.prototype,`view`,void 0),s([n({type:String})],C.prototype,`note`,void 0),s([n({attribute:!1})],C.prototype,`onClose`,void 0),C=s([a(`card-item-preview`)],C);var w=24,T=class{constructor(e,t=w){this.host=e,this.pageSize=t,this.lists=new Map,this.watched=new Map,e.addController(this)}page(e,t,n){if(!v())return{items:n,more:f};let r=this.lists.get(e);return(r===void 0||r.key!==t)&&(r={key:t,limit:this.pageSize},this.lists.set(e,r)),n.length<=r.limit?{items:n,more:f}:{items:n.slice(0,r.limit),more:i`<div
        aria-hidden="true"
        data-progressive-sentinel=${e}
        class="col-span-full h-px"
      ></div>`}}hostUpdated(){for(let e of this.lists.keys()){let t=this.host.renderRoot.querySelector(`[data-progressive-sentinel="${e}"]`),n=this.lists.get(e),r=this.watched.get(e);if(r?.element===t&&r.state===n&&r.limit===n.limit||(r?.stop(),this.watched.delete(e),t===null))continue;let i=n.limit;this.watched.set(e,{element:t,state:n,limit:i,stop:m(t,t=>{!t||n!==this.lists.get(e)||n.limit!==i||(n.limit+=this.pageSize,this.host.requestUpdate())})})}}reset(){this.lists.clear(),this.stopWatching()}hostDisconnected(){this.stopWatching()}stopWatching(){for(let e of this.watched.values())e.stop();this.watched.clear()}};export{T as t};