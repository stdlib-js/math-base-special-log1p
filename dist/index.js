"use strict";var _=function(r,i){return function(){try{return i||r((i={exports:{}}).exports,i),i.exports}catch(e){throw (i=0, e)}};};var T=_(function(k,c){
function g(r){return r===0?.6666666666666735:.6666666666666735+r*(.3999999999940942+r*(.2857142874366239+r*(.22222198432149784+r*(.1818357216161805+r*(.15313837699209373+r*.14798198605116586)))))}c.exports=g
});var A=_(function(z,S){
var h=require('@stdlib/math-base-assert-is-nan/dist'),q=require('@stdlib/number-float64-base-get-high-word/dist'),p=require('@stdlib/number-float64-base-set-high-word/dist'),O=require('@stdlib/constants-float64-pinf/dist'),d=require('@stdlib/constants-float64-ninf/dist'),L=require('@stdlib/constants-float64-exponent-bias/dist'),F=require('@stdlib/constants-float64-high-word-abs-mask/dist'),G=T(),I=.6931471803691238,N=19082149292705877e-26,M=1071284858,R=-1076707644,W=1042284544,y=1016070144,b=9007199254740992,B=.6666666666666666;function E(r){var i,e,t,H,o,v,u,n,l,s,f,a;if(r<-1||h(r))return NaN;if(r===-1)return d;if(r===O||r===0)return r;if(r<0?o=-r:o=r,t=q(r)|0,H=t&F,a=1,t<M){if(H<W)return H<y?r:r-r*r*.5;(t>0||t<=R)&&(a=0,v=r,e=1)}return a!==0&&(o<b?(f=1+r,e=q(f),a=(e>>20)-L,a>0?u=1-(f-r):u=r-(f-1),u/=f):(f=r,e=q(f),a=(e>>20)-L,u=0),e&=1048575,e<434334?f=p(f,e|1072693248):(a+=1,f=p(f,e|1071644672),e=1048576-e>>2),v=f-1),i=.5*v*v,e===0?v===0?(u+=a*N,a*I+u):(s=i*(1-B*v),a*I-(s-(a*N+u)-v)):(n=v/(2+v),l=n*n,s=l*G(l),a===0?v-(i-n*(i+s)):a*I-(i-(n*(i+s)+(a*N+u))-v))}S.exports=E
});var P=A();module.exports=P;
/** @license Apache-2.0 */
/** @license Apache-2.0 */
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
