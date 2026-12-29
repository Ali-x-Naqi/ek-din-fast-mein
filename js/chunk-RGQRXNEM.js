import{a as L,b as se}from"./chunk-3G2LLQ6B.js";import{b as Ve}from"./chunk-YB7SLYVB.js";import{A as we,C as Ee,Ca as Ce,Db as Ue,Hb as G,Jb as Le,Kb as ze,La as He,Lb as ke,M as te,Mb as Ie,N as _e,Na as Pe,R as b,T as A,Z as U,_a as J,a as de,c as ee,ca as Re,d as pe,da as S,e as ge,ea as Me,f as ve,fa as ye,fb as V,gb as C,i as Te,j as he,kb as Be,q as X,sb as De,u as be,ub as Fe,va as Se,w as $,wa as ie,x as w,yb as Ae,z as xe,za as ue}from"./chunk-LYEB3BAG.js";var ae=class extends De{constructor(e){super(e),this.type=w}parse(e){let r=function(n,u){switch(n){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(u||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(u||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(u||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(u||""))}},_=function(n,u,c){u=u||1024;let p=n.pos,d=-1,h=0,g="",f=String.fromCharCode.apply(null,new Uint16Array(n.subarray(p,p+128)));for(;0>(d=f.indexOf(`
`))&&h<u&&p<n.byteLength;)g+=f,h+=f.length,p+=128,f=String.fromCharCode.apply(null,new Uint16Array(n.subarray(p,p+128)));return-1<d?(c!==!1&&(n.pos+=h+d+1),g+f.slice(0,d)):!1},k=function(n){let u=/^#\?(\S+)/,c=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,m=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,p=/^\s*FORMAT=(\S+)\s*$/,d=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,h={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},g,f;for((n.pos>=n.byteLength||!(g=_(n)))&&r(1,"no header found"),(f=g.match(u))||r(3,"bad initial token"),h.valid|=1,h.programtype=f[1],h.string+=g+`
`;g=_(n),g!==!1;){if(h.string+=g+`
`,g.charAt(0)==="#"){h.comments+=g+`
`;continue}if((f=g.match(c))&&(h.gamma=parseFloat(f[1])),(f=g.match(m))&&(h.exposure=parseFloat(f[1])),(f=g.match(p))&&(h.valid|=2,h.format=f[1]),(f=g.match(d))&&(h.valid|=4,h.height=parseInt(f[1],10),h.width=parseInt(f[2],10)),h.valid&2&&h.valid&4)break}return h.valid&2||r(3,"missing format specifier"),h.valid&4||r(3,"missing image size specifier"),h},T=function(n,u,c){let m=u;if(m<8||m>32767||n[0]!==2||n[1]!==2||n[2]&128)return new Uint8Array(n);m!==(n[2]<<8|n[3])&&r(3,"wrong scanline width");let p=new Uint8Array(4*u*c);p.length||r(4,"unable to allocate buffer space");let d=0,h=0,g=4*m,f=new Uint8Array(4),O=new Uint8Array(g),fe=c;for(;fe>0&&h<n.byteLength;){h+4>n.byteLength&&r(1),f[0]=n[h++],f[1]=n[h++],f[2]=n[h++],f[3]=n[h++],(f[0]!=2||f[1]!=2||(f[2]<<8|f[3])!=m)&&r(3,"bad rgbe scanline format");let Y=0,B;for(;Y<g&&h<n.byteLength;){B=n[h++];let D=B>128;if(D&&(B-=128),(B===0||Y+B>g)&&r(3,"bad scanline data"),D){let F=n[h++];for(let me=0;me<B;me++)O[Y++]=F}else O.set(n.subarray(h,h+B),Y),Y+=B,h+=B}let Oe=m;for(let D=0;D<Oe;D++){let F=0;p[d]=O[D+F],F+=m,p[d+1]=O[D+F],F+=m,p[d+2]=O[D+F],F+=m,p[d+3]=O[D+F],d+=4}fe--}return p},I=function(n,u,c,m){let p=n[u+3],d=Math.pow(2,p-128)/255;c[m+0]=n[u+0]*d,c[m+1]=n[u+1]*d,c[m+2]=n[u+2]*d,c[m+3]=1},le=function(n,u,c,m){let p=n[u+3],d=Math.pow(2,p-128)/255;c[m+0]=G.toHalfFloat(Math.min(n[u+0]*d,65504)),c[m+1]=G.toHalfFloat(Math.min(n[u+1]*d,65504)),c[m+2]=G.toHalfFloat(Math.min(n[u+2]*d,65504)),c[m+3]=G.toHalfFloat(1)},N=new Uint8Array(e);N.pos=0;let R=k(N),M=R.width,z=R.height,P=T(N.subarray(N.pos),M,z),x,y,W;switch(this.type){case $:W=P.length/4;let n=new Float32Array(W*4);for(let c=0;c<W;c++)I(P,c*4,n,c*4);x=n,y=$;break;case w:W=P.length/4;let u=new Uint16Array(W*4);for(let c=0;c<W;c++)le(P,c*4,u,c*4);x=u,y=w;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:M,height:z,data:x,header:R.string,gamma:R.gamma,exposure:R.exposure,type:y,colorSpace:te,minFilter:X,magFilter:X,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var q={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var j=class extends L{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof C?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=V.clone(e.uniforms),this.material=new C({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new se(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Z=class extends L{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let a=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}},re=class extends L{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var oe=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new b);this._width=i.width,this._height=i.height,t=new U(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:w}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new j(q),this.copyPass.material.blending=ge,this.timer=new Ue}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let a=0,s=this.passes.length;a<s;a++){let r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Z!==void 0&&(r instanceof Z?i=!0:r instanceof re&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new b);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(i,a),this.renderTarget2.setSize(i,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ne=class extends L{constructor(e,t,i=null,a=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new S}render(e,t,i){let a=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=a}};var Ge={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new S(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var K=class H extends L{constructor(e,t=1,i,a){super(),this.strength=t,this.radius=i,this.threshold=a,this.resolution=e!==void 0?new b(e.x,e.y):new b(256,256),this.clearColor=new S(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new U(s,r,{type:w,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){let _=new U(s,r,{type:w,depthBuffer:!1});_.texture.name="UnrealBloomPass.h"+v,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);let k=new U(s,r,{type:w,depthBuffer:!1});k.texture.name="UnrealBloomPass.v"+v,k.texture.generateMipmaps=!1,this.renderTargetsVertical.push(k),s=Math.round(s/2),r=Math.round(r/2)}let o=Ge;this.highPassUniforms=V.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new C({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new b(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let E=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=E,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=V.clone(q.uniforms),this.blendMaterial=new C({uniforms:this.copyUniforms,vertexShader:q.vertexShader,fragmentShader:q.fragmentShader,premultipliedAlpha:!0,blending:ve,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new S,this._oldClearAlpha=1,this._basic=new Se,this._fsQuad=new se(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(i,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,a),this.renderTargetsVertical[s].setSize(i,a),this.separableBlurMaterials[s].uniforms.invSize.value=new b(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(e,t,i,a,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=H.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=H.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(i*i))/i);let a=[],s=[];for(let r=1;r<e;r+=2){let o=t[r],l=r+1<e?t[r+1]:0,E=o+l;a.push((r*o+(r+1)*l)/E),s.push(E)}return new C({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new b(.5,.5)},direction:{value:new b(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:a},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new C({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};K.BlurDirectionX=new b(1,0);K.BlurDirectionY=new b(0,1);var Qe=matchMedia("(pointer:coarse)").matches&&!/[?&]shot/.test(location.search)?null:(await import("./N8AO-7KTK7K4I.js")).N8AOPass,qe=new URL(__ASSET("sky")+"",import.meta.url).href,Ne=Math.PI/180,Q="autumn_field",ce={morning:{f:"qwantani_late_afternoon",az:128,sun:6.4,col:"#ffe6c8",k:1.05,env:1.15,haze:"#d5d8d6",hd:900,exp:.98,night:0},noon:{f:"syferfontein_18d_clear",az:188,el:34,sun:7.4,col:"#fff1dc",k:.95,env:1.1,haze:"#cfdbe6",hd:1500,exp:.92,night:0},afternoon:{f:"autumn_field",az:236,el:27,sun:7.2,col:"#ffe0b8",k:1.15,env:1.25,haze:"#d3d6d8",hd:1e3,exp:1,night:0},sunset:{f:"qwantani_dusk_2",az:242,el:5,sun:2.6,col:"#ff9d5c",k:.8,env:.8,haze:"#c9adb0",hd:850,exp:1.12,night:.5},night:{f:"qwantani_night",az:120,el:40,sun:.22,col:"#a9c0ff",k:.035,env:.28,haze:"#0c1119",hd:700,exp:1.25,night:1}},je={uniforms:{tDiffuse:{value:null},exp:{value:1},vig:{value:.18},con:{value:1.12},sat:{value:1.06},res:{value:new b}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;uniform float exp,vig,sat,con;uniform vec2 res;
  vec3 agx(vec3 c){const mat3 I=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);const mat3 O=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
   c=I*c;c=clamp(log2(max(c,1e-10)),-12.47393,4.026069);c=(c+12.47393)/(4.026069+12.47393);vec3 a=c*c,b=a*a;c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232;float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(con));c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.12*sat);return pow(max(O*c,0.),vec3(2.2));}
  float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
  vec3 S(vec2 p){return texture2D(tDiffuse,p).rgb;}
  void main(){vec2 px=1./res;vec3 c=S(v);float m=lum(min(c,4.));float n=lum(min(S(v+vec2(0,px.y)),4.)),s=lum(min(S(v-vec2(0,px.y)),4.)),e=lum(min(S(v+vec2(px.x,0)),4.)),w=lum(min(S(v-vec2(px.x,0)),4.));
   c*=exp;c=agx(c);vec2 q=v-.5;c*=1.-vig*dot(q,q)*2.;c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(g-.5)/255.,1.);}`},We=class{constructor(e,t={}){let i=this.r=new Ie({canvas:e,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!t.keep});Ve(Math.min(t.low?4:8,i.capabilities.getMaxAnisotropy())),i.shadowMap.enabled=!0,i.shadowMap.type=de,i.toneMapping=Te,i.outputColorSpace=te,i.info.autoReset=!1,this.q={sm:4096,ao:!0,bloom:!0,msaa:4,...t};let a=this.scene=new ye;this.cam=new Fe(60,1,.08,2600),a.fog=new Me("#d3d6d8",.001);let s=this.sun=new Ae("#fff",4);s.castShadow=!0,s.shadow.mapSize.set(this.q.sm,this.q.sm),s.shadow.autoUpdate=!1,s.shadow.bias=-25e-5,s.shadow.normalBias=.035,a.add(s,s.target),this.ext=0,this.sc=new A(1e9,0,0),this.pm=new ke(i),this.lamps=[];let r=new U(4,4,{type:w,samples:this.q.ao?0:this.q.msaa});this.comp=new oe(i,r),this.ao=Qe?new Qe(a,this.cam,4,4):{none:!0,configuration:{},setQualityMode(){}};let o=this.ao.configuration;o.aoRadius=2.2,o.distanceFalloff=.7,o.intensity=2.6,o.halfRes=!this.q.fine,o.depthAwareUpsampling=!0,o.gammaCorrection=!1,o.accumulate=!1,o.color=new S("#1a1613"),this.ao.setQualityMode(this.q.fine?"Medium":"Low"),this.ao.beautyRenderTarget&&(this.ao.beautyRenderTarget.samples=this.q.msaa),this.plain=new ne(a,this.cam),this.plain.enabled=!!this.ao.none,this.comp.addPass(this.plain),this.ao.none||this.comp.addPass(this.ao),this.bloom=new K(new b(256,256),.06,.4,2.2),this.q.bloom&&this.comp.addPass(this.bloom),this.fin=new j(je),this.fin.needsSwap=!1,this.comp.addPass(this.fin),this.skies={}}quality(e){let t=matchMedia("(pointer:coarse)").matches,i=e==="Phone",a=i||t,s=e==="High";this.lite=a,this.ao.enabled=s&&!a,this.plain.enabled=!this.ao.enabled,this.glowOn=t?s:!a,this.glowDay=s,this.glow(),this.ao.configuration.halfRes=!s,this.ao.setQualityMode(s?"Medium":"Performance");let r=i?1536:t||!s?2048:4096;this.sun.shadow.mapSize.x!==r&&(this.sun.shadow.mapSize.set(r,r),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.q.sm=r),a&&!this.sun.shadow.map&&this.lightMap(r);for(let o of[this.comp.renderTarget1,this.comp.renderTarget2])o.samples=a?2:s?0:4,o.dispose();this.ao.beautyRenderTarget&&(this.ao.beautyRenderTarget.samples=s?4:2,this.ao.beautyRenderTarget.dispose()),this.ext=0}glow(){this.glowOn!==void 0&&(this.bloom.enabled=this.glowOn&&(this.glowDay||(this.t?.night||0)>.3))}lightMap(e){let t=this.sun.shadow.map=new U(e,e,{format:Ee}),i=t.depthTexture=new Pe(e,e,be);i.format=we,i.compareFunction=_e,i.minFilter=i.magFilter=X}cube(e,t){let i=new Le(t,{depthBuffer:!1}),a=this.pm._cubeMapGenerator;if(!a?.fromTexture)return i.fromEquirectangularTexture(this.r,e).texture;let s=i.texture;return s.type=e.type,s.colorSpace=e.colorSpace,s.minFilter=e.minFilter,s.magFilter=e.magFilter,a.fromTexture(e,i),s}size(e,t,i=1){this.r.setPixelRatio(i),this.r.setSize(e,t,!1),this.comp.setPixelRatio(i),this.comp.setSize(e,t),this.fin.uniforms.res.value.set(e*i,t*i),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}first(e=[]){let t=this.pm._cubeMapGenerator,i=(r,o)=>this.r.compile(new ie(o||new J,r),this.cam);if(!t?.render)return;let a=new ue(new Uint16Array(32),4,2,xe,w);a.mapping=he,t.render=(r,o,l)=>{t._boxMesh.material=l,this.r.compile(t._boxMesh,this.cam)};try{this.env0=this.pm.fromEquirectangular(a).texture}finally{delete t.render}let s=new J;s.deleteAttribute("normal"),i(this.fin.material,s),e.forEach(r=>i(r))}ahead(e,t){let i=this.scene,a=i.environment;if(!this.env0||a)return;let s=i.fog;i.environment=this.env0,t&&(i.fog=null);try{this.r.compile(e,this.cam,i)}catch(r){console.warn("early shaders",r.message)}i.environment=a,i.fog=s}own(){let e=new Re,t=new J,i=new ue(new Uint8Array(4),1,1),a=new J,s=ze.backgroundCube;a.deleteAttribute("normal"),a.deleteAttribute("uv");for(let[o,l,E]of[[0,ee,0],[1,ee,0],[1,pe,.5]]){let v=new Be({map:i,side:l,alphaTest:E}),_=o?new Ce(t,v,1):new ie(t,v);o&&_.setColorAt(0,new S),e.add(_)}this.ahead(e,1);let r=new C({name:"BackgroundCubeMaterial",uniforms:V.clone(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ee,depthTest:!1,depthWrite:!1,fog:!1});r.allowOverride=!1,r.envMap=new He,this.ahead(new ie(a,r))}async time(e){ce[e]||(e="afternoon");let t=ce[e];this.t=t,this.tn=e;let i=await this.sky(t);this.t===t&&(this.env0&&(this.env0=null),this.set(t,i))}sky(e=ce.afternoon){return(this.skyP||={})[e.f]||=this.sky1(e).catch(t=>{throw delete this.skyP[e.f],t})}async finer(){let e=this.skies[Q];if(!globalThis.__ASSET||this.big||!e)return;this.big=!0,delete this.skies[Q];let t;try{t=await this.sky1({f:Q})}catch{this.skies[Q]=e,this.big=!1;return}t.u=e.u,t.el=e.el,this.skyP[Q]=Promise.resolve(t),this.t?.f===Q&&this.set(this.t,t),setTimeout(()=>e.tex.dispose(),2e3)}async sky1(e){let t=this.skies[e.f];if(!t){let i=await new ae().setDataType($).loadAsync(qe+e.f+(globalThis.__ASSET&&e.f===Q&&!this.big?"_puresky_512.hdr":"_puresky_1k.hdr")),{data:a,width:s,height:r}=i.image,o=/night/.test(e.f),l=-1,E=0;for(let T=0;T<s*r/2;T++){let I=a[T*4]+a[T*4+1]+a[T*4+2];I>l&&(l=I,E=T)}let v=(E%s+.5)/s,_=(Math.floor(E/s)+.5)/r,k=[.97,1,1.05];for(let T=0;T<r;T++){let I=(r/2-T)/r*180,le=.34*Math.exp(-I/9),N=1.38-.38*Math.exp(-I/14);for(let R=0;R<s;R++){let M=(T*s+R)*4;if(T>r/2){let z=Math.min(1,(T-r/2)/26),P=(Math.floor(r/2-3)*s+R)*4;for(let[x,y]of[[0,.3],[1,.27],[2,.2]])a[M+x]=a[P+x]*(1-z)+a[P+x]*y*z}else{let z=Math.min(1,a[M+2]/1.2)*.44+le,P=Math.min(14,a[M]*.25+a[M+1]*.45+a[M+2]*.3)*(1+.1*z);for(let x=0;x<3;x++){let y=Math.min(a[M+x],14);a[M+x]=o?y*[.5,.75,1.2][x]:(y+(P*k[x]-y)*z)*(y<6?N:1)}}}}i.image.data=globalThis.Float16Array?new Uint16Array(new Float16Array(a).buffer):Uint16Array.from(a,G.toHalfFloat),i.type=w,i.mapping=he,i.needsUpdate=!0,t=this.skies[e.f]={tex:this.cube(i,r),env:this.pm.fromEquirectangular(i).texture,u:v,el:(.5-_)*180},i.dispose(),i.source.data={width:s,height:r}}return t}set(e,t){let i=(e.el??t.el)*Ne,a=e.az*Ne;this.dir=new A(Math.sin(a)*Math.cos(i),Math.sin(i),-Math.cos(a)*Math.cos(i));let r=Math.atan2(Math.sin((t.u-.5)*2*Math.PI),Math.cos((t.u-.5)*2*Math.PI))-Math.atan2(this.dir.z,this.dir.x),o=this.scene;o.background=t.tex,o.environment=t.env,o.backgroundRotation.set(0,r,0),o.environmentRotation.set(0,r,0),o.backgroundIntensity=e.k,o.environmentIntensity=e.env,o.fog.color.set(e.haze),o.fog.density=.8/e.hd,this.sun.color.set(e.col),this.sun.intensity=e.sun,this.fin.uniforms.exp.value=e.exp,this.sc.x=1e9,this.mats?.forEach(l=>{l.userData.lamp&&(l.emissiveIntensity=.15+e.night*5),l.userData.glass&&(l.emissive?.set("#ffcf8a"),l.emissiveIntensity=e.night*.12)});for(let l of this.lamps)l.visible=e.night>.3;this.bloom.strength=.05+e.night*.3,this.bloom.threshold=e.night>.3?1:2.4,this.glow()}shadow(e,t){if(Math.abs(t-this.ext)<t*.2&&this.sc.distanceTo(e)<t*.22)return;this.ext=t,this.sc.copy(e);let i=this.sun,a=i.shadow.camera;a.left=a.bottom=-t,a.right=a.top=t,a.near=1,a.far=t*3+260,i.position.copy(e).addScaledVector(this.dir,t*1.5+130),i.target.position.copy(e),i.target.updateMatrixWorld(),i.updateMatrixWorld(),a.updateProjectionMatrix(),i.shadow.normalBias=t/this.q.sm*2.2,i.shadow.needsUpdate=!0}render(){this.r.info.reset(),this.comp.render()}};export{ce as a,We as b};
