import {smooth} from './physics.js'

// Each discipline authors its vertical field of view and camera path.
// Preserve that lens on desktop. On portrait displays widen it just enough
// to see both sides of the next gate and the athlete at full extension.
export function framing(site,cam,aspect){
 const portrait=smooth(1.06,.425,aspect)
 if(!portrait||site.wire)return 1 // The pole already determines camera distance.
 if(cam===1)return 1-portrait*(site.f1||site.kayak?.045:.12)
 if(cam===2)return 1-portrait*(site.jetski||site.park||site.moto?.36:.24)
 const margin=site.sky?.425:site.wing?.34:site.park?.23:site.snow?.24:site.moto?.22:
  site.f1?.07:site.jetski?.265:site.surf?.18:site.kayak?.06:.33
 return 1-portrait*margin
}

// Keep the desktop key and action on one physical target on touch displays.
// Reuse the original element so focus, pointer capture and cancelling a
// gesture all follow the same input path.
const captions={
 left:'左倾',right:'右倾',tuck:'收身',port:'左转',starboard:'右转',rollLeft:'左翻',rollRight:'右翻',
 runL:'向左',runR:'向右',runJump:'跳跃',runS:'滑滚',runW:'冲刺',
 mxL:'左转',mxR:'右转',mxPop:'压簧',
 sbLeft:'左刃',sbRight:'右刃',sbTuck:'加速',sbBrake:'减速',sbPop:'起跳',sbCCW:'左旋',sbCW:'右旋',
 gpLeft:'左转',gpRight:'右转',gpGas:'油门',gpBrake:'刹车',gpDeploy:'加力',
 surfUp:'上浪壁',surfDown:'下浪底',surfLow:'压低',
 kayA:'左转',kayD:'右转',kayW:'强划',kayS:'减速',kaySpace:'压桨',
 hwL:'左调',hwR:'右调',hwFast:'快走',hwBrace:'收步',
 jetL:'左转',jetR:'右转',jetGas:'加速',jetBrake:'减速',jetFlip:'后空翻',jetFront:'前空翻'
}
const dynamic={down:'pitchDown',up:'pitchUp',deploy:'deployLabel',mxGas:'mxForward',mxBrake:'mxBack'}
export function captionControls(){
 const get=id=>document.getElementById(id)
 function label(id,text){
  const key=get(id)
  key.dataset.caption=text
  key.setAttribute('aria-label',text+' ('+key.textContent.trim()+')')
 }
 for(const [id,text] of Object.entries(captions))label(id,text)
 for(const [id,source] of Object.entries(dynamic)){
  const update=()=>label(id,get(source).textContent.replace('着陆减速','拉刹'))
  update()
  new MutationObserver(update).observe(get(source),{childList:true,characterData:true,subtree:true})
 }
}
