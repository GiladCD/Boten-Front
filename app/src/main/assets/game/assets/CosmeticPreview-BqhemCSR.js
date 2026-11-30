import{C as e,Do as t,Fa as n,Fi as r,H as i,Ha as a,Ia as o,Ii as s,La as c,Ma as l,Pa as u,Ti as d,Va as f,b as p,hi as m,w as ee,y as te,za as h,zc as ne}from"./index-CMQH4a27.js";import"./CapIcon-CWQT9BnI.js";import"./PlutoniumIcon-DXkl4JBF.js";function re(e,n){let r=n?`text-sm tracking-wider`:`text-lg tracking-widest sm:text-xl`,o=i(e.prestige);return e.legend?a`<div
      data-profile-level-line
      class="bg-gradient-to-r from-yellow-300 via-fuchsia-300 to-yellow-300 bg-clip-text font-black uppercase text-transparent ${r}"
    >
      ${t(`progression.legend`)}
      <span class="text-white/40">·</span>
      ${t(`progression.prestige`,{prestige:o})}
    </div>`:a`<div
    data-profile-level-line
    class="font-black uppercase text-white ${r}"
  >
    ${o>0?a`<span class="text-yellow-300"
              >${t(`progression.prestige`,{prestige:o})}</span
            >
            <span class="text-white/30">·</span>`:h}
    ${t(`progression.level`,{level:e.level})}
  </div>`}var g=10;function ie(e,t){return a`<div
    data-xp-bar
    class="relative w-full overflow-hidden rounded-sm bg-white/15 ${t?`h-2`:`h-3`}"
    role="progressbar"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow=${Math.round(e*100)}
  >
    <div
      data-xp-bar-fill
      class="h-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.6)]"
      style="width: ${e*100}%"
    ></div>
    ${Array.from({length:g-1},(e,t)=>a`<span
          aria-hidden="true"
          class="absolute top-0 h-full w-[2px] -translate-x-1/2 bg-[#0b1424]"
          style="left: ${(t+1)*100/g}%"
        ></span>`)}
  </div>`}function ae(e,t){return e===null?h:a`<span
    data-profile-clan
    class="font-black tracking-wider text-aquarius ${t?`shrink-0 text-sm`:`block text-sm`}"
    >[${e}]</span
  >`}function oe(t,n){let{base:r,discriminator:i}=e(t);return a`<span
    data-profile-name
    class="truncate font-black leading-tight ${n}"
    title=${i===null?r:`${r}#${i}`}
    >${ee(t,``)}</span
  >`}function _(e){let n=e.cosmetic;return n===null?e.type===`crown`||e.type===`flag`?t(`common.none`):t(`territory_patterns.pattern.default`):e.type===`flag`&&e.key===`country:xx`?t(`common.none`):e.type===`pattern`||e.type===`skin`?m(`territory_patterns.pattern`,n.name):e.type===`pack`||e.type===`cosmeticPack`?(n.displayName??``).replace(/(^|[\s-])\p{L}/gu,e=>e.toLocaleUpperCase()):e.type===`subscription`?m(`subscriptions`,n.name):e.type===`effect`?m(`effects`,n.name):e.type===`crown`?m(`crowns`,n.name):s(e.type)?r(e.type,n):m(`flags`,n.name)}function se(e){let n=_(e),r=e.colorPalette;return r===null||e.cosmetic===null?n:t(`inventory.selected_cosmetic_variant`,{name:n,variant:m(`territory_patterns.color_palette`,r.name)})}function ce(e){switch(e.type){case`pattern`:case`skin`:return t(`cosmetics.type_skin`);case`flag`:return t(`cosmetics.type_flag`);case`crown`:return t(`cosmetics.type_crown`);case`effect`:return t(`cosmetics.type_effect`,{type:t(`effects.type.${e.effectType}`)});default:return``}}function v(e){return e.cosmetic?.rarity??`common`}function le(e){switch(v(e)){case`uncommon`:return t(`cosmetics.uncommon`);case`rare`:return t(`cosmetics.rare`);case`epic`:return t(`cosmetics.epic`);case`legendary`:return t(`cosmetics.legendary`);case`oneofone`:return t(`cosmetics.oneofone`);default:return t(`cosmetics.common`)}}var y={common:`bg-white/10 text-white/80 border-white/20`,uncommon:`bg-green-500/15 text-green-300 border-green-400/40`,rare:`bg-blue-500/15 text-blue-300 border-blue-400/40`,epic:`bg-purple-500/15 text-purple-300 border-purple-400/40`,legendary:`bg-orange-500/15 text-orange-300 border-orange-400/40`,oneofone:`bg-yellow-400/15 text-yellow-200 border-yellow-300/60`};function ue(e){return y[v(e)]??y.common}function de(e,t){return e===!0?`cosmetics.ai_label`:e===!1?`cosmetics.ai_none_label`:t?`cosmetics.ai_unknown_label`:void 0}var b=p(`#4ade80`),x=b.toHex(),S=b.darken(.125).toHex(),fe=`#4785b5`,C=`#bedc8a`,pe=.588,w=.588,T=`#ffffff`,E=P(x,.65),D=P(x,.1),O=[`#ff0000`,`#ff8000`,`#ffff00`,`#ffffff`],me=O.map((e,t)=>Se(e,O[(t+2)%4])),he=1.2,ge=.8,_e=6,ve=`M13 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v13h11zM6 20H4v-2h2zm0-4H4v-2h2zm0-4H4v-2h2zm5 8H8v-2h3zm0-4H8v-2h3zm0-4H8v-2h3zm3.5-6H6V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7h-3V6.5a.5.5 0 0 0-.5-.5zm7.5 7v9h-2.5v-4h-2v4H15v-9a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1z`,ye=[`..D..`,`.DLD.`,`DLLLD`,`.DLD.`,`..D..`],be=[`.....L.....`,`..LLLDLLL..`,`.LLLDDDLLL.`,`.LLDDDDDLL.`,`.LDDDLDDDL.`,`LDDDLLLDDDL`,`.LDDDLDDDL.`,`.LLDDDDDLL.`,`.LLLDDDLLL.`,`..LLLDLLL..`,`.....L.....`],xe=[`.....`,`..D..`,`.DDD.`,`..D..`,`.....`],k=[`.....`,`.LLL.`,`.LDL.`,`.LLL.`,`.....`],A=[`....M....`,`..MMMMM..`,`.MMMLMMM.`,`.MMLLLMM.`,`MMLLLLLMM`,`.MMLLLMM.`,`.MMMLMMM.`,`..MMMMM..`,`....M....`],j=1,M=2,N=5;function P(e,t){let n=p(e).toHsv();return p({h:n.h,s:n.s,v:n.v*t}).toHex()}function Se(e,t,n=.5){let r=p(e).toRgb(),i=p(t).toRgb();return p({r:r.r+(i.r-r.r)*n,g:r.g+(i.g-r.g)*n,b:r.b+(i.b-r.b)*n}).toHex()}function Ce(e){return e.filter(e=>p(e).isValid()).map(e=>p(e).toHex())}var F=e=>({fill:e,anim:h});function I(e,t,n,r){let i=n.length;if(i===1||t.type===`spiral`)return{paint:F(n[0]),defs:h};if(t.type===`transition`){let e=t.frequency>0?f`<animate
            attributeName="fill"
            values=${[...n,n[0]].join(`;`)}
            dur="${i/t.frequency}s"
            repeatCount="indefinite"
          ></animate>`:h;return{paint:{fill:n[0],anim:e},defs:h}}let a=Math.max(t.colorSize,.001)*i,[o,s,c,l]=r.space===`world`?[0,0,a/2,a/2]:[r.x,r.y,r.size,r.size],u=t.movementSpeed,d=u===0?h:f`<animateTransform
          attributeName="gradientTransform"
          type="translate"
          from="0 0"
          to="${Math.sign(u)*c} ${Math.sign(u)*l}"
          dur="${Math.min(Math.max(a/Math.abs(u),ge),_e)}s"
          repeatCount="indefinite"
        ></animateTransform>`,p=f`<linearGradient
    id=${e}
    gradientUnits="userSpaceOnUse"
    spreadMethod="repeat"
    x1=${o}
    y1=${s}
    x2=${o+c}
    y2=${s+l}
  >
    ${n.map((e,t)=>f`<stop offset=${t/i} stop-color=${e}></stop>`)}
    <stop offset="1" stop-color=${n[0]}></stop>
    ${d}
  </linearGradient>`;return{paint:F(`url(#${e})`),defs:p}}function we(e,t,n,r){let i=``;return e.forEach((e,a)=>{for(let o=0;o<e.length;o++)e[o]===t&&(i+=`M${n+o} ${r+a}h1v1h-1z`)}),i}function L(e,t,n,r){let i=t-Math.floor(e[0].length/2),a=n-Math.floor(e.length/2);return f`<g shape-rendering="crispEdges">
    ${Object.keys(r).map(t=>{let n=r[t];return f`<path d=${we(e,t,i,a)} fill=${n.fill}>
        ${n.anim}
      </path>`})}
  </g>`}function R(e){let t=``;for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=Math.abs(a-r),c=-Math.abs(o-i),l=r<a?1:-1,u=i<o?1:-1,d=s+c;for(;t+=`M${r} ${i}h1v1h-1z`,!(r===a&&i===o);){let e=2*d;e>=c&&(d+=c,r+=l),e<=s&&(d+=s,i+=u)}}return t}function z(e,t,n){let r=1/3,i=``;for(let a=0;a<3;a++)for(let o=0;o<3;o++){let s=o===1&&a===1;e===j?s||=o===0||o===2:e===M?s||=a===0||a===2:e===N&&(s||=a===2||o===0),s&&(i+=`M${(t+o*r).toFixed(4)} ${(n+a*r).toFixed(4)}h${r.toFixed(4)}v${r.toFixed(4)}h-${r.toFixed(4)}z`)}return i}function Te(e,t,n,r,i,a,o){let s=[];for(let c=e;c<=t;c+=.5){let e=Math.min((t-c)/a,1),l=n+r*Math.sin(Math.PI/2*e)*Math.sin(c/i*2*Math.PI+o);s.push(`${c} ${l.toFixed(2)}`)}return`M ${s.join(` L `)}`}function B(e,t,n){return a`<svg
    class="block w-full h-full"
    viewBox="0 0 ${e} ${e}"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>${t}</defs>
    ${n}
  </svg>`}var V=e=>f`<rect width=${e} height=${e} fill=${fe}></rect>`,H=e=>f`<rect width=${e} height=${e} fill=${C}></rect>
    <rect width=${e} height=${e} fill=${x} fill-opacity=${pe}></rect>`;function Ee(e,t,n){let r=[[1,21],[7,16],[12,13],[18,8]],{paint:i,defs:a}=n.length>0?I(e,t,n,{space:`world`}):{paint:F(x),defs:h};return B(24,a,f`${V(24)}
      <path data-trail d=${R(r)} fill=${i.fill} opacity=${w} shape-rendering="crispEdges">
        ${i.anim}
      </path>
      ${L(ye,18,8,{L:F(x),D:F(S)})}`)}function De(e,t,n){let{paint:r,defs:i}=n.length>0?I(e,t,n,{space:`world`}):{paint:F(x),defs:h},a=h;if(t.type===`spiral`&&n.length>0){let e=Math.min(Math.max(Math.round(t.strands),1),8),r=Math.min(Math.max(t.radius,1),8),i=t.rotationSpeed>0?2*Math.PI/t.rotationSpeed:0;a=f`<g data-spiral fill="none" stroke-linecap="round">
      ${Array.from({length:e},(t,a)=>{let o=Te(0,17,12.5,r,10,8,a*2*Math.PI/e),s=n[a%n.length],c=-a*i/e,l=e=>i>0?f`<animate attributeName="opacity" values=${e} dur="${i}s" begin="${c}s" repeatCount="indefinite"></animate>`:h;return f`<g data-strand>
          ${l(`1;0.35;1`)}
          <path d=${o} stroke=${s} stroke-width="2.4" opacity="0.55" style="filter:blur(0.6px);mix-blend-mode:screen"></path>
          <path d=${o} stroke=${s} stroke-width="0.9"></path>
          <path d=${o} stroke="#fff" stroke-width="0.35" opacity="0.9">
            ${l(`0.9;0;0.9`)}
          </path>
        </g>`})}
    </g>`}let o=e=>({fill:e[0],anim:f`<animate attributeName="fill" values=${e.join(`;`)} dur="${he}s" calcMode="discrete" repeatCount="indefinite"></animate>`});return B(24,i,f`${V(24)}
      <path data-trail d=${R([[0,12],[17,12]])} fill=${r.fill} opacity=${w} shape-rendering="crispEdges">
        ${r.anim}
      </path>
      ${a}
      ${L(A,17,12,{L:o(O),M:o(me)})}`)}function Oe(e,t,n){let{paint:r,defs:i}=n.length>0?I(e,t,n,{space:`icon`,x:-.5,y:-.5,size:1}):{paint:F(E),defs:h},a=.59;return B(1,f`${i}
      <clipPath id="${e}-fill"><circle cx="0.5" cy="0.5" r="0.39"></circle></clipPath>`,f`${H(1)}
      <circle cx="0.5" cy="0.5" r="0.45" fill=${D}></circle>
      <circle data-fill cx="0.5" cy="0.5" r="0.39" fill=${r.fill}>${r.anim}</circle>
      <g clip-path="url(#${e}-fill)">
        <g
          transform="translate(${(1-a)/2} ${(1-a)/2}) scale(${a/24})"
        >
          <path data-glyph d=${ve} fill="#fff"></path>
        </g>
      </g>`)}function ke(e,t,n){let{paint:r,defs:i}=n.length>0?I(e,t,n,{space:`icon`,x:2,y:2,size:11}):{paint:F(x),defs:h};return B(15,i,f`${V(15)}
      ${L(be,7,7,{L:r,D:F(S)})}`)}function Ae(e,t,n){let r=n.length>0?I(e,t,n,{space:`world`}):{paint:F(x),defs:h},i=n.length>0?I(`${e}-dark`,t,n.map(e=>je(e,.6)),{space:`world`}):{paint:F(S),defs:h},a=``;for(let e=0;e<24;e++)a+=z(M,e,11);return B(24,f`${r.defs}${i.defs}`,f`${H(24)}
      <path data-rails d=${a} fill=${T}></path>
      ${[13,15,17].map(e=>L(k,e,11,{L:r.paint,D:i.paint}))}
      ${L(xe,19,11,{D:i.paint})}`)}function je(e,t){let n=p(e).toRgb();return p({r:n.r*t,g:n.g*t,b:n.b*t}).toHex()}function Me(e,t,n){let{paint:r,defs:i}=n.length>0?I(e,t,n,{space:`world`}):{paint:F(T),defs:h},a=``;for(let e=0;e<15;e++)a+=z(M,e,8);a+=z(N,15,8);for(let e=9;e<24;e++)a+=z(j,15,e);return B(24,i,f`${H(24)}
      <path data-rails d=${a} fill=${r.fill}>${r.anim}</path>`)}var Ne=0,U=class extends c{constructor(...e){super(...e),this.effect=null,this.uid=`effect-scene-${++Ne}`}createRenderRoot(){return this}render(){let e=this.effect;if(e===null)return a``;let t=Ce(e.attributes.colors),n;switch(e.effectType){case`transportShipTrail`:n=Ee(this.uid,e.attributes,t);break;case`nukeTrail`:n=De(this.uid,e.attributes,t);break;case`structures`:n=Oe(this.uid,e.attributes,t);break;case`warship`:n=ke(this.uid,e.attributes,t);break;case`train`:n=Ae(this.uid,e.attributes,t);break;case`railroad`:n=Me(this.uid,e.attributes,t);break}return a`<div
      data-effect-scene=${e.effectType}
      class="w-full h-full rounded-md overflow-hidden"
    >
      ${n}
    </div>`}};l([n({attribute:!1})],U.prototype,`effect`,void 0),U=l([o(`effect-scene`)],U);var W=`#9919ff`,G=class extends c{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}render(){return a`<div
      class="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div data-ring class="rounded-full" style="width:85%;height:85%;"></div>
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-ring]`);if(!t||!n)return;let r=t.colors.length>0?t.colors:[W],i=n.clientWidth||100,a=t.size>0?t.thickness/t.size:.1,o=Math.min(Math.max(a*i,2),i/2);n.style.borderStyle=`solid`,n.style.borderWidth=`${o}px`,n.style.borderColor=r[0];let s=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);if(this.animations.push(n.animate([{transform:`scale(0.1)`,opacity:1},{transform:`scale(1)`,opacity:0}],{duration:s*1e3,iterations:1/0,easing:`linear`})),r.length>=2&&t.transitionSpeed!==0){let e=t.transitionSpeed>0?r:[...r].reverse();this.animations.push(n.animate([...e,e[0]].map(e=>({borderColor:e})),{duration:r.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};l([n({attribute:!1})],G.prototype,`explosion`,void 0),G=l([o(`shockwave-swatch`)],G);function K(e){let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}var q=class extends c{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}dotCount(){let e=this.explosion,t=e?.type===`sparkles`?e.density:10;return Math.round(Math.min(Math.max(t,4),40))}render(){return a`<div data-box class="relative w-full h-full overflow-hidden">
      ${Array.from({length:this.dotCount()},(e,t)=>{let n=K(t)*2*Math.PI,r=Math.sqrt(K(t+101))*42;return a`<div
          data-dot
          class="absolute rounded-full"
          style="left:${50+Math.cos(n)*r}%;top:${50+Math.sin(n)*r}%;transform:translate(-50%,-50%);opacity:0;"
        ></div>`})}
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-box]`);if(!t||!n)return;let r=this.querySelectorAll(`[data-dot]`);if(r.length===0)return;let i=t.colors.length>0?t.colors:[W],a=n.clientWidth||100,o=t.size>0?t.thickness/t.size:.05,s=Math.min(Math.max(o*a,3),a/4),c=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);this.animations.push(n.animate([{transform:`scale(0.05)`,opacity:1,offset:0},{transform:`scale(1)`,opacity:1,offset:.75},{transform:`scale(1)`,opacity:0,offset:1}],{duration:c*1e3,iterations:1/0,easing:`linear`})),r.forEach((e,n)=>{let r=s*(.5+K(n+307));if(e.style.width=`${r}px`,e.style.height=`${r}px`,e.style.backgroundColor=i[n%i.length],this.animations.push(e.animate([{opacity:1},{opacity:.65},{opacity:1}],{duration:(.5+K(n+211)*.6)*1e3,iterations:1/0,easing:`ease-in-out`})),i.length>=2&&t.transitionSpeed!==0){let r=t.transitionSpeed>0?i:[...i].reverse(),a=n%r.length,o=[...r.slice(a),...r.slice(0,a)];this.animations.push(e.animate([...o,o[0]].map(e=>({backgroundColor:e})),{duration:i.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}})}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};l([n({attribute:!1})],q.prototype,`explosion`,void 0),q=l([o(`sparkles-swatch`)],q);var J=`400px`,Y=new Map,X;function Z(){return X===void 0?typeof IntersectionObserver>`u`?(X=null,X):(X=new IntersectionObserver(e=>{for(let t of e)Y.get(t.target)?.(t.isIntersecting)},{rootMargin:J,scrollMargin:J}),X):X}function Pe(){return Z()!==null}function Q(e,t){let n=Z();return n===null?(t(!0),()=>{}):(Y.set(e,t),n.observe(e),()=>{Y.get(e)===t&&(Y.delete(e),n.unobserve(e))})}var $=class extends c{constructor(...e){super(...e),this.size=`card`,this.near=!1,this.stopObserving=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.classList.add(`block`,`h-full`,`w-full`),this.stopObserving=Q(this,e=>{this.near=e})}disconnectedCallback(){super.disconnectedCallback(),this.stopObserving?.(),this.stopObserving=null,this.near=!1}render(){return a`<div
      data-cosmetic-preview=${this.resolved.cosmetic===null?`default`:this.resolved.type}
      class=${this.size===`detail`?`h-full w-full`:this.resolved.type===`subscription`?`w-full`:`aspect-square w-full`}
    >
      ${this.near||!this.deferrable()?this.renderResolvedPreview():h}
    </div>`}deferrable(){if(this.size!==`card`)return!1;let e=this.resolved.type;return e===`pattern`||e===`effect`||e===`flag`||e===`crown`||e===`skin`}renderResolvedPreview(){if(this.resolved.type===`pattern`){let e=this.resolved.cosmetic;return te(e===null?null:{name:e.name,patternData:e.pattern,colorPalette:this.resolved.colorPalette??void 0},150,150)}if(this.resolved.type===`skin`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():a`<img
        src=${e.url}
        alt=${_(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`effect`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():ne(e)?e.attributes.type===`sparkles`?a`<sparkles-swatch
            class="block w-full h-full"
            .explosion=${e.attributes}
          ></sparkles-swatch>`:a`<shockwave-swatch
          class="block w-full h-full"
          .explosion=${e.attributes}
        ></shockwave-swatch>`:a`<effect-scene
        class="block w-full h-full"
        .effect=${e}
      ></effect-scene>`}if(this.resolved.type===`crown`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():a`<img
        src=${e.url}
        alt=${_(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`pack`){let e=this.resolved.cosmetic,n=e.currency===`hard`,r=n?a`<plutonium-icon
            class="block shrink-0"
            .size=${80}
          ></plutonium-icon>`:a`<cap-icon class="block shrink-0" .size=${80}></cap-icon>`,i=n?`text-green-400`:`text-amber-700`,o=n?`cosmetics.hard`:`cosmetics.soft`;return a`<div
        class="relative flex h-full w-full flex-col items-center justify-center gap-0.5 overflow-visible text-center"
      >
        ${r}
        <span class="text-lg font-black leading-none ${i}"
          >${e.amount.toLocaleString()}</span
        >
        <span class="text-[10px] font-bold leading-none text-white/50 uppercase"
          >${t(o)}</span
        >
        ${e.product?.price&&!d()?a`<span
                data-pack-price
                class="pt-0.5 text-sm font-bold leading-none text-blue-300"
                >${e.product.price}</span
              >`:h}
        ${e.bonusAmount>0?a`<div
                class="absolute top-8 -right-10 w-40 bg-green-500 text-white text-[10px] font-black py-0.5 rotate-45 shadow-md uppercase tracking-wide pointer-events-none"
              >
                ${t(`cosmetics.free`,{numFree:e.bonusAmount.toLocaleString()})}
              </div>`:h}
      </div>`}if(this.resolved.type===`cosmeticPack`)return this.renderPackPreview(this.resolved.packItems??[]);if(this.resolved.type===`subscription`){let e=this.resolved.cosmetic,n=this.size===`detail`,r=n?36:24,i=n?`text-2xl font-bold text-green-400`:`text-sm font-bold text-green-400`,o=n?`text-xs text-white/50 uppercase`:`text-[10px] text-white/50 uppercase`,s=`self-start text-left ${n?`text-xs`:`text-[10px]`} font-bold text-purple-300 uppercase tracking-wide`,c=!e.requiresSteamLicence;return a`<div
        class="flex flex-col items-center justify-center h-full w-full text-center gap-2 p-1"
      >
        <div
          class="flex flex-col items-center ${n?`gap-2`:`gap-1`} w-full"
        >
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${r}></plutonium-icon>
            <span class=${i}
              >${e.hardCurrencySignupBonus.toLocaleString()}</span
            >
            <span class=${o}
              >${t(`cosmetics.per_month`)}</span
            >
          </div>
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${r}></plutonium-icon>
            <span class=${i}
              >${e.dailyHardCurrency.toLocaleString()}</span
            >
            <span class=${o}
              >${t(`cosmetics.per_day`)}</span
            >
          </div>
          ${c?a`<span
                  data-subscription-perk="verified_name"
                  class=${s}
                  ><span class="text-green-400">✓</span> ${t(`cosmetics.verified_name`)}</span
                >`:h}
          ${c&&e.canCreatePublicLobbies?a`<span
                  data-subscription-perk="public_lobbies"
                  class=${s}
                  ><span class="text-green-400">✓</span> ${t(`cosmetics.public_lobbies`)}</span
                >`:h}
        </div>
      </div>`}return a`<img
      src=${this.resolved.cosmetic.url}
      alt=${_(this.resolved)}
      class="w-full h-full object-contain pointer-events-none"
      draggable="false"
      loading="lazy"
      @error=${e=>{let t=e.currentTarget,n=`/flags/xx.svg`;t.src&&!t.src.endsWith(n)&&(t.src=n)}}
    />`}renderPackPreview(e){let n=e.slice(0,4),r=e.length-n.length;return a`<div
      class="relative grid h-full w-full grid-cols-2 grid-rows-2 gap-1 overflow-hidden"
    >
      ${n.map(e=>a`<div
            data-cosmetic-pack-item=${e.key}
            class="flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded bg-black/30 p-1"
          >
            <cosmetic-preview .resolved=${e} size="card"></cosmetic-preview>
          </div>`)}
      ${r>0?a`<span
              class="absolute bottom-1 right-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white"
              >${t(`cosmetics.pack_more_items`,{count:r})}</span
            >`:h}
    </div>`}renderDefaultPreview(){return a`<div
      class="w-full h-full flex items-center justify-center text-white/40 text-xs uppercase"
    >
      ${t(`territory_patterns.pattern.default`)}
    </div>`}};l([n({attribute:!1})],$.prototype,`resolved`,void 0),l([n({type:String})],$.prototype,`size`,void 0),l([u()],$.prototype,`near`,void 0),$=l([o(`cosmetic-preview`)],$);export{v as a,se as c,re as d,oe as f,_ as i,ce as l,Q as n,ue as o,ie as p,de as r,le as s,Pe as t,ae as u};