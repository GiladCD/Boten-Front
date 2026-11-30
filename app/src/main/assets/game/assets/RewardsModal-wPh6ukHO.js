import{Bn as e,Do as t,Ha as n,Ia as r,Ma as i,Pa as a,Vn as o,wc as s}from"./index-BK8PZokB.js";import"./RewardsPanel-5gAooeS9.js";var c=class extends o{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{this.rewards=e.detail.rewards,this.hasClaimable()||this.close()}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(s)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return e({title:t(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:t(`common.back`)})}renderBody(){return n`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};i([a()],c.prototype,`rewards`,void 0),i([a()],c.prototype,`signedIn`,void 0),c=i([r(`rewards-modal`)],c);export{c as RewardsModal};