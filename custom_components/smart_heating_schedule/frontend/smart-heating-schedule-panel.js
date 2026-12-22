function e(e,t,a,o){var i,r=arguments.length,s=r<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,a):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,a,o);else for(var n=e.length-1;n>=0;n--)(i=e[n])&&(s=(r<3?i(s):r>3?i(t,a,s):i(t,a))||s);return r>3&&s&&Object.defineProperty(t,a,s),s}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,a=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,o=Symbol(),i=new WeakMap;let r=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==o)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(a&&void 0===e){const a=void 0!==t&&1===t.length;a&&(e=i.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),a&&i.set(t,e))}return e}toString(){return this.cssText}};const s=(e,...t)=>{const a=1===e.length?e[0]:t.reduce((t,a,o)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+e[o+1],e[0]);return new r(a,e,o)},n=a?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const a of e.cssRules)t+=a.cssText;return(e=>new r("string"==typeof e?e:e+"",void 0,o))(t)})(e):e,{is:l,defineProperty:d,getOwnPropertyDescriptor:c,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,m=globalThis,g=m.trustedTypes,_=g?g.emptyScript:"",v=m.reactiveElementPolyfillSupport,y=(e,t)=>e,b={toAttribute(e,t){switch(t){case Boolean:e=e?_:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let a=e;switch(t){case Boolean:a=null!==e;break;case Number:a=null===e?null:Number(e);break;case Object:case Array:try{a=JSON.parse(e)}catch(e){a=null}}return a}},f=(e,t)=>!l(e,t),x={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:f};Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=x){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const a=Symbol(),o=this.getPropertyDescriptor(e,a,t);void 0!==o&&d(this.prototype,e,o)}}static getPropertyDescriptor(e,t,a){const{get:o,set:i}=c(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:o,set(t){const r=o?.call(this);i?.call(this,t),this.requestUpdate(e,r,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??x}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const e=u(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const e=this.properties,t=[...h(e),...p(e)];for(const a of t)this.createProperty(a,e[a])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,a]of t)this.elementProperties.set(e,a)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const a=this._$Eu(e,t);void 0!==a&&this._$Eh.set(a,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const a=new Set(e.flat(1/0).reverse());for(const e of a)t.unshift(n(e))}else void 0!==e&&t.push(n(e));return t}static _$Eu(e,t){const a=t.attribute;return!1===a?void 0:"string"==typeof a?a:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const a of t.keys())this.hasOwnProperty(a)&&(e.set(a,this[a]),delete this[a]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,o)=>{if(a)e.adoptedStyleSheets=o.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const a of o){const o=document.createElement("style"),i=t.litNonce;void 0!==i&&o.setAttribute("nonce",i),o.textContent=a.cssText,e.appendChild(o)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,a){this._$AK(e,a)}_$ET(e,t){const a=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,a);if(void 0!==o&&!0===a.reflect){const i=(void 0!==a.converter?.toAttribute?a.converter:b).toAttribute(t,a.type);this._$Em=e,null==i?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(e,t){const a=this.constructor,o=a._$Eh.get(e);if(void 0!==o&&this._$Em!==o){const e=a.getPropertyOptions(o),i="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:b;this._$Em=o;const r=i.fromAttribute(t,e.type);this[o]=r??this._$Ej?.get(o)??r,this._$Em=null}}requestUpdate(e,t,a,o=!1,i){if(void 0!==e){const r=this.constructor;if(!1===o&&(i=this[e]),a??=r.getPropertyOptions(e),!((a.hasChanged??f)(i,t)||a.useDefault&&a.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,a))))return;this.C(e,t,a)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:a,reflect:o,wrapped:i},r){a&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),!0!==i||void 0!==r)||(this._$AL.has(e)||(this.hasUpdated||a||(t=void 0),this._$AL.set(e,t)),!0===o&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,a]of e){const{wrapped:e}=a,o=this[t];!0!==e||this._$AL.has(t)||void 0===o||this.C(t,void 0,a,o)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[y("elementProperties")]=new Map,$[y("finalized")]=new Map,v?.({ReactiveElement:$}),(m.reactiveElementVersions??=[]).push("2.1.2");const k=globalThis,w=e=>e,z=k.trustedTypes,A=z?z.createPolicy("lit-html",{createHTML:e=>e}):void 0,C="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,H="?"+S,V=`<${H}>`,E=document,j=()=>E.createComment(""),M=e=>null===e||"object"!=typeof e&&"function"!=typeof e,L=Array.isArray,O="[ \t\n\f\r]",T=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,P=/-->/g,U=/>/g,D=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),Z=/'/g,R=/"/g,N=/^(?:script|style|textarea|title)$/i,W=(e=>(t,...a)=>({_$litType$:e,strings:t,values:a}))(1),I=Symbol.for("lit-noChange"),F=Symbol.for("lit-nothing"),B=new WeakMap,q=E.createTreeWalker(E,129);function K(e,t){if(!L(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(t):t}const G=(e,t)=>{const a=e.length-1,o=[];let i,r=2===t?"<svg>":3===t?"<math>":"",s=T;for(let t=0;t<a;t++){const a=e[t];let n,l,d=-1,c=0;for(;c<a.length&&(s.lastIndex=c,l=s.exec(a),null!==l);)c=s.lastIndex,s===T?"!--"===l[1]?s=P:void 0!==l[1]?s=U:void 0!==l[2]?(N.test(l[2])&&(i=RegExp("</"+l[2],"g")),s=D):void 0!==l[3]&&(s=D):s===D?">"===l[0]?(s=i??T,d=-1):void 0===l[1]?d=-2:(d=s.lastIndex-l[2].length,n=l[1],s=void 0===l[3]?D:'"'===l[3]?R:Z):s===R||s===Z?s=D:s===P||s===U?s=T:(s=D,i=void 0);const h=s===D&&e[t+1].startsWith("/>")?" ":"";r+=s===T?a+V:d>=0?(o.push(n),a.slice(0,d)+C+a.slice(d)+S+h):a+S+(-2===d?t:h)}return[K(e,r+(e[a]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),o]};class J{constructor({strings:e,_$litType$:t},a){let o;this.parts=[];let i=0,r=0;const s=e.length-1,n=this.parts,[l,d]=G(e,t);if(this.el=J.createElement(l,a),q.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(o=q.nextNode())&&n.length<s;){if(1===o.nodeType){if(o.hasAttributes())for(const e of o.getAttributeNames())if(e.endsWith(C)){const t=d[r++],a=o.getAttribute(e).split(S),s=/([.?@])?(.*)/.exec(t);n.push({type:1,index:i,name:s[2],strings:a,ctor:"."===s[1]?te:"?"===s[1]?ae:"@"===s[1]?oe:ee}),o.removeAttribute(e)}else e.startsWith(S)&&(n.push({type:6,index:i}),o.removeAttribute(e));if(N.test(o.tagName)){const e=o.textContent.split(S),t=e.length-1;if(t>0){o.textContent=z?z.emptyScript:"";for(let a=0;a<t;a++)o.append(e[a],j()),q.nextNode(),n.push({type:2,index:++i});o.append(e[t],j())}}}else if(8===o.nodeType)if(o.data===H)n.push({type:2,index:i});else{let e=-1;for(;-1!==(e=o.data.indexOf(S,e+1));)n.push({type:7,index:i}),e+=S.length-1}i++}}static createElement(e,t){const a=E.createElement("template");return a.innerHTML=e,a}}function Y(e,t,a=e,o){if(t===I)return t;let i=void 0!==o?a._$Co?.[o]:a._$Cl;const r=M(t)?void 0:t._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),void 0===r?i=void 0:(i=new r(e),i._$AT(e,a,o)),void 0!==o?(a._$Co??=[])[o]=i:a._$Cl=i),void 0!==i&&(t=Y(e,i._$AS(e,t.values),i,o)),t}class Q{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:a}=this._$AD,o=(e?.creationScope??E).importNode(t,!0);q.currentNode=o;let i=q.nextNode(),r=0,s=0,n=a[0];for(;void 0!==n;){if(r===n.index){let t;2===n.type?t=new X(i,i.nextSibling,this,e):1===n.type?t=new n.ctor(i,n.name,n.strings,this,e):6===n.type&&(t=new ie(i,this,e)),this._$AV.push(t),n=a[++s]}r!==n?.index&&(i=q.nextNode(),r++)}return q.currentNode=E,o}p(e){let t=0;for(const a of this._$AV)void 0!==a&&(void 0!==a.strings?(a._$AI(e,a,t),t+=a.strings.length-2):a._$AI(e[t])),t++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,a,o){this.type=2,this._$AH=F,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=a,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Y(this,e,t),M(e)?e===F||null==e||""===e?(this._$AH!==F&&this._$AR(),this._$AH=F):e!==this._$AH&&e!==I&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>L(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==F&&M(this._$AH)?this._$AA.nextSibling.data=e:this.T(E.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:a}=e,o="number"==typeof a?this._$AC(e):(void 0===a.el&&(a.el=J.createElement(K(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===o)this._$AH.p(t);else{const e=new Q(o,this),a=e.u(this.options);e.p(t),this.T(a),this._$AH=e}}_$AC(e){let t=B.get(e.strings);return void 0===t&&B.set(e.strings,t=new J(e)),t}k(e){L(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let a,o=0;for(const i of e)o===t.length?t.push(a=new X(this.O(j()),this.O(j()),this,this.options)):a=t[o],a._$AI(i),o++;o<t.length&&(this._$AR(a&&a._$AB.nextSibling,o),t.length=o)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=w(e).nextSibling;w(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ee{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,a,o,i){this.type=1,this._$AH=F,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=i,a.length>2||""!==a[0]||""!==a[1]?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=F}_$AI(e,t=this,a,o){const i=this.strings;let r=!1;if(void 0===i)e=Y(this,e,t,0),r=!M(e)||e!==this._$AH&&e!==I,r&&(this._$AH=e);else{const o=e;let s,n;for(e=i[0],s=0;s<i.length-1;s++)n=Y(this,o[a+s],t,s),n===I&&(n=this._$AH[s]),r||=!M(n)||n!==this._$AH[s],n===F?e=F:e!==F&&(e+=(n??"")+i[s+1]),this._$AH[s]=n}r&&!o&&this.j(e)}j(e){e===F?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class te extends ee{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===F?void 0:e}}class ae extends ee{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==F)}}class oe extends ee{constructor(e,t,a,o,i){super(e,t,a,o,i),this.type=5}_$AI(e,t=this){if((e=Y(this,e,t,0)??F)===I)return;const a=this._$AH,o=e===F&&a!==F||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,i=e!==F&&(a===F||o);o&&this.element.removeEventListener(this.name,this,a),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ie{constructor(e,t,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){Y(this,e)}}const re=k.litHtmlPolyfillSupport;re?.(J,X),(k.litHtmlVersions??=[]).push("3.3.3");const se=globalThis;class ne extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,a)=>{const o=a?.renderBefore??t;let i=o._$litPart$;if(void 0===i){const e=a?.renderBefore??null;o._$litPart$=i=new X(t.insertBefore(j(),e),e,void 0,a??{})}return i._$AI(e),i})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}}ne._$litElement$=!0,ne.finalized=!0,se.litElementHydrateSupport?.({LitElement:ne});const le=se.litElementPolyfillSupport;le?.({LitElement:ne}),(se.litElementVersions??=[]).push("4.2.2");const de={attribute:!0,type:String,converter:b,reflect:!1,hasChanged:f},ce=(e=de,t,a)=>{const{kind:o,metadata:i}=a;let r=globalThis.litPropertyMetadata.get(i);if(void 0===r&&globalThis.litPropertyMetadata.set(i,r=new Map),"setter"===o&&((e=Object.create(e)).wrapped=!0),r.set(a.name,e),"accessor"===o){const{name:o}=a;return{set(a){const i=t.get.call(this);t.set.call(this,a),this.requestUpdate(o,i,e,!0,a)},init(t){return void 0!==t&&this.C(o,void 0,e,t),t}}}if("setter"===o){const{name:o}=a;return function(a){const i=this[o];t.call(this,a),this.requestUpdate(o,i,e,!0,a)}}throw Error("Unsupported decorator location: "+o)};function he(e){return(t,a)=>"object"==typeof a?ce(e,t,a):((e,t,a)=>{const o=t.hasOwnProperty(a);return t.constructor.createProperty(a,e),o?Object.getOwnPropertyDescriptor(t,a):void 0})(e,t,a)}function pe(e){return he({...e,state:!0,attribute:!1})}const ue="smart_heating_schedule",me=(e,t,a)=>e.callWS({type:`${ue}/room/save`,entity_id:t,...a}),ge=(e,t,a)=>{e.dispatchEvent(new CustomEvent(t,{bubbles:!0,composed:!0,detail:a}))},_e=(e,t=!1)=>{t?history.replaceState(null,"",e):history.pushState(null,"",e),ge(window,"location-changed",{replace:t})},ve=(e,t)=>{ge(e,"hass-notification",{message:t})};let ye;const be=(e,t)=>{const a=e.states[t]?.attributes.friendly_name;if(a)return a;const o=e.entities?.[t]?.device_id,i=o?e.devices?.[o]:void 0;return i?.name_by_user||i?.name||t},fe=(e,t)=>{const a=e.entities?.[t],o=a?.area_id??(a?.device_id?e.devices?.[a.device_id]?.area_id:void 0);return o?e.areas?.[o]?.name:void 0},xe=e=>t=>{customElements.get(e)||customElements.define(e,t)},$e={title:"Smart Heating Schedule",loading:"Loading…",not_loaded:"Smart Heating Schedule is not set up. Add the integration under Settings → Devices & services.",read_only:"Only administrators can change schedules.",presence:{label:"Presence",auto:"Auto",home:"Home",away:"Away",vacation:"Vacation",detected_home:"Auto: someone is home",detected_away:"Auto: nobody is home",detected_unknown:"Auto: presence unknown, using the home schedule",forced:"Set manually; automatic switching is paused"},vacation:{label:"Vacation",auto:"Auto",on:"On",off:"Off",detected_on:"Auto: today is a vacation day",detected_off:"Auto: no vacation day",detected_unknown:"Auto: unknown, using the normal schedules",no_entity:"Auto: no vacation entity is set up under Configure, so vacation is only switched here",forced_on:"Vacation day, set manually",forced_off:"No vacation day, set manually"},overview:{add:"Add thermostat",empty_title:"No schedules yet",empty_text:"Add a thermostat to give it a weekly home and away schedule.",no_thermostats:"All thermostats already have a schedule.",choose:"Choose a thermostat",now:"Now",no_area:"No room",reorder:"Reorder",reorder_text:"Drag the rooms by their handle or use the arrows to change the order.",drag:"Drag to reorder",move_up:"Move up",move_down:"Move down"},status:{until:"{temperature} until {time}",off_until:"Off until {time}",constant:"{temperature} all week",constant_off:"Off all week",disabled:"Schedule is off",pending:"Waiting for the thermostat",error:"Could not update the thermostat: {error}"},room:{back:"Back",enabled:"Smart schedule",add_block:"Add time block",copy_day:"Copy schedule",paste_day:"Paste schedule",copied:"Schedule copied. Use paste on another day.",copy_rooms:"Copy schedule to other rooms",remove:"Remove schedule",remove_text:"Stop scheduling {name} and delete all its schedules?",off:"Off",overridden:"Changed by hand",overridden_actual:"Thermostat: {actual}, schedule: {scheduled}.",overridden_until:"The schedule takes over again at {time}.",overridden_hold:"It holds until the schedule changes.",overridden_restore:"It holds until you restore the schedule.",presence_home:"Always uses the home schedule, set in the room settings.",presence_away:"Always uses the away schedule, set in the room settings.",presence_from:"Home or away from {name}.",resume:"Restore schedule",vacation_none:"No vacation schedule yet. On vacation days this room uses its home schedule. A new vacation schedule starts as a copy of it.",vacation_none_over:"No vacation schedule yet. While vacation is on, this room uses its away schedule. A new vacation schedule starts as a copy of it.",vacation_create:"Create vacation schedule",vacation_remove:"Remove vacation schedule",vacation_remove_text:"Delete the vacation schedule of {name}? On vacation days it uses its home schedule again.",vacation_remove_text_over:"Delete the vacation schedule of {name}? While vacation is on, it then uses its away schedule.",schedule_mode:"Schedule mode",every_day:"Every day",by_day:"By day",every_day_title:"Use one schedule for every day?",every_day_text:"{day}'s schedule will replace the schedules of all other days of the week. This cannot be undone.",every_day_confirm:"Replace"},block:{edit:"Edit time block",add:"Add time block",start:"Start",end:"End",heating:"Heating",off:"Off",frost:"Frost protection",delete:"Delete time block",lower:"Lower temperature",raise:"Raise temperature",overlap:"Overlapping time blocks are shortened or replaced.",invalid:"The end must be at least 15 minutes after the start."},settings:{title:"Room settings",presence:"Presence",house:"Follow house",presence_text:"Follow house uses the Presence control on the overview. Home or Away always use that schedule for this room.",presence_entity:"Presence entity",presence_entity_house:"Same as the house: {name}",presence_entity_text:"Decides between home and away for this room while the house is on Auto, e.g. a person whose office this is.",choose_presence:"Choose a presence entity",no_presence:"There are no people, zones or presence sensors.",manual:"Manual changes",manual_text:"How long a change made on the thermostat lasts before the schedule takes over again.",manual_next_block:"Until the next time block",manual_timer:"For a set time",manual_hold:"Until I restore the schedule",duration:"Duration",sensor:"Room temperature",sensor_source:"Measured by",sensor_thermostat:"The thermostat",sensor_text:"Shown on the overview. The thermostat still heats according to its own sensor.",choose_sensor:"Choose a temperature sensor",no_sensors:"There are no temperature sensors.",change:"Change",reset:"Reset"},copy:{title:"Copy schedule",text:"Replaces the schedules of the selected rooms with those of {name}.",nothing:"There are no other thermostats."},common:{cancel:"Cancel",save:"Save",add:"Add",copy:"Copy",remove:"Remove",close:"Close",done:"Done",search:"Search",no_matches:"Nothing found."},error:{save:"Could not save: {error}",resume:"Could not restore the schedule: {error}"}},ke={en:$e,de:{title:"Smart Heating Schedule",loading:"Wird geladen…",not_loaded:"Smart Heating Schedule ist nicht eingerichtet. Füge die Integration unter Einstellungen → Geräte & Dienste hinzu.",read_only:"Nur Administratoren können Zeitpläne ändern.",presence:{label:"Anwesenheit",auto:"Automatisch",home:"Zuhause",away:"Abwesend",vacation:"Urlaub",detected_home:"Automatisch: jemand ist zu Hause",detected_away:"Automatisch: niemand ist zu Hause",detected_unknown:"Automatisch: Anwesenheit unbekannt, Zuhause-Zeitplan aktiv",forced:"Manuell eingestellt; automatisches Umschalten ist pausiert"},vacation:{label:"Urlaub",auto:"Automatisch",on:"An",off:"Aus",detected_on:"Automatisch: heute ist ein Urlaubstag",detected_off:"Automatisch: kein Urlaubstag",detected_unknown:"Automatisch: Urlaub unbekannt, normale Zeitpläne aktiv",no_entity:"Automatisch: keine Urlaubs-Entität unter Konfigurieren eingestellt, Urlaub nur hier von Hand",forced_on:"Urlaubstag, manuell eingestellt",forced_off:"Kein Urlaubstag, manuell eingestellt"},overview:{add:"Thermostat hinzufügen",empty_title:"Noch keine Zeitpläne",empty_text:"Füge ein Thermostat hinzu, um ihm einen Wochenzeitplan für Zuhause und Abwesend zu geben.",no_thermostats:"Alle Thermostate haben bereits einen Zeitplan.",choose:"Thermostat auswählen",now:"Jetzt",no_area:"Kein Raum",reorder:"Sortieren",reorder_text:"Ziehe die Räume am Griff oder nutze die Pfeile, um die Reihenfolge zu ändern.",drag:"Zum Sortieren ziehen",move_up:"Nach oben",move_down:"Nach unten"},status:{until:"{temperature} bis {time}",off_until:"Aus bis {time}",constant:"{temperature} die ganze Woche",constant_off:"Die ganze Woche aus",disabled:"Zeitplan ist aus",pending:"Warte auf das Thermostat",error:"Thermostat konnte nicht aktualisiert werden: {error}"},room:{back:"Zurück",enabled:"Intelligenter Zeitplan",add_block:"Zeitblock hinzufügen",copy_day:"Zeitplan kopieren",paste_day:"Zeitplan einfügen",copied:"Zeitplan kopiert. Füge ihn bei einem anderen Tag ein.",copy_rooms:"Zeitplan in andere Räume kopieren",remove:"Zeitplan entfernen",remove_text:"Planung für {name} beenden und alle Zeitpläne löschen?",off:"Aus",overridden:"Manuell geändert",overridden_actual:"Thermostat: {actual}, Zeitplan: {scheduled}.",overridden_until:"Ab {time} gilt wieder der Zeitplan.",overridden_hold:"Gilt, bis sich der Zeitplan ändert.",overridden_restore:"Gilt, bis du den Zeitplan fortsetzt.",presence_home:"Nutzt immer den Zuhause-Zeitplan, eingestellt in den Raumeinstellungen.",presence_away:"Nutzt immer den Abwesend-Zeitplan, eingestellt in den Raumeinstellungen.",presence_from:"Zuhause oder abwesend laut {name}.",resume:"Zeitplan fortsetzen",vacation_none:"Noch kein Urlaubs-Zeitplan. An Urlaubstagen nutzt dieser Raum seinen Zuhause-Zeitplan. Ein neuer Urlaubs-Zeitplan startet als Kopie davon.",vacation_none_over:"Noch kein Urlaubs-Zeitplan. Solange Urlaub aktiv ist, nutzt dieser Raum seinen Abwesend-Zeitplan. Ein neuer Urlaubs-Zeitplan startet als Kopie davon.",vacation_create:"Urlaubs-Zeitplan anlegen",vacation_remove:"Urlaubs-Zeitplan entfernen",vacation_remove_text:"Urlaubs-Zeitplan von {name} löschen? An Urlaubstagen gilt dann wieder der Zuhause-Zeitplan.",vacation_remove_text_over:"Urlaubs-Zeitplan von {name} löschen? Solange Urlaub aktiv ist, gilt dann der Abwesend-Zeitplan.",schedule_mode:"Zeitplanmodus",every_day:"Jeden Tag",by_day:"Pro Tag",every_day_title:"Einen Zeitplan für jeden Tag?",every_day_text:"Der Zeitplan von {day} ersetzt die Zeitpläne aller anderen Wochentage. Das kann nicht rückgängig gemacht werden.",every_day_confirm:"Ersetzen"},block:{edit:"Zeitblock bearbeiten",add:"Zeitblock hinzufügen",start:"Beginn",end:"Ende",heating:"Heizung",off:"Aus",frost:"Frostschutz",delete:"Zeitblock löschen",lower:"Temperatur senken",raise:"Temperatur erhöhen",overlap:"Überlappende Zeitblöcke werden gekürzt oder ersetzt.",invalid:"Das Ende muss mindestens 15 Minuten nach dem Beginn liegen."},settings:{title:"Raumeinstellungen",presence:"Anwesenheit",house:"Wie das Haus",presence_text:"„Wie das Haus“ folgt der Anwesenheit auf der Übersicht. Zuhause oder Abwesend nutzt für diesen Raum immer diesen Zeitplan.",presence_entity:"Anwesenheitsentität",presence_entity_house:"Wie das Haus: {name}",presence_entity_text:"Entscheidet für diesen Raum zwischen Zuhause und Abwesend, solange das Haus auf Automatisch steht, z. B. die Person, deren Büro das ist.",choose_presence:"Anwesenheitsentität auswählen",no_presence:"Es gibt keine Personen, Zonen oder Anwesenheitssensoren.",manual:"Manuelle Änderungen",manual_text:"Wie lange eine Änderung am Thermostat gilt, bevor der Zeitplan wieder übernimmt.",manual_next_block:"Bis zum nächsten Zeitblock",manual_timer:"Für eine bestimmte Zeit",manual_hold:"Bis ich den Zeitplan fortsetze",duration:"Dauer",sensor:"Raumtemperatur",sensor_source:"Gemessen von",sensor_thermostat:"Dem Thermostat",sensor_text:"Wird in der Übersicht angezeigt. Das Thermostat heizt weiterhin nach seinem eigenen Sensor.",choose_sensor:"Temperatursensor auswählen",no_sensors:"Es gibt keine Temperatursensoren.",change:"Ändern",reset:"Zurücksetzen"},copy:{title:"Zeitplan kopieren",text:"Ersetzt die Zeitpläne der ausgewählten Räume durch die von {name}.",nothing:"Es gibt keine anderen Thermostate."},common:{cancel:"Abbrechen",save:"Speichern",add:"Hinzufügen",copy:"Kopieren",remove:"Entfernen",close:"Schließen",done:"Fertig",search:"Suchen",no_matches:"Nichts gefunden."},error:{save:"Speichern fehlgeschlagen: {error}",resume:"Zeitplan konnte nicht fortgesetzt werden: {error}"}},nl:{title:"Smart Heating Schedule",loading:"Laden…",not_loaded:"Smart Heating Schedule is niet ingesteld. Voeg de integratie toe via Instellingen → Apparaten & diensten.",read_only:"Alleen beheerders kunnen schema's wijzigen.",presence:{label:"Aanwezigheid",auto:"Automatisch",home:"Thuis",away:"Afwezig",vacation:"Vakantie",detected_home:"Automatisch: er is iemand thuis",detected_away:"Automatisch: niemand thuis",detected_unknown:"Automatisch: aanwezigheid onbekend, thuis-schema actief",forced:"Handmatig ingesteld; automatisch wisselen staat uit"},vacation:{label:"Vakantie",auto:"Automatisch",on:"Aan",off:"Uit",detected_on:"Automatisch: vandaag is een vakantiedag",detected_off:"Automatisch: geen vakantiedag",detected_unknown:"Automatisch: vakantie onbekend, normale schema's actief",no_entity:"Automatisch: geen vakantie-entiteit ingesteld onder Configureren, vakantie alleen hier met de hand",forced_on:"Vakantiedag, handmatig ingesteld",forced_off:"Geen vakantiedag, handmatig ingesteld"},overview:{add:"Thermostaat toevoegen",empty_title:"Nog geen schema's",empty_text:"Voeg een thermostaat toe om een wekelijks thuis- en afwezig-schema te maken.",no_thermostats:"Alle thermostaten hebben al een schema.",choose:"Kies een thermostaat",now:"Nu",no_area:"Geen ruimte",reorder:"Volgorde wijzigen",reorder_text:"Sleep de ruimtes aan hun greep of gebruik de pijlen om de volgorde te wijzigen.",drag:"Slepen om te verplaatsen",move_up:"Omhoog",move_down:"Omlaag"},status:{until:"{temperature} tot {time}",off_until:"Uit tot {time}",constant:"{temperature} de hele week",constant_off:"De hele week uit",disabled:"Schema staat uit",pending:"Wachten op de thermostaat",error:"Thermostaat bijwerken mislukt: {error}"},room:{back:"Terug",enabled:"Slim schema",add_block:"Tijdsblok toevoegen",copy_day:"Kopieer schema",paste_day:"Plak schema",copied:"Schema gekopieerd. Plak het bij een andere dag.",copy_rooms:"Schema kopiëren naar andere kamers",remove:"Schema verwijderen",remove_text:"Stoppen met plannen voor {name} en alle schema's verwijderen?",off:"Uit",overridden:"Handmatig aangepast",overridden_actual:"Thermostaat: {actual}, schema: {scheduled}.",overridden_until:"Om {time} neemt het schema het weer over.",overridden_hold:"Blijft staan tot het schema verandert.",overridden_restore:"Blijft staan tot je het schema hervat.",presence_home:"Gebruikt altijd het thuisschema, ingesteld in de ruimte-instellingen.",presence_away:"Gebruikt altijd het afwezigschema, ingesteld in de ruimte-instellingen.",presence_from:"Thuis of afwezig volgens {name}.",resume:"Schema hervatten",vacation_none:"Nog geen vakantieschema. Op vakantiedagen gebruikt deze kamer het thuis-schema. Een nieuw vakantieschema begint als kopie daarvan.",vacation_none_over:"Nog geen vakantieschema. Zolang vakantie actief is, gebruikt deze kamer het afwezig-schema. Een nieuw vakantieschema begint als kopie daarvan.",vacation_create:"Vakantieschema maken",vacation_remove:"Vakantieschema verwijderen",vacation_remove_text:"Het vakantieschema van {name} verwijderen? Op vakantiedagen geldt dan weer het thuis-schema.",vacation_remove_text_over:"Het vakantieschema van {name} verwijderen? Zolang vakantie actief is, geldt dan het afwezig-schema.",schedule_mode:"Schemamodus",every_day:"Elke dag",by_day:"Per dag",every_day_title:"Eén schema voor elke dag gebruiken?",every_day_text:"Het schema van {day} vervangt de schema's van alle andere dagen van de week. Dit kan niet ongedaan worden gemaakt.",every_day_confirm:"Vervangen"},block:{edit:"Tijdsblok bewerken",add:"Tijdsblok toevoegen",start:"Begin",end:"Einde",heating:"Verwarming",off:"Uit",frost:"Vorstbeveiliging",delete:"Tijdsblok verwijderen",lower:"Temperatuur lager",raise:"Temperatuur hoger",overlap:"Overlappende tijdsblokken worden ingekort of vervangen.",invalid:"Het einde moet minstens 15 minuten na het begin liggen."},settings:{title:"Ruimte-instellingen",presence:"Aanwezigheid",house:"Zoals het huis",presence_text:"Zoals het huis volgt de aanwezigheid op het overzicht. Thuis of Afwezig gebruikt voor deze ruimte altijd dat schema.",presence_entity:"Aanwezigheidsentiteit",presence_entity_house:"Hetzelfde als het huis: {name}",presence_entity_text:"Bepaalt thuis of afwezig voor deze ruimte zolang het huis op Automatisch staat, bijvoorbeeld de persoon van wie dit kantoor is.",choose_presence:"Kies een aanwezigheidsentiteit",no_presence:"Er zijn geen personen, zones of aanwezigheidssensoren.",manual:"Handmatige aanpassingen",manual_text:"Hoe lang een aanpassing op de thermostaat blijft staan voordat het schema het weer overneemt.",manual_next_block:"Tot het volgende tijdsblok",manual_timer:"Voor een vaste tijd",manual_hold:"Tot ik het schema hervat",duration:"Duur",sensor:"Ruimtetemperatuur",sensor_source:"Gemeten door",sensor_thermostat:"De thermostaat",sensor_text:"Wordt op het overzicht getoond. De thermostaat blijft verwarmen op basis van zijn eigen sensor.",choose_sensor:"Kies een temperatuursensor",no_sensors:"Er zijn geen temperatuursensoren.",change:"Wijzigen",reset:"Herstellen"},copy:{title:"Schema kopiëren",text:"Vervangt de schema's van de gekozen kamers door die van {name}.",nothing:"Er zijn geen andere thermostaten."},common:{cancel:"Annuleren",save:"Opslaan",add:"Toevoegen",copy:"Kopiëren",remove:"Verwijderen",close:"Sluiten",done:"Klaar",search:"Zoeken",no_matches:"Niets gevonden."},error:{save:"Opslaan mislukt: {error}",resume:"Schema hervatten mislukt: {error}"}},fr:{title:"Smart Heating Schedule",loading:"Chargement…",not_loaded:"Smart Heating Schedule n'est pas configuré. Ajoutez l'intégration dans Paramètres → Appareils et services.",read_only:"Seuls les administrateurs peuvent modifier les programmes.",presence:{label:"Présence",auto:"Auto",home:"Maison",away:"Absent",vacation:"Vacances",detected_home:"Auto : quelqu'un est à la maison",detected_away:"Auto : personne à la maison",detected_unknown:"Auto : présence inconnue, programme Maison utilisé",forced:"Réglé manuellement ; le basculement automatique est en pause"},vacation:{label:"Vacances",auto:"Auto",on:"Activé",off:"Désactivé",detected_on:"Auto : aujourd'hui est un jour de vacances",detected_off:"Auto : pas de jour de vacances",detected_unknown:"Auto : vacances inconnues, programmes normaux utilisés",no_entity:"Auto : aucune entité de vacances réglée dans Configurer, vacances activées seulement ici à la main",forced_on:"Jour de vacances, réglé manuellement",forced_off:"Pas de jour de vacances, réglé manuellement"},overview:{add:"Ajouter un thermostat",empty_title:"Aucun programme",empty_text:"Ajoutez un thermostat pour lui donner un programme hebdomadaire Maison et Absent.",no_thermostats:"Tous les thermostats ont déjà un programme.",choose:"Choisir un thermostat",now:"Maintenant",no_area:"Aucune pièce",reorder:"Réorganiser",reorder_text:"Faites glisser les pièces par leur poignée ou utilisez les flèches pour changer l'ordre.",drag:"Faire glisser pour réorganiser",move_up:"Monter",move_down:"Descendre"},status:{until:"{temperature} jusqu'à {time}",off_until:"Éteint jusqu'à {time}",constant:"{temperature} toute la semaine",constant_off:"Éteint toute la semaine",disabled:"Le programme est désactivé",pending:"En attente du thermostat",error:"Impossible de mettre à jour le thermostat : {error}"},room:{back:"Retour",enabled:"Programme intelligent",add_block:"Ajouter une plage horaire",copy_day:"Copier le programme",paste_day:"Coller le programme",copied:"Programme copié. Collez-le sur un autre jour.",copy_rooms:"Copier le programme vers d'autres pièces",remove:"Supprimer le programme",remove_text:"Arrêter la programmation de {name} et supprimer tous ses programmes ?",off:"Éteint",overridden:"Modifié manuellement",overridden_actual:"Thermostat : {actual}, programme : {scheduled}.",overridden_until:"Le programme reprend à {time}.",overridden_hold:"Reste actif jusqu'au prochain changement du programme.",overridden_restore:"Reste actif jusqu'à ce que vous repreniez le programme.",presence_home:"Utilise toujours le programme Maison, défini dans les réglages de la pièce.",presence_away:"Utilise toujours le programme Absent, défini dans les réglages de la pièce.",presence_from:"Maison ou absent selon {name}.",resume:"Reprendre le programme",vacation_none:"Pas encore de programme Vacances. Les jours de vacances, cette pièce utilise son programme Maison. Un nouveau programme Vacances démarre comme copie de celui-ci.",vacation_none_over:"Pas encore de programme Vacances. Tant que les vacances sont actives, cette pièce utilise son programme Absent. Un nouveau programme Vacances démarre comme copie de celui-ci.",vacation_create:"Créer un programme Vacances",vacation_remove:"Supprimer le programme Vacances",vacation_remove_text:"Supprimer le programme Vacances de {name} ? Les jours de vacances, le programme Maison s'applique de nouveau.",vacation_remove_text_over:"Supprimer le programme Vacances de {name} ? Tant que les vacances sont actives, le programme Absent s'applique alors.",schedule_mode:"Mode de programme",every_day:"Tous les jours",by_day:"Par jour",every_day_title:"Utiliser un programme pour tous les jours ?",every_day_text:"Le programme du {day} remplacera les programmes de tous les autres jours de la semaine. Cette action est irréversible.",every_day_confirm:"Remplacer"},block:{edit:"Modifier la plage horaire",add:"Ajouter une plage horaire",start:"Début",end:"Fin",heating:"Chauffage",off:"Éteint",frost:"Hors-gel",delete:"Supprimer la plage horaire",lower:"Baisser la température",raise:"Augmenter la température",overlap:"Les plages qui se chevauchent sont raccourcies ou remplacées.",invalid:"La fin doit être au moins 15 minutes après le début."},settings:{title:"Réglages de la pièce",presence:"Présence",house:"Comme la maison",presence_text:"Comme la maison suit la présence de la vue d'ensemble. Maison ou Absent utilise toujours ce programme pour cette pièce.",presence_entity:"Entité de présence",presence_entity_house:"Comme la maison : {name}",presence_entity_text:"Décide entre maison et absent pour cette pièce tant que la maison est en Auto, par exemple la personne dont c'est le bureau.",choose_presence:"Choisir une entité de présence",no_presence:"Il n'y a ni personnes, ni zones, ni capteurs de présence.",manual:"Modifications manuelles",manual_text:"Durée d'une modification faite sur le thermostat avant que le programme ne reprenne.",manual_next_block:"Jusqu'à la prochaine plage horaire",manual_timer:"Pendant une durée définie",manual_hold:"Jusqu'à ce que je reprenne le programme",duration:"Durée",sensor:"Température de la pièce",sensor_source:"Mesurée par",sensor_thermostat:"Le thermostat",sensor_text:"Affichée dans la vue d'ensemble. Le thermostat chauffe toujours selon son propre capteur.",choose_sensor:"Choisir un capteur de température",no_sensors:"Il n'y a aucun capteur de température.",change:"Modifier",reset:"Réinitialiser"},copy:{title:"Copier le programme",text:"Remplace les programmes des pièces choisies par ceux de {name}.",nothing:"Il n'y a pas d'autres thermostats."},common:{cancel:"Annuler",save:"Enregistrer",add:"Ajouter",copy:"Copier",remove:"Supprimer",close:"Fermer",done:"Terminé",search:"Rechercher",no_matches:"Aucun résultat."},error:{save:"Échec de l'enregistrement : {error}",resume:"Impossible de reprendre le programme : {error}"}},es:{title:"Smart Heating Schedule",loading:"Cargando…",not_loaded:"Smart Heating Schedule no está configurado. Añade la integración en Ajustes → Dispositivos y servicios.",read_only:"Solo los administradores pueden cambiar los horarios.",presence:{label:"Presencia",auto:"Auto",home:"En casa",away:"Fuera",vacation:"Vacaciones",detected_home:"Auto: hay alguien en casa",detected_away:"Auto: no hay nadie en casa",detected_unknown:"Auto: presencia desconocida, se usa el horario En casa",forced:"Ajustado manualmente; el cambio automático está en pausa"},vacation:{label:"Vacaciones",auto:"Auto",on:"Activado",off:"Desactivado",detected_on:"Auto: hoy es un día de vacaciones",detected_off:"Auto: no es día de vacaciones",detected_unknown:"Auto: vacaciones desconocidas, se usan los horarios normales",no_entity:"Auto: no hay ninguna entidad de vacaciones en Configurar, las vacaciones solo se activan aquí a mano",forced_on:"Día de vacaciones, ajustado manualmente",forced_off:"No es día de vacaciones, ajustado manualmente"},overview:{add:"Añadir termostato",empty_title:"Aún no hay horarios",empty_text:"Añade un termostato para darle un horario semanal En casa y Fuera.",no_thermostats:"Todos los termostatos ya tienen un horario.",choose:"Elige un termostato",now:"Ahora",no_area:"Sin habitación",reorder:"Reordenar",reorder_text:"Arrastra las habitaciones por su asa o usa las flechas para cambiar el orden.",drag:"Arrastra para reordenar",move_up:"Subir",move_down:"Bajar"},status:{until:"{temperature} hasta las {time}",off_until:"Apagado hasta las {time}",constant:"{temperature} toda la semana",constant_off:"Apagado toda la semana",disabled:"El horario está desactivado",pending:"Esperando al termostato",error:"No se pudo actualizar el termostato: {error}"},room:{back:"Atrás",enabled:"Horario inteligente",add_block:"Añadir franja horaria",copy_day:"Copiar horario",paste_day:"Pegar horario",copied:"Horario copiado. Pégalo en otro día.",copy_rooms:"Copiar horario a otras habitaciones",remove:"Eliminar horario",remove_text:"¿Dejar de programar {name} y eliminar todos sus horarios?",off:"Apagado",overridden:"Cambiado manualmente",overridden_actual:"Termostato: {actual}, horario: {scheduled}.",overridden_until:"El horario vuelve a aplicarse a las {time}.",overridden_hold:"Se mantiene hasta que cambie el horario.",overridden_restore:"Se mantiene hasta que reanudes el horario.",presence_home:"Usa siempre el horario en casa, según los ajustes de la habitación.",presence_away:"Usa siempre el horario fuera, según los ajustes de la habitación.",presence_from:"En casa o fuera según {name}.",resume:"Reanudar horario",vacation_none:"Aún no hay horario Vacaciones. En días de vacaciones esta habitación usa su horario En casa. Un horario Vacaciones nuevo empieza como copia de este.",vacation_none_over:"Aún no hay horario Vacaciones. Mientras las vacaciones estén activas, esta habitación usa su horario Fuera. Un horario Vacaciones nuevo empieza como copia de este.",vacation_create:"Crear horario Vacaciones",vacation_remove:"Eliminar horario Vacaciones",vacation_remove_text:"¿Eliminar el horario Vacaciones de {name}? En días de vacaciones volverá a usar su horario En casa.",vacation_remove_text_over:"¿Eliminar el horario Vacaciones de {name}? Mientras las vacaciones estén activas, usará su horario Fuera.",schedule_mode:"Modo de horario",every_day:"Todos los días",by_day:"Por días",every_day_title:"¿Usar un horario para todos los días?",every_day_text:"El horario del {day} reemplazará los horarios de todos los demás días de la semana. No se puede deshacer.",every_day_confirm:"Reemplazar"},block:{edit:"Editar franja horaria",add:"Añadir franja horaria",start:"Inicio",end:"Fin",heating:"Calefacción",off:"Apagado",frost:"Protección antiheladas",delete:"Eliminar franja horaria",lower:"Bajar temperatura",raise:"Subir temperatura",overlap:"Las franjas que se solapan se acortan o se sustituyen.",invalid:"El fin debe ser al menos 15 minutos después del inicio."},settings:{title:"Ajustes de la habitación",presence:"Presencia",house:"Como la casa",presence_text:"Como la casa sigue el control de presencia de la vista general. En casa o Fuera usan siempre ese horario para esta habitación.",presence_entity:"Entidad de presencia",presence_entity_house:"La misma que la casa: {name}",presence_entity_text:"Decide entre en casa y fuera para esta habitación mientras la casa está en Auto, p. ej. la persona que usa este despacho.",choose_presence:"Elige una entidad de presencia",no_presence:"No hay personas, zonas ni sensores de presencia.",manual:"Cambios manuales",manual_text:"Cuánto dura un cambio hecho en el termostato antes de que el horario vuelva a aplicarse.",manual_next_block:"Hasta la siguiente franja horaria",manual_timer:"Durante un tiempo",manual_hold:"Hasta que reanude el horario",duration:"Duración",sensor:"Temperatura de la habitación",sensor_source:"Medida por",sensor_thermostat:"El termostato",sensor_text:"Se muestra en la vista general. El termostato sigue calentando según su propio sensor.",choose_sensor:"Elige un sensor de temperatura",no_sensors:"No hay sensores de temperatura.",change:"Cambiar",reset:"Restablecer"},copy:{title:"Copiar horario",text:"Sustituye los horarios de las habitaciones elegidas por los de {name}.",nothing:"No hay otros termostatos."},common:{cancel:"Cancelar",save:"Guardar",add:"Añadir",copy:"Copiar",remove:"Eliminar",close:"Cerrar",done:"Listo",search:"Buscar",no_matches:"No se encontró nada."},error:{save:"No se pudo guardar: {error}",resume:"No se pudo reanudar el horario: {error}"}},it:{title:"Smart Heating Schedule",loading:"Caricamento…",not_loaded:"Smart Heating Schedule non è configurato. Aggiungi l'integrazione in Impostazioni → Dispositivi e servizi.",read_only:"Solo gli amministratori possono modificare le programmazioni.",presence:{label:"Presenza",auto:"Auto",home:"A casa",away:"Fuori casa",vacation:"Vacanza",detected_home:"Auto: c'è qualcuno in casa",detected_away:"Auto: non c'è nessuno in casa",detected_unknown:"Auto: presenza sconosciuta, si usa la programmazione A casa",forced:"Impostato manualmente; il cambio automatico è in pausa"},vacation:{label:"Vacanza",auto:"Auto",on:"Attiva",off:"Disattiva",detected_on:"Auto: oggi è un giorno di vacanza",detected_off:"Auto: nessun giorno di vacanza",detected_unknown:"Auto: vacanza sconosciuta, si usano le programmazioni normali",no_entity:"Auto: nessuna entità vacanza impostata in Configura, la vacanza si attiva solo qui a mano",forced_on:"Giorno di vacanza, impostato manualmente",forced_off:"Nessun giorno di vacanza, impostato manualmente"},overview:{add:"Aggiungi termostato",empty_title:"Ancora nessuna programmazione",empty_text:"Aggiungi un termostato per assegnargli una programmazione settimanale A casa e Fuori casa.",no_thermostats:"Tutti i termostati hanno già una programmazione.",choose:"Scegli un termostato",now:"Ora",no_area:"Nessuna stanza",reorder:"Riordina",reorder_text:"Trascina le stanze dalla maniglia o usa le frecce per cambiare l'ordine.",drag:"Trascina per riordinare",move_up:"Sposta su",move_down:"Sposta giù"},status:{until:"{temperature} fino alle {time}",off_until:"Spento fino alle {time}",constant:"{temperature} tutta la settimana",constant_off:"Spento tutta la settimana",disabled:"La programmazione è disattivata",pending:"In attesa del termostato",error:"Impossibile aggiornare il termostato: {error}"},room:{back:"Indietro",enabled:"Programmazione intelligente",add_block:"Aggiungi fascia oraria",copy_day:"Copia programmazione",paste_day:"Incolla programmazione",copied:"Programmazione copiata. Incollala in un altro giorno.",copy_rooms:"Copia la programmazione in altre stanze",remove:"Rimuovi programmazione",remove_text:"Smettere di programmare {name} ed eliminare tutte le sue programmazioni?",off:"Spento",overridden:"Modificato manualmente",overridden_actual:"Termostato: {actual}, programmazione: {scheduled}.",overridden_until:"La programmazione riprende alle {time}.",overridden_hold:"Resta valido finché la programmazione non cambia.",overridden_restore:"Resta valido finché non riprendi la programmazione.",presence_home:"Usa sempre la programmazione A casa, impostata nelle impostazioni della stanza.",presence_away:"Usa sempre la programmazione Fuori casa, impostata nelle impostazioni della stanza.",presence_from:"A casa o fuori casa secondo {name}.",resume:"Riprendi programmazione",vacation_none:"Nessuna programmazione Vacanza. Nei giorni di vacanza questa stanza usa la programmazione A casa. Una nuova programmazione Vacanza parte come sua copia.",vacation_none_over:"Nessuna programmazione Vacanza. Finché la vacanza è attiva, questa stanza usa la programmazione Fuori casa. Una nuova programmazione Vacanza parte come sua copia.",vacation_create:"Crea programmazione Vacanza",vacation_remove:"Rimuovi programmazione Vacanza",vacation_remove_text:"Eliminare la programmazione Vacanza di {name}? Nei giorni di vacanza tornerà a usare la programmazione A casa.",vacation_remove_text_over:"Eliminare la programmazione Vacanza di {name}? Finché la vacanza è attiva, userà la programmazione Fuori casa.",schedule_mode:"Modalità programma",every_day:"Tutti i giorni",by_day:"Per giorno",every_day_title:"Usare una programmazione per ogni giorno?",every_day_text:"La programmazione di {day} sostituirà quelle di tutti gli altri giorni della settimana. L'operazione non può essere annullata.",every_day_confirm:"Sostituisci"},block:{edit:"Modifica fascia oraria",add:"Aggiungi fascia oraria",start:"Inizio",end:"Fine",heating:"Riscaldamento",off:"Spento",frost:"Protezione antigelo",delete:"Elimina fascia oraria",lower:"Abbassa temperatura",raise:"Alza temperatura",overlap:"Le fasce sovrapposte vengono accorciate o sostituite.",invalid:"La fine deve essere almeno 15 minuti dopo l'inizio."},settings:{title:"Impostazioni stanza",presence:"Presenza",house:"Come la casa",presence_text:"Come la casa segue il controllo Presenza della panoramica. A casa o Fuori casa usano sempre quella programmazione per questa stanza.",presence_entity:"Entità di presenza",presence_entity_house:"Come la casa: {name}",presence_entity_text:"Decide tra a casa e fuori casa per questa stanza mentre la casa è su Auto, ad es. la persona a cui appartiene questo ufficio.",choose_presence:"Scegli un'entità di presenza",no_presence:"Non ci sono persone, zone o sensori di presenza.",manual:"Modifiche manuali",manual_text:"Quanto dura una modifica fatta sul termostato prima che la programmazione riprenda.",manual_next_block:"Fino alla prossima fascia oraria",manual_timer:"Per un tempo stabilito",manual_hold:"Finché non riprendo la programmazione",duration:"Durata",sensor:"Temperatura della stanza",sensor_source:"Misurata da",sensor_thermostat:"Il termostato",sensor_text:"Mostrata nella panoramica. Il termostato continua a riscaldare in base al proprio sensore.",choose_sensor:"Scegli un sensore di temperatura",no_sensors:"Non ci sono sensori di temperatura.",change:"Cambia",reset:"Ripristina"},copy:{title:"Copia programmazione",text:"Sostituisce le programmazioni delle stanze scelte con quelle di {name}.",nothing:"Non ci sono altri termostati."},common:{cancel:"Annulla",save:"Salva",add:"Aggiungi",copy:"Copia",remove:"Rimuovi",close:"Chiudi",done:"Fatto",search:"Cerca",no_matches:"Nessun risultato."},error:{save:"Salvataggio non riuscito: {error}",resume:"Impossibile riprendere la programmazione: {error}"}},pl:{title:"Smart Heating Schedule",loading:"Ładowanie…",not_loaded:"Smart Heating Schedule nie jest skonfigurowany. Dodaj integrację w Ustawienia → Urządzenia oraz usługi.",read_only:"Tylko administratorzy mogą zmieniać harmonogramy.",presence:{label:"Obecność",auto:"Auto",home:"W domu",away:"Poza domem",vacation:"Urlop",detected_home:"Auto: ktoś jest w domu",detected_away:"Auto: nikogo nie ma w domu",detected_unknown:"Auto: obecność nieznana, używany jest harmonogram W domu",forced:"Ustawione ręcznie; automatyczne przełączanie jest wstrzymane"},vacation:{label:"Urlop",auto:"Auto",on:"Włączony",off:"Wyłączony",detected_on:"Auto: dziś jest dzień urlopu",detected_off:"Auto: to nie jest dzień urlopu",detected_unknown:"Auto: urlop nieznany, używane są zwykłe harmonogramy",no_entity:"Auto: nie ustawiono encji urlopu w Konfiguruj, urlop włącza się tylko tutaj ręcznie",forced_on:"Dzień urlopu, ustawione ręcznie",forced_off:"Bez urlopu, ustawione ręcznie"},overview:{add:"Dodaj termostat",empty_title:"Brak harmonogramów",empty_text:"Dodaj termostat, aby nadać mu tygodniowy harmonogram W domu i Poza domem.",no_thermostats:"Wszystkie termostaty mają już harmonogram.",choose:"Wybierz termostat",now:"Teraz",no_area:"Brak pomieszczenia",reorder:"Zmień kolejność",reorder_text:"Przeciągnij pomieszczenia za uchwyt lub użyj strzałek, aby zmienić kolejność.",drag:"Przeciągnij, aby zmienić kolejność",move_up:"W górę",move_down:"W dół"},status:{until:"{temperature} do {time}",off_until:"Wyłączone do {time}",constant:"{temperature} przez cały tydzień",constant_off:"Wyłączone przez cały tydzień",disabled:"Harmonogram jest wyłączony",pending:"Oczekiwanie na termostat",error:"Nie udało się zaktualizować termostatu: {error}"},room:{back:"Wstecz",enabled:"Inteligentny harmonogram",add_block:"Dodaj przedział czasu",copy_day:"Kopiuj harmonogram",paste_day:"Wklej harmonogram",copied:"Harmonogram skopiowany. Wklej go w innym dniu.",copy_rooms:"Kopiuj harmonogram do innych pomieszczeń",remove:"Usuń harmonogram",remove_text:"Przestać planować dla {name} i usunąć wszystkie harmonogramy?",off:"Wyłączone",overridden:"Zmienione ręcznie",overridden_actual:"Termostat: {actual}, harmonogram: {scheduled}.",overridden_until:"Harmonogram przejmie sterowanie o {time}.",overridden_hold:"Obowiązuje do zmiany w harmonogramie.",overridden_restore:"Obowiązuje, dopóki nie wznowisz harmonogramu.",presence_home:"Zawsze używa harmonogramu W domu, ustawionego w ustawieniach pomieszczenia.",presence_away:"Zawsze używa harmonogramu Poza domem, ustawionego w ustawieniach pomieszczenia.",presence_from:"W domu lub poza domem według {name}.",resume:"Wznów harmonogram",vacation_none:"Brak harmonogramu Urlop. W dni urlopu to pomieszczenie używa harmonogramu W domu. Nowy harmonogram Urlop zaczyna jako jego kopia.",vacation_none_over:"Brak harmonogramu Urlop. Dopóki urlop jest aktywny, to pomieszczenie używa harmonogramu Poza domem. Nowy harmonogram Urlop zaczyna jako jego kopia.",vacation_create:"Utwórz harmonogram Urlop",vacation_remove:"Usuń harmonogram Urlop",vacation_remove_text:"Usunąć harmonogram Urlop dla {name}? W dni urlopu znów będzie używany harmonogram W domu.",vacation_remove_text_over:"Usunąć harmonogram Urlop dla {name}? Dopóki urlop jest aktywny, będzie używany harmonogram Poza domem.",schedule_mode:"Tryb harmonogramu",every_day:"Codziennie",by_day:"Według dni",every_day_title:"Użyć jednego harmonogramu na każdy dzień?",every_day_text:"Harmonogram z dnia „{day}” zastąpi harmonogramy wszystkich pozostałych dni tygodnia. Tej operacji nie można cofnąć.",every_day_confirm:"Zastąp"},block:{edit:"Edytuj przedział czasu",add:"Dodaj przedział czasu",start:"Początek",end:"Koniec",heating:"Ogrzewanie",off:"Wyłączone",frost:"Ochrona przed zamarzaniem",delete:"Usuń przedział czasu",lower:"Obniż temperaturę",raise:"Podnieś temperaturę",overlap:"Nakładające się przedziały są skracane lub zastępowane.",invalid:"Koniec musi być co najmniej 15 minut po początku."},settings:{title:"Ustawienia pomieszczenia",presence:"Obecność",house:"Jak cały dom",presence_text:"Jak cały dom korzysta z ustawienia obecności w przeglądzie. W domu lub Poza domem zawsze używa tego harmonogramu dla tego pomieszczenia.",presence_entity:"Encja obecności",presence_entity_house:"Taka jak dla domu: {name}",presence_entity_text:"Decyduje o W domu lub Poza domem dla tego pomieszczenia, gdy dom jest w trybie Auto, np. osoba, do której należy ten gabinet.",choose_presence:"Wybierz encję obecności",no_presence:"Brak osób, stref lub czujników obecności.",manual:"Zmiany ręczne",manual_text:"Jak długo obowiązuje zmiana na termostacie, zanim harmonogram znów przejmie sterowanie.",manual_next_block:"Do następnego przedziału czasu",manual_timer:"Przez określony czas",manual_hold:"Dopóki nie wznowię harmonogramu",duration:"Czas trwania",sensor:"Temperatura pomieszczenia",sensor_source:"Mierzona przez",sensor_thermostat:"Termostat",sensor_text:"Wyświetlana w przeglądzie. Termostat nadal grzeje według własnego czujnika.",choose_sensor:"Wybierz czujnik temperatury",no_sensors:"Brak czujników temperatury.",change:"Zmień",reset:"Resetuj"},copy:{title:"Kopiuj harmonogram",text:"Zastępuje harmonogramy wybranych pomieszczeń harmonogramami z {name}.",nothing:"Nie ma innych termostatów."},common:{cancel:"Anuluj",save:"Zapisz",add:"Dodaj",copy:"Kopiuj",remove:"Usuń",close:"Zamknij",done:"Gotowe",search:"Szukaj",no_matches:"Nic nie znaleziono."},error:{save:"Nie udało się zapisać: {error}",resume:"Nie udało się wznowić harmonogramu: {error}"}},pt:{title:"Smart Heating Schedule",loading:"Carregando…",not_loaded:"O Smart Heating Schedule não está configurado. Adicione a integração em Configurações → Dispositivos e serviços.",read_only:"Somente administradores podem alterar as programações.",presence:{label:"Presença",auto:"Automático",home:"Em casa",away:"Fora",vacation:"Férias",detected_home:"Automático: há alguém em casa",detected_away:"Automático: não há ninguém em casa",detected_unknown:"Automático: presença desconhecida, usando a programação Em casa",forced:"Definido manualmente; a troca automática está pausada"},vacation:{label:"Férias",auto:"Automático",on:"Ligado",off:"Desligado",detected_on:"Automático: hoje é dia de férias",detected_off:"Automático: não é dia de férias",detected_unknown:"Automático: férias desconhecidas, usando as programações normais",no_entity:"Automático: nenhuma entidade de férias definida em Configurar, as férias só são ativadas aqui manualmente",forced_on:"Dia de férias, definido manualmente",forced_off:"Não é dia de férias, definido manualmente"},overview:{add:"Adicionar termostato",empty_title:"Nenhuma programação ainda",empty_text:"Adicione um termostato para dar a ele uma programação semanal Em casa e Fora.",no_thermostats:"Todos os termostatos já têm uma programação.",choose:"Escolha um termostato",now:"Agora",no_area:"Sem cômodo",reorder:"Reordenar",reorder_text:"Arraste os cômodos pela alça ou use as setas para mudar a ordem.",drag:"Arraste para reordenar",move_up:"Mover para cima",move_down:"Mover para baixo"},status:{until:"{temperature} até {time}",off_until:"Desligado até {time}",constant:"{temperature} a semana toda",constant_off:"Desligado a semana toda",disabled:"A programação está desativada",pending:"Aguardando o termostato",error:"Não foi possível atualizar o termostato: {error}"},room:{back:"Voltar",enabled:"Programação inteligente",add_block:"Adicionar faixa de horário",copy_day:"Copiar programação",paste_day:"Colar programação",copied:"Programação copiada. Cole-a em outro dia.",copy_rooms:"Copiar programação para outros cômodos",remove:"Remover programação",remove_text:"Parar de programar {name} e excluir todas as programações?",off:"Desligado",overridden:"Alterado manualmente",overridden_actual:"Termostato: {actual}, programação: {scheduled}.",overridden_until:"A programação volta a valer às {time}.",overridden_hold:"Mantém-se até a programação mudar.",overridden_restore:"Mantém-se até você retomar a programação.",presence_home:"Usa sempre a programação Em casa, definida nas configurações do cômodo.",presence_away:"Usa sempre a programação Fora, definida nas configurações do cômodo.",presence_from:"Em casa ou fora conforme {name}.",resume:"Retomar programação",vacation_none:"Ainda não há programação Férias. Em dias de férias este cômodo usa a programação Em casa. Uma nova programação Férias começa como cópia dela.",vacation_none_over:"Ainda não há programação Férias. Enquanto as férias estiverem ativas, este cômodo usa a programação Fora. Uma nova programação Férias começa como cópia dela.",vacation_create:"Criar programação Férias",vacation_remove:"Remover programação Férias",vacation_remove_text:"Excluir a programação Férias de {name}? Em dias de férias volta a valer a programação Em casa.",vacation_remove_text_over:"Excluir a programação Férias de {name}? Enquanto as férias estiverem ativas, vale a programação Fora.",schedule_mode:"Modo de horário",every_day:"Todos os dias",by_day:"Por dia",every_day_title:"Usar um horário para todos os dias?",every_day_text:"O horário de {day} substituirá os horários de todos os outros dias da semana. Não é possível desfazer.",every_day_confirm:"Substituir"},block:{edit:"Editar faixa de horário",add:"Adicionar faixa de horário",start:"Início",end:"Fim",heating:"Aquecimento",off:"Desligado",frost:"Proteção contra geada",delete:"Excluir faixa de horário",lower:"Diminuir temperatura",raise:"Aumentar temperatura",overlap:"Faixas sobrepostas são encurtadas ou substituídas.",invalid:"O fim deve ser pelo menos 15 minutos após o início."},settings:{title:"Configurações do cômodo",presence:"Presença",house:"Como a casa",presence_text:"Como a casa segue o controle de presença da visão geral. Em casa ou Fora usa sempre essa programação neste cômodo.",presence_entity:"Entidade de presença",presence_entity_house:"A mesma da casa: {name}",presence_entity_text:"Decide entre em casa e fora para este cômodo enquanto a casa está em Automático, por exemplo a pessoa dona deste escritório.",choose_presence:"Escolha uma entidade de presença",no_presence:"Não há pessoas, zonas nem sensores de presença.",manual:"Alterações manuais",manual_text:"Por quanto tempo uma alteração feita no termostato vale antes de a programação voltar a valer.",manual_next_block:"Até a próxima faixa de horário",manual_timer:"Por um tempo definido",manual_hold:"Até eu retomar a programação",duration:"Duração",sensor:"Temperatura do cômodo",sensor_source:"Medida por",sensor_thermostat:"O termostato",sensor_text:"Exibida na visão geral. O termostato continua aquecendo pelo próprio sensor.",choose_sensor:"Escolha um sensor de temperatura",no_sensors:"Não há sensores de temperatura.",change:"Alterar",reset:"Redefinir"},copy:{title:"Copiar programação",text:"Substitui as programações dos cômodos escolhidos pelas de {name}.",nothing:"Não há outros termostatos."},common:{cancel:"Cancelar",save:"Salvar",add:"Adicionar",copy:"Copiar",remove:"Remover",close:"Fechar",done:"Concluído",search:"Pesquisar",no_matches:"Nada encontrado."},error:{save:"Não foi possível salvar: {error}",resume:"Não foi possível retomar a programação: {error}"}},ru:{title:"Smart Heating Schedule",loading:"Загрузка…",not_loaded:"Smart Heating Schedule не настроен. Добавьте интеграцию в разделе Настройки → Устройства и службы.",read_only:"Изменять расписания могут только администраторы.",presence:{label:"Присутствие",auto:"Авто",home:"Дома",away:"Не дома",vacation:"Отпуск",detected_home:"Авто: кто-то дома",detected_away:"Авто: дома никого нет",detected_unknown:"Авто: присутствие неизвестно, используется расписание «Дома»",forced:"Задано вручную; автоматическое переключение приостановлено"},vacation:{label:"Отпуск",auto:"Авто",on:"Вкл",off:"Выкл",detected_on:"Авто: сегодня день отпуска",detected_off:"Авто: не день отпуска",detected_unknown:"Авто: отпуск неизвестен, используются обычные расписания",no_entity:"Авто: объект отпуска не задан в разделе «Настроить», отпуск включается только здесь вручную",forced_on:"День отпуска, задано вручную",forced_off:"Не день отпуска, задано вручную"},overview:{add:"Добавить термостат",empty_title:"Расписаний пока нет",empty_text:"Добавьте термостат, чтобы задать ему недельное расписание «Дома» и «Не дома».",no_thermostats:"У всех термостатов уже есть расписание.",choose:"Выберите термостат",now:"Сейчас",no_area:"Без помещения",reorder:"Изменить порядок",reorder_text:"Перетащите помещения за маркер или используйте стрелки, чтобы изменить порядок.",drag:"Перетащите, чтобы изменить порядок",move_up:"Выше",move_down:"Ниже"},status:{until:"{temperature} до {time}",off_until:"Выключено до {time}",constant:"{temperature} всю неделю",constant_off:"Выключено всю неделю",disabled:"Расписание выключено",pending:"Ожидание термостата",error:"Не удалось обновить термостат: {error}"},room:{back:"Назад",enabled:"Умное расписание",add_block:"Добавить интервал",copy_day:"Копировать расписание",paste_day:"Вставить расписание",copied:"Расписание скопировано. Вставьте его в другой день.",copy_rooms:"Копировать расписание в другие помещения",remove:"Удалить расписание",remove_text:"Прекратить управление {name} и удалить все его расписания?",off:"Выкл.",overridden:"Изменено вручную",overridden_actual:"Термостат: {actual}, расписание: {scheduled}.",overridden_until:"В {time} снова действует расписание.",overridden_hold:"Действует до изменения расписания.",overridden_restore:"Действует, пока вы не возобновите расписание.",presence_home:"Всегда использует расписание «Дома», задано в настройках помещения.",presence_away:"Всегда использует расписание «Не дома», задано в настройках помещения.",presence_from:"Дома или не дома, определяет {name}.",resume:"Возобновить расписание",vacation_none:"Расписания «Отпуск» ещё нет. В дни отпуска это помещение использует расписание «Дома». Новое расписание «Отпуск» создаётся как его копия.",vacation_none_over:"Расписания «Отпуск» ещё нет. Пока отпуск активен, это помещение использует расписание «Не дома». Новое расписание «Отпуск» создаётся как его копия.",vacation_create:"Создать расписание «Отпуск»",vacation_remove:"Удалить расписание «Отпуск»",vacation_remove_text:"Удалить расписание «Отпуск» для {name}? В дни отпуска снова будет действовать расписание «Дома».",vacation_remove_text_over:"Удалить расписание «Отпуск» для {name}? Пока отпуск активен, будет действовать расписание «Не дома».",schedule_mode:"Режим расписания",every_day:"Каждый день",by_day:"По дням",every_day_title:"Одно расписание на каждый день?",every_day_text:"Расписание дня «{day}» заменит расписания всех остальных дней недели. Это действие нельзя отменить.",every_day_confirm:"Заменить"},block:{edit:"Изменить интервал",add:"Добавить интервал",start:"Начало",end:"Конец",heating:"Отопление",off:"Выкл.",frost:"Защита от замерзания",delete:"Удалить интервал",lower:"Понизить температуру",raise:"Повысить температуру",overlap:"Пересекающиеся интервалы укорачиваются или заменяются.",invalid:"Конец должен быть не менее чем через 15 минут после начала."},settings:{title:"Настройки помещения",presence:"Присутствие",house:"Как весь дом",presence_text:"«Как весь дом» следует режиму присутствия на обзоре. «Дома» или «Не дома» всегда используют это расписание для этого помещения.",presence_entity:"Объект присутствия",presence_entity_house:"Как для дома: {name}",presence_entity_text:"Решает, дома или не дома, для этого помещения, пока дом в режиме «Авто», например человек, чей это кабинет.",choose_presence:"Выберите объект присутствия",no_presence:"Нет людей, зон или датчиков присутствия.",manual:"Ручные изменения",manual_text:"Сколько действует изменение на термостате, прежде чем снова действует расписание.",manual_next_block:"До следующего интервала",manual_timer:"На заданное время",manual_hold:"Пока я не возобновлю расписание",duration:"Длительность",sensor:"Температура в помещении",sensor_source:"Измеряет",sensor_thermostat:"Термостат",sensor_text:"Показывается на обзоре. Термостат по-прежнему греет по своему датчику.",choose_sensor:"Выберите датчик температуры",no_sensors:"Нет датчиков температуры.",change:"Изменить",reset:"Сбросить"},copy:{title:"Копировать расписание",text:"Заменяет расписания выбранных помещений расписаниями {name}.",nothing:"Других термостатов нет."},common:{cancel:"Отмена",save:"Сохранить",add:"Добавить",copy:"Копировать",remove:"Удалить",close:"Закрыть",done:"Готово",search:"Поиск",no_matches:"Ничего не найдено."},error:{save:"Не удалось сохранить: {error}",resume:"Не удалось возобновить расписание: {error}"}},tr:{title:"Smart Heating Schedule",loading:"Yükleniyor…",not_loaded:"Smart Heating Schedule kurulmamış. Entegrasyonu Ayarlar → Cihazlar ve hizmetler bölümünden ekleyin.",read_only:"Programları yalnızca yöneticiler değiştirebilir.",presence:{label:"Ev durumu",auto:"Otomatik",home:"Evde",away:"Dışarıda",vacation:"Tatil",detected_home:"Otomatik: evde biri var",detected_away:"Otomatik: evde kimse yok",detected_unknown:"Otomatik: ev durumu bilinmiyor, Evde programı kullanılıyor",forced:"Elle ayarlandı; otomatik geçiş duraklatıldı"},vacation:{label:"Tatil",auto:"Otomatik",on:"Açık",off:"Kapalı",detected_on:"Otomatik: bugün tatil günü",detected_off:"Otomatik: tatil günü değil",detected_unknown:"Otomatik: tatil bilinmiyor, normal programlar kullanılıyor",no_entity:"Otomatik: Yapılandır altında tatil varlığı ayarlanmadı, tatil yalnızca burada elle açılır",forced_on:"Tatil günü, elle ayarlandı",forced_off:"Tatil günü değil, elle ayarlandı"},overview:{add:"Termostat ekle",empty_title:"Henüz program yok",empty_text:"Haftalık bir Evde ve Dışarıda programı vermek için bir termostat ekleyin.",no_thermostats:"Tüm termostatların zaten bir programı var.",choose:"Bir termostat seçin",now:"Şimdi",no_area:"Oda yok",reorder:"Sırala",reorder_text:"Sırayı değiştirmek için odaları tutamaçlarından sürükleyin veya okları kullanın.",drag:"Sıralamak için sürükleyin",move_up:"Yukarı taşı",move_down:"Aşağı taşı"},status:{until:"{time} saatine kadar {temperature}",off_until:"{time} saatine kadar kapalı",constant:"Tüm hafta {temperature}",constant_off:"Tüm hafta kapalı",disabled:"Program kapalı",pending:"Termostat bekleniyor",error:"Termostat güncellenemedi: {error}"},room:{back:"Geri",enabled:"Akıllı program",add_block:"Zaman dilimi ekle",copy_day:"Programı kopyala",paste_day:"Programı yapıştır",copied:"Program kopyalandı. Başka bir güne yapıştırın.",copy_rooms:"Programı diğer odalara kopyala",remove:"Programı kaldır",remove_text:"{name} için programlama durdurulsun ve tüm programları silinsin mi?",off:"Kapalı",overridden:"Elle değiştirildi",overridden_actual:"Termostat: {actual}, program: {scheduled}.",overridden_until:"Program {time} itibarıyla yeniden devreye girer.",overridden_hold:"Program değişene kadar geçerli.",overridden_restore:"Programa devam edene kadar geçerli.",presence_home:"Oda ayarlarına göre her zaman Evde programını kullanır.",presence_away:"Oda ayarlarına göre her zaman Dışarıda programını kullanır.",presence_from:"Evde mi dışarıda mı, {name} belirler.",resume:"Programa devam et",vacation_none:"Henüz Tatil programı yok. Tatil günlerinde bu oda Evde programını kullanır. Yeni bir Tatil programı onun kopyası olarak başlar.",vacation_none_over:"Henüz Tatil programı yok. Tatil etkin olduğu sürece bu oda Dışarıda programını kullanır. Yeni bir Tatil programı onun kopyası olarak başlar.",vacation_create:"Tatil programı oluştur",vacation_remove:"Tatil programını kaldır",vacation_remove_text:"{name} için Tatil programı silinsin mi? Tatil günlerinde yeniden Evde programı kullanılır.",vacation_remove_text_over:"{name} için Tatil programı silinsin mi? Tatil etkin olduğu sürece Dışarıda programı kullanılır.",schedule_mode:"Program modu",every_day:"Her gün",by_day:"Güne göre",every_day_title:"Her gün için tek bir program kullanılsın mı?",every_day_text:"{day} programı haftanın diğer tüm günlerinin programlarının yerini alacak. Bu işlem geri alınamaz.",every_day_confirm:"Değiştir"},block:{edit:"Zaman dilimini düzenle",add:"Zaman dilimi ekle",start:"Başlangıç",end:"Bitiş",heating:"Isıtma",off:"Kapalı",frost:"Donma koruması",delete:"Zaman dilimini sil",lower:"Sıcaklığı düşür",raise:"Sıcaklığı artır",overlap:"Çakışan zaman dilimleri kısaltılır veya değiştirilir.",invalid:"Bitiş, başlangıçtan en az 15 dakika sonra olmalıdır."},settings:{title:"Oda ayarları",presence:"Ev durumu",house:"Evle aynı",presence_text:"Evle aynı, genel bakıştaki ev durumu ayarını izler. Evde veya Dışarıda bu oda için her zaman o programı kullanır.",presence_entity:"Ev durumu varlığı",presence_entity_house:"Evinkiyle aynı: {name}",presence_entity_text:"Ev Otomatik moddayken bu oda için evde veya dışarıda kararını verir, örneğin bu ofisi kullanan kişi.",choose_presence:"Ev durumu varlığı seçin",no_presence:"Kişi, bölge veya varlık sensörü yok.",manual:"Elle yapılan değişiklikler",manual_text:"Termostatta yapılan bir değişikliğin, program yeniden devreye girmeden önce ne kadar geçerli olduğu.",manual_next_block:"Sonraki zaman dilimine kadar",manual_timer:"Belirli bir süre",manual_hold:"Programa devam edene kadar",duration:"Süre",sensor:"Oda sıcaklığı",sensor_source:"Ölçen",sensor_thermostat:"Termostat",sensor_text:"Genel bakışta gösterilir. Termostat yine kendi sensörüne göre ısıtır.",choose_sensor:"Sıcaklık sensörü seçin",no_sensors:"Sıcaklık sensörü yok.",change:"Değiştir",reset:"Sıfırla"},copy:{title:"Programı kopyala",text:"Seçilen odaların programlarını {name} programlarıyla değiştirir.",nothing:"Başka termostat yok."},common:{cancel:"İptal",save:"Kaydet",add:"Ekle",copy:"Kopyala",remove:"Kaldır",close:"Kapat",done:"Bitti",search:"Ara",no_matches:"Hiçbir şey bulunamadı."},error:{save:"Kaydedilemedi: {error}",resume:"Programa devam edilemedi: {error}"}},"zh-Hans":{title:"Smart Heating Schedule",loading:"加载中…",not_loaded:"Smart Heating Schedule 尚未设置。请在 设置 → 设备与服务 中添加此集成。",read_only:"只有管理员可以更改日程。",presence:{label:"在家状态",auto:"自动",home:"在家",away:"离家",vacation:"度假",detected_home:"自动：有人在家",detected_away:"自动：无人在家",detected_unknown:"自动：在家状态未知，使用在家日程",forced:"已手动设置；自动切换已暂停"},vacation:{label:"度假",auto:"自动",on:"开启",off:"关闭",detected_on:"自动：今天是度假日",detected_off:"自动：不是度假日",detected_unknown:"自动：度假状态未知，使用普通日程",no_entity:"自动：未在“配置”中设置度假实体，只能在此手动切换度假",forced_on:"度假日，已手动设置",forced_off:"非度假日，已手动设置"},overview:{add:"添加温控器",empty_title:"还没有日程",empty_text:"添加温控器，为其设置每周的在家和离家日程。",no_thermostats:"所有温控器都已有日程。",choose:"选择温控器",now:"现在",no_area:"无房间",reorder:"排序",reorder_text:"拖动房间的手柄或使用箭头更改顺序。",drag:"拖动以排序",move_up:"上移",move_down:"下移"},status:{until:"{temperature}，直到 {time}",off_until:"关闭，直到 {time}",constant:"全周 {temperature}",constant_off:"全周关闭",disabled:"日程已关闭",pending:"正在等待温控器",error:"无法更新温控器：{error}"},room:{back:"返回",enabled:"智能日程",add_block:"添加时间段",copy_day:"复制日程",paste_day:"粘贴日程",copied:"日程已复制。可粘贴到其他日期。",copy_rooms:"将日程复制到其他房间",remove:"删除日程",remove_text:"停止为 {name} 安排日程，并删除其所有日程？",off:"关闭",overridden:"已手动更改",overridden_actual:"恒温器：{actual}，日程：{scheduled}。",overridden_until:"{time} 起恢复按日程运行。",overridden_hold:"保持到日程变化为止。",overridden_restore:"保持到你恢复日程为止。",presence_home:"始终使用在家日程（在房间设置中设定）。",presence_away:"始终使用离家日程（在房间设置中设定）。",presence_from:"根据 {name} 判断在家或离家。",resume:"恢复日程",vacation_none:"尚无度假日程。度假日里此房间使用在家日程。新的度假日程会以它的副本开始。",vacation_none_over:"尚无度假日程。度假生效期间此房间使用离家日程。新的度假日程会以它的副本开始。",vacation_create:"创建度假日程",vacation_remove:"删除度假日程",vacation_remove_text:"删除 {name} 的度假日程？度假日里将重新使用在家日程。",vacation_remove_text_over:"删除 {name} 的度假日程？度假生效期间将使用离家日程。",schedule_mode:"日程模式",every_day:"每天",by_day:"按天",every_day_title:"每天使用同一日程？",every_day_text:"{day}的日程将替换本周其他所有日子的日程。此操作无法撤销。",every_day_confirm:"替换"},block:{edit:"编辑时间段",add:"添加时间段",start:"开始",end:"结束",heating:"加热",off:"关闭",frost:"防冻保护",delete:"删除时间段",lower:"降低温度",raise:"提高温度",overlap:"重叠的时间段会被缩短或替换。",invalid:"结束时间必须比开始时间至少晚 15 分钟。"},settings:{title:"房间设置",presence:"在家状态",house:"跟随全屋",presence_text:"跟随全屋时使用概览中的在家状态。选择在家或离家时，此房间始终使用对应日程。",presence_entity:"在家状态实体",presence_entity_house:"与全屋相同：{name}",presence_entity_text:"全屋处于自动时，决定此房间在家还是离家，例如这间办公室的主人。",choose_presence:"选择在家状态实体",no_presence:"没有人员、区域或在家传感器。",manual:"手动更改",manual_text:"在恒温器上的更改持续多久后恢复按日程运行。",manual_next_block:"直到下一个时间段",manual_timer:"持续一段时间",manual_hold:"直到我恢复日程",duration:"时长",sensor:"房间温度",sensor_source:"测量来源",sensor_thermostat:"恒温器",sensor_text:"显示在概览中。恒温器仍按自身传感器加热。",choose_sensor:"选择温度传感器",no_sensors:"没有温度传感器。",change:"更改",reset:"重置"},copy:{title:"复制日程",text:"用 {name} 的日程替换所选房间的日程。",nothing:"没有其他温控器。"},common:{cancel:"取消",save:"保存",add:"添加",copy:"复制",remove:"删除",close:"关闭",done:"完成",search:"搜索",no_matches:"未找到任何内容。"},error:{save:"无法保存：{error}",resume:"无法恢复日程：{error}"}}},we=(e,t)=>{let a=e;for(const e of t.split("."))a=a?.[e];return"string"==typeof a?a:void 0},ze=e=>{const t=ke[e]??ke[e.split("-")[0]];return(e,a)=>{let o=we(t,e)??we($e,e)??e;for(const[e,t]of Object.entries(a??{}))o=o.replace(`{${e}}`,t);return o}},Ae=s`
  :host {
    color: var(--primary-text-color);
  }
  ha-card {
    display: block;
  }
  ha-card:not(:defined) {
    background: var(--ha-card-background, var(--card-background-color, #fff));
    border-radius: var(--ha-card-border-radius, 12px);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
  }
  .text-button {
    background: none;
    border: none;
    border-radius: 8px;
    color: var(--primary-color);
    cursor: pointer;
    font: inherit;
    font-weight: 500;
    padding: 8px 10px;
  }
  .text-button:hover:not([disabled]),
  .text-button:focus-visible {
    background: color-mix(in srgb, var(--primary-color) 10%, transparent);
    outline: none;
  }
  .text-button[disabled] {
    color: var(--disabled-text-color);
    cursor: default;
  }
  .text-button.danger {
    color: var(--error-color);
  }
  .text-button.danger:hover:not([disabled]) {
    background: color-mix(in srgb, var(--error-color) 10%, transparent);
  }
  .filled-button {
    background: var(--primary-color);
    border: none;
    border-radius: 20px;
    color: var(--text-primary-color, #fff);
    cursor: pointer;
    font: inherit;
    font-weight: 500;
    padding: 10px 20px;
  }
  .filled-button[disabled] {
    background: var(--disabled-color, var(--disabled-text-color));
    cursor: default;
  }
  .filled-button.danger {
    background: var(--error-color);
  }
  ha-icon-button.primary {
    color: var(--primary-color);
  }
  .secondary {
    color: var(--secondary-text-color);
  }
  .error {
    color: var(--error-color);
  }
  .switch-fallback {
    accent-color: var(--primary-color);
    height: 20px;
    width: 36px;
  }
  .visually-hidden {
    clip: rect(0 0 0 0);
    height: 1px;
    overflow: hidden;
    position: absolute;
    width: 1px;
  }
`,Ce=(e,t,a,o=!1)=>customElements.get("ha-switch")?W`<ha-switch
        .checked=${e}
        .disabled=${o}
        aria-label=${a}
        @change=${e=>t(e.target.checked)}
      ></ha-switch>`:W`<input
        type="checkbox"
        role="switch"
        class="switch-fallback"
        .checked=${e}
        ?disabled=${o}
        aria-label=${a}
        @change=${e=>t(e.target.checked)}
      />`,Se=s`
  .toolbar {
    align-items: center;
    background: var(--app-header-background-color);
    border-bottom: var(--app-header-border-bottom, none);
    box-sizing: border-box;
    color: var(--app-header-text-color, #fff);
    display: flex;
    font-size: 20px;
    gap: 4px;
    height: var(--header-height, 56px);
    padding: 0 12px;
    position: sticky;
    top: 0;
    z-index: 4;
  }
  .toolbar .title {
    flex: 1;
    margin-inline-start: 12px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .toolbar ha-icon-button {
    color: inherit;
  }
`;var He="M15,18.54C17.13,18.21 19.5,18 22,18V22H5C5,21.35 8.2,19.86 13,18.9V12.4C12.16,12.65 11.45,13.21 11,13.95C10.39,12.93 9.27,12.25 8,12.25C6.73,12.25 5.61,12.93 5,13.95C5.03,10.37 8.5,7.43 13,7.04V7A1,1 0 0,1 14,6A1,1 0 0,1 15,7V7.04C19.5,7.43 22.96,10.37 23,13.95C22.39,12.93 21.27,12.25 20,12.25C18.73,12.25 17.61,12.93 17,13.95C16.55,13.21 15.84,12.65 15,12.39V18.54M7,2A5,5 0 0,1 2,7V2H7Z",Ve="M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z",Ee="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z",je="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z",Me="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z",Le="M14.12,10H19V8.2H15.38L13.38,4.87C13.08,4.37 12.54,4.03 11.92,4.03C11.74,4.03 11.58,4.06 11.42,4.11L6,5.8V11H7.8V7.33L9.91,6.67L6,22H7.8L10.67,13.89L13,17V22H14.8V15.59L12.31,11.05L13.04,8.18M14,3.8C15,3.8 15.8,3 15.8,2C15.8,1 15,0.2 14,0.2C13,0.2 12.2,1 12.2,2C12.2,3 13,3.8 14,3.8Z";let Oe=class extends ne{constructor(){super(...arguments),this.entityId="",this.detail="",this._busy=!1}async _resume(){this._busy=!0;try{await(e=this.hass,t=this.entityId,e.callWS({type:`${ue}/room/resume`,entity_id:t}))}catch(e){ve(this,this.localize("error.resume",{error:e?.message??String(e)}))}finally{this._busy=!1}var e,t}render(){return W`
      <div class="text" role="status">
        <strong
          ><ha-svg-icon .path=${"M21 7C21 5.62 19.88 4.5 18.5 4.5C18.33 4.5 18.16 4.5 18 4.55V4C18 2.62 16.88 1.5 15.5 1.5C15.27 1.5 15.04 1.53 14.83 1.59C14.46 .66 13.56 0 12.5 0C11.27 0 10.25 .89 10.04 2.06C9.87 2 9.69 2 9.5 2C8.12 2 7 3.12 7 4.5V10.39C6.66 10.08 6.24 9.85 5.78 9.73L5 9.5C4.18 9.29 3.31 9.61 2.82 10.35C2.44 10.92 2.42 11.66 2.67 12.3L5.23 18.73C6.5 21.91 9.57 24 13 24C17.42 24 21 20.42 21 16V7M19 16C19 19.31 16.31 22 13 22C10.39 22 8.05 20.41 7.09 18L4.5 11.45L5 11.59C5.5 11.71 5.85 12.05 6 12.5L7 15H9V4.5C9 4.22 9.22 4 9.5 4S10 4.22 10 4.5V12H12V2.5C12 2.22 12.22 2 12.5 2S13 2.22 13 2.5V12H15V4C15 3.72 15.22 3.5 15.5 3.5S16 3.72 16 4V12H18V7C18 6.72 18.22 6.5 18.5 6.5S19 6.72 19 7V16Z"}></ha-svg-icon>${this.localize("room.overridden")}</strong
        >
        ${this.detail?W`<span class="detail">${this.detail}</span>`:""}
      </div>
      <button class="text-button" ?disabled=${this._busy} @click=${this._resume}>
        <ha-svg-icon .path=${"M18,11V12.5C21.19,12.5 23.09,16.05 21.33,18.71L20.24,17.62C21.06,15.96 19.85,14 18,14V15.5L15.75,13.25L18,11M18,22V20.5C14.81,20.5 12.91,16.95 14.67,14.29L15.76,15.38C14.94,17.04 16.15,19 18,19V17.5L20.25,19.75L18,22M19,3H18V1H16V3H8V1H6V3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H14C13.36,20.45 12.86,19.77 12.5,19H5V8H19V10.59C19.71,10.7 20.39,10.94 21,11.31V5A2,2 0 0,0 19,3Z"}></ha-svg-icon>${this.localize("room.resume")}
      </button>
    `}static{this.styles=[Ae,s`
      :host {
        --shs-manual: var(--warning-color, #ff9800);
        align-items: center;
        background: color-mix(in srgb, var(--shs-manual) 14%, transparent);
        border-inline-start: 4px solid var(--shs-manual);
        border-radius: 8px;
        display: flex;
        flex-wrap: wrap;
        gap: 4px 8px;
        justify-content: space-between;
        padding: 8px 12px;
      }
      .text {
        display: flex;
        flex: 1 1 200px;
        flex-direction: column;
        gap: 2px;
      }
      strong {
        align-items: center;
        color: color-mix(in srgb, var(--shs-manual) 70%, var(--primary-text-color));
        display: inline-flex;
        font-size: 14px;
        gap: 6px;
      }
      .detail {
        font-size: 13px;
        line-height: 1.35;
      }
      .text-button {
        align-items: center;
        display: inline-flex;
        gap: 6px;
        margin-inline-end: -10px;
      }
      ha-svg-icon {
        --mdc-icon-size: 18px;
      }
    `]}};e([he({attribute:!1})],Oe.prototype,"hass",void 0),e([he()],Oe.prototype,"entityId",void 0),e([he({attribute:!1})],Oe.prototype,"localize",void 0),e([he()],Oe.prototype,"detail",void 0),e([pe()],Oe.prototype,"_busy",void 0),Oe=e([xe("shs-resume-row")],Oe);const Te="°F",Pe={"°C":{min:5,max:30,step:.5},"°F":{min:41,max:86,step:1}},Ue=e=>Pe[e]??Pe["°C"],De=(e,t)=>{const a=Ue(t),o=e?.attributes??{};return{min:Number(o.min_temp??a.min),max:Number(o.max_temp??a.max),step:Number(o.target_temp_step||a.step)}},Ze=e=>e===Te?68:20,Re=(e,t)=>{const a=Math.round(e/t.step)*t.step;return Math.min(t.max,Math.max(t.min,Number(a.toFixed(2))))},Ne=(e,t,a=Ue(t).step,o=!1,i)=>{const r=((e,t)=>t<1?t<.1?2:1:e===Te?0:1)(t,a);return`${new Intl.NumberFormat(i,{minimumFractionDigits:o?0:r,maximumFractionDigits:r}).format(e)}°`},We=(e,t)=>t===Te?5*(e-32)/9:e,Ie=(e,t,a)=>{if(t.temperature_sensor){const o=e[t.temperature_sensor],i=Number.parseFloat(o?.state??"");return Number.isFinite(i)?((e,t,a)=>t&&t!==a&&["°C",Te].includes(t)?a===Te?9*e/5+32:We(e,t):e)(i,o.attributes.unit_of_measurement,a):null}const o=e[t.entity_id]?.attributes.current_temperature;return"number"==typeof o?o:null},Fe=[[12,[245,222,140]],[16,[248,206,84]],[19,[250,194,43]],[21,[248,168,48]],[23,[244,128,52]],[25,[236,90,50]],[28,[222,56,46]]],Be="#8a9bab",qe=([e,t,a])=>`#${[e,t,a].map(e=>Math.round(e).toString(16).padStart(2,"0")).join("")}`,Ke=(e,t)=>{if(null===e)return`var(--shs-color-off, ${Be})`;const a=We(e,t);return`var(--shs-color-${Math.round(a)}, ${(e=>{if(null===e)return Be;if(e<=Fe[0][0])return qe(Fe[0][1]);for(let t=1;t<Fe.length;t++){const[a,o]=Fe[t];if(e<=a){const[i,r]=Fe[t-1],s=(e-i)/(a-i);return qe(r.map((e,t)=>e+(o[t]-e)*s))}}return qe(Fe[Fe.length-1][1])})(a)})`},Ge=15,Je=1440,Ye=["mon","tue","wed","thu","fri","sat","sun"],Qe=e=>{const[t,a]=e.split(":").map(Number);return 60*t+a},Xe=e=>e.map((t,a)=>({start:Qe(t.start),end:a+1<e.length?Qe(e[a+1].start):Je,temperature:t.temperature})),et=e=>e.filter(e=>e.end>e.start).sort((e,t)=>e.start-t.start).map(e=>{return{start:(t=e.start,`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`),temperature:e.temperature};var t}),tt=(e,t,a,o)=>{const i=[];for(const o of e)o.end<=t||o.start>=a?i.push(o):(o.start<t&&i.push({...o,end:t}),o.end>a&&i.push({...o,start:a}));return i.push({start:t,end:a,temperature:o}),i},at=(e,t)=>e>=0&&t<=Je&&t-e>=Ge&&e%Ge===0&&t%Ge===0,ot=(e,t)=>{if(e.length<=1)return e;const a=Xe(e),o=a[t];return t>0?a[t-1]={...a[t-1],end:o.end}:a[1]={...a[1],start:0},et(a.filter((e,a)=>a!==t))},it=(e,t)=>"vacation"===t?e.vacation??e.home:e[t],rt=(e,t,a)=>({...e,days:{...e.days,[t]:a}}),st=(e,t)=>({...e,days:Object.fromEntries(Ye.map(e=>[e,t.map(e=>({...e}))]))}),nt=e=>{const t=JSON.stringify(e.days[Ye[0]]);return Ye.every(a=>JSON.stringify(e.days[a])===t)},lt=e=>{const t=e.locale.time_format;if("12"===t)return!0;if("24"===t)return!1;const a="system"===t?void 0:e.locale.language;return new Intl.DateTimeFormat(a,{hour:"numeric"}).resolvedOptions().hour12??!1},dt=(e,t,a=!1)=>{if(!t&&a&&e===Je)return"24:00";const o=e%Je,i=Math.floor(o/60),r=String(o%60).padStart(2,"0");if(t){return`${i%12||12}:${r} ${i<12?"AM":"PM"}`}return`${a?i:String(i).padStart(2,"0")}:${r}`},ct={Mon:0,Tue:1,Wed:2,Thu:3,Fri:4,Sat:5,Sun:6},ht=(e,t)=>{let a;try{a=new Intl.DateTimeFormat("en-US",{timeZone:t,weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(e)}catch{return ht(e)}const o=e=>a.find(t=>t.type===e)?.value??"0";return{weekday:ct[o("weekday")]??0,minutes:60*Number(o("hour"))+Number(o("minute"))}},pt=(e,t,a)=>dt(ht(new Date(e),a).minutes,t),ut=new Date(2024,0,1);let mt=class extends ne{constructor(){super(...arguments),this.blocks=[],this.unit="°C",this.step=.5,this.language="en",this.offLabel="Off",this.h12=!1,this.now=null}render(){const e=Xe(this.blocks);return W`
      <div class="bar">
        ${e.map(e=>{const t=null===e.temperature?this.offLabel:Ne(e.temperature,this.unit,this.step,!1,this.language);return W`<div
            class="block ${null===e.temperature?"off":""}"
            style="flex-grow:${e.end-e.start};--block-color:${Ke(e.temperature,this.unit)}"
          >
            <span>${t}</span>
          </div>`})}
        ${null===this.now?F:W`<div class="now" style="left:${this.now/Je*100}%"></div>`}
      </div>
      <div class="ticks" aria-hidden="true">
        ${[0,480,960,Je].map(e=>W`<span>${dt(e,this.h12,!0)}</span>`)}
      </div>
    `}static{this.styles=s`
    :host {
      display: block;
    }
    .bar {
      display: flex;
      gap: 3px;
      height: var(--shs-bar-height, 28px);
      position: relative;
    }
    .block {
      align-items: center;
      container-type: inline-size;
      background: color-mix(
        in srgb,
        var(--block-color) var(--shs-block-mix, 45%),
        var(--ha-card-background, var(--card-background-color, #fff))
      );
      color: color-mix(in srgb, var(--block-color) var(--shs-text-mix, 100%), black);
      display: flex;
      flex-basis: 0;
      font-size: var(--shs-bar-font-size, 14px);
      font-weight: 700;
      min-width: 0;
      overflow: hidden;
      white-space: nowrap;
    }
    .block span {
      overflow: hidden;
      padding: 0 8px;
      text-overflow: clip;
    }
    /* Hide labels that do not fit instead of cutting them off. */
    @container (max-width: 46px) {
      .block span {
        visibility: hidden;
      }
    }
    .block:first-of-type {
      border-radius: 4px 0 0 4px;
    }
    .block:last-of-type {
      border-radius: 0 4px 4px 0;
    }
    .block:only-of-type {
      border-radius: 4px;
    }
    .block.off {
      font-weight: 500;
    }
    .now {
      background: var(--primary-text-color);
      border-radius: 1px;
      bottom: -3px;
      position: absolute;
      top: -3px;
      transform: translateX(-1px);
      width: 2px;
    }
    .ticks {
      color: var(--secondary-text-color);
      display: flex;
      font-size: 13px;
      justify-content: space-between;
      margin-top: 8px;
    }
  `}};e([he({attribute:!1})],mt.prototype,"blocks",void 0),e([he()],mt.prototype,"unit",void 0),e([he({type:Number})],mt.prototype,"step",void 0),e([he()],mt.prototype,"language",void 0),e([he({attribute:!1})],mt.prototype,"offLabel",void 0),e([he({type:Boolean})],mt.prototype,"h12",void 0),e([he({attribute:!1})],mt.prototype,"now",void 0),mt=e([xe("shs-schedule-bar")],mt);let gt=class extends ne{constructor(){super(...arguments),this.options=[],this.value="",this.label="",this.small=!1,this.disabled=!1}_select(e){e===this.value||this.disabled||ge(this,"value-changed",{value:e})}_keydown(e){const t=this.options.findIndex(e=>e.value===this.value),a="ArrowRight"===e.key?1:"ArrowLeft"===e.key?-1:0;if(!a)return;e.preventDefault();const o=this.options[(t+a+this.options.length)%this.options.length];this._select(o.value),this.updateComplete.then(()=>this.renderRoot.querySelector("button[aria-checked=true]")?.focus())}render(){return W`<div class="wrapper" role="radiogroup" aria-label=${this.label} @keydown=${this._keydown}>
      ${this.options.map(e=>{const t=e.value===this.value;return W`<button
          role="radio"
          aria-checked=${t}
          tabindex=${t?0:-1}
          class=${t?"active":""}
          ?disabled=${this.disabled&&!t}
          @click=${()=>this._select(e.value)}
        >
          <span class="inner">
            ${e.icon?W`<ha-svg-icon .path=${e.icon}></ha-svg-icon>`:F}
            <span class="label">${e.label}</span>
          </span>
        </button>`})}
    </div>`}static{this.styles=s`
    :host {
      display: block;
    }
    .wrapper {
      background: var(
        --shs-segment-background,
        color-mix(in srgb, var(--primary-text-color) 10%, var(--card-background-color, #fff))
      );
      border-radius: 999px;
      display: flex;
      padding: 3px;
    }
    button {
      background: none;
      border: none;
      border-radius: 999px;
      color: var(--secondary-text-color);
      container-type: inline-size;
      cursor: pointer;
      display: flex;
      flex: 1;
      font: inherit;
      font-size: 16px;
      font-weight: 500;
      justify-content: center;
      min-width: 0;
      padding: 9px 12px;
      transition: background-color 0.2s, color 0.2s;
    }
    :host([small]) button {
      font-size: 14px;
      padding: 6px 8px;
    }
    .inner {
      align-items: center;
      display: flex;
      gap: 8px;
      justify-content: center;
      max-width: 100%;
      min-width: 0;
    }
    .label {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    /* Too narrow for icon and label side by side (phones, long words in some
       languages): put the icon above the label so the label gets the width. */
    @container (max-width: 120px) {
      .inner {
        flex-direction: column;
        gap: 2px;
        width: 100%;
      }
      .label {
        font-size: 13px;
        max-width: 100%;
      }
    }
    button.active {
      background: var(
        --shs-segment-active-background,
        color-mix(in srgb, var(--primary-text-color) 24%, var(--card-background-color, #fff))
      );
      color: var(--primary-text-color);
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
    button[disabled] {
      cursor: default;
    }
    ha-svg-icon {
      --mdc-icon-size: 20px;
      flex-shrink: 0;
    }
  `}};e([he({attribute:!1})],gt.prototype,"options",void 0),e([he()],gt.prototype,"value",void 0),e([he()],gt.prototype,"label",void 0),e([he({type:Boolean,reflect:!0})],gt.prototype,"small",void 0),e([he({type:Boolean})],gt.prototype,"disabled",void 0),gt=e([xe("shs-segment-control")],gt);let _t=class extends ne{constructor(){super(...arguments),this.heading="",this.open=!1,this._previousFocus=null,this._keydown=e=>{"Escape"===e.key&&this.open&&(e.stopPropagation(),this._close())}}_close(){ge(this,"closed")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keydown)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keydown)}updated(e){e.has("open")&&(this.open?(this._previousFocus=document.activeElement,this.renderRoot.querySelector(".surface")?.focus()):this._previousFocus instanceof HTMLElement&&this._previousFocus.focus())}render(){return this.open?W`
      <div class="scrim" @click=${this._close}></div>
      <div class="surface" role="dialog" aria-modal="true" aria-labelledby="heading" tabindex="-1">
        <h2 id="heading">${this.heading}</h2>
        <div class="content"><slot></slot></div>
        <div class="actions">
          <slot name="secondary"></slot>
          <span class="spacer"></span>
          <slot name="actions"></slot>
        </div>
      </div>
    `:F}static{this.styles=s`
    :host {
      display: contents;
    }
    .scrim {
      background: var(--dialog-scrim-color, rgba(0, 0, 0, 0.4));
      inset: 0;
      position: fixed;
      z-index: 100;
    }
    .surface {
      background: var(--ha-dialog-surface-background, var(--card-background-color, #fff));
      border-radius: var(--ha-dialog-border-radius, 24px);
      box-shadow: var(--ha-dialog-box-shadow, 0 8px 32px rgba(0, 0, 0, 0.3));
      box-sizing: border-box;
      color: var(--primary-text-color);
      display: flex;
      flex-direction: column;
      left: 50%;
      max-height: calc(100% - 32px);
      max-width: 440px;
      outline: none;
      padding: 24px;
      position: fixed;
      top: 50%;
      transform: translate(-50%, -50%);
      width: calc(100% - 32px);
      z-index: 101;
    }
    h2 {
      font-size: 22px;
      font-weight: 400;
      margin: 0 0 16px;
    }
    .content {
      /* Scroll edge to edge, so rows with a hover background that sticks out
         a little (lists) never cause a horizontal scrollbar. */
      margin: 0 -24px;
      overflow-x: hidden;
      overflow-y: auto;
      padding: 0 24px;
    }
    .actions {
      align-items: center;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 24px;
    }
    .spacer {
      flex: 1;
    }
  `}};e([he()],_t.prototype,"heading",void 0),e([he({type:Boolean,reflect:!0})],_t.prototype,"open",void 0),_t=e([xe("shs-dialog")],_t);let vt=class extends ne{constructor(){super(...arguments),this.open=!1,this.heading="",this.description="",this.emptyText="",this.confirmLabel="",this.multiple=!1,this.entityIds=[],this.icon=Me,this._selected=new Set,this._filter=""}willUpdate(e){e.has("open")&&this.open&&(this._selected=new Set,this._filter="")}_matches(e,t){const a=[be(this.hass,e),fe(this.hass,e)??"",e].join(" ").toLocaleLowerCase();return t.every(e=>a.includes(e))}_toggle(e,t){const a=new Set(this._selected);t?a.add(e):a.delete(e),this._selected=a}_pick(e){ge(this,"picked",{entityIds:e})}render(){const e=this.entityIds.length>8,t=this._filter.toLocaleLowerCase().split(/\s+/).filter(Boolean),a=this.entityIds.filter(e=>!t.length||this._matches(e,t)).sort((e,t)=>be(this.hass,e).localeCompare(be(this.hass,t)));return W`<shs-dialog .open=${this.open} .heading=${this.heading} @closed=${()=>ge(this,"closed")}>
      ${this.description?W`<p class="secondary">${this.description}</p>`:F}
      ${e?W`<input
            class="search"
            type="search"
            .value=${this._filter}
            placeholder=${this.localize("common.search")}
            aria-label=${this.localize("common.search")}
            @input=${e=>this._filter=e.target.value}
          />`:F}
      ${a.length?W`<ul>
            ${a.map(e=>{const t=fe(this.hass,e),a=W`<span class="name">${be(this.hass,e)}</span>
                <span class="secondary">${t?`${t} · `:""}${e}</span>`;return W`<li>
                ${this.multiple?W`<label class="item">
                      <input
                        type="checkbox"
                        .checked=${this._selected.has(e)}
                        @change=${t=>this._toggle(e,t.target.checked)}
                      />
                      <span class="text">${a}</span>
                    </label>`:W`<button class="item" @click=${()=>this._pick([e])}>
                      <ha-svg-icon
                        class=${this.icon===Me?"thermostat":""}
                        .path=${this.icon}
                      ></ha-svg-icon>
                      <span class="text">${a}</span>
                    </button>`}
              </li>`})}
          </ul>`:W`<p class="secondary">${e?this.localize("common.no_matches"):this.emptyText}</p>`}
      <button slot="actions" class="text-button" @click=${()=>ge(this,"closed")}>
        ${this.localize("common.cancel")}
      </button>
      ${this.multiple?W`<button
            slot="actions"
            class="filled-button"
            ?disabled=${!this._selected.size}
            @click=${()=>this._pick([...this._selected])}
          >
            ${this.confirmLabel}
          </button>`:F}
    </shs-dialog>`}static{this.styles=[Ae,s`
      p {
        margin: 0 0 12px;
      }
      .search {
        background: none;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 8px;
        box-sizing: border-box;
        color: inherit;
        font: inherit;
        margin-bottom: 8px;
        padding: 10px 12px;
        width: 100%;
      }
      .search:focus {
        border-color: var(--primary-color);
        outline: none;
      }
      ul {
        list-style: none;
        margin: 0 -8px;
        padding: 0;
      }
      .item {
        align-items: center;
        background: none;
        border: none;
        border-radius: 8px;
        box-sizing: border-box;
        color: inherit;
        cursor: pointer;
        display: flex;
        font: inherit;
        gap: 16px;
        padding: 10px 8px;
        text-align: start;
        width: 100%;
      }
      .item:hover,
      .item:focus-visible {
        background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
        outline: none;
      }
      input {
        accent-color: var(--primary-color);
        height: 18px;
        width: 18px;
      }
      ha-svg-icon {
        color: var(--state-icon-color);
        flex-shrink: 0;
      }
      ha-svg-icon.thermostat {
        color: var(--state-climate-heat-color, var(--state-icon-color));
      }
      .text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .text .secondary {
        font-size: 13px;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    `]}};e([he({attribute:!1})],vt.prototype,"hass",void 0),e([he({type:Boolean})],vt.prototype,"open",void 0),e([he()],vt.prototype,"heading",void 0),e([he()],vt.prototype,"description",void 0),e([he()],vt.prototype,"emptyText",void 0),e([he()],vt.prototype,"confirmLabel",void 0),e([he({type:Boolean})],vt.prototype,"multiple",void 0),e([he({attribute:!1})],vt.prototype,"entityIds",void 0),e([he({attribute:!1})],vt.prototype,"icon",void 0),e([he({attribute:!1})],vt.prototype,"localize",void 0),e([pe()],vt.prototype,"_selected",void 0),e([pe()],vt.prototype,"_filter",void 0),vt=e([xe("shs-entity-picker-dialog")],vt);const yt=(e,t,a)=>{const{status:o}=e;if(!e.enabled)return{text:t("status.disabled"),error:!1};if(o.last_error)return{text:t("status.error",{error:o.last_error}),error:!0};if(o.pending)return{text:t("status.pending"),error:!1};const i=null===o.temperature?null:Ne(o.temperature,a.unit,a.step,!1,a.language);if(!o.end)return null===i?{text:t("status.constant_off"),error:!1}:{text:t("status.constant",{temperature:i}),error:!1};const r=pt(o.end,a.h12,a.timeZone);return null===i?{text:t("status.off_until",{time:r}),error:!1}:{text:t("status.until",{temperature:i,time:r}),error:!1}},bt=(e,t,a,o)=>{const{status:i}=e,r=e=>null===e?a("room.off"):Ne(e,o.unit,o.step,!1,o.language),s=[],n=t?.attributes??{},l=n.temperature??n.target_temp_low,d="off"===t?.state?null:"number"==typeof l?l:void 0;return void 0!==d&&s.push(a("room.overridden_actual",{actual:r(d),scheduled:r(i.temperature)})),i.overridden_until?s.push(a("room.overridden_until",{time:pt(i.overridden_until,o.h12,o.timeZone)})):s.push(a("hold"===e.manual_change?"room.overridden_restore":"room.overridden_hold")),s.join(" ")},ft={home:Ee,vacation:He,away:Le};let xt=class extends ne{constructor(){super(...arguments),this.prefix="",this.narrow=!1,this._addOpen=!1,this._reordering=!1,this._order=null,this._dragging=null}get _readOnly(){return!this.hass.user?.is_admin}async _call(e){try{await e}catch(e){ve(this,this.localize("error.save",{error:e?.message??String(e)}))}}async _add(e){this._addOpen=!1;try{await((e,t)=>e.callWS({type:`${ue}/room/add`,entity_id:t}))(this.hass,e),_e(`${this.prefix}/room/${e}`)}catch(e){ve(this,this.localize("error.save",{error:e?.message??String(e)}))}}_presenceText(){const{presence:e}=this.state;return"auto"!==e.mode?this.localize("presence.forced"):null===e.detected_home?this.localize("presence.detected_unknown"):this.localize(e.detected_home?"presence.detected_home":"presence.detected_away")}_vacationText(){const{vacation:e}=this.state;return"auto"!==e.mode?this.localize(e.active?"vacation.forced_on":"vacation.forced_off"):e.entity_id?null===e.detected?this.localize("vacation.detected_unknown"):this.localize(e.detected?"vacation.detected_on":"vacation.detected_off"):this.localize("vacation.no_entity")}_orderedIds(){const e=this.state.rooms.map(e=>e.entity_id);if(!this._order)return e;const t=this._order.filter(t=>e.includes(t));return[...t,...e.filter(e=>!t.includes(e))]}_setOrder(e,t){var a,o;this._order=e,t&&this._call((a=this.hass,o=e,a.callWS({type:`${ue}/room/reorder`,entity_ids:o})))}_move(e,t){const a=[...this._orderedIds()],[o]=a.splice(e,1);a.splice(e+t,0,o),this._setOrder(a,!0),this.updateComplete.then(()=>{const e=this.renderRoot.querySelector(`li[data-id="${CSS.escape(o)}"]`),a=e?.querySelector(t<0?".up":".down"),i=e?.querySelector(t<0?".down":".up");(a&&!a.disabled?a:i)?.focus()})}_dragStart(e,t){e.preventDefault();const a=e.currentTarget;a.setPointerCapture(e.pointerId);const o=this._orderedIds();this._dragging=t;const i=e=>{const a=[...this.renderRoot.querySelectorAll("li[data-id]")].filter(e=>e.dataset.id!==t),o=a.filter(t=>{const a=t.getBoundingClientRect();return a.top+a.height/2<e.clientY}).length,i=a.map(e=>e.dataset.id);i.splice(o,0,t),i.join()!==this._orderedIds().join()&&this._setOrder(i,!1)},r=()=>{a.removeEventListener("pointermove",i),a.removeEventListener("pointerup",r),a.removeEventListener("pointercancel",r),this._dragging=null;const e=this._orderedIds();e.join()!==o.join()&&this._setOrder(e,!0)};a.addEventListener("pointermove",i),a.addEventListener("pointerup",r),a.addEventListener("pointercancel",r)}_renderReorder(){const e=this._orderedIds();return W`<ha-card class="reorder">
      <p class="secondary">${this.localize("overview.reorder_text")}</p>
      <ul>
        ${e.map((t,a)=>W`<li data-id=${t} class=${this._dragging===t?"dragging":""}>
            <span
              class="handle"
              title=${this.localize("overview.drag")}
              @pointerdown=${e=>this._dragStart(e,t)}
            >
              <ha-svg-icon .path=${"M7,19V17H9V19H7M11,19V17H13V19H11M15,19V17H17V19H15M7,15V13H9V15H7M11,15V13H13V15H11M15,15V13H17V15H15M7,11V9H9V11H7M11,11V9H13V11H11M15,11V9H17V11H15M7,7V5H9V7H7M11,7V5H13V7H11M15,7V5H17V7H15Z"}></ha-svg-icon>
            </span>
            <span class="reorder-text">
              <span class="name">${be(this.hass,t)}</span>
              <span class="secondary area">${fe(this.hass,t)??this.localize("overview.no_area")}</span>
            </span>
            <ha-icon-button
              class="up"
              .path=${"M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z"}
              .label=${this.localize("overview.move_up")}
              .disabled=${0===a}
              @click=${()=>this._move(a,-1)}
            ></ha-icon-button>
            <ha-icon-button
              class="down"
              .path=${"M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z"}
              .label=${this.localize("overview.move_down")}
              .disabled=${a===e.length-1}
              @click=${()=>this._move(a,1)}
            ></ha-icon-button>
          </li>`)}
      </ul>
      <div class="add">
        <button class="filled-button" @click=${()=>this._stopReordering()}>${this.localize("common.done")}</button>
      </div>
    </ha-card>`}_stopReordering(){this._reordering=!1,this._order=null}render(){const e=this.narrow||"always_hidden"===this.hass.dockedSidebar,t=new Set(this.state.rooms.map(e=>e.entity_id)),a=Object.keys(this.hass.states).filter(e=>e.startsWith("climate.")&&!t.has(e));return W`
      <div class="toolbar">
        ${e?W`<ha-icon-button
              .path=${"M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z"}
              .label=${"Menu"}
              @click=${()=>ge(this,"hass-toggle-menu")}
            ></ha-icon-button>`:F}
        <div class="title">${this.localize("title")}</div>
        ${!this._readOnly&&this.state.rooms.length>1?W`<ha-icon-button
              class=${this._reordering?"active":""}
              .path=${"M18 21L14 17H17V7H14L18 3L22 7H19V17H22M2 19V17H12V19M2 13V11H9V13M2 7V5H6V7H2Z"}
              .label=${this.localize("overview.reorder")}
              @click=${()=>this._reordering?this._stopReordering():this._reordering=!0}
            ></ha-icon-button>`:F}
      </div>

      <div class="content">
        <div class="modes">
        <ha-card class="presence">
          <div class="presence-header">
            <h2>${this.localize("presence.label")}</h2>
            <span class="secondary">${this._presenceText()}</span>
          </div>
          <shs-segment-control
            .label=${this.localize("presence.label")}
            .value=${this.state.presence.mode}
            .disabled=${this._readOnly}
            .options=${[{value:"auto",label:this.localize("presence.auto"),icon:"M12,2C15.31,2 18,4.66 18,7.95C18,12.41 12,19 12,19C12,19 6,12.41 6,7.95C6,4.66 8.69,2 12,2M12,6A2,2 0 0,0 10,8A2,2 0 0,0 12,10A2,2 0 0,0 14,8A2,2 0 0,0 12,6M20,19C20,21.21 16.42,23 12,23C7.58,23 4,21.21 4,19C4,17.71 5.22,16.56 7.11,15.83L7.75,16.74C6.67,17.19 6,17.81 6,18.5C6,19.88 8.69,21 12,21C15.31,21 18,19.88 18,18.5C18,17.81 17.33,17.19 16.25,16.74L16.89,15.83C18.78,16.56 20,17.71 20,19Z"},{value:"home",label:this.localize("presence.home"),icon:Ee},{value:"away",label:this.localize("presence.away"),icon:Le}]}
            @value-changed=${e=>{return this._call((t=this.hass,a=e.detail.value,t.callWS({type:`${ue}/presence/set`,mode:a})));var t,a}}
          ></shs-segment-control>
        </ha-card>
        <ha-card class="presence vacation">
          <div class="presence-header">
            <h2>${this.localize("vacation.label")}</h2>
            <span class="secondary">${this._vacationText()}</span>
          </div>
          <shs-segment-control
            .label=${this.localize("vacation.label")}
            .value=${this.state.vacation.mode}
            .disabled=${this._readOnly}
            .options=${[{value:"auto",label:this.localize("vacation.auto"),icon:"M12 9C14 9 15 11.42 13.59 12.84C12.17 14.26 9.75 13.25 9.75 11.25C9.75 10 10.75 9 12 9M16.5 18H7.5V16.88C7.5 15.63 9.5 14.63 12 14.63S16.5 15.63 16.5 16.88M19 19H5V8H19M16 1V3H8V1H6V3H5C3.9 3 3 3.9 3 5V19C3 20.11 3.9 21 5 21H19C20.11 21 21 20.11 21 19V5C21 3.9 20.11 3 19 3H18V1H16Z"},{value:"on",label:this.localize("vacation.on"),icon:He},{value:"off",label:this.localize("vacation.off"),icon:"M20,6C20.58,6 21.05,6.2 21.42,6.59C21.8,7 22,7.45 22,8V19C22,19.55 21.8,20 21.42,20.41C21.05,20.8 20.58,21 20,21H4C3.42,21 2.95,20.8 2.58,20.41C2.2,20 2,19.55 2,19V8C2,7.45 2.2,7 2.58,6.59C2.95,6.2 3.42,6 4,6H8V4C8,3.42 8.2,2.95 8.58,2.58C8.95,2.2 9.42,2 10,2H14C14.58,2 15.05,2.2 15.42,2.58C15.8,2.95 16,3.42 16,4V6H20M4,8V19H20V8H4M14,6V4H10V6H14Z"}]}
            @value-changed=${e=>{return this._call((t=this.hass,a=e.detail.value,t.callWS({type:`${ue}/vacation/set`,mode:a})));var t,a}}
          ></shs-segment-control>
        </ha-card>
        </div>

        ${this._reordering&&this.state.rooms.length>1?this._renderReorder():this.state.rooms.length?W`<div class="rooms">${this.state.rooms.map(e=>this._renderRoom(e))}</div>`:W`<ha-card class="empty">
              <ha-svg-icon .path=${Me}></ha-svg-icon>
              <h2>${this.localize("overview.empty_title")}</h2>
              <p class="secondary">${this.localize("overview.empty_text")}</p>
            </ha-card>`}
        ${this._readOnly?W`<p class="secondary notice">${this.localize("read_only")}</p>`:this._reordering?F:W`<div class="add">
              <button class="filled-button" @click=${()=>this._addOpen=!0}>
                <ha-svg-icon .path=${je}></ha-svg-icon>${this.localize("overview.add")}
              </button>
            </div>`}
      </div>

      <shs-entity-picker-dialog
        .hass=${this.hass}
        .open=${this._addOpen}
        .heading=${this.localize("overview.choose")}
        .emptyText=${this.localize("overview.no_thermostats")}
        .entityIds=${a}
        .localize=${this.localize}
        @closed=${()=>this._addOpen=!1}
        @picked=${e=>this._add(e.detail.entityIds[0])}
      ></shs-entity-picker-dialog>
    `}_renderRoom(e){const t=this.hass.states[e.entity_id],a=this.state.unit,o=De(t,a),i=this.hass.locale.language,r=lt(this.hass),s=ht(new Date,this.hass.config.time_zone),n=e.status.profile,l=((e,t)=>e.days[Ye[t]])(it(e,n),s.weekday),d=yt(e,this.localize,{unit:a,step:o.step,h12:r,language:i,timeZone:this.hass.config.time_zone}),c=Ie(this.hass.states,e,a),h=fe(this.hass,e.entity_id),p="house"!==e.presence||n!==((e,t)=>{const a=e.presence.profile;return"vacation"!==a||t.vacation?a:e.vacation.over_away?"away":"home"})(this.state,e),u=()=>_e(`${this.prefix}/room/${e.entity_id}`);return W`<ha-card class="room ${e.enabled?"":"disabled"}">
      <div class="room-header">
        <button class="room-title" @click=${u}>
          <span class="name">${be(this.hass,e.entity_id)}</span>
          <span class="secondary area"
            >${h??this.localize("overview.no_area")}${p?W` · <span class="own-profile"
                    ><ha-svg-icon .path=${ft[n]}></ha-svg-icon>${this.localize(`presence.${n}`)}</span
                  >`:F}</span
          >
        </button>
        ${Ce(e.enabled,t=>this._call(me(this.hass,e.entity_id,{enabled:t})),this.localize("room.enabled"),this._readOnly)}
      </div>
      <button class="room-body" @click=${u} aria-label=${be(this.hass,e.entity_id)}>
        <div class="climate">
          ${null!==c?W`<span class="current">${Ne(c,a,.1,!1,i)}</span>`:W`<span class="secondary"
                >${e.temperature_sensor||"unavailable"!==t?.state?"—":t.state}</span
              >`}
        </div>
        <shs-schedule-bar
          .blocks=${l}
          .unit=${a}
          .step=${o.step}
          .language=${i}
          .offLabel=${this.localize("room.off")}
          .h12=${r}
          .now=${e.enabled?s.minutes:null}
        ></shs-schedule-bar>
        <div class="status ${d.error?"error":"secondary"}">${d.text}</div>
      </button>
      ${e.enabled&&e.status.overridden?W`<shs-resume-row
            .hass=${this.hass}
            .entityId=${e.entity_id}
            .localize=${this.localize}
            .detail=${bt(e,t,this.localize,{unit:a,step:o.step,h12:r,language:i,timeZone:this.hass.config.time_zone})}
          ></shs-resume-row>`:F}
    </ha-card>`}static{this.styles=[Ae,Se,s`
      :host {
        display: block;
      }
      .content {
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 16px;
        margin: 0 auto;
        max-width: 1200px;
        padding: 16px 16px 32px;
      }
      h2 {
        font-size: 18px;
        font-weight: 500;
        margin: 0;
      }
      .modes {
        display: grid;
        gap: 16px;
        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      }
      .presence {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 16px;
      }
      .presence-header {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .presence shs-segment-control {
        max-width: 480px;
      }
      .rooms {
        display: grid;
        gap: 16px;
        grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      }
      .room {
        display: flex;
        flex-direction: column;
        padding: 12px 16px 16px;
      }
      .room.disabled shs-schedule-bar {
        opacity: 0.45;
      }
      .room-header {
        align-items: center;
        display: flex;
        gap: 8px;
        justify-content: space-between;
      }
      .room-title,
      .room-body {
        background: none;
        border: none;
        color: inherit;
        cursor: pointer;
        font: inherit;
        padding: 0;
        text-align: start;
      }
      .room-title {
        display: flex;
        flex: 1;
        flex-direction: column;
        min-width: 0;
        padding: 4px 0;
      }
      .room-title:focus-visible,
      .room-body:focus-visible {
        border-radius: 4px;
        outline: 2px solid var(--primary-color);
        outline-offset: 4px;
      }
      .name {
        font-size: 18px;
        font-weight: 500;
      }
      .area {
        font-size: 14px;
      }
      .own-profile {
        white-space: nowrap;
      }
      /* Keep the line as tall as the other cards' area line. */
      .own-profile ha-svg-icon {
        --mdc-icon-size: 14px;
        height: 14px;
        margin-inline-end: 2px;
        vertical-align: -2px;
        width: 14px;
      }
      .toolbar ha-icon-button.active {
        background: color-mix(in srgb, currentColor 16%, transparent);
        border-radius: 50%;
      }
      .reorder {
        margin: 0 auto;
        max-width: 600px;
        padding: 16px;
        width: 100%;
        box-sizing: border-box;
      }
      .reorder p {
        margin: 0 0 8px;
      }
      .reorder ul {
        list-style: none;
        margin: 0 0 16px;
        padding: 0;
      }
      .reorder li {
        align-items: center;
        border-radius: 8px;
        display: flex;
        gap: 8px;
        padding: 4px 0;
      }
      .reorder li.dragging {
        background: color-mix(in srgb, var(--primary-color) 12%, transparent);
      }
      .handle {
        color: var(--secondary-text-color);
        cursor: grab;
        display: flex;
        padding: 8px;
        touch-action: none;
      }
      li.dragging .handle {
        cursor: grabbing;
      }
      .reorder-text {
        display: flex;
        flex: 1;
        flex-direction: column;
        min-width: 0;
      }
      .reorder-text .name {
        font-size: 16px;
      }
      .room-body {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .climate {
        align-items: baseline;
        display: flex;
        gap: 12px;
        margin-top: 4px;
      }
      .current {
        font-size: 32px;
        font-weight: 400;
      }
      .status {
        font-size: 14px;
      }
      shs-resume-row {
        margin-top: 12px;
      }
      .empty {
        align-items: center;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 32px 16px;
        text-align: center;
      }
      .empty ha-svg-icon {
        color: var(--secondary-text-color);
        --mdc-icon-size: 48px;
      }
      .empty p {
        margin: 0;
      }
      .add {
        display: flex;
        justify-content: center;
      }
      .add .filled-button {
        align-items: center;
        display: inline-flex;
        gap: 8px;
      }
      .notice {
        margin: 0;
        text-align: center;
      }
    `]}};e([he({attribute:!1})],xt.prototype,"hass",void 0),e([he({attribute:!1})],xt.prototype,"state",void 0),e([he()],xt.prototype,"prefix",void 0),e([he({type:Boolean})],xt.prototype,"narrow",void 0),e([he({attribute:!1})],xt.prototype,"localize",void 0),e([pe()],xt.prototype,"_addOpen",void 0),e([pe()],xt.prototype,"_reordering",void 0),e([pe()],xt.prototype,"_order",void 0),e([pe()],xt.prototype,"_dragging",void 0),xt=e([xe("shs-overview-view")],xt);let $t=class extends ne{constructor(){super(...arguments),this.heading="",this.blocks=[],this.unit="°C",this.step=.5,this.language="en",this.h12=!1,this.expanded=!1,this.readOnly=!1,this.canPaste=!1,this.hideCopyPaste=!1,this.now=null}render(){const e="day-"+this.heading.replace(/\W/g,"");return W`
      <ha-card>
        <button
          class="header"
          aria-expanded=${this.expanded}
          aria-controls="${e}-blocks"
          @click=${()=>ge(this,"toggle")}
        >
          <h2>${this.heading}</h2>
          <ha-svg-icon .path=${this.expanded?"M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z":"M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z"}></ha-svg-icon>
        </button>
        <shs-schedule-bar
          .blocks=${this.blocks}
          .unit=${this.unit}
          .step=${this.step}
          .language=${this.language}
          .offLabel=${this.localize("room.off")}
          .h12=${this.h12}
          .now=${this.now}
        ></shs-schedule-bar>
        ${this.expanded?this._renderBlocks(e):F}
        ${this.readOnly?F:this._renderActions()}
      </ha-card>
    `}_renderBlocks(e){const t=Xe(this.blocks);return W`<ul class="blocks" id="${e}-blocks">
      ${t.map((e,t)=>{const a=`${dt(e.start,this.h12)} - ${dt(e.end,this.h12)}`,o=null===e.temperature?this.localize("room.off"):Ne(e.temperature,this.unit,this.step,!0,this.language);return W`<li>
          <button
            class="block"
            style="--block-color:${Ke(e.temperature,this.unit)}"
            ?disabled=${this.readOnly}
            @click=${()=>ge(this,"edit-block",{index:t})}
          >
            <span class="details">
              <span class="times">${a}</span>
              <span class="temperature">${o}</span>
            </span>
            ${this.readOnly?F:W`<ha-svg-icon .path=${"M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"}></ha-svg-icon>`}
          </button>
        </li>`})}
    </ul>`}_renderActions(){return W`<div class="actions">
      ${this.hideCopyPaste?F:W`<ha-icon-button
              class="primary"
              .path=${"M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z"}
              .label=${this.localize("room.copy_day")}
              @click=${()=>ge(this,"copy-day")}
            ></ha-icon-button>
            <ha-icon-button
              class="primary"
              .path=${"M19,20H5V4H7V7H17V4H19M12,2A1,1 0 0,1 13,3A1,1 0 0,1 12,4A1,1 0 0,1 11,3A1,1 0 0,1 12,2M19,2H14.82C14.4,0.84 13.3,0 12,0C10.7,0 9.6,0.84 9.18,2H5A2,2 0 0,0 3,4V20A2,2 0 0,0 5,22H19A2,2 0 0,0 21,20V4A2,2 0 0,0 19,2Z"}
              .label=${this.localize("room.paste_day")}
              ?disabled=${!this.canPaste}
              @click=${()=>ge(this,"paste-day")}
            ></ha-icon-button>`}
      <span class="spacer"></span>
      <button class="text-button" @click=${()=>ge(this,"add-block")}>
        ${this.localize("room.add_block")}
      </button>
    </div>`}static{this.styles=[Ae,s`
      :host {
        display: block;
      }
      ha-card {
        padding: 4px 16px 8px;
      }
      .header {
        align-items: center;
        background: none;
        border: none;
        color: inherit;
        cursor: pointer;
        display: flex;
        font: inherit;
        justify-content: space-between;
        padding: 12px 0;
        text-align: start;
        width: 100%;
      }
      .header:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
        border-radius: 4px;
      }
      h2 {
        font-size: 18px;
        font-weight: 500;
        margin: 0;
      }
      .header ha-svg-icon {
        color: var(--secondary-text-color);
      }
      .blocks {
        display: flex;
        flex-direction: column;
        gap: 8px;
        list-style: none;
        margin: 16px 0 0;
        padding: 0;
      }
      .block {
        align-items: center;
        background: color-mix(
          in srgb,
          var(--block-color) var(--shs-block-list-mix, 16%),
          var(--ha-card-background, var(--card-background-color, #fff))
        );
        border: none;
        border-inline-start: 4px solid var(--block-color);
        border-radius: 8px;
        color: inherit;
        cursor: pointer;
        display: flex;
        font: inherit;
        padding: 14px 12px 14px 16px;
        text-align: start;
        width: 100%;
      }
      .block[disabled] {
        cursor: default;
      }
      .block:focus-visible {
        outline: 2px solid var(--primary-color);
      }
      .details {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 4px;
      }
      .times {
        font-size: 17px;
        font-variant-numeric: tabular-nums;
        font-weight: 600;
      }
      .temperature {
        color: var(--secondary-text-color);
        font-size: 15px;
      }
      .block ha-svg-icon {
        color: var(--secondary-text-color);
      }
      .actions {
        align-items: center;
        border-top: 1px solid var(--divider-color);
        display: flex;
        margin-top: 16px;
        padding-top: 4px;
      }
      .actions ha-icon-button {
        margin-inline-start: -8px;
        margin-inline-end: 8px;
      }
      .spacer {
        flex: 1;
      }
    `]}};e([he()],$t.prototype,"heading",void 0),e([he({attribute:!1})],$t.prototype,"blocks",void 0),e([he()],$t.prototype,"unit",void 0),e([he({type:Number})],$t.prototype,"step",void 0),e([he()],$t.prototype,"language",void 0),e([he({type:Boolean})],$t.prototype,"h12",void 0),e([he({type:Boolean,reflect:!0})],$t.prototype,"expanded",void 0),e([he({type:Boolean})],$t.prototype,"readOnly",void 0),e([he({type:Boolean})],$t.prototype,"canPaste",void 0),e([he({type:Boolean})],$t.prototype,"hideCopyPaste",void 0),e([he({attribute:!1})],$t.prototype,"now",void 0),e([he({attribute:!1})],$t.prototype,"localize",void 0),$t=e([xe("shs-day-card")],$t);let kt=class extends ne{constructor(){super(...arguments),this.value=20,this.limits={min:5,max:30,step:.5},this.unit="°C",this.language="en",this.lowerLabel="Lower",this.raiseLabel="Raise"}_change(e){const t=Re(this.value+e*this.limits.step,this.limits);t!==this.value&&ge(this,"value-changed",{value:t})}_keydown(e){const t={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[e.key];t&&(e.preventDefault(),this._change(t))}render(){const{min:e,max:t,step:a}=this.limits;return W`
      <ha-icon-button
        .path=${"M19,13H5V11H19V13Z"}
        .label=${this.lowerLabel}
        ?disabled=${this.value<=e}
        @click=${()=>this._change(-1)}
      ></ha-icon-button>
      <div
        class="value"
        role="spinbutton"
        tabindex="0"
        aria-valuemin=${e}
        aria-valuemax=${t}
        aria-valuenow=${this.value}
        aria-valuetext=${Ne(this.value,this.unit,a,!1,this.language)}
        style="--block-color:${Ke(this.value,this.unit)}"
        @keydown=${this._keydown}
      >
        ${Ne(this.value,this.unit,a,!1,this.language)}
      </div>
      <ha-icon-button
        .path=${je}
        .label=${this.raiseLabel}
        ?disabled=${this.value>=t}
        @click=${()=>this._change(1)}
      ></ha-icon-button>
    `}static{this.styles=s`
    :host {
      align-items: center;
      display: flex;
      gap: 16px;
      justify-content: center;
    }
    ha-icon-button {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      border-radius: 50%;
      --mdc-icon-button-size: 48px;
    }
    .value {
      border-radius: 8px;
      color: color-mix(in srgb, var(--block-color) var(--shs-text-mix, 100%), black);
      font-size: 48px;
      font-variant-numeric: tabular-nums;
      font-weight: 600;
      min-width: 3.6em;
      outline: none;
      text-align: center;
    }
    .value:focus-visible {
      outline: 2px solid var(--primary-color);
    }
  `}};e([he({type:Number})],kt.prototype,"value",void 0),e([he({attribute:!1})],kt.prototype,"limits",void 0),e([he()],kt.prototype,"unit",void 0),e([he()],kt.prototype,"language",void 0),e([he()],kt.prototype,"lowerLabel",void 0),e([he()],kt.prototype,"raiseLabel",void 0),kt=e([xe("shs-temperature-stepper")],kt);let wt=class extends ne{constructor(){super(...arguments),this.open=!1,this.blocks=[],this.index=null,this.unit="°C",this.limits={min:5,max:30,step:.5},this.canTurnOff=!0,this.h12=!1,this.language="en",this._start=0,this._end=Je,this._heating=!0,this._temperature=20}willUpdate(e){e.has("open")&&this.open&&this._reset()}_reset(){const e=Xe(this.blocks);if(null!==this.index){const t=e[this.index];return this._start=t.start,this._end=t.end,this._heating=null!==t.temperature,void(this._temperature=Re(t.temperature??Ze(this.unit),this.limits))}const t=e.reduce((e,t)=>t.end-t.start>e.end-e.start?t:e),a=Math.min(120,t.end-t.start),o=t.start+(t.end-t.start)/2;this._start=Math.max(t.start,60*Math.floor((o-a/2)/60)),this._end=Math.min(Je,this._start+a),this._heating=!0,this._temperature=Re(Ze(this.unit),this.limits)}get _isFirst(){return 0===this.index}get _isLast(){return null!==this.index&&this.index===this.blocks.length-1}get _valid(){return this._end-this._start>=Ge}_save(){const e=this._heating?this._temperature:null,t=null===this.index?((e,t,a,o)=>{if(!at(t,a))throw new Error("invalid time range");return et(tt(Xe(e),t,a,o))})(this.blocks,this._start,this._end,e):((e,t,a,o,i)=>{const r=Xe(e),s=r.length-1,n=r[t];if(0===t&&(a=0),t===s&&(o=Je),!at(a,o))throw new Error("invalid time range");t>0&&a>n.start&&(r[t-1]={...r[t-1],end:Math.min(a,n.end)}),t<s&&o<n.end&&(r[t+1]={...r[t+1],start:Math.max(o,n.start)});const l=r.filter((e,a)=>a!==t);return et(tt(l,a,o,i))})(this.blocks,this.index,this._start,this._end,e);ge(this,"save",{blocks:t})}_delete(){null!==this.index&&ge(this,"save",{blocks:ot(this.blocks,this.index)})}_timeSelect(e,t,a,o,i,r){const s=[];for(let e=a;e<=o;e+=Ge)s.push(e);return W`<label class="field">
      <span>${e}</span>
      <select
        .value=${String(t)}
        ?disabled=${i}
        @change=${e=>r(Number(e.target.value))}
      >
        ${s.map(e=>W`<option value=${e} ?selected=${e===t}>
              ${dt(e,this.h12)}
            </option>`)}
      </select>
    </label>`}render(){const e=this.localize(this.canTurnOff?"block.off":"block.frost");return W`<shs-dialog
      .open=${this.open}
      .heading=${this.localize(null===this.index?"block.add":"block.edit")}
      @closed=${()=>ge(this,"closed")}
    >
      <div class="times">
        ${this._timeSelect(this.localize("block.start"),this._start,0,Je-Ge,this._isFirst,e=>{this._start=e})}
        <span class="dash">–</span>
        ${this._timeSelect(this.localize("block.end"),this._end,Ge,Je,this._isLast,e=>{this._end=e})}
      </div>
      ${this._valid?F:W`<p class="error">${this.localize("block.invalid")}</p>`}

      <div class="row">
        <span>${this.localize("block.heating")}</span>
        ${Ce(this._heating,e=>this._heating=e,this.localize("block.heating"))}
      </div>

      <div class="temperature">
        ${this._heating?W`<shs-temperature-stepper
              .value=${this._temperature}
              .limits=${this.limits}
              .unit=${this.unit}
              .language=${this.language}
              .lowerLabel=${this.localize("block.lower")}
              .raiseLabel=${this.localize("block.raise")}
              @value-changed=${e=>this._temperature=e.detail.value}
            ></shs-temperature-stepper>`:W`<div class="off">${e}</div>`}
      </div>

      ${null===this.index?W`<p class="secondary hint">${this.localize("block.overlap")}</p>`:F}

      ${null!==this.index&&this.blocks.length>1?W`<button slot="secondary" class="text-button danger" @click=${this._delete}>
            ${this.localize("block.delete")}
          </button>`:F}
      <button slot="actions" class="text-button" @click=${()=>ge(this,"closed")}>
        ${this.localize("common.cancel")}
      </button>
      <button slot="actions" class="filled-button" ?disabled=${!this._valid} @click=${this._save}>
        ${this.localize(null===this.index?"common.add":"common.save")}
      </button>
    </shs-dialog>`}static{this.styles=[Ae,s`
      .times {
        align-items: flex-end;
        display: flex;
        gap: 12px;
      }
      .dash {
        color: var(--secondary-text-color);
        padding-bottom: 12px;
      }
      .field {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 6px;
        color: var(--secondary-text-color);
        font-size: 13px;
      }
      select {
        appearance: none;
        background: var(--input-fill-color, color-mix(in srgb, var(--primary-text-color) 6%, transparent));
        border: none;
        border-bottom: 1px solid var(--input-idle-line-color, var(--secondary-text-color));
        border-radius: 4px 4px 0 0;
        color: var(--primary-text-color);
        font: inherit;
        font-size: 17px;
        font-variant-numeric: tabular-nums;
        padding: 12px;
      }
      select:focus {
        border-bottom: 2px solid var(--primary-color);
        outline: none;
      }
      select:disabled {
        color: var(--disabled-text-color);
      }
      option {
        background: var(--card-background-color);
      }
      .row {
        align-items: center;
        display: flex;
        justify-content: space-between;
        margin-top: 24px;
      }
      .temperature {
        align-items: center;
        display: flex;
        justify-content: center;
        min-height: 88px;
        margin-top: 16px;
      }
      .off {
        color: var(--secondary-text-color);
        font-size: 32px;
        font-weight: 600;
      }
      .hint {
        font-size: 13px;
        margin: 16px 0 0;
      }
      .error {
        font-size: 13px;
        margin: 8px 0 0;
      }
    `]}};e([he({type:Boolean})],wt.prototype,"open",void 0),e([he({attribute:!1})],wt.prototype,"blocks",void 0),e([he({attribute:!1})],wt.prototype,"index",void 0),e([he()],wt.prototype,"unit",void 0),e([he({attribute:!1})],wt.prototype,"limits",void 0),e([he({type:Boolean})],wt.prototype,"canTurnOff",void 0),e([he({type:Boolean})],wt.prototype,"h12",void 0),e([he()],wt.prototype,"language",void 0),e([he({attribute:!1})],wt.prototype,"localize",void 0),e([pe()],wt.prototype,"_start",void 0),e([pe()],wt.prototype,"_end",void 0),e([pe()],wt.prototype,"_heating",void 0),e([pe()],wt.prototype,"_temperature",void 0),wt=e([xe("shs-block-dialog")],wt);const zt=["zone","person","group","device_tracker","binary_sensor","input_boolean"],At=[30,60,90,120,180,240,360,480,720],Ct=["next_block","timer","hold"];let St=class extends ne{constructor(){super(...arguments),this.open=!1,this.housePresenceEntity="",this.readOnly=!1,this._optimistic={},this._picking=null}willUpdate(e){e.has("room")&&(this._optimistic={}),e.has("open")&&!this.open&&(this._picking=null)}get _room(){return{...this.room,...this._optimistic}}async _call(e,t){this._optimistic={...this._optimistic,...e};try{await t()}catch(e){this._optimistic={},ve(this,this.localize("error.save",{error:e?.message??String(e)}))}}_save(e){return this._call(e,()=>me(this.hass,this.room.entity_id,e))}_setPresence(e){return this._call({presence:e},()=>{return t=this.hass,a=this.room.entity_id,o=e,t.callWS({type:`${ue}/room/presence`,entity_id:a,mode:o});var t,a,o})}_picked(e){const t=this._picking;this._picking=null,this._save({[t]:e})}render(){const e=this._room,t=this._picking,a=this.hass.locale.language;return W`
      <shs-dialog
        .open=${this.open&&!t}
        .heading=${this.localize("settings.title")}
        @closed=${()=>ge(this,"closed")}
      >
        <section>
          <h3>${this.localize("settings.presence")}</h3>
          <shs-segment-control
            small
            .label=${this.localize("settings.presence")}
            .value=${e.presence}
            .options=${[{value:"house",label:this.localize("settings.house"),icon:"M17,16H15V22H12V17H8V22H5V16H3L10,10L17,16M6,2L10,6H9V9H7V6H5V9H3V6H2L6,2M18,3L23,8H22V12H19V9H17V12H15.34L14,10.87V8H13L18,3Z"},{value:"home",label:this.localize("presence.home"),icon:Ee},{value:"away",label:this.localize("presence.away"),icon:Le}]}
            @value-changed=${e=>this._setPresence(e.detail.value)}
          ></shs-segment-control>
          <p class="secondary">${this.localize("settings.presence_text")}</p>
          ${this._renderEntityRow("presence_entity",this.localize("settings.presence_entity"),e.presence_entity?be(this.hass,e.presence_entity):this.localize("settings.presence_entity_house",{name:be(this.hass,this.housePresenceEntity)}),this.localize("settings.presence_entity_text"))}
        </section>

        <section>
          <h3>${this.localize("settings.manual")}</h3>
          <p class="secondary">${this.localize("settings.manual_text")}</p>
          <div class="options" role="radiogroup" aria-label=${this.localize("settings.manual")}>
            ${Ct.map(t=>W`<label class="option">
                <input
                  type="radio"
                  name="manual"
                  .checked=${e.manual_change===t}
                  ?disabled=${this.readOnly}
                  @change=${()=>this._save({manual_change:t})}
                />
                <span>${this.localize(`settings.manual_${t}`)}</span>
              </label>`)}
          </div>
          ${"timer"===e.manual_change?W`<label class="duration">
                <span>${this.localize("settings.duration")}</span>
                <select
                  ?disabled=${this.readOnly}
                  @change=${e=>this._save({manual_duration:Number(e.target.value)})}
                >
                  ${[...new Set([...At,e.manual_duration])].sort((e,t)=>e-t).map(t=>W`<option .value=${String(t)} ?selected=${t===e.manual_duration}>
                          ${((e,t)=>{const a=e>=60;try{return new Intl.NumberFormat(t,{style:"unit",unit:a?"hour":"minute",unitDisplay:"long"}).format(a?e/60:e)}catch{return a?e/60+" h":`${e} min`}})(t,a)}
                        </option>`)}
                </select>
              </label>`:F}
        </section>

        <section>
          <h3>${this.localize("settings.sensor")}</h3>
          ${this._renderEntityRow("temperature_sensor",this.localize("settings.sensor_source"),e.temperature_sensor?be(this.hass,e.temperature_sensor):this.localize("settings.sensor_thermostat"),this.localize("settings.sensor_text"))}
        </section>

        ${this.readOnly?W`<p class="secondary">${this.localize("read_only")}</p>`:F}
        <button slot="actions" class="text-button" @click=${()=>ge(this,"closed")}>
          ${this.localize("common.close")}
        </button>
      </shs-dialog>

      <shs-entity-picker-dialog
        .hass=${this.hass}
        .open=${this.open&&null!==t}
        .heading=${this.localize("temperature_sensor"===t?"settings.choose_sensor":"settings.choose_presence")}
        .emptyText=${this.localize("temperature_sensor"===t?"settings.no_sensors":"settings.no_presence")}
        .icon=${"temperature_sensor"===t?"M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z":"M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z"}
        .entityIds=${t?this._candidates(t):[]}
        .localize=${this.localize}
        @closed=${()=>this._picking=null}
        @picked=${e=>this._picked(e.detail.entityIds[0])}
      ></shs-entity-picker-dialog>
    `}_candidates(e){const t=Object.keys(this.hass.states);return"temperature_sensor"===e?t.filter(e=>e.startsWith("sensor.")&&"temperature"===this.hass.states[e].attributes.device_class):t.filter(e=>zt.includes(e.split(".")[0]))}_renderEntityRow(e,t,a,o){const i=Boolean(this._room[e]);return W`<div class="entity-row">
        <div class="entity-text">
          <span class="label">${t}</span>
          <span class="value">${a}</span>
        </div>
        ${this.readOnly?F:W`${i?W`<button
                    class="text-button"
                    @click=${()=>this._save({[e]:null})}
                  >
                    ${this.localize("settings.reset")}
                  </button>`:F}
              <button class="text-button" @click=${()=>this._picking=e}>
                ${this.localize("settings.change")}
              </button>`}
      </div>
      <p class="secondary">${o}</p>`}static{this.styles=[Ae,s`
      section {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      section + section {
        border-top: 1px solid var(--divider-color, #e0e0e0);
        margin-top: 16px;
        padding-top: 16px;
      }
      h3 {
        font-size: 16px;
        font-weight: 500;
        margin: 0;
      }
      p {
        font-size: 13px;
        line-height: 1.4;
        margin: 0;
      }
      .options {
        display: flex;
        flex-direction: column;
      }
      .option {
        align-items: center;
        cursor: pointer;
        display: flex;
        gap: 12px;
        padding: 6px 0;
      }
      input[type="radio"] {
        accent-color: var(--primary-color);
        height: 18px;
        margin: 0;
        width: 18px;
      }
      .duration {
        align-items: center;
        display: flex;
        gap: 12px;
        justify-content: space-between;
        padding-inline-start: 30px;
      }
      select {
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 8px;
        color: inherit;
        font: inherit;
        padding: 6px 8px;
      }
      .entity-row {
        align-items: center;
        display: flex;
        gap: 4px;
      }
      .entity-text {
        display: flex;
        flex: 1;
        flex-direction: column;
        min-width: 0;
      }
      .label {
        color: var(--secondary-text-color);
        font-size: 13px;
      }
      .value {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `]}};e([he({attribute:!1})],St.prototype,"hass",void 0),e([he({type:Boolean})],St.prototype,"open",void 0),e([he({attribute:!1})],St.prototype,"room",void 0),e([he()],St.prototype,"housePresenceEntity",void 0),e([he({type:Boolean})],St.prototype,"readOnly",void 0),e([he({attribute:!1})],St.prototype,"localize",void 0),e([pe()],St.prototype,"_optimistic",void 0),e([pe()],St.prototype,"_picking",void 0),St=e([xe("shs-room-settings-dialog")],St);let Ht=null,Vt=class extends ne{constructor(){super(...arguments),this.prefix="",this.narrow=!1,this._profile="home",this._dailyMode=!1,this._dailyExpanded=!0,this._expanded=new Set,this._optimistic={},this._canPaste=null!==Ht,this._blockDialog=null,this._copyOpen=!1,this._removeOpen=!1,this._dailyConfirmOpen=!1,this._vacationRemoveOpen=!1,this._settingsOpen=!1,this._initialized=!1}willUpdate(e){e.has("room")&&(this._optimistic={},this._initialized||(this._initialized=!0,this._profile=this.room.status.profile,this._expanded=new Set([this._today]),this._dailyMode=nt(this._week)))}get _vacation(){return"vacation"in this._optimistic?this._optimistic.vacation:this.room.vacation}get _week(){return"vacation"===this._profile?this._vacation??this.room.home:this._optimistic[this._profile]??it(this.room,this._profile)}get _noVacation(){return"vacation"===this._profile&&null===this._vacation}get _readOnly(){return!this.hass.user?.is_admin}get _now(){return ht(new Date,this.hass.config.time_zone)}get _today(){return Ye[this._now.weekday]}_dayLabel(e){return((e,t,a="long")=>{const o=new Date(ut);o.setDate(ut.getDate()+t);const i=new Intl.DateTimeFormat(e,{weekday:a}).format(o);return i.charAt(0).toUpperCase()+i.slice(1)})(this.hass.locale.language,Ye.indexOf(e))}async _save(e){const t=["home","away","vacation"].filter(t=>t in e);this._optimistic={...this._optimistic,...Object.fromEntries(t.map(t=>[t,e[t]]))};try{await me(this.hass,this.room.entity_id,e)}catch(e){this._optimistic={},ve(this,this.localize("error.save",{error:e?.message??String(e)}))}}_saveWeek(e){return this._save({[this._profile]:e})}_toggle(e){const t=new Set(this._expanded);t.has(e)?t.delete(e):t.add(e),this._expanded=t}_copyDay(e){Ht=e.map(e=>({...e})),this._canPaste=!0,ve(this,this.localize("room.copied"))}async _copyToRooms(e){this._copyOpen=!1;try{await((e,t,a)=>e.callWS({type:`${ue}/room/copy`,entity_id:t,targets:a}))(this.hass,this.room.entity_id,e)}catch(e){ve(this,this.localize("error.save",{error:e?.message??String(e)}))}}async _remove(){this._removeOpen=!1;try{await(e=this.hass,t=this.room.entity_id,e.callWS({type:`${ue}/room/remove`,entity_id:t})),_e(this.prefix,!0)}catch(e){ve(this,this.localize("error.save",{error:e?.message??String(e)}))}var e,t}_createVacation(){const e=this.state.vacation.over_away?this._optimistic.away??this.room.away:this._optimistic.home??this.room.home;this._expanded=new Set([this._today]),this._dailyMode=nt(e),this._save({vacation:structuredClone(e)})}_removeVacation(){this._vacationRemoveOpen=!1,this._save({vacation:null})}_renderNoVacation(){return W`<ha-card class="no-vacation">
      <ha-svg-icon .path=${He}></ha-svg-icon>
      <p>
        ${this.localize(this.state.vacation.over_away?"room.vacation_none_over":"room.vacation_none")}
      </p>
      ${this._readOnly?F:W`<button class="filled-button" @click=${this._createVacation}>
            <ha-svg-icon .path=${je}></ha-svg-icon>${this.localize("room.vacation_create")}
          </button>`}
    </ha-card>`}_presenceNote(){const{presence:e,presence_entity:t}=this.room;return"house"!==e?this.localize(`room.presence_${e}`):t&&"auto"===this.state.presence.mode?this.localize("room.presence_from",{name:be(this.hass,t)}):null}render(){const e=this.hass.states[this.room.entity_id],t=this.state.unit,a=De(e,t),o=lt(this.hass),i=this.hass.locale.language,r=this._week,s=this._now,n=this._today,l=be(this.hass,this.room.entity_id),d=yt(this.room,this.localize,{unit:t,step:a.step,h12:o,language:i,timeZone:this.hass.config.time_zone}),c=this._readOnly,h=this.room.status.profile,p=this._presenceNote(),u=this._blockDialog?r.days[this._blockDialog.day]:[];return W`
      <div class="toolbar">
        <ha-icon-button
          .path=${"M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z"}
          .label=${this.localize("room.back")}
          @click=${()=>_e(this.prefix)}
        ></ha-icon-button>
        <div class="title">${l}</div>
        <ha-icon-button
          .path=${"M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z"}
          .label=${this.localize("settings.title")}
          @click=${()=>this._settingsOpen=!0}
        ></ha-icon-button>
        ${c?F:W`<ha-icon-button
                .path=${"M12 22L16 18H13V12H11V18H8L12 22M19 3H18V1H16V3H8V1H6V3H5C3.9 3 3 3.9 3 5V19C3 20.11 3.9 21 5 21H8L6 19H5V8H19V19H18L16 21H19C20.11 21 21 20.11 21 19V5C21 3.9 20.11 3 19 3Z"}
                .label=${this.localize("room.copy_rooms")}
                @click=${()=>this._copyOpen=!0}
              ></ha-icon-button>
              <ha-icon-button
                .path=${Ve}
                .label=${this.localize("room.remove")}
                @click=${()=>this._removeOpen=!0}
              ></ha-icon-button>`}
      </div>

      <div class="content">
        <ha-card class="summary">
          <div class="summary-row">
            <div>
              <div class="summary-title">${this.localize("room.enabled")}</div>
              <div class="${d.error?"error":"secondary"}">${d.text}</div>
              ${p?W`<div class="secondary">${p}</div>`:F}
            </div>
            ${Ce(this.room.enabled,e=>this._save({enabled:e}),this.localize("room.enabled"),c)}
          </div>
          ${this.room.enabled&&this.room.status.overridden?W`<shs-resume-row
                .hass=${this.hass}
                .entityId=${this.room.entity_id}
                .localize=${this.localize}
                .detail=${bt(this.room,e,this.localize,{unit:t,step:a.step,h12:o,language:i,timeZone:this.hass.config.time_zone})}
              ></shs-resume-row>`:F}
        </ha-card>
        ${c?W`<p class="secondary notice">${this.localize("read_only")}</p>`:F}

        <shs-segment-control
          .label=${this.localize("presence.label")}
          .value=${this._profile}
          .options=${[{value:"home",label:this.localize("presence.home"),icon:Ee},{value:"vacation",label:this.localize("presence.vacation"),icon:He},{value:"away",label:this.localize("presence.away"),icon:Le}]}
          @value-changed=${e=>{this._profile=e.detail.value,this._expanded=new Set([this._today]),this._dailyMode=nt(this._week)}}
        ></shs-segment-control>

        ${this._noVacation?this._renderNoVacation():W`<shs-segment-control
          .label=${this.localize("room.schedule_mode")}
          .value=${this._dailyMode?"daily":"weekly"}
          .options=${[{value:"daily",label:this.localize("room.every_day"),icon:"M19,19H5V8H19M16,1V3H8V1H6V3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3H18V1M17,12H12V17H17V12Z"},{value:"weekly",label:this.localize("room.by_day"),icon:"M6 1H8V3H16V1H18V3H19C20.11 3 21 3.9 21 5V19C21 20.11 20.11 21 19 21H5C3.89 21 3 20.1 3 19V5C3 3.89 3.89 3 5 3H6V1M5 8V19H19V8H5M7 10H17V12H7V10Z"}]}
          @value-changed=${e=>{"daily"!==e.detail.value?this._dailyMode=!1:c||nt(r)?(this._dailyMode=!0,this._dailyExpanded=!0):this._dailyConfirmOpen=!0}}
        ></shs-segment-control>

        ${this._dailyMode?W`<shs-day-card
              .heading=${this.localize("room.every_day")}
              .blocks=${r.days[n]}
              .unit=${t}
              .step=${a.step}
              .language=${i}
              .h12=${o}
              .expanded=${this._dailyExpanded}
              .readOnly=${c}
              .hideCopyPaste=${!0}
              .now=${this._profile===h?s.minutes:null}
              .localize=${this.localize}
              @toggle=${()=>this._dailyExpanded=!this._dailyExpanded}
              @edit-block=${e=>this._blockDialog={day:n,index:e.detail.index}}
              @add-block=${()=>this._blockDialog={day:n,index:null}}
            ></shs-day-card>`:(e=>[...Ye.slice(e),...Ye.slice(0,e)])((e=>{const t=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],a=e.locale.first_weekday;if(a&&t.includes(a))return t.indexOf(a);try{const t=new Intl.Locale(e.locale.language),a=t.getWeekInfo?.()??t.weekInfo;if(a)return(a.firstDay+6)%7}catch{}return 0})(this.hass)).map(e=>{const l=r.days[e];return W`<shs-day-card
                .heading=${this._dayLabel(e)}
                .blocks=${l}
                .unit=${t}
                .step=${a.step}
                .language=${i}
                .h12=${o}
                .expanded=${this._expanded.has(e)}
                .readOnly=${c}
                .canPaste=${this._canPaste}
                .now=${e===n&&this._profile===h?s.minutes:null}
                .localize=${this.localize}
                @toggle=${()=>this._toggle(e)}
                @edit-block=${t=>this._blockDialog={day:e,index:t.detail.index}}
                @add-block=${()=>this._blockDialog={day:e,index:null}}
                @copy-day=${()=>this._copyDay(l)}
                @paste-day=${()=>Ht&&this._saveWeek(rt(r,e,Ht))}
              ></shs-day-card>`})}
        ${"vacation"!==this._profile||c?F:W`<div class="remove-vacation">
              <button class="text-button danger" @click=${()=>this._vacationRemoveOpen=!0}>
                <ha-svg-icon .path=${Ve}></ha-svg-icon>${this.localize("room.vacation_remove")}
              </button>
            </div>`}`}
      </div>

      <shs-block-dialog
        .open=${null!==this._blockDialog}
        .blocks=${u}
        .index=${this._blockDialog?.index??null}
        .unit=${t}
        .limits=${a}
        .canTurnOff=${(e=>!e||(e.attributes.hvac_modes??[]).includes("off"))(e)}
        .h12=${o}
        .language=${i}
        .localize=${this.localize}
        @closed=${()=>this._blockDialog=null}
        @save=${e=>{const t=this._blockDialog.day;this._blockDialog=null,this._saveWeek(this._dailyMode?st(r,e.detail.blocks):rt(r,t,e.detail.blocks))}}
      ></shs-block-dialog>

      <shs-entity-picker-dialog
        multiple
        .hass=${this.hass}
        .open=${this._copyOpen}
        .heading=${this.localize("copy.title")}
        .description=${this.localize("copy.text",{name:l})}
        .emptyText=${this.localize("copy.nothing")}
        .confirmLabel=${this.localize("common.copy")}
        .entityIds=${Object.keys(this.hass.states).filter(e=>e.startsWith("climate.")&&e!==this.room.entity_id)}
        .localize=${this.localize}
        @closed=${()=>this._copyOpen=!1}
        @picked=${e=>this._copyToRooms(e.detail.entityIds)}
      ></shs-entity-picker-dialog>

      <shs-room-settings-dialog
        .hass=${this.hass}
        .open=${this._settingsOpen}
        .room=${this.room}
        .housePresenceEntity=${this.state.presence.entity_id}
        .readOnly=${c}
        .localize=${this.localize}
        @closed=${()=>this._settingsOpen=!1}
      ></shs-room-settings-dialog>

      <shs-dialog
        .open=${this._removeOpen}
        .heading=${this.localize("room.remove")}
        @closed=${()=>this._removeOpen=!1}
      >
        <p>${this.localize("room.remove_text",{name:l})}</p>
        <button slot="actions" class="text-button" @click=${()=>this._removeOpen=!1}>
          ${this.localize("common.cancel")}
        </button>
        <button slot="actions" class="filled-button danger" @click=${this._remove}>
          ${this.localize("common.remove")}
        </button>
      </shs-dialog>

      <shs-dialog
        .open=${this._vacationRemoveOpen}
        .heading=${this.localize("room.vacation_remove")}
        @closed=${()=>this._vacationRemoveOpen=!1}
      >
        <p>
          ${this.localize(this.state.vacation.over_away?"room.vacation_remove_text_over":"room.vacation_remove_text",{name:l})}
        </p>
        <button slot="actions" class="text-button" @click=${()=>this._vacationRemoveOpen=!1}>
          ${this.localize("common.cancel")}
        </button>
        <button slot="actions" class="filled-button danger" @click=${this._removeVacation}>
          ${this.localize("common.remove")}
        </button>
      </shs-dialog>

      <shs-dialog
        .open=${this._dailyConfirmOpen}
        .heading=${this.localize("room.every_day_title")}
        @closed=${()=>this._dailyConfirmOpen=!1}
      >
        <p>${this.localize("room.every_day_text",{day:this._dayLabel(n)})}</p>
        <button slot="actions" class="text-button" @click=${()=>this._dailyConfirmOpen=!1}>
          ${this.localize("common.cancel")}
        </button>
        <button
          slot="actions"
          class="filled-button danger"
          @click=${()=>{this._dailyConfirmOpen=!1,this._dailyMode=!0,this._dailyExpanded=!0,this._saveWeek(st(r,r.days[n]))}}
        >
          ${this.localize("room.every_day_confirm")}
        </button>
      </shs-dialog>
    `}static{this.styles=[Ae,Se,s`
      :host {
        display: block;
      }
      .content {
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 16px;
        margin: 0 auto;
        max-width: 600px;
        padding: 16px 16px 32px;
      }
      .summary {
        padding: 16px;
      }
      .summary-row {
        align-items: center;
        display: flex;
        gap: 16px;
        justify-content: space-between;
      }
      .summary shs-resume-row {
        margin-top: 12px;
      }
      .summary-title {
        font-size: 16px;
        font-weight: 500;
        margin-bottom: 2px;
      }
      .notice {
        margin: 0;
        text-align: center;
      }
      .no-vacation {
        align-items: center;
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 24px 16px;
        text-align: center;
      }
      .no-vacation > ha-svg-icon {
        --mdc-icon-size: 40px;
        color: var(--secondary-text-color);
      }
      .no-vacation p {
        margin: 0 0 4px;
        max-width: 480px;
      }
      .no-vacation button,
      .remove-vacation button {
        align-items: center;
        display: inline-flex;
        gap: 8px;
      }
      .remove-vacation {
        display: flex;
        justify-content: center;
      }
    `]}};e([he({attribute:!1})],Vt.prototype,"hass",void 0),e([he({attribute:!1})],Vt.prototype,"state",void 0),e([he({attribute:!1})],Vt.prototype,"room",void 0),e([he()],Vt.prototype,"prefix",void 0),e([he({type:Boolean})],Vt.prototype,"narrow",void 0),e([he({attribute:!1})],Vt.prototype,"localize",void 0),e([pe()],Vt.prototype,"_profile",void 0),e([pe()],Vt.prototype,"_dailyMode",void 0),e([pe()],Vt.prototype,"_dailyExpanded",void 0),e([pe()],Vt.prototype,"_expanded",void 0),e([pe()],Vt.prototype,"_optimistic",void 0),e([pe()],Vt.prototype,"_canPaste",void 0),e([pe()],Vt.prototype,"_blockDialog",void 0),e([pe()],Vt.prototype,"_copyOpen",void 0),e([pe()],Vt.prototype,"_removeOpen",void 0),e([pe()],Vt.prototype,"_dailyConfirmOpen",void 0),e([pe()],Vt.prototype,"_vacationRemoveOpen",void 0),e([pe()],Vt.prototype,"_settingsOpen",void 0),Vt=e([xe("shs-room-view")],Vt);let Et=class extends ne{constructor(){super(...arguments),this.narrow=!1,this._ready=!1}connectedCallback(){super.connectedCallback(),(ye??=(async()=>{if(customElements.get("ha-card")&&customElements.get("ha-switch"))return;const e=window.loadCardHelpers;if(e)try{const t=await e();t.createCardElement({type:"entities",entities:[]}),t.createRowElement?.({entity:"input_boolean.smart_heating_schedule_preload"}),await Promise.race([Promise.all(["ha-card","ha-switch","ha-icon-button"].map(e=>customElements.whenDefined(e))),new Promise(e=>setTimeout(e,3e3))])}catch{}})(),ye).then(()=>this._ready=!0),this.hass&&!this._unsubscribe&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe?.then(e=>e()).catch(()=>{}),this._unsubscribe=void 0}willUpdate(e){e.has("hass")&&this.hass&&(!this._unsubscribe&&this.isConnected&&this._subscribe(),this.toggleAttribute("dark",Boolean(this.hass.themes?.darkMode)),this.hass.locale.language!==this._language&&(this._language=this.hass.locale.language,this._localize=ze(this._language)))}_subscribe(){var e,t;this._unsubscribe=(e=this.hass,t=e=>{this._state=e,this._error=void 0},e.connection.subscribeMessage(t,{type:`${ue}/subscribe`})),this._unsubscribe.catch(e=>{this._error="not_loaded"===e?.code?this._localize("not_loaded"):e?.message??String(e)})}render(){const e=this._localize??ze("en");if(this._error)return W`<div class="message"><ha-card class="padded">${this._error}</ha-card></div>`;if(!this._state||!this._ready)return W`<div class="message secondary">${e("loading")}</div>`;const t=this.route?.prefix??"/smart-heating-schedule",a=/^\/room\/([^/]+)/.exec(this.route?.path??""),o=a?this._state.rooms.find(e=>e.entity_id===decodeURIComponent(a[1])):void 0;return o?W`<shs-room-view
        .hass=${this.hass}
        .state=${this._state}
        .room=${o}
        .prefix=${t}
        .narrow=${this.narrow}
        .localize=${e}
      ></shs-room-view>`:W`<shs-overview-view
      .hass=${this.hass}
      .state=${this._state}
      .prefix=${t}
      .narrow=${this.narrow}
      .localize=${e}
    ></shs-overview-view>`}static{this.styles=[Ae,s`
      :host {
        background: var(--primary-background-color);
        display: block;
        height: 100%;
        overflow-y: auto;
        /* Light themes: darker block text and lighter block backgrounds. */
        --shs-text-mix: 55%;
        --shs-block-mix: 38%;
        --shs-block-list-mix: 14%;
      }
      :host([dark]) {
        --shs-text-mix: 100%;
        --shs-block-mix: 42%;
        --shs-block-list-mix: 18%;
      }
      .message {
        margin: 0 auto;
        max-width: 600px;
        padding: 32px 16px;
        text-align: center;
      }
      .padded {
        padding: 16px;
      }
    `]}};e([he({attribute:!1})],Et.prototype,"hass",void 0),e([he({type:Boolean,reflect:!0})],Et.prototype,"narrow",void 0),e([he({attribute:!1})],Et.prototype,"route",void 0),e([he({attribute:!1})],Et.prototype,"panel",void 0),e([pe()],Et.prototype,"_state",void 0),e([pe()],Et.prototype,"_error",void 0),e([pe()],Et.prototype,"_ready",void 0),Et=e([xe("smart-heating-schedule-panel")],Et);export{Et as SmartHeatingSchedulePanel};
