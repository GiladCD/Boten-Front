import{Do as e,Fa as t,Ha as n,Ia as r,La as i,Ma as a}from"./index-BMtCleIg.js";import"./CapIcon-CMdvQES4.js";import"./PlutoniumIcon-CsprGYuP.js";function o(e){if(e==null)return null;if(typeof e==`number`)return Number.isFinite(e)?e.toLocaleString():null;if(!e)return null;try{return BigInt(e).toLocaleString()}catch{return null}}var s=class extends i{constructor(...e){super(...e),this.hard=null,this.soft=null,this.compact=!1}createRenderRoot(){return this}render(){let t=o(this.hard),r=o(this.soft);if(t===null&&r===null)return n``;let i=this.compact,a=i?`flex items-center gap-3 text-xs`:`flex gap-3 justify-center`,s=i?`text-xs text-green-400/70`:`text-sm font-bold text-green-400`,c=i?`text-xs text-amber-600/80`:`text-sm font-bold text-amber-700`;return n`
      <div class="${a}">
        ${t===null?``:n`<div
                class="flex items-center gap-1.5"
                title=${e(`cosmetics.hard`)}
              >
                <plutonium-icon .size=${i?12:16}></plutonium-icon>
                <span class="${s}">${t}</span>
              </div>`}
        ${r===null?``:n`<div
                class="flex items-center gap-1.5"
                title=${e(`cosmetics.soft`)}
              >
                <cap-icon
                  .size=${i?14:20}
                  style=${i?``:`margin-top:3px`}
                ></cap-icon>
                <span class="${c}">${r}</span>
              </div>`}
      </div>
    `}};a([t({attribute:!1})],s.prototype,`hard`,void 0),a([t({attribute:!1})],s.prototype,`soft`,void 0),a([t({type:Boolean})],s.prototype,`compact`,void 0),s=a([r(`currency-display`)],s);export{o as t};