window.__ModuleLoader__.load({
  id: "dsh-pocket",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    // The DSH client module system provides react as a module, never as a
    // global. esbuild keeps react external (see the build config above) and
    // its classic JSX transform emits bare React.createElement calls for the
    // mobile components (which import only named hooks, not React itself), so
    // the bundle must bind React itself - otherwise every mobile component
    // crashes at render time with "ReferenceError: React is not defined".
    var React = require("react");
var Ur=Object.create;var kt=Object.defineProperty;var Gr=Object.getOwnPropertyDescriptor;var Kr=Object.getOwnPropertyNames;var $r=Object.getPrototypeOf,Xr=Object.prototype.hasOwnProperty;var Zr=(e,t)=>{for(var a in t)kt(e,a,{get:t[a],enumerable:!0})},wn=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Kr(t))!Xr.call(e,o)&&o!==a&&kt(e,o,{get:()=>t[o],enumerable:!(n=Gr(t,o))||n.enumerable});return e};var ha=(e,t,a)=>(a=e!=null?Ur($r(e)):{},wn(t||!e||!e.__esModule?kt(a,"default",{value:e,enumerable:!0}):a,e)),Yr=e=>wn(kt({},"__esModule",{value:!0}),e);var jd={};Zr(jd,{apply:()=>Vd,inject:()=>Fd,name:()=>Hd,redactStatus:()=>yn});module.exports=Yr(jd);var x=require("react"),Id=ha(require("@deepseek-ai/dsh-client-ui-primitives"),1);var Ae="/dsh-pocket",at="data-dsh-pocket-mobile-rightbar",nt="dsh-pocket:mobile-rightbar",We="data-dsh-pocket-pinch-zoom",ot="dsh-pocket:mobile-pinch-zoom",Le="data-dsh-pocket-mobile-font",it="dsh-pocket:mobile-font-size",Me="--dsh-pocket-mobile-font-size";var G=Object.freeze({status:"pocket.status",tunnelStart:"tunnel.start",tunnelStop:"tunnel.stop",tunnelSetConfig:"tunnel.setConfig",version:"pocket.version",update:"pocket.update",restart:"pocket.restart",lanTokenRefresh:"token.lanRefresh",lanAuthSetEnabled:"lanAuth.setEnabled",lanSetOverride:"lan.setOverride",lanSetEnabled:"lan.setEnabled",mobileRightbarSetEnabled:"mobile.rightbar.setEnabled",mobilePinchZoomSetEnabled:"mobile.pinchZoom.setEnabled",mobileFontSetSize:"mobile.font.setSize",pinSetCustom:"pin.setCustom",pocketReset:"pocket.reset",fileRead:"pocket.fileRead"});function ua(e,t){let a=String(e).replace(/^[vV]/,"").split("."),n=String(t).replace(/^[vV]/,"").split(".");for(let h=0;h<3;h++){let s=parseInt(a[h],10)||0,l=parseInt(n[h],10)||0;if(s!==l)return s-l}let o=String(e).replace(/^[vV]/,"").match(/-.*$/)?.[0]??"",i=String(t).replace(/^[vV]/,"").match(/-.*$/)?.[0]??"";if(!o&&!i)return 0;if(!o)return 1;if(!i)return-1;let r=o.slice(1).split("."),d=i.slice(1).split("."),p=Math.max(r.length,d.length);for(let h=0;h<p;h++){let s=r[h]??"",l=d[h]??"";if(s===l)continue;let m=/^\d+$/.test(s),E=/^\d+$/.test(l);return m&&E?Number(s)-Number(l):m?-1:E?1:s<l?-1:1}return 0}function vn(e){return String(e??"").trim().toLowerCase().replace(/^git\+/,"").replace(/\/+$/,"").replace(/\.git$/,"")}function xn(e,t){let a=vn(e);return a!==""&&a===vn(t)}function yn(e){return{proxyRunning:e?.proxyRunning===!0,proxyPort:e?.proxyPort??null,lanUrl:e?.lanUrl??null,lanQr:e?.lanQr??null,lanCandidates:Array.isArray(e?.lanCandidates)?e.lanCandidates:[],lanIpOverride:e?.lanIpOverride??"",tunnelRunning:e?.tunnelRunning===!0,tunnelUrl:e?.tunnelUrl??null,tunnelQr:e?.tunnelQr??null,tunnelState:e?.tunnelState??{phase:"idle"},tunnelConfig:e?.tunnelConfig??{mode:"quick",hostname:"",tokenSet:!1},dshPort:e?.dshPort??null}}var Tt=require("react");var Qr=ha(require("@deepseek-ai/dsh-client-ui-primitives"),1),Jr=()=>null,ma=e=>{let t=Qr;for(let a of e){let n=t[a];if(n!==void 0)return n}return Jr},kn=ma(["IconPaperclipOutlineRegular","IconPaperclipOutline16"]),En=ma(["IconPanelLeftOutlineRegular","IconPanelLeftOutline16"]),Tn=ma(["IconFolderOpenOutlineRegular","IconFolderOpenOutline16"]);function fa(){return document.querySelector("[data-shell-overlay]")?.parentElement??null}var _n=null;function q(){let e=_n;if(e!==null&&e.isConnected&&e.getAttribute("data-mobile-nav")==="frame")return e;let a=document.querySelector('[data-mobile-nav="frame"]')??fa();return _n=a,a}var es="[data-sidebar-right-expand]",ts="[data-sidebar-right-toggle]";function Et(e=document,t=q()){let a=e.querySelector(ts),n=e.querySelector(es),o=typeof n?.click=="function"?n:a;return typeof o?.click=="function"?(o.click(),!0):(t===null||(t.removeAttribute("data-aionui-preview-open"),t.setAttribute("data-aionui-explorer-open","")),!1)}function Sn({toggleSidebar:e,t}){let a=()=>{Et()},[n,o]=(0,Tt.useState)(!1);return(0,Tt.useEffect)(()=>{let i=()=>{let h=q();return h!==null&&!h.hasAttribute("data-sidebar-collapsed")};o(i());let r=0,d=()=>{r===0&&(r=requestAnimationFrame(()=>{r=0,o(i())}))},p=new MutationObserver(h=>{for(let s of h){if(s.type==="attributes"){if(s.attributeName==="data-sidebar-collapsed"){d();return}continue}let l=[...s.addedNodes,...s.removedNodes];if(l.length===0||!l.every(m=>m.nodeType===Node.TEXT_NODE)){d();return}}});return p.observe(document.documentElement,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-sidebar-collapsed"]}),()=>{r!==0&&cancelAnimationFrame(r),p.disconnect()}},[]),React.createElement(React.Fragment,null,React.createElement("button",{type:"button","data-mobile-nav":"toggle","aria-label":t(n?"close":"open"),"aria-expanded":n,title:t(n?"close":"open"),onClick:()=>e()},React.createElement(En,{size:16})),React.createElement("button",{type:"button","data-mobile-nav":"files","aria-label":t("files"),title:t("files"),onClick:a},React.createElement(Tn,{size:16})))}function Cn({useInput:e,useSession:t,t:a}){let n=e(r=>r.phase!=="plain"),o=t(r=>r.subagent!==null),i=n||o;return React.createElement("button",{type:"button","data-mobile-nav":"file-upload","aria-label":a("fileUpload"),title:a("fileUpload"),disabled:i},React.createElement(kn,{size:16}))}var An=`
[data-mobile-nav="toggle"],
[data-mobile-nav="files"],
[data-mobile-nav="downloads"] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  flex: none;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  cursor: pointer;
  position: relative;
  -webkit-tap-highlight-color: transparent;
}
@media (hover: hover) {
  [data-mobile-nav="toggle"]:hover,
  [data-mobile-nav="files"]:hover,
  [data-mobile-nav="downloads"]:hover {
    background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, .06));
  }
}
[data-mobile-nav="toggle"]:active,
[data-mobile-nav="files"]:active,
[data-mobile-nav="downloads"]:active {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, .06));
}
[data-mobile-nav="toggle"]::after,
[data-mobile-nav="files"]::after {
  content: '';
  position: absolute;
  inset: -8px;
}
[data-mobile-nav="toggle"]:focus-visible,
[data-mobile-nav="files"]:focus-visible,
[data-mobile-nav="downloads"]:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #4f6ef7);
  outline-offset: 1px;
}
[data-mobile-nav="session-log-wrap"] {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
}
[data-mobile-nav="session-log"] {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  cursor: pointer;
  position: relative;
  -webkit-tap-highlight-color: transparent;
}
[data-mobile-nav="session-log"]::after {
  content: '';
  position: absolute;
  inset: -8px -6px;
}
@media (hover: hover) {
  [data-mobile-nav="session-log"]:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, .06));
  }
}
[data-mobile-nav="session-log"]:active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, .06));
}
[data-mobile-nav="session-log"][aria-expanded="true"]:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, .06));
}
[data-mobile-nav="session-log"]:disabled {
  color: var(--dsw-alias-label-dimmed, rgba(0, 0, 0, .35));
  cursor: default;
  background: transparent;
}
[data-mobile-nav="quick-settings-wrap"] {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  margin-right: 6px;
}
[data-mobile-nav="quick-settings"] {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  cursor: pointer;
  position: relative;
  -webkit-tap-highlight-color: transparent;
}
[data-mobile-nav="quick-settings"]::after {
  content: '';
  position: absolute;
  inset: -7px;
}
@media (hover: hover) {
  [data-mobile-nav="quick-settings"]:hover {
    background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, .06));
  }
}
[data-mobile-nav="quick-settings"]:active {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, .06));
}
[data-mobile-nav="quick-settings"]:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #4f6ef7);
  outline-offset: 1px;
}
[data-mobile-nav="frame"] [class*="sidebarCol"] [class*="triggerRow"]:has(> button[data-phase], > [role="status"]) [data-mobile-nav="quick-settings-wrap"] {
  display: none !important;
}
[data-mobile-nav-quick-menu] > [role="presentation"] > :first-child > [role="menuitem"] {
  display: none !important;
}
[data-mobile-nav-quick] [role="menu"] {
  visibility: hidden !important;
}
[data-mobile-nav="delete-confirm-title"] {
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: var(--dsw-alias-text-primary, rgb(15, 17, 21));
}
[data-mobile-nav="delete-confirm-desc"] {
  font-size: 12px;
  line-height: 17px;
  color: var(--dsw-alias-label-secondary, inherit);
}
[data-mobile-nav="delete-confirm-actions"] {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 2px;
}
[data-mobile-nav="delete-confirm-actions"] > button {
  height: 36px;
  padding: 0 14px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, .12));
  border-radius: 18px;
  background: transparent;
  color: var(--dsw-alias-label-primary, inherit);
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
[data-mobile-nav="delete-confirm-yes"] {
  border-color: transparent !important;
  background: var(--dsw-alias-state-error-primary, #b91c1c) !important;
  color: #ffffff !important;
}
[data-mobile-nav="delete-confirm-actions"] > button:disabled {
  opacity: .55;
  cursor: default;
}
[data-mobile-nav="delete-error"] {
  width: 100%;
  font-size: 14px;
  line-height: 20px;
  color: var(--dsw-alias-state-error-primary, #b91c1c);
}
[data-mobile-nav="delete-dialog-backdrop"] {
  position: fixed;
  inset: 0;
  z-index: 55;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(0, 0, 0, .4);
  animation: dsh-web-mobile-fade .2s var(--ds-ease-in-out, ease-in-out);
}
[data-mobile-nav="delete-dialog"] {
  position: static;
  width: min(420px, calc(100vw - 32px));
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  border-radius: 16px;
  background: rgba(248, 249, 250, .58);
  -webkit-backdrop-filter: blur(40px) saturate(1.5);
  backdrop-filter: blur(40px) saturate(1.5);
  box-shadow: rgba(0, 0, 0, .04) 0 0 0 .5px, rgba(0, 0, 0, .04) 0 3px 8px 0, rgba(0, 0, 0, .05) 0 0 20px 0;
}
@media (prefers-reduced-motion: reduce) {
  [data-mobile-nav="delete-dialog-backdrop"],
  [data-mobile-nav="delete-dialog"],
  [data-mobile-nav="file-picker-backdrop"],
  [data-mobile-nav="file-picker"] {
    animation: none !important;
  }
}
[data-mobile-nav="file-picker-backdrop"] {
  position: fixed;
  inset: 0;
  z-index: 55;
  background: transparent;
}
[data-mobile-nav="file-picker"] {
  position: fixed;
  box-sizing: border-box;
  width: max-content;
  min-width: 0;
  max-width: min(78vw, 240px);
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 5px;
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-2, #fff);
  box-shadow: rgba(0, 0, 0, .16) 0 8px 28px, rgba(0, 0, 0, .06) 0 0 0 .5px;
  animation: dsh-web-mobile-fade .12s var(--ds-ease-in-out, ease-in-out);
}
[data-mobile-nav="file-picker-option"] {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 34px;
  padding: 0 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-primary, currentColor);
  font: inherit;
  font-size: 14px;
  line-height: 1.3;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
[data-mobile-nav="file-picker-icon"] {
  flex: none;
  display: inline-flex;
  color: var(--dsw-alias-label-secondary, currentColor);
}
[data-mobile-nav="file-picker-icon"] svg {
  width: 18px;
  height: 18px;
}
[data-mobile-nav="file-picker-option"]:active {
  background: var(--dsw-alias-interactive-bg-active, rgba(127, 127, 127, .12));
}
@media (max-width: 1023px) and (pointer: coarse) {
  body:has([data-mobile-nav="frame"]:not([data-sidebar-collapsed])) [role="menu"] {
    z-index: 1400 !important;
  }
  body:has([data-mobile-nav="backdrop"])
    > div:has(> [role="dialog"][aria-modal="true"]) {
    z-index: 1400 !important;
  }
  [data-mobile-nav="delete-dialog-backdrop"] {
    z-index: 1400 !important;
  }
  [data-mobile-nav="file-picker-backdrop"] {
    z-index: 1400 !important;
  }
  [data-mobile-nav="delete-dialog"] {
    z-index: 1401 !important;
  }
  body:has([data-mobile-nav="frame"]:not([data-sidebar-collapsed]))
    [data-usage-stats-panel] {
    z-index: 1400 !important;
  }
  body:has([data-mobile-nav="frame"]:not([data-sidebar-collapsed]))
    [class*="_overlayLayer"] {
    z-index: 1400 !important;
  }
  body:has([data-sidebar-right-open][data-sidebar-right-panel="fullscreen"]) [data-mobile-nav="fab"] {
    z-index: 55 !important;
  }
  body:has([data-sidebar-right-open][data-sidebar-right-panel="fullscreen"])
    [class*="_overlayLayer"] {
    z-index: 1400 !important;
  }
}
@media (max-width: 1023px) and (pointer: coarse) {
  @media (hover: none) {
    html,
    body {
      -webkit-tap-highlight-color: transparent;
    }
    :where(button, [role="button"], [role="menuitem"], [role="menuitemradio"], [role="option"], [role="tab"], [role="treeitem"], a[href]) {
      transition: box-shadow .12s var(--ds-ease-in-out, ease-in-out), transform .12s var(--ds-ease-in-out, ease-in-out);
    }
    :where(button, [role="button"], [role="menuitem"], [role="menuitemradio"], [role="option"], [role="tab"], [role="treeitem"], a[href]):where(:active):where(:not(:disabled, [aria-disabled="true"], [aria-selected="true"], [aria-pressed="true"], [aria-checked="true"])) {
      box-shadow: inset 0 0 0 100vmax var(--dsw-alias-interactive-bg-active, color-mix(in srgb, currentColor 8%, transparent));
    }
    :where(button:has(> svg:only-child), button[aria-label]:not(:has(> span, > div))):where(:active):where(:not(:disabled, [aria-disabled="true"])) {
      transform: scale(.96);
    }
    [data-team-action] > button:active,
    [data-dsha-lineage-trigger]:active {
      box-shadow: none;
      transform: none;
    }
    @media (prefers-reduced-motion: reduce) {
      :where(button, [role="button"], [role="menuitem"], [role="menuitemradio"], [role="option"], [role="tab"], [role="treeitem"], a[href]) {
        transition: none;
      }
      :where(button:has(> svg:only-child), button[aria-label]:not(:has(> span, > div))):where(:active) {
        transform: none;
      }
    }
  }
}
[data-mobile-nav="fab"] {
  position: absolute;
  top: calc(env(safe-area-inset-top, 0px) + 12px);
  left: 10px;
  z-index: 21;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  padding: 0;
  border: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, .12));
  border-radius: 50%;
  background: var(--dsw-alias-button-floating-fill, #ffffff);
  color: var(--dsw-alias-label-primary, inherit);
  cursor: pointer;
  box-shadow: 0 2px 12px rgba(0, 0, 0, .18);
  -webkit-tap-highlight-color: transparent;
}
[data-mobile-nav="fab"]::after {
  content: '';
  position: absolute;
  inset: -3px;
}
@media (hover: hover) {
  [data-mobile-nav="fab"]:hover {
    background: var(--dsw-alias-button-floating-hover, rgba(0, 0, 0, .08));
  }
}
[data-mobile-nav="fab"]:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #4f6ef7);
  outline-offset: 2px;
}
[data-mobile-nav="backdrop"] {
  position: absolute;
  inset: 0;
  z-index: 1250;
  background: rgba(0, 0, 0, .45);
  cursor: pointer;
  animation: dsh-web-mobile-fade .2s var(--ds-ease-in-out, ease-in-out);
  transition: opacity .2s var(--ds-ease-in-out, ease-in-out);
  -webkit-tap-highlight-color: transparent;
}
@keyframes dsh-web-mobile-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  [data-mobile-nav="backdrop"] {
    animation: none !important;
    transition: none !important;
  }
}
@keyframes dsh-web-mobile-sheet-in {
  from {
    transform: translateY(14px) scale(.98);
  }
  to {
    transform: none;
  }
}
@keyframes dsh-web-mobile-sheet-up {
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
`;var Ln=`
@media (max-width: 1023px) and (pointer: coarse) {
  html,
  body {
    touch-action: pan-y pinch-zoom !important;
    overscroll-behavior-x: none !important;
    -webkit-text-size-adjust: 100% !important;
    text-size-adjust: 100% !important;
  }
  html,
  body {
    height: 100% !important;
    overflow: hidden !important;
    overscroll-behavior: none !important;
    background: var(--dsw-alias-bg-base, #fff) !important;
  }
  html [data-mobile-nav="frame"] {
    box-sizing: border-box !important;
    position: relative !important;
    height: var(--dsha-mobile-visible-vh, 100%) !important;
    grid-template-columns: 0 minmax(0, 1fr) 0 !important;
    padding-top: env(safe-area-inset-top, 0px) !important;
    padding-bottom: env(safe-area-inset-bottom, 0px) !important;
  }
  html [data-mobile-nav="frame"] > [class*="centerCol"] {
    grid-column: 2 !important;
    grid-row: 1 !important;
  }
  html [data-mobile-nav="frame"] > [data-sidebar-mask] {
    display: none !important;
  }
  [data-mobile-nav="frame"] > [class*="sidebarCol"] {
    position: absolute !important;
    inset: 0 auto 0 0 !important;
    visibility: visible !important;
    width: min(88vw, 280px) !important;
    z-index: 1300 !important;
    transform: translateX(-110%);
    transition: transform .28s var(--ds-ease-in-out, ease-in-out);
    padding-top: env(safe-area-inset-top, 0px) !important;
    border-right: none !important;
    background: var(--dsw-specific-sidebar-fill, #f9fafb);
    touch-action: pan-y pinch-zoom !important;
  }
  body[data-dsh-bg] [data-mobile-nav="frame"] > [class*="sidebarCol"] {
    background: var(--dsw-static-neutral-bluish-50, #f9fafb);
  }
  body[data-ds-dark-theme][data-dsh-bg] [data-mobile-nav="frame"] > [class*="sidebarCol"] {
    background: var(--dsw-static-neutral-bluish-900, #1b1b1c);
  }
  [data-mobile-nav="frame"][data-sidebar-collapsed] > [class*="sidebarCol"] {
    width: min(88vw, 280px) !important;
    transform: translateX(-110%) !important;
  }
  [data-mobile-nav="frame"]:not([data-sidebar-collapsed]) > [class*="sidebarCol"] {
    transform: none !important;
  }
  html [data-mobile-nav="frame"][data-sidebar-collapsed] [data-pane="sidebar"] [data-dsh-responsive-part="sidebar-toggle"],
  html [data-mobile-nav="frame"] [data-dsh-responsive-part="sidebar-toggle"],
  html [data-mobile-nav="frame"] [class*="hHd-Xa_toggle"]:is([aria-label*="sidebar" i], [aria-label*="侧边栏"]),
  html [data-mobile-nav="frame"] [data-conversation-header-leading] button[aria-label*="sidebar" i],
  html [data-mobile-nav="frame"] [data-conversation-header-leading] button[aria-label*="侧边栏"],
  html [data-mobile-nav="frame"] [data-shell-leading] button[aria-label*="sidebar" i],
  html [data-mobile-nav="frame"] [data-shell-leading] button[aria-label*="侧边栏"] {
    display: none !important;
  }
  [data-sidebar-right-panel="fullscreen"] {
    padding-top: env(safe-area-inset-top, 0px) !important;
  }
  [data-sidebar-right-open][data-sidebar-right-panel="fullscreen"] {
    z-index: 10 !important;
  }
  body[data-dsh-bg] [data-sidebar-right-open][data-sidebar-right-panel="fullscreen"] {
    background-color: var(--dsw-static-neutral-bluish-00, #fff);
  }
  body[data-ds-dark-theme][data-dsh-bg] [data-sidebar-right-open][data-sidebar-right-panel="fullscreen"] {
    background-color: var(--dsw-static-neutral-bluish-950, #151517);
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-sidebar-right-panel] [data-dockkit-split-button],
    [data-sidebar-right-panel] span:has(> [data-dockkit-split-button]),
    [data-sidebar-right-panel] [data-sidebar-right-mode="push"] {
      display: none !important;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    [data-mobile-nav="frame"] > [class*="sidebarCol"] {
      transition: none !important;
    }
  }
  [data-side="sidebar"],
  [data-side="details"] {
    display: none !important;
  }
  [data-phase] [class*="_scrollBody"] {
    scrollbar-gutter: auto !important;
    scrollbar-width: none;
    overscroll-behavior: contain;
  }
  [data-phase] [class*="_scrollBody"]::-webkit-scrollbar {
    display: none !important;
    width: 0;
    height: 0;
  }
  [data-mobile-nav="frame"] [data-phase] [class*="_scrollBody"] {
    margin-top: calc(-1 * var(--mobile-nav-header-h, 0px)) !important;
    padding-top: var(--mobile-nav-header-h, 0px) !important;
  }
  html[data-mobile-nav-selecting] [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) {
    pointer-events: none !important;
  }
  [data-phase] [class*="_actions"] {
    overflow: hidden;
  }
  [data-phase] [class*="_actions"] [class*="_timeEnd"] {
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap !important;
  }
  @media (hover: none), (pointer: coarse) {
    [data-phase] [role="tooltip"],
    [data-phase] [class*="_actions"] [class*="_bubble"] {
      display: none !important;
      visibility: hidden !important;
      opacity: 0 !important;
      pointer-events: none !important;
    }
  }
  [data-phase]
    [class*="_scroll"]:not([class*="_scrollBody"]):not(:has([data-composer-input])):has(p) {
    padding-left: 20px;
    padding-right: 20px;
    font-size: var(--dsw-font-markdown-base-font-size, var(--dsh-content-font-size, 14px)) !important;
  }
  [data-phase]
    [class*="_scroll"]:not([class*="_scrollBody"]):not(:has([data-composer-input])):has(p) p,
  [data-phase]
    [class*="_scroll"]:not([class*="_scrollBody"]):not(:has([data-composer-input])):has(p) li,
  [data-phase]
    [class*="_scroll"]:not([class*="_scrollBody"]):not(:has([data-composer-input])):has(p) [
      class*="_text_"
    ] {
    font-size: inherit !important;
  }
  [data-phase] table {
    width: 100%;
    max-width: 100%;
  }
  [data-phase] th,
  [data-phase] td {
    max-width: none;
    min-width: 0;
  }
  [data-phase] [class*="_scroll"]:not([class*="_scrollBody"]) img {
    width: auto !important;
    max-width: 100% !important;
    height: auto !important;
    max-height: 220px !important;
    max-height: min(40dvh, 220px) !important;
  }
  [data-phase] [class*="_userStack"],
  [data-phase] [class*="_userStack"] [class*="_bubble"] {
    box-sizing: border-box;
    width: fit-content;
    max-width: 100%;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) {
    box-sizing: border-box;
    container-type: inline-size;
    container-name: dsh-mobile-composer;
    flex-wrap: nowrap;
    gap: 3px;
    padding-left: 6px;
    padding-right: 6px;
    overflow: visible;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]):has([class*="_primary"] ~ [class*="_primary"]) {
    flex-wrap: wrap;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]):has([class*="_primary"] ~ [class*="_primary"]) > [class*="_trailing"] > [class*="_primary"]:has(~ [class*="_primary"]) {
    margin-right: 8px;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > :first-child {
    flex: 0 1 auto;
    min-width: 0;
    gap: 8px;
    overflow: visible;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] {
    flex: 1 1 auto;
    min-width: 0;
    gap: 3px;
    overflow: visible;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_tools"] > [class*="_modes"] {
    flex: 0 1 auto;
    min-width: 0;
    max-width: none;
    gap: 0;
    overflow: visible;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_tools"] > [class*="_modes"] > [class*="_trigger"] {
    flex: 1 1 auto;
    min-width: 28px;
    max-width: 100%;
    display: flex !important;
    overflow: hidden;
    padding: 0 !important;
    gap: 0 !important;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_tools"] > [class*="_modes"] > [class*="_trigger"] > [class*="_triggerLabel"] {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap !important;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_tools"] > [class*="_modes"] > :not([class*="_trigger"]) {
    flex: 0 1 auto;
    min-width: 34px;
    max-width: max-content;
    overflow: visible;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_tools"] > [class*="_modes"] > [class*="_wrap"] > [class*="_chip"] {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap !important;
  }
  @container dsh-mobile-composer (max-width: 359px) {
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_tools"] > [class*="_modes"] > [class*="_trigger"] > [class*="_triggerLabel"] {
      display: none !important;
    }
  }
  [data-mobile-nav="frame"] [data-phase] [class*="iWlSmW_trigger"] {
    padding: 0 !important;
    gap: 0 !important;
  }
  [data-mobile-nav="frame"] [data-phase] [class*="iWlSmW_triggerIcon"] svg {
    width: 16px !important;
    height: 16px !important;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_root"]:has(> [class*="_trigger"][aria-haspopup="menu"]) {
    flex: 0 1 auto;
    min-width: 0;
    overflow: visible;
  }
  @container dsh-mobile-composer (max-width: 359px) {
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_root"]:has(> [class*="_trigger"][aria-haspopup="menu"]) {
      flex-basis: auto;
    }
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_root"]:has(> [class*="_trigger"][aria-haspopup="menu"]) > [class*="_trigger"] {
    display: flex !important;
    width: 100%;
    max-width: 100%;
    min-width: 0;
    overflow: hidden;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_root"]:has(> [class*="_trigger"][aria-haspopup="menu"]) > [class*="_trigger"] > [class*="_triggerLabel"] {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap !important;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_root"]:has(> [class*="_trigger"]):not(:has(> [class*="_trigger"][aria-haspopup="menu"])) {
    flex: 0 0 auto;
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [class*="_7KE1Ra_menu"][role="menu"]:has(> [role="menuitemradio"]) {
      width: min(208px, calc(100vw - 32px)) !important;
      min-width: 0 !important;
      max-width: calc(100vw - 32px) !important;
    }
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > :first-child > :not([class*="_add"]) {
    flex-shrink: 1;
    min-width: 0;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] > :not([class*="_primary"]) {
    flex-shrink: 1;
    min-width: 0;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > :first-child > [class*="_add"] {
    flex: none;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] > [class*="_root"] {
    flex: none;
    min-width: 0;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"]:has([class*="_trigger"][aria-haspopup="menu"]) {
    justify-content: flex-end;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"]:has([class*="_trigger"][aria-haspopup="menu"]) > :first-child {
    margin-left: auto;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] > [class*="_root"]:has(> [class*="_trigger"][aria-haspopup="dialog"]) {
    margin-right: 0px;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] [class*="_root"]:has(> [class*="_trigger"][aria-haspopup="menu"]) {
    margin-left: auto;
    margin-right: -4px;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] > [class*="_root"]:has(> [class*="_trigger"][aria-haspopup="dialog"]) > [class*="_trigger"] {
    width: 28px;
    height: 34px;
    padding: 0;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"]:not(:has([class*="_trigger"][aria-haspopup="menu"])) > [class*="_root"]:has(> [class*="_trigger"][aria-haspopup="dialog"]) {
    margin-left: auto;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"]:not(:has([class*="_trigger"][aria-haspopup="menu"])) > [data-mobile-nav="stats-ring-reserve"] {
    margin-left: auto !important;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"]:not(:has([class*="_trigger"][aria-haspopup="menu"])) > [class*="_primary"] {
    margin-left: 0;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] > [class*="_primary"] {
    flex: none;
    margin-left: auto;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"]:has([class*="_trigger"][aria-haspopup="menu"], > [class*="_root"] > [class*="_trigger"][aria-haspopup="dialog"]) > [class*="_primary"] {
    margin-left: 0;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]):has([class*="_primary"] ~ [class*="_primary"]) > [class*="_trailing"] {
    justify-content: flex-end;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]):has([class*="_primary"] ~ [class*="_primary"]) > [class*="_trailing"] > [class*="_primary"] {
    margin-left: 0;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] > [class*="_primary"] {
    box-sizing: border-box !important;
    width: 28px !important;
    min-width: 28px !important;
    height: 28px !important;
    min-height: 28px !important;
    padding: 0 !important;
    border-radius: 50% !important;
  }
  [class*="_trailing"] > [class*="_primary"] {
    box-sizing: border-box !important;
    width: 28px !important;
    min-width: 28px !important;
    height: 28px !important;
    min-height: 28px !important;
    padding: 0 !important;
    border-radius: 50% !important;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] > [class*="_primary"] svg {
    width: 16px !important;
    height: 16px !important;
  }
  [class*="_trailing"] > [class*="_primary"] svg {
    width: 16px !important;
    height: 16px !important;
  }
  [data-phase] [class*="_dock"] [class*="_trigger"][aria-haspopup="dialog"] {
    position: relative;
  }
  [data-phase] [class*="_dock"] [class*="_trigger"][aria-haspopup="dialog"]::after {
    content: '';
    position: absolute;
    inset: -4px;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] [data-seat-root] {
    flex: 1 1 auto;
    justify-content: flex-end;
    position: static !important;
  }
  [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] [data-seat-root] > [data-seat-panel] {
    left: 0 !important;
    right: 0 !important;
    max-width: min(100%, 420px) !important;
    transform: none !important;
    margin-left: auto !important;
    margin-right: auto !important;
  }
  @media (max-height: 700px) {
    [data-seat-model-menu] {
      max-height: min(220px, calc(50vh - 110px)) !important;
    }
  }
  @media (orientation: portrait) and (max-height: 505px) {
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] [data-seat-root] > [data-seat-panel] {
      max-height: calc(50dvh - 45px) !important;
      overflow-y: auto !important;
      overscroll-behavior: contain !important;
    }
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] [data-seat-root] > [data-seat-panel] > * {
      flex: 0 0 auto !important;
    }
  }
  @media (orientation: landscape) {
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] [data-seat-root] > [data-seat-panel] {
      position: fixed !important;
      left: 16px !important;
      right: 16px !important;
      bottom: 12px !important;
      top: auto !important;
      transform: none !important;
      margin: 0 auto !important;
      max-width: min(100%, 420px) !important;
    }
  }
  [data-composer-card] [data-mobile-nav="file-upload"] {
    flex: 0 0 auto !important;
    width: 28px !important;
    min-width: 28px !important;
    max-width: 28px !important;
    height: 28px !important;
    min-height: 28px !important;
    padding: 0 !important;
    position: relative !important;
    margin: 0 0 0 -8px !important;
    display: grid !important;
    place-items: center;
    border: 0 !important;
    border-radius: 999px;
    background: transparent;
    color: inherit;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  [data-composer-card] [data-mobile-nav="file-upload"]::before {
    content: '';
    position: absolute;
    inset: 3px;
    border-radius: 999px;
    background: transparent;
    transition: background .12s ease;
  }
  [data-composer-card] [data-mobile-nav="file-upload"]::before {
    background: transparent !important;
  }
  [data-composer-card] [data-mobile-nav="file-upload"]:hover,
  [data-composer-card] [data-mobile-nav="file-upload"]:active,
  [data-composer-card] [data-mobile-nav="file-upload"]:focus-visible {
    background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, .06));
    box-shadow: none !important;
    outline: none !important;
    border-color: transparent !important;
  }
  [data-mobile-nav="frame"] [data-phase] header button,
  [data-mobile-nav="frame"] [data-phase] header [role="tab"],
  [data-mobile-nav="frame"] [data-phase] header [role="menuitem"],
  [data-mobile-nav="frame"] [data-phase] header [role="button"],
  [data-mobile-nav="frame"] [data-phase] header [tabindex],
  [data-composer-card] button,
  [data-composer-card] [role="button"],
  [data-composer-card] [tabindex] {
    -webkit-tap-highlight-color: transparent;
  }
  body[data-ds-dark-theme] [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]),
  html[data-ds-dark-theme] [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) {
    background-color: var(--dsw-alias-bg-base, #151517) !important;
  }
  body[data-ds-dark-theme][data-dsh-bg] [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) {
    background-color: var(--dsw-static-neutral-bluish-950, #151517) !important;
  }
  [data-mobile-nav="frame"] [data-phase] header button:active,
  [data-mobile-nav="frame"] [data-phase] header [role="tab"]:active {
    filter: brightness(.92);
  }
  [data-composer-card] [data-mobile-nav="file-upload"]::after {
    content: '';
    position: absolute;
    inset: -7px;
    border-radius: 999px;
  }
  [data-composer-card] [data-mobile-nav="file-upload"]:disabled {
    opacity: 0.38;
    cursor: default;
  }
  [data-composer-card]:not(:has(input[type=file])) [data-mobile-nav="file-upload"] {
    display: none !important;
  }
  [data-mobile-nav="frame"] [data-phase="active"] [data-composer-card] {
    padding-top: 2px !important;
    gap: 4px !important;
  }
  [data-mobile-nav="frame"] [data-phase="active"] [data-composer-card] [class*="_row"] {
    padding: 0 8px !important;
  }
  [data-mobile-nav="frame"] [data-phase="active"] [data-composer-card] [data-composer-input],
  [data-mobile-nav="frame"] [data-phase="active"] [data-composer-card] [class*="_scroll"] {
    min-height: 28px !important;
    padding-top: 2px !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) {
    padding-left: 0 !important;
    padding-right: 8px !important;
    position: relative !important;
    background: var(--dsw-alias-bg-layer-1, #fff) !important;
    z-index: 30 !important;
  }
  [data-mobile-nav="frame"] [class*="_composerSeat"],
  div[class*="_frame"] [class*="_composerSeat"],
  [data-mobile-nav="frame"] [data-phase] [class*="_composerSeat"] {
    padding-bottom: 2px !important;
  }
  [data-mobile-nav="frame"] [class*="_composerSeat"] [class*="_root"]:has(> [class*="_card"]),
  div[class*="_frame"] [class*="_composerSeat"] [class*="_root"]:has(> [class*="_card"]),
  [data-mobile-nav="frame"] [data-phase] [class*="_composerSeat"] [class*="_root"]:has(> [class*="_card"]) {
    padding-bottom: 2px !important;
  }
  [data-phase="active"] [data-conversation-scroll] > [data-composer-seat] {
    margin-top: auto !important;
  }
  [data-mobile-nav="frame"][data-mobile-nav-composer-tight] [class*="_composerSeat"] {
    z-index: 31 !important;
  }
  @media (orientation: landscape) {
    [data-mobile-nav="frame"][data-mobile-nav-composer-tight] [class*="_composerSeat"] [data-composer-dock],
    [data-mobile-nav="frame"][data-mobile-nav-composer-tight] [class*="_composerSeat"] [data-composer-stats] {
      display: none !important;
    }
  }
  [data-mobile-nav="frame"] [data-phase] header[class*="_headerHidden"] {
    display: none;
  }
  [data-mobile-nav="frame"] [data-phase] header[class*="headerBlank"] {
    display: none;
  }
  [data-mobile-nav="frame"] [data-phase] header:not(:has([class*="_headerLeading"])) [class*="_headerActions"] [class*="_root"]:not([class*="_switcherRoot"]):has(> button[class*="_trigger"]) {
    position: static !important;
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] [data-phase] header [class*="_tabs"] {
      padding-left: 8px !important;
      margin-top: 0 !important;
      margin-bottom: 0 !important;
    }
    html body [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [data-conversation-tabs][role="tablist"] > button[role="tab"],
    html body [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [data-conversation-tabs] > button[class*="_tab"]:not([class*="_tabs"]) {
      padding: 6px 0 3px !important;
    }
    html body [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [data-conversation-tabs][role="tablist"],
    html body [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [data-conversation-tabs][role="tablist"] {
      margin-top: -8px !important;
    }
    html body [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) {
      grid-template-rows: auto auto !important;
      row-gap: 3.5px !important;
    }
    html body [data-mobile-nav="frame"] [data-phase] header [role="tablist"] {
      min-height: 0 !important;
      height: 21px !important;
      align-items: flex-end !important;
    }
    html [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_titleRow"] {
      height: auto !important;
      min-height: 0 !important;
    }
    html [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_tab"]:not([class*="_tabs"]) {
      padding-top: 0 !important;
      align-self: flex-end !important;
    }
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) > :first-child {
    display: flex !important;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    gap: 2px;
    padding-left: 40px;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) > :first-child > :first-child {
    display: flex !important;
    align-items: center;
    flex: 1 1 auto;
    min-width: 0;
    gap: 2px;
  }
  [data-mobile-nav="toggle"] {
    position: absolute !important;
    left: 8px !important;
    top: 12px !important;
    z-index: 2 !important;
  }
  [data-mobile-nav="files"] {
    position: absolute !important;
    right: 8px !important;
    left: auto !important;
    top: 12px !important;
    z-index: 2 !important;
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="files"] {
      right: 4px !important;
    }
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_headerActions"] {
    display: flex !important;
    align-items: center;
    box-sizing: border-box;
    flex: 0 1 auto;
    min-width: 0;
    max-width: calc(100% - 32px);
    margin-left: auto;
    justify-content: flex-end;
    gap: 2px;
  }
  [data-mobile-nav="frame"] [data-phase] header [class*="_crumbs"] {
    flex: 1 1 0;
    min-width: 30%;
    max-width: none;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap !important;
  }
  [data-mobile-nav="frame"] [data-phase] header [class*="_label"]:has(> svg) {
    order: 1;
    flex: 0 1 auto;
    min-width: 0;
    max-width: min(38vw, 220px);
    display: block;
    position: relative;
    box-sizing: border-box;
    padding-left: 18px;
    padding-right: 2px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap !important;
  }
  [data-mobile-nav="frame"] [data-phase] header [class*="_label"]:has(> svg) > svg {
    position: absolute !important;
    left: 0 !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
  }
  [data-mobile-nav="frame"] [data-phase] header [class*="_root"]:not([class*="_switcherRoot"]):has(> button[class*="_trigger"]) {
    order: 2;
    flex: 0 0 auto;
    min-width: 0;
    max-width: min(40vw, 180px);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap !important;
  }
  [data-mobile-nav="frame"] [data-phase] header [class*="_root"]:not([class*="_switcherRoot"]):has(> button[class*="_trigger"]) > button {
    min-width: 0;
    max-width: 100%;
  }
  [data-mobile-nav="frame"] [data-phase] header [class*="_root"]:not([class*="_switcherRoot"]):has(> button[class*="_trigger"]) > button > * {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  [data-mobile-nav="frame"] [data-phase] header [class*="_root"]:not([class*="_switcherRoot"]):has(> button[class*="_trigger"]) > button,
  [data-mobile-nav="frame"] [data-phase] header [class*="_root"]:not([class*="_switcherRoot"]):has(> button[class*="_trigger"]) > button * {
    white-space: nowrap !important;
  }
  [data-mobile-nav="frame"] [data-phase] header [class*="_crumbs"] [class*="_separator"] {
    display: none !important;
  }
  [data-mobile-nav="frame"] [data-phase] header [class*="_headerUtilities"] {
    overflow: visible !important;
    height: 30px !important;
    min-height: 0 !important;
  }
  [data-mobile-nav="frame"] [data-phase] header [class*="_headerUtilities"] [class*="nL4_yW_moreButton"] {
    display: none !important;
  }
  [data-mobile-nav="frame"] [data-phase] header [data-mobile-nav="files"] {
    width: 28px;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) > :first-child > :last-child {
    display: none !important;
  }
  [data-mobile-nav="frame"] [data-phase] header [role="tablist"] {
    flex-wrap: nowrap;
    gap: 0 16px;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scroll-snap-type: x proximity;
    touch-action: pan-x;
    scrollbar-width: none;
  }
  [data-mobile-nav="frame"] [data-phase] header [role="tablist"]::-webkit-scrollbar {
    display: none;
  }
  [data-mobile-nav="frame"] [data-phase] header [role="tablist"] > button {
    flex-shrink: 0;
    white-space: nowrap;
    scroll-snap-align: start;
  }
  [data-mobile-nav="frame"] [data-phase] header:has(> *) {
    min-height: 0 !important;
    grid-template-rows: minmax(36px, auto) minmax(32px, auto) !important;
  }
  [data-mobile-nav="frame"] [data-phase] header [role="tab"] {
    min-height: 32px !important;
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] [data-phase] header:has(> *) {
      grid-template-rows: minmax(36px, auto) minmax(26px, auto) !important;
    }
    [data-mobile-nav="frame"] [data-phase] header [role="tab"] {
      min-height: 26px !important;
    }
  }
  @media (max-height: 480px) and (orientation: landscape) {
    [data-mobile-nav="frame"] [data-phase] header:has(> *) {
      grid-template-rows: minmax(36px, auto) minmax(24px, auto) !important;
    }
    [data-mobile-nav="frame"] [data-phase] header [role="tab"] {
      min-height: 24px !important;
    }
  }
  [data-mobile-nav="frame"] [data-phase] header [class*="_titleCluster"] {
    padding-right: 0 !important;
    margin-right: 46px !important;
  }
  @media (max-width: 559px) {
    [data-mobile-nav="frame"] [data-phase] header [class*="_crumbs"] {
      padding-right: 8px;
    }
  }
  @media (max-width: 359px) {
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_crumbs"] [class*="_root"]):has([class*="_headerActions"] [class*="_root"]) [class*="_label"]:has(> svg) {
      display: none !important;
    }
  }
  [data-mobile-nav="frame"] [data-phase] header [class*="_menu"] {
    left: auto !important;
    right: 8px !important;
    width: min(336px, calc(100vw - 16px));
    max-width: none;
    max-height: min(420px, calc(100vh - 120px));
    max-height: min(420px, calc(100dvh - 120px));
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) {
    padding-left: 8px !important;
    padding-right: 8px !important;
    padding-top: 0 !important;
    min-height: 0 !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) > :first-child {
    flex-wrap: nowrap !important;
    align-items: center !important;
    gap: 0 !important;
    padding-left: 32px !important;
    padding-right: 0 !important;
    padding-top: 0 !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [data-mobile-nav="toggle"] {
    top: 6px !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_headerLeading"] {
    padding: 0 !important;
    padding-left: 32px !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]):has(> [data-conversation-header-leading]) > [data-conversation-header-leading] {
    width: auto !important;
    min-width: 0 !important;
    padding: 0 !important;
    gap: 0 !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]):has(> [data-conversation-header-leading]) [data-slot="conversation.header.leading"] {
    display: none !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]):has(> [data-conversation-header-leading]) [class*="_titleRow"] {
    box-sizing: border-box !important;
    padding-left: 32px !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) > :first-child > :first-child {
    flex: 0 0 auto !important;
    width: auto !important;
    min-width: 0 !important;
    gap: 0 !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_titleCluster"] :is(button, [role="button"]):not([class*="QsffPG_root"] button):not([class*="ZKlsPq_root"] button) {
    min-width: 0 !important;
    min-height: 0 !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_titleCluster"] {
    display: flex !important;
    flex-wrap: nowrap !important;
    flex: 1 1 auto !important;
    width: auto !important;
    max-width: none !important;
    min-width: 0 !important;
    min-height: 40px !important;
    gap: 0 4px !important;
    justify-content: flex-start !important;
    align-items: center !important;
    overflow-x: auto !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_titleCluster"] > [class*="_crumbs"] {
    flex: 1 1 auto !important;
    width: auto !important;
    min-width: 72px !important;
    max-width: none !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    min-height: 0 !important;
    padding-right: 0 !important;
    overflow: visible !important;
    white-space: nowrap !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_crumbs"] [class*="_crumbCurrent"] {
    flex: 0 1 auto !important;
    width: auto !important;
    min-width: 0 !important;
    max-width: 100px !important;
    overflow-x: auto !important;
    overflow-y: hidden !important;
    text-overflow: clip !important;
    white-space: nowrap !important;
    text-align: left !important;
    justify-content: flex-start !important;
    touch-action: pan-x !important;
    overscroll-behavior-x: contain !important;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_crumbs"] [class*="_crumbCurrent"]::-webkit-scrollbar {
    display: none;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_crumbs"] [class*="_crumbSeg"] > button {
    flex: 0 1 auto !important;
    min-width: 0 !important;
    max-width: 80px !important;
    overflow-x: hidden !important;
    overflow-y: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
    text-align: left !important;
    touch-action: pan-x !important;
    overscroll-behavior-x: contain !important;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_crumbs"] [class*="_crumbSeg"] {
    flex: 0 1 auto !important;
    min-width: 0 !important;
    justify-content: flex-start !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_headerActions"] {
    flex: 0 0 auto !important;
    width: auto !important;
    max-width: none !important;
    min-height: 36px !important;
    margin-left: auto !important;
    padding: 0 !important;
    border-top: 0 !important;
    justify-content: flex-end !important;
    gap: 4px !important;
    overflow-x: auto !important;
    scrollbar-width: none;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_headerActions"]::-webkit-scrollbar {
    display: none;
  }
  [data-mobile-nav="frame"] [data-phase] [data-mobile-nav="stats"] {
    justify-content: flex-start !important;
    gap: 6px !important;
  }
  [data-mobile-nav="frame"] [data-phase] [data-mobile-nav="stats"] [class*="_sep"] {
    margin: 0 2px !important;
  }
  [data-mobile-nav="frame"] [data-phase] [data-mobile-nav="stats"] [class*="_pill"] {
    padding-left: 6px !important;
    padding-right: 6px !important;
  }
  [data-mobile-nav="frame"] [data-phase] [data-composer-dock]:has([data-composer-stat]) {
    gap: 8px !important;
  }
  [data-mobile-nav="frame"] [data-phase] [data-composer-dock] > [data-mobile-nav="stats"] {
    flex: 1 1 auto !important;
    width: auto !important;
    gap: 12px !important;
  }
  [data-mobile-nav="frame"] [data-phase] [data-composer-dock] [data-composer-stat] {
    margin: 0 !important;
  }
  [data-mobile-nav="frame"] [data-phase] [data-composer-dock] [data-composer-stat] [class*="_pill"] {
    padding-right: 0 !important;
  }
  [data-mobile-nav="frame"] [data-phase] [data-composer-dock] [data-composer-stat] [class*="_pill"] {
    padding-left: 0 !important;
  }
  [data-mobile-nav="frame"] [data-phase] [data-composer-dock] > :not([data-mobile-nav]):not(:has([data-composer-stat])):has(circle[stroke-dasharray]) {
    flex: 0 0 auto !important;
    margin-left: auto !important;
  }
  [data-mobile-nav="frame"] [data-phase] [data-composer-dock] > :not([data-mobile-nav]):not(:has([data-composer-stat])):has(circle[stroke-dasharray]) button {
    padding: 0 !important;
    gap: 0 !important;
    position: relative !important;
  }
  [data-mobile-nav="frame"] [data-phase] [data-composer-dock] > :not([data-mobile-nav]):not(:has([data-composer-stat])):has(circle[stroke-dasharray]) button::after {
    content: "";
    position: absolute;
    inset: -8px -6px;
  }
  [data-mobile-nav="frame"] [data-phase] [data-composer-dock] > :not([data-mobile-nav]):not(:has([data-composer-stat])):has(circle[stroke-dasharray]) button > span {
    display: none !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [data-mobile-nav="files"] {
    width: 36px !important;
    height: 36px !important;
    flex: 0 0 36px !important;
    top: 2px !important;
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [data-mobile-nav="files"] {
      width: 30px !important;
      height: 30px !important;
      flex: 0 0 30px !important;
      top: 5px !important;
    }
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_titleRow"] > [class*="_headerCorner"] {
    display: none !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) > :first-child > :last-child[class*="_headerCorner"] {
    display: flex !important;
    flex: 0 0 auto !important;
    margin-left: 4px !important;
    margin-right: 0 !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_headerCorner"] button {
    width: 36px !important;
    height: 36px !important;
    min-width: 36px !important;
    min-height: 36px !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_headerUtilities"] {
    display: none !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [role="tablist"] {
    width: 100% !important;
    margin-top: 4px !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) {
    position: relative !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [role="tablist"] {
    padding-right: 8px !important;
    box-sizing: border-box !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [data-team-action][class*="_root"] {
    flex: 0 1 auto !important;
    min-width: 28px !important;
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [data-team-action][class*="_root"] {
      left: 3px !important;
    }
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_headerActions"] div:has(> button[class*="_trigger"] > [class*="_count"]) {
      order: 9 !important;
    }
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_headerActions"] button[class*="_trigger"] > [class*="_count"] {
      display: none !important;
    }
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_menu"]:not([class*="_menuAnchor"]) {
    position: fixed !important;
    left: 8px !important;
    right: 8px !important;
    top: calc(env(safe-area-inset-top, 0px) + 80px) !important;
    bottom: auto !important;
    width: auto !important;
    max-width: none !important;
    max-height: calc(100vh - 96px) !important;
    max-height: calc(100dvh - 96px) !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [data-team-action] [class*="_panel"] {
    position: fixed !important;
    left: 8px !important;
    right: 8px !important;
    top: calc(env(safe-area-inset-top, 0px) + 80px) !important;
    bottom: auto !important;
    width: auto !important;
    max-width: none !important;
    max-height: calc(100vh - 200px) !important;
    max-height: calc(100dvh - 200px) !important;
    white-space: normal !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="ZKlsPq_root"] {
    position: absolute !important;
    left: 104px !important;
    right: 8px !important;
    bottom: 0 !important;
    height: 21px !important;
    min-height: 21px !important;
    align-items: stretch !important;
    z-index: 3 !important;
    margin: 0 auto !important;
    width: max-content !important;
    min-width: 0 !important;
    max-width: min(32vw, 116px) !important;
    flex: 0 0 auto !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="ZKlsPq_root"] > button {
    height: 21px !important;
    min-height: 21px !important;
    line-height: 16px !important;
    padding: 0 4px 5px !important;
    align-items: center !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]):has([role="tablist"] button:nth-of-type(3)) [class*="ZKlsPq_root"]:not([class*="_switcherRoot"]),
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]):has([role="tablist"] > button:nth-child(3)) [class*="ZKlsPq_root"]:not([class*="_switcherRoot"]) {
    left: auto !important;
    right: 8px !important;
    margin: 0 !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]),
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) * {
    scrollbar-width: none !important;
    -ms-overflow-style: none !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"])::-webkit-scrollbar,
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) *::-webkit-scrollbar {
    display: none !important;
    width: 0 !important;
    height: 0 !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_switcherRoot"] {
    max-width: min(46vw, 180px) !important;
    overflow: hidden !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_switcherRoot"] > button {
    max-width: 100% !important;
    min-width: 0 !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="ZKlsPq_root"][class*="_switcherRoot"] {
    position: absolute !important;
    left: auto !important;
    right: 8px !important;
    top: 48px !important;
    bottom: auto !important;
    margin: 0 !important;
    transform: none !important;
    z-index: 3 !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="ZKlsPq_root"]:not([class*="_switcherRoot"]) {
    position: absolute !important;
    left: auto !important;
    right: 8px !important;
    top: 48px !important;
    bottom: auto !important;
    margin: 0 !important;
    transform: none !important;
    z-index: 3 !important;
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="ZKlsPq_root"]:not([class*="_switcherRoot"]),
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="ZKlsPq_root"][class*="_switcherRoot"] {
      top: auto !important;
      bottom: -2px !important;
    }
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="SVAs4q_label"] {
      position: relative !important;
      margin-right: 2px !important;
      flex: 0 1 auto !important;
      min-width: 0 !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      border-radius: 999px !important;
    }
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="SVAs4q_label"]::before {
      content: '' !important;
      position: absolute !important;
      inset: -1px -5px !important;
      border-radius: 999px !important;
      background: transparent !important;
      pointer-events: none !important;
    }
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [data-team-action][class*="_root"] > button,
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="VoX2oq_trigger"] {
      padding-left: 2px !important;
    }
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) > [class*="_titleCluster"],
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_titleCluster"] > [class*="_headerActions"] {
    position: static !important;
  }
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="ZKlsPq_root"] span:not([class*="_separator"]) {
    display: block !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
    min-width: 0 !important;
    max-width: 100% !important;
  }
  @media (max-width: 767px) {
    [data-mobile-nav="frame"] [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) {
      --dsh-composer-model-text-display: none;
      --dsh-composer-model-icon-display: block;
    }
    [data-mobile-nav="frame"] [data-phase] [class*="_7KE1Ra_trigger"] {
      padding: 0 !important;
      gap: 0 !important;
    }
    [data-mobile-nav="frame"] [data-phase] [class*="_7KE1Ra_chevron"] {
      margin-left: 0 !important;
    }
  }
  [data-mobile-nav="frame"] [data-phase] [class*="_7KE1Ra_trigger"] {
    max-width: min(360px, 60cqw) !important;
  }
  [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) {
    position: absolute !important;
    left: 8px !important;
    top: calc(env(safe-area-inset-top, 0px) + 12px) !important;
    width: calc(100vw - 16px);
    max-width: calc(100vw - 16px);
    height: auto;
    max-height: min(800px, calc(100vh - 24px - env(safe-area-inset-top, 0px)));
    max-height: min(800px, calc(var(--dsh-web-mobile-vh, 100dvh) - 24px - env(safe-area-inset-top, 0px)));
    transition: max-height .2s var(--ds-ease-out, ease-in-out);
    flex-direction: column !important;
    border-radius: 14px !important;
    animation: dsh-web-mobile-sheet-in .22s var(--ds-ease-out, ease-in-out);
  }
  :has(> [aria-modal="true"][data-shortcut-modal="settings"]) > [class*="_mask"] {
    animation: dsh-web-mobile-fade .18s var(--ds-ease-out, ease-in-out);
  }
  @media (prefers-reduced-motion: reduce) {
    [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]),
    :has(> [aria-modal="true"][data-shortcut-modal="settings"]) > [class*="_mask"] {
      animation: none !important;
    }
  }
  [aria-modal="true"]:not(:has(> :first-child > :last-child > button)) {
    max-width: calc(100vw - 32px);
  }
  div[role="dialog"][aria-modal="true"]:has(> :first-child > img) {
    left: 0 !important;
    right: 0 !important;
    width: auto !important;
    max-width: none !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    touch-action: none !important;
  }
  [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :first-child {
    width: 100%;
    flex-direction: row !important;
    align-items: center;
    gap: 6px;
    padding: 10px 12px 8px;
  }
  [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :first-child > :first-child {
    display: none !important;
  }
  [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :first-child [class*="_navList"] {
    flex: 1 1 auto;
    min-width: 0;
    flex-direction: row !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    overflow-y: hidden !important;
    gap: 6px;
    margin-right: 42px;
    scrollbar-width: thin;
    -webkit-overflow-scrolling: touch;
  }
  [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :first-child [class*="_navList"]::-webkit-scrollbar {
    height: 2px !important;
  }
  [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :first-child [class*="_navList"]::-webkit-scrollbar-thumb {
    background: var(--dsw-alias-border-l2, rgba(0, 0, 0, .22)) !important;
    border-radius: 1px !important;
  }
  [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :first-child [class*="_navList"]::-webkit-scrollbar-track {
    background: transparent !important;
  }
  [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :first-child [class*="_navCell"] {
    flex: 0 0 auto !important;
    white-space: nowrap !important;
    padding: 6px 8px !important;
    gap: 6px !important;
    font-size: 13px !important;
    justify-content: flex-start !important;
  }
  [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :first-child [class*="_navCell"] svg {
    width: 14px !important;
    height: 14px !important;
    flex: none !important;
  }
  [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :last-child > [class*="_header"]:not([class*="_headerActions"]) {
    position: absolute;
    top: 10px;
    right: 12px;
    z-index: 10;
    flex: 0 0 auto;
    justify-content: flex-end;
    align-items: center;
    gap: 8px;
    padding: 0 0 0 4px;
    height: 32px;
    min-height: 32px;
  }
  [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :last-child > [class*="_header"]:not([class*="_headerActions"]) > * {
    margin-left: 0 !important;
    margin-right: 0 !important;
  }
  [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :last-child > [class*="_header"]:not([class*="_headerActions"]) > :last-child {
    position: relative;
    width: 32px;
    height: 32px;
    border-radius: 50% !important;
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
    background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, .06)) !important;
  }
  [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :last-child > [class*="_header"]:not([class*="_headerActions"]) > :last-child::after {
    content: "";
    position: absolute;
    inset: -6px -6px 0 -6px;
    border-radius: 50%;
  }
  [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :last-child > [class*="_header"]:not([class*="_headerActions"]) [class*="_actions"] {
    display: none !important;
  }
  [aria-modal="true"] [class*="_cubeRow"] {
    gap: 6px;
  }
  [aria-modal="true"] [class*="_cubeRow"] > * {
    flex: 1 1 0;
    flex-direction: row !important;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 10px 8px;
    min-height: 0;
  }
  [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :last-child {
    flex: 1 1 auto;
    min-height: 0;
  }
  [aria-modal="true"]:is([data-shortcut-modal="settings"], :has(> :first-child > :last-child > button + button)):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :last-child > :last-child {
    padding: 0 12px 24px;
  }
  [data-mobile-nav="frame"] section[data-plugin-panel] {
    --dsh-web-mobile-panel-clearance: calc(56px - clamp(24px, 4vw, 48px));
  }
  [data-mobile-nav="frame"] section[data-plugin-panel] [class*="_pageHead"] {
    margin-left: var(--dsh-web-mobile-panel-clearance) !important;
    width: calc(100% - var(--dsh-web-mobile-panel-clearance)) !important;
  }
  [data-mobile-nav="frame"] section[data-plugin-panel] [data-plugin-detail] > button:first-child,
  [data-mobile-nav="frame"] section[data-plugin-panel] [data-plugin-item-detail] > button:first-child,
  [data-mobile-nav="frame"] section[data-plugin-panel] [data-plugin-row-detail] > button:first-child,
  [data-mobile-nav="frame"] section[data-plugin-panel] [data-plugin-detail] button[class*="_crumb"],
  [data-mobile-nav="frame"] section[data-plugin-panel] [data-plugin-item-detail] button[class*="_crumb"],
  [data-mobile-nav="frame"] section[data-plugin-panel] [data-plugin-row-detail] button[class*="_crumb"] {
    margin-left: var(--dsh-web-mobile-panel-clearance) !important;
  }
  [data-mobile-nav="frame"] [class*="_pageHeading"] > h1 {
    margin-left: var(--dsh-web-mobile-panel-clearance, calc(56px - clamp(24px, 4vw, 48px))) !important;
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] section[data-plugin-panel] > [class*="_pageHead"] {
      --dsh-web-mobile-panel-clearance: calc(60px - clamp(24px, 4vw, 48px));
      flex-wrap: nowrap !important;
      align-items: flex-start !important;
      gap: 8px !important;
    }
    [data-mobile-nav="frame"] section[data-plugin-panel] [class*="_pageHeading"] {
      flex: 1 1 auto !important;
      min-width: 0 !important;
      margin-left: 0 !important;
      width: auto !important;
    }
    [data-mobile-nav="frame"] section[data-plugin-panel] [class*="_toolbar"] {
      flex: 0 0 auto !important;
      margin-left: auto !important;
    }
    [data-mobile-nav="frame"] section[data-plugin-panel] [class*="_pageHeading"] > h1 {
      margin-left: 0 !important;
    }
  }
  [aria-modal="true"][data-shortcut-modal="shortcuts"] {
    position: absolute !important;
    left: 8px !important;
    top: calc(env(safe-area-inset-top, 0px) + 12px) !important;
    width: calc(100vw - 16px) !important;
    max-width: calc(100vw - 16px) !important;
    max-height: min(760px, calc(var(--dsh-web-mobile-vh, 100dvh) - 24px - env(safe-area-inset-top, 0px))) !important;
    transition: max-height .2s var(--ds-ease-out, ease-in-out);
    transform: none !important;
    border-radius: 14px !important;
    animation: none !important;
  }
  @media (max-width: 767px) {
    [aria-modal="true"][data-shortcut-modal="shortcuts"] [class*="_searchRow"] {
      display: none !important;
    }
  }
  :has(> [aria-modal="true"][data-shortcut-modal="shortcuts"]) > [class*="_mask"]::after {
    animation: none !important;
    background: transparent !important;
  }
  li[data-plugin-package],
  li[data-plugin-row],
  li[data-plugin-item] {
    position: relative !important;
  }
  li[data-plugin-package] button[class*="_cardOpen"]::after,
  li[data-plugin-row] button[class*="_rowOpen"]::after,
  li[data-plugin-item] button[class*="_cardOpen"]::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    z-index: 1;
  }
  li[data-plugin-package] :is(button:not([class*="_cardOpen"]), a, input),
  li[data-plugin-row] :is(button:not([class*="_rowOpen"]), a, input),
  li[data-plugin-item] :is(button:not([class*="_cardOpen"]), a, input) {
    position: relative;
    z-index: 2;
  }
  @keyframes dsh-web-mobile-panel-in {
    from { opacity: .55; transform: translateX(100%); }
  }
  @keyframes dsh-web-mobile-panel-reveal {
    from { opacity: 0; transform: translateX(-14px); }
  }
  [data-mobile-nav="frame"]:has([class*="panelRow"][aria-current="page"]) [class*="_centerCol"] > * > * {
    animation: dsh-web-mobile-panel-in .28s cubic-bezier(0, 0, .2, 1) backwards;
  }
  [data-mobile-nav="frame"][data-mobile-panel-exit]:not(:has([class*="panelRow"][aria-current="page"])) [class*="_centerCol"] > * > * {
    animation: dsh-web-mobile-panel-reveal .18s cubic-bezier(0, 0, .2, 1) backwards;
  }
  [data-mobile-nav="panel-ghost"] {
    position: fixed;
    inset: 0;
    z-index: 1200;
    pointer-events: none;
    overflow: hidden;
    background: var(--dsw-alias-bg-layer-1, #fff);
    animation: dsh-web-mobile-panel-ghost-out .28s cubic-bezier(.4, 0, .2, 1) both;
  }
  [data-mobile-nav="panel-ghost"] > * {
    width: 100%;
    height: 100%;
  }
  @keyframes dsh-web-mobile-panel-ghost-out {
    to { opacity: .72; transform: translateX(100%); }
  }
  [data-mobile-nav="frame"] [class*="scrollBody"] [class*="_scroll"]:not([class*="scrollBody"]) > * {
    content-visibility: auto;
    contain-intrinsic-size: auto 320px;
  }
  [data-mobile-nav="frame"] [class*="_textDocument"] [class*="_line"] {
    content-visibility: auto;
    contain-intrinsic-size: auto 20px;
  }
  @media (prefers-reduced-motion: reduce) {
    [data-mobile-nav="frame"]:has([class*="panelRow"][aria-current="page"]) [class*="_centerCol"] > * > *,
    [data-mobile-nav="panel-ghost"],
    [data-mobile-nav="frame"][data-mobile-panel-exit]:not(:has([class*="panelRow"][aria-current="page"])) [class*="_centerCol"] > * > * {
      animation: none !important;
    }
  }
  [data-mobile-nav="frame"] [data-phase] header .dsha-preset-header-anchor {
    order: 1;
    width: max-content;
    flex: 0 1 auto;
    min-width: 0;
    max-width: min(40vw, 130px);
    margin-left: auto;
  }
  [data-mobile-nav="frame"] [data-phase] header .dsha-preset-header-anchor [data-dsha-agent-preset="header"] {
    display: inline-flex !important;
    align-items: center;
    gap: 4px;
    width: 100%;
    max-width: 100%;
    height: 36px !important;
    min-height: 36px !important;
    padding: 0 4px;
    border: 0;
    background: transparent;
    font: inherit;
    font-size: 12px;
  }
  [data-mobile-nav="frame"] [data-phase] header .dsha-preset-header-anchor [data-dsha-agent-preset="header"] > svg {
    position: static !important;
    transform: none !important;
    flex: 0 0 auto;
  }
  [data-mobile-nav="frame"] [data-phase] header .dsha-preset-header-anchor [data-dsha-agent-preset="header"] > span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  [data-mobile-nav="frame"] [data-phase] header .dsha-preset-header-anchor [data-dsha-agent-preset="header"] > svg:last-of-type {
    transition: transform .12s;
  }
  [data-mobile-nav="frame"] [data-phase] header .dsha-preset-header-anchor [data-dsha-agent-preset="header"][aria-expanded="true"] > svg:last-of-type {
    transform: rotate(180deg) !important;
  }
  @media (prefers-reduced-motion: reduce) {
    [data-mobile-nav="frame"] [data-phase] header .dsha-preset-header-anchor [data-dsha-agent-preset="header"] > svg:last-of-type {
      transition: none !important;
    }
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] [data-phase] header .dsha-preset-header-anchor {
      left: 0 !important;
    }
    [data-mobile-nav="frame"] [data-phase] header:has([data-team-action]) .dsha-preset-header-anchor [data-dsha-agent-preset="header"] > span {
      max-width: 4em;
    }
  }
  [data-mobile-nav="frame"] [class*="sessionRow"] [class*="_rowActions"] {
    display: inline-flex !important;
  }
  [data-mobile-nav="frame"] [class*="sessionRow"] [class*="_rowActions"] :is([aria-label="归档会话"], [aria-label="取消归档"], [aria-label="置顶会话"], [aria-label="取消置顶"], [aria-label="Archive session"], [aria-label="Unarchive session"], [aria-label="Pin session"], [aria-label="Unpin session"]) {
    display: none !important;
  }
  [data-question-key] [class*="_headerActions"] {
    gap: 12px !important;
  }
  [data-question-key] [class*="_iconButton"] {
    position: relative;
  }
  [data-question-key] [class*="_headerActions"] [class*="_iconButton"]::after {
    content: '';
    position: absolute;
    inset: -4px;
  }
  [data-mobile-nav="frame"] [data-question-key] [class*="_body"] {
    min-width: 0;
    overflow-x: hidden !important;
  }
  [data-mobile-nav="frame"] [data-question-key] [class*="_title"],
  [data-mobile-nav="frame"] [data-question-key] [class*="_detail"],
  [data-mobile-nav="frame"] [data-question-key] [class*="_reviewNote"] {
    overflow-wrap: anywhere;
  }
  [data-mobile-nav="frame"] [data-question-key] [class*="_optionLabel"],
  [data-mobile-nav="frame"] [data-question-key] [class*="_description"] {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] [data-question-key][class*="_frame"] {
      padding-left: var(--dsh-composer-side-clearance, 16px) !important;
      padding-right: var(--dsh-composer-side-clearance, 16px) !important;
    }
    [data-mobile-nav="frame"] [data-question-key] [class*="_header"]:not([class*="_headerActions"]) {
      position: relative;
      padding: 10px 8px 0 12px !important;
    }
    [data-mobile-nav="frame"] [data-question-key] [class*="_headerActions"] {
      position: absolute;
      top: 10px;
      right: 6px;
      gap: 20px !important;
      z-index: 1;
    }
    [data-mobile-nav="frame"] [data-question-key] [class*="_headerActions"] [class*="_iconButton"] {
      position: relative;
    }
    [data-mobile-nav="frame"] [data-question-key] [class*="_headerActions"] [class*="_iconButton"]::after {
      content: '';
      position: absolute;
      inset: -10px;
    }
    [data-mobile-nav="frame"] [data-question-key] [class*="_headingBlock"] {
      flex: 1 1 100%;
      min-width: 0;
    }
    [data-mobile-nav="frame"] [data-question-key] [class*="_eyebrow"] {
      margin-right: 116px;
    }
    [data-mobile-nav="frame"] [data-question-key] [class*="_title"] {
      padding-top: 2px;
      font-size: 15px;
      line-height: 23px;
    }
    [data-mobile-nav="frame"] [data-question-key] [class*="_card"]:not([class*="_cardMinimized"]) {
      overflow-x: hidden !important;
      overflow-y: auto !important;
      overscroll-behavior: contain;
      touch-action: pan-y pinch-zoom;
      scrollbar-width: none;
    }
    [data-mobile-nav="frame"] [data-question-key] [class*="_card"]::-webkit-scrollbar {
      display: none;
    }
    [data-mobile-nav="frame"] [data-question-key] [class*="_card"]:not([class*="_cardMinimized"]) > [class*="_body"] {
      flex: 0 0 auto !important;
      overflow: visible !important;
      overscroll-behavior: auto !important;
    }
    [data-mobile-nav="frame"] [data-question-key] [class*="_card"]:not([class*="_cardMinimized"]) > [class*="_footer"] {
      position: sticky;
      bottom: -10px;
      z-index: 1;
      background: var(--dsw-specific-input-major);
      padding-top: 8px !important;
      padding-bottom: 10px !important;
      margin-top: 4px !important;
      margin-bottom: -10px !important;
    }
    [data-mobile-nav="frame"] [data-question-key] [class*="_header"]:not([class*="_headerActions"]) {
      position: relative;
      padding-bottom: 8px;
    }
    [data-mobile-nav="frame"] [data-question-key] [class*="_options"] {
      padding-left: 8px;
      padding-right: 8px;
    }
    [data-mobile-nav="frame"] [data-question-key] [class*="_detail"] p {
      margin: 0 0 8px;
    }
    [data-mobile-nav="frame"] [data-question-key] [class*="_detail"] p:last-child {
      margin-bottom: 0;
    }
  }
  [data-mobile-nav="frame"] [data-question-key] [class*="_headerActions"] [data-mobile-nav="question-expand"] {
    position: relative;
    display: grid;
    place-items: center;
    flex: none;
    width: 24px;
    height: 24px;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: 0 0;
    color: var(--dsw-alias-label-tertiary);
    cursor: pointer;
  }
  [data-mobile-nav="frame"] [data-question-key] [class*="_headerActions"] [data-mobile-nav="question-expand"]::after {
    content: '';
    position: absolute;
    inset: -10px;
  }
  [data-mobile-nav="frame"] [data-question-key] [class*="_headerActions"] [data-mobile-nav="question-expand"] svg {
    width: 14px;
    height: 14px;
  }
  [data-mobile-nav="frame"] [data-mobile-nav="question-expand"] .dsh-web-mobile-question-collapse {
    display: none;
  }
  [data-mobile-nav="frame"][data-mobile-nav-question-full] [data-mobile-nav="question-expand"] .dsh-web-mobile-question-expand {
    display: none;
  }
  [data-mobile-nav="frame"][data-mobile-nav-question-full] [data-mobile-nav="question-expand"] .dsh-web-mobile-question-collapse {
    display: block;
  }
  [data-mobile-nav="frame"][data-mobile-nav-question-full] [data-question-key][class*="_frame"] {
    --dsha-mobile-question-band: calc(
      var(--dsha-mobile-visible-vh) - var(--mobile-nav-header-h) - var(--dsha-mobile-question-reserve, 0px)
    );
  }
  [data-mobile-nav="frame"][data-mobile-nav-question-full] [data-question-key] [class*="_card"]:not([class*="_cardMinimized"]) {
    height: var(--dsha-mobile-question-band, auto);
    max-height: var(--dsha-mobile-question-band, min(60vh, 520px));
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] [data-phase] header [class*="_titleCluster"] {
      padding-right: 0 !important;
      margin-right: 34px !important;
    }
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_titleCluster"] {
      gap: 0 6px !important;
    }
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_crumbs"] [class*="_crumbCurrent"] {
      max-width: 100% !important;
      overflow-x: hidden !important;
      text-overflow: ellipsis !important;
      touch-action: pan-y pinch-zoom !important;
    }
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_headerActions"] {
      gap: 6px !important;
    }
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]):has([data-mobile-nav="header-back"]) [class*="_titleRow"] {
      padding-left: 0 !important;
    }
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]):has([data-mobile-nav="header-back"]) [class*="_titleCluster"] {
      display: contents !important;
    }
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]):has([data-mobile-nav="header-back"]) [class*="_titleCluster"] > [class*="_headerActions"] {
      margin-left: 0 !important;
      justify-content: flex-start !important;
    }
    [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]):has([data-mobile-nav="header-back"]) [class*="_titleCluster"] > [class*="_crumbs"] {
      overflow: hidden !important;
    }
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] [data-phase] [data-chat-running]:not(:first-child) {
      margin-top: 4px !important;
    }
    [data-mobile-nav="frame"] [data-phase] [data-chat-running] [class*="_runningDivider"] {
      margin: 3px 0 4px !important;
    }
    [data-mobile-nav="frame"] [data-phase] [class*="_scroll"]:has(> [data-chat-flow]) {
      padding-bottom: 6px !important;
    }
    [data-mobile-nav="frame"] [data-phase] [data-chat-flow-kind="turn-tail"] {
      margin-top: 4px !important;
    }
    [data-mobile-nav="frame"] [data-phase="active"] [data-composer-card] [class*="_row"]:has(> [class*="_trailing"]) {
      padding-bottom: 6px !important;
    }
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) [class*="_add"] {
      width: 30px !important;
      min-width: 30px !important;
      height: 30px !important;
      min-height: 30px !important;
    }
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] > [class*="_primary"],
    [class*="_trailing"] > [class*="_primary"] {
      width: 30px !important;
      min-width: 30px !important;
      height: 30px !important;
      min-height: 30px !important;
      transform: none !important;
    }
    [data-mobile-nav="frame"] [data-phase] [data-composer-card] [data-mobile-nav="file-upload"] {
      width: 30px !important;
      min-width: 30px !important;
      max-width: 30px !important;
      height: 30px !important;
      min-height: 30px !important;
      margin-left: -9px !important;
    }
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) [class*="_add"] svg,
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] > [class*="_primary"] svg,
    [class*="_trailing"] > [class*="_primary"] svg,
    [data-mobile-nav="frame"] [data-phase] [data-composer-card] [data-mobile-nav="file-upload"] svg {
      width: 18px !important;
      height: 18px !important;
    }
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_tools"] > [class*="_modes"] [class*="_triggerIcon"],
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_tools"] > [class*="_modes"] [class*="_triggerIcon"] svg,
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] [class*="_triggerIcon"],
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] button[class*="_trigger"]:not([aria-haspopup]) svg {
      width: 18px !important;
      height: 18px !important;
    }
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) [class*="_add"],
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] [class*="_triggerAnchor"] > button,
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_tools"] > [class*="_modes"] [class*="_trigger"],
    [data-phase] [class*="_card"]:has(textarea, [data-composer-input]) [class*="_row"]:has([class*="_trailing"]) > [class*="_trailing"] > [class*="_root"] > [class*="_trigger"],
    [data-mobile-nav="frame"] [data-phase] [data-composer-card] [data-mobile-nav="file-upload"] {
      color: var(--dsw-alias-label-secondary) !important;
    }
  }
}
`;var Mn=`@media (max-width: 1023px) and (pointer: coarse) {
  .aionui-explorer-handle,
  .aionui-preview-handle {
    display: none !important;
  }
  [data-aionui-explorer-col],
  [data-aionui-preview-col] {
    position: fixed !important;
    z-index: 55 !important;
    background: var(--aion-bg-base, #ffffff) !important;
    border-left: none !important;
  }
  [data-aionui-explorer-col] {
    visibility: hidden !important;
    left: 8px !important;
    right: 8px !important;
    top: auto !important;
    bottom: 36px !important;
    width: auto !important;
    height: min(55vh, 460px) !important;
    height: min(55dvh, 460px) !important;
    max-height: calc(100vh - 44px) !important;
    max-height: calc(100dvh - 44px) !important;
    border-radius: 14px !important;
    overflow: hidden !important;
    box-shadow: 0 -4px 28px rgba(0, 0, 0, .18) !important;
    animation: dsh-web-mobile-sheet-up .24s var(--ds-ease-out, ease-in-out) !important;
  }
  [data-aionui-preview-col] {
    visibility: hidden !important;
    position: fixed !important;
    left: 8px !important;
    right: 8px !important;
    top: auto !important;
    bottom: 40px !important;
    width: auto !important;
    height: min(50vh, 420px) !important;
    height: min(50dvh, 420px) !important;
    max-height: calc(100vh - 48px) !important;
    max-height: calc(100dvh - 48px) !important;
    border-radius: 14px !important;
    overflow: hidden !important;
    box-shadow: 0 -4px 28px rgba(0, 0, 0, .18) !important;
    z-index: 56 !important;
    animation: dsh-web-mobile-sheet-up .24s var(--ds-ease-out, ease-in-out) !important;
    transition:
      left .24s var(--ds-ease-out, ease-in-out),
      right .24s var(--ds-ease-out, ease-in-out),
      top .24s var(--ds-ease-out, ease-in-out),
      bottom .24s var(--ds-ease-out, ease-in-out),
      width .24s var(--ds-ease-out, ease-in-out),
      height .24s var(--ds-ease-out, ease-in-out),
      border-radius .24s var(--ds-ease-out, ease-in-out),
      box-shadow .24s var(--ds-ease-out, ease-in-out),
      padding-top .24s var(--ds-ease-out, ease-in-out) !important;
  }
  [data-mobile-nav="frame"][data-aionui-preview-open] [data-aionui-preview-col] {
    visibility: visible !important;
  }
  [data-mobile-nav="frame"][data-aionui-explorer-open] [data-aionui-explorer-col] {
    visibility: visible !important;
  }
  [data-mobile-nav="frame"][data-aionui-preview-open] [data-aionui-explorer-col] {
    visibility: hidden !important;
  }
  [data-mobile-nav="frame"]:not([data-sidebar-collapsed]) [data-aionui-explorer-col],
  [data-mobile-nav="frame"]:not([data-sidebar-collapsed]) [data-aionui-preview-col] {
    visibility: hidden !important;
    display: none !important;
  }
  .aionui-floating-expand {
    display: none !important;
  }
  [data-mobile-nav="preview-full-toggle"] {
    position: absolute !important;
    right: 36px !important;
    top: 8px !important;
    z-index: 57 !important;
    display: none !important;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    padding: 0;
    border: none;
    border-radius: 4px;
    background: transparent;
    color: var(--aion-text-secondary, var(--dsw-alias-label-secondary, inherit));
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition: background-color .15s, top .24s var(--ds-ease-out, ease-in-out);
  }
  [data-mobile-nav="preview-full-toggle"]::after {
    content: '';
    position: absolute;
    inset: -12px -4px;
  }
  @media (hover: hover) {
    [data-mobile-nav="preview-full-toggle"]:hover {
      background: var(--aion-bg-3, rgba(0, 0, 0, .22));
    }
  }
  [data-mobile-nav="preview-full-toggle"]:active {
    background: var(--aion-bg-active, rgba(0, 0, 0, .28));
  }
  [data-mobile-nav="preview-full-toggle"]:focus-visible {
    outline: 2px solid var(--dsw-alias-state-business-primary, #4f6ef7);
    outline-offset: 2px;
  }
  [data-mobile-nav="preview-full-toggle"] svg {
    width: 14px;
    height: 14px;
  }
  [data-aionui-preview-col] [class*="_tabScroll"] {
    padding-right: 34px !important;
  }
  [data-mobile-nav="frame"][data-aionui-preview-open] [data-aionui-preview-col] [data-mobile-nav="preview-full-toggle"] {
    display: inline-flex !important;
  }
  [data-mobile-nav="preview-full-toggle"] .dsh-web-mobile-full-out {
    display: none !important;
  }
  [data-mobile-nav="frame"][data-mobile-preview-full] [data-aionui-preview-col] [data-mobile-nav="preview-full-toggle"] .dsh-web-mobile-full-in {
    display: none !important;
  }
  [data-mobile-nav="frame"][data-mobile-preview-full] [data-aionui-preview-col] [data-mobile-nav="preview-full-toggle"] .dsh-web-mobile-full-out {
    display: inline !important;
  }
  [data-mobile-nav="frame"][data-aionui-preview-open][data-mobile-preview-full] [data-aionui-preview-col] {
    inset: 0 !important;
    left: 0 !important;
    right: 0 !important;
    top: 0 !important;
    bottom: 0 !important;
    width: 100% !important;
    height: 100vh !important;
    height: 100dvh !important;
    max-height: none !important;
    box-sizing: border-box !important;
    padding-top: env(safe-area-inset-top, 0px) !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    z-index: 57 !important;
    animation: none !important;
  }
  [data-mobile-nav="frame"][data-mobile-preview-full] [data-aionui-preview-col] [data-mobile-nav="preview-full-toggle"] {
    top: calc(env(safe-area-inset-top, 0px) + 8px) !important;
  }
  @media (prefers-reduced-motion: reduce) {
    [data-aionui-preview-col],
    [data-mobile-nav="preview-full-toggle"] {
      transition: none !important;
      animation: none !important;
    }
  }
  button[data-dsh-taskboard-entry],
  button[data-dsh-ssh-entry] {
    margin-bottom: 8px !important;
  }
  [data-dsh-taskboard-board] > [class*="_columns"] {
    grid-template-columns: repeat(5, minmax(240px, 1fr)) !important;
    overflow-x: auto !important;
  }
  html[data-dsh-taskboard-active] [data-mobile-nav="fab"],
  html[data-dsh-ssh-active] [data-mobile-nav="fab"],
  html[data-dsh-taskboard-active] [data-mobile-nav="backdrop"],
  html[data-dsh-ssh-active] [data-mobile-nav="backdrop"] {
    display: none !important;
  }
  [data-dsh-taskboard-board] > [class*="_boardHeader"] [class*="_search"] {
    flex: 1 1 auto !important;
    min-width: 80px !important;
  }
  [aria-modal="true"] [class*="_tabs"] {
    flex-wrap: wrap !important;
    row-gap: 8px !important;
  }
  [aria-modal="true"] [class*="_searchInline"] {
    flex: 1 1 100% !important;
    width: 100% !important;
    max-width: 100% !important;
  }
  [data-dsh-market-root] [class*="tabSearch"] input,
  [data-dsh-market-root] input[class*="tabSearch"] {
    font-size: 16px !important;
  }
  [data-dsh-market-root] [class*="_opPanel"] {
    position: fixed !important;
    top: 50% !important;
    bottom: auto !important;
    left: 50% !important;
    right: auto !important;
    transform: translate(-50%, -50%) !important;
    z-index: 60 !important;
  }
  [data-dsh-market-root] [class*="_titleRow"] {
    flex-wrap: wrap !important;
    row-gap: 6px !important;
  }
  [data-dsh-market-root] [class*="_titleRow"] [class*="_title"] {
    flex: 0 1 auto !important;
    min-width: 0 !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }
  [data-dsh-market-root] [class*="_titleRow"] button {
    white-space: nowrap !important;
  }
  [data-dsh-market-root] [class*="_byline"] {
    flex-wrap: nowrap !important;
  }
  [data-dsh-market-root] {
    margin-top: 12px !important;
  }
  @media (max-width: 360px) {
    [data-dsh-market-root] [class*="_byline"] {
      gap: 4px !important;
      font-size: 10px !important;
    }
    [data-dsh-market-root] [class*="_byline"] [class*="_dot"] {
      margin-left: 3px !important;
    }
  }
  @media (max-width: 560px) {
    [data-mobile-nav="frame"] [role="dialog"]:has([data-dsh-market-root]) > nav {
      display: flex !important;
    }
    [role="dialog"]:has([data-dsh-market-root]) > nav {
      display: flex !important;
    }
  }
  [class*="usg_"][class*="_statsRow"] {
    flex-direction: column !important;
  }
  [class*="usg_"][class*="_stat"]:not([class*="_statsRow"]) {
    flex: 0 0 auto !important;
    width: 100% !important;
    min-width: 0 !important;
  }
  [aria-modal="true"] details[class*="_customized"]:not([open]) > [class*="_customizedBody"] {
    display: none !important;
  }
  [role="dialog"][aria-modal="true"] [class*="_footer"] {
    flex-wrap: wrap !important;
  }
  [role="dialog"][aria-modal="true"] [class*="_footer"] button[class*="_button"] {
    white-space: nowrap !important;
  }
  [aria-modal="true"] [class*="_cubeRow"] > * {
    border: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, .12)) !important;
  }
  [data-aionui-explorer-col] [class*="_tabBar"]:not([class*="_tabBarRight"]) {
    height: 36px !important;
  }
  [data-aionui-explorer-col] [class*="_tabBtn"],
  [data-aionui-explorer-col] [class*="_tabBtnActive"] {
    padding: 0 12px !important;
    font-size: 13px !important;
  }
  [data-aionui-explorer-col] [class*="_searchBox"] {
    height: 32px !important;
    font-size: 13px !important;
  }
  [data-aionui-explorer-col] [class*="_treeRow"] {
    height: 30px !important;
    font-size: 13px !important;
  }
  [data-aionui-explorer-col] [class*="_treeRow"] svg {
    width: 14px !important;
    height: 14px !important;
  }
  [data-aionui-explorer-col] [class*="_scrollArea"] {
    padding-bottom: 28px !important;
  }
  [data-mobile-nav="frame"] [class*="_footerActions"] {
    flex-wrap: wrap !important;
    gap: 6px !important;
  }
  body:has([aria-modal="true"]) .dsh-pet-root,
  body:has([data-sidebar-right-open][data-sidebar-right-panel="fullscreen"]) .dsh-pet-root,
  body:has([aria-modal="true"]) > [class*="_float"]:has([class*="_sprite"][role="button"]),
  body:has([data-sidebar-right-open][data-sidebar-right-panel="fullscreen"])
    > [class*="_float"]:has([class*="_sprite"][role="button"]) {
    display: none !important;
  }
  [data-mobile-nav="stats"] {
    margin-top: -2px !important;
    display: flex !important;
    flex-flow: row nowrap !important;
    align-items: center !important;
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    height: 28px !important;
    min-height: 28px !important;
    max-height: 28px !important;
    box-sizing: border-box !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    overscroll-behavior-x: none;
    scrollbar-width: none !important;
    padding: 0 !important;
    line-height: 18px !important;
    font-size: 10px !important;
  }
  [data-mobile-nav="stats"]::-webkit-scrollbar {
    display: none !important;
    width: 0 !important;
    height: 0 !important;
  }
  [data-mobile-nav="stats"] > * {
    display: flex !important;
    flex-flow: row nowrap !important;
    align-items: center !important;
    white-space: nowrap !important;
    margin-right: 6px !important;
    padding: 0 !important;
  }
  [data-mobile-nav="stats"] > *:first-child {
    flex: 0 0 auto !important;
    width: max-content !important;
    min-width: max-content !important;
    max-width: none !important;
  }
  [data-mobile-nav="stats"] > *:last-child {
    display: flex !important;
    align-items: center !important;
    flex: 0 1 auto !important;
    width: auto !important;
    min-width: 0 !important;
    max-width: none !important;
    overflow: hidden !important;
    margin-right: 0 !important;
  }
  [data-mobile-nav="stats"] > *:last-child > * {
    display: flex !important;
    align-items: center !important;
    min-width: 0 !important;
    max-width: 100% !important;
    overflow: hidden !important;
  }
  [data-mobile-nav="stats"] > *:last-child svg {
    flex: 0 0 auto !important;
  }
  [data-mobile-nav="stats"] > *:last-child span {
    flex: 0 1 auto !important;
    min-width: 0 !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }
  [data-mobile-nav="stats"] button {
    padding: 0 3px !important;
    margin: 0 !important;
    min-width: 0 !important;
    max-width: 100% !important;
  }
  [data-mobile-nav="stats"] button,
  [data-mobile-nav="stats"] button span,
  [data-mobile-nav="stats"] button svg,
  [data-mobile-nav="stats"] > * {
    font-size: 10px !important;
    line-height: 18px !important;
  }
  [data-mobile-nav="stats"] > *:not(:last-child) {
    margin-right: 3px !important;
  }
  [data-mobile-nav="stats"] * {
    white-space: nowrap !important;
  }
  [data-mobile-nav="stats-ring"] {
    position: absolute !important;
    flex: 0 0 auto !important;
    display: inline-flex !important;
    align-items: center !important;
    min-width: 0 !important;
    margin: 0 2px 0 0 !important;
    padding: 0 !important;
    background: transparent !important;
    box-shadow: none !important;
    border: 0 !important;
  }
  [data-mobile-nav="stats-ring"],
  [data-mobile-nav="stats-ring"] * {
    font-size: 0 !important;
  }
  [data-mobile-nav="stats-ring"] button {
    padding: 0 !important;
    margin: 0 !important;
    gap: 0 !important;
    min-width: 0 !important;
    width: auto !important;
    background: transparent !important;
    box-shadow: none !important;
    border: 0 !important;
  }
  [data-mobile-nav="stats-ring"] svg {
    display: inline-block !important;
    width: 18px !important;
    height: 18px !important;
    flex: 0 0 auto !important;
  }
  [data-mobile-nav="stats-ring"] [class*="_track"] {
    stroke: color-mix(in srgb, var(--dsw-alias-label-primary, #000) 25%, transparent) !important;
  }
  [data-mobile-nav="stats-ring-reserve"],
  [data-mobile-nav="stats-tps-reserve"] {
    visibility: hidden !important;
    pointer-events: none !important;
  }
  [data-mobile-nav="stats-ring-reserve"] {
    flex: 0 0 auto !important;
    display: inline-block !important;
    width: 18px !important;
    height: 18px !important;
    margin: 0 2px 0 0 !important;
    padding: 0 !important;
  }
  [data-mobile-nav="stats-tps"] {
    display: flex !important;
    flex-flow: row nowrap !important;
    align-items: center !important;
    margin: 0 !important;
    padding: 0 !important;
    font-size: 10px !important;
    line-height: 18px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }
  [data-mobile-nav="stats-tps"] * {
    white-space: nowrap !important;
  }
  [data-mobile-nav="stats-tps"] span {
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    min-width: 0 !important;
  }
  [data-mobile-nav="stats-ring-dock"],
  [data-mobile-nav="stats-tps-row"] {
    position: relative;
  }
  [data-mobile-nav="frame"] [data-genui-panel] {
    margin: 6px 12px 4px !important;
    border-color: var(--dsw-alias-border-l1, rgba(0, 0, 0, .12)) !important;
    border-radius: 12px !important;
  }
  [data-mobile-nav="frame"] [data-genui-panel] [class*="_panelToggle"] {
    padding: 7px 12px !important;
    gap: 8px !important;
  }
  [data-mobile-nav="frame"] [data-genui-panel] [class*="_panelBadge"] {
    padding: 0 7px !important;
    border-radius: 5px !important;
    font-size: 10.5px !important;
    line-height: 1.7 !important;
  }
  [data-mobile-nav="frame"] [data-genui-panel] [class*="_panelTitle"] {
    flex: 1 1 auto !important;
    min-width: 0 !important;
    font-size: 12.5px !important;
    line-height: 1.45 !important;
  }
  [data-mobile-nav="frame"] [data-genui-panel] [class*="_panelChevron"] {
    flex: none !important;
    margin-left: 0 !important;
    padding-left: 4px !important;
  }
  [data-mobile-nav="frame"] [class*="_composerStack"] {
    position: relative;
  }
  [data-mobile-nav="frame"] [data-gitgraph-chip-anchor] {
    position: absolute !important;
    top: 12px !important;
    left: 28px !important;
    right: auto !important;
    bottom: auto !important;
    z-index: 1 !important;
  }
  [data-mobile-nav="frame"] [data-phase="hero"] [data-gitgraph-chip-anchor] {
    top: 134.9px !important;
  }
  [data-mobile-nav="frame"] [class*="_composerStack"]:has([data-gitgraph-chip-anchor]) [class*="_card"]:has(textarea, [data-composer-input]) {
    padding-top: 44px !important;
  }
  [data-mobile-nav="frame"] .meme-picker {
    left: 0 !important;
    right: 0 !important;
    width: auto !important;
    box-sizing: border-box !important;
    max-width: 386px !important;
  }
  [data-mobile-nav="frame"] .meme-picker .mp-grid {
    display: grid !important;
    grid-template-columns: repeat(auto-fill, minmax(64px, 1fr)) !important;
    scrollbar-width: thin !important;
    scrollbar-color: var(--dsw-alias-label-tertiary, rgba(0, 0, 0, .3)) transparent !important;
  }
  [data-mobile-nav="frame"] .meme-picker .mp-cell {
    width: 100% !important;
    height: auto !important;
    aspect-ratio: 1 !important;
  }
  [data-mobile-nav="frame"] .meme-picker .mp-grid::-webkit-scrollbar {
    width: 4px !important;
  }
  [data-mobile-nav="frame"] .meme-picker .mp-grid::-webkit-scrollbar-thumb {
    background: var(--dsw-alias-label-tertiary, rgba(0, 0, 0, .3)) !important;
    border-radius: 999px !important;
  }
  [data-mobile-nav="frame"] .meme-picker .mp-grid::-webkit-scrollbar-track {
    background: transparent !important;
  }
  [role="menu"]:has([class*="cubgiG_item"]) {
    top: auto !important;
    left: 50% !important;
    right: auto !important;
    bottom: 12px !important;
    transform: translateX(-50%) !important;
    width: min(100% - 24px, 360px) !important;
    max-width: 360px !important;
    max-height: min(55vh, 440px) !important;
    max-height: min(55dvh, 440px) !important;
    padding: 30px 6px 10px !important;
    border-radius: 16px !important;
  }
  [role="menu"]:has([class*="cubgiG_item"])::before {
    content: '';
    position: absolute;
    top: 10px;
    left: 50%;
    transform: translateX(-50%);
    width: 36px;
    height: 4px;
    border-radius: 999px;
    background: var(--dsw-alias-border-l2, rgba(0, 0, 0, .22)) !important;
    pointer-events: none;
  }
  [role="menu"]:has([class*="cubgiG_item"]) [class*="_viewport_"] {
    scrollbar-width: thin !important;
    scrollbar-color: var(--dsw-alias-label-tertiary, rgba(0, 0, 0, .3)) transparent !important;
  }
  [role="menu"]:has([class*="cubgiG_item"]) [class*="_viewport_"]::-webkit-scrollbar {
    width: 4px !important;
  }
  [role="menu"]:has([class*="cubgiG_item"]) [class*="_viewport_"]::-webkit-scrollbar-thumb {
    background: var(--dsw-alias-label-tertiary, rgba(0, 0, 0, .3)) !important;
    border-radius: 999px !important;
  }
  [role="menu"]:has([class*="cubgiG_item"]) [class*="_viewport_"]::-webkit-scrollbar-track {
    background: transparent !important;
  }
  [aria-modal="true"] [class*="tabSearchRow"] {
  padding: 2px 4px 16px !important;
  }
  [class*="irow"]:not([class*="irowActions"]):not([class*="irowTrailing"]) > div > [class*="spec"] {
  white-space: nowrap !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  max-width: 100% !important;
  font-size: 12px !important;
  }
  [class*="irow"]:not([class*="irowActions"]):not([class*="irowTrailing"]) > div > [class*="nm"] {
  white-space: nowrap !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  max-width: 100% !important;
  }
  [class*="irow"]:not([class*="irowActions"]):not([class*="irowTrailing"]) {
    flex-wrap: wrap !important;
    align-items: center !important;
    gap: 4px 10px !important;
  }
  [class*="irow"]:not([class*="irowActions"]):not([class*="irowTrailing"]) > div:first-child {
    flex: 1 1 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
  }
  [class*="irow"]:not([class*="irowActions"]):not([class*="irowTrailing"]) > [class*="grow"] {
    flex: 1 1 auto !important;
  }
  [class*="irow"]:not([class*="irowActions"]):not([class*="irowTrailing"]) > button {
    flex: 0 0 auto !important;
  }
  [class*="irow"]:not([class*="irowActions"]):not([class*="irowTrailing"]) > button[class*="switch"] {
    order: 3 !important;
  }
  [class*="irow"]:not([class*="irowActions"]):not([class*="irowTrailing"]) > button:not([class*="switch"]) {
    order: 2 !important;
  }
  [class*="irow"]:not([class*="irowActions"]):not([class*="irowTrailing"]) > [class*="owner"] {
    order: 1 !important;
  }
  [class*="irow"]:not([class*="irowActions"]):not([class*="irowTrailing"]) > [class*="grow"] {
    order: 0 !important;
  }
  [data-mobile-nav="frame"] [class*="cardShots"] {
  display: flex !important;
  flex-wrap: nowrap !important;
  overflow-x: auto !important;
  -webkit-overflow-scrolling: touch !important;
  overscroll-behavior-x: contain !important;
  scrollbar-width: thin !important;
  min-width: 0 !important;
  width: 100% !important;
  max-width: 100% !important;
  gap: 8px !important;
  padding: 4px 0 !important;
  }
  [data-mobile-nav="frame"] [class*="cardShots"] > [class*="cardShot"] {
  flex: 0 0 min(100%, 420px) !important;
  width: min(100%, 420px) !important;
  max-width: 100% !important;
  height: auto !important;
  display: block !important;
  object-fit: contain !important;
  }
  [data-mobile-nav="frame"] [class*="cardShots"]::-webkit-scrollbar {
  height: 4px !important;
  }
  [data-mobile-nav="frame"] [class*="cardShots"]::-webkit-scrollbar-thumb {
  background: var(--ds-border-color, #ccc) !important;
  border-radius: 4px !important;
}
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-panel {
    min-width: 0 !important;
    max-width: 100% !important;
    overflow-x: hidden !important;
  }
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-titlebar {
    gap: 4px !important;
    padding: 6px 8px !important;
    flex-wrap: nowrap !important;
    min-width: 0 !important;
  }
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-titlebar-path {
    min-width: 0 !important;
    padding-right: 4px !important;
  }
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-path {
    font-size: 13px !important;
    min-width: 0 !important;
    max-width: 220px !important;
  }
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-titlebar-actions {
    flex-wrap: wrap !important;
    gap: 4px !important;
    justify-content: flex-end !important;
    margin-left: auto !important;
  }
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-toolbar-btn {
    min-height: 34px !important;
    padding: 0 10px !important;
    font-size: 13px !important;
  }
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-icon-btn,
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-back-btn {
    min-height: 34px !important;
    min-width: 34px !important;
  }
  @media (max-width: 480px) {
    [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-meta {
      display: none !important;
    }
  }
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-statusbar {
    flex-wrap: wrap !important;
    gap: 4px 10px !important;
    padding: 4px 8px calc(4px + env(safe-area-inset-bottom, 0px)) !important;
    font-size: 12px !important;
  }
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-renderer,
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-renderer-stack,
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-scroll,
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-csv-scroll,
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-code-body {
    min-width: 0 !important;
    max-width: 100% !important;
  }
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-scroll,
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-csv-scroll {
    overflow-x: auto !important;
    -webkit-overflow-scrolling: touch !important;
  }
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-browser-nav,
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-subtoolbar {
    flex-wrap: wrap !important;
    gap: 6px !important;
    padding: 4px 8px !important;
  }
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-file-row {
    min-height: 44px !important;
    padding: 8px 10px !important;
  }
  [data-mobile-nav="frame"][data-file-viewer-open] .dsfv-file-list [class*="name"] {
    min-width: 0 !important;
  }
  [data-mobile-nav="frame"] .dsfv-produced-chip,
  [data-mobile-nav="frame"] .dsfv-produced-folder {
    min-height: 40px !important;
    padding: 0 12px !important;
  }
  @media (prefers-reduced-motion: reduce) {
    [data-mobile-nav="frame"][data-file-viewer-open] [class*="dsfv-"] {
      transition: none !important;
      animation: none !important;
    }
  }
  [data-files-body] li[data-files-entry="file"]:has(> [data-mobile-nav="file-share-row"]) {
    display: flex;
    align-items: center;
  }
  [data-files-body] li[data-files-entry="file"]:has(> [data-mobile-nav="file-share-row"]) > button:first-child {
    flex: 1 1 auto;
    min-width: 0;
  }
  [data-mobile-nav="file-share-row"],
  [data-mobile-nav="file-share-preview"] {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    border-radius: var(--dsw-radius-sm, 6px);
    background: transparent;
    color: var(--dsw-alias-label-tertiary, currentColor);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  [data-mobile-nav="file-share-row"] {
    width: 36px;
    height: 32px;
  }
  [data-mobile-nav="file-share-preview"] {
    width: 32px;
    height: 32px;
    color: var(--dsw-alias-label-secondary, currentColor);
  }
  [data-mobile-nav="file-share-row"] svg,
  [data-mobile-nav="file-share-preview"] svg {
    width: 16px;
    height: 16px;
  }
  [data-mobile-nav="file-share-row"]:active,
  [data-mobile-nav="file-share-preview"]:active {
    background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.16));
  }
  [data-mobile-nav="file-share-row"]:focus-visible,
  [data-mobile-nav="file-share-preview"]:focus-visible {
    outline: 2px solid var(--dsw-alias-border-focus, #4d6bfe);
    outline-offset: -2px;
  }
  [data-mobile-nav="file-share-row"][aria-busy="true"],
  [data-mobile-nav="file-share-preview"][aria-busy="true"] {
    opacity: 0.45;
    cursor: progress;
  }
  [data-mobile-nav="file-share-toast"] {
    position: fixed;
    left: 50%;
    bottom: calc(24px + env(safe-area-inset-bottom, 0px));
    z-index: 1500;
    max-width: min(90vw, 420px);
    padding: 8px 14px;
    border-radius: 10px;
    background: rgba(28, 28, 30, 0.92);
    color: #fff;
    font-size: 13px;
    line-height: 1.45;
    transform: translateX(-50%);
    pointer-events: none;
  }
  .ofm_aurora {
    display: none !important;
  }
  .ofm_wave,
  .ofm_bubble,
  .ofm_fish,
  .ofm_tankrays {
    animation: none !important;
  }
  .ofm_nav,
  .ofm_glass,
  .ofm_hero,
  .ofm_panel,
  .ofm_ann,
  .ofm_modal,
  .ofm_toast {
    -webkit-backdrop-filter: none !important;
    backdrop-filter: none !important;
    background: var(--dsw-alias-bg-layer-2, #fff) !important;
  }
  .ofm_scrim {
    -webkit-backdrop-filter: none !important;
    backdrop-filter: none !important;
  }
  @media (max-width: 767px) and (pointer: coarse) {
    [data-mobile-nav="frame"] .md-table-wide {
      overflow-x: auto !important;
      -webkit-overflow-scrolling: touch;
    }
    [data-mobile-nav="frame"] .md-table-wide > table {
      width: auto !important;
      min-width: 100% !important;
    }
    [data-mobile-nav="frame"] .md-table-wide > table th {
      white-space: nowrap !important;
    }
    [data-mobile-nav="frame"] .md-table-wide > table th,
    [data-mobile-nav="frame"] .md-table-wide > table td {
      min-width: 4.5em !important;
    }
  }
  body > .ofm_toasts {
    z-index: 1310 !important;
  }
}
@media (max-width: 1023px) and (pointer: coarse) {
  [class*="GTtnTq_root"] [class*="_disclosure"][aria-expanded] {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 22px !important;
    height: 22px !important;
    font-size: 15px !important;
    line-height: 1 !important;
  }
  [class*="GTtnTq_objectTree"] details > summary::marker {
    font-size: 15px !important;
  }
  [class*="GTtnTq_modeSelector"] {
    font-size: 13px !important;
    padding: 4px 6px !important;
    min-height: 32px !important;
  }
  [class*="GTtnTq_table"] {
    border-collapse: separate !important;
    border-spacing: 0 !important;
  }
  [class*="GTtnTq_table"] [class*="GTtnTq_sticky"] {
    will-change: transform !important;
  }
}
`;var Rn=`@media (max-width: 1023px) and (pointer: coarse) {
  [data-phase="hero"] [class*="_card"]:has(textarea, [data-composer-input]) {
    gap: 8px !important;
  }
  [data-phase="hero"] [class*="_composerStack"]:not(:has([data-gitgraph-chip-anchor])) [class*="_card"]:has(textarea, [data-composer-input]) {
    padding-top: 6px !important;
  }
  [data-phase="hero"] textarea:placeholder-shown {
    height: 28px !important;
  }
  [data-phase="hero"] [class*="_card"]:has(textarea:placeholder-shown) > [class*="_scroll"],
  [data-phase="hero"] [class*="_card"]:has(textarea:placeholder-shown) [class*="_grow"] {
    height: 28px !important;
  }
  [data-phase="hero"] [class*="_card"]:has(textarea, [data-composer-input]) > [class*="_row"] {
    padding-top: 2px !important;
  }
  [data-phase="hero"] [class*="_headline"] {
    line-height: 1.15 !important;
    margin-bottom: 0 !important;
  }
  [data-phase="hero"] [class*="_stack"] {
    gap: 0 !important;
  }
  [data-slot="conversation.input.dock"] [data-gitgraph-chip-anchor] {
    order: -1 !important;
  }
  [data-slot="conversation.input.dock"] [data-gitgraph-chip-anchor] [data-gitgraph-chip] {
    touch-action: manipulation !important;
    min-height: 34px !important;
    padding: 0 12px !important;
    font-size: 13px !important;
  }
  [data-slot="conversation.input.dock"] [data-gitgraph-chip-anchor] [data-gitgraph-chip]:active {
    transform: scale(.96) !important;
    transition: transform .12s !important;
  }
  [data-slot="conversation.input.dock"] .dsws-capsule {
    gap: 1px 3px !important;
    padding: 3px 4px !important;
    overflow-x: auto !important;
    overflow-y: hidden !important;
    scrollbar-width: none !important;
  }
  [data-slot="conversation.input.dock"] .dsws-capsule::-webkit-scrollbar {
    display: none !important;
  }
  [data-slot="conversation.input.dock"] .dsws-capsule .dsws-capsule-word {
    padding: 2px 4px !important;
    column-gap: 3px !important;
  }
  [data-slot="conversation.input.dock"] .dsws-capsule .dsws-seg {
    padding: 2px 4px !important;
    gap: 3px !important;
  }
  [data-slot="conversation.input.dock"] .dsws-capsule .dsws-split .dsws-split-part {
    padding: 2px 4px !important;
  }
  [data-slot="conversation.input.dock"] .dsws-capsule .dsws-timebtn {
    padding: 2px 4px !important;
  }
  [data-slot="conversation.input.dock"] .dsws-capsule .dsws-skillbtn,
  [data-slot="conversation.input.dock"] .dsws-capsule .dsws-fold-toggle {
    padding: 1px 2px !important;
  }
  html[data-mobile-nav-ios] [data-question-key] [class*="_customInput"],
  html[data-mobile-nav-ios] [data-question-key] [class*="_customTextarea"] {
    font-size: 16px !important;
  }
  html[data-mobile-nav-ios] [data-mobile-nav="frame"] [class*="dsfv-search-input"],
  html[data-mobile-nav-ios] [data-mobile-nav="frame"] [class*="dsfv-jump-input"],
  html[data-mobile-nav-ios] [data-mobile-nav="frame"] [class*="dsfv-page-input"] {
    font-size: 16px !important;
  }
  html[data-mobile-nav-ios] textarea,
  html[data-mobile-nav-ios] [contenteditable]:not([contenteditable="false"]),
  html[data-mobile-nav-ios] [data-input-mirror],
  html[data-mobile-nav-ios] [data-input-backdrop],
  html[data-mobile-nav-ios] input:not([type="button"]):not([type="checkbox"]):not([type="color"]):not([type="file"]):not([type="hidden"]):not([type="image"]):not([type="radio"]):not([type="range"]):not([type="reset"]):not([type="submit"]) {
    font-size: 16px !important;
  }
  [data-mobile-nav="frame"] > [class*="sidebarCol"] [role="tree"] {
    content-visibility: auto;
    contain-intrinsic-size: auto 600px;
  }
  [data-mobile-nav="frame"] > [class*="sidebarCol"],
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]),
  [data-mobile-nav="frame"] [data-composer-card],
  [data-mobile-nav="stats"],
  [data-mobile-nav="fab"],
  [data-mobile-nav="backdrop"] {
    -webkit-user-select: none !important;
    user-select: none !important;
  }
  [data-mobile-nav="frame"] [data-composer-input],
  [data-mobile-nav="frame"] [data-composer-card] textarea,
  [data-mobile-nav="frame"] > [class*="sidebarCol"] [role="dialog"],
  [data-mobile-nav="frame"] > [class*="sidebarCol"] input,
  [data-mobile-nav="frame"] > [class*="sidebarCol"] textarea,
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) input {
    -webkit-user-select: text !important;
    user-select: text !important;
  }
}
@media (min-width: 768px) and (max-width: 1023px) and (pointer: coarse) {
  [aria-modal="true"]:has(> :first-child > :last-child > button):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])),
  [aria-modal="true"]:not(:has(> :first-child > :last-child > button)) {
    left: 0 !important;
    right: 0 !important;
    margin-left: auto !important;
    margin-right: auto !important;
    width: min(calc(100vw - 32px), 720px) !important;
    max-width: min(calc(100vw - 32px), 720px) !important;
  }
  [data-aionui-explorer-col],
  [data-aionui-preview-col] {
    left: 0 !important;
    right: 0 !important;
    width: min(calc(100vw - 32px), 720px) !important;
    margin-left: auto !important;
    margin-right: auto !important;
  }
  [aria-modal="true"] [class*="_section"] {
    width: 100% !important;
    max-width: none !important;
  }
}
@media (min-width: 1024px), (pointer: fine), (pointer: none) {
  [data-mobile-nav="toggle"],
  [data-mobile-nav="files"],
  [data-mobile-nav="downloads"],
  [data-mobile-nav="file-upload"],
  [data-mobile-nav="fab"],
  [data-mobile-nav="backdrop"],
  [data-mobile-nav="session-log"],
  [data-mobile-nav="session-log-wrap"],
  [data-mobile-nav="quick-settings"],
  [data-mobile-nav="quick-settings-wrap"],
  [data-mobile-nav="preview-full-toggle"],
  [data-mobile-nav="question-expand"] {
    display: none !important;
  }
}
@media (pointer: fine), (pointer: none) {
  [data-mobile-nav="session-delete"],
  [data-mobile-nav="delete-dialog-backdrop"],
  [data-mobile-nav="delete-dialog"] {
    display: none !important;
  }
}
@media (min-width: 1024px) and (pointer: coarse) {
  [class*="sessionRow"] [class*="_rowActions"] {
    display: inline-flex !important;
  }
  [class*="sessionRow"] {
    min-height: 44px !important;
  }
  [class*="sessionRow"] [class*="_rowActions"] {
    gap: 4px !important;
  }
  [class*="sessionRow"] [class*="_rowActions"] button,
  [class*="sessionRow"] [class*="_rowActions"] [role="button"] {
    width: 40px !important;
    height: 40px !important;
    min-width: 40px !important;
    min-height: 40px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    padding: 0 !important;
    border-radius: 10px;
  }
  [class*="sessionRow"] [class*="_rowActions"] :is([aria-label="归档会话"], [aria-label="取消归档"], [aria-label="置顶会话"], [aria-label="取消置顶"], [aria-label="Archive session"], [aria-label="Unarchive session"], [aria-label="Pin session"], [aria-label="Unpin session"]) {
    display: none !important;
  }
  header [class*="viewsMore"],
  header [class*="viewsMoreAnchor"] {
    display: none !important;
  }
  [aria-modal="true"]:has(> :first-child > :last-child > button):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) {
    position: absolute !important;
    left: 8px !important;
    top: calc(env(safe-area-inset-top, 0px) + 12px) !important;
    width: calc(100vw - 16px) !important;
    max-width: calc(100vw - 16px) !important;
    height: auto;
    max-height: calc(100dvh - 24px - env(safe-area-inset-top, 0px));
    flex-direction: column !important;
    border-radius: 14px !important;
  }
  [aria-modal="true"]:has(> :first-child > :last-child > button):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :first-child {
    width: 100%;
    flex-direction: row !important;
    align-items: center;
    gap: 6px;
    padding: 10px 12px 8px;
  }
  [aria-modal="true"]:has(> :first-child > :last-child > button):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :first-child > :first-child {
    display: none !important;
  }
  [aria-modal="true"]:has(> :first-child > :last-child > button):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :first-child [class*="_navList"] {
    flex: 1 1 auto;
    min-width: 0;
    flex-direction: row !important;
    flex-wrap: wrap !important;
    overflow: visible !important;
    gap: 6px;
    margin-right: 42px;
  }
  [aria-modal="true"]:has(> :first-child > :last-child > button):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :first-child [class*="_navCell"] {
    flex: 0 0 auto !important;
    white-space: nowrap !important;
    padding: 6px 8px !important;
    gap: 6px !important;
    font-size: 13px !important;
    justify-content: flex-start !important;
  }
  [class*="titleCluster"] [class*="headerActions"] {
    flex: 1 1 auto !important;
  }
  [class*="titleCluster"] [class*="headerActions"] [class*="SVAs4q_label"] {
    order: -1 !important;
  }
  [class*="titleCluster"] [class*="headerActions"] [class*="VoX2oq_root"] {
    margin-left: auto !important;
  }
  [class*="titleCluster"] [class*="headerActions"] > div > :last-child {
    margin-right: auto !important;
  }
  [data-mobile-nav="quick-settings-wrap"],
  [data-mobile-nav="quick-settings"] {
    display: inline-flex !important;
  }
  [aria-modal="true"]:has(> :first-child > :last-child > button):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :last-child > [class*="_header"]:not([class*="_headerActions"]) [class*="_actions"] {
    display: none !important;
  }
  [aria-modal="true"]:has(> :first-child > :last-child > button):not(:has([role="navigation"])):not(:has([class*="ZuhsRW"])):not([data-shortcut-modal="shortcuts"]) > :last-child > [class*="_header"]:not([class*="_headerActions"]) {
    position: absolute;
    top: 10px;
    right: 12px;
    z-index: 10;
    flex: 0 0 auto;
    justify-content: flex-end;
    align-items: center;
    gap: 8px;
    padding: 0 0 0 4px;
    height: 32px;
    min-height: 32px;
  }
}
@media (max-width: 1023px) and (pointer: coarse) {
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) button[class*="viewsMore"],
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="viewsMoreAnchor"] {
    display: none !important;
  }
}
@media (max-width: 1023px) and (pointer: coarse) {
  body:has([data-mobile-nav="frame"]:not([data-sidebar-collapsed])) [class*="moreMenu"] {
    left: 8px !important;
    right: auto !important;
    max-width: calc(min(88vw, 280px) - 16px) !important;
  }
}
@media (max-width: 1023px) and (pointer: coarse) {
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [data-mobile-nav="downloads"] {
    display: none !important;
  }
}
[data-mobile-nav="session-log-menu"] {
  position: fixed;
  z-index: 1400;
  box-sizing: border-box;
  min-width: 200px;
  max-width: calc(100vw - 24px);
  padding: 4px;
  border: 0;
  border-radius: var(--dsw-radius-lg, 12px);
  background: var(--dsw-menu-surface-fill, var(--dsw-alias-bg-elevated, #fff));
  backdrop-filter: var(--dsw-menu-backdrop-filter, blur(20px));
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);
  box-shadow: var(--dsw-elevation-prominent, 0 3px 8px rgba(0, 0, 0, .04), 0 0 20px rgba(0, 0, 0, .05));
}
[data-mobile-nav="session-log-menu"] [role="menuitem"] {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  min-height: 34px;
  padding: 6px 8px;
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
  color: var(--dsw-alias-label-primary, #141414);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
  -webkit-tap-highlight-color: transparent;
}
[data-mobile-nav="session-log-menu"] [role="menuitem"] svg {
  flex: none;
  color: var(--dsw-alias-label-secondary, inherit);
}
[data-mobile-nav="session-log-menu"] [role="menuitem"]:hover:not(:disabled),
[data-mobile-nav="session-log-menu"] [role="menuitem"]:active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, .06));
}
[data-mobile-nav="session-log-menu"] [role="menuitem"]:disabled {
  opacity: .45;
}
@media (max-width: 1023px) and (pointer: coarse) {
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) {
    margin-top: -8px !important;
  }
}
`;var On=[An,Ln,Mn,Rn].join(`
`);var Re="(max-width: 1023px) and (pointer: coarse)",Pn="(min-width: 1024px)",_t="(pointer: coarse)",Nn="(min-width: 1024px) and (pointer: coarse)";function z(e,t,a,n=Re){e.effect(()=>{let o=window.matchMedia(n),i,r=()=>{i?.(),i=o.matches?a(o):void 0};return r(),o.addEventListener("change",r),()=>{o.removeEventListener("change",r),i?.()}},t)}function Ve(e,t){if(t!==null)try{if(t("(font: -apple-system-body) and (-webkit-touch-callout: none)"))return!0}catch{}let a=e.userAgent;return/iP(hone|ad|od)/.test(a)?!0:/Macintosh/.test(a)&&e.maxTouchPoints>1}var ba="--mobile-nav-header-h",as='[data-mobile-nav="frame"] [data-phase] header',rt=null,je=null;function Hn(e){if(typeof document>"u")return;let t=document.documentElement;t.style.getPropertyValue(ba)!==e&&t.style.setProperty(ba,e)}function Fn(){let e=q(),t=rt;return t===null||e===null||!(t instanceof HTMLElement)?"0px":`${Math.round(Math.max(0,t.getBoundingClientRect().bottom-e.getBoundingClientRect().top))}px`}function In(){Hn(Fn())}function ns(){let e=rt;Hn(e instanceof HTMLElement&&e.offsetHeight===0?"0px":Fn())}function os(){if(typeof document>"u")return;let e=document.querySelector(as);if(e===rt){e!==null&&typeof ResizeObserver>"u"&&In();return}je?.disconnect(),rt=e,e!==null&&typeof ResizeObserver<"u"&&(je=je??new ResizeObserver(()=>{In()}),je.observe(e)),ns()}function zn(){return{name:"header-metrics",scopes:["*"],ensure:()=>{os()},dispose:()=>{je?.disconnect(),je=null,rt=null,typeof document<"u"&&document.documentElement.style.removeProperty(ba)}}}var ga="characterData";function qn(e){return e.type==="attributes"?e.attributeName===null?"*":e.attributeName:e.type==="characterData"?ga:"*"}function Dn(e){let t=e.onError??((w,S,T)=>{console.error(`[dsh-web-mobile] reconciler task ${w}${T==="dispose"?" dispose":""} failed`,S)}),a=new Set,n=null,o=new Set,i=!1,r=null,d=w=>{try{w.ensure()}catch(S){t(w.name,S,"ensure")}},p=w=>{try{w.dispose()}catch(S){t(w.name,S,"dispose")}},h=()=>{if(r!==null&&(r(),r=null),n===null){o.clear(),i=!1;return}let w=o,S=i;if(o=new Set,i=!1,S)for(let T of n)d(T);else if(w.size>0)for(let T of n){let v=T.scopes;(v===void 0||v.some(M=>w.has(M)))&&d(T)}},s=()=>{r===null&&(r=e.requestFrame(()=>{r=null,h()}))};return{get size(){return a.size},register:w=>(a.add(w),n!==null&&(n.add(w),d(w)),()=>{a.delete(w),n!==null&&n.delete(w)&&p(w)}),activate:()=>{n===null&&(n=new Set(a),i=!0,h())},deactivate:()=>{if(r!==null&&(r(),r=null),o.clear(),i=!1,n!==null){let w=n;n=null;for(let S of w)p(S)}},note:w=>{for(let S of w)o.add(S);s()},flush:h}}var J="pocketMobileNav",Bn={open:"打开目录",close:"收起目录",backdrop:"点击关闭目录",back:"返回",backToConversation:"返回会话",sessionLog:"导出会话日志",downloadMenu:"下载",downloads:"下载记录",quickSettings:"设置",files:"文件浏览",fileUpload:"添加文件",fileUploadImage:"上传图片",fileUploadAttachment:"上传附件",previewFullscreen:"全屏预览",previewExitFullscreen:"退出全屏",questionExpand:"展开回答",questionCollapse:"收起回答",deleteSession:"删除会话",deleteConfirmTitle:"删除会话？",deleteConfirmDesc:"将删除「{title}」的完整会话记录，此操作不可恢复。",deleteConfirmYes:"删除",deleteConfirmNo:"取消",deletePending:"正在删除…",deleteErrorBusy:"该会话正在运行且无法停止，请稍后重试。",deleteErrorNotFound:"会话不存在或已被删除。",deleteErrorResolve:"无法确定要删除的会话，请重试。",deleteErrorGeneric:"删除失败：{message}"},Wn={open:"Open directory",close:"Close directory",backdrop:"Click to close directory",back:"Back",backToConversation:"Back to conversation",sessionLog:"Session log",downloadMenu:"Downloads",downloads:"Downloads history",quickSettings:"Settings",files:"Files",fileUpload:"Add files",fileUploadImage:"Upload image",fileUploadAttachment:"Upload attachment",previewFullscreen:"Fullscreen preview",previewExitFullscreen:"Exit fullscreen",questionExpand:"Expand answer",questionCollapse:"Collapse answer",deleteSession:"Delete session",deleteConfirmTitle:"Delete session?",deleteConfirmDesc:"The complete log of “{title}” will be permanently removed. This cannot be undone.",deleteConfirmYes:"Delete",deleteConfirmNo:"Cancel",deletePending:"Deleting…",deleteErrorBusy:"This session is running and could not be stopped. Try again later.",deleteErrorNotFound:"The session does not exist or was already deleted.",deleteErrorResolve:"Could not identify the session to delete. Please try again.",deleteErrorGeneric:"Delete failed: {message}"};function Vn(e){z(e,"dsh-web-mobile: aionui explorer close marker",()=>{let t=a=>{let n=a.target;n===null||!n.closest(".aionui-collapse-chevron")||q()?.removeAttribute("data-aionui-explorer-open")};return document.addEventListener("click",t,!0),()=>document.removeEventListener("click",t,!0)}),z(e,"dsh-web-mobile: preview sheet open marker",()=>{let t=()=>{q()?.removeAttribute("data-aionui-preview-open"),q()?.removeAttribute("data-mobile-preview-full")},a="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",n="5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",o=null,i=!1,r=["platform","userAgent","appVersion"],d=new Map,p=()=>{if(o!==null&&(window.clearTimeout(o),o=null),!!i){i=!1;for(let m of r){let E=d.get(m)??null;E===null?delete navigator[m]:Object.defineProperty(navigator,m,E)}d.clear()}},h=()=>{if(!i){for(let m of r)d.set(m,Object.getOwnPropertyDescriptor(navigator,m)??null);Object.defineProperty(navigator,"platform",{value:"Win32",configurable:!0}),Object.defineProperty(navigator,"userAgent",{value:a,configurable:!0}),Object.defineProperty(navigator,"appVersion",{value:n,configurable:!0}),i=!0}o!==null&&window.clearTimeout(o),o=window.setTimeout(p,1e3)},s=m=>{let E=m.target;if(E===null)return;let w=E.closest('[data-aionui-explorer-col] [class*="_treeRow"]');w!==null&&w.querySelector('[class*="_treeArrow"]:not([class*="_treeArrowEmpty"])')===null&&(h(),q()?.setAttribute("data-aionui-preview-open",""))},l=m=>{let E=m.target;E!==null&&E.closest('[data-aionui-preview-col] [class*="_panelCollapse"]')!==null&&t()};return document.addEventListener("click",s,!0),document.addEventListener("click",l,!0),()=>{p(),document.removeEventListener("click",s,!0),document.removeEventListener("click",l,!0)}})}function jn(){return{name:"preview-close-sync",scopes:["style"],ensure:()=>{let e=document.querySelector("[data-aionui-preview-col]");e!==null&&e.style.visibility==="hidden"&&(q()?.removeAttribute("data-aionui-preview-open"),q()?.removeAttribute("data-mobile-preview-full"))},dispose:()=>{}}}function Un(){let e=["[data-aionui-explorer-col]","[data-aionui-preview-col]"],t=new Map,a=new Map,n=()=>typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=p=>{let h=a.get(p);if(h!==void 0){a.delete(p);try{h.anim.cancel()}catch{}}},i=()=>{for(let p of e){let h=a.get(p);if(h===void 0)continue;if(!h.el.isConnected){o(p);continue}let s=document.querySelector(p);s!==null&&s!==h.el&&o(p)}},r=(p,h)=>{if(o(p),n())return;let s=h.animate([{opacity:0,transform:"translateY(28px)"},{opacity:1,transform:"none"}],{duration:280,easing:"cubic-bezier(.16, 1, .3, 1)",fill:"backwards"});a.set(p,{el:h,anim:s}),s.finished.then(()=>{a.get(p)?.anim===s&&a.delete(p)}).catch(()=>{})},d=[null,null];return{name:"sheet-rise-replay",scopes:["*","style","class","data-aionui-explorer-open","data-aionui-preview-open","data-mobile-preview-full"],ensure:()=>{let p=e.map((h,s)=>{let l=d[s];return l!==null&&l.isConnected&&l.matches(h)?l:d[s]=document.querySelector(h)});if(!(a.size===0&&p[0]===null&&p[1]===null)){i();for(let h=0;h<e.length;h++){let s=e[h],l=p[h];if(l===null){o(s);continue}let m=a.get(s);m!==void 0&&m.el!==l&&o(s);let E=getComputedStyle(l).visibility==="visible",w=t.get(s)??!1;E&&!w&&r(s,l),t.set(s,E)}}},dispose:()=>{for(let p of e)o(p);a.clear(),t.clear(),d[0]=d[1]=null}}}var Gn="[data-composer-card], [data-composer-input], [contenteditable], input, textarea, button";function Kn(e){let t=e.matches;if(typeof t=="function"&&t.call(e,Gn))return!0;let a=e.querySelector;return typeof a=="function"&&a.call(e,Gn)!==null}function $n(e){let t=e.querySelectorAll;if(typeof t!="function"||typeof getComputedStyle!="function")return/\d\s*%/.test(e.textContent??"");for(let a of t.call(e,"svg circle")){let n=getComputedStyle(a).strokeDasharray;if(n!==""&&n!=="none"&&!/^(0px?)(\s+0px?)*$/.test(n))return!0}return!1}function is(e,t){return e.contains(t)||Kn(e)?!1:$n(e)}function wa(e){let t=e.closest("[data-composer-dock]");if(t!==null){let n=[...t.children].filter(i=>!i.contains(e)&&!Kn(i)&&!i.hasAttribute("data-mobile-nav")),o=n.find($n)??(n.length===1?n[0]:void 0);if(o!==void 0)return{dock:t,ring:o}}let a=e.closest('[class*="_composerStack"]');for(let n=e.parentElement;n!==null;n=n.parentElement){let o=[...n.children].find(i=>is(i,e));if(o!==void 0)return{dock:n,ring:o};if(n===a)break}return null}function rs(e){return e===null||!e.isConnected||e.closest("[data-phase]")===null?!1:e.closest('[class*="_composerStack"]')!==null}var ss=/^TPS\s+\d/,ls=/TPS\s+\d/,ds=e=>{for(let[t,a]of e.entries())if(ss.test((a.textContent??"").trim())&&!(a.children.length>0)&&a.parentElement!==null)return{index:t,mark:a.getAttribute("data-mobile-nav")!=="stats-tps"};return{index:-1,mark:!1}};function cs(e,t,a,n){return e!==null?{el:e.el,reserve:e.reserve,live:t}:ls.test(a())?n():null}function ps(e,t,a,n){return e?t:a&&n}function Xn(){let e=(f,y)=>{getComputedStyle(f).position==="static"&&f.setAttribute("data-mobile-nav",y)},t=f=>{for(let y=f.parentElement;y!==null;y=y.parentElement)if(getComputedStyle(y).position!=="static")return y;return null},a=(f,y)=>{let k=t(f);if(k===null)return null;let R=y.getBoundingClientRect(),P=k.getBoundingClientRect(),O=f.getBoundingClientRect();return{host:f,left:R.left-P.left-k.clientLeft,top:R.top-P.top-k.clientTop-(O.height-R.height)/2}},n=f=>{let y=f.host;y.style.left!==`${f.left}px`&&(y.style.left=`${f.left}px`),y.style.top!==`${f.top}px`&&(y.style.top=`${f.top}px`)},o=f=>{let y=f.closest('[class*="_composerStack"]');if(y===null)return null;let k=f.querySelector(':scope > [data-mobile-nav="stats-tps-reserve"]'),R=[...y.querySelectorAll("div")],P=ds(R);if(P.index<0)return null;let O=R[P.index];if(O===void 0)return null;k===null&&(k=document.createElement("span"),k.setAttribute("data-mobile-nav","stats-tps-reserve"),k.setAttribute("aria-hidden","true"),f.appendChild(k));let H=O.textContent??"";k.textContent!==H&&(k.textContent=H),P.mark&&O.setAttribute("data-mobile-nav","stats-tps");let B=O.parentElement;return B===null?null:(e(B,"stats-tps-row"),{el:O,reserve:k,live:H})},i=f=>{let{el:y,reserve:k}=f,R=a(y,k);return{el:y,measured:R,width:k.getBoundingClientRect().width}},r=f=>{f.measured!==null&&n(f.measured);let y=f.el,k=`${f.width}px`;y.style.maxWidth!==k&&(y.style.maxWidth=k)},d=f=>{let y=wa(f);if(y===null)return null;let{dock:k,ring:R}=y,P=document.querySelector('[data-composer-card] [class*="_row"] [class*="_trailing"]');if(P===null)return null;let O=P.querySelector(':scope > [data-mobile-nav="stats-ring-reserve"]'),H=P.querySelector(':scope > [class*="_primary"]');return O===null?(O=document.createElement("span"),O.setAttribute("data-mobile-nav","stats-ring-reserve"),P.insertBefore(O,H)):(H===null?P.lastElementChild!==O:O.nextElementSibling!==H)&&P.insertBefore(O,H),R.getAttribute("data-mobile-nav")!=="stats-ring"&&R.setAttribute("data-mobile-nav","stats-ring"),e(k,"stats-ring-dock"),{ring:R,reserve:O,measured:a(R,O)}},p=f=>{let y=o(f);y!==null&&r(i(y))},h=f=>{let y=d(f);y!==null&&y.measured!==null&&n(y.measured)},s=null,l=0,m="",E=f=>{if(f===null)return"none";let y=f.getBoundingClientRect();return`${Math.round(y.left)}:${Math.round(y.top)}:${Math.round(y.width)}`},w=()=>{let f=document.querySelector('[data-mobile-nav="stats"]');if(f===null)return;let y=f.getBoundingClientRect(),k=`${Math.round(y.left)}:${Math.round(y.top)}:${Math.round(y.width)}:${Math.round(y.height)}|${E(document.querySelector('[data-mobile-nav="stats-ring-reserve"]'))}`;if(k===m)return;m=k;let R=o(f),P=R===null?null:i(R),O=d(f);P!==null&&r(P),O!==null&&O.measured!==null&&n(O.measured)},S=()=>{l===0&&(l=requestAnimationFrame(()=>{l=0,w()}))},T="",v=null,M=null,C=null,g=null,_=null,u=(f,y)=>f!==null&&f.isConnected&&f.getAttribute("data-mobile-nav")===y,c=f=>{let y=wa(f);return y===null?!1:y.ring===C};return{name:"stats-line",scopes:["*",ga],ensure:()=>{s===null&&(s=S,window.addEventListener("resize",S),window.visualViewport?.addEventListener("resize",S));let f=_;if((f===null||!f.isConnected||!f.matches('[data-mobile-nav="stats"]'))&&(f=_=document.querySelector('[data-mobile-nav="stats"]')),f!==null&&rs(f)){let k=f.getBoundingClientRect(),R=`${Math.round(k.left)}:${Math.round(k.top)}:${Math.round(k.width)}:${Math.round(k.height)}`,P=u(v,"stats-tps"),O=u(M,"stats-tps-reserve"),H=P&&O&&v!==null&&M!==null?{el:v,reserve:M,live:""}:null,B=f.closest('[class*="_composerStack"]'),U=cs(H,v?.textContent??"",()=>B?.textContent??"",()=>o(f)),K=`${R}|${U===null?"none":U.live}|${E(g)}`,$=ps(U===null,v===null&&M===null,u(v,"stats-tps"),u(M,"stats-tps-reserve"));if(K===T&&$&&u(C,"stats-ring")&&c(f)&&u(g,"stats-ring-reserve"))return;T=K;let ae=U!==null&&U.el===v?o(f):U,I=ae===null?null:i(ae),F=d(f);I!==null&&r(I),F!==null&&F.measured!==null&&n(F.measured),v=ae===null?null:ae.el,M=ae===null?null:ae.reserve,C=F===null?null:F.ring,g=F===null?null:F.reserve,T=`${R}|${U===null?"none":U.live}|${E(g)}`;return}f?.removeAttribute("data-mobile-nav");let y=document.querySelector('[class*="_composerStack"]');if(y!==null)for(let k of['[class*="_root"]',"[data-slot]"])for(let R of y.querySelectorAll(k)){if(R.matches('[data-testid="todo-panel"]'))continue;let P=R.querySelectorAll("button");if(P.length>0&&![...P].every(H=>H.getAttribute("aria-haspopup")!==null))continue;let O=R.textContent??"";if(/(turns|steps|\bLLM\b|轮|步)/.test(O)&&R.querySelector("textarea, [data-composer-input]")===null){R.setAttribute("data-mobile-nav","stats"),p(R),h(R);return}}},dispose:()=>{l!==0&&(cancelAnimationFrame(l),l=0),m="",_=null,s!==null&&(window.removeEventListener("resize",s),window.visualViewport?.removeEventListener("resize",s),s=null);for(let f of document.querySelectorAll('[data-mobile-nav="stats-ring"], [data-mobile-nav="stats-tps"]')){let y=f;y.style.left="",y.style.top="",y.style.maxWidth=""}for(let f of["stats","stats-ring","stats-ring-dock","stats-tps","stats-tps-row"])for(let y of document.querySelectorAll(`[data-mobile-nav="${f}"]`))y.removeAttribute("data-mobile-nav");for(let f of document.querySelectorAll('[data-mobile-nav="stats-ring-reserve"], [data-mobile-nav="stats-tps-reserve"]'))f.remove()}}}function Zn(e){let t=null,a=o=>{let i=q()?.hasAttribute("data-mobile-preview-full")??!1,r=e(i?"previewExitFullscreen":"previewFullscreen");o.getAttribute("aria-label")!==r&&(o.setAttribute("aria-label",r),o.title=r)},n=()=>{q()?.toggleAttribute("data-mobile-preview-full"),t!==null&&a(t)};return{name:"preview-fullscreen-toggle",scopes:["data-aionui-preview-open","data-mobile-preview-full"],ensure:()=>{let o=document.querySelector("[data-aionui-preview-col]");o!==null&&(t===null&&(t=document.createElement("button"),t.type="button",t.dataset.mobileNav="preview-full-toggle",t.innerHTML=['<svg class="dsh-web-mobile-full-in" viewBox="0 0 16 16" fill="none" aria-hidden="true">','<path d="M6 2H2v4M10 2h4v4M6 14H2v-4M10 14h4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',"</svg>",'<svg class="dsh-web-mobile-full-out" viewBox="0 0 16 16" fill="none" aria-hidden="true">','<path d="M6 2v4H2M10 2v4h4M6 14v-4H2M10 14v-4h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',"</svg>"].join(""),t.addEventListener("click",n)),a(t),t.parentElement!==o&&o.appendChild(t))},dispose:()=>{t?.remove(),t=null}}}function xa(){va?.()}var va=null,hs=200,us='<svg viewBox="0 0 16 16" fill="none" aria-hidden="true" width="18" height="18"><path d="M9.8 3.4 5.2 8l4.6 4.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',ms='<svg viewBox="0 0 16 16" fill="none" aria-hidden="true" width="18" height="18"><path fill-rule="evenodd" clip-rule="evenodd" d="M9.67272 0.522841C10.8339 0.522841 11.76 0.522714 12.4963 0.602493C13.2453 0.683657 13.8789 0.854248 14.4264 1.25197C14.7504 1.48739 15.0355 1.77247 15.2709 2.0965C15.6686 2.64394 15.8392 3.27758 15.9204 4.02655C16.0002 4.7629 16 5.68895 16 6.85014V9.14986C16 10.3111 16.0002 11.2371 15.9204 11.9735C15.8392 12.7224 15.6686 13.3561 15.2709 13.9035C15.0355 14.2275 14.7504 14.5126 14.4264 14.748C13.8789 15.1458 13.2453 15.3163 12.4963 15.3975C11.76 15.4773 10.8339 15.4772 9.67272 15.4772H6.3273C5.16611 15.4772 4.24006 15.4773 3.50371 15.3975C2.75474 15.3163 2.1211 15.1458 1.57366 14.748C1.24963 14.5126 0.964549 14.2275 0.729131 13.9035C0.331407 13.3561 0.160817 12.7224 0.0796529 11.9735C-0.000126137 11.2371 1.25338e-09 10.3111 1.25338e-09 9.14986V6.85014C1.25329e-09 5.68895 -0.000126137 4.7629 0.0796529 4.02655C0.160817 3.27758 0.331407 2.64394 0.729131 2.0965C0.964549 1.77247 1.24963 1.48739 1.57366 1.25197C2.1211 0.854248 2.75474 0.683657 3.50371 0.602493C4.24006 0.522714 5.16611 0.522841 6.3273 0.522841H9.67272ZM5.54303 1.88715V14.1118C5.78636 14.1128 6.04709 14.1169 6.3273 14.1169H9.67272C10.8639 14.1169 11.7032 14.1164 12.3493 14.0465C12.9824 13.9779 13.3497 13.8494 13.6268 13.6482C13.8354 13.4966 14.0195 13.3125 14.1711 13.1039C14.3723 12.8268 14.5007 12.4595 14.5693 11.8264C14.6393 11.1803 14.6398 10.341 14.6398 9.14986V6.85014C14.6398 5.65896 14.6393 4.81967 14.5693 4.1736C14.5007 3.54048 14.3723 3.17318 14.1711 2.89609C14.0195 2.68747 13.8354 2.50337 13.6268 2.35179C13.3497 2.1506 12.9824 2.02212 12.3493 1.95353C11.7032 1.88358 10.8639 1.88307 9.67272 1.88307H6.3273C6.04709 1.88307 5.78636 1.8862 5.54303 1.88715ZM4.1828 1.91166C3.99125 1.9216 3.8148 1.93577 3.65076 1.95353C3.01764 2.02212 2.65034 2.1506 2.37325 2.35179C2.16463 2.50337 1.98052 2.68747 1.82895 2.89609C1.62776 3.17318 1.49928 3.54048 1.43069 4.1736C1.36074 4.81967 1.36023 5.65896 1.36023 6.85014V9.14986C1.36023 10.341 1.36074 11.1803 1.43069 11.8264C1.49928 12.4595 1.62776 12.8268 1.82895 13.1039C1.98052 13.3125 2.16463 13.4966 2.37325 13.6482C2.65034 13.8494 3.01764 13.9779 3.65076 14.0465C4.29683 14.1164 5.13612 14.1169 6.3273 14.1169H9.67272C10.8639 14.1169 11.7032 14.1164 12.3493 14.0465C12.9824 13.9779 13.3497 13.8494 13.6268 13.6482C13.8354 13.4966 14.0195 13.3125 14.1711 13.1039C14.3723 12.8268 14.5007 12.4595 14.5693 11.8264C14.6393 11.1803 14.6398 10.341 14.6398 9.14986V6.85014C14.6398 5.65896 14.6393 4.81967 14.5693 4.1736C14.5007 3.54048 14.3723 3.17318 14.1711 2.89609C14.0195 2.68747 13.8354 2.50337 13.6268 2.35179C13.3497 2.1506 12.9824 2.02212 12.3493 1.95353C11.7032 1.88358 10.8639 1.88307 9.67272 1.88307H6.3273C5.13612 1.88307 4.29683 1.88358 3.65076 1.95353C3.47672 1.97129 3.30027 1.98546 3.10872 1.9954L4.1828 1.91166Z" fill="currentColor"/></svg>';function Yn(e,t,a){let n=null,o=null,i=null,r=!1,d=()=>{let m=q();return m===null?!1:!m.hasAttribute("data-sidebar-collapsed")},p=null,h=()=>{let m=p;return m!==null&&m.isConnected&&m.matches('[data-phase="active"]')?!1:(p=document.querySelector('[data-phase="active"]'),p===null)},s=m=>{if(a!==null&&a.panelOpen()){m.preventDefault(),m.stopPropagation(),a.back();return}t()},l=()=>{if(o===null)return;let m=a!==null&&a.panelOpen(),E=m&&a!==null&&a.subpageOpen(),w=E?"back-level":m?"exit-panel":"open-drawer";if(o.dataset.mobileNavFabMode===w)return;o.dataset.mobileNavFabMode=w;let S=e(E?"back":m?"backToConversation":"open");o.setAttribute("aria-label",S),o.title=S,o.innerHTML=m?us:ms};return{name:"overlay-backdrop-fab",scopes:["*","data-sidebar-collapsed","data-phase"],ensure:()=>{va=()=>{n!==null&&(r=!0,n.style.pointerEvents="none",n.style.opacity="0")};let m=q();if(m===null){i!==null&&(window.clearTimeout(i),i=null),n?.remove(),n=null,o?.remove(),o=null;return}d()?n===null?(n=document.createElement("div"),n.dataset.mobileNav="backdrop",n.setAttribute("role","button"),n.setAttribute("aria-label",e("backdrop")),m.appendChild(n),r=!1):r&&i!==null&&(window.clearTimeout(i),i=null,r=!1,n.style.removeProperty("pointer-events"),n.style.removeProperty("opacity")):n!==null&&(n.style.pointerEvents="none",n.style.opacity="0",r=!0,i===null&&(i=window.setTimeout(()=>{i=null,n?.remove(),n=null},hs+60))),h()&&!d()&&o===null?(o=document.createElement("button"),o.type="button",o.dataset.mobileNav="fab",o.setAttribute("aria-label",e("open")),o.title=e("open"),o.addEventListener("click",s),m.appendChild(o)):(!h()||d())&&o!==null&&(o.remove(),o=null),l()},dispose:()=>{i!==null&&(window.clearTimeout(i),i=null),va=null,p=null,n?.remove(),n=null,o?.remove(),o=null}}}function Qn(){let e=null,t=null;return{name:"file-viewer-open-marker",scopes:["*"],ensure:()=>{let a=q();if(a===null)return;let n=document.querySelector(".dsfv-panel")!==null;n===e&&a===t||(e=n,t=a,n?a.setAttribute("data-file-viewer-open",""):a.hasAttribute("data-file-viewer-open")&&a.removeAttribute("data-file-viewer-open"))},dispose:()=>{e=null,t=null,q()?.removeAttribute("data-file-viewer-open")}}}function de(e){if(typeof e!="object"||e===null)return;let t=e;if(typeof t.current=="string")return t.current;for(let a in t.byId){let n=t.byId[a];if(n===void 0)continue;let o=n.retainedBy?.mainView;if(typeof o=="number"&&o>0&&typeof n.id=="string")return n.id}}function Jn(e){return typeof e?.clear=="function"}function eo(e){return typeof e?.open=="function"}var fs=4,bs=350;async function to(e){let t=e.attempts??fs,a=e.intervalMs??bs;for(let n=0;n<t;n+=1){try{await e.refresh?.()}catch{}if(!e.listed())return!0;n+1<t&&await e.sleep(a)}return!e.listed()}var ao='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.95317V10.0469" stroke="currentColor" stroke-width="1"/><path d="M4.25 6.29688L8 10.0469L11.75 6.29688" stroke="currentColor" stroke-width="1"/><path d="M1.5 10.0469V13.158C1.5 13.3937 1.60536 13.6198 1.79289 13.7865C1.98043 13.9532 2.23478 14.0469 2.5 14.0469H13.5C13.7652 14.0469 14.0196 13.9532 14.2071 13.7865C14.3946 13.6198 14.5 13.3937 14.5 13.158V10.0469" stroke="currentColor" stroke-width="1"/></svg>',gs='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.2" stroke="currentColor" stroke-width="1"/><path d="M8 4.6V8l2.2 1.6" stroke="currentColor" stroke-width="1" stroke-linecap="round"/></svg>';function no(e){let t=e.locale.bind(J),a=()=>de(e.sessions.list.getSnapshot()),n=null,o=null,i=null,r=null,d=null,p=null,h=null,s=null,l=null,m=()=>{r?.remove(),r=null,d=null,p!==null&&document.removeEventListener("pointerdown",p,!0),p=null,h!==null&&document.removeEventListener("keydown",h,!0),h=null,s?.disconnect(),s=null,l!==null&&(window.removeEventListener("resize",l),window.removeEventListener("orientationchange",l)),l=null,o?.setAttribute("aria-expanded","false")},E=()=>{if(r===null||o===null)return;let C=o.getBoundingClientRect();r.style.top=`${Math.round(C.bottom+4)}px`,r.style.right=`${Math.round(window.innerWidth-C.right)}px`},w=(C,g,_)=>{let u=document.createElement("button");u.type="button",u.setAttribute("role","menuitem"),u.dataset.mobileNav=g,u.innerHTML=_;let c=document.createElement("span");return c.textContent=C,u.appendChild(c),u},S=()=>{if(o===null)return;if(r!==null){m();return}let C=document.createElement("div");C.dataset.mobileNav="session-log-menu",C.setAttribute("role","menu"),C.setAttribute("aria-label",t("downloadMenu"));let g=w(t("sessionLog"),"session-log-export",ao);g.disabled=a()===void 0,g.addEventListener("click",()=>{let c=a();m(),c!==void 0&&e.sessionLogDownload.download(c)}),C.appendChild(g),d=g;let _=window.DSHA;if(typeof _?.openDownloads=="function"){let c=w(t("downloads"),"session-log-downloads",gs);c.addEventListener("click",()=>{let L=_?.openDownloads?.();m(),L!==void 0&&L.catch(()=>{})}),C.appendChild(c)}document.body.appendChild(C),r=C,E(),o.setAttribute("aria-expanded","true"),p=c=>{let L=c.target;L instanceof Node&&(C.contains(L)||o!==null&&(L===o||o.contains(L))||m())},document.addEventListener("pointerdown",p,!0),h=c=>{c.key==="Escape"&&(c.preventDefault(),m())},document.addEventListener("keydown",h,!0);let u=q();u!==null&&(s=new MutationObserver(()=>{u.hasAttribute("data-sidebar-collapsed")&&m()}),s.observe(u,{attributes:!0,attributeFilter:["data-sidebar-collapsed"]})),l=()=>{E()},window.addEventListener("resize",l),window.addEventListener("orientationchange",l),window.setTimeout(()=>{g.focus({preventScroll:!0})},0)},T=()=>{d!==null&&(d.disabled=a()===void 0)},v=()=>{let C=q();return C===null?null:C.querySelector('[class*="sidebarCol"] [class*="logoRow"]')??C.querySelector('[class*="logoRow"]')},M=(C,g)=>{g.parentElement!==C&&C.appendChild(g)};return{name:"drawer-session-log",scopes:["*"],ensure:()=>{let C=v();C!==null&&(o===null&&(n=document.createElement("span"),n.dataset.mobileNav="session-log-wrap",o=document.createElement("button"),o.type="button",o.dataset.mobileNav="session-log",o.setAttribute("aria-haspopup","menu"),o.setAttribute("aria-expanded","false"),o.setAttribute("aria-label",t("downloadMenu")),o.title=t("downloadMenu"),o.innerHTML=ao,o.addEventListener("click",S),n.appendChild(o),i=e.sessions.list.subscribe(()=>{T()})),n!==null&&M(C,n),T())},dispose:()=>{m(),i?.(),i=null,n?.remove(),n=null,o=null}}}var ws='<svg width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden="true" stroke-width="1.3"><path d="M8 9.75012C8.9665 9.75012 9.75 8.96662 9.75 8.00012C9.75 7.03362 8.9665 6.25012 8 6.25012C7.0335 6.25012 6.25 7.03362 6.25 8.00012C6.25 8.96662 7.0335 9.75012 8 9.75012Z" stroke="currentColor"/><path d="M13.0107 7.79377C12.9505 7.89401 12.9205 7.94413 12.9205 7.99951C12.9205 8.0549 12.9505 8.10502 13.0106 8.20528L13.9849 9.83006C14.045 9.93029 14.0751 9.9804 14.0751 10.0358C14.0751 10.0911 14.045 10.1413 13.9849 10.2415L13.0037 11.8777C12.9468 11.9726 12.9184 12.0201 12.8725 12.0461C12.8267 12.072 12.7713 12.072 12.6607 12.072H10.6704C10.5598 12.072 10.5045 12.072 10.4586 12.098C10.4128 12.1239 10.3843 12.1714 10.3274 12.2662L9.33825 13.9142C9.28133 14.009 9.25287 14.0564 9.20703 14.0823C9.16118 14.1083 9.10588 14.1083 8.99529 14.1083H7.00486C6.89426 14.1083 6.83896 14.1083 6.79312 14.0823C6.74727 14.0564 6.71881 14.009 6.6619 13.9142L5.67273 12.2662C5.61581 12.1714 5.58735 12.1239 5.54151 12.098C5.49566 12.072 5.44036 12.072 5.32977 12.072H3.33945C3.2288 12.072 3.17347 12.072 3.12761 12.0461C3.08176 12.0201 3.0533 11.9726 2.9964 11.8777L2.0152 10.2415C1.9551 10.1413 1.92505 10.0911 1.92505 10.0358C1.92505 9.9804 1.9551 9.93029 2.0152 9.83006L2.98951 8.20528C3.04963 8.10502 3.07969 8.0549 3.07969 7.99951C3.07968 7.94413 3.04961 7.89401 2.98946 7.79377L2.01529 6.17011C1.95514 6.06987 1.92507 6.01975 1.92507 5.96437C1.92506 5.90899 1.95512 5.85886 2.01524 5.7586L2.9964 4.1224C3.0533 4.0275 3.08176 3.98005 3.12761 3.95408C3.17347 3.92811 3.2288 3.92811 3.33945 3.92811H5.32977C5.44036 3.92811 5.49566 3.92811 5.54151 3.90216C5.58735 3.87621 5.61581 3.82879 5.67273 3.73397L6.6619 2.08599C6.71881 1.99116 6.74727 1.94375 6.79312 1.9178C6.83896 1.89185 6.89426 1.89185 7.00486 1.89185H8.99529C9.10588 1.89185 9.16118 1.89185 9.20703 1.9178C9.25287 1.94375 9.28133 1.99116 9.33825 2.08599L10.3274 3.73397C10.3843 3.82879 10.4128 3.87621 10.4586 3.90216C10.5045 3.92811 10.5598 3.92811 10.6704 3.92811H12.6607C12.7713 3.92811 12.8267 3.92811 12.8725 3.95408C12.9184 3.98005 12.9468 4.0275 13.0037 4.1224L13.9849 5.7586C14.045 5.85886 14.0751 5.90899 14.0751 5.96437C14.0751 6.01975 14.045 6.06987 13.9849 6.17011L13.0107 7.79377Z" stroke="currentColor" stroke-miterlimit="10"/></svg>',vs='[class*="sidebarCol"] [class*="triggerRow"]',oo='button[aria-haspopup="menu"]',xs=400,St="data-mobile-nav-quick-menu",ys="[data-mobile-nav-quick-menu]";function Ct(e){let t=e.locale.bind(J),a=null,n=null,o=null,i=()=>{let E=q();return E===null?null:E.querySelector(vs)},r=()=>{o!==null&&(window.clearTimeout(o),o=null)},d=E=>{let w=document.documentElement;w.setAttribute("data-mobile-nav-quick","");let S=!1,T=()=>{S||(S=!0,r(),w.removeAttribute("data-mobile-nav-quick"))},v=()=>E.getAttribute("aria-expanded")==="true";v()||E.click(),requestAnimationFrame(()=>{let M=document.querySelectorAll('[role="menu"]'),g=(v()&&M.length>0?M[M.length-1]:null)?.querySelector('[role="menuitem"]')??null;if(g===null){v()&&E.click(),T();return}g.click(),o=window.setTimeout(()=>{v()&&E.click(),T()},xs)})},p=()=>{let E=i();if(E===null)return;let w=E.querySelector(oo);w!==null&&d(w)},h=()=>{a=document.createElement("span"),a.dataset.mobileNav="quick-settings-wrap",n=document.createElement("button"),n.type="button",n.dataset.mobileNav="quick-settings",n.setAttribute("aria-label",t("quickSettings")),n.setAttribute("aria-haspopup","dialog"),n.title=t("quickSettings"),n.innerHTML=ws,n.addEventListener("click",p),a.appendChild(n)},s=E=>![...E.children].some(w=>w.getAttribute("data-phase")!==null||w.getAttribute("role")==="status"),l=()=>{for(let E of document.querySelectorAll(ys))E.removeAttribute(St)},m=E=>{let w=document.querySelectorAll('[role="menu"]'),S=w.length>0?w[w.length-1]??null:null;if(S===null)return;let T=E.querySelector(oo);if(!(T!==null&&T.getAttribute("aria-expanded")==="true"&&s(E))){S.removeAttribute(St);return}S.hasAttribute(St)||S.setAttribute(St,"")};return{name:"drawer-quick-settings",scopes:["*"],ensure:()=>{let E=i();E!==null&&((n===null||a===null)&&h(),a!==null&&a.parentElement!==E&&E.appendChild(a),m(E))},dispose:()=>{r(),document.documentElement.removeAttribute("data-mobile-nav-quick"),l(),a?.remove(),a=null,n=null}}}function io(e){return Number.isNaN(e)?1:Math.min(4,Math.max(1,e))}function fe(){return{scale:1,x:0,y:0}}function ro(e,t,a){if(!Number.isFinite(t)||t<=0)return{...e};if(!(e.scale>0))return fe();let n=io(e.scale*t);if(n===1)return fe();let o=n/e.scale;return{scale:n,x:a.x-(a.x-e.x)*o,y:a.y-(a.y-e.y)*o}}function At(e,t){let a=io(e.scale);if(a===1)return fe();let n=Number.isFinite(t.width)&&t.width>0?t.width:0,o=Number.isFinite(t.height)&&t.height>0?t.height:0,i=(a-1)*n/2,r=(a-1)*o/2,d=Number.isFinite(e.x)?Math.min(i,Math.max(-i,e.x)):0,p=Number.isFinite(e.y)?Math.min(r,Math.max(-r,e.y)):0;return{scale:a,x:d,y:p}}function so(e,t){let a=Math.hypot(e.x,e.y),n=Math.hypot(t.x,t.y);return a===0||!Number.isFinite(a)||!Number.isFinite(n)?1:n/a}function lo(e){return e.scale<=1?{scale:2.5,x:0,y:0}:fe()}function co(){let e=null,t=null,a=fe(),n=new Map,o=null,i=null,r=null,d=()=>({width:window.innerWidth,height:window.innerHeight}),p=()=>{for(let _ of document.body.querySelectorAll(':scope > [role="dialog"][aria-modal="true"]')){if(!(_ instanceof HTMLElement))continue;let u=_.querySelector(":scope > :first-child > img");if(u instanceof HTMLImageElement)return{root:_,image:u}}return null},h=()=>{t!==null&&(t.style.transform="",t.style.transformOrigin="",t.style.willChange="",t=null)},s=()=>{e!==null&&(e.removeEventListener("pointerdown",w),e.removeEventListener("pointermove",S),e.removeEventListener("pointerup",T),e.removeEventListener("pointercancel",v),e.removeEventListener("gesturestart",M),e.removeEventListener("touchmove",C),e.getAttribute("data-mobile-nav")==="image-lightbox"&&e.removeAttribute("data-mobile-nav")),h(),n.clear(),o=null,i=null,r=null,a=fe(),e=null},l=()=>{if(t===null)return{x:0,y:0};let _=t.getBoundingClientRect();return{x:_.left+_.width/2-a.x,y:_.top+_.height/2-a.y}},m=()=>{t!==null&&(t.style.transform="translate3d("+a.x+"px, "+a.y+"px, 0) scale("+a.scale+")")},E=()=>{let _=[...n.values()],u=_[0],c=_[1];if(u===void 0||c===void 0)return;let L={x:(u.x+c.x)/2,y:(u.y+c.y)/2},f=l();i={startSpan:{x:c.x-u.x,y:c.y-u.y},startMid:L,startZoom:{...a},anchor:{x:L.x-f.x,y:L.y-f.y}},o=null},w=_=>{if(_.pointerType!=="mouse"){if(n.set(_.pointerId,{x:_.clientX,y:_.clientY}),n.size>=2){E();return}o={pointerId:_.pointerId,startX:_.clientX,startY:_.clientY,originX:a.x,originY:a.y,moved:!1,startedOnImage:_.target===t}}},S=_=>{if(!n.has(_.pointerId))return;let u={x:_.clientX,y:_.clientY};if(n.set(_.pointerId,u),n.size>=2){if(i===null){E();return}let f=[...n.values()],y=f[0],k=f[1];if(y===void 0||k===void 0)return;let R={x:(y.x+k.x)/2,y:(y.y+k.y)/2},P=so(i.startSpan,{x:k.x-y.x,y:k.y-y.y}),O=ro(i.startZoom,P,i.anchor);a=At({scale:O.scale,x:O.x+(R.x-i.startMid.x),y:O.y+(R.y-i.startMid.y)},d()),m();return}if(o===null||o.pointerId!==_.pointerId||!o.startedOnImage)return;let c=u.x-o.startX,L=u.y-o.startY;(Math.abs(c)>4||Math.abs(L)>4)&&(o.moved=!0),a=At({scale:a.scale,x:o.originX+c,y:o.originY+L},d()),m()},T=_=>{if(!n.delete(_.pointerId))return;if(n.size>=2){E();return}if(n.size===1){let L=[...n.entries()][0];if(i=null,o=null,L!==void 0){let[f,y]=L;o={pointerId:f,startX:y.x,startY:y.y,originX:a.x,originY:a.y,moved:!0,startedOnImage:!0}}return}let u=o;if(o=null,i=null,u===null||u.pointerId!==_.pointerId||!u.startedOnImage||u.moved){r=null;return}let c=Date.now();if(r!==null&&c-r.at<=320&&Math.hypot(_.clientX-r.x,_.clientY-r.y)<=28){a=At(lo(a),d()),r=null,m();return}r={at:c,x:_.clientX,y:_.clientY}},v=_=>{n.delete(_.pointerId),n.size<2&&(i=null),n.size===0&&(o=null,r=null)},M=_=>{_.preventDefault()},C=_=>{_.touches.length>1&&_.preventDefault()},g=(_,u)=>{e=_,t=u,a=fe(),n.clear(),o=null,i=null,r=null,e.setAttribute("data-mobile-nav","image-lightbox"),t.style.transformOrigin="50% 50%",t.style.willChange="transform",e.addEventListener("pointerdown",w),e.addEventListener("pointermove",S),e.addEventListener("pointerup",T),e.addEventListener("pointercancel",v),e.addEventListener("gesturestart",M),e.addEventListener("touchmove",C,{passive:!1})};return{name:"image-lightbox-zoom",scopes:["*"],ensure:()=>{let _=p();if(_===null){s();return}if(e===_.root){t!==_.image&&(h(),t=_.image,a=fe(),t.style.transformOrigin="50% 50%",t.style.willChange="transform");return}s(),g(_.root,_.image)},dispose:()=>{s()}}}var Ue=new WeakMap,ya=!1;function ka(){ya=!0}function Ea(){ya=!1}function Ta(){return ya}function Lt(e){return typeof e=="object"&&e!==null&&"parentElement"in e&&e.parentElement!==void 0}function po(e,t,a){let n=performance.now()+t;if(!Lt(e)){if(typeof e!="object"&&typeof e!="function"||e===null)return;Ue.set(e,n);return}let o=e;for(;o!==null&&(Ue.set(o,n),o!==a);)o=Lt(o.parentElement)?o.parentElement:null}function st(e){let t=performance.now(),a=e.target;if(!Lt(a)){if(typeof a!="object"&&typeof a!="function"||a===null)return!1;let o=Ue.get(a);return o===void 0?!1:o<=t?(Ue.delete(a),!1):!0}let n=a;for(;n!==null;){let o=Ue.get(n);if(o!==void 0)if(o<=t)Ue.delete(n);else return!0;n=Lt(n.parentElement)?n.parentElement:null}return!1}var ks=["node","session","summary","result"],Es=["sessionId","id"],Ts=["__reactFiber$","__reactInternalInstance$"];function _s(e){if(typeof e!="object"||e===null)return null;let t=e.id;return typeof t=="string"?t:null}function Ss(e,t){if(e==null)return null;for(let a of ks){let n=_s(e[a]);if(n!==null&&t(n))return n}for(let a of Es){let n=e[a];if(typeof n=="string"&&t(n))return n}return null}function Mt(e,t,a=60){let n=e;for(let o=0;o<a&&n!==null&&n!==void 0;o+=1){let i=Ss(n.memoizedProps,t);if(i!==null)return i;n=n.return}return null}function Rt(e){if(e==null||typeof e!="object")return null;let t=e;for(let a of Ts)for(let n of Object.keys(t)){if(!n.startsWith(a))continue;let o=t[n];if(typeof o=="object"&&o!==null)return o}return null}function _a(e,t,a){return Math.abs(t.x-e.x)<=a&&Math.abs(t.y-e.y)<=a}var Cs=.45;function ho(e,t=Cs){return Math.round(e*t)}var Sa=8,As=.16,uo=.13,yo=60,Ls=.45,Ms=.45,Pe=350,Rs=300,Os=8,He=110,mo=280,fo=101,Ps=.45,Ns=.16,Is=.45,ye=0,Fe=!1,ke=[],ct=0,Aa=0,ze=!1,Ee=0,dt=null,ee=null,qe=!1,ko=0,Ne=!1,be=!1,pt=!1,Ie="drawer",La=!1,Eo=()=>!1;function Hs(e,t,a){let n=a?-t.dx:t.dx;if(Math.abs(n)<=e.lockPx||Math.abs(n)<=Math.abs(t.dy))return"none";if(e.drawerOpen){if(Math.abs(n)/e.viewportWidthPx>=e.closeDistanceRatio)return"close";let r=a?-t.velX:t.velX;return r>0!=n>0?"none":Math.abs(r)>=e.closeVelocity?"close":"none"}return n<=0?"none":n/e.viewportWidthPx>=e.openDistanceRatio||(a?-t.velX:t.velX)>=e.openVelocity?"open":"none"}function Fs(e,t,a){let n=a?-t.dx:t.dx;if(Math.abs(n)<=e.lockPx||Math.abs(n)<=Math.abs(t.dy))return"none";let o=a?-t.velX:t.velX;if(n<0)return e.panelOpen||e.drawerOpen?"none":-n/e.viewportWidthPx>=e.distanceRatio?"files":o>0!=n>0?"none":-o>=e.velocity?"files":"none";if(e.drawerOpen){let i=e.drawerCloseDistanceRatio??e.distanceRatio;return n/e.viewportWidthPx>=i?"close":o<=0?"none":o>=e.velocity?"close":"none"}return e.panelOpen?n/e.viewportWidthPx>=e.distanceRatio?"files":o>0!=n>0?"none":o>=e.velocity?"files":"none":"none"}function zs(e,t,a){let n=a-t,o=e.filter(p=>p.t>=n);if(o.length<2)return 0;let i=o[o.length-2],r=o[o.length-1],d=r.t-i.t;return d<=0?0:(r.x-i.x)/d}function qs(e,t,a,n){let o=a?t-e:e;return o>=0&&o<=n.startZonePx}function bo(e,t,a,n){let o=a?e:t-e;return o>=0&&o<=n}function Ds(e,t){return e||!t?"drawer":"files"}function Bs(e,t,a,n){let o=e<=0?-1:1,i=Math.abs(e),r=a?-t:t;return n?r>=0?null:o*Math.min(i,-r)+0:r<=0?null:o*(i-Math.min(i,r))+0}function To(e,t){let a=t?-e:e;return a<=0?null:t?`translateX(max(0px, calc(${fo}% - ${a}px)))`:`translateX(min(0px, calc(-${fo}% + ${a}px)))`}function Ws(e){let t=e;for(;t!==null;){if((t.overflowX==="auto"||t.overflowX==="scroll")&&t.scrollWidth>t.clientWidth+1)return t;t=t.parent}return null}function Xe(){let e=q();return e===null?null:e.querySelector(':scope > [class*="sidebarCol"]')}function Ma(){let e=q();return e!==null&&!e.hasAttribute("data-sidebar-collapsed")}function Vs(){let e=document.querySelector("[data-sidebar-right-panel]");return e!==null&&e.hasAttribute("data-sidebar-right-open")}function js(e){let t=null,a=e;for(;a!==null;)t={parent:t,scrollWidth:a.scrollWidth,clientWidth:a.clientWidth,overflowX:getComputedStyle(a).overflowX},a=a.parentElement;return t}function Ht(){return document.querySelector('[aria-modal="true"]')!==null}function Ra(){return document.documentElement.hasAttribute("data-dsh-taskboard-active")||document.documentElement.hasAttribute("data-dsh-ssh-active")||document.querySelector("[data-conversation-composer-overlay]")!==null}function _o(){if(typeof window>"u")return!1;let e=window.getSelection();if(e!==null&&!e.isCollapsed)return!0;if(typeof document>"u")return!1;let t=document.activeElement;if(t===null)return!1;let a=t.tagName;if(a!=="TEXTAREA"&&a!=="INPUT")return!1;try{let{selectionStart:n,selectionEnd:o}=t;return typeof n=="number"&&typeof o=="number"&&n!==o}catch{return!1}}function So(){return performance.now()<Ee}function Co(e){return document.documentElement.hasAttribute("data-mobile-nav-dragging")||document.body.hasAttribute("data-mobile-nav-dragging")?!0:e.target instanceof Element&&e.target.closest("[data-mobile-nav-dragging]")!==null}var go=200;function Us(e){let t=e.closest(".dsh-pet-root");if(t!==null)return t;if(e.closest('[data-mobile-nav="frame"]')!==null)return null;let a=e;for(;a!==null;){if(a instanceof HTMLElement){let n=getComputedStyle(a);if((n.position==="fixed"||n.position==="absolute")&&a.offsetWidth<=go&&a.offsetHeight<=go)return a}a=a.parentElement}return null}function Ao(e){return e.target instanceof Element&&Us(e.target)!==null}function wo(){ee=null,qe=!1,be=!1,pt=!1,Ne=It();let e=Xe();if(e===null||!ze)return;ee=e;let t=e.getBoundingClientRect().width*He/100;ko=Ne?t:-t}var Ca=!1,Ge=0;function Oa(){if(!Ca)return;Ca=!1,ee?.style.removeProperty("content-visibility");let e=Xe();e!==null&&e!==ee&&e.style.removeProperty("content-visibility")}function Gs(e){if(be||pt)return;let t=Xe();if(t===null||Ht()||Ra()){pt=!0;return}ee=t,qe=!0,t.style.setProperty("transition","none","important");let a=To(1e-4,Ne);t.style.setProperty("transform",a??`translateX(-${He}%)`,"important"),t.style.willChange="transform",t.style.setProperty("content-visibility","hidden","important"),Ca=!0,be=!0,e.layout.toggleSidebar(),Ge=requestAnimationFrame(()=>{Ge=requestAnimationFrame(()=>{Ge=0,Oa()})})}function vo(e,t){if(!Fe||Ie!=="drawer")return;if(!ze){let n=Ne?-t:t;if(!be&&(n<Os||(Gs(e),!be)))return;let o=To(t,Ne);if(o===null){ee?.style.setProperty("transform",`translateX(-${He}%)`,"important");return}ee?.style.setProperty("transform",o,"important");return}if(ee===null)return;let a=Bs(ko,t,Ne,ze);if(a===null){qe=!0,ee.style.setProperty("transition","none","important"),ee.style.setProperty("transform","translateX(0px)","important");return}qe=!0,ee.style.setProperty("transition","none","important"),ee.style.setProperty("transform",`translateX(${a}px)`,"important")}function Nt(){let e=ee;!qe||e===null||(qe=!1,e.style.removeProperty("transition"),e.style.removeProperty("transform"))}var Ke=null;function Ot(){let e=Ke;if(e===null)return;Ke=null,window.clearTimeout(e.timer),e.el.style.removeProperty("transition"),e.el.style.removeProperty("transform");let t=q();t!==null&&!t.hasAttribute("data-sidebar-collapsed")&&e.ctx.layout.toggleSidebar()}function Lo(e,t,a){let n=Ke;if(!(n!==null&&n.el===t&&n.target===a)){if(Ot(),window.matchMedia("(prefers-reduced-motion: reduce)").matches){xa(),Ee=performance.now()+Pe,Ke={el:t,ctx:e,timer:0,target:a},Ot();return}t.style.setProperty("transition",`transform ${mo}ms ease-in-out`,"important"),t.style.getPropertyValue("transform")!==""&&t.getBoundingClientRect(),t.style.setProperty("transform",a,"important"),xa(),Ee=performance.now()+Pe,Ke={el:t,ctx:e,timer:window.setTimeout(Ot,mo+40),target:a}}}function Pt(e){let t=ee;if(ee=null,qe=!1,t===null){Nt(),e.layout.toggleSidebar(),Ee=performance.now()+Pe;return}let a=Ne?`translateX(${He}%)`:`translateX(-${He}%)`;Lo(e,t,a)}function Mo(e){if(!Ma()||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return!1;let t=Xe();if(t===null)return!1;let a=It()?`translateX(${He}%)`:`translateX(-${He}%)`;return Lo(e,t,a),!0}function Oe(e,t=!1){if(Ke!==null){t&&Ot();return}let a=be;if(be=!1,pt=!1,Oa(),a&&e!==null&&ee!==null&&!t){$e(),Pt(e);return}Nt(),$e(),a&&e!==null&&(e.layout.toggleSidebar(),Ee=performance.now()+Pe)}function Ks(e,t,a){if(So()||Ht()||Ra()||_o()||Co(e)||Ao(e)||!(e.target instanceof Element)||Ws(js(e.target))!==null||e.target.closest('[class*="_composerSeat"], [data-composer-card], [class*="_dock"]')!==null)return!1;let n=Ma(),o=ho(a,Ps);if(n){let i=q();if(i===null)return!1;let r=i.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom||e.target.closest('[class*="sessionRow"] button')!==null)return!1;let d=Xe(),p=d===null?null:d.getBoundingClientRect(),h=p!==null&&e.clientX>=p.left&&e.clientX<=p.right;Ie=Ds(h,bo(e.clientX,a,t,o))}else if(qs(e.clientX,a,t,{startZonePx:ho(a)}))Ie="drawer";else if(bo(e.clientX,a,t,o))Ie="files";else return!1;return ye=e.pointerId,Fe=!1,ct=e.clientX,Aa=e.clientY,ke=[{t:e.timeStamp,x:e.clientX}],!0}function $s(e){let t=e.clientX-ct,a=e.clientY-Aa;return Math.max(Math.abs(t),Math.abs(a))<Sa?!1:Co(e)||Ao(e)||Math.abs(t)<=Math.abs(a)?($e(),!1):(Fe=!0,ze=Ma(),Ie==="files"?(La=Vs(),ze&&wo(),ka(),!0):(ka(),wo(),!0))}function xo(e){ke.push({t:e.timeStamp,x:e.clientX});let t=e.timeStamp-yo,a=0;for(;a<ke.length-1&&ke[a].t<t;)a+=1;a>0&&(ke=ke.slice(a))}function Xs(e,t,a,n){let o=Fe,i=be;be=!1,pt=!1;let r=Ie==="files",d=La,p=zs(ke,yo,t.timeStamp),h=t.clientX-ct,s=t.clientY-Aa;if($e(),!o){i&&Pt(e);return}let m=Ht()||!i&&So()?"none":r?Fs({distanceRatio:Ns,velocity:Is,lockPx:Sa,viewportWidthPx:n,panelOpen:d,drawerOpen:ze,drawerCloseDistanceRatio:uo},{dx:h,dy:s,velX:p},a):Hs({openDistanceRatio:As,closeDistanceRatio:uo,openVelocity:Ls,closeVelocity:Ms,lockPx:Sa,viewportWidthPx:n,drawerOpen:ze},{dx:h,dy:s,velX:p},a);if(Oa(),i){m==="open"?(Nt(),Ee=performance.now()+Pe):Pt(e),t.target instanceof Element&&lt(t.target);return}if(t.target instanceof Element){if(m==="close"){lt(t.target),Pt(e);return}Nt(),m==="open"&&(lt(t.target),e.layout.toggleSidebar(),Ee=performance.now()+Pe),m==="files"&&(Eo(),lt(t.target),Ee=performance.now()+Pe),r&&m==="none"&&lt(t.target)}}function lt(e){let t=Xe(),a=t!==null&&t.contains(e)?t:q()??null;po(e,Rs,a),dt=e}function $e(){ye=0,Fe=!1,ke=[],Ie="drawer",La=!1,Ea()}function It(){let e=q();return e!==null&&getComputedStyle(e).direction==="rtl"}function Ro(e,t){z(e,"dsh-web-mobile: sidebar swipe gestures",()=>{Eo=t;let a=()=>window.innerWidth||document.documentElement.clientWidth||0,n=l=>{if(dt=null,Ea(),!(l.pointerType!=="touch"&&l.pointerType!=="pen")){if(ye!==0&&ye!==l.pointerId){Oe(e);return}Ks(l,It(),a())}},o=l=>{if(l.pointerId===ye){if(Ht()||Ra()){Oe(e);return}if(Fe)xo(l),vo(e,l.clientX-ct);else{if(_o()){$e();return}$s(l)&&(xo(l),vo(e,l.clientX-ct))}}},i=l=>{l.pointerId===ye&&Xs(e,l,It(),a())},r=l=>{l.pointerId===ye&&Oe(e)},d=l=>{if(dt===null||!(l.target instanceof Element))return;let m=l.target.closest('[data-mobile-nav="backdrop"], [data-mobile-nav="fab"]');m!==null&&!m.contains(dt)||st(l)&&(l.stopPropagation(),l.preventDefault(),dt=null)},p=()=>{document.hidden&&Oe(e)},h=l=>{if(ye!==0){if(l.touches.length!==1||!l.cancelable||document.hidden){Oe(e);return}Fe&&l.preventDefault()}};document.addEventListener("pointerdown",n,!0),document.addEventListener("pointermove",o,!0),document.addEventListener("pointerup",i,!0),document.addEventListener("pointercancel",r,!0),document.addEventListener("click",d,!0),document.addEventListener("touchmove",h,{capture:!0,passive:!1});let s=()=>Oe(e);return document.addEventListener("visibilitychange",p),window.addEventListener("blur",s),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("pointermove",o,!0),document.removeEventListener("pointerup",i,!0),document.removeEventListener("pointercancel",r,!0),document.removeEventListener("click",d,!0),document.removeEventListener("touchmove",h,{capture:!0}),document.removeEventListener("visibilitychange",p),window.removeEventListener("blur",s),Ge!==0&&(cancelAnimationFrame(Ge),Ge=0),Oe(e,!0)}})}var Oo=12,Ze=null,Zs='button[data-dsh-taskboard-entry], button[data-dsh-ssh-entry], [class*="newSession"], [class*="sessionRow"], [class*="searchResultRow"], [class*="searchResultWorkspace"], [class*="panelRow"]';function ht(e){Mo(e)||e.layout.toggleSidebar()}function Po(e){z(e,"dsh-web-mobile: drawer close (Escape + navigate)",()=>{let t=()=>{ht(e)},a=()=>{let k=q();return k!==null&&!k.hasAttribute("data-sidebar-collapsed")},n=k=>{k.key==="Escape"&&document.querySelector('[aria-modal="true"]')===null&&a()&&t()},o=()=>document.querySelector('[data-mobile-nav="frame"] > [class*="sidebarCol"]'),i=k=>{if(document.querySelector('[aria-modal="true"]')!==null||!a()||!(k instanceof Element))return!1;let R=o();return R===null||!R.contains(k)||k.closest('[class*="sessionRow"] button')!==null||k.closest('button[class*="panelRow"][aria-haspopup="menu"]')!==null?!1:k.closest(Zs)!==null},r=k=>!(k instanceof Element&&k.closest("[data-dsha-session-select]")!==null)&&i(k),d=0,p="",h=null,s=null,l=k=>{if(!k.isTrusted)return;let R=k.target;R instanceof Element&&R.closest('[class*="sessionRow"] [class*="_title"]')!==null&&(k.preventDefault(),k.stopPropagation())},m=()=>o()?.querySelector('[role="treeitem"][aria-selected="true"]')?.querySelector('[class*="_title"]')?.textContent?.trim()??null,E=()=>{h?.disconnect(),h=null,s!==null&&window.clearTimeout(s),s=null,p=""},w=()=>{E(),p=m()??"";let k=o();k!==null&&(h=new MutationObserver(()=>{if(!a()){E();return}let R=m();R!==null&&R!==p&&(E(),t())}),h.observe(k,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["aria-selected"]}),s=window.setTimeout(E,2e3))},S=k=>e.sessions.list.getSnapshot().byId[k]!==void 0,T=(k,R)=>{if(Ze===null||!_a(Ze,{x:R.clientX,y:R.clientY},Oo))return null;let P=Mt(Rt(k),S);return P===null||de(e.sessions.list.getSnapshot())===P?null:P},v=null,M=!1,C=0,g=()=>{M=!0,v?.(),v=null,C!==0&&(window.clearTimeout(C),C=0)},_=k=>{g(),M=!1;let R=()=>{M||(g(),a()&&t())};v=e.sessions.list.subscribe(()=>{de(e.sessions.list.getSnapshot())===k&&(C!==0&&window.clearTimeout(C),C=window.setTimeout(()=>{C=0,R()},0))})},u=0,c=k=>{u=performance.now(),Ze=k.pointerType==="touch"||k.pointerType==="pen"?{x:k.clientX,y:k.clientY}:null},L=k=>{let R=k.target;if(Ta()||st(k))return;if(R instanceof Element&&R.closest('[data-mobile-nav="backdrop"]')!==null){a()&&t();return}let P=R instanceof Element?R.closest('[role="treeitem"][data-dsha-session-select]'):null;if(P!==null&&k.detail>0&&i(R)){if(k.defaultPrevented||Ze!==null&&(performance.now()-u>=500||!_a(Ze,{x:k.clientX,y:k.clientY},Oo)))return;k.preventDefault(),k.stopPropagation(),E(),g(),d=performance.now(),P.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,view:window,detail:0}));return}performance.now()-d<500||r(R)&&t()},f=k=>{if(Ta()||st(k)||k.pointerType!=="touch"&&k.pointerType!=="pen")return;let R=k.target;if(!(R instanceof Element)||!r(R))return;let P=R.closest('[role="treeitem"]');if(P!==null){if(d=performance.now(),P.getAttribute("aria-selected")==="true")t();else{let O=T(P,k);O===null?(g(),w()):(E(),eo(e.sessions)?(_(O),e.sessions.open(O)):(g(),w()))}return}},y=()=>{a()&&t()};return document.addEventListener("dsha-session-open",y),document.addEventListener("dblclick",l,!0),document.addEventListener("keydown",n,!0),document.addEventListener("click",L,!0),document.addEventListener("pointerdown",c,!0),document.addEventListener("pointerup",f,!0),()=>{E(),g(),Ze=null,document.removeEventListener("dsha-session-open",y),document.removeEventListener("dblclick",l,!0),document.removeEventListener("keydown",n,!0),document.removeEventListener("click",L,!0),document.removeEventListener("pointerdown",c,!0),document.removeEventListener("pointerup",f,!0)}})}var Pa=!1,Na=!1,Ft=Dn({requestFrame:e=>{let t=0;return t=requestAnimationFrame(()=>{t=0,e()}),()=>{t!==0&&cancelAnimationFrame(t)}}});function No(e){return Pa?()=>{}:(Pa=!0,z(e,"dsh-web-mobile: DOM reconciler",()=>{let t=new MutationObserver(a=>{let n=new Set;for(let o of a)(o.target instanceof Element?o.target:o.target.parentElement)?.closest("[data-chat-flow]")||n.add(qn(o));n.size>0&&Ft.note(n)});return t.observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0,characterData:!0,attributeFilter:["style","class","data-phase","data-sidebar-collapsed","data-aionui-explorer-open","data-aionui-preview-open","data-mobile-preview-full"]}),Ft.activate(),()=>{t.disconnect(),Ft.deactivate()}}),()=>{Pa=!1})}function te(e){return Ft.register(e)}function Io(e,t){if(Na)return()=>{};Na=!0;let a=e.locale.bind(J),n=[te(Zn(a)),te(jn()),te(Un()),te(Xn()),te(Yn(a,()=>ht(e),t)),te(t.task),te(Qn()),te(no(e)),te(Ct(e)),te(co())];return()=>{for(let o of n)o();Na=!1}}var ut="dsh-mobile-visible-band";var Ho="data-mobile-nav-ios",Ia="width=device-width, initial-scale=1, viewport-fit=cover",Fo="--dsh-web-mobile-vh",Ha=()=>document.querySelector('meta[name="viewport"]');function zo(){let e=null,t=null,a=!1,n=()=>{let d=Ha();d!==null&&(e===null&&(e=d.content),!(a||d.content===Ia)&&(a=!0,d.content=Ia,a=!1))},o=new MutationObserver(n),i=()=>{let d=Ha();d!==t&&(t!==null&&o.disconnect(),t=d,d!==null&&o.observe(d,{attributes:!0,attributeFilter:["content"]}))},r=new MutationObserver(()=>{i(),n()});return r.observe(document.head,{childList:!0}),i(),n(),()=>{o.disconnect(),r.disconnect();let d=Ha();d!==null&&e!==null&&d.content===Ia&&(d.content=e)}}function qo(){let e=document.documentElement,t=0,a=0,n="",o="",i=0,r=0,d=h=>{e.style.setProperty("--dsha-mobile-visible-vh",h),document.dispatchEvent(new CustomEvent(ut))},p=()=>{let h=window.innerHeight,s=window.innerWidth,l=window.visualViewport,E=`${Math.max(1,Math.min(h,l?.height??h))}px`,w=`${l?.offsetTop??0}px`;if(i=E===o?i+1:0,o=E,i>=2&&e.style.getPropertyValue("--dsha-mobile-visible-vh")!==E?d(E):i<2&&r===0&&(r=requestAnimationFrame(()=>{r=0,p()})),e.style.getPropertyValue("--dsha-mobile-viewport-top")!==w&&e.style.setProperty("--dsha-mobile-viewport-top",w),t===0||h>t||s!==a){t=h,a=s;let S=`${h}px`;S!==n&&(n=S,e.style.setProperty(Fo,S))}};return p(),window.addEventListener("resize",p),window.visualViewport?.addEventListener("resize",p),window.visualViewport?.addEventListener("scroll",p),()=>{window.removeEventListener("resize",p),window.visualViewport?.removeEventListener("resize",p),window.visualViewport?.removeEventListener("scroll",p),r!==0&&cancelAnimationFrame(r),r=0,e.style.removeProperty("--dsha-mobile-visible-vh"),e.style.removeProperty("--dsha-mobile-viewport-top"),n="",e.style.removeProperty(Fo)}}function Do(e){if(!e)return;let t=document.documentElement;return t.setAttribute(Ho,""),()=>{t.removeAttribute(Ho)}}var Ys='[data-dsh-responsive-part="sidebar-toggle"]:not([data-mobile-nav])',Bo='[data-mobile-nav="dismiss-shadow"]';function Qs(){if(typeof document>"u")return;let e=document.querySelector(Bo),t=document.querySelector(Ys),a=t?.closest('[data-pane="sidebar"]')??null;if(t===null||a===null){e?.remove();return}if(e!==null&&e.parentElement===a&&a.firstElementChild===e)return;let n=e??document.createElement("span");e===null&&(n.setAttribute("data-mobile-nav","dismiss-shadow"),n.setAttribute("data-dsh-responsive-part","sidebar-toggle"),n.setAttribute("aria-hidden","true"),n.style.setProperty("display","none","important")),a.insertBefore(n,a.firstElementChild)}function Wo(){if(Fa)return()=>{};Fa=!0;let e=null,t=te({name:"frame-marker",scopes:["*"],ensure:()=>{e=fa(),e!==null&&!e.hasAttribute("data-mobile-nav")&&e.setAttribute("data-mobile-nav","frame"),Qs()},dispose:()=>{e!==null&&(e.removeAttribute("data-mobile-nav"),e.removeAttribute("data-mobile-preview-full"),e.removeAttribute("data-aionui-explorer-open"),e.removeAttribute("data-aionui-preview-open")),typeof document<"u"&&document.querySelector(Bo)?.remove(),e=null}}),a=te(zn());return()=>{a(),t(),Fa=!1}}var Fa=!1;function Vo(e){z(e,"dsh-web-mobile: status bar theme + viewport + zoom guard",()=>{let t=document.createElement("meta");t.name="theme-color";let a=()=>getComputedStyle(document.body).backgroundColor,n=typeof CSS<"u"&&typeof CSS.supports=="function"?p=>CSS.supports(p):null;t.content=a(),t.parentElement===null&&document.head.appendChild(t);let o=new MutationObserver(()=>{t.content=a()});o.observe(document.body,{attributes:!0,attributeFilter:["data-ds-dark-theme"]});let i=zo(),r=Do(Ve(navigator,n)),d=qo();return()=>{d(),o.disconnect(),i(),t.remove(),r?.()}})}var zt="data-mobile-nav-selecting";function Js(){let e=window.getSelection();if(e===null||e.isCollapsed)return!1;let t=e.anchorNode;if(t===null)return!1;let a=t instanceof HTMLElement?t:t.parentElement;return a===null||a.closest("[data-composer-card]")!==null?!1:a.closest("[data-phase]")!==null}function jo(e){z(e,"dsh-web-mobile: selection chrome yield",()=>{if(typeof document>"u")return;let t=document.documentElement,a=()=>{let n=Js();n!==t.hasAttribute(zt)&&(n?t.setAttribute(zt,""):t.removeAttribute(zt))};return document.addEventListener("selectionchange",a),a(),()=>{document.removeEventListener("selectionchange",a),t.removeAttribute(zt)}})}var Uo='[data-mobile-nav="frame"] button[class*="_trigger"][aria-haspopup="tree"][aria-expanded]:not([class*="_switcherTrigger"])',el='[class*="ZKlsPq_root"], [class*="ZKlsPq_menu"], [class*="h8S2Va_root"], [class*="h8S2Va_menu"]',tl=800,al=1e3,Go=["mouseover","mouseout","mouseenter","mouseleave"];function Ko(e){z(e,"dsh-web-mobile: lineage chip touch toggle",()=>{if(typeof PointerEvent>"u")return;let t=0,a=()=>{t=Date.now()+tl},n=null,o=0,i=h=>{if(h.pointerType!=="touch"&&h.pointerType!=="pen")return;a();let s=h.target;if(!(s instanceof Element))return;let l=s.closest(Uo);if(l===null)return;let m=l.getAttribute("aria-expanded")==="true";l.dispatchEvent(new KeyboardEvent("keydown",{key:m?"Escape":"ArrowDown",bubbles:!0,cancelable:!0})),n=l,o=Date.now()+al},r=h=>{if(n===null)return;if(Date.now()>=o){n=null;return}let s=h.target;s instanceof Element&&s.closest(Uo)===n&&(n=null,h.stopPropagation())},d=h=>{h.pointerType!=="touch"&&h.pointerType!=="pen"||a()},p=h=>{if(Date.now()>=t||!h.isTrusted)return;let s=h.target;s instanceof Element&&s.closest(el)!==null&&h.stopImmediatePropagation()};document.addEventListener("pointerdown",d,!0),document.addEventListener("pointerup",i,!0),document.addEventListener("click",r,!0);for(let h of Go)document.addEventListener(h,p,!0);return()=>{document.removeEventListener("pointerdown",d,!0),document.removeEventListener("pointerup",i,!0),document.removeEventListener("click",r,!0);for(let h of Go)document.removeEventListener(h,p,!0)}})}var nl="workspace",ol='data-mobile-nav="session-delete"',za="var(--dsw-alias-state-error-primary, #b91c1c)",il='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.4782 4.84067L14.2138 10.1152C14.1102 12.1872 14.067 13.0115 13.3866 13.9607C13.1044 14.3546 12.7498 14.6912 12.3424 14.9535C11.8239 15.2872 11.2415 15.4316 10.5585 15.4998C9.88727 15.5668 9.04946 15.5656 7.99998 15.5656C6.95051 15.5656 6.1127 15.5668 5.44142 15.4998C4.75851 15.4316 4.17602 15.2872 3.65753 14.9535C3.25012 14.6912 2.89559 14.3546 2.61332 13.9607C1.93296 13.0115 1.88979 12.1872 1.78619 10.1152L1.52179 4.84067L2.89006 4.77277L3.15343 10.0463C3.26221 12.2218 3.32452 12.6015 3.72646 13.1624C3.90825 13.4161 4.13686 13.6334 4.39927 13.8023C4.66204 13.9714 5.00263 14.0792 5.57825 14.1367C6.16562 14.1953 6.92298 14.1963 7.99998 14.1963C9.07699 14.1963 9.83434 14.1953 10.4217 14.1367C10.9973 14.0792 11.3379 14.1367 11.6007 13.8023C11.8631 13.6334 12.0917 13.4161 12.2735 13.1624C12.6755 12.6015 12.7378 12.2218 12.8465 10.0463L13.1099 4.77277L14.4782 4.84067ZM5.43011 6.22849H6.7994V11.3909H5.43011V6.22849ZM9.20056 6.22849H10.5699V11.3909H9.20056V6.22849ZM8.53597 0.434431C9.17976 0.434431 9.6522 0.426926 10.0966 0.571258C10.2357 0.616451 10.3717 0.672554 10.502 0.738948C10.9182 0.951107 11.2464 1.29099 11.7015 1.74612L12.4978 2.54136H15.3742V3.91169H0.625732V2.54136H3.50218L4.29845 1.74612C4.75358 1.29099 5.08174 0.951107 5.49801 0.738948C5.62831 0.672554 5.76425 0.616451 5.90334 0.571258C6.34776 0.426926 6.82021 0.434431 7.46399 0.434431H8.53597ZM7.46399 1.80476C6.73208 1.80476 6.51641 1.81187 6.32617 1.87369C6.25545 1.89667 6.18668 1.92533 6.12041 1.95907C5.96398 2.03878 5.82348 2.16253 5.44142 2.54136H10.5585C10.1765 2.16253 10.036 2.03878 9.87955 1.95907C9.81329 1.92533 9.74452 1.89667 9.6738 1.87369C9.48356 1.81187 9.26789 1.80476 8.53597 1.80476H7.46399Z" fill="currentColor" /></svg>';function De(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function $o(e){z(e,"dsh-web-mobile: session-menu delete",()=>{let t=e.locale.bind(J),a=(f,y)=>e.locale.bind(nl)(f,y),n=null,o=0,i=null,r=null,d=0,p=f=>{let y=f.getAttribute("data-row-key")??"";if(y.startsWith("session:")){let R=y.slice(8);if(R!=="")return R}let k=f.getAttribute("data-dsha-session-select");return k!==null&&k!==""?k:Mt(Rt(f),M)},h=f=>(f.querySelector('[class*="_itemLabel"]')??f).textContent?.trim()??"",s=f=>{let y=[...f.querySelectorAll('[role="menuitem"]')].map(h),k=a("rename"),R=a("menu.fork");return y.includes(k)&&y.includes(R)&&y.includes(a("menu.archiveSession"))},l=()=>{r!==null&&(document.removeEventListener("keydown",r,!0),r=null),i!==null&&(i.backdrop.remove(),i.card.remove(),i=null)},m=(f,y)=>{l();let k=document.body,R=document.createElement("div");R.dataset.mobileNav="delete-dialog-backdrop";let P=document.createElement("div");P.dataset.mobileNav="delete-dialog",P.setAttribute("role","dialog"),P.setAttribute("aria-modal","true"),P.innerHTML=`
        <div data-mobile-nav="delete-confirm-title">${De(t("deleteConfirmTitle"))}</div>
        <div data-mobile-nav="delete-confirm-desc">${De(t("deleteConfirmDesc",{title:y}))}</div>
        <div data-mobile-nav="delete-confirm-actions">
          <button type="button" data-mobile-nav="delete-confirm-no">${De(t("deleteConfirmNo"))}</button>
          <button type="button" data-mobile-nav="delete-confirm-yes">${De(t("deleteConfirmYes"))}</button>
        </div>
        <div data-mobile-nav="delete-error" role="alert" hidden></div>`;let O=P.querySelector('[data-mobile-nav="delete-confirm-no"]'),H=P.querySelector('[data-mobile-nav="delete-confirm-yes"]'),B=P.querySelector('[data-mobile-nav="delete-error"]');O?.addEventListener("click",l),R.addEventListener("click",I=>{I.target===R&&l()});let U=I=>{I.key==="Escape"&&l()};document.addEventListener("keydown",U,!0),r=U;let K=()=>{H!==null&&(H.disabled=!1,H.textContent=t("deleteConfirmYes")),O!==null&&(O.disabled=!1)},$=I=>{B!==null&&(B.textContent=I,B.hidden=!1),K()},ae=(I,F)=>{let D=I?.error?.code;if(D==="session-not-found")return t("deleteErrorNotFound");if(D==="session-busy")return t("deleteErrorBusy");let X=I?.error?.message??(F instanceof Error?F.message:String(F));return t("deleteErrorGeneric",{message:X})};H?.addEventListener("click",async()=>{H.disabled=!0,O!==null&&(O.disabled=!0),H.textContent=t("deletePending"),B!==null&&(B.hidden=!0);let I=++d;try{let he=await fetch("/api/mobile-nav.session.delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sessionId:f})}),ce=await he.json().catch(()=>null);if(!he.ok||ce===null||ce.ok!==!0){$(ae(ce,new Error(`HTTP ${he.status}`)));return}}catch(he){let ce=!1;try{ce=await to({listed:()=>e.sessions.list.getSnapshot()?.byId?.[f]!==void 0,refresh:async()=>{await e.sessions.refresh?.()},sleep:ta=>new Promise(aa=>{window.setTimeout(()=>{aa()},ta)})})}catch{ce=!1}if(!ce){$(ae(null,he));return}}let F=de(e.sessions.list.getSnapshot())===f;if(I!==d)return;l(),F&&Jn(e.sessions)&&e.sessions.clear();let D=e.sessions;try{await D.refresh?.()}catch(he){console.warn("[dsh-web-mobile] session list refresh after delete failed:",he)}let X=q();X===null||X.hasAttribute("data-sidebar-collapsed")||F&&window.matchMedia(Re).matches&&ht(e)}),k.appendChild(R),R.appendChild(P),i={backdrop:R,card:P}},E=f=>{l();let y=document.body,k=document.createElement("div");k.dataset.mobileNav="delete-dialog-backdrop";let R=document.createElement("div");R.dataset.mobileNav="delete-dialog",R.setAttribute("role","dialog"),R.setAttribute("aria-modal","true"),R.innerHTML=`
        <div data-mobile-nav="delete-confirm-title">${De(t("deleteSession"))}</div>
        <div data-mobile-nav="delete-error" role="alert">${De(f)}</div>
        <div data-mobile-nav="delete-confirm-actions">
          <button type="button" data-mobile-nav="delete-confirm-no">${De(t("deleteConfirmNo"))}</button>
        </div>`,R.querySelector('[data-mobile-nav="delete-confirm-no"]')?.addEventListener("click",l),k.addEventListener("click",O=>{O.target===k&&l()});let P=O=>{O.key==="Escape"&&l()};document.addEventListener("keydown",P,!0),r=P,y.appendChild(k),k.appendChild(R),i={backdrop:k,card:R}},w=new Set,S=f=>{if(f.querySelector(`[${ol}]`)!==null)return;let y=f.querySelector('[role="menuitem"]'),k=y?.parentElement??null,R=f.querySelector('[class*="_viewport"]');if(y===null||k===null||R===null)return;let P=k.cloneNode(!0),O=P.querySelector('[role="menuitem"]');if(O===null)return;let H=O.querySelector('[class*="_itemIcon"]');H!==null&&(H.innerHTML=il,H.style.color=za);let B=O.querySelector('[class*="_itemLabel"]');B!==null?(B.textContent=t("deleteSession"),B.style.color=za):O.firstElementChild===null&&(O.textContent=t("deleteSession"),O.style.color=za),O.setAttribute("data-mobile-nav","session-delete"),O.addEventListener("click",U=>{U.preventDefault(),U.stopPropagation();let K=n;K?.button.click();try{if(K===null){E(t("deleteErrorResolve"));return}let $=K.sessionId;if($===null){E(t("deleteErrorResolve"));return}m($,K.title)}catch($){console.error("[dsh-web-mobile] session delete failed:",$),E(t("deleteErrorGeneric",{message:$ instanceof Error?$.message:String($)}))}}),R.appendChild(P),w.add(P)},T=()=>{for(let y of w)y.isConnected||w.delete(y);let f=a("session.new");for(let y of document.querySelectorAll('[role="menu"]'))s(y)&&(n!==null&&n.title===f||S(y))},v=()=>{o===0&&(o=requestAnimationFrame(()=>{o=0,T()}))},M=f=>e.sessions.list.getSnapshot().byId[f]!==void 0,C=f=>{let y=[...f.querySelectorAll("button")],k=y.find(P=>{let O=P.getAttribute("aria-label")??"";return/session actions/i.test(O)});return k!==void 0?k:y.find(P=>{let O=P.getAttribute("aria-label")??"";return!/archive session|pin session/i.test(O)})??null},g=f=>{if(!(f instanceof Element))return;let y=f.closest('[class*="_sessionRow"]');if(y===null)return;let k=C(y);if(k===null)return;let R=y.querySelector('[class*="_title"]')?.textContent?.trim()??"",P=p(y);n={button:k,title:R,sessionId:P},v()},_=f=>g(f.target),u=f=>g(f.target);document.addEventListener("click",_,!0),document.addEventListener("contextmenu",u,!0);let c=f=>{if(n===null)return!1;for(let y of f.removedNodes)if(y instanceof Element&&(y.matches('[role="menu"]')||y.querySelector('[role="menu"]')!==null))return!0;return!1},L=new MutationObserver(f=>{let y=f.length===0;for(let R of f)if((R.target instanceof Element?R.target:R.target.parentElement)?.closest("[data-chat-flow]")==null){y=!0;break}if(!y)return;let k=!1;for(let R of f){if(R.type!=="childList")continue;let P=R.target;if(P===document.body){v();break}if(k||(k=c(R)),P instanceof HTMLElement&&(P.matches('[role="menu"]')||P.closest('[role="menu"]')!==null)){v();break}}k&&n!==null&&![...document.querySelectorAll('[role="menu"]')].some(s)&&(n=null)});return L.observe(document.body,{childList:!0,subtree:!0}),T(),()=>{document.removeEventListener("click",_,!0),document.removeEventListener("contextmenu",u,!0),L.disconnect(),o!==0&&cancelAnimationFrame(o),l();for(let f of w)f.remove();w.clear(),n=null}},_t)}var rl="[data-composer-card]",qa="[data-composer-input]",sl='button, [role="button"], [role="option"], [role="menuitem"], [role="combobox"], [aria-haspopup], select, a[href], label, input',Te="data-mobile-nav-focus-shadow";function Xo(e){z(e,"dsh-web-mobile: composer keyboard guard",()=>{let t=Ve(navigator,typeof CSS<"u"&&typeof CSS.supports=="function"?CSS.supports.bind(CSS):null),a=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches;if(!t&&!a)return;let n=0,o=()=>{window.clearTimeout(n),n=0;let d=document.querySelector(`[${Te}]`);if(d===null)return;d.removeAttribute(Te);let p=d;Object.prototype.hasOwnProperty.call(d,"focus")&&delete p.focus},i=d=>{let p=d.target;if(!(p instanceof Element)||typeof p.closest!="function")return;let h=p.closest(rl);if(h===null)return;let s=h.querySelector(qa);if(s===null)return;if(p.closest(qa)!==null){o();return}let l=p.closest(sl);if(l===null||!h.contains(l)){o();return}o(),s.setAttribute(Te,""),Object.defineProperty(s,"focus",{configurable:!0,writable:!0,value:function(){}}),window.clearTimeout(n),n=window.setTimeout(o,700)},r=d=>{if(n===0)return;let p=d.target;p instanceof HTMLElement&&p.closest(qa)!==null&&p.blur()};return document.addEventListener("pointerdown",i,!0),document.addEventListener("touchstart",i,!0),document.addEventListener("mousedown",i,!0),document.addEventListener("focusin",r,!0),()=>{document.removeEventListener("pointerdown",i,!0),document.removeEventListener("touchstart",i,!0),document.removeEventListener("mousedown",i,!0),document.removeEventListener("focusin",r,!0),o()}})}var ll=24;function dl(e){let{seatBottom:t,viewportHeight:a,scale:n,scrollY:o,offsetTop:i}=e;if(!Number.isFinite(t)||!Number.isFinite(a)||!Number.isFinite(n)||Math.abs(n-1)>.01||!Number.isFinite(o)||!Number.isFinite(i)||Math.abs(o-i)>ll)return 0;let r=t-a;return r>0?r:0}var Zo='[data-mobile-nav="frame"] [class*="_composerSeat"]',Yo="[data-composer-input]";function Qo(e){z(e,"dsh-web-mobile: composer keyboard lift",()=>{if(!Ve(navigator,typeof CSS<"u"&&typeof CSS.supports=="function"?CSS.supports.bind(CSS):null))return;let t=window.visualViewport;if(!t)return;let a=null,n=0,o=0,i=()=>{if(o=0,a===null||!a.isConnected)return;let s=dl({seatBottom:a.getBoundingClientRect().bottom+n,viewportHeight:t.height,scale:t.scale,scrollY:window.scrollY,offsetTop:t.offsetTop});n=s,a.style.transform=s>0?`translateY(${-s}px)`:""},r=()=>{o===0&&(o=requestAnimationFrame(i))},d=()=>{t.removeEventListener("resize",r),t.removeEventListener("scroll",r),window.removeEventListener("scroll",r),o!==0&&(cancelAnimationFrame(o),o=0),a!==null&&(a.style.transform=""),a=null,n=0},p=s=>{let l=s.target;if(!(l instanceof Element)||l.closest(Yo)===null)return;d();let m=document.querySelector(Zo);m!==null&&(a=m,t.addEventListener("resize",r),t.addEventListener("scroll",r),window.addEventListener("scroll",r,{passive:!0}),r())},h=s=>{let l=s.target;if(!(l instanceof Element)||l.closest(Yo)===null)return;let m=s.relatedTarget;m instanceof Element&&m.closest(Zo)!==null||d()};return document.addEventListener("focusin",p,!0),document.addEventListener("focusout",h,!0),()=>{document.removeEventListener("focusin",p,!0),document.removeEventListener("focusout",h,!0),d()}})}function Jo(e){let{visibleHeight:t,headerBottom:a,seatHeight:n,seatBottom:o,scrollY:i,offsetTop:r}=e;for(let l of[t,a,n,o,i,r])if(!Number.isFinite(l))return 0;if(Math.abs(i-r)>24)return 0;let d=Math.max(0,t),p=Math.max(0,d-Math.max(0,n)),h=Math.max(0,a-p),s=Math.max(0,o-d);return h+s}function ei(e,t){return Number.isFinite(t)?e?t>0:t>=1:!1}var mt="data-mobile-nav-composer-tight",cl='[class*="_composerSeat"]',pl='header:has([class*="_headerLeading"])';function ti(e){z(e,"dsh-web-mobile: composer clearance",()=>{let t=!1,a=0,n=0,o=()=>{t=!1,a=0,q()?.removeAttribute(mt)},i=()=>{n=0;let d=q();if(d===null){o();return}let p=d.querySelector(cl),h=d.querySelector(pl),s=p?.getBoundingClientRect()??null;if(p===null||h===null||s===null||s.width===0||s.height===0){o();return}t||(a=s.height);let l=window.visualViewport,m=Jo({visibleHeight:Math.min(window.innerHeight,l?.height??window.innerHeight),headerBottom:h.getBoundingClientRect().bottom,seatHeight:a>0?a:s.height,seatBottom:s.bottom,scrollY:window.scrollY,offsetTop:l?.offsetTop??0});t=ei(t,m),t?d.hasAttribute(mt)||d.setAttribute(mt,""):d.hasAttribute(mt)&&d.removeAttribute(mt)},r=()=>{n===0&&(n=requestAnimationFrame(i))};return window.addEventListener("resize",r),window.addEventListener("orientationchange",r),window.visualViewport?.addEventListener("resize",r),window.visualViewport?.addEventListener("scroll",r),document.addEventListener("focusin",r,!0),document.addEventListener("focusout",r,!0),r(),()=>{window.removeEventListener("resize",r),window.removeEventListener("orientationchange",r),window.visualViewport?.removeEventListener("resize",r),window.visualViewport?.removeEventListener("scroll",r),document.removeEventListener("focusin",r,!0),document.removeEventListener("focusout",r,!0),n!==0&&(cancelAnimationFrame(n),n=0),o()}})}function ai(e){z(e,"dsh-web-mobile: document scroll lock",()=>{let t=window.scrollBy.bind(window),a=window.scrollTo.bind(window),n=()=>{(window.scrollX!==0||window.scrollY!==0)&&a(0,0)},o=((...d)=>{n()}),i=((...d)=>{n()}),r=()=>{(window.scrollX!==0||window.scrollY!==0)&&a(0,0)};return window.scrollBy=o,window.scrollTo=i,window.addEventListener("scroll",r,{passive:!0}),document.addEventListener("scroll",r,!0),r(),()=>{window.scrollBy=t,window.scrollTo=a,window.removeEventListener("scroll",r),document.removeEventListener("scroll",r,!0)}})}var ni={reservePx:0,bandPx:0};function oi(e){let{visibleHeight:t,headerHeight:a,frameBottom:n,seatBottom:o,framePadding:i}=e;for(let s of[t,a,n,o,i])if(!Number.isFinite(s))return ni;if(t<=0||a<0)return ni;let r=Math.max(0,t-o),d=Math.max(0,o-n),p=r+d+Math.max(0,i),h=Math.max(0,t-a-p);return{reservePx:p,bandPx:h}}function ii(e){return!Number.isFinite(e)||e<=0?0:Math.min(e*.6,520)}function ri(e,t,a,n){return!t||!Number.isFinite(a)||a<=0?!1:e||!Number.isFinite(n)||n<=0?!0:a>n}function si(e){let{fieldTop:t,fieldBottom:a,bodyTop:n,bodyBottom:o,scrollTop:i,scrollHeight:r,clientHeight:d,visibleTop:p,visibleBottom:h}=e;for(let T of[t,a,n,o,i,r,d])if(!Number.isFinite(T))return i;let s=p===void 0||!Number.isFinite(p)?n:Math.max(n,p),l=h===void 0||!Number.isFinite(h)?o:Math.min(o,h);if(l-s<1)return i;let m=Math.max(0,r-d),E=Math.max(0,l-s),w=Math.min(8,E/2),S=i;return t<s+w?S=i-(s+w-t):a>l-w&&(S=i+(a-(l-w))),Math.min(Math.max(S,0),m)}var ft="data-mobile-nav-question-full",Da="--dsha-mobile-question-reserve",hl="question-expand",ul='[class*="_frame"][style*="--dsh-composer-side-clearance"], [class*="_frame"]',ml='[class*="_headerActions"]',li='[class*="_body"]',fl='[class*="_fieldInput"]',bl='[data-question-key] [class*="_card"]',gl='[class*="_footer"]',di='[class*="_composerSeat"]',wl="--dsha-mobile-visible-vh",vl="--mobile-nav-header-h",xl=['<svg class="dsh-web-mobile-question-expand" viewBox="0 0 16 16" fill="none" aria-hidden="true">','<path d="M6 2H2v4M10 2h4v4M6 14H2v-4M10 14h4v-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',"</svg>",'<svg class="dsh-web-mobile-question-collapse" viewBox="0 0 16 16" fill="none" aria-hidden="true">','<path d="M2 6h4V2M14 6h-4V2M2 10h4v4M14 10h-4v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',"</svg>"].join(""),ci=e=>{let t=document.documentElement.style.getPropertyValue(e).trim(),a=Number.parseFloat(t);return Number.isFinite(a)?a:Number.NaN};function pi(e){let t=e.locale.bind(J);z(e,"dsh-web-mobile: question fullscreen",()=>{let a=!1,n=!1,o=null,i=null,r="",d=0,p=null,h=null,s=u=>(p!==null&&p.isConnected&&u.contains(p)||(p=u.querySelector(di)),p),l=()=>{let u=q();if(u===null)return null;let L=s(u)??u;return h!==null&&h.isConnected&&L.contains(h)||(h=L.querySelector(ul)),h},m=()=>t(n?"questionCollapse":"questionExpand"),E=()=>{if(o===null)return;let u=m();o.getAttribute("aria-label")!==u&&(o.setAttribute("aria-label",u),o.title=u);let c=n?"true":"false";o.getAttribute("aria-expanded")!==c&&o.setAttribute("aria-expanded",c)},w=()=>{a=!1,n=!1,d!==0&&(cancelAnimationFrame(d),d=0);let u=q();u!==null&&u.hasAttribute(ft)&&u.removeAttribute(ft),i?.style.removeProperty(Da),i=null,r="",E()},S=()=>{let u=document.activeElement;if(!(u instanceof HTMLElement)||!u.matches(fl))return;let c=u.closest(bl),L=u.closest(li),f=c!==null&&c.scrollHeight>c.clientHeight+1?c:L;if(f===null)return;let y=f===c?c.querySelector(":scope > "+gl):null,R=u.getBoundingClientRect(),P=f.getBoundingClientRect(),O=y?.getBoundingClientRect().top??Number.NaN,H={top:P.top,bottom:Number.isFinite(O)?Math.min(P.bottom,O):P.bottom},B=window.visualViewport,U=B?.offsetTop??Number.NaN,K=B==null?Number.NaN:B.offsetTop+B.height,$=si({fieldTop:R.top,fieldBottom:R.bottom,bodyTop:H.top,bodyBottom:H.bottom,scrollTop:f.scrollTop,scrollHeight:f.scrollHeight,clientHeight:f.clientHeight,visibleTop:U,visibleBottom:K});Math.abs($-f.scrollTop)>=1&&(f.scrollTop=$)},T=()=>{d=0;let u=q(),c=l();if(u===null||c===null){w();return}let L=u.querySelector(di),f=c.getBoundingClientRect(),y=L?.getBoundingClientRect()??null,k=getComputedStyle(c),R=ci(wl),P=oi({visibleHeight:R,headerHeight:ci(vl),frameBottom:f.bottom,seatBottom:y===null?Number.NaN:y.bottom,framePadding:Number.parseFloat(k.paddingTop)+Number.parseFloat(k.paddingBottom)}),O=ri(n,a,P.bandPx,ii(R)),H=`${Math.round(P.reservePx)}px`;i!==c&&(i?.style.removeProperty(Da),i=c,r=""),r!==H&&(r=H,c.style.setProperty(Da,H)),O!==u.hasAttribute(ft)&&(O?u.setAttribute(ft,""):u.removeAttribute(ft)),n=O,E(),n||(a=!1)},v=()=>{d===0&&(d=requestAnimationFrame(()=>{d=0,S(),a&&T()}))},M=()=>{a=!n,d!==0&&(cancelAnimationFrame(d),d=0),T(),n||(a=!1)},C=u=>{let c=u.querySelector(ml);if(c!==null){if(o===null){let L=document.createElement("button");L.type="button",L.dataset.mobileNav=hl,L.innerHTML=xl,L.addEventListener("click",M),o=L}o.parentElement!==c&&c.insertBefore(o,c.lastElementChild),E()}},_=te({name:"question-fullscreen",scopes:["*"],ensure:()=>{let u=l();if(u===null){w();return}if(u.querySelector(li)===null){o?.remove(),w();return}C(u),a&&v()},dispose:()=>{w(),o!==null&&(o.removeEventListener("click",M),o.remove(),o=null)}});return window.addEventListener("resize",v),window.addEventListener("orientationchange",v),window.visualViewport?.addEventListener("resize",v),document.addEventListener("focusin",v,!0),document.addEventListener("focusout",v,!0),document.addEventListener(ut,v),v(),()=>{window.removeEventListener("resize",v),window.removeEventListener("orientationchange",v),window.visualViewport?.removeEventListener("resize",v),document.removeEventListener("focusin",v,!0),document.removeEventListener("focusout",v,!0),document.removeEventListener(ut,v),_()}})}var Ba='[class*="_add"]',yl="[data-trigger-menu]",ui="[data-composer-input]",kl=e=>{let t=e.getBoundingClientRect();return t.width>0&&t.height>0&&e.getClientRects().length>0},Wa=()=>{for(let e of document.querySelectorAll(yl))if(kl(e))return e;return null},mi=()=>{let e=document.querySelector(ui);return e instanceof HTMLElement?e:null},hi=()=>{let e=mi();e!==null&&document.activeElement===e&&e.blur()},El=()=>{let e=mi();e!==null&&e.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",keyCode:27,which:27,bubbles:!0,cancelable:!0}))};function fi(e){z(e,"dsh-web-mobile: composer plus toggle",()=>{let t=!1,a=[],n=()=>{for(let p of a)window.clearTimeout(p);a=[]},o=p=>{let h=p.target;t=h instanceof Element&&h.closest(Ba)!==null&&Wa()!==null},i=p=>{let h=p.target;h instanceof Element&&h.closest(Ba)!==null&&hi()},r=p=>{let h=t;t=!1;let s=p.target;if(!(!(s instanceof Element)||s.closest(Ba)===null)){h&&Wa()!==null&&El(),n();for(let l of[120,320,640])a.push(window.setTimeout(()=>{Wa()!==null&&hi()},l))}},d=p=>{let h=p.target;h instanceof Element&&h.closest(ui)!==null&&n()};return document.addEventListener("pointerdown",i,!0),document.addEventListener("pointerdown",d,!0),document.addEventListener("click",o,!0),document.addEventListener("click",r,!1),()=>{n(),document.removeEventListener("pointerdown",i,!0),document.removeEventListener("pointerdown",d,!0),document.removeEventListener("click",o,!0),document.removeEventListener("click",r,!1)}})}var Tl='[class*="heroWorkspaceRow"] > button[aria-haspopup="menu"]',_l='[role="menu"]';function bi(e){z(e,"dsh-web-mobile: workspace chip toggle",()=>{let t=null,a=i=>i instanceof Element?i.closest(Tl):null,n=i=>{t=null;let r=a(i.target);r!==null&&r.getAttribute("aria-expanded")==="true"&&document.querySelector(_l)!==null&&(t=r)},o=i=>{let r=t;t=null,!(r===null||a(i.target)!==r)&&i.stopPropagation()};return document.addEventListener("pointerdown",n,!0),document.addEventListener("click",o,!0),()=>{t=null,document.removeEventListener("pointerdown",n,!0),document.removeEventListener("click",o,!0)}})}var Sl="[data-team-action]",Cl='[data-team-action] > button[aria-haspopup="dialog"]',Al="[data-team-panel]";function gi(e){z(e,"dsh-web-mobile: team chip toggle",()=>{let t=null,a=i=>i instanceof Element?i.closest(Cl):null,n=i=>{t=null;let r=a(i.target);r!==null&&r.getAttribute("aria-expanded")==="true"&&document.querySelector(Sl)!==null&&document.querySelector(Al)!==null&&(t=r)},o=i=>{let r=t;t=null,!(r===null||a(i.target)!==r)&&(document.body.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0})),i.stopPropagation())};return document.addEventListener("pointerdown",n,!0),document.addEventListener("click",o,!0),()=>{t=null,document.removeEventListener("pointerdown",n,!0),document.removeEventListener("click",o,!0)}},_t)}var wi='[class*="_7KE1Ra_trigger"]',vi='[class*="_7KE1Ra_menu"]',Ll="[data-composer-card]",qt=8,xi=[0,60,200];function yi(e){z(e,"dsh-web-mobile: model menu anchor",()=>{let t=0,a=null,n=null,o=[],i=null,r=null,d=null,p=null,h=()=>{let c=p;p=null,c!==null&&c.el.style.left===c.value&&(c.el.style.left=c.original)},s=c=>{if(c===null)return null;let L=n?.get(c);if(L!==void 0)return L;let f=c.getBoundingClientRect(),y=f.width>0&&f.height>0?f:null;return n?.set(c,y),y},l=()=>{for(let c of document.querySelectorAll(vi))if(s(c)!==null)return c;return null},m=c=>{let L=s(c);if(L===null)return;let f=L.width,y=document.documentElement.clientWidth,k=Math.max(qt,y-f-qt),R=s(r),P=s(d),O=R===null?null:R.right-f,H;if(O!==null&&O>=qt&&O<=k)H=O;else if(P!==null)H=P.left+(P.width-f)/2;else return;let B=`${Math.round(Math.min(Math.max(H,qt),k))}px`;p!==null&&p.el!==c&&h(),p===null?p={el:c,value:B,original:c.style.left}:p.value=B,c.style.left!==B&&(c.style.left=B)},E=()=>{i=l(),r=i===null?null:document.querySelector(wi),d=i===null?null:document.querySelector(Ll),i!==null&&m(i)},w=()=>{if(i!==null){if(s(i)===null){h(),i=null,r=null,d=null;return}m(i)}},S=c=>{a=c,t===0&&(t=window.requestAnimationFrame(()=>{t=0;let L=a;a=null,n=new Map;try{L!==null&&L()}finally{n=null}}))},T=()=>{S(E);for(let c of xi)o.push(window.setTimeout(()=>S(E),c));for(;o.length>xi.length*2;){let c=o.shift();c!==void 0&&window.clearTimeout(c)}},v=c=>{let L=c.target;return L instanceof Element?L.closest(wi)!==null||L.closest(vi)!==null:!1},M=c=>{v(c)&&T()},C=c=>{v(c)&&T()},g=c=>{v(c)&&T()},_=c=>{v(c)&&T()},u=()=>{S(w)};return document.addEventListener("pointerdown",M,!0),document.addEventListener("keydown",C,!0),document.addEventListener("focusin",g,!0),document.addEventListener("click",_,!0),window.addEventListener("resize",u),document.addEventListener("scroll",u,!0),()=>{document.removeEventListener("pointerdown",M,!0),document.removeEventListener("keydown",C,!0),document.removeEventListener("focusin",g,!0),document.removeEventListener("click",_,!0),window.removeEventListener("resize",u),document.removeEventListener("scroll",u,!0),t!==0&&window.cancelAnimationFrame(t),a=null,n=null;for(let c of o)window.clearTimeout(c);o.length=0,h(),i=null,r=null,d=null}})}var Dt=new Set,Bt=null;function Wt(e){if(Bt===null){let a=HTMLInputElement.prototype,n=Object.getOwnPropertyDescriptor(a,"focus"),o=a.focus;if(typeof o!="function"||n?.configurable===!1||!n&&!Object.isExtensible(a))return()=>{};let i=function(d){for(let p of Dt)if(p.shouldSkip(this))return;o.call(this,d)};try{Object.defineProperty(a,"focus",{configurable:!0,writable:!0,enumerable:n?.enumerable??!1,value:i})}catch{return()=>{}}Bt=()=>{if(Object.getOwnPropertyDescriptor(a,"focus")?.value===i)try{n?Object.defineProperty(a,"focus",n):delete a.focus}catch{}}}let t={shouldSkip:e};return Dt.add(t),()=>{if(Dt.delete(t)&&Dt.size===0){let a=Bt;Bt=null,a?.()}}}var ki='[data-shortcut-modal="shortcuts"] [data-modal-autofocus]';function Ei(e){z(e,"dsh-web-mobile: shortcut modal keyboard guard",()=>{let t=new WeakSet(document.querySelectorAll(ki)),a=new WeakSet,n=Wt(o=>{if(o.matches(ki)){if(!t.has(o)&&o.hasAttribute("data-dsh-automatic-focus")){if(!a.has(o)){a.add(o),Promise.resolve().then(()=>t.add(o));let i=o.closest('[role="dialog"][aria-modal="true"]');i!==null&&!i.contains(document.activeElement)&&i.focus({preventScroll:!0})}return!0}t.add(o)}return!1});return()=>n()})}var Ml='[data-menu-material], [class*="_7KE1Ra_menu"]',Rl='[data-menu-material] input[role="searchbox"], input[role="searchbox"][aria-controls$="-models"]',Ol=2e3;function Ti(e){z(e,"dsh-web-mobile: model menu keyboard guard",()=>{let t=null,a=0,n=()=>{t===null&&(t=Wt(r=>r.matches(Rl)))},o=()=>{t?.(),t=null},i=()=>{n(),window.clearTimeout(a),a=window.setTimeout(()=>{document.querySelector(Ml)===null&&o()},Ol)};return document.addEventListener("pointerdown",i,!0),()=>{document.removeEventListener("pointerdown",i,!0),window.clearTimeout(a),o()}})}function _i(e){return e.insideOpen||e.onInteractive?"ignore":"open"}var Pl="li[data-plugin-package], li[data-plugin-row], li[data-plugin-item]",Nl='button[class*="_cardOpen"], button[class*="_rowOpen"]',Il='button, a, input, select, textarea, [role="switch"], [role="button"], [role="tab"], [contenteditable="true"]';function Si(e){z(e,"dsh-web-mobile: plugin card tap",()=>{let t=a=>{let n=a.target;if(!(n instanceof Element))return;let o=n.closest(Pl);if(o===null)return;let i=o.querySelector(Nl);!(i instanceof HTMLButtonElement)||_i({insideOpen:i.contains(n),onInteractive:n.closest(Il)!==null})==="ignore"||(a.preventDefault(),i.click())};return document.addEventListener("click",t,!0),()=>document.removeEventListener("click",t,!0)})}function Ci(e,t){let a=0,n=!1;return{schedule(o){n||(n=!0,a=e(()=>{n=!1,o()}))},cancel(){n&&(t(a),n=!1)}}}function Ai(e){e.effect(()=>{let t=window.matchMedia(Re),a='[class*="irow"]:not([class*="irowActions"]):not([class*="irowTrailing"])',n={"white-space":"nowrap",overflow:"hidden","text-overflow":"ellipsis","max-width":"100%"},o=[{pick:v=>v,props:{"flex-wrap":"wrap","align-items":"center",gap:"4px 10px"}},{pick:v=>v.children[0]??null,props:{flex:"1 1 100%","max-width":"100%","min-width":"0"}},{pick:v=>v.querySelector('[class*="spec"]'),props:n},{pick:v=>v.querySelector('[class*="nm"]'),props:n}],i=new WeakMap,r=(v,M)=>{let C=i.get(v);C===void 0&&i.set(v,C=new Map);for(let[g,_]of Object.entries(M)){let u="important",c=v.style.getPropertyValue(g),L=v.style.getPropertyPriority(g);if(c===_&&L===u)continue;let f=C.get(g),y=f!==void 0&&f.value===c&&f.priority===L;C.set(g,y?{...f,value:_,priority:u}:{value:_,priority:u,before:c,beforePriority:L}),v.style.setProperty(g,_,u)}},d=v=>{let M=i.get(v);if(M!==void 0){for(let[C,g]of M)M.delete(C),!(v.style.getPropertyValue(C)!==g.value||v.style.getPropertyPriority(C)!==g.priority)&&(g.before===""?v.style.removeProperty(C):v.style.setProperty(C,g.before,g.beforePriority));M.size===0&&i.delete(v)}},p=()=>{document.querySelectorAll(a).forEach(v=>{for(let M of o){let C=M.pick(v);C&&d(C)}})},h=null,s='[data-dsh-market-root], [role="dialog"]',l="[data-dsh-market-root]",m=()=>{let v=h;if(v!==null&&v.isConnected)return v;let M=document.querySelector(s);return M===null?(h=null,null):(h=M.matches(l)?M:document.querySelector(l)??M,h)},E=()=>{let v=m();if(v===null)return;let M=v.querySelectorAll(a);M.length===0&&!v.matches(l)&&(M=document.querySelectorAll(a)),M.forEach(C=>{for(let g of o){let _=g.pick(C);_&&r(_,g.props)}})},w=()=>{p(),t.matches&&E()};w();let S=Ci(v=>window.requestAnimationFrame(v),v=>window.cancelAnimationFrame(v)),T=new MutationObserver((v=[])=>{let M=v.length===0;for(let C of v)if((C.target instanceof Element?C.target:C.target.parentElement)?.closest("[data-chat-flow]")==null){M=!0;break}M&&t.matches&&S.schedule(()=>{t.matches&&E()})});return T.observe(document.documentElement,{childList:!0,subtree:!0}),t.addEventListener("change",w),()=>{S.cancel(),T.disconnect(),t.removeEventListener("change",w),p(),h=null}},"dsh-web-mobile: installed-list-inline-styles")}function Li(e){z(e,"tablet-quick-settings",()=>{let t=Ct(e);t.ensure();let a=!1,n=()=>{a=!1;try{t.ensure()}catch(i){console.error("[dsh-web-mobile] tablet-quick-settings",i)}},o=new MutationObserver(()=>{a||(a=!0,requestAnimationFrame(n))});return o.observe(document.documentElement,{childList:!0,subtree:!0}),()=>{o.disconnect(),t.dispose()}},Nn)}var Hl=800,Vt="[data-composer-input]",Mi="data-mobile-panel-exit",Ri="dsh-mobile-panel-exit";function Oi(e){z(e,"dsh-web-mobile: session focus guard",()=>{let t=e.sessions.list,a=de(t.getSnapshot()),n=0,o=!1,i=()=>{window.clearTimeout(n),n=0,o=!1,p.disconnect();let S=document.querySelector(`[${Te}]`);if(S===null)return;S.removeAttribute(Te);let T=S;Object.prototype.hasOwnProperty.call(S,"focus")&&delete T.focus},r=S=>{S.hasAttribute(Te)||(S.setAttribute(Te,""),Object.defineProperty(S,"focus",{configurable:!0,writable:!0,value:function(){}}))},d=()=>document.querySelector(`[data-mobile-nav="frame"][${Mi}]`)!==null,p=new MutationObserver(()=>{if(!o)return;let S=document.querySelector(Vt);S!==null&&r(S)}),h=()=>{i(),o=!0;let S=document.querySelector(Vt);S!==null&&r(S),p.observe(document.documentElement,{childList:!0,subtree:!0}),n=window.setTimeout(i,Hl)},s=new MutationObserver(()=>{!o&&d()&&h()}),l=S=>{if(!o)return;let T=S.target;T instanceof Element&&T.closest(Vt)!==null&&i()},m=S=>{if(!o)return;let T=S.target;T instanceof HTMLElement&&T.closest(Vt)!==null&&T.blur()},E=t.subscribe(()=>{let S=de(t.getSnapshot());S!==a&&(a=S,h())}),w=()=>{o||h()};return s.observe(document.documentElement,{attributes:!0,subtree:!0,attributeFilter:[Mi]}),document.addEventListener(Ri,w),document.addEventListener("pointerdown",l,!0),document.addEventListener("focusin",m,!0),()=>{E(),s.disconnect(),document.removeEventListener(Ri,w),document.removeEventListener("pointerdown",l,!0),document.removeEventListener("focusin",m,!0),i()}})}var Fl="[data-composer-input]";function zl(e){if(!e.isTrusted||e.defaultPrevented||e.inputType!=="insertText")return!1;let t=e.data;return typeof t!="string"||t===`
`||t==="\r"?!1:t.includes(`
`)||t.includes("\r")}function ql(e){if(typeof DataTransfer!="function"||typeof ClipboardEvent!="function")return null;try{let t=new DataTransfer;t.setData("text/plain",e);let a=new ClipboardEvent("paste",{clipboardData:t,bubbles:!0,cancelable:!0});return a.clipboardData?.getData("text/plain")!==e?null:a}catch{return null}}function Pi(e){z(e,"dsh-web-mobile: composer paste guard",()=>{let t=a=>{if(!(a instanceof InputEvent)||!zl(a))return;let n=a.target;if(!(n instanceof Element))return;let o=n.closest(Fl);if(o===null)return;let i=ql(a.data??"");i!==null&&(a.preventDefault(),a.stopPropagation(),o.dispatchEvent(i))};return document.addEventListener("beforeinput",t,!0),()=>{document.removeEventListener("beforeinput",t,!0)}})}var Dl='[data-mobile-nav="file-upload"]',Bl="[data-composer-card]",Wl="input[type=file]",Be=null;function Vl(e){return e==="image"?"image/*":""}function jl(e){return typeof e?.pickFile=="function"?e.pickFile.bind(e):void 0}function Ii(e){return Array.isArray(e)?e.filter(t=>typeof File<"u"&&t instanceof File):[]}function Ul(e,t){return t?"fallback":e==null?"cancelled":Array.isArray(e)?e.length===0?"cancelled":Ii(e).length>0?"files":"fallback":"fallback"}function Va(){let e=document.querySelector(Bl);return e===null?null:e.querySelector(Wl)}function Gl(e,t){if(t===null)return!1;try{let a=new DataTransfer;for(let n of e)a.items.add(n);t.files=a.files}catch{return!1}return t.dispatchEvent(new Event("change",{bubbles:!0})),!0}var Kl='<svg viewBox="0 0 20 20" fill="none" aria-hidden="true" width="20" height="20"><rect x="2.5" y="3.5" width="15" height="13" rx="2.5" stroke="currentColor" stroke-width="1.5"/><circle cx="7.2" cy="8" r="1.4" fill="currentColor"/><path d="M4.2 14.6l3.6-3.4 2.6 2.4 2.3-2.3 3.1 3.3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',$l='<svg viewBox="0 0 20 20" fill="none" aria-hidden="true" width="20" height="20"><path d="M12.6 3.2H6.4A1.9 1.9 0 0 0 4.5 5.1v9.8a1.9 1.9 0 0 0 1.9 1.9h7.2a1.9 1.9 0 0 0 1.9-1.9V6.6l-2.9-3.4z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M12.4 3.4v3.3h3.1" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';function ja(e,t=Va()){if(t===null)return;let a=Vl(e),n=t.hasAttribute("accept"),o=t.getAttribute("accept");a!==""&&t.setAttribute("accept",a);try{t.click()}finally{a!==""&&(n?t.setAttribute("accept",o??""):t.removeAttribute("accept"))}}async function Xl(e,t){let a=window.DSHA,n=jl(a);if(n===void 0){ja("file");return}let o=Va(),i=t?.()??null,r=null,d=!1;try{r=await n({accept:[],multiple:!0,title:e("fileUploadAttachment")})}catch{d=!0}if(o===null||Va()!==o||i!==null&&(t?.()??null)!==i)return;let p=Ul(r,d);p!=="cancelled"&&(p==="files"&&Gl(Ii(r),o)||ja("file",o))}var Ni=8,bt=8;function Zl(e,t,a){let n=e.top-Ni-t.height;n<a.top+bt&&(n=Math.min(e.bottom+Ni,a.bottom-t.height-bt));let o=Math.max(a.left+bt,Math.min(e.left,a.right-t.width-bt));return{top:Math.round(Math.max(a.top+bt,n)),left:Math.round(o)}}function Yl(){let e=window.visualViewport;return e!=null?{top:e.offsetTop,bottom:e.offsetTop+e.height,left:e.offsetLeft,right:e.offsetLeft+e.width}:{top:0,bottom:window.innerHeight,left:0,right:window.innerWidth}}function Ql(e,t,a){Be?.(),Be=null;let n=document.createElement("div");n.dataset.mobileNav="file-picker-backdrop";let o=document.createElement("div");o.dataset.mobileNav="file-picker",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-label",e("fileUploadAttachment"));let i=[{kind:"image",icon:Kl,label:e("fileUploadImage")},{kind:"file",icon:$l,label:e("fileUploadAttachment")}],r=[],d=()=>{Be===d&&(Be=null);for(let C of r.splice(0))C();n.remove()};Be=d;let p=C=>{C.key==="Escape"&&d()};for(let C of i){let g=document.createElement("button");g.type="button",g.dataset.mobileNav="file-picker-option",g.dataset.kind=C.kind;let _=document.createElement("span");_.dataset.mobileNav="file-picker-icon",_.innerHTML=C.icon;let u=document.createElement("span");u.textContent=C.label,g.append(_,u),g.addEventListener("click",()=>{d(),C.kind==="file"?Xl(e,a):ja(C.kind)}),o.append(g)}n.addEventListener("click",C=>{C.target===n&&d()}),document.addEventListener("keydown",p,!0),r.push(()=>document.removeEventListener("keydown",p,!0)),n.append(o),document.body.append(n),o.style.visibility="hidden";let h=!1,s=()=>{h||(h=!0,o.style.visibility="")},l="",m=0,E=window.setTimeout(s,400);r.push(()=>window.clearTimeout(E));let w=()=>{if(!t.isConnected){d();return}let C=t.getBoundingClientRect(),g=o.getBoundingClientRect(),_=Zl(C,g,Yl()),u=`${_.top}px`,c=`${_.left}px`;o.style.top!==u&&(o.style.top=u),o.style.left!==c&&(o.style.left=c);let L=`${_.top}:${_.left}`;L===l?m+=1:(l=L,m=0),m>=2&&s()};w();let S=!0,T=()=>{S||w()};window.addEventListener("resize",T),window.addEventListener("orientationchange",T),window.visualViewport?.addEventListener("resize",T),window.visualViewport?.addEventListener("scroll",T),r.push(()=>window.removeEventListener("resize",T)),r.push(()=>window.removeEventListener("orientationchange",T)),r.push(()=>window.visualViewport?.removeEventListener("resize",T)),r.push(()=>window.visualViewport?.removeEventListener("scroll",T));let v=0,M=requestAnimationFrame(function C(){if(w(),!o.isConnected){S=!1;return}++v<12?M=requestAnimationFrame(C):(S=!1,s())});r.push(()=>cancelAnimationFrame(M))}function Hi(e){z(e,"dsh-web-mobile: composer file picker",()=>{let t=e.locale.bind(J),a=()=>de(e.sessions.list.getSnapshot())??null,n=o=>{let i=o.target;if(!(i instanceof Element))return;let r=i.closest(Dl);r===null||r.hasAttribute("disabled")||(o.preventDefault(),o.stopPropagation(),Ql(t,r,a))};return document.addEventListener("click",n,!0),()=>{document.removeEventListener("click",n,!0),Be?.(),Be=null,document.querySelector('[data-mobile-nav="file-picker-backdrop"]')?.remove()}})}var jt="mobile-nav-attachments";function Ye(e){return typeof e=="object"&&e!==null}function Fi(e){return Ye(e)?(Array.isArray(e.attachmentIds)?e.attachmentIds:Array.isArray(e.imageIds)?e.imageIds:[]).filter(a=>typeof a=="string"):[]}function zi(e,t){if(!Array.isArray(e))return[];let a=[];for(let n of e){if(!Ye(n)||typeof n.id!="string")continue;let o=n.kind==="image"||n.kind==="file"?n.kind:void 0;if(o===void 0)continue;let i=Ye(n.file)?n.file:void 0,r=typeof i?.name=="string"?i.name:"",d=typeof i?.size=="number"&&Number.isFinite(i.size)?i.size:void 0,p=Ye(t)&&Ye(t[n.id])?t[n.id]:void 0,h=p?.status==="uploading"||p?.status==="ready"||p?.status==="error"?p.status:void 0;a.push({id:n.id,kind:o,name:r,...d===void 0?{}:{bytes:d},...o==="file"&&h!==void 0?{status:h}:{}})}return a}function Jl(e){if(e<1024)return`${e} B`;let t=["KB","MB","GB"],a=e/1024,n=0;for(;a>=1024&&n<t.length-1;)a/=1024,n+=1;return`${a>=10?Math.round(a):Math.round(a*10)/10} ${t[n]}`}function ed(e){let t=new Map;for(let a of e)t.set(a.name,(t.get(a.name)??0)+1);return e.map((a,n)=>({v:1,id:a.id,kind:a.kind,name:a.name,ordinal:n+1,ambiguous:a.name===""||(t.get(a.name)??0)>1}))}function qi(e,t){return e.name===""?t.unnamed(e.ordinal):e.name}function td(e,t,a){if(a||t.includes("/"))return!1;let n=t.trim().toLowerCase();return n===""||e.toLowerCase().includes(n)}function Di(e,t,a,n){let o=t.trim().toLowerCase(),i=[];for(let[r,d]of ed(e).entries()){let p=e[r];if(p===void 0)continue;let h=qi(d,n);if(!td(h,t,a))continue;let s=[p.kind==="image"?n.kindImage:n.kindFile];p.bytes!==void 0&&s.push(Jl(p.bytes)),p.status==="uploading"?s.push(n.uploading):p.status==="error"&&s.push(n.failed),i.push({rank:o!==""&&h.toLowerCase().startsWith(o)?0:1,index:r,row:{name:h,description:s.join(" · "),icon:"file",section:n.section,value:JSON.stringify(d)}})}return i.sort((r,d)=>r.rank-d.rank||r.index-d.index),i.map(r=>r.row)}function Bi(e){if(typeof e!="string")return;let t;try{t=JSON.parse(e)}catch{return}if(!Ye(t)||t.v!==1)return;let{id:a,kind:n,name:o,ordinal:i,ambiguous:r}=t;if(!(typeof a!="string"||n!=="file"&&n!=="image"||typeof o!="string")&&!(typeof i!="number"||!Number.isInteger(i)||i<1||typeof r!="boolean"))return{v:1,id:a,kind:n,name:o,ordinal:i,ambiguous:r}}function ad(e,t){return`@${t.mention}:${e.name===""?`#${e.ordinal}`:e.name}`}function Ua(e,t){let a=Bi(e);if(a!==void 0)return{source:jt,ref:JSON.stringify(a),label:qi(a,t),appearance:"file",clipboardText:ad(a,t)}}function Wi(e){let t=Bi(e);if(t===void 0)throw new Error(`${jt}: unrecognized attachment reference`);let a=t.kind==="image"?"Image":"File",n=t.name===""?a:`${a} ${JSON.stringify(t.name)}`;return t.ambiguous?`[attachment #${t.ordinal}: ${n}]`:`[attachment: ${n}]`}var Vi="pocketMobileNav.attachments",od={section:"本次附件","kind.file":"文件","kind.image":"图片","status.uploading":"上传中","status.failed":"上传失败",unnamed:"附件 {n}",mention:"附件"},id={section:"Attachments in this message","kind.file":"File","kind.image":"Image","status.uploading":"Uploading","status.failed":"Upload failed",unnamed:"Attachment {n}",mention:"attachment"};function rd(e,t){let a=e.get("sessions"),n=e.get("conversation"),o=a?.scope?.(t);if(o===void 0||n?.input?.for===void 0)return[];let i=Fi(n.input.for(o)?.state?.getSnapshot());if(i.length===0)return[];let r=typeof n.resolveDraftAttachments=="function"?n.resolveDraftAttachments(i):typeof n.draftImages=="function"?n.draftImages(i):void 0;return zi(r,n.fileUploads?.getSnapshot())}function Ga(e){let t=e.locale.bind(Vi);return{section:t("section"),kindFile:t("kind.file"),kindImage:t("kind.image"),uploading:t("status.uploading"),failed:t("status.failed"),unnamed:a=>t("unnamed",{n:a}),mention:t("mention")}}function sd(e){return{trigger:"@",name:jt,order:-10,showGroupTitle:!1,candidates(t,a){if(a.signal.aborted)return Promise.resolve([]);try{return Promise.resolve(Di(rd(e,t.sessionId),a.query,a.drilled===!0,Ga(e)))}catch{return Promise.resolve([])}},onPick({candidate:t}){let a=Ua(t.value,Ga(e));return a===void 0?void 0:{insert:a}},codec:{clipboardText:t=>Ua(t,Ga(e))?.clipboardText??"",serialize:t=>{try{return Promise.resolve(Wi(t))}catch(a){return Promise.reject(a)}}}}}function ji(e){e.effect(()=>e.locale.register(Vi,{zh:od,en:id}),"dsh-web-mobile: attachment mention dictionaries"),e.inject(["inputTriggers"],t=>{z(t,"dsh-web-mobile: attachment mention source",()=>{let a=t.get("inputTriggers");if(typeof a?.registerSource=="function")return a.registerSource(sd(t))})})}var Ut="pocketMobileNavFileShare",Ui={share:"分享",shareFile:"分享「{name}」",downloadFile:"下载「{name}」",sharing:"正在准备文件…",downloadedUnsupported:"当前环境不支持直接分享；已开始下载，请在系统保存位置确认",downloadedTooLarge:"文件超过 50 MB；已开始下载，请在系统保存位置确认",downloadedShareFailed:"分享未能完成；已开始下载，请在系统保存位置确认",errorTooLarge:"文件太大（超过 200 MB），无法在手机端分享或下载",errorNotFound:"文件不存在或已被移动",errorGeneric:"分享失败：{message}"},Gi={share:"Share",shareFile:'Share "{name}"',downloadFile:'Download "{name}"',sharing:"Preparing file…",downloadedUnsupported:"Direct sharing is unavailable here; a download has started — confirm it at the location your system shows",downloadedTooLarge:"The file is over 50 MB; a download has started — confirm it at the location your system shows",downloadedShareFailed:"Sharing did not finish; a download has started — confirm it at the location your system shows",errorTooLarge:"The file is too large (over 200 MB) to share or download on mobile",errorNotFound:"The file no longer exists or was moved",errorGeneric:"Share failed: {message}"};var Y=require("react"),pd=ha(require("@deepseek-ai/dsh-client-ui-primitives"),1);var ge=class extends Error{code;constructor(t,a){super(a),this.code=t,this.name="FileShareError"}};function ld(e){let t=e.code??"";return t==="workspace-file/too-large"?new ge("too-large",e.message??t):t==="workspace-file/not-found"||t==="workspace-file/not-regular-file"?new ge("not-found",e.message??t):new ge("read-failed",e.message??(t||"read failed"))}async function Ki(e,t,a,n=1048576,o=209715200){let i=[],r=0;for(;;){a.throwIfAborted();let d=await e(t,{offset:r,length:n},a);if(a.throwIfAborted(),!d.ok)throw ld(d.error);let{data:p,eof:h,bytes:s}=d.value;if(s!==void 0&&s>o)throw new ge("too-large",`${t}: ${s} bytes exceed the ${o} byte share cap`);if(i.push(new Uint8Array(p)),r+=p.length,r>o)throw new ge("too-large",`${t}: more than ${o} bytes`);if(h||p.length===0)break}return{parts:i,size:r}}function dd(e){return typeof e=="object"&&e!==null&&e.name==="AbortError"}function Gt(e){return e.share!==void 0&&e.canShare!==void 0}async function $i(e,t){if(e.size>(t.shareMax??52428800))return t.download(e),{kind:"downloaded",reason:"too-large"};let a=t.share;if(a===void 0)return t.download(e),{kind:"downloaded",reason:"unsupported"};let n=!1;try{n=t.canShare?.({files:[e]})===!0}catch{n=!1}if(!n)return t.download(e),{kind:"downloaded",reason:"unsupported"};try{return await a({files:[e],title:e.name}),{kind:"shared"}}catch(o){return dd(o)?{kind:"cancelled"}:(t.download(e),{kind:"downloaded",reason:"share-failed"})}}var cd={txt:"text/plain",log:"text/plain",md:"text/markdown",markdown:"text/markdown",csv:"text/csv",tsv:"text/tab-separated-values",json:"application/json",xml:"application/xml",yaml:"text/yaml",yml:"text/yaml",html:"text/html",htm:"text/html",css:"text/css",js:"text/javascript",mjs:"text/javascript",ts:"text/plain",tsx:"text/plain",py:"text/plain",sh:"text/plain",svg:"image/svg+xml",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",bmp:"image/bmp",heic:"image/heic",avif:"image/avif",mp3:"audio/mpeg",wav:"audio/wav",m4a:"audio/mp4",ogg:"audio/ogg",mp4:"video/mp4",mov:"video/quicktime",webm:"video/webm",pdf:"application/pdf",zip:"application/zip",gz:"application/gzip",tar:"application/x-tar",doc:"application/msword",docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",xls:"application/vnd.ms-excel",xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",ppt:"application/vnd.ms-powerpoint",pptx:"application/vnd.openxmlformats-officedocument.presentationml.presentation"};function Kt(e){return e.split(/[/\\]+/).filter(Boolean).at(-1)??e}function Xi(e){let t=e.lastIndexOf(".");return t<=0?"application/octet-stream":cd[e.slice(t+1).toLowerCase()]??"application/octet-stream"}var Xt=pd,Zi=["IconShareOutlineRegular","IconShareOutline16"].map(e=>Xt[e]).find(e=>typeof e=="function"),Yi=["IconWarningOutlineRegular","IconWarningOutline16"].map(e=>Xt[e]).find(e=>typeof e=="function"),Ka=typeof Xt.Toast=="function"?Xt.Toast:void 0,Qi='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M8 1.5v8.5M8 1.5 5 4.5M8 1.5l3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 7H4a1.5 1.5 0 0 0-1.5 1.5v4A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5v-4A1.5 1.5 0 0 0 12 7h-1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',Ji='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M8 1.5v8.5M8 10 5 7M8 10l3-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12.5H4A1.5 1.5 0 0 0 2.5 14v.5h11V14A1.5 1.5 0 0 0 12 12.5h-1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';function hd(){return React.createElement("span",{"aria-hidden":"true",dangerouslySetInnerHTML:{__html:Ji}})}function ud(){return Zi!==void 0?React.createElement(Zi,{size:16}):React.createElement("span",{"aria-hidden":"true",dangerouslySetInnerHTML:{__html:Qi}})}function md(e){document.querySelector('[data-mobile-nav="file-share-toast"]')?.remove();let t=document.createElement("div");t.dataset.mobileNav="file-share-toast",t.setAttribute("role","status"),t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),3e3)}function er(e,t){return Gt(Zt())?e("shareFile",{name:t}):e("downloadFile",{name:t})}function fd(e,t){return e.kind!=="downloaded"?null:e.reason==="too-large"?t("downloadedTooLarge"):e.reason==="share-failed"?t("downloadedShareFailed"):t("downloadedUnsupported")}function bd(e,t){if(e instanceof ge){if(e.code==="too-large")return t("errorTooLarge");if(e.code==="not-found")return t("errorNotFound")}return t("errorGeneric",{message:e instanceof Error?e.message:String(e)})}function gd(e){let t=URL.createObjectURL(e),a=document.createElement("a");a.href=t,a.download=e.name,a.rel="noopener",a.style.display="none",document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(t),3e4)}function Zt(){let e=navigator,t=window.DSHA;return{canShare:typeof t?.canShareFile=="function"?a=>a.files.length===1&&t.canShareFile(a.files[0]):typeof e.canShare=="function"?a=>e.canShare(a):void 0,share:typeof t?.shareFile=="function"?a=>t.shareFile(a.files[0]):typeof e.share=="function"?a=>e.share(a):void 0,download:gd}}function tr(e,t,a){let[n,o]=(0,Y.useState)(null),[i,r]=(0,Y.useState)(null),d=(0,Y.useRef)(null),p=(0,Y.useRef)(0),h=(0,Y.useRef)({sessionId:e,readFileRange:t,t:a});h.current={sessionId:e,readFileRange:t,t:a},(0,Y.useEffect)(()=>()=>d.current?.abort(),[]);let s=(0,Y.useCallback)(E=>{if(Ka===void 0){md(E);return}p.current+=1,r({seq:p.current,text:E})},[]),l=(0,Y.useCallback)(E=>{if(d.current!==null)return;let w=new AbortController;d.current=w,o(E);let{sessionId:S,readFileRange:T,t:v}=h.current;(async()=>{let{parts:C}=await Ki((L,f,y)=>T(S,L,f,y),E,w.signal),g=Kt(E),_=new File(C,g,{type:Xi(g)}),u=await $i(_,Zt()),c=fd(u,v);c!==null&&s(c)})().catch(C=>{w.signal.aborted||(console.warn("[dsh-web-mobile] file share failed:",C),s(bd(C,v)))}).finally(()=>{d.current===w&&(d.current=null),w.signal.aborted||o(null)})},[s]),m=i===null||Ka===void 0?null:React.createElement(Ka,{key:i.seq,text:i.text,...Yi===void 0?{}:{icon:React.createElement(wd,null)},onDone:()=>r(null)});return{busyPath:n,share:l,toast:m}}function wd(){let e=Yi;return e===void 0?null:React.createElement(e,null)}function ar({absolutePath:e,sessionId:t,readFileRange:a,t:n}){let{busyPath:o,share:i,toast:r}=tr(t,a,n),d=o!==null;return React.createElement(React.Fragment,null,React.createElement("button",{type:"button","data-mobile-nav":"file-share-preview","aria-label":d?n("sharing"):er(n,Kt(e)),"aria-busy":d,disabled:d,onClick:()=>i(e)},Gt(Zt())?React.createElement(ud,null):React.createElement(hd,null)),r)}var $t="file-share-row";function nr({sessionId:e,readFileRange:t,t:a}){let{busyPath:n,share:o,toast:i}=tr(e,t,a),r=(0,Y.useRef)(null),d=(0,Y.useRef)({busyPath:n,share:o,t:a});d.current={busyPath:n,share:o,t:a};let p=(0,Y.useRef)(null);return(0,Y.useEffect)(()=>{let s=(r.current?.closest('[data-files-state="tree"]')??null)?.querySelector("[data-files-body]")??null;if(s===null)return;let l=T=>{T.preventDefault(),T.stopPropagation();let M=T.currentTarget.parentElement?.getAttribute("data-files-path");M&&d.current.share(M)},m=()=>{let{busyPath:T,t:v}=d.current;for(let M of s.querySelectorAll(`[data-mobile-nav="${$t}"]`))M.parentElement?.getAttribute("data-files-entry")!=="file"&&M.remove();for(let M of s.querySelectorAll('li[data-files-entry="file"]')){let C=M.querySelector(`:scope > [data-mobile-nav="${$t}"]`);C===null&&(C=document.createElement("button"),C.type="button",C.dataset.mobileNav=$t,C.innerHTML=Gt(Zt())?Qi:Ji,C.addEventListener("click",l),M.appendChild(C));let g=M.getAttribute("data-files-path")??"",_=T!==null&&T===g,u=_?v("sharing"):er(v,Kt(g)),c=T!==null;C.getAttribute("aria-label")!==u&&C.setAttribute("aria-label",u),C.disabled!==c&&(C.disabled=c),_?C.setAttribute("aria-busy","true"):C.removeAttribute("aria-busy")}};p.current=m;let E=0,w=()=>{E===0&&(E=requestAnimationFrame(()=>{E=0,m()}))},S=new MutationObserver(w);return S.observe(s,{childList:!0,subtree:!0}),m(),()=>{S.disconnect(),E!==0&&cancelAnimationFrame(E),p.current=null;for(let T of s.querySelectorAll(`[data-mobile-nav="${$t}"]`))T.removeEventListener("click",l),T.remove()}},[]),(0,Y.useEffect)(()=>{p.current?.()},[n,a]),React.createElement(React.Fragment,null,React.createElement("span",{hidden:!0,"data-mobile-nav":"file-share-anchor",ref:r}),i)}function or(e){e.inject(["slots","locale","remote","remote.workspaceFiles"],t=>{t.effect(()=>t.locale.register(Ut,{zh:Ui,en:Gi}),"dsh-web-mobile: file-share dictionaries");let a=t.remote,n=()=>({readFileRange:(o,i,r,d)=>a.workspaceFiles.readBytes(o,i,{range:r},d)});z(t,"dsh-web-mobile: file share",()=>{let o=[t.slots.inject("sidebar.right.tab.document.actions",()=>t.slots.register({name:"sidebar.right.tab.document.actions",id:"mobile-nav-file-share",order:100,locale:Ut,inject:n},ar)),t.slots.inject("sidebar.right.tab.files.actions",()=>t.slots.register({name:"sidebar.right.tab.files.actions",id:"mobile-nav-file-share-rows",order:100,locale:Ut,inject:n},nr))];return()=>{for(let i of o)i()}})})}function ir(e){if(typeof e!="object"||e===null)return null;let t=e.selectPanel;return typeof t!="function"?null:()=>{t.call(e,null)}}var rr='[class*="panelRow"][aria-current="page"]',Ya=!1,$a=null,Xa=null;function Yt(){let e=Xa;return e!==null&&e.isConnected&&e.matches(rr)?!0:(Xa=document.querySelector(rr),Xa!==null)}function Za(){return!Ya&&Yt()}var sr="data-mobile-panel-exit",vd="dsh-mobile-panel-exit",xd=2e3,yd="panel-ghost",kd=280,Ed='[data-mobile-nav="frame"] [class*="_centerCol"] > * > *',Td='section[data-plugin-panel] button[class*="_moreBack"],section[data-plugin-panel] [data-plugin-detail] button[class*="_crumb"],section[data-plugin-panel] [data-plugin-item-detail] button[class*="_crumb"],section[data-plugin-panel] [data-plugin-row-detail] button[class*="_crumb"]';function lr(e){let t=ir(e),a=t!==null,n=!1,o=!1,i=null,r=0,d=null,p=null,h=null,s=Symbol("panel-exit");function l(){let u=q();if(u===null)return[];let c=[];for(let L of u.querySelectorAll('[class*="_centerCol"]')){let f=L.firstElementChild?.firstElementChild;if(f instanceof HTMLElement)for(let y of f.getAnimations())y.playState!=="idle"&&c.push(y)}return c}function m(){if(n){if(i!==null&&(window.clearTimeout(i),i=null),r!==0&&(cancelAnimationFrame(r),r=0),$a===s){let u=q();u!==null&&u.removeAttribute(sr),Ya=!1,$a=null}n=!1}}function E(){p!==null&&(window.clearTimeout(p),p=null);let u=d;d=null,u!==null&&(h!==null&&u.removeEventListener("animationend",h,!0),h=null,u.remove())}function w(u){if(o||!n)return;let c=l();if(c.length===0){if(u<2){r=requestAnimationFrame(()=>{r=0,w(u+1)});return}m();return}let L=0;for(let f of c){let y=f.effect?.getTiming(),k=typeof y?.delay=="number"?y.delay:0,R=typeof y?.duration=="number"?y.duration:0,P=typeof y?.iterations=="number"?y.iterations:1;L=Math.max(L,k+R*P),f.finished.then(()=>m(),()=>m())}i=window.setTimeout(m,Math.min(xd,Math.max(250,L+200)))}function S(){if(!Yt())return null;let u=document.querySelector(Ed);return u instanceof HTMLElement?u:null}function T(){if(!Yt())return null;let u=document.querySelector(Td);return u instanceof HTMLElement?u:null}function v(){return T()!==null}function M(u){E();let c=document.createElement("div");return c.dataset.mobileNav=yd,c.setAttribute("aria-hidden","true"),c.append(u.cloneNode(!0)),document.body.append(c),c}let C=()=>{if(o||!a||n)return;n=!0,Ya=!0,$a=s;let u=q();u!==null&&u.setAttribute(sr,""),document.dispatchEvent(new CustomEvent(vd));let c=S();d=c===null?null:M(c);try{t()}finally{if(r=requestAnimationFrame(()=>{r=0,w(0)}),d!==null){let L=d;h=f=>{f.animationName==="dsh-web-mobile-panel-ghost-out"&&E()},L.addEventListener("animationend",h,!0),p=window.setTimeout(E,kd+120)}}},g=()=>{if(o||!a||n)return;let u=T();if(u!==null){u.click();return}C()};function _(){o=!0,m(),E()}return{exit:C,back:g,supported:a,panelOpen:Yt,subpageOpen:v,task:_d(C,a,g,T),dispose:_}}function _d(e,t,a,n){let o=!1,i=0,r=null,d=!1,p=!1,h=!1,s=null;function l(){h=!1,s!==null&&(window.clearTimeout(s),s=null)}function m(){h=!0,s!==null&&window.clearTimeout(s),s=window.setTimeout(l,1200);try{history.back()}catch{l()}}function E(){try{return history.pushState({mobilePanelExit:!0},""),!0}catch{return!1}}function w(){!t||o||E()&&(o=!0)}function S(){t&&E()&&(i+=1)}function T(g){return g===null?0:g.className.includes("_moreBack")?1:2}function v(){if(h){l();return}if(i>0)i-=1;else if(o)o=!1;else return;if(Za()&&n()!==null){d=!0,a();return}Za()&&e()}function M(){p||(window.addEventListener("popstate",v),p=!0)}function C(){p&&(window.removeEventListener("popstate",v),p=!1)}return{name:"panel-back-exit",scopes:["*"],ensure:()=>{if(!t)return;if(M(),!Za()){o&&(o=!1,m()),r=null,d=!1;return}w();let g=n(),_=T(r),u=T(g);if(u===_)return;let c=d;if(d=!1,r=g,u>_){c||S();return}!c&&i>0&&(i-=1,m())},dispose:()=>{C(),l(),o&&(o=!1,m())}}}function dr(e,t){z(e,"dsh-web-mobile: panel row returns to conversation",()=>{let a=n=>{let o=n.target;if(!(o instanceof Element)||typeof o.closest!="function")return;let i=o.closest('[class*="panelRow"]');i!==null&&i.getAttribute("aria-current")==="page"&&(n.preventDefault(),n.stopPropagation(),t())};return document.addEventListener("click",a,!0),()=>document.removeEventListener("click",a,!0)})}var Sd=/[?,]dsh-web-mobile\/client\.js/;function Cd(e){if(typeof e!="string"||e==="")return null;try{let t=new URL(e,"http://x").searchParams.get("rev");return t===null||t===""?null:t}catch{return null}}function Ad(){for(let e of document.head.querySelectorAll('script[src], link[rel="preload"]')){let t=e.getAttribute("src")??e.getAttribute("href");if(t!==null&&Sd.test(t))return Cd(t)}return null}function cr(e){e.effect(()=>{let t=new URLSearchParams(location.search);if(!t.has("mobile-nav-debug"))return()=>{};let a=[],n=T=>a.push(`ERR ${T.message.slice(0,120)}`),o=T=>a.push(`REJ ${String(T.reason).slice(0,120)}`);window.addEventListener("error",n),window.addEventListener("unhandledrejection",o);let i=document.createElement("div");i.style.cssText=["position:fixed","top:40px","right:6px","z-index:2147483000","background:rgba(0,0,0,.82)","color:#fff","font:11px/1.5 ui-monospace,monospace","padding:8px 10px","border-radius:8px","max-width:94vw","max-height:70vh","overflow:auto","white-space:pre-wrap","pointer-events:none"].join(";");let r=()=>{let T=_=>!!document.querySelector(_),v=_=>{let u=document.querySelector(_);return u===null?"absent":getComputedStyle(u).visibility},M=document.querySelector('[data-mobile-nav="frame"]'),C=()=>{let _=document.querySelector("[data-sidebar-right-panel]");if(_===null)return"absent";let u=_.getBoundingClientRect();return`${_.getAttribute("data-sidebar-right-panel")} pad ${getComputedStyle(_).paddingTop} rect ${Math.round(u.top)},${Math.round(u.left)} ${Math.round(u.width)}x${Math.round(u.height)}`};return[`build rev ${Ad()??"?"} (diag chips)`,`URL ${location.pathname}${location.search}`,`W ${innerWidth} x ${innerHeight} dpr ${devicePixelRatio}`,`mq≤1023 ${matchMedia(Re).matches}  mq≥1024 ${matchMedia(Pn).matches}`,`safeTop framePad ${M===null?"n/a":getComputedStyle(M).paddingTop}  rightPanel ${C()}`,`css ${T('style[data-plugin-css*="mobile"]')}  frame ${!!M}`,`previewCol ${v("[data-aionui-preview-col]")}  explorerCol ${v("[data-aionui-explorer-col]")}`,`previewOpen ${M?.hasAttribute("data-aionui-preview-open")??"?"}  explorerOpen ${M?.hasAttribute("data-aionui-explorer-open")??"?"}  previewFull ${M?.hasAttribute("data-mobile-preview-full")??"?"}`,`header ${v("[data-phase] header")}  composer ${T("textarea, [data-composer-input]")}`,`genui cards ${document.querySelectorAll("[data-genui]").length}  panel ${T("[data-genui-panel]")}`,`phase ${document.querySelector("[data-phase]")?.getAttribute("data-phase")??"?"}`,`errs ${a.slice(-5).join(" | ")||"none"}`].join(`
`)},d=()=>{i.textContent=r()};d();let p=0,h=()=>{p===0&&(p=requestAnimationFrame(()=>{p=0,d()}))},s=new MutationObserver(T=>{for(let v of T)if(!(v.target===i||i.contains(v.target))){h();return}});s.observe(document.body,{childList:!0,subtree:!0,attributes:!0});let l=setInterval(d,1500);document.body.appendChild(i);let m=T=>{let v=document.querySelector(T);if(v===null)return"absent";let M=v.getBoundingClientRect();return`${Math.round(M.x)},${Math.round(M.y)} ${Math.round(M.width)}x${Math.round(M.height)}`},E=()=>[r(),`rects toggle ${m('[data-mobile-nav="toggle"]')} files ${m('[data-mobile-nav="files"]')} header ${m("[data-phase] header")} titleCluster ${m('[class*="_titleCluster"]')}`,`chips crea ${m('[class*="SVAs4q_"]')} team ${m("[data-team-action]")} model ${m('[class*="_7KE1Ra_trigger"]')} crumbs ${m('[class*="_crumbs"]')} crumbCurrent ${m('[class*="_crumbCurrent"]')}`,`ua ${navigator.userAgent}`,`screen ${screen.width}x${screen.height} standalone ${matchMedia("(display-mode: standalone)").matches}`,`vv ${visualViewport===null?"n/a":`${Math.round(visualViewport.width)}x${Math.round(visualViewport.height)}@${Math.round(visualViewport.offsetTop)}`}`].join(`
`),w=t.get("beacon")||"http://127.0.0.1:3199/diag",S=setInterval(()=>{fetch(w,{method:"POST",mode:"no-cors",body:E()}).catch(()=>{})},2e3);return()=>{window.removeEventListener("error",n),window.removeEventListener("unhandledrejection",o),s.disconnect(),clearInterval(l),clearInterval(S),p!==0&&cancelAnimationFrame(p),i.remove()}},"dsh-web-mobile: debug badge")}var Qa=1e4,gt=window,Qt=gt.__dshaMobileScrollState instanceof WeakMap?gt.__dshaMobileScrollState:gt.__dshaMobileScrollState=new WeakMap;function pr(){return[...document.querySelectorAll('[data-mobile-nav="frame"] [class*="scrollBody"]')]}function Ld(){for(let e of pr())if(e.scrollTop>0){let t={top:e.scrollTop,savedAt:Date.now(),url:location.href};Qt.set(e,t),gt.__dshaMobileLastScroll=t}else Qt.delete(e)}function Md(){for(let n of pr()){let o=Qt.get(n);Qt.delete(n),!(!o||Date.now()-o.savedAt>Qa||o.url!==location.href)&&requestAnimationFrame(()=>{n.isConnected&&o.url===location.href&&Date.now()-o.savedAt<=Qa&&n.scrollTop===0&&(n.scrollTop=o.top)})}let e=gt.__dshaMobileLastScroll;if(e===void 0)return;let t=0,a=()=>{if(t+=1,e.url!==location.href||Date.now()-e.savedAt>Qa)return;let n=document.querySelector('[class*="scrollBody"]');if(n!==null&&n.scrollTop===0&&n.scrollHeight>=e.top+n.clientHeight){n.scrollTop=e.top;return}t<30&&requestAnimationFrame(a)};requestAnimationFrame(a)}function hr(e){e.effect(()=>e.locale.register(J,{zh:Bn,en:Wn}),"dsh-web-mobile: dictionaries"),e.effect(()=>{for(let n of document.querySelectorAll('style[data-plugin-css="dsh-web-mobile/mobile.css"]'))n.remove();let a=document.createElement("style");return a.dataset.plugin="dsh-web-mobile",a.dataset.pluginCss="dsh-web-mobile/mobile.css",a.textContent=On,document.head.appendChild(a),setTimeout(()=>{a.isConnected&&document.head.appendChild(a)},0),Md(),()=>{Ld(),a.remove()}},"dsh-web-mobile: styles"),Ai(e),Li(e);let t=lr(e.layout);e.effect(()=>{let a=[Wo(),No(e),Io(e,t),()=>t.dispose()];return()=>{for(let n of a)n()}},"dsh-web-mobile: reconciler infrastructure"),jo(e),Po(e),dr(e,t.exit),$o(e),Ro(e,Et),Ko(e),Xo(e),ti(e),ai(e),pi(e),fi(e),bi(e),gi(e),yi(e),Ei(e),Ti(e),Si(e),Oi(e),Pi(e),Hi(e),ji(e),Vo(e),Vn(e),or(e),cr(e),e.slots.inject("conversation.session.header.actions",()=>e.slots.register({name:"conversation.session.header.actions",id:"mobile-nav-toggle",order:10,locale:J,inject:()=>({toggleSidebar:()=>e.layout.toggleSidebar()})},Sn)),e.slots.inject("conversation.input.left",()=>e.slots.register({name:"conversation.input.left",id:"mobile-nav-file-upload",order:10,locale:J,inject:()=>({})},Cn))}var Rd=["添加工作区","添加工作区…","Add workspace","Add workspace…"],ur='[role="tab"], [role="treeitem"], [role="menuitem"], [role="menu"]';function mr(e){let t=(e??"").trim();return t.length<3||t.length>320||/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(t)&&!/^file:\/\//i.test(t)?!1:!!(/^(\/|~\/|\.\.?\/|[A-Za-z]:\\)/.test(t)||/\/[\w.\-]+\.\w{1,12}$/.test(t))}async function Od(e){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(e),!0}catch{}try{let t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.top="-9999px",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select();let a=document.execCommand("copy");return t.remove(),a}catch{return!1}}function fr(e,t){let a=!1,n=(g,_)=>{let u=t(g);if(_!==void 0)for(let[c,L]of Object.entries(_))u=u.split(`{${c}}`).join(String(L));return u},o=null,i=null,r=g=>{o===null&&(o=document.createElement("div"),o.setAttribute("data-mobile-nav","file-guard-toast"),Object.assign(o.style,{position:"fixed",left:"50%",bottom:"calc(64px + var(--dshp-kb, 0px))",transform:"translateX(-50%)",maxWidth:"84vw",zIndex:"9999",padding:"10px 14px",borderRadius:"10px",background:"rgba(20,22,28,.92)",color:"#fff",fontSize:"13px",lineHeight:"1.4",textAlign:"center",fontFamily:"inherit",boxShadow:"0 4px 16px rgba(0,0,0,.28)",pointerEvents:"none",opacity:"0",transition:"opacity .18s ease"}),document.body.appendChild(o)),o.textContent=g,requestAnimationFrame(()=>{o!==null&&(o.style.opacity="1")}),i!==null&&window.clearTimeout(i),i=window.setTimeout(()=>{o!==null&&(o.style.opacity="0")},2600)},d=null,p=g=>{document.activeElement?.blur(),d?.remove();let u=g.length>65536?`${g.slice(0,65536)}
${t("fileTruncated")}`:g,c=document.createElement("div");c.setAttribute("data-mobile-nav","file-guard-fallback"),Object.assign(c.style,{position:"fixed",left:"max(8px, env(safe-area-inset-left, 0px))",right:"max(8px, env(safe-area-inset-right, 0px))",bottom:"calc(16px + env(safe-area-inset-bottom, 0px) + var(--dshp-kb, 0px))",maxHeight:"45vh",overflow:"auto",zIndex:"10000",padding:"10px 12px",borderRadius:"10px",background:"rgba(20,22,28,.96)",color:"#eee",boxShadow:"0 6px 24px rgba(0,0,0,.4)",WebkitOverflowScrolling:"touch"});let L=document.createElement("div");Object.assign(L.style,{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"12px",color:"#9aa0a8",marginBottom:"6px"});let f=document.createElement("span");f.textContent=t("fileFallbackTitle");let y=document.createElement("button");y.type="button",y.textContent=t("fileFallbackClose"),Object.assign(y.style,{border:"1px solid #444a52",background:"transparent",color:"#eee",borderRadius:"6px",padding:"2px 10px",fontSize:"12px",cursor:"pointer"}),y.addEventListener("click",()=>{c.remove()});let k=document.createElement("pre");k.textContent=u,Object.assign(k.style,{margin:"0",whiteSpace:"pre-wrap",wordBreak:"break-all",userSelect:"text",WebkitUserSelect:"text",fontSize:"12px",lineHeight:"1.5",fontFamily:"inherit"}),L.append(f,y),c.append(L,k),document.body.appendChild(c),d=c},h=g=>{let _=g.target;if(_===null)return;let u=_.closest("button, a");u!==null&&u.closest("[data-phase]")!==null&&u.closest(ur)===null&&mr(u.textContent)&&(g.preventDefault(),g.stopImmediatePropagation(),r(t("fileGuardMsg")))};document.addEventListener("click",h,!0);let s=0,l=(g=document)=>{let _=g.querySelectorAll("button, a");(g instanceof Element&&g.matches("button, a")?[g,..._]:_).forEach(c=>{if(c.getAttribute("data-mobile-nav-copy")==="1"||c.closest("[data-phase]")===null||c.closest(ur)!==null)return;let L=(c.textContent??"").trim();if(!mr(L))return;c.setAttribute("data-mobile-nav-copy","1");let f=String(++s);c.setAttribute("data-mobile-nav-copy-id",f);let y=c.parentElement;if(y!==null)for(let R of Array.from(y.querySelectorAll(':scope > [data-mobile-nav="copy-file"]')))R.previousElementSibling?.getAttribute("data-mobile-nav-copy-id")!==R.getAttribute("data-mobile-nav-copy-for")&&R.remove();let k=document.createElement("button");k.type="button",k.setAttribute("data-mobile-nav","copy-file"),k.setAttribute("data-mobile-nav-copy-for",f),k.textContent=t("fileCopy"),k.addEventListener("click",async R=>{R.preventDefault(),R.stopPropagation();let P=(c.textContent??"").trim().replace(/^file:\/\//i,"");k.disabled=!0,k.textContent="…";try{let O=await e(P);if(a)return;if(!O?.ok){r(O?.error?.message??t("fileCopyFailed"));return}let H=O.value?.content??"",B=O.value?.size??H.length;if(B>2097152){r(n("fileTooLarge",{size:(B/(1024*1024)).toFixed(1)}));return}let U=await Od(H);if(a)return;if(U){let K=Math.max(1,Math.round(B/1024));r(n("fileCopyDone",{kb:K}))}else r(t("fileCopyFailedFallback")),p(H)}catch(O){a||r(O instanceof Error?O.message:t("fileCopyFailed"))}finally{k.isConnected&&(k.disabled=!1,k.textContent=t("fileCopy"))}}),c.parentElement?.insertBefore(k,c.nextSibling)})},m=new Map,E='[role="menuitem"],[role="option"],li,button,a',w=g=>{let _=(g.getAttribute("aria-label")||""||g.textContent||"").trim();if(Rd.includes(_)){let u=g;m.has(g)||m.set(g,u.style.display),u.style.display="none",g.setAttribute("data-mobile-nav-hide","add-workspace")}},S=g=>{g instanceof Element&&g.matches(E)&&w(g),g.querySelectorAll(E).forEach(w)},T=new Set,v=0,M=()=>{v=0;for(let g of T)g.isConnected&&(l(g),S(g));T.clear();for(let g of m.keys())g.isConnected||m.delete(g)};l(),S(document);let C=new MutationObserver(g=>{for(let _ of g){if(_.type==="characterData"){let u=_.target.parentElement;u!==null&&u.childElementCount>0&&T.add(u);continue}_.addedNodes.forEach(u=>{u.nodeType===1?T.add(u):u.nodeType===3&&u.parentElement!==null&&T.add(u.parentElement)})}T.size>0&&v===0&&(v=requestAnimationFrame(M))});return C.observe(document.body,{childList:!0,subtree:!0,characterData:!0}),()=>{a=!0,document.removeEventListener("click",h,!0),C.disconnect(),v!==0&&cancelAnimationFrame(v),T.clear(),i!==null&&window.clearTimeout(i),o?.remove(),o=null,d?.remove(),d=null,document.querySelectorAll('[data-mobile-nav="copy-file"]').forEach(g=>g.remove()),document.querySelectorAll('[data-mobile-nav-copy="1"]').forEach(g=>g.removeAttribute("data-mobile-nav-copy")),document.querySelectorAll('[data-mobile-nav-hide="add-workspace"]').forEach(g=>{let _=g,u=m.get(g);u!==void 0?_.style.display=u:_.style.removeProperty("display"),m.delete(g),g.removeAttribute("data-mobile-nav-hide")}),m.clear()}}var Jt="dsh-pocket.layout";function br({urlValue:e,stored:t,narrowMatch:a}){let n=String(e??"").trim().toLowerCase();return n==="desktop"?"desktop":n==="mobile"?"mobile":n==="auto"?a?"mobile":"desktop":t==="desktop"||t==="mobile"?t:a?"mobile":"desktop"}function gr(e){try{if(typeof localStorage>"u")return"";if(e==null)return Pd();let t=String(e).trim().toLowerCase();try{t==="desktop"||t==="mobile"?localStorage.setItem(Jt,t):(t==="auto"||t==="")&&localStorage.removeItem(Jt)}catch{}let a=localStorage.getItem(Jt);return a==="desktop"||a==="mobile"?a:""}catch{return""}}function Pd(){try{if(typeof localStorage>"u")return"";let e=localStorage.getItem(Jt);return e==="desktop"||e==="mobile"?e:""}catch{return""}}function wr(e){let{hasGeneration:t,generation:a,state:n}=e??{};if(t===!0){let i=a!=null;return{down:!i,usable:i}}let o=n==="disconnected"||n==="connecting";return{down:o,usable:!o}}function vr({staleMs:e=2500,hardStuckMs:t=8e3,maxRepairAttempts:a=3}={}){let n=new Map,o=new Map,i=Number.NEGATIVE_INFINITY,r=Number.NEGATIVE_INFINITY,d=0,p=!1,h=(M,C)=>{if(M.down){p=!0;return}p&&(p=!1,d+=1,i=C)},s=M=>{r=M,d+=1,p=!1,o.clear()},l=(M,C)=>n.has(M)?!1:(n.set(M,C),!0),m=M=>{n.delete(M),o.delete(M)},E=(M,C,g={})=>{let _=n.get(M);if(_===void 0)return w;if((o.get(M)??0)>=a)return{waiting:!1,stale:!0,repair:!1,reconnect:!1};let u=g.openState==="loading";if(u&&g.openPromise==="gone")return T(M,{reconnect:!1});let c=g.openState!=="open"&&g.openState!=="cold";if(r>_){let L=C-r;return L<e?{waiting:!0,stale:!1,repair:!1,reconnect:!1,remainingMs:e-L}:c?T(M,{reconnect:!0}):S}if(d>0&&i>_){let L=C-Math.max(_,i);return L<e?{waiting:!0,stale:!1,repair:!1,reconnect:!1,remainingMs:e-L}:c?T(M,{reconnect:!1}):S}if(u&&C-_>=t)return T(M,{reconnect:!0});if(g.openState==="open"){let L=e-(C-_);return L>0?{waiting:!0,stale:!1,repair:!1,reconnect:!1,remainingMs:L}:S}if(g.openState===void 0){let L=t-(C-_);return L>0?{waiting:!0,stale:!1,repair:!1,reconnect:!1,remainingMs:L}:S}return u?{waiting:!0,stale:!1,repair:!1,reconnect:!1,remainingMs:Math.max(0,t-(C-_))}:w},w={waiting:!1,stale:!1,repair:!1,reconnect:!1},S={waiting:!1,stale:!0,repair:!1,reconnect:!1},T=(M,{reconnect:C})=>(o.set(M,(o.get(M)??0)+1),{waiting:!1,stale:!0,repair:!0,reconnect:C});return{noteLink:h,noteResume:s,observe:l,release:m,decide:E,reset:()=>{n.clear(),o.clear(),p=!1,d=0,i=Number.NEGATIVE_INFINITY,r=Number.NEGATIVE_INFINITY}}}function xr({gapMs:e=5e3,intervalMs:t=1e3}={}){let a=null;return{tick:i=>{if(a===null)return a=i,!1;let r=i-a;return a=i,r>Math.max(e,t*2)},reset:()=>{a=null},intervalMs:t}}var wt="pocket",Ja={section:"手机访问",title:"📱 手机访问",subtitle:"手机扫码打开的就是电脑上的这个界面，实时同步",developer:"开发者：大哈",starAsk:"⭐ 顺手留颗 Star，大哈能高兴一整天",starCta:"好，这就去 Star",restarted:"已重启",reloadFailed:"自动刷新没成功（新进程可能还在启动）",reloadNow:"刷新页面",ok:"知道了",loadingStatus:"正在读取状态…",offlineHint:"暂时连不上宿主（可能正在重启），恢复后会自动刷新状态",updateFailedTitle:"更新失败",later:"稍后",bgHint:"进程在后台运行（不挂终端）。如需停止：{cmd}",updatedRestart:"已更新 v{ver}，重启生效",updateAutoRestarting:"已更新 v{ver}，正在自动重启…",updatedOk:"已更新 v{ver}",updateAvailable:"新版本 v{ver}",updating:"更新中…",updateTo:"更新到 v{ver}",restartingNow:"正在重启生效…",restarting:"重启中…",restartNow:"🔄 重启 dsh web 生效",updatingDetail:"⏳ 更新中（通常 1-2 分钟）· 已等待 {s} 秒",restartingDetail:"⏳ 正在重启生效（通常 10-30 秒）· 已等待 {s} 秒",updatedAutoDetail:"已更新，正在自动重启生效，请稍候刷新",updatedRestartDetail:"已更新，重启 dsh web 生效",updateFailed:"失败：{err}（手动更新：dsh plugin --profile web update dsh-pocket --latest -w）",versionRange:"当前 v{cur} → 最新 v{latest}",wanAccess:"公网访问",publicConfig:"公网配置",publicSetupHint:"固定域名模式需要你自己的 Cloudflare 域名与 Tunnel Token；也可以切回「随机域名（免账号）」零配置使用。",publicConfigure:"配置公网访问",pinLabel:"访问密码",advAddress:"高级 · 手动选地址",wanOffHint:"公网已关闭。开启后可通过自配固定域名从任何网络访问（每次开启需确认免责声明）",resetFactory:"🧹 恢复出厂设置",resetGo:"恢复",resetIntro:"设置搞出问题时的临时兜底：清空本机配置并重设随机密码（DSH 的会话、模型、插件配置不受影响）",resetTitle:"⚠️ 确认恢复出厂设置？",resetBody:`将清空并恢复默认：
① 开关：局域网访问=开、访问密码=开、手机端右边栏=开、局域网地址=自动
② 公网：关闭公网访问，清空 Tunnel Token、固定域名与自动恢复标记；重新配置前保持关闭
③ 密码：公网和局域网都换成新的随机 8 位密码（旧密码立即作废，手机需重新输入）

DSH 自身的会话、模型、插件配置不受影响；此操作不可撤销。`,resetConfirm:"确认恢复",resetDone:"✅ 已恢复出厂设置：设置已清空，密码已换新（手机需重新输入）",resetFailed:"❌ 恢复失败，请重试",resetPartial:"⚠️ 重置不完整：部分设置或密码没能写入磁盘，详情见下方提示",pinSaveMemoryOnly:"⚠️ 密码只在本次运行有效：写入磁盘失败，重启后会失效",lanTitle:"📶 局域网（同一 WiFi）",lanHint:"手机连接同一 WiFi 后扫码即可打开",lanAccess:"局域网访问",lanDisabledHint:"局域网访问已关闭：手机扫码/链接均不可用（公网不受影响）。点「开」恢复。",lanToggleTitleOff:"关闭局域网访问",lanToggleBodyOff:"关闭后，同一 WiFi 下的手机将无法扫码访问（局域网二维码/链接立即失效）。公网访问不受影响。确定关闭？",lanToggleTitleOn:"开启局域网访问",lanToggleBodyOn:"开启后，同一 WiFi 的手机扫码即可访问（默认需输入局域网密码）。确定开启？",confirm:"确定",lanAddress:"局域网地址",lanAddressAuto:"自动（推荐）",lanPin:"局域网访问密码",on:"开",off:"关",lanPinValue:"🔐 访问密码：{pin}（手机打开需输入；与公网密码分开）",lanPinCustomValue:"🔐 访问密码：{pin}（自定义；手机打开需输入）",refresh:"刷新",customize:"自定义",customizing:"新密码（8–64 位，英文字母或数字）：",save:"保存",cancel:"取消",pinInvalid:"密码必须是 8–64 位英文字母或数字",pinCharsFiltered:"只保留英文字母和数字，其他字符已被忽略",pinCustomHint:"自定义密码不会自动换新；泄露后请主动修改",lanPinOff:"🔓 密码已关闭：扫码直连，无需密码（仅同一局域网设备可访问；公网仍要密码）",lanPinRemoteHint:"为避免公网访客拿到局域网密码，这里只在本机/局域网内显示；需要查看请改用局域网地址打开设置。",lanPinUnavailable:"暂时读不到局域网访问密码，请刷新页面重试。",lanLocalOnly:"局域网入口的开/关与地址只允许在本机或局域网内修改；你现在是通过公网隧道访问的。",wanLocalOnly:"公网隧道的开启/停止与配置只允许在本机或局域网内操作；通过隧道访问时只能查看状态。",resetLocalOnly:"恢复出厂设置只允许在本机或局域网内执行。",lanStarting:"代理未就绪…",mobileRightbar:"手机端右边栏",mobileRightbarHint:"显示原生右边栏入口；普通手机可按需关闭，折叠屏展开后使用更方便",prefsTitle:"手机端偏好",prefsHint:"这些开关只影响手机上的显示，桌面端不受影响",statusOn:"已开启",statusOff:"已关闭",statusConnected:"已连接",mobilePinchZoom:"手机端两指捏合缩放",mobilePinchZoomHint:"默认关闭：两指捏合禁用、页面锁定 1x；开启后恢复捏合，页面意外被放大时可用它还原",mobileFontSize:"手机端字号",mobileFontSizeHint:"默认「跟随桌面」，桌面改字号时手机同步变化；选择具体字号后仅手机会话正文独立变化，不影响桌面设置",mobileFontFollow:"跟随桌面",wanTitle:"🌐 公网（人在外面）",wanHint:"默认随机域名（免 Cloudflare 账号）；也可配置固定域名让地址重启不变",tunnelModeLabel:"公网模式",modeQuick:"随机域名（免账号）",modeNamed:"固定域名",quickWanHint:"零配置：开启后由 cloudflared 分配临时随机域名，不需要 Cloudflare 账号",quickHow:"点击「开启公网访问」后，cloudflared 会分配一个临时的 trycloudflare.com 地址；关闭或重启后旧地址即失效，重启时若之前开着会自动恢复并换新地址。无需登录 Cloudflare。",quickSecurity:"随机域名会被 Cloudflare 回收并可能分给他人：请勿收藏链接，用完立即关闭。每次开启会轮换访问密码（自定义密码除外）。",quickRunningHint:"随机临时域名（Cloudflare Quick Tunnel）——重启后会自动恢复并换新地址；关闭公网后不恢复",quickOffHint:"零配置临时公网：开启后获得随机 trycloudflare.com 地址；无需 Cloudflare 账号。",modeSwitchHint:"切换模式会停止正在运行的公网隧道；请重新开启以应用新模式。",modeFormPending:"请先保存或取消固定域名配置",configStopped:"配置已保存，正在运行的公网隧道已停止；请重新开启以应用新配置。",wanPin:"🔐 访问密码：{pin}（随机域名每次开启会换新；固定域名不自动换新；手机打开链接需输入）",wanPinCustom:"🔐 访问密码：{pin}（自定义；随机域名与固定域名都不自动换新）",stopTunnel:"关闭公网",enable:"开启公网访问",opening:"开启中…",namedSummary:"固定域名：{host} · Token {token}",namedTokenSet:"已配置",namedTokenMissing:"未配置",namedEdit:"修改",namedHostnameLabel:"固定域名：",namedTokenLabel:"Tunnel Token（留空 = 保持不变）：",namedHow:"请用自己的 Cloudflare 账号和域名，在 Zero Trust → Networks → Tunnels 创建命名隧道并复制 Token；自行添加 Public Hostname 路由，将 Service 指向本机实际代理端口（通常为 http://127.0.0.1:3081，改过端口请相应修改）。保存配置不会自动开启公网。",namedSecurity:"固定域名长期可被发现、更易被扫描。请设置自定义强密码并用完即关；公网密码不会随启停或重启自动换新，泄露后请主动修改。",namedNeedCfg:"请先填写自己的 Cloudflare 固定域名与 Tunnel Token",namedRunningHint:"自配固定域名（Cloudflare 命名隧道）——地址不随重启变化",namedWanHint:"使用你自己的 Cloudflare 固定域名与 Tunnel Token，地址不随重启变化",namedTakeEffect:"配置已保存，不会自动开启公网；保存会自动停止正在运行/连接中的旧隧道，需重新开启后生效",disclaimerTitle:"⚠️ 安全免责声明",disclaimerBody:"开启公网 = 把本机 DSH（能执行代码）暴露到互联网。任何人拿到公网链接和密码，都能访问甚至操作你的电脑。请确认：① 使用自定义强密码或妥善保管自动密码；② 用完立即「关闭公网」；③ 公司/涉密网络请先确认合规。",disclaimerAgree:"我已知情，同意开启",disclaimerHint:"请勾选「我已知情」后再开启公网",downloading:"⏳ 下载 cloudflared（首次约 20-50MB，通常 1-2 分钟；之后秒开）· 已等待 {s} 秒",connecting:"⏳ 连接 Cloudflare 边缘（通常 5-30 秒）· 已等待 {s} 秒{suffix}",slowHint:" — 有点久？检查是否开着代理/VPN（Clash TUN 等）",error:"❌ 开启失败：{detail}（可重试；若是代理/VPN 问题见 README 排障）",unknownError:"未知错误",feedback:"有问题？欢迎到 GitHub Issues 反馈 🙏",fileGuardMsg:"手机上无法直接打开电脑上的文件",fileCopy:"复制",fileCopyDone:"已复制文件内容（{kb} KB）",fileCopyFailed:"复制失败",fileCopyFailedFallback:"复制失败，下方可长按选择",fileFallbackTitle:"复制失败，长按下方文本选择",fileFallbackClose:"关闭",fileTooLarge:"文件过大（{size}MB），已跳过复制",fileTruncated:"…已截断",copyLink:"复制链接",copied:"✅ 已复制地址",copyFailed:"复制失败，请长按地址手动复制",pinShow:"显示",pinHide:"隐藏"},yr={section:"Phone access",title:"📱 Phone access",subtitle:"The phone shows this exact screen, live",developer:"Developer: daha1216 (大哈)",starAsk:"⭐ Drop a Star if it helped — it makes daha1216’s day",starCta:"★ Star it on GitHub",restarted:"Restarted",reloadFailed:"Auto-reload did not go through (the new process may still be starting)",reloadNow:"Reload",ok:"Got it",loadingStatus:"Loading status…",offlineHint:"Cannot reach the host right now (it may be restarting); status refreshes automatically once it is back",updateFailedTitle:"Update failed",later:"Later",bgHint:"Running in the background (not attached to a terminal). To stop: {cmd}",updatedRestart:"Updated to v{ver} — restart to apply",updateAutoRestarting:"Updated to v{ver} — auto-restarting…",updatedOk:"Updated to v{ver}",updateAvailable:"Update available: v{ver}",updating:"Updating…",updateTo:"Update to v{ver}",restartingNow:"Restarting to apply…",restarting:"Restarting…",restartNow:"🔄 Restart dsh web now",updatingDetail:"⏳ Updating (usually 1-2 min) · {s}s elapsed",restartingDetail:"⏳ Restarting to apply (usually 10-30s) · {s}s elapsed",updatedAutoDetail:"Updated — auto-restarting in progress, refresh shortly",updatedRestartDetail:"Updated — restart dsh web to apply",updateFailed:"Failed: {err} (manual update: dsh plugin --profile web update dsh-pocket --latest -w)",versionRange:"Current v{cur} → latest v{latest}",wanAccess:"Public access",publicConfig:"Public configuration",publicSetupHint:'Fixed-domain mode needs your own Cloudflare hostname and Tunnel Token; switch back to "Random URL (no account)" for zero-config access.',publicConfigure:"Configure public access",pinLabel:"Access PIN",advAddress:"Advanced · Pick address",wanOffHint:"Public access is off. Enable it to use your configured hostname from any network (accept the disclaimer on each enable).",resetFactory:"🧹 Factory reset",resetGo:"Reset",resetIntro:"Temporary fallback when settings break: clear local config and re-roll random PINs (DSH sessions, models and plugin config are untouched)",resetTitle:"⚠️ Confirm factory reset?",resetBody:`This clears and restores defaults:
① Switches: LAN access on, access PIN on, mobile right sidebar on, LAN address auto
② Public: access stopped; Tunnel Token, fixed hostname and auto-restore marker cleared. Public access stays off until configured again
③ PINs: both public and LAN become new random 8-character PINs (old ones stop working; the phone must re-enter)

Your DSH sessions, models and plugin config are untouched. This cannot be undone.`,resetConfirm:"Reset",resetDone:"✅ Factory reset done: settings cleared and PINs re-rolled (re-enter the PIN on your phone)",resetFailed:"❌ Reset failed — please retry",resetPartial:"⚠️ Reset incomplete: some settings or PINs could not be written to disk — see the hint below",pinSaveMemoryOnly:"⚠️ PIN is only valid for this run: writing to disk failed, so it reverts after a restart",lanTitle:"📶 LAN (same Wi-Fi)",lanHint:"Scan to open once your phone is on the same Wi-Fi",lanAccess:"LAN access",lanDisabledHint:'LAN access is off — the QR code and link are unavailable (public access is unaffected). Tap "On" to restore.',lanToggleTitleOff:"Turn off LAN access",lanToggleBodyOff:"Once off, phones on the same Wi-Fi can no longer scan to connect (the LAN QR code and link stop working immediately). Public access is unaffected. Turn it off?",lanToggleTitleOn:"Turn on LAN access",lanToggleBodyOn:"Once on, phones on the same Wi-Fi can scan to connect (a LAN PIN is required by default). Turn it on?",confirm:"Confirm",lanAddress:"LAN address",lanAddressAuto:"Auto (recommended)",lanPin:"LAN access PIN",on:"On",off:"Off",lanPinValue:"🔐 PIN: {pin} (required on the phone; separate from the public PIN)",lanPinCustomValue:"🔐 PIN: {pin} (custom; required on the phone)",refresh:"Refresh",customize:"Customize",customizing:"New PIN (8–64 chars, letters/digits): ",save:"Save",cancel:"Cancel",pinInvalid:"PIN must be 8–64 characters (letters and digits only)",pinCharsFiltered:"Only letters and digits are kept; other characters were ignored",pinCustomHint:"Custom PINs do not rotate automatically; change yours if it leaks.",lanPinOff:"🔓 PIN off — scan & go, no PIN (LAN devices only; public still requires PIN)",lanPinRemoteHint:"Hidden over the tunnel so public visitors cannot read the LAN PIN. Open Settings via the LAN address to view it.",lanPinUnavailable:"Couldn't read the LAN PIN; refresh the page and try again.",lanLocalOnly:"LAN access can only be toggled or re-addressed from the host or the local network; you are visiting through the public tunnel.",wanLocalOnly:"Starting, stopping and configuring the public tunnel is local-only; over the tunnel you can only view its status.",resetLocalOnly:"Factory reset can only be run from the host or the local network.",lanStarting:"Proxy starting…",mobileRightbar:"Mobile right sidebar",mobileRightbarHint:"Show the native right-sidebar entry; disable it for a compact phone header or keep it on for an unfolded display",prefsTitle:"Mobile preferences",prefsHint:"These options only affect the phone layout; the desktop is untouched",statusOn:"On",statusOff:"Off",statusConnected:"Connected",mobilePinchZoom:"Mobile pinch zoom",mobilePinchZoomHint:"Off by default: two-finger pinch disabled, page locked at 1x; turn on to restore pinch for recovering from accidental zoom",mobileFontSize:"Mobile font size",mobileFontSizeHint:'Defaults to "Follow desktop", so desktop font changes also affect the phone. Choose a specific size for independent mobile conversation text without changing the desktop setting.',mobileFontFollow:"Follow desktop",wanTitle:"🌐 Anywhere (public)",wanHint:"Random URL by default (no Cloudflare account); configure a fixed domain to keep the address stable across restarts.",tunnelModeLabel:"Public mode",modeQuick:"Random URL (no account)",modeNamed:"Fixed domain",quickWanHint:"Zero config: cloudflared assigns an ephemeral random URL; no Cloudflare account needed",quickHow:'Click "Enable anywhere" and cloudflared assigns a temporary trycloudflare.com address; the old address stops working when you turn public access off or restart, and a restart auto-restores it with a new address if it was on. No Cloudflare login needed.',quickSecurity:"Cloudflare recycles random subdomains and may hand them to others: do not bookmark the URL, and turn public access off when done. The PIN rotates on every start unless you set a custom one.",quickRunningHint:"Ephemeral random URL (Cloudflare Quick Tunnel) — auto-restores with a new address after a restart; stopping public access disables restore",quickOffHint:"Zero-config public access: get a random trycloudflare.com address; no Cloudflare account required.",modeSwitchHint:"Switching modes stops the running public tunnel; enable it again to apply the new mode.",modeFormPending:"Save or cancel the fixed-domain configuration first",configStopped:"Configuration saved. The running public tunnel was stopped; enable it again to apply the new configuration.",wanPin:"🔐 PIN: {pin} (rotated on every Quick Tunnel start; not for fixed domains; required on the phone)",wanPinCustom:"🔐 PIN: {pin} (custom; not rotated for either mode)",stopTunnel:"Stop",enable:"Enable anywhere",opening:"Enabling…",namedSummary:"Fixed domain: {host} · Token {token}",namedTokenSet:"configured",namedTokenMissing:"not set",namedEdit:"Edit",namedHostnameLabel:"Fixed domain:",namedTokenLabel:"Tunnel Token (blank = keep current):",namedHow:"Use your own Cloudflare account and domain. Create a named tunnel in Zero Trust → Networks → Tunnels, copy its Token, and add a Public Hostname route yourself. Point its Service to the actual local proxy port (usually http://127.0.0.1:3081; adjust if changed). Saving does not start public access.",namedSecurity:"A fixed hostname remains discoverable and is easier to scan. Use a strong custom PIN and turn access off when done. The public PIN does not rotate on stop/start or restart; change it yourself if it leaks.",namedNeedCfg:"Set your own Cloudflare fixed hostname and Tunnel Token first",namedRunningHint:"Your configured hostname (Cloudflare named tunnel) — unchanged on restart",namedWanHint:"Uses your own Cloudflare fixed hostname and Tunnel Token; the address stays stable across restarts.",namedTakeEffect:"Configuration saved; public access is not started automatically. Saving stops any running/connecting old tunnel; enable it again to apply changes.",disclaimerTitle:"⚠️ Security disclaimer",disclaimerBody:"Enabling public access exposes this computer’s DSH (which can execute code) to the internet. Anyone with the public link and PIN can reach — and operate — your computer. Please confirm: ① use a strong custom PIN or keep the auto-generated one safe; ② turn public access OFF as soon as you’re done; ③ on a corporate/classified network, confirm compliance first.",disclaimerAgree:"I understand and agree",disclaimerHint:'Check "I understand" before enabling public access',downloading:"⏳ Downloading cloudflared (first run ~20-50MB, usually 1-2 min; instant afterward) · {s}s elapsed",connecting:"⏳ Connecting to Cloudflare edge (usually 5-30s) · {s}s elapsed{suffix}",slowHint:" — taking long? Check for a proxy/VPN (e.g., Clash TUN)",error:"❌ Failed to enable: {detail} (you can retry; for proxy/VPN issues see the README)",unknownError:"unknown error",feedback:"🙏 Questions? Open an issue on GitHub",fileGuardMsg:"Cannot open a file stored on your computer directly from the phone",fileCopy:"Copy",fileCopyDone:"File content copied ({kb} KB)",fileCopyFailed:"Copy failed",fileCopyFailedFallback:"Copy failed — long-press below to select instead",fileFallbackTitle:"Copy failed — long-press the text below to select it",fileFallbackClose:"Close",fileTooLarge:"File too large ({size}MB), copy skipped",fileTruncated:"… truncated",copyLink:"Copy link",copied:"✅ Address copied",copyFailed:"Copy failed — long-press the address to copy it manually",pinShow:"Show",pinHide:"Hide"};var Nd=`
  body[data-dsh-pocket-layout="mobile"] [data-mobile-nav="frame"] [class*="scrollBody"] {
    touch-action: pan-y pinch-zoom !important;
  }
  body[data-dsh-pocket-pinch-zoom="off"],
  body[data-dsh-pocket-pinch-zoom="off"] [data-mobile-nav="frame"] [class*="scrollBody"] {
    touch-action: pan-y !important;
  }
  body[data-dsh-pocket-layout="mobile"] [data-mobile-nav-explorer="0"] [data-mobile-nav="files"],
  body[data-dsh-pocket-layout="mobile"] [data-mobile-nav-explorer="0"] [data-mobile-nav="explorer"] {
    display: none !important;
  }
  body[data-dsh-pocket-layout="mobile"] button[aria-label="添加工作区"],
  body[data-dsh-pocket-layout="mobile"] button[aria-label="添加工作区…"],
  body[data-dsh-pocket-layout="mobile"] button[aria-label="Add workspace"],
  body[data-dsh-pocket-layout="mobile"] button[aria-label="Add workspace…"] {
    display: none !important;
  }
  [data-mobile-nav="copy-file"] {
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
    margin-left: 6px !important;
    vertical-align: baseline !important;
    position: relative;
    height: 30px !important;
    padding: 0 8px !important;
    border: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, .14)) !important;
    border-radius: 6px !important;
    background: var(--dsw-alias-bg-layer-1, #fff) !important;
    color: var(--dsw-alias-label-primary, inherit) !important;
    font-family: inherit !important;
    font-size: 12px !important;
    line-height: 1 !important;
    cursor: pointer !important;
    -webkit-tap-highlight-color: transparent !important;
    box-shadow: 0 1px 3px rgba(0, 0, 0, .12) !important;
  }
  [data-mobile-nav="copy-file"]::after {
    content: "";
    position: absolute;
    inset: -6px;
  }
  [data-mobile-nav="copy-file"]:active {
    background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, .06)) !important;
  }
  [data-mobile-nav="copy-file"][disabled] {
    opacity: .55 !important;
    cursor: default !important;
  }
@media (max-width: 1023px) and (pointer: coarse) {
  html body[data-dsh-pocket-layout="mobile"][data-dsh-pocket-mobile-rightbar="off"] [data-conversation-header-corner] {
    display: none !important;
  }
  body[data-dsh-pocket-layout="mobile"]:not([data-dsh-pocket-mobile-rightbar="off"]) [data-conversation-header-corner] {
    display: flex !important;
    flex: 0 0 auto !important;
    margin-left: 4px !important;
    margin-right: 0 !important;
  }
  body[data-dsh-pocket-layout="mobile"]:not([data-dsh-pocket-mobile-rightbar="off"]) [data-conversation-header-corner] button {
    width: 36px !important;
    height: 36px !important;
    min-width: 36px !important;
    min-height: 36px !important;
  }
  body[data-dsh-pocket-layout="mobile"]:not([data-dsh-pocket-mobile-rightbar="off"]) [data-mobile-nav="files"] {
    right: 44px !important;
  }
  body[data-dsh-pocket-layout="mobile"] [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_titleCluster"] {
    -webkit-mask-image: none !important;
    mask-image: none !important;
  }
  body[data-dsh-pocket-layout="mobile"] [data-mobile-nav="frame"] [data-phase] header [role="tablist"] > button[role="tab"],
  body[data-dsh-pocket-layout="mobile"] [data-mobile-nav="frame"] [data-phase] header [role="tablist"] > button[class*="_tab"]:not([class*="_tabs"]) {
    margin-left: 0 !important;
    margin-right: 0 !important;
  }
  body[data-dsh-pocket-layout="mobile"][data-dsh-pocket-mobile-font] {
    --dsh-content-font-size: var(--dsh-pocket-mobile-font-size) !important;
  }
  body [role="button"][class*="_card"][class*="_copyable"] {
    display: none !important;
  }
  [data-phase="hero"] button[data-sidebar-right-expand] {
    display: none !important;
  }
  [data-phase] [data-composer-card] button:not(:disabled),
  [data-phase="hero"] button:not([data-mobile-nav]):not(:disabled),
  button[aria-label*="侧边栏"]:not(:disabled):not([aria-modal] *),
  button[aria-label*="right sidebar" i]:not(:disabled):not([aria-modal] *),
  button[aria-label*="搜索会话"]:not(:disabled):not([aria-modal] *),
  button[aria-label*="视图选项"]:not(:disabled):not([aria-modal] *),
  button[aria-label*="新建会话"]:not(:disabled):not([aria-modal] *),
  button[aria-label*="展开其余"]:not(:disabled):not([aria-modal] *),
  [data-phase] button[aria-label*="智能体团队"]:not(:disabled),
  [data-phase] button[aria-label*="更多操作"]:not(:disabled),
  [data-phase] button[aria-label^="Watcher"]:not(:disabled) {
    position: relative;
  }
  [data-phase="hero"] button:not([data-mobile-nav]):not(:disabled)::after,
  button[aria-label*="侧边栏"]:not(:disabled):not([aria-modal] *)::after,
  button[aria-label*="right sidebar" i]:not(:disabled):not([aria-modal] *)::after,
  button[aria-label*="搜索会话"]:not(:disabled):not([aria-modal] *)::after,
  button[aria-label*="视图选项"]:not(:disabled):not([aria-modal] *)::after,
  button[aria-label*="新建会话"]:not(:disabled):not([aria-modal] *)::after,
  button[aria-label*="展开其余"]:not(:disabled):not([aria-modal] *)::after,
  [data-phase] button[aria-label*="智能体团队"]:not(:disabled)::after,
  [data-phase] button[aria-label*="更多操作"]:not(:disabled)::after,
  [data-phase] button[aria-label^="Watcher"]:not(:disabled)::after {
    content: "";
    position: absolute;
    inset: -5px -2px;
  }
  [data-phase] [data-composer-card] button:not(:disabled)::after {
    content: "";
    position: absolute;
    inset: -8px;
  }
  @media (max-width: 1023px) and (pointer: coarse) {
    [data-mobile-nav="frame"],
    div[class*="_frame"]:has(> div[class*="_centerCol"]) {
      padding-left: env(safe-area-inset-left, 0px) !important;
      padding-right: env(safe-area-inset-right, 0px) !important;
    }
    [data-mobile-nav="frame"] > [class*="sidebarCol"],
    div[class*="_frame"]:has(> div[class*="_centerCol"]) > [class*="sidebarCol"] {
      padding-left: env(safe-area-inset-left, 0px) !important;
    }
    [data-mobile-nav="fab"] {
      left: max(10px, env(safe-area-inset-left, 0px)) !important;
    }
    [data-aionui-explorer-col],
    html [data-aionui-explorer-col],
    html [data-aionui-preview-col] {
      left: max(8px, env(safe-area-inset-left, 0px)) !important;
      right: max(8px, env(safe-area-inset-right, 0px)) !important;
    }
    [data-mobile-nav="delete-dialog"] {
      transform: translateY(calc(-0.5 * var(--dshp-kb, 0px))) !important;
    }
    html[data-dshp-kb="open"] [data-mobile-nav="frame"] [class*="_composerSeat"],
    html[data-dshp-kb="open"] div[class*="_frame"] [class*="_composerSeat"],
    html[data-dshp-kb="open"] [data-mobile-nav="frame"] [data-phase] [class*="_composerSeat"] {
      position: sticky !important;
      bottom: var(--dshp-kb, 0px) !important;
      transform: none !important;
    }
    html [data-phase="settling"][data-dshp-settling-stale] [class*="_composerSeat"],
    html [data-content-phase="settling"][data-dshp-settling-stale] [class*="_composerSeat"] {
      visibility: visible !important;
    }
    html[data-dsh-pocket-full-height],
    html[data-dsh-pocket-full-height] body {
      height: var(--dshp-frame-h, 100%) !important;
    }
    html[data-dsh-pocket-full-height] [data-mobile-nav="frame"] {
      height: var(--dshp-frame-h, 100%) !important;
      max-height: var(--dshp-frame-h, 100%) !important;
    }
    [data-mobile-nav="delete-confirm-actions"] > button {
      min-height: 44px !important;
    }
    [data-mobile-nav="fab"] {
      min-width: 44px !important;
      min-height: 44px !important;
    }
  }
}`;function Er(e){let t=new URL(window.location.href).searchParams.get("dsh-layout"),a=t??"",n=window.matchMedia("(max-width: 1023px) and (pointer: coarse)"),o=gr(t),i=br({urlValue:a,stored:o,narrowMatch:n.matches});if(document.body?.setAttribute("data-dsh-pocket-layout",i),i==="desktop")return;let r=n;i==="mobile"&&(r={matches:!0,addEventListener:()=>{},removeEventListener:()=>{}});let d=a.trim().toLowerCase();d==="desktop"||d==="mobile"||d!=="auto"&&(o==="desktop"||o==="mobile")||e.effect(()=>{let s=()=>{document.body?.setAttribute("data-dsh-pocket-layout",n.matches?"mobile":"desktop")};return n.addEventListener("change",s),()=>{n.removeEventListener("change",s)}},"dsh-pocket: auto layout attribute sync on breakpoint change");let h=(s,l)=>{e.effect(()=>{let m,E=()=>{m?.(),m=r.matches?l():void 0};return E(),r.addEventListener?.("change",E),()=>{r.removeEventListener?.("change",E),m?.()}},s)};hr(e),e.effect(()=>{let s=!0,l=w=>{document.body?.setAttribute(at,w?"on":"off")},m=w=>{l(w.detail?.enabled===!0)},E=async()=>{try{let w=await e.connection.rpc.call(Ae,G.status,{});s&&l(w?.ok===!0?w.value?.mobileRightbarEnabled!==!1:!0)}catch{s&&l(!0)}};return window.addEventListener(nt,m),E(),()=>{s=!1,window.removeEventListener(nt,m),document.body?.removeAttribute(at)}},"dsh-mobile-nav: optional right sidebar"),e.effect(()=>{let s=!0,l=w=>{document.body?.setAttribute(We,w?"on":"off")},m=w=>{l(w.detail?.enabled===!0)},E=async()=>{try{let w=await e.connection.rpc.call(Ae,G.status,{});s&&l(w?.ok===!0?w.value?.mobilePinchZoomEnabled===!0:!1)}catch{s&&l(!1)}};return window.addEventListener(ot,m),E(),()=>{s=!1,window.removeEventListener(ot,m),document.body?.removeAttribute(We)}},"dsh-pocket: pinch-zoom setting"),e.effect(()=>{let s=!0,l=w=>{let S=document.body;if(!S)return;let T=Number(w);Number.isInteger(T)&&T>=12&&T<=22?(S.style.setProperty(Me,`${T}px`),S.setAttribute(Le,String(T))):(S.style.removeProperty(Me),S.removeAttribute(Le))},m=w=>{l(Number(w.detail?.size)||0)},E=async()=>{try{let w=await e.connection.rpc.call(Ae,G.status,{});s&&l(w?.ok===!0&&Number(w.value?.mobileFontSize)||0)}catch{s&&l(0)}};return window.addEventListener(it,m),E(),()=>{s=!1,window.removeEventListener(it,m),document.body?.style.removeProperty(Me),document.body?.removeAttribute(Le)}},"dsh-pocket: mobile font size"),h("dsh-pocket: mobile zoom lock",()=>{let s=0,l=()=>{s=window.visualViewport?.scale??0},m=w=>{let S=w.scale,T=typeof S=="number"&&Number.isFinite(S)&&S<1;if(document.body?.getAttribute(We)!=="on"){if(s>1.0001&&T)return;w.preventDefault();return}s>0&&s*S<=s||w.preventDefault()},E=()=>{s=0};return document.addEventListener("gesturestart",l,{passive:!1}),document.addEventListener("gesturechange",m,{passive:!1}),document.addEventListener("gestureend",E,{passive:!1}),()=>{document.removeEventListener("gesturestart",l),document.removeEventListener("gesturechange",m),document.removeEventListener("gestureend",E)}}),h("dsh-pocket: dialog focus containment",()=>{let s='[role="dialog"][aria-modal="true"]',l='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',m=[],E=c=>c.hasAttribute("data-mobile-nav")||c.parentElement?.hasAttribute("data-mobile-nav")===!0,w=c=>Array.from(c.querySelectorAll(l)).filter(L=>L.getClientRects().length>0),S=c=>!c.closest('[aria-hidden="true"], [inert]')&&c.getClientRects().length>0,T=()=>{let c=Array.from(document.querySelectorAll(s)).filter(L=>E(L)&&S(L));return c.length>0?c[c.length-1]:null},v=null,M=c=>{if(v===null||!v.isConnected||c.key!=="Tab")return;let L=w(v);if(L.length===0){c.preventDefault(),document.activeElement!==v&&v.focus({preventScroll:!0});return}let f=L[0],y=L[L.length-1],k=document.activeElement;c.shiftKey&&(k===f||!v.contains(k))?(c.preventDefault(),y.focus({preventScroll:!0})):!c.shiftKey&&(k===y||!v.contains(k))&&(c.preventDefault(),f.focus({preventScroll:!0}))};document.addEventListener("keydown",M,!0);let C=()=>{let c=T();if(c===v)return;if(v!==null&&c!==null){v=c,c.hasAttribute("tabindex")||c.setAttribute("tabindex","-1"),(w(c)[0]??c).focus({preventScroll:!0});return}if(v!==null){let y=m.pop();v=null,y!==void 0&&y.isConnected&&y.focus({preventScroll:!0});return}if(v=c,c===null)return;let L=document.activeElement;L!==null&&L!==document.body&&!c.contains(L)&&m.push(L),c.hasAttribute("tabindex")||c.setAttribute("tabindex","-1"),(w(c)[0]??c).focus({preventScroll:!0})},g=0,_=()=>{g===0&&(g=requestAnimationFrame(()=>{g=0,C()}))};C();let u=new MutationObserver(c=>{for(let L of c)if(L.type==="childList"){for(let f of L.addedNodes)if(f.nodeType===1){_();return}for(let f of L.removedNodes)if(f.nodeType===1){_();return}}});return u.observe(document.body,{childList:!0,subtree:!0}),()=>{document.removeEventListener("keydown",M,!0),u.disconnect(),g!==0&&cancelAnimationFrame(g),v?.removeAttribute("tabindex"),v=null,m.length=0}}),h("dsh-pocket: explorer availability (issue #48)",()=>{let s=()=>document.querySelector('[data-mobile-nav="frame"]'),l=0,m=()=>{l=0;let T=document.querySelector("[data-aionui-explorer-col]")!==null?"1":"0",v=s();v!==null&&v.getAttribute("data-mobile-nav-explorer")!==T&&v.setAttribute("data-mobile-nav-explorer",T)};m();let E=window.setTimeout(m,1500),w=()=>{l===0&&(l=requestAnimationFrame(m))},S=new MutationObserver(T=>{for(let v of T){for(let M of v.addedNodes)if(M.nodeType!==3){w();return}for(let M of v.removedNodes)if(M.nodeType!==3){w();return}}});return S.observe(document.body,{childList:!0,subtree:!0}),()=>{window.clearTimeout(E),l!==0&&cancelAnimationFrame(l),S.disconnect(),s()?.removeAttribute("data-mobile-nav-explorer")}}),e.effect(()=>{let s=document.createElement("style");return s.dataset.plugin="dsh-pocket",s.dataset.pluginCss="dsh-pocket/mobile-extras.css",s.textContent=Nd,document.head.appendChild(s),()=>{s.remove()}},"dsh-pocket: mobile extra styles (issue #17/#48)"),h("dsh-pocket: settling watchdog (host reconnect leaves composer hidden)",()=>{let s="data-dshp-settling-stale",l=vr(),m=xr(),E=new Map,w=0,S=0,T=!1,v=()=>performance.now(),M=()=>{let I=e.connection,F=typeof I?.generation?.getSnapshot=="function";return wr({hasGeneration:F,generation:F?I.generation?.getSnapshot?.():void 0,state:F?void 0:I?.state?.getSnapshot?.()})},C=()=>{try{let I=e.sessions?.list?.getSnapshot?.();if(I===null||typeof I!="object")return;if(typeof I.current=="string")return I.current;for(let F in I.byId){let D=I.byId[F];if(D===void 0)continue;let X=D.retainedBy?.mainView;if(typeof X=="number"&&X>0&&typeof D.id=="string")return D.id}}catch{}},g=I=>{if(I===void 0)return{};try{let F=e.sessions?.manager?.get?.(I);if(F===void 0)return{};let D=F.getSnapshot?.()?.openState;if(typeof D!="string")return{};let X="openPromise"in F?F.openPromise===null||F.openPromise===void 0?"gone":"live":"unknown";return{openState:D,openPromise:X}}catch{return{}}},_=()=>{try{let I=e.connection;typeof I?.reconnect=="function"&&I.reconnect()}catch{}},u=I=>{let F=I.getAttribute("data-conversation-session");if(typeof F=="string"&&F!=="")return F;let X=I.querySelector("[data-conversation-session]")?.getAttribute("data-conversation-session");return typeof X=="string"&&X!==""?X:void 0},c=(I,F)=>{I&&_();try{let D=(F===void 0?void 0:u(F))??C();if(D===void 0)return;let X=e.sessions?.manager?.get?.(D);if(typeof X?.resync!="function")return;X.resync()}catch{}},L=I=>{let F=E.get(I);F!==void 0&&(window.clearTimeout(F),E.delete(I))},f=I=>I.getAttribute("data-phase")==="settling"?"data-phase":I.getAttribute("data-content-phase")==="settling"?"data-content-phase":null,y=I=>{if(T||!I.isConnected||f(I)===null)return;let F=u(I)??C(),D=l.decide(I,v(),g(F));if(D.repair&&c(D.reconnect,I),!D.stale){D.waiting&&k(I,D.remainingMs??2500);return}I.getAttribute(s)===null&&I.setAttribute(s,"")},k=(I,F=2500)=>{E.has(I)||E.set(I,window.setTimeout(()=>{E.delete(I),y(I)},Math.max(0,F)))},R='[data-phase="settling"],[data-content-phase="settling"]',P=()=>{if(w=0,T)return;let I=v(),F=document.querySelectorAll(R);for(let D of Array.from(document.querySelectorAll(`[${s}]`)))f(D)===null&&(D.removeAttribute(s),l.release(D));for(let D of Array.from(F))l.observe(D,I),k(D);for(let D of Array.from(E.keys()))(!D.isConnected||f(D)===null)&&(L(D),l.release(D))},O=()=>{w===0&&!T&&(w=requestAnimationFrame(P))},H=new MutationObserver(I=>{for(let F of I){if(F.type==="attributes"){O();return}for(let D of F.addedNodes)if(D.nodeType!==3){O();return}for(let D of F.removedNodes)if(D.nodeType!==3){O();return}}});H.observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-phase","data-content-phase"]});let B=()=>{l.noteLink(M(),v());for(let I of Array.from(E.keys()))L(I);O()},U=[];for(let I of["generation","state"])try{let F=e.connection[I];typeof F?.subscribe=="function"&&U.push(F.subscribe(B))}catch{}let K=()=>{l.noteResume(v());for(let I of Array.from(E.keys()))L(I);O()},$=()=>{document.visibilityState==="visible"&&K()},ae=I=>{I.persisted&&K()};return document.addEventListener("visibilitychange",$),window.addEventListener("pageshow",ae),S=window.setInterval(()=>{m.tick(v())&&K()},m.intervalMs),P(),()=>{T=!0,H.disconnect();for(let I of U)I();document.removeEventListener("visibilitychange",$),window.removeEventListener("pageshow",ae),S!==0&&window.clearInterval(S),m.reset(),w!==0&&cancelAnimationFrame(w);for(let I of E.values())window.clearTimeout(I);E.clear(),l.reset();for(let I of Array.from(document.querySelectorAll(`[${s}]`)))I.removeAttribute(s)}},"dsh-pocket: settling watchdog (host reconnect leaves composer hidden)"),h("dsh-pocket: keyboard height css var (--dshp-kb)",()=>{let s=window.visualViewport;if(s==null)return()=>{};let l=document.documentElement,m=0,E="",w=0,S=!1,T=null,v=()=>(T!==null&&T.isConnected&&T.matches("[data-composer-seat]")&&T.getClientRects().length>0||(T=Array.from(document.querySelectorAll("[data-composer-seat]")).find(g=>g.getClientRects().length>0)??null),T),M=()=>{m=0;let g=Math.max(0,window.innerHeight-s.height-s.offsetTop),_=0;if(Math.abs(s.scale-1)<.01){let L=v();if(L!==null){let f=L.getBoundingClientRect().bottom+(S?w:0);_=Math.max(0,f-s.height)}}let u=Math.min(Math.max(g,_),Math.round(window.innerHeight*.6));w=u,S=u>0;let c=`${Math.round(u)}px`;c!==E&&(E=c,l.style.setProperty("--dshp-kb",c),u>0?l.setAttribute("data-dshp-kb","open"):l.removeAttribute("data-dshp-kb"))},C=()=>{m===0&&(m=requestAnimationFrame(M))};return s.addEventListener("resize",C),s.addEventListener("scroll",C),M(),()=>{s.removeEventListener("resize",C),s.removeEventListener("scroll",C),m!==0&&cancelAnimationFrame(m),T=null,l.style.removeProperty("--dshp-kb"),l.removeAttribute("data-dshp-kb")}}),h("dsh-pocket: standalone viewport guard (scroll residue / short layout viewport)",()=>{let s=window.visualViewport;if(s==null)return()=>{};let l=document.documentElement,m=0,E=0,w=!1,S=null,T=0,v=new URLSearchParams(window.location.search).has("dshp-diag"),M=_=>{S===null&&(S=document.createElement("div"),S.dataset.dshPocketDiag="1",S.style.cssText="position:fixed;top:calc(env(safe-area-inset-top, 0px) + 2px);left:2px;z-index:2147483647;font:10px/1.4 ui-monospace,Menlo,Consolas,monospace;background:rgba(0,0,0,.65);color:#4ade80;padding:2px 6px;border-radius:4px;pointer-events:none;white-space:normal;width:calc(100vw - 8px);word-break:break-all",document.body.appendChild(S));let u=Array.from(document.querySelectorAll("[data-composer-seat]")).find(O=>O.getClientRects().length>0)??null,c=u?.closest("[data-conversation-scroll]")??null,L=c?.querySelector('[class*="_viewArea"]')??null,f=" va=-/col=-/nz=-";if(L!==null){f=` va=${Math.round(L.getBoundingClientRect().height)}/col=-/nz=-`;let O=L;for(let H=0;H<6&&O!==null;H+=1){if(O.children.length>10){let B=Array.from(O.children).filter(U=>U.offsetHeight>0).length;f=` va=${Math.round(L.getBoundingClientRect().height)} col=${Math.round(O.getBoundingClientRect().height)} nz=${B}/${O.children.length}`;break}O=O.firstElementChild}}let y=c===null?"":` sb=${c.clientHeight}/${c.scrollHeight}@${Math.round(c.scrollTop)}`,k=u===null?"":` seatB=${Math.round(u.getBoundingClientRect().bottom)}`,R=getComputedStyle(l).getPropertyValue("--dshp-kb").trim()||"0px",P=l.hasAttribute("data-dshp-kb")?1:0;S.textContent=`tag=1014.3 ih=${window.innerHeight} vv=${Math.round(s.height)} off=${Math.round(s.offsetTop)} sc=${s.scale.toFixed(2)} sy=${window.scrollY}${y}${k}${f} kbc=${R}/f=${P}`,_&&(window.clearTimeout(T),T=window.setTimeout(()=>{S?.remove(),S=null},8e3))},C=()=>{m=0;let _=s.height>=window.innerHeight-8;if(Math.abs(s.scale-1)<.01&&s.height-window.innerHeight>8){if(E===0&&(E=performance.now()),!w&&performance.now()-E>600){w=!0,l.style.setProperty("--dshp-frame-h",`${Math.round(s.height)}px`),l.style.setProperty("--dshp-vh-diff",`${Math.round(s.height-window.innerHeight)}px`),l.setAttribute("data-dsh-pocket-full-height","");let c=Array.from(document.querySelectorAll("[data-conversation-scroll]")).find(L=>L.getClientRects().length>0)??null;c!==null&&c.scrollHeight-c.scrollTop-c.clientHeight<=8&&requestAnimationFrame(()=>{w&&c.isConnected&&(c.scrollTop=c.scrollHeight)}),M(!0)}}else E=0,w&&(w=!1,l.style.removeProperty("--dshp-frame-h"),l.style.removeProperty("--dshp-vh-diff"),l.removeAttribute("data-dsh-pocket-full-height"));!w&&_&&(window.scrollY>1||s.offsetTop>1)&&window.scrollTo(0,0),v&&M(!1)},g=()=>{m===0&&(m=requestAnimationFrame(C))};return s.addEventListener("resize",g),s.addEventListener("scroll",g),window.addEventListener("focusout",g),window.addEventListener("pageshow",g),C(),()=>{s.removeEventListener("resize",g),s.removeEventListener("scroll",g),window.removeEventListener("focusout",g),window.removeEventListener("pageshow",g),m!==0&&cancelAnimationFrame(m),window.clearTimeout(T),S?.remove(),l.style.removeProperty("--dshp-frame-h"),l.style.removeProperty("--dshp-vh-diff"),l.removeAttribute("data-dsh-pocket-full-height")}}),h("dsh-pocket: file open guard + copy button + hide add-workspace (issue #17)",()=>{let s=()=>{try{let w=e.sessions?.list?.getSnapshot?.();if(w===null||typeof w!="object")return;if(typeof w.current=="string")return w.current;for(let S in w.byId){let T=w.byId[S];if(T===void 0)continue;let v=T.retainedBy?.mainView;if(typeof v=="number"&&v>0&&typeof T.id=="string")return T.id}}catch{}},l=()=>{try{let S=(e.get?.("workspaces")??e.workspaces)?.list,T=Array.isArray(S)?S:S&&typeof S=="object"&&"value"in S?S.value:null;if(Array.isArray(T))for(let v of T){let M=v?.cwd??v?.root;if(typeof M=="string"&&M)return M}}catch{}return""},m=w=>{let S=s();return e.connection.rpc.call(Ae,G.fileRead,{path:w,cwd:l(),...S===void 0?{}:{sessionId:S}})},E=e.locale.bind(wt);return fr(m,E)})}var Hd="dsh-pocket",Fd=["slots","connection","layout","locale","sessionLogDownload","sessions"];function re(e,t,a){let n=e(t);if(a)for(let[o,i]of Object.entries(a))n=String(n).split(`{${o}}`).join(String(i));return n}async function zd(e,t,a){if(typeof AbortSignal<"u"&&typeof AbortSignal.timeout=="function")return fetch(e,{...t,signal:AbortSignal.timeout(a)});let n=new AbortController,o=setTimeout(()=>n.abort(),a);try{return await fetch(e,{...t,signal:n.signal})}finally{clearTimeout(o)}}function qd(e,t){return new Promise(a=>{if(t?.aborted){a();return}let n=()=>{clearTimeout(o),t?.removeEventListener?.("abort",n),a()},o=setTimeout(n,e);t?.addEventListener?.("abort",n,{once:!0})})}function en(e){let t=e!==!1;document.body?.setAttribute(at,t?"on":"off"),window.dispatchEvent(new CustomEvent(nt,{detail:{enabled:t}}))}function tn(e){let t=e===!0;document.body?.setAttribute(We,t?"on":"off"),window.dispatchEvent(new CustomEvent(ot,{detail:{enabled:t}}))}var Dd=[0,...Array.from({length:11},(e,t)=>12+t)];function an(e){let t=Number(e),a=Number.isInteger(t)&&t>=12&&t<=22;a?(document.body?.style.setProperty(Me,`${t}px`),document.body?.setAttribute(Le,String(t))):(document.body?.style.removeProperty(Me),document.body?.removeAttribute(Le)),window.dispatchEvent(new CustomEvent(it,{detail:{size:a?t:0}}))}async function Bd(e){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(e),!0}catch{}try{let t=document.createElement("textarea");t.value=e,t.style.cssText="position:fixed;top:0;left:0;opacity:0",document.body.appendChild(t),t.select();let a=document.execCommand("copy");return t.remove(),a===!0}catch{return!1}}var se=e=>{let t=Id??{};for(let a of e)if(typeof t[a]=="function")return t[a];return()=>null},Z={settings:se(["IconSettingsOutlineRegular","IconSettingsOutline16"]),lan:se(["IconLinkOutlineRegular","IconLinkOutline16"]),wan:se(["IconGlobeOutlineRegular","IconGlobeOutline16"]),pin:se(["IconShieldOutlineRegular","IconShieldOutline16"]),sliders:se(["IconSlidersTwoOutlineRegular","IconSlidersTwoOutline16"]),trash:se(["IconTrashOutlineRegular","IconTrashOutline16"]),copy:se(["IconCopyOutlineRegular","IconCopyOutline16"]),refresh:se(["IconRefreshOutlineRegular","IconRefreshOutline16"]),download:se(["IconDownloadOutlineRegular","IconDownloadOutline16"]),warn:se(["IconWarningOutlineRegular","IconWarningOutline16"]),info:se(["IconInfoOutlineRegular","IconInfoOutline16"]),check:se(["IconCheckCircleOutlineRegular","IconCheckCircleOutline16"]),chevron:se(["IconChevronDownOutlineRegular","IconChevronDownOutline16"])},Tr=`
.dshp-page{max-width:760px;margin:0 auto;--dshp-text:var(--dsw-alias-label-primary,#0f1115);--dshp-text-2:var(--dsw-alias-label-secondary,#61666b);--dshp-text-3:var(--dsw-alias-label-tertiary,#81858c);--dshp-line:rgba(15,17,21,.09);--dshp-line-2:rgba(15,17,21,.16);--dshp-fill:rgba(15,17,21,.04);--dshp-fill-2:rgba(15,17,21,.07);--dshp-brand:var(--dsw-alias-brand-primary,#0f1115);--dshp-on-brand:var(--dsw-alias-label-primary-foreground,#fff);--dshp-danger:var(--dsw-alias-state-error-primary,#e5484d);--dshp-warn:var(--dsw-alias-state-warn-primary,#b45309);--dshp-success:var(--dsw-alias-state-success-primary,#10b981);--dshp-shadow:0 1px 2px rgba(15,17,21,.04),0 8px 24px -16px rgba(15,17,21,.18);--dshp-line:color-mix(in srgb,var(--dshp-text) 10%,transparent);--dshp-line-2:color-mix(in srgb,var(--dshp-text) 17%,transparent);--dshp-fill:color-mix(in srgb,var(--dshp-text) 4.5%,transparent);--dshp-fill-2:color-mix(in srgb,var(--dshp-text) 8%,transparent);display:flex;flex-direction:column;gap:16px;max-width:620px;color:var(--dshp-text);font-size:13px;line-height:1.55}
body[data-ds-dark-theme] .dshp-page{--dshp-line:rgba(255,255,255,.11);--dshp-line-2:rgba(255,255,255,.2);--dshp-fill:rgba(255,255,255,.055);--dshp-fill-2:rgba(255,255,255,.09);--dshp-shadow:0 1px 2px rgba(0,0,0,.4),0 8px 24px -16px rgba(0,0,0,.6);--dshp-line:color-mix(in srgb,var(--dshp-text) 13%,transparent);--dshp-line-2:color-mix(in srgb,var(--dshp-text) 22%,transparent);--dshp-fill:color-mix(in srgb,var(--dshp-text) 6%,transparent);--dshp-fill-2:color-mix(in srgb,var(--dshp-text) 10%,transparent)}
.dshp-head{display:flex;align-items:center;gap:12px}
.dshp-badge{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--dshp-fill);color:var(--dshp-brand);border:1px solid var(--dshp-line)}
.dshp-head-main{flex:1;min-width:0}
.dshp-title{font-size:17px;font-weight:650;letter-spacing:-.2px;line-height:1.3}
.dshp-sub{margin-top:3px;font-size:12px;color:var(--dshp-text-3)}
.dshp-chips{display:flex;flex-wrap:wrap;gap:6px}
.dshp-chip{display:inline-flex;align-items:center;gap:6px;height:23px;padding:0 9px;border-radius:999px;border:1px solid transparent;background:var(--dshp-fill);font-size:11.5px;font-weight:500;color:var(--dshp-text-3);white-space:nowrap}
.dshp-chip-dot{width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.55}
.dshp-chip.is-on{background:color-mix(in srgb,var(--dshp-success) 13%,transparent);border-color:color-mix(in srgb,var(--dshp-success) 24%,transparent);color:color-mix(in srgb,var(--dshp-success) 72%,var(--dshp-text))}
.dshp-chip.is-on .dshp-chip-dot{opacity:1}
.dshp-card{background:var(--dsw-alias-bg-layer-1,#fff);border:1px solid var(--dshp-line);border-radius:14px;box-shadow:var(--dshp-shadow);overflow:hidden}
.dshp-card.is-danger{background:color-mix(in srgb,var(--dshp-danger) 4%,var(--dsw-alias-bg-layer-1,#fff));border-color:color-mix(in srgb,var(--dshp-danger) 20%,transparent)}
.dshp-card-head{display:flex;align-items:flex-start;gap:11px;padding:14px 16px}
.dshp-card-icon{flex:none;width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:var(--dshp-fill);color:var(--dshp-text-2)}
.dshp-card-text{flex:1;min-width:0}
.dshp-card-title{font-size:13.5px;font-weight:600;letter-spacing:-.1px}
.dshp-card-sub{margin-top:2px;font-size:11.5px;line-height:1.5;color:var(--dshp-text-3)}
.dshp-card-body{padding:0 16px 14px;display:flex;flex-direction:column;gap:12px}
.dshp-card-body>.dshp-row:first-child{border-top:1px solid var(--dshp-line);padding-top:12px}
.dshp-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:12px;border-top:1px solid var(--dshp-line)}
.dshp-row.is-stack{flex-direction:column;align-items:stretch;gap:8px}
.dshp-row-label{font-size:13px;font-weight:500}
.dshp-row-desc{margin-top:3px;font-size:11.5px;line-height:1.5;color:var(--dshp-text-3)}
.dshp-btn{font:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:30px;padding:0 12px;border-radius:8px;border:1px solid transparent;font-size:12.5px;font-weight:550;white-space:nowrap;transition:background .12s ease,border-color .12s ease,color .12s ease,opacity .12s ease}
.dshp-btn:focus-visible{outline:2px solid color-mix(in srgb,var(--dshp-brand) 40%,transparent);outline-offset:2px}
.dshp-btn:disabled{opacity:.45;cursor:default}
.dshp-btn.is-primary{background:var(--dshp-brand);color:var(--dshp-on-brand);border-color:transparent}
.dshp-btn.is-primary:hover:not(:disabled){background:color-mix(in srgb,var(--dshp-brand) 86%,var(--dshp-text-3))}
.dshp-btn.is-ghost{background:var(--dsw-alias-bg-layer-1,#fff);border-color:var(--dshp-line-2);color:var(--dshp-text)}
.dshp-btn.is-ghost:hover:not(:disabled){background:var(--dshp-fill)}
.dshp-btn.is-quiet{background:transparent;color:var(--dshp-text-2)}
.dshp-btn.is-quiet:hover:not(:disabled){background:var(--dshp-fill);color:var(--dshp-text)}
.dshp-btn.is-danger{background:transparent;border-color:color-mix(in srgb,var(--dshp-danger) 32%,transparent);color:var(--dshp-danger)}
.dshp-btn.is-danger:hover:not(:disabled){background:color-mix(in srgb,var(--dshp-danger) 9%,transparent)}
.dshp-btn.is-mini{height:26px;padding:0 9px;font-size:11.5px;font-weight:500;border-radius:7px}
.dshp-link{font:inherit;cursor:pointer;border:0;background:none;padding:0;color:var(--dshp-text-2);font-size:12px;text-decoration:underline;text-decoration-color:var(--dshp-line-2);text-underline-offset:2px}
.dshp-link:hover{color:var(--dshp-text)}
.dshp-switch{flex:none;position:relative;width:36px;height:20px;padding:2px;border:0;border-radius:999px;cursor:pointer;background:var(--dshp-fill-2);transition:background .14s ease}
.dshp-switch[aria-checked="true"]{background:var(--dshp-brand)}
.dshp-switch:disabled{opacity:.45;cursor:default}
.dshp-switch:focus-visible{outline:2px solid color-mix(in srgb,var(--dshp-brand) 40%,transparent);outline-offset:2px}
.dshp-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--dshp-on-brand);box-shadow:0 1px 2px rgba(0,0,0,.22);transition:transform .14s ease}
.dshp-switch[aria-checked="true"] .dshp-switch-thumb{transform:translateX(16px)}
.dshp-qr{display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:var(--dshp-fill);border:1px solid var(--dshp-line);border-radius:12px;padding:12px}
.dshp-qr-frame{flex:none;padding:6px;background:#fff;border-radius:10px;border:1px solid rgba(15,17,21,.08);box-shadow:0 1px 2px rgba(15,17,21,.06)}
.dshp-qr-frame img{display:block;width:116px;height:116px;border-radius:2px}
.dshp-qr-main{flex:1 1 190px;min-width:180px}
.dshp-url{font-family:ui-monospace,Menlo,monospace;font-size:12px;line-height:1.6;word-break:break-all;color:var(--dshp-text);background:var(--dsw-alias-bg-layer-1,#fff);border:1px solid var(--dshp-line);border-radius:8px;padding:7px 9px}
.dshp-qr-hint{margin-top:6px;font-size:11.5px;line-height:1.5;color:var(--dshp-text-3)}
.dshp-qr-actions{display:flex;gap:6px;margin-top:9px;flex-wrap:wrap}
.dshp-alert{display:flex;gap:9px;align-items:flex-start;padding:10px 12px;border-radius:10px;background:var(--dshp-fill);border:1px solid var(--dshp-line);font-size:12.5px;line-height:1.6;color:var(--dshp-text-2)}
.dshp-alert-icon{flex:none;margin-top:1px;color:var(--dshp-text-3)}
.dshp-alert.is-info{background:var(--dshp-fill)}
.dshp-alert.is-warn{background:color-mix(in srgb,var(--dshp-warn) 9%,transparent);border-color:color-mix(in srgb,var(--dshp-warn) 22%,transparent);color:var(--dshp-text-2)}
.dshp-alert.is-warn .dshp-alert-icon{color:var(--dshp-warn)}
.dshp-alert.is-error{background:color-mix(in srgb,var(--dshp-danger) 8%,transparent);border-color:color-mix(in srgb,var(--dshp-danger) 20%,transparent);color:var(--dshp-text-2)}
.dshp-alert.is-error .dshp-alert-icon{color:var(--dshp-danger)}
.dshp-alert.is-success{background:color-mix(in srgb,var(--dshp-success) 9%,transparent);border-color:color-mix(in srgb,var(--dshp-success) 22%,transparent)}
.dshp-alert.is-success .dshp-alert-icon{color:var(--dshp-success)}
.dshp-alert-body{flex:1;min-width:0}
.dshp-alert-title{font-weight:600;color:var(--dshp-text);margin-bottom:2px}
.dshp-select{padding-right:28px;min-width:104px;cursor:pointer}
.dshp-panel-title{font-family:var(--dshp-mono,ui-monospace,SFMono-Regular,Menlo,monospace);font-size:12.5px;font-weight:600;line-height:1.45;word-break:break-all}
.dshp-input,.dshp-select{font:inherit;height:32px;padding:0 10px;border-radius:8px;border:1px solid var(--dshp-line-2);background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dshp-text);font-size:12.5px;outline:none;min-width:0;box-sizing:border-box}
.dshp-input:focus,.dshp-select:focus{border-color:color-mix(in srgb,var(--dshp-brand) 45%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--dshp-brand) 12%,transparent)}
.dshp-input.is-mono{font-family:ui-monospace,Menlo,monospace;letter-spacing:.5px}
.dshp-pinbox{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:var(--dshp-fill);border:1px solid var(--dshp-line);border-radius:10px;padding:8px 10px}
.dshp-pin-value{font-family:ui-monospace,Menlo,monospace;font-size:13.5px;letter-spacing:2px;color:var(--dshp-text);flex:1;min-width:96px;word-break:break-all}
.dshp-pinbox .dshp-btn{flex:none}
.dshp-pin{font-family:ui-monospace,Menlo,monospace;font-size:13px;letter-spacing:.5px}
.dshp-inline{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.dshp-custom{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;color:var(--dshp-text-2)}
.dshp-hint{margin-top:6px;font-size:11.5px;line-height:1.5;color:var(--dshp-text-3)}
.dshp-warn-text{margin-top:6px;font-size:11.5px;line-height:1.5;color:var(--dshp-warn)}
.dshp-err-text{margin-top:6px;font-size:11.5px;line-height:1.5;color:var(--dshp-danger)}
.dshp-panel{display:flex;flex-direction:column;gap:6px;background:var(--dshp-fill);border:1px solid var(--dshp-line);border-radius:10px;padding:10px 12px}
.dshp-adv{display:flex;flex-direction:column;gap:10px;width:100%}
.dshp-form{display:flex;flex-direction:column;gap:10px}
.dshp-field{display:flex;flex-direction:column;gap:5px;font-size:12px;color:var(--dshp-text-2)}
.dshp-check{display:flex;align-items:flex-start;gap:8px;margin-top:12px;font-size:12.5px;line-height:1.55;cursor:pointer}
.dshp-check input{flex:none;width:15px;height:15px;margin:2px 0 0;accent-color:var(--dshp-brand)}
.dshp-loading{display:flex;align-items:center;gap:8px;padding:16px 2px;font-size:12.5px;color:var(--dshp-text-3)}
.dshp-loading::before{content:"";flex:none;width:12px;height:12px;border-radius:50%;border:2px solid var(--dshp-line-2);border-top-color:var(--dshp-text-2);animation:dshp-spin .8s linear infinite}
@keyframes dshp-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion: reduce){.dshp-loading::before{animation:none}.dshp-btn,.dshp-switch,.dshp-switch-thumb{transition:none}}
.dshp-footer{display:flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap;padding-top:14px;border-top:1px solid var(--dshp-line);font-size:11.5px;color:var(--dshp-text-3)}
.dshp-footer a{color:var(--dshp-text-2);text-decoration:none}
.dshp-footer a:hover{color:var(--dshp-text);text-decoration:underline;text-underline-offset:2px}
.dshp-modal-backdrop{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(15,17,21,.42);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
.dshp-modal{width:100%;max-width:420px;padding:20px;border-radius:16px;background:var(--dsw-alias-bg-layer-1,#fff);border:1px solid var(--dshp-line);box-shadow:0 24px 64px -16px rgba(15,17,21,.4)}
.dshp-modal-title{font-size:15.5px;font-weight:600;letter-spacing:-.1px;margin-bottom:10px}
.dshp-modal-title.is-warn{color:var(--dshp-warn)}
.dshp-modal-title.is-danger{color:var(--dshp-danger)}
.dshp-modal-title.is-brand{color:var(--dshp-text)}
.dshp-modal-body{font-size:13px;line-height:1.7;white-space:pre-line;color:var(--dshp-text-2)}
.dshp-modal-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:18px}
.dshp-toast{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:10001;max-width:320px;padding:11px 18px;border-radius:10px;background:var(--dsw-alias-label-primary,#111);color:var(--dsw-alias-bg-layer-1,#fff);font-size:13px;line-height:1.5;text-align:center;box-shadow:0 12px 32px rgba(0,0,0,.3)}
@media (max-width:560px){
  .dshp-page{gap:14px}
  .dshp-badge{width:36px;height:36px;border-radius:10px}
  .dshp-title{font-size:16px}
  .dshp-card-head{padding:13px 13px}
  .dshp-card-body{padding:0 13px 13px}
  .dshp-qr{padding:11px;gap:12px}
  .dshp-qr-frame img{width:108px;height:108px}
  .dshp-qr-main{min-width:100%}
  .dshp-btn{padding:0 11px}
  .dshp-row{gap:10px}
}
`;function Wd({rpcCall:e,t}){let[a,n]=(0,x.useState)(null),[o,i]=(0,x.useState)(null),[r,d]=(0,x.useState)(null),[p,h]=(0,x.useState)(!1),[s,l]=(0,x.useState)(null),[m,E]=(0,x.useState)(!1),[w,S]=(0,x.useState)(Date.now()),[T,v]=(0,x.useState)({}),[M,C]=(0,x.useState)(!1),[g,_]=(0,x.useState)({}),[u,c]=(0,x.useState)(!1),L=(0,x.useRef)(0),f=(0,x.useRef)(0),y=(0,x.useRef)(0),k=b=>n(A=>A&&{...A,...b}),R=(0,x.useRef)({}),P=async(b,A)=>{f.current=Date.now();let N=R.current;N[b]=(N[b]??0)+1,_(W=>W[b]===!0?W:{...W,[b]:!0});try{return await A()}finally{N[b]=Math.max(0,(N[b]??1)-1),N[b]===0&&(delete N[b],_(W=>{if(W[b]!==!0)return W;let j={...W};return delete j[b],j}))}};(0,x.useEffect)(()=>{let b="dshp-settings-css",A=document.getElementById(b);A&&A.tagName!=="STYLE"&&(A=null),A||(A=document.createElement("style"),A.id=b,document.head.appendChild(A)),A.textContent!==Tr&&(A.textContent=Tr)},[]),(0,x.useEffect)(()=>{if(!(!!((s?.updating||s?.restarting)&&s?.startedAt)||!!(r?.startedAt&&["downloading","starting","registering"].includes(r?.phase??""))))return;let A=setInterval(()=>S(Date.now()),1e3);return()=>clearInterval(A)},[s,r]);let O=b=>b?Math.max(0,Math.floor((w-b)/1e3)):0,H=async(b,A)=>{let N=await e(b,A,typeof AbortSignal<"u"&&typeof AbortSignal.timeout=="function"?AbortSignal.timeout(3e4):void 0);if(!N?.ok)throw new Error(N?.error?.message??"RPC failed");return N.value},B=(0,x.useRef)(null);(0,x.useEffect)(()=>()=>{B.current?.abort()},[]);let U=async()=>{B.current?.abort();let b=new AbortController;B.current=b;let A=Date.now()+3e4;for(;Date.now()<A&&!b.signal.aborted;){try{if((await zd(location.href,{method:"GET",cache:"no-store"},3e3)).ok){b.signal.aborted||location.reload();return}}catch{}await qd(1e3,b.signal)}b.signal.aborted||C(!0)},K=async()=>{let b=Date.now(),A=++y.current;try{let N=await H(G.status,{});if(A!==y.current)return;if(f.current>b){c(!1),L.current=0;return}L.current=0,c(!1),n(N),en(N.mobileRightbarEnabled),tn(N.mobilePinchZoomEnabled),an(N.mobileFontSize),d(N.tunnelState??null),N.desktop&&E(!0),N.restartNotice&&(h(!0),l(null),sessionStorage.getItem("dshp-auto-reloaded")||(sessionStorage.setItem("dshp-auto-reloaded","1"),U()))}catch{if(A!==y.current)return;L.current+=1,L.current>=2&&c(!0)}};(0,x.useEffect)(()=>{K();let b=()=>{document.hidden||K()};document.addEventListener("visibilitychange",b);let A=setInterval(()=>{document.hidden||K()},1e4);return()=>{clearInterval(A),document.removeEventListener("visibilitychange",b),y.current+=1}},[]),(0,x.useEffect)(()=>{try{sessionStorage.removeItem("dshp-auto-reloaded")}catch{}},[]),(0,x.useEffect)(()=>{if(m)return;let b=!0,A=async()=>{if(!document.hidden)try{let j=await H(G.version,{}),le=await(await fetch("https://registry.npmjs.org/dsh-pocket/latest",{cache:"no-store"})).json();if(!b)return;let Ce=typeof le?.version=="string"?le.version:null,pa=typeof le?.repository=="string"?le.repository:le?.repository?.url??null;xn(j.repository??null,pa)&&Ce&&j.current&&ua(Ce,j.current)>0?l({current:j.current,latest:Ce,updating:!1,result:null}):j.current&&j.loaded&&ua(j.current,j.loaded)>0&&l({current:j.current,latest:j.current,updating:!1,result:"ok",updated:!0})}catch{}},N=()=>{document.hidden||A()};document.addEventListener("visibilitychange",N),A();let W=setInterval(A,900*1e3);return()=>{b=!1,clearInterval(W),document.removeEventListener("visibilitychange",N)}},[m]);let $=async()=>{l(b=>({...b??{},restarting:!0,startedAt:Date.now()}));try{await Promise.race([H(G.restart,{}),new Promise((b,A)=>setTimeout(()=>A(new Error("restart requested (no reply within 3s)")),3e3))]),l(b=>({...b??{},restarting:!0,result:"ok"}))}catch(b){let A=String(b?.message??"");if(/connection|socket|fetch|network|abort|cancelled|ECONN|disconnect|closed|timeout/i.test(A)){l(N=>({...N??{},restarting:!0,result:"ok"}));return}l(N=>({...N??{},restarting:!1,result:"fail",output:b.message}))}},ae=async()=>{l(b=>({...b??{},updating:!0,result:null,startedAt:Date.now()}));try{let b=await H(G.update,{});l(A=>({...A??{},updating:!1,result:b.ok?"ok":"fail",autoRestart:b.autoRestart===!0,output:b.output??b.error}))}catch(b){l(A=>({...A??{},updating:!1,result:"fail",output:b.message}))}},[I,F]=(0,x.useState)(!1),[D,X]=(0,x.useState)(!1),he=async()=>{if(Q){ue(t("modeFormPending"));return}let b=a?.tunnelConfig;if(b?.mode==="named"&&(!b.hostname||!b.tokenSet)){ne({hostname:b.hostname??"",token:"",err:t("namedNeedCfg")});return}i(null),d({phase:"starting",detail:"正在开启…",startedAt:Date.now()}),await P("wan",async()=>{try{let A=await H(G.tunnelStart,{disclaimer:!0});n(A),d(A.tunnelState??null)}catch(A){i(A.message),d(null)}})},ce=()=>{if(Q){ue(t("modeFormPending"));return}let b=a?.tunnelConfig;if(b?.mode==="named"&&(!b.hostname||!b.tokenSet)){ne({hostname:b.hostname??"",token:"",err:null});return}X(!1),F(!0)},ta=()=>{D&&(F(!1),he())},aa=()=>P("wan",async()=>{try{let b=await H(G.tunnelStop,{});n(b),d(b.tunnelState??null),b.stopWarning&&i(b.stopWarning)}catch(b){i(b.message)}}),[Q,ne]=(0,x.useState)(null),_r=b=>P("mode",async()=>{let A=a?.tunnelConfig?.mode==="named"?"named":"quick";if(b===A)return;if(b==="named"&&!(a?.tunnelConfig?.hostname&&a?.tunnelConfig?.tokenSet)){ne({hostname:a?.tunnelConfig?.hostname??"",token:"",err:null});return}let N=!!a?.tunnelUrl||["downloading","starting","registering"].includes(a?.tunnelState?.phase);try{let W=await H(G.tunnelSetConfig,{mode:b});n(W),ne(null),W.stopWarning&&i(W.stopWarning),ue(t(N?"configStopped":"modeSwitchHint"))}catch(W){i(W.message)}}),na=()=>P("saveNamed",async()=>{let b=!!a?.tunnelUrl||["downloading","starting","registering"].includes(a?.tunnelState?.phase);try{let A=await H(G.tunnelSetConfig,{mode:"named",hostname:Q?.hostname??"",token:Q?.token||void 0});n(A),ne(null),A.stopWarning&&i(A.stopWarning),b&&ue(t("configStopped"))}catch(A){ne(N=>({...N??{},err:A.message}))}}),[xt,Qe]=(0,x.useState)(!1),Sr=async()=>{Qe(!1),i(null),await P("reset",async()=>{try{let b=await H(G.pocketReset,{confirm:!0});n(b),en(b.mobileRightbarEnabled),tn(b.mobilePinchZoomEnabled),an(b.mobileFontSize),ne(null),ve(null),bn(!1),v({}),Array.isArray(b?.resetWarnings)&&b.resetWarnings.length>0?(i(b.resetWarnings.join("；")),ue(t("resetPartial"))):ue(t("resetDone"))}catch(b){i(b.message),ue(t("resetFailed"))}})},Cr=()=>P("refreshPin",async()=>{try{let b=await H(G.lanTokenRefresh,{});n(A=>A&&{...A,lanToken:b.lanToken}),v(A=>({...A,lan:!1}))}catch(b){i(b.message)}}),Ar=b=>P("lanAuth",async()=>{try{let A=await H(G.lanAuthSetEnabled,{on:b});n(N=>N&&{...N,lanAuthEnabled:A.lanAuthEnabled})}catch(A){i(A.message)}}),Lr=b=>P("prefs",async()=>{try{let N=(await H(G.mobileRightbarSetEnabled,{on:b})).mobileRightbarEnabled===!0;k({mobileRightbarEnabled:N}),en(N)}catch(A){i(A.message)}}),Mr=b=>P("prefs",async()=>{try{let N=(await H(G.mobilePinchZoomSetEnabled,{on:b})).mobilePinchZoomEnabled===!0;k({mobilePinchZoomEnabled:N}),tn(N)}catch(A){i(A.message)}}),Rr=b=>P("prefs",async()=>{try{let A=await H(G.mobileFontSetSize,{size:b}),N=Number(A.mobileFontSize)||0;k({mobileFontSize:N}),an(N)}catch(A){i(A.message)}}),[we,Je]=(0,x.useState)(null),nn=b=>Je(b),Or=()=>{let b=we;if(Je(null),b!==null)return P("lanToggle",async()=>{try{let A=await H(G.lanSetEnabled,{on:b});n(N=>N&&{...N,lanEnabled:A.lanEnabled})}catch(A){i(A.message)}})},Pr=b=>P("lanAddr",async()=>{try{n(await H(G.lanSetOverride,{ip:b}))}catch(A){i(A.message)}}),[_e,ve]=(0,x.useState)(null),on=b=>P("savePin",async()=>{if(String(_e?.value??"").length<8){ve(A=>({...A??{},err:t("pinInvalid")}));return}try{let A=await H(G.pinSetCustom,{which:b,value:_e?.value??""});n(N=>N&&{...N,accessToken:b==="public"?A.pin:N.accessToken,lanToken:b==="lan"?A.pin:N.lanToken,publicPinCustom:b==="public"?!0:N.publicPinCustom,lanPinCustom:b==="lan"?!0:N.lanPinCustom}),ve(null),A&&A.persisted===!1&&ue(t("pinSaveMemoryOnly"))}catch(A){ve(N=>({...N??{},err:A.message}))}}),rn=a?.lanUrl,ie=a?.tunnelUrl,Se=a?.origin==="public",oa=r?.phase??"idle",sn=["downloading","starting","registering"].includes(oa),Nr=r?.detail??"",ia=r?.startedAt??null,pe=a?.tunnelConfig??{mode:"quick",hostname:"",tokenSet:!1},oe=pe.mode==="named",ra=!!(oe&&pe.hostname&&pe.tokenSet),Ir=()=>ne({hostname:pe.hostname??"",token:"",err:null}),Hr=!!(ie&&(oe?ie!==`https://${pe.hostname}`:!(b=>/^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/i.test(String(b??"")))(ie))),et=b=>{let A=String(b??""),N=A.indexOf(" | ");return N<0?A:(t("ok")===Ja.ok?A.slice(0,N):A.slice(N+3)).trim()},[ln,dn]=(0,x.useState)(null),sa=(0,x.useRef)(null),ue=b=>{dn(b),clearTimeout(sa.current),sa.current=setTimeout(()=>dn(null),2600)};(0,x.useEffect)(()=>()=>clearTimeout(sa.current),[]);let la=(0,x.useRef)(null),cn=I||we!==null||xt;(0,x.useEffect)(()=>{if(!cn)return;la.current=document.activeElement;let b=A=>{if(A.key==="Escape"){if(A.preventDefault(),A.stopPropagation(),I){F(!1);return}if(we!==null){Je(null);return}xt&&Qe(!1)}};return window.addEventListener("keydown",b),()=>{window.removeEventListener("keydown",b);let A=la.current;la.current=null,A&&typeof A.focus=="function"&&A.isConnected&&A.focus()}},[cn,I,we,xt]);let tt=(b,A,N,W=null)=>(0,x.createElement)("button",{role:"switch",type:"button","aria-checked":!!b,disabled:N===!0,"aria-label":W??void 0,className:"dshp-switch",onClick:N===!0?void 0:A},(0,x.createElement)("span",{className:"dshp-switch-thumb"})),V=(b,...A)=>{let{variant:N="ghost",mini:W=!1,icon:j=null,children:le,...Ce}=b??{},pa=A.length>0?A:le;return(0,x.createElement)("button",{type:"button",...Ce,className:`dshp-btn is-${N}${W?" is-mini":""}`},j?(0,x.createElement)(j,{size:W?12:14}):null,pa)},pn=({on:b,children:A})=>(0,x.createElement)("span",{className:`dshp-chip${b?" is-on":""}`},(0,x.createElement)("span",{className:"dshp-chip-dot"}),A),yt=({icon:b,title:A,sub:N,right:W,children:j,danger:le=!1,key:Ce})=>(0,x.createElement)("section",{className:`dshp-card${le?" is-danger":""}`,"data-dshp-section":Ce??""},(0,x.createElement)("div",{className:"dshp-card-head"},b?(0,x.createElement)("span",{className:"dshp-card-icon"},(0,x.createElement)(b,{size:16})):null,(0,x.createElement)("div",{className:"dshp-card-text"},(0,x.createElement)("div",{className:"dshp-card-title"},A),N?(0,x.createElement)("div",{className:"dshp-card-sub"},N):null),W??null),j?(0,x.createElement)("div",{className:"dshp-card-body"},j):null),xe=({label:b,desc:A,control:N,extra:W,stack:j=!1})=>(0,x.createElement)("div",{className:`dshp-row${j?" is-stack":""}`},(0,x.createElement)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,rowGap:8,flexWrap:"wrap",minWidth:0,width:"100%"}},(0,x.createElement)("div",{style:{minWidth:0}},(0,x.createElement)("div",{className:"dshp-row-label"},b),A?(0,x.createElement)("div",{className:"dshp-row-desc"},A):null),N??null),W??null),me=({kind:b="info",icon:A=null,children:N,title:W=null,extra:j=null})=>(0,x.createElement)("div",{className:`dshp-alert is-${b}`},A?(0,x.createElement)("span",{className:"dshp-alert-icon"},(0,x.createElement)(A,{size:14})):null,(0,x.createElement)("div",{className:"dshp-alert-body"},W?(0,x.createElement)("div",{className:"dshp-alert-title"},W):null,N,j??null)),da=({src:b,url:A,hint:N})=>(0,x.createElement)("div",{className:"dshp-qr"},(0,x.createElement)("div",{className:"dshp-qr-frame"},b?(0,x.createElement)("img",{src:b,alt:"QR"}):null),(0,x.createElement)("div",{className:"dshp-qr-main"},(0,x.createElement)("div",{className:"dshp-url"},A),N?(0,x.createElement)("div",{className:"dshp-qr-hint"},N):null,(0,x.createElement)("div",{className:"dshp-qr-actions"},V({variant:"ghost",mini:!0,icon:Z.copy,onClick:async()=>ue(await Bd(A)?t("copied"):t("copyFailed"))},t("copyLink"))))),hn=(b,A,N)=>(0,x.createElement)("div",{className:"dshp-pinbox"},(0,x.createElement)("span",{className:"dshp-pin-value","data-dshp-pin":b},T[b]?A:"••••••••"),V({variant:"ghost",mini:!0,onClick:()=>v(W=>({...W,[b]:!W[b]}))},T[b]?t("pinHide"):t("pinShow")),...N??[]),un=b=>(0,x.createElement)("div",{className:"dshp-adv"},(0,x.createElement)("div",{className:"dshp-custom"},(0,x.createElement)("span",null,t("customizing")),(0,x.createElement)("input",{className:"dshp-input is-mono",style:{width:150,textAlign:"center"},type:"password",minLength:8,maxLength:64,name:"dsh-pocket-pin",autoComplete:"new-password",spellCheck:!1,value:_e?.value??"",autoFocus:!0,onChange:A=>{let N=A.target.value,W=N.replace(/[^a-zA-Z0-9]/g,"");ve(j=>({...j,value:W,err:W.length===N.length?null:t("pinCharsFiltered")}))},onKeyDown:A=>{A.key==="Enter"&&on(b),A.key==="Escape"&&ve(null)}}),V({variant:"primary",mini:!0,onClick:()=>on(b),disabled:g.savePin===!0},t("save")),V({variant:"ghost",mini:!0,onClick:()=>ve(null),disabled:g.savePin===!0},t("cancel"))),_e?.err?(0,x.createElement)("div",{className:"dshp-err-text"},et(_e.err)):null),mn=b=>V({variant:"ghost",mini:!0,onClick:()=>ve({which:b,value:"",err:null})},t("customize")),ca=({title:b,tone:A="warn",children:N,actions:W,onClose:j})=>(0,x.createElement)("div",{className:"dshp-modal-backdrop",onClick:le=>{le.target===le.currentTarget&&j?.()}},(0,x.createElement)("div",{className:"dshp-modal",role:"dialog","aria-modal":"true","aria-label":b},(0,x.createElement)("div",{className:`dshp-modal-title is-${A}`},b),N,(0,x.createElement)("div",{className:"dshp-modal-actions"},W))),[fn,bn]=(0,x.useState)(!1),Fr=sn?me({kind:"info",icon:Z.info,children:oa==="downloading"?re(t,"downloading",{s:O(ia)}):re(t,"connecting",{s:O(ia),suffix:O(ia)>30?t("slowHint"):""})}):oa==="error"?me({kind:"error",icon:Z.warn,children:re(t,"error",{detail:et(Nr)||t("unknownError")})}):!ie&&!Q&&(ra||!oe)?me({kind:"info",icon:Z.info,children:t(oe?"wanOffHint":"quickOffHint"),extra:(0,x.createElement)("div",{style:{marginTop:8}},V({variant:"primary",onClick:ce,disabled:g.wan===!0||g.saveNamed===!0||g.mode===!0},t("enable")))}):null,zr=oe&&ra&&!Q?(0,x.createElement)("div",{className:"dshp-panel"},(0,x.createElement)("div",{style:{display:"flex",alignItems:"flex-start",gap:10}},(0,x.createElement)("div",{style:{flex:1,minWidth:0}},(0,x.createElement)("div",{className:"dshp-panel-title"},pe.hostname||"—"),(0,x.createElement)("div",{className:"dshp-hint",style:{marginTop:2}},pe.tokenSet?t("namedTokenSet"):t("namedTokenMissing"))),V({variant:"ghost",mini:!0,onClick:()=>ne({hostname:pe.hostname??"",token:"",err:null})},t("namedEdit"))),(0,x.createElement)("div",{className:"dshp-hint",style:{marginTop:8,lineHeight:1.65}},t("namedHow")),!pe.tokenSet||!pe.hostname?(0,x.createElement)("div",{className:"dshp-err-text"},t("namedNeedCfg")):null):null,qr=Q?(0,x.createElement)("div",{className:"dshp-form"},(0,x.createElement)("label",{className:"dshp-field"},t("namedHostnameLabel"),(0,x.createElement)("input",{className:"dshp-input",placeholder:"pocket.example.com",value:Q.hostname??"",autoFocus:!0,onChange:b=>ne(A=>({...A,hostname:b.target.value.trim(),err:null})),onKeyDown:b=>{b.key==="Enter"&&na(),b.key==="Escape"&&ne(null)}})),(0,x.createElement)("label",{className:"dshp-field"},t("namedTokenLabel"),(0,x.createElement)("input",{className:"dshp-input is-mono",type:"password",name:"dsh-pocket-tunnel-token",autoComplete:"off",spellCheck:!1,value:Q.token??"",onChange:b=>ne(A=>({...A,token:b.target.value.trim(),err:null})),onKeyDown:b=>{b.key==="Enter"&&na(),b.key==="Escape"&&ne(null)}})),(0,x.createElement)("div",{className:"dshp-inline"},V({variant:"primary",mini:!0,onClick:na,disabled:g.saveNamed===!0},t("save")),V({variant:"ghost",mini:!0,onClick:()=>ne(null),disabled:g.saveNamed===!0},t("cancel"))),(0,x.createElement)("div",{className:"dshp-hint"},t("namedHow")),(0,x.createElement)("div",{className:"dshp-warn-text"},t("namedSecurity")),Q.err?(0,x.createElement)("div",{className:"dshp-err-text"},et(Q.err)):null):null,gn=(b,A)=>V({variant:(oe?"named":"quick")===b?"primary":"ghost",mini:!0,onClick:()=>_r(b),disabled:g.mode===!0||g.saveNamed===!0||g.wan===!0||!!Q},A),Dr=xe({label:t("tunnelModeLabel"),desc:t("modeSwitchHint"),control:(0,x.createElement)("div",{className:"dshp-inline"},gn("quick",t("modeQuick")),gn("named",t("modeNamed")))}),Br=!oe&&!Q?(0,x.createElement)("div",{className:"dshp-panel"},(0,x.createElement)("div",{className:"dshp-hint",style:{marginTop:2,lineHeight:1.65}},t("quickHow")),(0,x.createElement)("div",{className:"dshp-warn-text"},t("quickSecurity"))):null,Wr=(0,x.createElement)("div",{className:"dshp-adv"},Dr,Hr?(0,x.createElement)("div",{className:"dshp-warn-text"},t("namedTakeEffect")):null,Br,oe&&!ra&&!Q?me({kind:"info",icon:Z.info,children:t("publicSetupHint"),extra:(0,x.createElement)("div",{style:{marginTop:8}},V({variant:"primary",onClick:Ir},t("publicConfigure")))}):null,oe?zr:null,oe||Q?qr:null),Vr=a?.accessToken?xe({label:t("pinLabel"),stack:!0,extra:_e?.which==="public"?un("public"):(0,x.createElement)("div",null,hn("public",a.accessToken,[mn("public")]),(0,x.createElement)("div",{className:"dshp-warn-text"},t(oe?"namedSecurity":"quickSecurity")))}):null,jr=(0,x.createElement)("div",null,ie?da({src:a.tunnelQr,url:ie,hint:t(oe?"namedRunningHint":"quickRunningHint")}):null,xe({label:t("publicConfig"),stack:!0,extra:Wr}),Vr);return(0,x.createElement)("div",{className:"dshp-page","data-dshp-ui":"v3"},(0,x.createElement)("header",{className:"dshp-head"},(0,x.createElement)("span",{className:"dshp-badge"},(0,x.createElement)(Z.settings,{size:19})),(0,x.createElement)("div",{className:"dshp-head-main"},(0,x.createElement)("div",{className:"dshp-title"},t("section")),(0,x.createElement)("div",{className:"dshp-sub"},t("subtitle")))),(0,x.createElement)("div",{className:"dshp-chips"},a?[pn({on:a.lanEnabled!==!1,children:`${t("lanAccess")} · ${a.lanEnabled!==!1?t("statusOn"):t("statusOff")}`}),pn({on:!!ie,children:`${t("wanAccess")} · ${t(ie?"statusConnected":"statusOff")}`})]:(0,x.createElement)("span",{className:"dshp-hint",style:{marginTop:0}},t("loadingStatus"))),o?me({kind:"error",icon:Z.warn,children:et(o),extra:(0,x.createElement)("div",{className:"dshp-inline",style:{marginTop:8}},V({variant:"ghost",mini:!0,onClick:()=>i(null)},t("ok")))}):null,u?me({kind:"warn",icon:Z.warn,children:t("offlineHint")}):null,!m&&p?me({kind:"info",icon:Z.refresh,title:t("restarted"),children:(0,x.createElement)("div",{className:"dshp-hint",style:{wordBreak:"break-all",marginTop:2}},re(t,"bgHint",{cmd:a?.killHint??`lsof -ti :${a?.dshPort??3080} | xargs kill -9`})),extra:(0,x.createElement)("div",{className:"dshp-inline",style:{marginTop:8}},M?V({variant:"ghost",mini:!0,icon:Z.refresh,onClick:()=>{C(!1),U()}},t("reloadNow")):null,M?(0,x.createElement)("span",{className:"dshp-hint",style:{marginTop:0}},t("reloadFailed")):null,V({variant:"quiet",mini:!0,onClick:()=>h(!1)},t("ok")))}):null,!m&&!Se&&s?me({kind:"warn",icon:Z.download,title:s.updated?re(t,"updatedRestart",{ver:s.current}):s.result==="ok"?s.autoRestart?re(t,"updateAutoRestarting",{ver:s.latest}):re(t,"updatedOk",{ver:s.latest}):s.result==="fail"?t("updateFailedTitle"):re(t,"updateAvailable",{ver:s.latest}),children:(0,x.createElement)("div",{className:"dshp-hint",style:{marginTop:2}},s.updating?re(t,"updatingDetail",{s:O(s.startedAt)}):s.restarting?re(t,"restartingDetail",{s:O(s.startedAt)}):s.result==="ok"?s.autoRestart?t("updatedAutoDetail"):t("updatedRestartDetail"):s.result==="fail"?re(t,"updateFailed",{err:et(s.output)||t("unknownError")}):re(t,"versionRange",{cur:s.current,latest:s.latest})),extra:(0,x.createElement)("div",{className:"dshp-inline",style:{marginTop:8}},s.result!=="ok"?V({variant:"primary",mini:!0,icon:Z.download,onClick:ae,disabled:s.updating},s.updating?t("updating"):re(t,"updateTo",{ver:s.latest})):s.autoRestart?V({variant:"ghost",mini:!0,disabled:!0},t("restartingNow")):V({variant:"primary",mini:!0,icon:Z.refresh,onClick:$,disabled:s.restarting},s.restarting?t("restarting"):t("restartNow")),!s.updating&&!s.restarting?V({variant:"ghost",mini:!0,onClick:()=>l(null)},t("later")):null)}):null,yt({key:"lan",icon:Z.lan,title:t("lanAccess"),sub:t("lanHint"),right:tt(a?.lanEnabled!==!1,()=>nn(a?.lanEnabled===!1),!a||g.lanToggle===!0||Se,t("lanAccess")),children:Se?(0,x.createElement)("div",{className:"dshp-hint"},t("lanLocalOnly")):a?a.lanEnabled===!1?me({kind:"info",icon:Z.info,children:t("lanDisabledHint"),extra:(0,x.createElement)("div",{style:{marginTop:8}},V({variant:"primary",onClick:()=>nn(!0),disabled:g.lanToggle===!0},t("lanToggleTitleOn")))}):rn?(0,x.createElement)("div",null,da({src:a.lanQr,url:rn,hint:null}),xe({label:t("lanPin"),desc:a?.lanAuthEnabled===!1?t("lanPinOff"):null,control:tt(a?.lanAuthEnabled!==!1,()=>Ar(a?.lanAuthEnabled===!1),g.lanAuth===!0,t("lanPin"))}),a?.lanAuthEnabled===!1?null:_e?.which==="lan"?un("lan"):a.lanToken?(0,x.createElement)("div",null,hn("lan",a.lanToken,[V({variant:"ghost",mini:!0,icon:Z.refresh,onClick:Cr,disabled:g.refreshPin===!0},t("refresh")),mn("lan")]),a.lanPinCustom?(0,x.createElement)("div",{className:"dshp-warn-text"},t("pinCustomHint")):null):(0,x.createElement)("div",{className:"dshp-hint"},t(Se?"lanPinRemoteHint":"lanPinUnavailable")),xe({label:t("advAddress"),control:V({variant:"ghost",mini:!0,onClick:()=>bn(b=>!b)},(a.lanIpOverride||t("lanAddressAuto"))+(fn?" ‹":" ›")),extra:fn?(0,x.createElement)("div",{className:"dshp-adv"},(0,x.createElement)("label",{className:"dshp-field"},t("lanAddress"),(0,x.createElement)("select",{className:"dshp-select",value:a.lanIpOverride||"",disabled:g.lanAddr===!0,onChange:b=>Pr(b.target.value)},(0,x.createElement)("option",{value:""},t("lanAddressAuto")),(a.lanCandidates||[]).map(b=>(0,x.createElement)("option",{key:b,value:b},b))))):null})):(0,x.createElement)("div",{className:"dshp-hint"},t("lanStarting")):(0,x.createElement)("div",{className:"dshp-loading"},t("loadingStatus"))}),yt({key:"wan",icon:Z.wan,title:t("wanAccess"),sub:t(oe?"namedWanHint":"quickWanHint"),right:tt(!!ie,()=>ie?aa():ce(),sn||g.wan===!0||g.saveNamed===!0||g.mode===!0||!a||Se||!ie&&!!Q,t("wanAccess")),children:Se?(0,x.createElement)("div",null,ie?da({src:a?.tunnelQr,url:ie,hint:t(oe?"namedRunningHint":"quickRunningHint")}):null,(0,x.createElement)("div",{className:"dshp-hint"},t("wanLocalOnly"))):a?(0,x.createElement)("div",null,Fr,jr):(0,x.createElement)("div",{className:"dshp-loading"},t("loadingStatus"))}),yt({key:"prefs",icon:Z.sliders,title:t("prefsTitle"),sub:t("prefsHint"),children:a?(0,x.createElement)("div",null,xe({label:t("mobileRightbar"),desc:t("mobileRightbarHint"),control:tt(a.mobileRightbarEnabled!==!1,()=>Lr(a.mobileRightbarEnabled===!1),g.prefs===!0,t("mobileRightbar"))}),xe({label:t("mobilePinchZoom"),desc:t("mobilePinchZoomHint"),control:tt(a.mobilePinchZoomEnabled===!0,()=>Mr(a.mobilePinchZoomEnabled!==!0),g.prefs===!0,t("mobilePinchZoom"))}),xe({label:t("mobileFontSize"),desc:t("mobileFontSizeHint"),control:(0,x.createElement)("select",{className:"dshp-select",value:String(Number(a.mobileFontSize)||0),disabled:g.prefs===!0,onChange:b=>Rr(Number(b.target.value))},Dd.map(b=>(0,x.createElement)("option",{key:b,value:String(b)},b===0?t("mobileFontFollow"):`${b} px`)))})):(0,x.createElement)("div",{className:"dshp-loading"},t("loadingStatus"))}),yt({key:"reset",icon:Z.trash,title:t("resetFactory"),sub:t("resetIntro"),danger:!0,right:Se?(0,x.createElement)("div",{className:"dshp-hint"},t("resetLocalOnly")):V({variant:"danger",mini:!0,onClick:()=>Qe(!0),disabled:g.reset===!0},t("resetGo"))}),(0,x.createElement)("footer",{className:"dshp-footer"},(0,x.createElement)("span",null,t("developer")),(0,x.createElement)("span",null,"·"),(0,x.createElement)("a",{href:"https://github.com/daha1216/dsh-pocket",target:"_blank",rel:"noreferrer",title:t("starAsk")},t("starCta")),(0,x.createElement)("span",null,"·"),(0,x.createElement)("a",{href:"https://github.com/daha1216/dsh-pocket/issues",target:"_blank",rel:"noreferrer"},t("feedback"))),xt?ca({title:t("resetTitle"),tone:"danger",onClose:()=>Qe(!1),children:(0,x.createElement)("div",{className:"dshp-modal-body"},t("resetBody")),actions:(0,x.createElement)("div",{className:"dshp-inline"},V({variant:"ghost",mini:!0,autoFocus:!0,onClick:()=>Qe(!1)},t("cancel")),V({variant:"danger",mini:!0,onClick:Sr,disabled:g.reset===!0},t("resetConfirm")))}):null,we!==null?ca({title:t(we?"lanToggleTitleOn":"lanToggleTitleOff"),tone:we?"brand":"warn",onClose:()=>Je(null),children:(0,x.createElement)("div",{className:"dshp-modal-body"},t(we?"lanToggleBodyOn":"lanToggleBodyOff")),actions:(0,x.createElement)("div",{className:"dshp-inline"},V({variant:"ghost",mini:!0,autoFocus:!0,onClick:()=>Je(null)},t("cancel")),V({variant:"primary",mini:!0,onClick:Or},t("confirm")))}):null,I?ca({title:t("disclaimerTitle"),tone:"warn",onClose:()=>F(!1),children:(0,x.createElement)("div",null,(0,x.createElement)("div",{className:"dshp-modal-body"},t("disclaimerBody")),(0,x.createElement)("label",{className:"dshp-check"},(0,x.createElement)("input",{type:"checkbox",checked:D,onChange:b=>X(b.target.checked)}),t("disclaimerAgree")),D?null:(0,x.createElement)("div",{className:"dshp-err-text",style:{marginTop:8}},t("disclaimerHint"))),actions:(0,x.createElement)("div",{className:"dshp-inline"},V({variant:"ghost",mini:!0,autoFocus:!0,onClick:()=>F(!1)},t("cancel")),V({variant:"primary",mini:!0,disabled:!D,onClick:ta},t("disclaimerAgree")))}):null,ln?(0,x.createElement)("div",{className:"dshp-toast",role:"status","aria-live":"polite"},ln):null)}function Vd(e){if(e?.connection)try{Object.defineProperty(e.connection,"isLoopback",{value:!0,writable:!0,configurable:!0})}catch{try{e.connection.isLoopback=!0}catch{}}let t=e.locale.bind(wt);e.effect(()=>e.locale.register(wt,{zh:Ja,en:yr}),"dsh-pocket: pocket locale dictionaries"),Er(e);let a=(n,o,i)=>e.connection.rpc.call(Ae,n,o,i);e.slots.inject("settings.section",()=>e.slots.register({name:"settings.section",id:"pocket",order:1,label:()=>t("section"),inject:()=>({rpcCall:a,t})},Wd))}

    return module.exports;
  }
});
