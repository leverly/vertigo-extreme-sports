// Unfold one forward-facing panorama around the whole horizon. The old
// mirrored repeat produced identical neighbouring mountains at ±90°. Shift
// the join behind the viewer, overlapping the two edges by 12% there.
export const coastlineUV=`
 vec3 coastView(sampler2D source, float angle, float height) {
   float x=(angle+.38*sin(angle))*.14;
   float y=clamp(height,.005,.995);
   vec3 a=texture2D(source,vec2(.5+x,y)).rgb;
   if(abs(x)<.38)return a;
   vec3 b=texture2D(source,vec2(.5+x-sign(x)*.87964594,y)).rgb;
   return mix(a,b,.5*smoothstep(.38,.43982297,abs(x)));
 }
`
