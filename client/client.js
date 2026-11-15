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
var ns=Object.create;var yt=Object.defineProperty;var os=Object.getOwnPropertyDescriptor;var is=Object.getOwnPropertyNames;var rs=Object.getPrototypeOf,ss=Object.prototype.hasOwnProperty;var ls=(e,t)=>{for(var a in t)yt(e,a,{get:t[a],enumerable:!0})},gn=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of is(t))!ss.call(e,o)&&o!==a&&yt(e,o,{get:()=>t[o],enumerable:!(n=os(t,o))||n.enumerable});return e};var la=(e,t,a)=>(a=e!=null?ns(rs(e)):{},gn(t||!e||!e.__esModule?yt(a,"default",{value:e,enumerable:!0}):a,e)),ds=e=>gn(yt({},"__esModule",{value:!0}),e);var sc={};ls(sc,{apply:()=>rc,inject:()=>ec,name:()=>Jd,redactStatus:()=>xn});module.exports=ds(sc);var v=require("react"),Qd=la(require("@deepseek-ai/dsh-client-ui-primitives"),1);var Ae="/dsh-pocket",et="data-dsh-pocket-mobile-rightbar",tt="dsh-pocket:mobile-rightbar",De="data-dsh-pocket-pinch-zoom",at="dsh-pocket:mobile-pinch-zoom",Le="data-dsh-pocket-mobile-font",nt="dsh-pocket:mobile-font-size",Me="--dsh-pocket-mobile-font-size";var U=Object.freeze({status:"pocket.status",tunnelStart:"tunnel.start",tunnelStop:"tunnel.stop",tunnelSetConfig:"tunnel.setConfig",version:"pocket.version",update:"pocket.update",restart:"pocket.restart",lanTokenRefresh:"token.lanRefresh",lanAuthSetEnabled:"lanAuth.setEnabled",lanSetOverride:"lan.setOverride",lanSetEnabled:"lan.setEnabled",mobileRightbarSetEnabled:"mobile.rightbar.setEnabled",mobilePinchZoomSetEnabled:"mobile.pinchZoom.setEnabled",mobileFontSetSize:"mobile.font.setSize",pinSetCustom:"pin.setCustom",pocketReset:"pocket.reset",fileRead:"pocket.fileRead"});function da(e,t){let a=String(e).replace(/^[vV]/,"").split("."),n=String(t).replace(/^[vV]/,"").split(".");for(let p=0;p<3;p++){let s=parseInt(a[p],10)||0,d=parseInt(n[p],10)||0;if(s!==d)return s-d}let o=String(e).replace(/^[vV]/,"").match(/-.*$/)?.[0]??"",i=String(t).replace(/^[vV]/,"").match(/-.*$/)?.[0]??"";if(!o&&!i)return 0;if(!o)return 1;if(!i)return-1;let r=o.slice(1).split("."),c=i.slice(1).split("."),h=Math.max(r.length,c.length);for(let p=0;p<h;p++){let s=r[p]??"",d=c[p]??"";if(s===d)continue;let u=/^\d+$/.test(s),f=/^\d+$/.test(d);return u&&f?Number(s)-Number(d):u?-1:f?1:s<d?-1:1}return 0}function wn(e){return String(e??"").trim().toLowerCase().replace(/^git\+/,"").replace(/\/+$/,"").replace(/\.git$/,"")}function vn(e,t){let a=wn(e);return a!==""&&a===wn(t)}function xn(e){return{proxyRunning:e?.proxyRunning===!0,proxyPort:e?.proxyPort??null,lanUrl:e?.lanUrl??null,lanQr:e?.lanQr??null,lanCandidates:Array.isArray(e?.lanCandidates)?e.lanCandidates:[],lanIpOverride:e?.lanIpOverride??"",tunnelRunning:e?.tunnelRunning===!0,tunnelUrl:e?.tunnelUrl??null,tunnelQr:e?.tunnelQr??null,tunnelState:e?.tunnelState??{phase:"idle"},tunnelConfig:e?.tunnelConfig??{mode:"quick",hostname:"",tokenSet:!1},dshPort:e?.dshPort??null}}var Et=require("react");var cs=la(require("@deepseek-ai/dsh-client-ui-primitives"),1),ps=()=>null,ca=e=>{let t=cs;for(let a of e){let n=t[a];if(n!==void 0)return n}return ps},yn=ca(["IconPaperclipOutlineRegular","IconPaperclipOutline16"]),kn=ca(["IconPanelLeftOutlineRegular","IconPanelLeftOutline16"]),En=ca(["IconFolderOpenOutlineRegular","IconFolderOpenOutline16"]);function pa(){return document.querySelector("[data-shell-overlay]")?.parentElement??null}var _n=null;function z(){let e=_n;if(e!==null&&e.isConnected&&e.getAttribute("data-mobile-nav")==="frame")return e;let a=document.querySelector('[data-mobile-nav="frame"]')??pa();return _n=a,a}var hs="[data-sidebar-right-expand]",us="[data-sidebar-right-toggle]";function kt(e=document,t=z()){let a=e.querySelector(us),n=e.querySelector(hs),o=typeof n?.click=="function"?n:a;return typeof o?.click=="function"?(o.click(),!0):(t===null||(t.removeAttribute("data-aionui-preview-open"),t.setAttribute("data-aionui-explorer-open","")),!1)}function Tn({toggleSidebar:e,t}){let a=()=>{kt()},[n,o]=(0,Et.useState)(!1);return(0,Et.useEffect)(()=>{let i=()=>{let p=z();return p!==null&&!p.hasAttribute("data-sidebar-collapsed")};o(i());let r=0,c=()=>{r===0&&(r=requestAnimationFrame(()=>{r=0,o(i())}))},h=new MutationObserver(p=>{for(let s of p){if(s.type==="attributes"){if(s.attributeName==="data-sidebar-collapsed"){c();return}continue}let d=[...s.addedNodes,...s.removedNodes];if(d.length===0||!d.every(u=>u.nodeType===Node.TEXT_NODE)){c();return}}});return h.observe(document.documentElement,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-sidebar-collapsed"]}),()=>{r!==0&&cancelAnimationFrame(r),h.disconnect()}},[]),React.createElement(React.Fragment,null,React.createElement("button",{type:"button","data-mobile-nav":"toggle","aria-label":t(n?"close":"open"),"aria-expanded":n,title:t(n?"close":"open"),onClick:()=>e()},React.createElement(kn,{size:16})),React.createElement("button",{type:"button","data-mobile-nav":"files","aria-label":t("files"),title:t("files"),onClick:a},React.createElement(En,{size:16})))}function Sn({useInput:e,useSession:t,t:a}){let n=e(r=>r.phase!=="plain"),o=t(r=>r.subagent!==null),i=n||o;return React.createElement("button",{type:"button","data-mobile-nav":"file-upload","aria-label":a("fileUpload"),title:a("fileUpload"),disabled:i},React.createElement(yn,{size:16}))}var Cn=`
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
`;var An=`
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
    grid-template-columns: minmax(0, 1fr) 0 0 !important;
    padding-top: env(safe-area-inset-top, 0px) !important;
    padding-bottom: env(safe-area-inset-bottom, 0px) !important;
  }
  html [data-mobile-nav="frame"] > :has([data-conversation-region]) {
    grid-column: 1 !important;
    grid-row: 1 !important;
  }
  html [data-mobile-nav="frame"] [class*="_centerCol"] {
    grid-column: 1 !important;
    grid-row: 1 !important;
  }
  html [data-mobile-nav="frame"] > [data-sidebar-mask] {
    display: none !important;
  }
  [data-mobile-nav="frame"] > [class*="_sidebarCol"] {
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
  body[data-dsh-bg] [data-mobile-nav="frame"] > [class*="_sidebarCol"] {
    background: var(--dsw-static-neutral-bluish-50, #f9fafb);
  }
  body[data-ds-dark-theme][data-dsh-bg] [data-mobile-nav="frame"] > [class*="_sidebarCol"] {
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
    [data-mobile-nav="frame"] > [class*="_sidebarCol"] {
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
    html [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [data-conversation-tabs][role="tablist"] > button[role="tab"] {
      margin-left: 0 !important;
      margin-right: 0 !important;
    }
    html [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [data-conversation-tabs][role="tablist"] {
      gap: 6px !important;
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
    flex: 1 1 auto !important;
    min-width: 0 !important;
    width: auto !important;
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
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]):has([class*="viewsMoreAnchor"]) [class*="ZKlsPq_root"]:not([class*="_switcherRoot"]) {
    left: auto !important;
    right: 34px !important;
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
`;var Ln=`@media (max-width: 1023px) and (pointer: coarse) {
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
`;var Mn=`@media (max-width: 1023px) and (pointer: coarse) {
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
  [data-mobile-nav="frame"] > [class*="_sidebarCol"] [role="tree"] {
    content-visibility: auto;
    contain-intrinsic-size: auto 600px;
  }
  [data-mobile-nav="frame"] > [class*="_sidebarCol"],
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
  [data-mobile-nav="frame"] > [class*="_sidebarCol"] [role="dialog"],
  [data-mobile-nav="frame"] > [class*="_sidebarCol"] input,
  [data-mobile-nav="frame"] > [class*="_sidebarCol"] textarea,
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
  [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="viewsMoreAnchor"] {
    flex: 0 0 auto !important;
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
`;var Rn=[Cn,An,Ln,Mn].join(`
`);var Re="(max-width: 1023px) and (pointer: coarse)",On="(min-width: 1024px)",_t="(pointer: coarse)",Pn="(min-width: 1024px) and (pointer: coarse)";function F(e,t,a,n=Re){e.effect(()=>{let o=window.matchMedia(n),i,r=()=>{i?.(),i=o.matches?a(o):void 0};return r(),o.addEventListener("change",r),()=>{o.removeEventListener("change",r),i?.()}},t)}function Be(e,t){if(t!==null)try{if(t("(font: -apple-system-body) and (-webkit-touch-callout: none)"))return!0}catch{}let a=e.userAgent;return/iP(hone|ad|od)/.test(a)?!0:/Macintosh/.test(a)&&e.maxTouchPoints>1}var ha="--mobile-nav-header-h",ms='[data-mobile-nav="frame"] [data-phase] header',ot=null,We=null;function In(e){if(typeof document>"u")return;let t=document.documentElement;t.style.getPropertyValue(ha)!==e&&t.style.setProperty(ha,e)}function Hn(){let e=z(),t=ot;return t===null||e===null||!(t instanceof HTMLElement)?"0px":`${Math.round(Math.max(0,t.getBoundingClientRect().bottom-e.getBoundingClientRect().top))}px`}function Nn(){In(Hn())}function fs(){let e=ot;In(e instanceof HTMLElement&&e.offsetHeight===0?"0px":Hn())}function bs(){if(typeof document>"u")return;let e=document.querySelector(ms);if(e===ot){e!==null&&typeof ResizeObserver>"u"&&Nn();return}We?.disconnect(),ot=e,e!==null&&typeof ResizeObserver<"u"&&(We=We??new ResizeObserver(()=>{Nn()}),We.observe(e)),fs()}function Fn(){return{name:"header-metrics",scopes:["*"],ensure:()=>{bs()},dispose:()=>{We?.disconnect(),We=null,ot=null,typeof document<"u"&&document.documentElement.style.removeProperty(ha)}}}var ua="characterData";function zn(e){return e.type==="attributes"?e.attributeName===null?"*":e.attributeName:e.type==="characterData"?ua:"*"}function qn(e){let t=e.onError??((w,y,k)=>{console.error(`[dsh-web-mobile] reconciler task ${w}${k==="dispose"?" dispose":""} failed`,y)}),a=new Set,n=null,o=new Set,i=!1,r=null,c=w=>{try{w.ensure()}catch(y){t(w.name,y,"ensure")}},h=w=>{try{w.dispose()}catch(y){t(w.name,y,"dispose")}},p=()=>{if(r!==null&&(r(),r=null),n===null){o.clear(),i=!1;return}let w=o,y=i;if(o=new Set,i=!1,y)for(let k of n)c(k);else if(w.size>0)for(let k of n){let x=k.scopes;(x===void 0||x.some(C=>w.has(C)))&&c(k)}},s=()=>{r===null&&(r=e.requestFrame(()=>{r=null,p()}))};return{get size(){return a.size},register:w=>(a.add(w),n!==null&&(n.add(w),c(w)),()=>{a.delete(w),n!==null&&n.delete(w)&&h(w)}),activate:()=>{n===null&&(n=new Set(a),i=!0,p())},deactivate:()=>{if(r!==null&&(r(),r=null),o.clear(),i=!1,n!==null){let w=n;n=null;for(let y of w)h(y)}},note:w=>{for(let y of w)o.add(y);s()},flush:p}}var $="pocketMobileNav",Dn={open:"打开目录",close:"收起目录",backdrop:"点击关闭目录",back:"返回",backToConversation:"返回会话",sessionLog:"导出会话日志",downloadMenu:"下载",downloads:"下载记录",quickSettings:"设置",files:"文件浏览",fileUpload:"添加文件",fileUploadImage:"上传图片",fileUploadAttachment:"上传附件",previewFullscreen:"全屏预览",previewExitFullscreen:"退出全屏",questionExpand:"展开回答",questionCollapse:"收起回答",deleteSession:"删除会话",deleteConfirmTitle:"删除会话？",deleteConfirmDesc:"将删除「{title}」的完整会话记录，此操作不可恢复。",deleteConfirmYes:"删除",deleteConfirmNo:"取消",deletePending:"正在删除…",deleteErrorBusy:"该会话正在运行且无法停止，请稍后重试。",deleteErrorNotFound:"会话不存在或已被删除。",deleteErrorResolve:"无法确定要删除的会话，请重试。",deleteErrorGeneric:"删除失败：{message}"},Bn={open:"Open directory",close:"Close directory",backdrop:"Click to close directory",back:"Back",backToConversation:"Back to conversation",sessionLog:"Session log",downloadMenu:"Downloads",downloads:"Downloads history",quickSettings:"Settings",files:"Files",fileUpload:"Add files",fileUploadImage:"Upload image",fileUploadAttachment:"Upload attachment",previewFullscreen:"Fullscreen preview",previewExitFullscreen:"Exit fullscreen",questionExpand:"Expand answer",questionCollapse:"Collapse answer",deleteSession:"Delete session",deleteConfirmTitle:"Delete session?",deleteConfirmDesc:"The complete log of “{title}” will be permanently removed. This cannot be undone.",deleteConfirmYes:"Delete",deleteConfirmNo:"Cancel",deletePending:"Deleting…",deleteErrorBusy:"This session is running and could not be stopped. Try again later.",deleteErrorNotFound:"The session does not exist or was already deleted.",deleteErrorResolve:"Could not identify the session to delete. Please try again.",deleteErrorGeneric:"Delete failed: {message}"};function Wn(e){F(e,"dsh-web-mobile: aionui explorer close marker",()=>{let t=a=>{let n=a.target;n===null||!n.closest(".aionui-collapse-chevron")||z()?.removeAttribute("data-aionui-explorer-open")};return document.addEventListener("click",t,!0),()=>document.removeEventListener("click",t,!0)}),F(e,"dsh-web-mobile: preview sheet open marker",()=>{let t=()=>{z()?.removeAttribute("data-aionui-preview-open"),z()?.removeAttribute("data-mobile-preview-full")},a="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",n="5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",o=null,i=!1,r=["platform","userAgent","appVersion"],c=new Map,h=()=>{if(o!==null&&(window.clearTimeout(o),o=null),!!i){i=!1;for(let u of r){let f=c.get(u)??null;f===null?delete navigator[u]:Object.defineProperty(navigator,u,f)}c.clear()}},p=()=>{if(!i){for(let u of r)c.set(u,Object.getOwnPropertyDescriptor(navigator,u)??null);Object.defineProperty(navigator,"platform",{value:"Win32",configurable:!0}),Object.defineProperty(navigator,"userAgent",{value:a,configurable:!0}),Object.defineProperty(navigator,"appVersion",{value:n,configurable:!0}),i=!0}o!==null&&window.clearTimeout(o),o=window.setTimeout(h,1e3)},s=u=>{let f=u.target;if(f===null)return;let w=f.closest('[data-aionui-explorer-col] [class*="_treeRow"]');w!==null&&w.querySelector('[class*="_treeArrow"]:not([class*="_treeArrowEmpty"])')===null&&(p(),z()?.setAttribute("data-aionui-preview-open",""))},d=u=>{let f=u.target;f!==null&&f.closest('[data-aionui-preview-col] [class*="_panelCollapse"]')!==null&&t()};return document.addEventListener("click",s,!0),document.addEventListener("click",d,!0),()=>{h(),document.removeEventListener("click",s,!0),document.removeEventListener("click",d,!0)}})}function Vn(){return{name:"preview-close-sync",scopes:["style"],ensure:()=>{let e=document.querySelector("[data-aionui-preview-col]");e!==null&&e.style.visibility==="hidden"&&(z()?.removeAttribute("data-aionui-preview-open"),z()?.removeAttribute("data-mobile-preview-full"))},dispose:()=>{}}}function jn(){let e=["[data-aionui-explorer-col]","[data-aionui-preview-col]"],t=new Map,a=new Map,n=()=>typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=h=>{let p=a.get(h);if(p!==void 0){a.delete(h);try{p.anim.cancel()}catch{}}},i=()=>{for(let h of e){let p=a.get(h);if(p===void 0)continue;if(!p.el.isConnected){o(h);continue}let s=document.querySelector(h);s!==null&&s!==p.el&&o(h)}},r=(h,p)=>{if(o(h),n())return;let s=p.animate([{opacity:0,transform:"translateY(28px)"},{opacity:1,transform:"none"}],{duration:280,easing:"cubic-bezier(.16, 1, .3, 1)",fill:"backwards"});a.set(h,{el:p,anim:s}),s.finished.then(()=>{a.get(h)?.anim===s&&a.delete(h)}).catch(()=>{})},c=[null,null];return{name:"sheet-rise-replay",scopes:["*","style","class","data-aionui-explorer-open","data-aionui-preview-open","data-mobile-preview-full"],ensure:()=>{let h=e.map((p,s)=>{let d=c[s];return d!==null&&d.isConnected&&d.matches(p)?d:c[s]=document.querySelector(p)});if(!(a.size===0&&h[0]===null&&h[1]===null)){i();for(let p=0;p<e.length;p++){let s=e[p],d=h[p];if(d===null){o(s);continue}let u=a.get(s);u!==void 0&&u.el!==d&&o(s);let f=getComputedStyle(d).visibility==="visible",w=t.get(s)??!1;f&&!w&&r(s,d),t.set(s,f)}}},dispose:()=>{for(let h of e)o(h);a.clear(),t.clear(),c[0]=c[1]=null}}}var Un="[data-composer-card], [data-composer-input], [contenteditable], input, textarea, button";function Gn(e){let t=e.matches;if(typeof t=="function"&&t.call(e,Un))return!0;let a=e.querySelector;return typeof a=="function"&&a.call(e,Un)!==null}function Kn(e){let t=e.querySelectorAll;if(typeof t!="function"||typeof getComputedStyle!="function")return/\d\s*%/.test(e.textContent??"");for(let a of t.call(e,"svg circle")){let n=getComputedStyle(a).strokeDasharray;if(n!==""&&n!=="none"&&!/^(0px?)(\s+0px?)*$/.test(n))return!0}return!1}function gs(e,t){return e.contains(t)||Gn(e)?!1:Kn(e)}function ma(e){let t=e.closest("[data-composer-dock]");if(t!==null){let n=[...t.children].filter(i=>!i.contains(e)&&!Gn(i)&&!i.hasAttribute("data-mobile-nav")),o=n.find(Kn)??(n.length===1?n[0]:void 0);if(o!==void 0)return{dock:t,ring:o}}let a=e.closest('[class*="_composerStack"]');for(let n=e.parentElement;n!==null;n=n.parentElement){let o=[...n.children].find(i=>gs(i,e));if(o!==void 0)return{dock:n,ring:o};if(n===a)break}return null}function ws(e){return e===null||!e.isConnected||e.closest("[data-phase]")===null?!1:e.closest('[class*="_composerStack"]')!==null}var vs=/^TPS\s+\d/,xs=/TPS\s+\d/,ys=e=>{for(let[t,a]of e.entries())if(vs.test((a.textContent??"").trim())&&!(a.children.length>0)&&a.parentElement!==null)return{index:t,mark:a.getAttribute("data-mobile-nav")!=="stats-tps"};return{index:-1,mark:!1}};function ks(e,t,a,n){return e!==null?{el:e.el,reserve:e.reserve,live:t}:xs.test(a())?n():null}function Es(e,t,a,n){return e?t:a&&n}function $n(){let e=(T,M)=>{getComputedStyle(T).position==="static"&&T.setAttribute("data-mobile-nav",M)},t=T=>{for(let M=T.parentElement;M!==null;M=M.parentElement)if(getComputedStyle(M).position!=="static")return M;return null},a=(T,M)=>{let L=t(T);if(L===null)return null;let O=M.getBoundingClientRect(),I=L.getBoundingClientRect(),N=T.getBoundingClientRect();return{host:T,left:O.left-I.left-L.clientLeft,top:O.top-I.top-L.clientTop-(N.height-O.height)/2}},n=T=>{let M=T.host;M.style.left!==`${T.left}px`&&(M.style.left=`${T.left}px`),M.style.top!==`${T.top}px`&&(M.style.top=`${T.top}px`)},o=T=>{let M=T.closest('[class*="_composerStack"]');if(M===null)return null;let L=T.querySelector(':scope > [data-mobile-nav="stats-tps-reserve"]'),O=[...M.querySelectorAll("div")],I=ys(O);if(I.index<0)return null;let N=O[I.index];if(N===void 0)return null;L===null&&(L=document.createElement("span"),L.setAttribute("data-mobile-nav","stats-tps-reserve"),L.setAttribute("aria-hidden","true"),T.appendChild(L));let H=N.textContent??"";L.textContent!==H&&(L.textContent=H),I.mark&&N.setAttribute("data-mobile-nav","stats-tps");let W=N.parentElement;return W===null?null:(e(W,"stats-tps-row"),{el:N,reserve:L,live:H})},i=T=>{let{el:M,reserve:L}=T,O=a(M,L);return{el:M,measured:O,width:L.getBoundingClientRect().width}},r=T=>{T.measured!==null&&n(T.measured);let M=T.el,L=`${T.width}px`;M.style.maxWidth!==L&&(M.style.maxWidth=L)},c=T=>{let M=ma(T);if(M===null)return null;let{dock:L,ring:O}=M,I=document.querySelector('[data-composer-card] [class*="_row"] [class*="_trailing"]');if(I===null)return null;let N=I.querySelector(':scope > [data-mobile-nav="stats-ring-reserve"]'),H=I.querySelector(':scope > [class*="_primary"]');return N===null?(N=document.createElement("span"),N.setAttribute("data-mobile-nav","stats-ring-reserve"),I.insertBefore(N,H)):(H===null?I.lastElementChild!==N:N.nextElementSibling!==H)&&I.insertBefore(N,H),O.getAttribute("data-mobile-nav")!=="stats-ring"&&O.setAttribute("data-mobile-nav","stats-ring"),e(L,"stats-ring-dock"),{ring:O,reserve:N,measured:a(O,N)}},h=T=>{let M=o(T);M!==null&&r(i(M))},p=T=>{let M=c(T);M!==null&&M.measured!==null&&n(M.measured)},s=null,d=0,u="",f=T=>{if(T===null)return"none";let M=T.getBoundingClientRect();return`${Math.round(M.left)}:${Math.round(M.top)}:${Math.round(M.width)}`},w=()=>{let T=document.querySelector('[data-mobile-nav="stats"]');if(T===null)return;let M=T.getBoundingClientRect(),L=`${Math.round(M.left)}:${Math.round(M.top)}:${Math.round(M.width)}:${Math.round(M.height)}|${f(document.querySelector('[data-mobile-nav="stats-ring-reserve"]'))}`;if(L===u)return;u=L;let O=o(T),I=O===null?null:i(O),N=c(T);I!==null&&r(I),N!==null&&N.measured!==null&&n(N.measured)},y=()=>{d===0&&(d=requestAnimationFrame(()=>{d=0,w()}))},k="",x=null,C=null,_=null,b=null,E=null,m=(T,M)=>T!==null&&T.isConnected&&T.getAttribute("data-mobile-nav")===M,l=T=>{let M=ma(T);return M===null?!1:M.ring===_};return{name:"stats-line",scopes:["*",ua],ensure:()=>{s===null&&(s=y,window.addEventListener("resize",y),window.visualViewport?.addEventListener("resize",y));let T=E;if((T===null||!T.isConnected||!T.matches('[data-mobile-nav="stats"]'))&&(T=E=document.querySelector('[data-mobile-nav="stats"]')),T!==null&&ws(T)){let L=T.getBoundingClientRect(),O=`${Math.round(L.left)}:${Math.round(L.top)}:${Math.round(L.width)}:${Math.round(L.height)}`,I=m(x,"stats-tps"),N=m(C,"stats-tps-reserve"),H=I&&N&&x!==null&&C!==null?{el:x,reserve:C,live:""}:null,W=T.closest('[class*="_composerStack"]'),G=ks(H,x?.textContent??"",()=>W?.textContent??"",()=>o(T)),te=`${O}|${G===null?"none":G.live}|${f(b)}`,de=Es(G===null,x===null&&C===null,m(x,"stats-tps"),m(C,"stats-tps-reserve"));if(te===k&&de&&m(_,"stats-ring")&&l(T)&&m(b,"stats-ring-reserve"))return;k=te;let le=G!==null&&G.el===x?o(T):G,ce=le===null?null:i(le),P=c(T);ce!==null&&r(ce),P!==null&&P.measured!==null&&n(P.measured),x=le===null?null:le.el,C=le===null?null:le.reserve,_=P===null?null:P.ring,b=P===null?null:P.reserve,k=`${O}|${G===null?"none":G.live}|${f(b)}`;return}T?.removeAttribute("data-mobile-nav");let M=document.querySelector('[class*="_composerStack"]');if(M!==null)for(let L of['[class*="_root"]',"[data-slot]"])for(let O of M.querySelectorAll(L)){if(O.matches('[data-testid="todo-panel"]'))continue;let I=O.querySelectorAll("button");if(I.length>0&&![...I].every(H=>H.getAttribute("aria-haspopup")!==null))continue;let N=O.textContent??"";if(/(turns|steps|\bLLM\b|轮|步)/.test(N)&&O.querySelector("textarea, [data-composer-input]")===null){O.setAttribute("data-mobile-nav","stats"),h(O),p(O);return}}},dispose:()=>{d!==0&&(cancelAnimationFrame(d),d=0),u="",E=null,s!==null&&(window.removeEventListener("resize",s),window.visualViewport?.removeEventListener("resize",s),s=null);for(let T of document.querySelectorAll('[data-mobile-nav="stats-ring"], [data-mobile-nav="stats-tps"]')){let M=T;M.style.left="",M.style.top="",M.style.maxWidth=""}for(let T of["stats","stats-ring","stats-ring-dock","stats-tps","stats-tps-row"])for(let M of document.querySelectorAll(`[data-mobile-nav="${T}"]`))M.removeAttribute("data-mobile-nav");for(let T of document.querySelectorAll('[data-mobile-nav="stats-ring-reserve"], [data-mobile-nav="stats-tps-reserve"]'))T.remove()}}}function Xn(e){let t=null,a=o=>{let i=z()?.hasAttribute("data-mobile-preview-full")??!1,r=e(i?"previewExitFullscreen":"previewFullscreen");o.getAttribute("aria-label")!==r&&(o.setAttribute("aria-label",r),o.title=r)},n=()=>{z()?.toggleAttribute("data-mobile-preview-full"),t!==null&&a(t)};return{name:"preview-fullscreen-toggle",scopes:["data-aionui-preview-open","data-mobile-preview-full"],ensure:()=>{let o=document.querySelector("[data-aionui-preview-col]");o!==null&&(t===null&&(t=document.createElement("button"),t.type="button",t.dataset.mobileNav="preview-full-toggle",t.innerHTML=['<svg class="dsh-web-mobile-full-in" viewBox="0 0 16 16" fill="none" aria-hidden="true">','<path d="M6 2H2v4M10 2h4v4M6 14H2v-4M10 14h4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',"</svg>",'<svg class="dsh-web-mobile-full-out" viewBox="0 0 16 16" fill="none" aria-hidden="true">','<path d="M6 2v4H2M10 2v4h4M6 14v-4H2M10 14v-4h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',"</svg>"].join(""),t.addEventListener("click",n)),a(t),t.parentElement!==o&&o.appendChild(t))},dispose:()=>{t?.remove(),t=null}}}function ba(){fa?.()}var fa=null,_s=200,Ts='<svg viewBox="0 0 16 16" fill="none" aria-hidden="true" width="18" height="18"><path d="M9.8 3.4 5.2 8l4.6 4.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',Ss='<svg viewBox="0 0 16 16" fill="none" aria-hidden="true" width="18" height="18"><path fill-rule="evenodd" clip-rule="evenodd" d="M9.67272 0.522841C10.8339 0.522841 11.76 0.522714 12.4963 0.602493C13.2453 0.683657 13.8789 0.854248 14.4264 1.25197C14.7504 1.48739 15.0355 1.77247 15.2709 2.0965C15.6686 2.64394 15.8392 3.27758 15.9204 4.02655C16.0002 4.7629 16 5.68895 16 6.85014V9.14986C16 10.3111 16.0002 11.2371 15.9204 11.9735C15.8392 12.7224 15.6686 13.3561 15.2709 13.9035C15.0355 14.2275 14.7504 14.5126 14.4264 14.748C13.8789 15.1458 13.2453 15.3163 12.4963 15.3975C11.76 15.4773 10.8339 15.4772 9.67272 15.4772H6.3273C5.16611 15.4772 4.24006 15.4773 3.50371 15.3975C2.75474 15.3163 2.1211 15.1458 1.57366 14.748C1.24963 14.5126 0.964549 14.2275 0.729131 13.9035C0.331407 13.3561 0.160817 12.7224 0.0796529 11.9735C-0.000126137 11.2371 1.25338e-09 10.3111 1.25338e-09 9.14986V6.85014C1.25329e-09 5.68895 -0.000126137 4.7629 0.0796529 4.02655C0.160817 3.27758 0.331407 2.64394 0.729131 2.0965C0.964549 1.77247 1.24963 1.48739 1.57366 1.25197C2.1211 0.854248 2.75474 0.683657 3.50371 0.602493C4.24006 0.522714 5.16611 0.522841 6.3273 0.522841H9.67272ZM5.54303 1.88715V14.1118C5.78636 14.1128 6.04709 14.1169 6.3273 14.1169H9.67272C10.8639 14.1169 11.7032 14.1164 12.3493 14.0465C12.9824 13.9779 13.3497 13.8494 13.6268 13.6482C13.8354 13.4966 14.0195 13.3125 14.1711 13.1039C14.3723 12.8268 14.5007 12.4595 14.5693 11.8264C14.6393 11.1803 14.6398 10.341 14.6398 9.14986V6.85014C14.6398 5.65896 14.6393 4.81967 14.5693 4.1736C14.5007 3.54048 14.3723 3.17318 14.1711 2.89609C14.0195 2.68747 13.8354 2.50337 13.6268 2.35179C13.3497 2.1506 12.9824 2.02212 12.3493 1.95353C11.7032 1.88358 10.8639 1.88307 9.67272 1.88307H6.3273C6.04709 1.88307 5.78636 1.8862 5.54303 1.88715ZM4.1828 1.91166C3.99125 1.9216 3.8148 1.93577 3.65076 1.95353C3.01764 2.02212 2.65034 2.1506 2.37325 2.35179C2.16463 2.50337 1.98052 2.68747 1.82895 2.89609C1.62776 3.17318 1.49928 3.54048 1.43069 4.1736C1.36074 4.81967 1.36023 5.65896 1.36023 6.85014V9.14986C1.36023 10.341 1.36074 11.1803 1.43069 11.8264C1.49928 12.4595 1.62776 12.8268 1.82895 13.1039C1.98052 13.3125 2.16463 13.4966 2.37325 13.6482C2.65034 13.8494 3.01764 13.9779 3.65076 14.0465C4.29683 14.1164 5.13612 14.1169 6.3273 14.1169H9.67272C10.8639 14.1169 11.7032 14.1164 12.3493 14.0465C12.9824 13.9779 13.3497 13.8494 13.6268 13.6482C13.8354 13.4966 14.0195 13.3125 14.1711 13.1039C14.3723 12.8268 14.5007 12.4595 14.5693 11.8264C14.6393 11.1803 14.6398 10.341 14.6398 9.14986V6.85014C14.6398 5.65896 14.6393 4.81967 14.5693 4.1736C14.5007 3.54048 14.3723 3.17318 14.1711 2.89609C14.0195 2.68747 13.8354 2.50337 13.6268 2.35179C13.3497 2.1506 12.9824 2.02212 12.3493 1.95353C11.7032 1.88358 10.8639 1.88307 9.67272 1.88307H6.3273C5.13612 1.88307 4.29683 1.88358 3.65076 1.95353C3.47672 1.97129 3.30027 1.98546 3.10872 1.9954L4.1828 1.91166Z" fill="currentColor"/></svg>';function Zn(e,t,a){let n=null,o=null,i=null,r=!1,c=()=>{let u=z();return u===null?!1:!u.hasAttribute("data-sidebar-collapsed")},h=null,p=()=>{let u=h;return u!==null&&u.isConnected&&u.matches('[data-phase="active"]')?!1:(h=document.querySelector('[data-phase="active"]'),h===null)},s=u=>{if(a!==null&&a.panelOpen()){u.preventDefault(),u.stopPropagation(),a.back();return}t()},d=()=>{if(o===null)return;let u=a!==null&&a.panelOpen(),f=u&&a!==null&&a.subpageOpen(),w=f?"back-level":u?"exit-panel":"open-drawer";if(o.dataset.mobileNavFabMode===w)return;o.dataset.mobileNavFabMode=w;let y=e(f?"back":u?"backToConversation":"open");o.setAttribute("aria-label",y),o.title=y,o.innerHTML=u?Ts:Ss};return{name:"overlay-backdrop-fab",scopes:["*","data-sidebar-collapsed","data-phase"],ensure:()=>{fa=()=>{n!==null&&(r=!0,n.style.pointerEvents="none",n.style.opacity="0")};let u=z();if(u===null){i!==null&&(window.clearTimeout(i),i=null),n?.remove(),n=null,o?.remove(),o=null;return}c()?n===null?(n=document.createElement("div"),n.dataset.mobileNav="backdrop",n.setAttribute("role","button"),n.setAttribute("aria-label",e("backdrop")),u.appendChild(n),r=!1):r&&i!==null&&(window.clearTimeout(i),i=null,r=!1,n.style.removeProperty("pointer-events"),n.style.removeProperty("opacity")):n!==null&&(n.style.pointerEvents="none",n.style.opacity="0",r=!0,i===null&&(i=window.setTimeout(()=>{i=null,n?.remove(),n=null},_s+60))),p()&&!c()&&o===null?(o=document.createElement("button"),o.type="button",o.dataset.mobileNav="fab",o.setAttribute("aria-label",e("open")),o.title=e("open"),o.addEventListener("click",s),u.appendChild(o)):(!p()||c())&&o!==null&&(o.remove(),o=null),d()},dispose:()=>{i!==null&&(window.clearTimeout(i),i=null),fa=null,h=null,n?.remove(),n=null,o?.remove(),o=null}}}function Yn(){let e=null,t=null;return{name:"file-viewer-open-marker",scopes:["*"],ensure:()=>{let a=z();if(a===null)return;let n=document.querySelector(".dsfv-panel")!==null;n===e&&a===t||(e=n,t=a,n?a.setAttribute("data-file-viewer-open",""):a.hasAttribute("data-file-viewer-open")&&a.removeAttribute("data-file-viewer-open"))},dispose:()=>{e=null,t=null,z()?.removeAttribute("data-file-viewer-open")}}}function se(e){if(typeof e!="object"||e===null)return;let t=e;if(typeof t.current=="string")return t.current;for(let a in t.byId){let n=t.byId[a];if(n===void 0)continue;let o=n.retainedBy?.mainView;if(typeof o=="number"&&o>0&&typeof n.id=="string")return n.id}}function Qn(e){return typeof e?.clear=="function"}function Jn(e){return typeof e?.open=="function"}var Cs=4,As=350;async function eo(e){let t=e.attempts??Cs,a=e.intervalMs??As;for(let n=0;n<t;n+=1){try{await e.refresh?.()}catch{}if(!e.listed())return!0;n+1<t&&await e.sleep(a)}return!e.listed()}var to='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.95317V10.0469" stroke="currentColor" stroke-width="1"/><path d="M4.25 6.29688L8 10.0469L11.75 6.29688" stroke="currentColor" stroke-width="1"/><path d="M1.5 10.0469V13.158C1.5 13.3937 1.60536 13.6198 1.79289 13.7865C1.98043 13.9532 2.23478 14.0469 2.5 14.0469H13.5C13.7652 14.0469 14.0196 13.9532 14.2071 13.7865C14.3946 13.6198 14.5 13.3937 14.5 13.158V10.0469" stroke="currentColor" stroke-width="1"/></svg>',Ls='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.2" stroke="currentColor" stroke-width="1"/><path d="M8 4.6V8l2.2 1.6" stroke="currentColor" stroke-width="1" stroke-linecap="round"/></svg>';function ao(e){let t=e.locale.bind($),a=()=>se(e.sessions.list.getSnapshot()),n=null,o=null,i=null,r=null,c=null,h=null,p=null,s=null,d=null,u=()=>{r?.remove(),r=null,c=null,h!==null&&document.removeEventListener("pointerdown",h,!0),h=null,p!==null&&document.removeEventListener("keydown",p,!0),p=null,s?.disconnect(),s=null,d!==null&&(window.removeEventListener("resize",d),window.removeEventListener("orientationchange",d)),d=null,o?.setAttribute("aria-expanded","false")},f=()=>{if(r===null||o===null)return;let _=o.getBoundingClientRect();r.style.top=`${Math.round(_.bottom+4)}px`,r.style.right=`${Math.round(window.innerWidth-_.right)}px`},w=(_,b,E)=>{let m=document.createElement("button");m.type="button",m.setAttribute("role","menuitem"),m.dataset.mobileNav=b,m.innerHTML=E;let l=document.createElement("span");return l.textContent=_,m.appendChild(l),m},y=()=>{if(o===null)return;if(r!==null){u();return}let _=document.createElement("div");_.dataset.mobileNav="session-log-menu",_.setAttribute("role","menu"),_.setAttribute("aria-label",t("downloadMenu"));let b=w(t("sessionLog"),"session-log-export",to);b.disabled=a()===void 0,b.addEventListener("click",()=>{let l=a();u(),l!==void 0&&e.sessionLogDownload.download(l)}),_.appendChild(b),c=b;let E=window.DSHA;if(typeof E?.openDownloads=="function"){let l=w(t("downloads"),"session-log-downloads",Ls);l.addEventListener("click",()=>{let A=E?.openDownloads?.();u(),A!==void 0&&A.catch(()=>{})}),_.appendChild(l)}document.body.appendChild(_),r=_,f(),o.setAttribute("aria-expanded","true"),h=l=>{let A=l.target;A instanceof Node&&(_.contains(A)||o!==null&&(A===o||o.contains(A))||u())},document.addEventListener("pointerdown",h,!0),p=l=>{l.key==="Escape"&&(l.preventDefault(),u())},document.addEventListener("keydown",p,!0);let m=z();m!==null&&(s=new MutationObserver(()=>{m.hasAttribute("data-sidebar-collapsed")&&u()}),s.observe(m,{attributes:!0,attributeFilter:["data-sidebar-collapsed"]})),d=()=>{f()},window.addEventListener("resize",d),window.addEventListener("orientationchange",d),window.setTimeout(()=>{b.focus({preventScroll:!0})},0)},k=()=>{c!==null&&(c.disabled=a()===void 0)},x=()=>{let _=z();return _===null?null:_.querySelector('[class*="sidebarCol"] [class*="logoRow"]')??_.querySelector('[class*="logoRow"]')},C=(_,b)=>{b.parentElement!==_&&_.appendChild(b)};return{name:"drawer-session-log",scopes:["*"],ensure:()=>{let _=x();_!==null&&(o===null&&(n=document.createElement("span"),n.dataset.mobileNav="session-log-wrap",o=document.createElement("button"),o.type="button",o.dataset.mobileNav="session-log",o.setAttribute("aria-haspopup","menu"),o.setAttribute("aria-expanded","false"),o.setAttribute("aria-label",t("downloadMenu")),o.title=t("downloadMenu"),o.innerHTML=to,o.addEventListener("click",y),n.appendChild(o),i=e.sessions.list.subscribe(()=>{k()})),n!==null&&C(_,n),k())},dispose:()=>{u(),i?.(),i=null,n?.remove(),n=null,o=null}}}var Ms='<svg width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden="true" stroke-width="1.3"><path d="M8 9.75012C8.9665 9.75012 9.75 8.96662 9.75 8.00012C9.75 7.03362 8.9665 6.25012 8 6.25012C7.0335 6.25012 6.25 7.03362 6.25 8.00012C6.25 8.96662 7.0335 9.75012 8 9.75012Z" stroke="currentColor"/><path d="M13.0107 7.79377C12.9505 7.89401 12.9205 7.94413 12.9205 7.99951C12.9205 8.0549 12.9505 8.10502 13.0106 8.20528L13.9849 9.83006C14.045 9.93029 14.0751 9.9804 14.0751 10.0358C14.0751 10.0911 14.045 10.1413 13.9849 10.2415L13.0037 11.8777C12.9468 11.9726 12.9184 12.0201 12.8725 12.0461C12.8267 12.072 12.7713 12.072 12.6607 12.072H10.6704C10.5598 12.072 10.5045 12.072 10.4586 12.098C10.4128 12.1239 10.3843 12.1714 10.3274 12.2662L9.33825 13.9142C9.28133 14.009 9.25287 14.0564 9.20703 14.0823C9.16118 14.1083 9.10588 14.1083 8.99529 14.1083H7.00486C6.89426 14.1083 6.83896 14.1083 6.79312 14.0823C6.74727 14.0564 6.71881 14.009 6.6619 13.9142L5.67273 12.2662C5.61581 12.1714 5.58735 12.1239 5.54151 12.098C5.49566 12.072 5.44036 12.072 5.32977 12.072H3.33945C3.2288 12.072 3.17347 12.072 3.12761 12.0461C3.08176 12.0201 3.0533 11.9726 2.9964 11.8777L2.0152 10.2415C1.9551 10.1413 1.92505 10.0911 1.92505 10.0358C1.92505 9.9804 1.9551 9.93029 2.0152 9.83006L2.98951 8.20528C3.04963 8.10502 3.07969 8.0549 3.07969 7.99951C3.07968 7.94413 3.04961 7.89401 2.98946 7.79377L2.01529 6.17011C1.95514 6.06987 1.92507 6.01975 1.92507 5.96437C1.92506 5.90899 1.95512 5.85886 2.01524 5.7586L2.9964 4.1224C3.0533 4.0275 3.08176 3.98005 3.12761 3.95408C3.17347 3.92811 3.2288 3.92811 3.33945 3.92811H5.32977C5.44036 3.92811 5.49566 3.92811 5.54151 3.90216C5.58735 3.87621 5.61581 3.82879 5.67273 3.73397L6.6619 2.08599C6.71881 1.99116 6.74727 1.94375 6.79312 1.9178C6.83896 1.89185 6.89426 1.89185 7.00486 1.89185H8.99529C9.10588 1.89185 9.16118 1.89185 9.20703 1.9178C9.25287 1.94375 9.28133 1.99116 9.33825 2.08599L10.3274 3.73397C10.3843 3.82879 10.4128 3.87621 10.4586 3.90216C10.5045 3.92811 10.5598 3.92811 10.6704 3.92811H12.6607C12.7713 3.92811 12.8267 3.92811 12.8725 3.95408C12.9184 3.98005 12.9468 4.0275 13.0037 4.1224L13.9849 5.7586C14.045 5.85886 14.0751 5.90899 14.0751 5.96437C14.0751 6.01975 14.045 6.06987 13.9849 6.17011L13.0107 7.79377Z" stroke="currentColor" stroke-miterlimit="10"/></svg>',Rs='[class*="sidebarCol"] [class*="triggerRow"]',no='button[aria-haspopup="menu"]',Os=400,Tt="data-mobile-nav-quick-menu",Ps="[data-mobile-nav-quick-menu]";function St(e){let t=e.locale.bind($),a=null,n=null,o=null,i=()=>{let f=z();return f===null?null:f.querySelector(Rs)},r=()=>{o!==null&&(window.clearTimeout(o),o=null)},c=f=>{let w=document.documentElement;w.setAttribute("data-mobile-nav-quick","");let y=!1,k=()=>{y||(y=!0,r(),w.removeAttribute("data-mobile-nav-quick"))},x=()=>f.getAttribute("aria-expanded")==="true";x()||f.click(),requestAnimationFrame(()=>{let C=document.querySelectorAll('[role="menu"]'),b=(x()&&C.length>0?C[C.length-1]:null)?.querySelector('[role="menuitem"]')??null;if(b===null){x()&&f.click(),k();return}b.click(),o=window.setTimeout(()=>{x()&&f.click(),k()},Os)})},h=()=>{let f=i();if(f===null)return;let w=f.querySelector(no);w!==null&&c(w)},p=()=>{a=document.createElement("span"),a.dataset.mobileNav="quick-settings-wrap",n=document.createElement("button"),n.type="button",n.dataset.mobileNav="quick-settings",n.setAttribute("aria-label",t("quickSettings")),n.setAttribute("aria-haspopup","dialog"),n.title=t("quickSettings"),n.innerHTML=Ms,n.addEventListener("click",h),a.appendChild(n)},s=f=>![...f.children].some(w=>w.getAttribute("data-phase")!==null||w.getAttribute("role")==="status"),d=()=>{for(let f of document.querySelectorAll(Ps))f.removeAttribute(Tt)},u=f=>{let w=document.querySelectorAll('[role="menu"]'),y=w.length>0?w[w.length-1]??null:null;if(y===null)return;let k=f.querySelector(no);if(!(k!==null&&k.getAttribute("aria-expanded")==="true"&&s(f))){y.removeAttribute(Tt);return}y.hasAttribute(Tt)||y.setAttribute(Tt,"")};return{name:"drawer-quick-settings",scopes:["*"],ensure:()=>{let f=i();f!==null&&((n===null||a===null)&&p(),a!==null&&a.parentElement!==f&&f.appendChild(a),u(f))},dispose:()=>{r(),document.documentElement.removeAttribute("data-mobile-nav-quick"),d(),a?.remove(),a=null,n=null}}}function oo(e){return Number.isNaN(e)?1:Math.min(4,Math.max(1,e))}function me(){return{scale:1,x:0,y:0}}function io(e,t,a){if(!Number.isFinite(t)||t<=0)return{...e};if(!(e.scale>0))return me();let n=oo(e.scale*t);if(n===1)return me();let o=n/e.scale;return{scale:n,x:a.x-(a.x-e.x)*o,y:a.y-(a.y-e.y)*o}}function Ct(e,t){let a=oo(e.scale);if(a===1)return me();let n=Number.isFinite(t.width)&&t.width>0?t.width:0,o=Number.isFinite(t.height)&&t.height>0?t.height:0,i=(a-1)*n/2,r=(a-1)*o/2,c=Number.isFinite(e.x)?Math.min(i,Math.max(-i,e.x)):0,h=Number.isFinite(e.y)?Math.min(r,Math.max(-r,e.y)):0;return{scale:a,x:c,y:h}}function ro(e,t){let a=Math.hypot(e.x,e.y),n=Math.hypot(t.x,t.y);return a===0||!Number.isFinite(a)||!Number.isFinite(n)?1:n/a}function so(e){return e.scale<=1?{scale:2.5,x:0,y:0}:me()}function lo(){let e=null,t=null,a=me(),n=new Map,o=null,i=null,r=null,c=()=>({width:window.innerWidth,height:window.innerHeight}),h=()=>{for(let E of document.body.querySelectorAll(':scope > [role="dialog"][aria-modal="true"]')){if(!(E instanceof HTMLElement))continue;let m=E.querySelector(":scope > :first-child > img");if(m instanceof HTMLImageElement)return{root:E,image:m}}return null},p=()=>{t!==null&&(t.style.transform="",t.style.transformOrigin="",t.style.willChange="",t=null)},s=()=>{e!==null&&(e.removeEventListener("pointerdown",w),e.removeEventListener("pointermove",y),e.removeEventListener("pointerup",k),e.removeEventListener("pointercancel",x),e.removeEventListener("gesturestart",C),e.removeEventListener("touchmove",_),e.getAttribute("data-mobile-nav")==="image-lightbox"&&e.removeAttribute("data-mobile-nav")),p(),n.clear(),o=null,i=null,r=null,a=me(),e=null},d=()=>{if(t===null)return{x:0,y:0};let E=t.getBoundingClientRect();return{x:E.left+E.width/2-a.x,y:E.top+E.height/2-a.y}},u=()=>{t!==null&&(t.style.transform="translate3d("+a.x+"px, "+a.y+"px, 0) scale("+a.scale+")")},f=()=>{let E=[...n.values()],m=E[0],l=E[1];if(m===void 0||l===void 0)return;let A={x:(m.x+l.x)/2,y:(m.y+l.y)/2},T=d();i={startSpan:{x:l.x-m.x,y:l.y-m.y},startMid:A,startZoom:{...a},anchor:{x:A.x-T.x,y:A.y-T.y}},o=null},w=E=>{if(E.pointerType!=="mouse"){if(n.set(E.pointerId,{x:E.clientX,y:E.clientY}),n.size>=2){f();return}o={pointerId:E.pointerId,startX:E.clientX,startY:E.clientY,originX:a.x,originY:a.y,moved:!1,startedOnImage:E.target===t}}},y=E=>{if(!n.has(E.pointerId))return;let m={x:E.clientX,y:E.clientY};if(n.set(E.pointerId,m),n.size>=2){if(i===null){f();return}let T=[...n.values()],M=T[0],L=T[1];if(M===void 0||L===void 0)return;let O={x:(M.x+L.x)/2,y:(M.y+L.y)/2},I=ro(i.startSpan,{x:L.x-M.x,y:L.y-M.y}),N=io(i.startZoom,I,i.anchor);a=Ct({scale:N.scale,x:N.x+(O.x-i.startMid.x),y:N.y+(O.y-i.startMid.y)},c()),u();return}if(o===null||o.pointerId!==E.pointerId||!o.startedOnImage)return;let l=m.x-o.startX,A=m.y-o.startY;(Math.abs(l)>4||Math.abs(A)>4)&&(o.moved=!0),a=Ct({scale:a.scale,x:o.originX+l,y:o.originY+A},c()),u()},k=E=>{if(!n.delete(E.pointerId))return;if(n.size>=2){f();return}if(n.size===1){let A=[...n.entries()][0];if(i=null,o=null,A!==void 0){let[T,M]=A;o={pointerId:T,startX:M.x,startY:M.y,originX:a.x,originY:a.y,moved:!0,startedOnImage:!0}}return}let m=o;if(o=null,i=null,m===null||m.pointerId!==E.pointerId||!m.startedOnImage||m.moved){r=null;return}let l=Date.now();if(r!==null&&l-r.at<=320&&Math.hypot(E.clientX-r.x,E.clientY-r.y)<=28){a=Ct(so(a),c()),r=null,u();return}r={at:l,x:E.clientX,y:E.clientY}},x=E=>{n.delete(E.pointerId),n.size<2&&(i=null),n.size===0&&(o=null,r=null)},C=E=>{E.preventDefault()},_=E=>{E.touches.length>1&&E.preventDefault()},b=(E,m)=>{e=E,t=m,a=me(),n.clear(),o=null,i=null,r=null,e.setAttribute("data-mobile-nav","image-lightbox"),t.style.transformOrigin="50% 50%",t.style.willChange="transform",e.addEventListener("pointerdown",w),e.addEventListener("pointermove",y),e.addEventListener("pointerup",k),e.addEventListener("pointercancel",x),e.addEventListener("gesturestart",C),e.addEventListener("touchmove",_,{passive:!1})};return{name:"image-lightbox-zoom",scopes:["*"],ensure:()=>{let E=h();if(E===null){s();return}if(e===E.root){t!==E.image&&(p(),t=E.image,a=me(),t.style.transformOrigin="50% 50%",t.style.willChange="transform");return}s(),b(E.root,E.image)},dispose:()=>{s()}}}var Ve=new WeakMap,ga=!1;function wa(){ga=!0}function va(){ga=!1}function xa(){return ga}function At(e){return typeof e=="object"&&e!==null&&"parentElement"in e&&e.parentElement!==void 0}function co(e,t,a){let n=performance.now()+t;if(!At(e)){if(typeof e!="object"&&typeof e!="function"||e===null)return;Ve.set(e,n);return}let o=e;for(;o!==null&&(Ve.set(o,n),o!==a);)o=At(o.parentElement)?o.parentElement:null}function it(e){let t=performance.now(),a=e.target;if(!At(a)){if(typeof a!="object"&&typeof a!="function"||a===null)return!1;let o=Ve.get(a);return o===void 0?!1:o<=t?(Ve.delete(a),!1):!0}let n=a;for(;n!==null;){let o=Ve.get(n);if(o!==void 0)if(o<=t)Ve.delete(n);else return!0;n=At(n.parentElement)?n.parentElement:null}return!1}var Ns=["node","session","summary","result"],Is=["sessionId","id"],Hs=["__reactFiber$","__reactInternalInstance$"];function Fs(e){if(typeof e!="object"||e===null)return null;let t=e.id;return typeof t=="string"?t:null}function zs(e,t){if(e==null)return null;for(let a of Ns){let n=Fs(e[a]);if(n!==null&&t(n))return n}for(let a of Is){let n=e[a];if(typeof n=="string"&&t(n))return n}return null}function po(e,t,a=60){let n=e;for(let o=0;o<a&&n!==null&&n!==void 0;o+=1){let i=zs(n.memoizedProps,t);if(i!==null)return i;n=n.return}return null}function ho(e){if(e==null||typeof e!="object")return null;let t=e;for(let a of Hs)for(let n of Object.keys(t)){if(!n.startsWith(a))continue;let o=t[n];if(typeof o=="object"&&o!==null)return o}return null}function ya(e,t,a){return Math.abs(t.x-e.x)<=a&&Math.abs(t.y-e.y)<=a}var qs=.45;function Ds(e,t=qs){return Math.round(e*t)}var ka=8,Bs=.16,uo=.13,xo=60,Ws=.45,Vs=.45,Pe=350,js=300,yo=8,Ie=110,mo=280,fo=101,Us=.45,Gs=.16,Ks=.45,ye=0,He=!1,ke=[],lt=0,_a=0,Fe=!1,Ee=0,st=null,Y=null,ze=!1,ko=0,Ne=!1,be=!1,dt=!1,fe="drawer",Ta=!1,Eo=()=>!1;function $s(e,t,a){let n=a?-t.dx:t.dx;if(Math.abs(n)<=e.lockPx||Math.abs(n)<=Math.abs(t.dy))return"none";if(e.drawerOpen){if(Math.abs(n)/e.viewportWidthPx>=e.closeDistanceRatio)return"close";let r=a?-t.velX:t.velX;return r>0!=n>0?"none":Math.abs(r)>=e.closeVelocity?"close":"none"}return n<=0?"none":n/e.viewportWidthPx>=e.openDistanceRatio||(a?-t.velX:t.velX)>=e.openVelocity?"open":"none"}function Xs(e,t,a){let n=a?-t.dx:t.dx;if(Math.abs(n)<=e.lockPx||Math.abs(n)<=Math.abs(t.dy))return"none";let o=a?-t.velX:t.velX;if(n<0)return e.panelOpen||e.drawerOpen?"none":-n/e.viewportWidthPx>=e.distanceRatio?"files":o>0!=n>0?"none":-o>=e.velocity?"files":"none";if(e.drawerOpen){let i=e.drawerCloseDistanceRatio??e.distanceRatio;return n/e.viewportWidthPx>=i?"close":o<=0?"none":o>=e.velocity?"close":"none"}return e.panelOpen?n/e.viewportWidthPx>=e.distanceRatio?"files":o>0!=n>0?"none":o>=e.velocity?"files":"none":"none"}function Zs(e,t,a){let n=a-t,o=e.filter(h=>h.t>=n);if(o.length<2)return 0;let i=o[o.length-2],r=o[o.length-1],c=r.t-i.t;return c<=0?0:(r.x-i.x)/c}function Ys(e,t,a,n){let o=a?e:t-e;return o>=0&&o<=n}function Qs(e,t){return e||!t?"drawer":"files"}function Js(e,t,a,n){let o=e<=0?-1:1,i=Math.abs(e),r=a?-t:t;return n?r>=0?null:o*Math.min(i,-r)+0:r<=0?null:o*(i-Math.min(i,r))+0}function _o(e,t){let a=t?-e:e;return a<=0?null:t?`translateX(max(0px, calc(${fo}% - ${a}px)))`:`translateX(min(0px, calc(-${fo}% + ${a}px)))`}function el(e){let t=e;for(;t!==null;){if((t.overflowX==="auto"||t.overflowX==="scroll")&&t.scrollWidth>t.clientWidth+1)return t;t=t.parent}return null}function Ke(){let e=z();return e===null?null:e.querySelector(':scope > [class*="sidebarCol"]')}function Sa(){let e=z();return e!==null&&!e.hasAttribute("data-sidebar-collapsed")}function To(){let e=document.querySelector("[data-sidebar-right-panel]");return e!==null&&e.hasAttribute("data-sidebar-right-open")}function tl(e){let t=null,a=e;for(;a!==null;)t={parent:t,scrollWidth:a.scrollWidth,clientWidth:a.clientWidth,overflowX:getComputedStyle(a).overflowX},a=a.parentElement;return t}function Ot(){return document.querySelector('[aria-modal="true"]')!==null}function Ca(){return document.documentElement.hasAttribute("data-dsh-taskboard-active")||document.documentElement.hasAttribute("data-dsh-ssh-active")||document.querySelector("[data-conversation-composer-overlay]")!==null}function So(){if(typeof window>"u")return!1;let e=window.getSelection();if(e!==null&&!e.isCollapsed)return!0;if(typeof document>"u")return!1;let t=document.activeElement;if(t===null)return!1;let a=t.tagName;if(a!=="TEXTAREA"&&a!=="INPUT")return!1;try{let{selectionStart:n,selectionEnd:o}=t;return typeof n=="number"&&typeof o=="number"&&n!==o}catch{return!1}}function Co(){return performance.now()<Ee}function Ao(e){return document.documentElement.hasAttribute("data-mobile-nav-dragging")||document.body.hasAttribute("data-mobile-nav-dragging")?!0:e.target instanceof Element&&e.target.closest("[data-mobile-nav-dragging]")!==null}var bo=200;function al(e){let t=e.closest(".dsh-pet-root");if(t!==null)return t;if(e.closest('[data-mobile-nav="frame"]')!==null)return null;let a=e;for(;a!==null;){if(a instanceof HTMLElement){let n=getComputedStyle(a);if((n.position==="fixed"||n.position==="absolute")&&a.offsetWidth<=bo&&a.offsetHeight<=bo)return a}a=a.parentElement}return null}function Lo(e){return e.target instanceof Element&&al(e.target)!==null}function go(){Y=null,ze=!1,be=!1,dt=!1,Ne=ct();let e=Ke();if(e===null||!Fe)return;Y=e;let t=e.getBoundingClientRect().width*Ie/100;ko=Ne?t:-t}var Ea=!1,je=0;function Aa(){if(!Ea)return;Ea=!1,Y?.style.removeProperty("content-visibility");let e=Ke();e!==null&&e!==Y&&e.style.removeProperty("content-visibility")}function nl(e){if(be||dt)return;let t=Ke();if(t===null||Ot()||Ca()){dt=!0;return}Y=t,ze=!0,t.style.setProperty("transition","none","important");let a=_o(1e-4,Ne);t.style.setProperty("transform",a??`translateX(-${Ie}%)`,"important"),t.style.willChange="transform",t.style.setProperty("content-visibility","hidden","important"),Ea=!0,be=!0,e.layout.toggleSidebar(),je=requestAnimationFrame(()=>{je=requestAnimationFrame(()=>{je=0,Aa()})})}function wo(e,t){if(!He||fe!=="drawer")return;if(!Fe){let n=Ne?-t:t;if(!be&&(n<yo||(nl(e),!be)))return;let o=_o(t,Ne);if(o===null){Y?.style.setProperty("transform",`translateX(-${Ie}%)`,"important");return}Y?.style.setProperty("transform",o,"important");return}if(Y===null)return;let a=Js(ko,t,Ne,Fe);if(a===null){ze=!0,Y.style.setProperty("transition","none","important"),Y.style.setProperty("transform","translateX(0px)","important");return}ze=!0,Y.style.setProperty("transition","none","important"),Y.style.setProperty("transform",`translateX(${a}px)`,"important")}function Rt(){let e=Y;!ze||e===null||(ze=!1,e.style.removeProperty("transition"),e.style.removeProperty("transform"))}var Ue=null;function Lt(){let e=Ue;if(e===null)return;Ue=null,window.clearTimeout(e.timer),e.el.style.removeProperty("transition"),e.el.style.removeProperty("transform");let t=z();t!==null&&!t.hasAttribute("data-sidebar-collapsed")&&e.ctx.layout.toggleSidebar()}function Mo(e,t,a){let n=Ue;if(!(n!==null&&n.el===t&&n.target===a)){if(Lt(),window.matchMedia("(prefers-reduced-motion: reduce)").matches){ba(),Ee=performance.now()+Pe,Ue={el:t,ctx:e,timer:0,target:a},Lt();return}t.style.setProperty("transition",`transform ${mo}ms ease-in-out`,"important"),t.style.getPropertyValue("transform")!==""&&t.getBoundingClientRect(),t.style.setProperty("transform",a,"important"),ba(),Ee=performance.now()+Pe,Ue={el:t,ctx:e,timer:window.setTimeout(Lt,mo+40),target:a}}}function Mt(e){let t=Y;if(Y=null,ze=!1,t===null){Rt(),e.layout.toggleSidebar(),Ee=performance.now()+Pe;return}let a=Ne?`translateX(${Ie}%)`:`translateX(-${Ie}%)`;Mo(e,t,a)}function Ro(e){if(!Sa()||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return!1;let t=Ke();if(t===null)return!1;let a=ct()?`translateX(${Ie}%)`:`translateX(-${Ie}%)`;return Mo(e,t,a),!0}function Oe(e,t=!1){if(Ue!==null){t&&Lt();return}let a=be;if(be=!1,dt=!1,Aa(),a&&e!==null&&Y!==null&&!t){Ge(),Mt(e);return}Rt(),Ge(),a&&e!==null&&(e.layout.toggleSidebar(),Ee=performance.now()+Pe)}function ol(e,t,a){if(Co()||Ot()||Ca()||So()||Ao(e)||Lo(e)||!(e.target instanceof Element)||el(tl(e.target))!==null||e.target.closest('[class*="_composerSeat"], [data-composer-card], [class*="_dock"]')!==null)return!1;let n=Sa(),o=Ds(a,Us);if(n){let i=z();if(i===null)return!1;let r=i.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom||e.target.closest('[class*="sessionRow"] button')!==null)return!1;let c=Ke(),h=c===null?null:c.getBoundingClientRect(),p=h!==null&&e.clientX>=h.left&&e.clientX<=h.right;fe=Qs(p,Ys(e.clientX,a,t,o))}else To()?fe="files":fe="pending";return ye=e.pointerId,He=!1,lt=e.clientX,_a=e.clientY,ke=[{t:e.timeStamp,x:e.clientX}],!0}function il(e){let t=e.clientX-lt,a=e.clientY-_a;return Math.max(Math.abs(t),Math.abs(a))<ka?!1:Ao(e)||Lo(e)||Math.abs(t)<=Math.abs(a)?(Ge(),!1):(He=!0,Fe=Sa(),fe==="pending"&&(fe=t>0!==ct()?"drawer":"files"),fe==="files"?(Ta=To(),Fe&&go(),wa(),!0):(wa(),go(),!0))}function vo(e){ke.push({t:e.timeStamp,x:e.clientX});let t=e.timeStamp-xo,a=0;for(;a<ke.length-1&&ke[a].t<t;)a+=1;a>0&&(ke=ke.slice(a))}function rl(e,t,a,n){let o=He,i=be;be=!1,dt=!1;let r=fe==="files",c=Ta,h=Zs(ke,xo,t.timeStamp),p=t.clientX-lt,s=t.clientY-_a;if(Ge(),!o){i&&Mt(e);return}let u=Ot()||!i&&Co()?"none":r?Xs({distanceRatio:Gs,velocity:Ks,lockPx:ka,viewportWidthPx:n,panelOpen:c,drawerOpen:Fe,drawerCloseDistanceRatio:uo},{dx:p,dy:s,velX:h},a):$s({openDistanceRatio:Bs,closeDistanceRatio:uo,openVelocity:Ws,closeVelocity:Vs,lockPx:ka,viewportWidthPx:n,drawerOpen:Fe},{dx:p,dy:s,velX:h},a);if(Aa(),i){let f=p>0!==a&&Math.abs(p)>=yo;u==="open"||f?(Rt(),Ee=performance.now()+Pe):Mt(e),t.target instanceof Element&&rt(t.target);return}if(t.target instanceof Element){if(u==="close"){rt(t.target),Mt(e);return}Rt(),u==="open"&&(rt(t.target),e.layout.toggleSidebar(),Ee=performance.now()+Pe),u==="files"&&(Eo(),rt(t.target),Ee=performance.now()+Pe),r&&u==="none"&&rt(t.target)}}function rt(e){let t=Ke(),a=t!==null&&t.contains(e)?t:z()??null;co(e,js,a),st=e}function Ge(){ye=0,He=!1,ke=[],fe="drawer",Ta=!1,va()}function ct(){let e=z();return e!==null&&getComputedStyle(e).direction==="rtl"}function Oo(e,t){F(e,"dsh-web-mobile: sidebar swipe gestures",()=>{Eo=t;let a=()=>window.innerWidth||document.documentElement.clientWidth||0,n=d=>{if(st=null,va(),!(d.pointerType!=="touch"&&d.pointerType!=="pen")){if(ye!==0&&ye!==d.pointerId){Oe(e);return}ol(d,ct(),a())}},o=d=>{if(d.pointerId===ye){if(Ot()||Ca()){Oe(e);return}if(He)vo(d),wo(e,d.clientX-lt);else{if(So()){Ge();return}il(d)&&(vo(d),wo(e,d.clientX-lt))}}},i=d=>{d.pointerId===ye&&rl(e,d,ct(),a())},r=d=>{d.pointerId===ye&&Oe(e)},c=d=>{if(st===null||!(d.target instanceof Element))return;let u=d.target.closest('[data-mobile-nav="backdrop"], [data-mobile-nav="fab"]');u!==null&&!u.contains(st)||it(d)&&(d.stopPropagation(),d.preventDefault(),st=null)},h=()=>{document.hidden&&Oe(e)},p=d=>{if(ye!==0){if(d.touches.length!==1||!d.cancelable||document.hidden){Oe(e);return}He&&d.preventDefault()}};document.addEventListener("pointerdown",n,!0),document.addEventListener("pointermove",o,!0),document.addEventListener("pointerup",i,!0),document.addEventListener("pointercancel",r,!0),document.addEventListener("click",c,!0),document.addEventListener("touchmove",p,{capture:!0,passive:!1});let s=()=>Oe(e);return document.addEventListener("visibilitychange",h),window.addEventListener("blur",s),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("pointermove",o,!0),document.removeEventListener("pointerup",i,!0),document.removeEventListener("pointercancel",r,!0),document.removeEventListener("click",c,!0),document.removeEventListener("touchmove",p,{capture:!0}),document.removeEventListener("visibilitychange",h),window.removeEventListener("blur",s),je!==0&&(cancelAnimationFrame(je),je=0),Oe(e,!0)}})}var Po=12,$e=null,sl='button[data-dsh-taskboard-entry], button[data-dsh-ssh-entry], [class*="newSession"], [class*="sessionRow"], [class*="searchResultRow"], [class*="searchResultWorkspace"], [class*="panelRow"]';function pt(e){Ro(e)||e.layout.toggleSidebar()}function No(e){F(e,"dsh-web-mobile: drawer close (Escape + navigate)",()=>{let t=()=>{pt(e)},a=()=>{let L=z();return L!==null&&!L.hasAttribute("data-sidebar-collapsed")},n=L=>{L.key==="Escape"&&document.querySelector('[aria-modal="true"]')===null&&a()&&t()},o=()=>document.querySelector('[data-mobile-nav="frame"] > [class*="sidebarCol"]'),i=L=>{if(document.querySelector('[aria-modal="true"]')!==null||!a()||!(L instanceof Element))return!1;let O=o();return O===null||!O.contains(L)||L.closest('[class*="sessionRow"] button')!==null||L.closest('button[class*="panelRow"][aria-haspopup="menu"]')!==null?!1:L.closest(sl)!==null},r=L=>!(L instanceof Element&&L.closest("[data-dsha-session-select]")!==null)&&i(L),c=0,h="",p=null,s=null,d=L=>{if(!L.isTrusted)return;let O=L.target;O instanceof Element&&O.closest('[class*="sessionRow"] [class*="_title"]')!==null&&(L.preventDefault(),L.stopPropagation())},u=()=>o()?.querySelector('[role="treeitem"][aria-selected="true"]')?.querySelector('[class*="_title"]')?.textContent?.trim()??null,f=()=>{p?.disconnect(),p=null,s!==null&&window.clearTimeout(s),s=null,h=""},w=()=>{f(),h=u()??"";let L=o();L!==null&&(p=new MutationObserver(()=>{if(!a()){f();return}let O=u();O!==null&&O!==h&&(f(),t())}),p.observe(L,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["aria-selected"]}),s=window.setTimeout(f,2e3))},y=L=>e.sessions.list.getSnapshot().byId[L]!==void 0,k=(L,O)=>{if($e===null||!ya($e,{x:O.clientX,y:O.clientY},Po))return null;let I=po(ho(L),y);return I===null||se(e.sessions.list.getSnapshot())===I?null:I},x=null,C=!1,_=0,b=()=>{C=!0,x?.(),x=null,_!==0&&(window.clearTimeout(_),_=0)},E=L=>{b(),C=!1;let O=()=>{C||(b(),a()&&t())};x=e.sessions.list.subscribe(()=>{se(e.sessions.list.getSnapshot())===L&&(_!==0&&window.clearTimeout(_),_=window.setTimeout(()=>{_=0,O()},0))})},m=0,l=L=>{m=performance.now(),$e=L.pointerType==="touch"||L.pointerType==="pen"?{x:L.clientX,y:L.clientY}:null},A=L=>{let O=L.target;if(xa()||it(L))return;if(O instanceof Element&&O.closest('[data-mobile-nav="backdrop"]')!==null){a()&&t();return}let I=O instanceof Element?O.closest('[role="treeitem"][data-dsha-session-select]'):null;if(I!==null&&L.detail>0&&i(O)){if(L.defaultPrevented||$e!==null&&(performance.now()-m>=500||!ya($e,{x:L.clientX,y:L.clientY},Po)))return;L.preventDefault(),L.stopPropagation(),f(),b(),c=performance.now(),I.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,view:window,detail:0}));return}performance.now()-c<500||r(O)&&t()},T=L=>{if(xa()||it(L)||L.pointerType!=="touch"&&L.pointerType!=="pen")return;let O=L.target;if(!(O instanceof Element)||!r(O))return;let I=O.closest('[role="treeitem"]');if(I!==null){if(c=performance.now(),I.getAttribute("aria-selected")==="true")t();else{let N=k(I,L);N===null?(b(),w()):(f(),Jn(e.sessions)?(E(N),e.sessions.open(N)):(b(),w()))}return}},M=()=>{a()&&t()};return document.addEventListener("dsha-session-open",M),document.addEventListener("dblclick",d,!0),document.addEventListener("keydown",n,!0),document.addEventListener("click",A,!0),document.addEventListener("pointerdown",l,!0),document.addEventListener("pointerup",T,!0),()=>{f(),b(),$e=null,document.removeEventListener("dsha-session-open",M),document.removeEventListener("dblclick",d,!0),document.removeEventListener("keydown",n,!0),document.removeEventListener("click",A,!0),document.removeEventListener("pointerdown",l,!0),document.removeEventListener("pointerup",T,!0)}})}var La=!1,Ma=!1,Pt=qn({requestFrame:e=>{let t=0;return t=requestAnimationFrame(()=>{t=0,e()}),()=>{t!==0&&cancelAnimationFrame(t)}}});function Io(e){return La?()=>{}:(La=!0,F(e,"dsh-web-mobile: DOM reconciler",()=>{let t=new MutationObserver(a=>{let n=new Set;for(let o of a)(o.target instanceof Element?o.target:o.target.parentElement)?.closest("[data-chat-flow]")||n.add(zn(o));n.size>0&&Pt.note(n)});return t.observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0,characterData:!0,attributeFilter:["style","class","data-phase","data-sidebar-collapsed","data-aionui-explorer-open","data-aionui-preview-open","data-mobile-preview-full"]}),Pt.activate(),()=>{t.disconnect(),Pt.deactivate()}}),()=>{La=!1})}function Q(e){return Pt.register(e)}function Ho(e,t){if(Ma)return()=>{};Ma=!0;let a=e.locale.bind($),n=[Q(Xn(a)),Q(Vn()),Q(jn()),Q($n()),Q(Zn(a,()=>pt(e),t)),Q(t.task),Q(Yn()),Q(ao(e)),Q(St(e)),Q(lo())];return()=>{for(let o of n)o();Ma=!1}}var ht="dsh-mobile-visible-band";var Fo="data-mobile-nav-ios",Ra="width=device-width, initial-scale=1, viewport-fit=cover",zo="--dsh-web-mobile-vh",Oa=()=>document.querySelector('meta[name="viewport"]');function qo(){let e=null,t=null,a=!1,n=()=>{let c=Oa();c!==null&&(e===null&&(e=c.content),!(a||c.content===Ra)&&(a=!0,c.content=Ra,a=!1))},o=new MutationObserver(n),i=()=>{let c=Oa();c!==t&&(t!==null&&o.disconnect(),t=c,c!==null&&o.observe(c,{attributes:!0,attributeFilter:["content"]}))},r=new MutationObserver(()=>{i(),n()});return r.observe(document.head,{childList:!0}),i(),n(),()=>{o.disconnect(),r.disconnect();let c=Oa();c!==null&&e!==null&&c.content===Ra&&(c.content=e)}}function Do(){let e=document.documentElement,t=0,a=0,n="",o="",i=0,r=0,c=p=>{e.style.setProperty("--dsha-mobile-visible-vh",p),document.dispatchEvent(new CustomEvent(ht))},h=()=>{let p=window.innerHeight,s=window.innerWidth,d=window.visualViewport,f=`${Math.max(1,Math.min(p,d?.height??p))}px`,w=`${d?.offsetTop??0}px`;if(i=f===o?i+1:0,o=f,i>=2&&e.style.getPropertyValue("--dsha-mobile-visible-vh")!==f?c(f):i<2&&r===0&&(r=requestAnimationFrame(()=>{r=0,h()})),e.style.getPropertyValue("--dsha-mobile-viewport-top")!==w&&e.style.setProperty("--dsha-mobile-viewport-top",w),t===0||p>t||s!==a){t=p,a=s;let y=`${p}px`;y!==n&&(n=y,e.style.setProperty(zo,y))}};return h(),window.addEventListener("resize",h),window.visualViewport?.addEventListener("resize",h),window.visualViewport?.addEventListener("scroll",h),()=>{window.removeEventListener("resize",h),window.visualViewport?.removeEventListener("resize",h),window.visualViewport?.removeEventListener("scroll",h),r!==0&&cancelAnimationFrame(r),r=0,e.style.removeProperty("--dsha-mobile-visible-vh"),e.style.removeProperty("--dsha-mobile-viewport-top"),n="",e.style.removeProperty(zo)}}function Bo(e){if(!e)return;let t=document.documentElement;return t.setAttribute(Fo,""),()=>{t.removeAttribute(Fo)}}var ll='[data-dsh-responsive-part="sidebar-toggle"]:not([data-mobile-nav])',Wo='[data-mobile-nav="dismiss-shadow"]';function dl(){if(typeof document>"u")return;let e=document.querySelector(Wo),t=document.querySelector(ll),a=t?.closest('[data-pane="sidebar"]')??null;if(t===null||a===null){e?.remove();return}if(e!==null&&e.parentElement===a&&a.firstElementChild===e)return;let n=e??document.createElement("span");e===null&&(n.setAttribute("data-mobile-nav","dismiss-shadow"),n.setAttribute("data-dsh-responsive-part","sidebar-toggle"),n.setAttribute("aria-hidden","true"),n.style.setProperty("display","none","important")),a.insertBefore(n,a.firstElementChild)}function Vo(){if(Pa)return()=>{};Pa=!0;let e=null,t=Q({name:"frame-marker",scopes:["*"],ensure:()=>{e=pa(),e!==null&&!e.hasAttribute("data-mobile-nav")&&e.setAttribute("data-mobile-nav","frame"),dl()},dispose:()=>{e!==null&&(e.removeAttribute("data-mobile-nav"),e.removeAttribute("data-mobile-preview-full"),e.removeAttribute("data-aionui-explorer-open"),e.removeAttribute("data-aionui-preview-open")),typeof document<"u"&&document.querySelector(Wo)?.remove(),e=null}}),a=Q(Fn());return()=>{a(),t(),Pa=!1}}var Pa=!1;function jo(e){F(e,"dsh-web-mobile: status bar theme + viewport + zoom guard",()=>{let t=document.createElement("meta");t.name="theme-color";let a=()=>getComputedStyle(document.body).backgroundColor,n=typeof CSS<"u"&&typeof CSS.supports=="function"?h=>CSS.supports(h):null;t.content=a(),t.parentElement===null&&document.head.appendChild(t);let o=new MutationObserver(()=>{t.content=a()});o.observe(document.body,{attributes:!0,attributeFilter:["data-ds-dark-theme"]});let i=qo(),r=Bo(Be(navigator,n)),c=Do();return()=>{c(),o.disconnect(),i(),t.remove(),r?.()}})}var Nt="data-mobile-nav-selecting";function cl(){let e=window.getSelection();if(e===null||e.isCollapsed)return!1;let t=e.anchorNode;if(t===null)return!1;let a=t instanceof HTMLElement?t:t.parentElement;return a===null||a.closest("[data-composer-card]")!==null?!1:a.closest("[data-phase]")!==null}function Uo(e){F(e,"dsh-web-mobile: selection chrome yield",()=>{if(typeof document>"u")return;let t=document.documentElement,a=()=>{let n=cl();n!==t.hasAttribute(Nt)&&(n?t.setAttribute(Nt,""):t.removeAttribute(Nt))};return document.addEventListener("selectionchange",a),a(),()=>{document.removeEventListener("selectionchange",a),t.removeAttribute(Nt)}})}var Go='[data-mobile-nav="frame"] button[class*="_trigger"][aria-haspopup="tree"][aria-expanded]:not([class*="_switcherTrigger"])',pl='[class*="ZKlsPq_root"], [class*="ZKlsPq_menu"], [class*="h8S2Va_root"], [class*="h8S2Va_menu"]',hl=800,ul=1e3,Ko=["mouseover","mouseout","mouseenter","mouseleave","pointerout","pointerleave"];function $o(e){F(e,"dsh-web-mobile: lineage chip touch toggle",()=>{if(typeof PointerEvent>"u")return;let t=0,a=()=>{t=Date.now()+hl},n=null,o=0,i=p=>{if(p.pointerType!=="touch"&&p.pointerType!=="pen")return;a();let s=p.target;if(!(s instanceof Element))return;let d=s.closest(Go);if(d===null)return;let u=d.getAttribute("aria-expanded")==="true";n=null,d.dispatchEvent(new KeyboardEvent("keydown",{key:u?"Escape":"ArrowDown",bubbles:!0,cancelable:!0})),u||d.click(),n=d,o=Date.now()+ul},r=p=>{if(n===null)return;if(Date.now()>=o){n=null;return}let s=p.target;s instanceof Element&&s.closest(Go)===n&&(n=null,p.stopPropagation())},c=p=>{p.pointerType!=="touch"&&p.pointerType!=="pen"||a()},h=p=>{if(Date.now()>=t||!p.isTrusted)return;let s=p.target;s instanceof Element&&s.closest(pl)!==null&&p.stopImmediatePropagation()};document.addEventListener("pointerdown",c,!0),document.addEventListener("pointerup",i,!0),document.addEventListener("click",r,!0);for(let p of Ko)document.addEventListener(p,h,!0);return()=>{document.removeEventListener("pointerdown",c,!0),document.removeEventListener("pointerup",i,!0),document.removeEventListener("click",r,!0);for(let p of Ko)document.removeEventListener(p,h,!0)}})}var ml="[data-composer-card]",Na="[data-composer-input]",fl='button, [role="button"], [role="option"], [role="menuitem"], [role="combobox"], [aria-haspopup], select, a[href], label, input',_e="data-mobile-nav-focus-shadow";function Xo(e){F(e,"dsh-web-mobile: composer keyboard guard",()=>{let t=Be(navigator,typeof CSS<"u"&&typeof CSS.supports=="function"?CSS.supports.bind(CSS):null),a=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches;if(!t&&!a)return;let n=0,o=()=>{window.clearTimeout(n),n=0;let c=document.querySelector(`[${_e}]`);if(c===null)return;c.removeAttribute(_e);let h=c;Object.prototype.hasOwnProperty.call(c,"focus")&&delete h.focus},i=c=>{let h=c.target;if(!(h instanceof Element)||typeof h.closest!="function")return;let p=h.closest(ml);if(p===null)return;let s=p.querySelector(Na);if(s===null)return;if(h.closest(Na)!==null){o();return}let d=h.closest(fl);if(d===null||!p.contains(d)){o();return}o(),s.setAttribute(_e,""),Object.defineProperty(s,"focus",{configurable:!0,writable:!0,value:function(){}}),window.clearTimeout(n),n=window.setTimeout(o,700)},r=c=>{if(n===0)return;let h=c.target;h instanceof HTMLElement&&h.closest(Na)!==null&&h.blur()};return document.addEventListener("pointerdown",i,!0),document.addEventListener("touchstart",i,!0),document.addEventListener("mousedown",i,!0),document.addEventListener("focusin",r,!0),()=>{document.removeEventListener("pointerdown",i,!0),document.removeEventListener("touchstart",i,!0),document.removeEventListener("mousedown",i,!0),document.removeEventListener("focusin",r,!0),o()}})}var bl=24;function gl(e){let{seatBottom:t,viewportHeight:a,scale:n,scrollY:o,offsetTop:i}=e;if(!Number.isFinite(t)||!Number.isFinite(a)||!Number.isFinite(n)||Math.abs(n-1)>.01||!Number.isFinite(o)||!Number.isFinite(i)||Math.abs(o-i)>bl)return 0;let r=t-a;return r>0?r:0}var Zo='[data-mobile-nav="frame"] [class*="_composerSeat"]',Yo="[data-composer-input]";function Qo(e){F(e,"dsh-web-mobile: composer keyboard lift",()=>{if(!Be(navigator,typeof CSS<"u"&&typeof CSS.supports=="function"?CSS.supports.bind(CSS):null))return;let t=window.visualViewport;if(!t)return;let a=null,n=0,o=0,i=()=>{if(o=0,a===null||!a.isConnected)return;let s=gl({seatBottom:a.getBoundingClientRect().bottom+n,viewportHeight:t.height,scale:t.scale,scrollY:window.scrollY,offsetTop:t.offsetTop});n=s,a.style.transform=s>0?`translateY(${-s}px)`:""},r=()=>{o===0&&(o=requestAnimationFrame(i))},c=()=>{t.removeEventListener("resize",r),t.removeEventListener("scroll",r),window.removeEventListener("scroll",r),o!==0&&(cancelAnimationFrame(o),o=0),a!==null&&(a.style.transform=""),a=null,n=0},h=s=>{let d=s.target;if(!(d instanceof Element)||d.closest(Yo)===null)return;c();let u=document.querySelector(Zo);u!==null&&(a=u,t.addEventListener("resize",r),t.addEventListener("scroll",r),window.addEventListener("scroll",r,{passive:!0}),r())},p=s=>{let d=s.target;if(!(d instanceof Element)||d.closest(Yo)===null)return;let u=s.relatedTarget;u instanceof Element&&u.closest(Zo)!==null||c()};return document.addEventListener("focusin",h,!0),document.addEventListener("focusout",p,!0),()=>{document.removeEventListener("focusin",h,!0),document.removeEventListener("focusout",p,!0),c()}})}function Jo(e){let{visibleHeight:t,headerBottom:a,seatHeight:n,seatBottom:o,scrollY:i,offsetTop:r}=e;for(let d of[t,a,n,o,i,r])if(!Number.isFinite(d))return 0;if(Math.abs(i-r)>24)return 0;let c=Math.max(0,t),h=Math.max(0,c-Math.max(0,n)),p=Math.max(0,a-h),s=Math.max(0,o-c);return p+s}function ei(e,t){return Number.isFinite(t)?e?t>0:t>=1:!1}var ut="data-mobile-nav-composer-tight",wl='[class*="_composerSeat"]',vl='header:has([class*="_headerLeading"])';function ti(e){F(e,"dsh-web-mobile: composer clearance",()=>{let t=!1,a=0,n=0,o=()=>{t=!1,a=0,z()?.removeAttribute(ut)},i=()=>{n=0;let c=z();if(c===null){o();return}let h=c.querySelector(wl),p=c.querySelector(vl),s=h?.getBoundingClientRect()??null;if(h===null||p===null||s===null||s.width===0||s.height===0){o();return}t||(a=s.height);let d=window.visualViewport,u=Jo({visibleHeight:Math.min(window.innerHeight,d?.height??window.innerHeight),headerBottom:p.getBoundingClientRect().bottom,seatHeight:a>0?a:s.height,seatBottom:s.bottom,scrollY:window.scrollY,offsetTop:d?.offsetTop??0});t=ei(t,u),t?c.hasAttribute(ut)||c.setAttribute(ut,""):c.hasAttribute(ut)&&c.removeAttribute(ut)},r=()=>{n===0&&(n=requestAnimationFrame(i))};return window.addEventListener("resize",r),window.addEventListener("orientationchange",r),window.visualViewport?.addEventListener("resize",r),window.visualViewport?.addEventListener("scroll",r),document.addEventListener("focusin",r,!0),document.addEventListener("focusout",r,!0),r(),()=>{window.removeEventListener("resize",r),window.removeEventListener("orientationchange",r),window.visualViewport?.removeEventListener("resize",r),window.visualViewport?.removeEventListener("scroll",r),document.removeEventListener("focusin",r,!0),document.removeEventListener("focusout",r,!0),n!==0&&(cancelAnimationFrame(n),n=0),o()}})}function ai(e){F(e,"dsh-web-mobile: document scroll lock",()=>{let t=window.scrollBy.bind(window),a=window.scrollTo.bind(window),n=()=>{(window.scrollX!==0||window.scrollY!==0)&&a(0,0)},o=((...c)=>{n()}),i=((...c)=>{n()}),r=()=>{(window.scrollX!==0||window.scrollY!==0)&&a(0,0)};return window.scrollBy=o,window.scrollTo=i,window.addEventListener("scroll",r,{passive:!0}),document.addEventListener("scroll",r,!0),r(),()=>{window.scrollBy=t,window.scrollTo=a,window.removeEventListener("scroll",r),document.removeEventListener("scroll",r,!0)}})}var ni={reservePx:0,bandPx:0};function oi(e){let{visibleHeight:t,headerHeight:a,frameBottom:n,seatBottom:o,framePadding:i}=e;for(let s of[t,a,n,o,i])if(!Number.isFinite(s))return ni;if(t<=0||a<0)return ni;let r=Math.max(0,t-o),c=Math.max(0,o-n),h=r+c+Math.max(0,i),p=Math.max(0,t-a-h);return{reservePx:h,bandPx:p}}function ii(e){return!Number.isFinite(e)||e<=0?0:Math.min(e*.6,520)}function ri(e,t,a,n){return!t||!Number.isFinite(a)||a<=0?!1:e||!Number.isFinite(n)||n<=0?!0:a>n}function si(e){let{fieldTop:t,fieldBottom:a,bodyTop:n,bodyBottom:o,scrollTop:i,scrollHeight:r,clientHeight:c,visibleTop:h,visibleBottom:p}=e;for(let k of[t,a,n,o,i,r,c])if(!Number.isFinite(k))return i;let s=h===void 0||!Number.isFinite(h)?n:Math.max(n,h),d=p===void 0||!Number.isFinite(p)?o:Math.min(o,p);if(d-s<1)return i;let u=Math.max(0,r-c),f=Math.max(0,d-s),w=Math.min(8,f/2),y=i;return t<s+w?y=i-(s+w-t):a>d-w&&(y=i+(a-(d-w))),Math.min(Math.max(y,0),u)}var mt="data-mobile-nav-question-full",Ia="--dsha-mobile-question-reserve",xl="question-expand",yl='[class*="_frame"][style*="--dsh-composer-side-clearance"], [class*="_frame"]',kl='[class*="_headerActions"]',li='[class*="_body"]',El='[class*="_fieldInput"]',_l='[data-question-key] [class*="_card"]',Tl='[class*="_footer"]',di='[class*="_composerSeat"]',Sl="--dsha-mobile-visible-vh",Cl="--mobile-nav-header-h",Al=['<svg class="dsh-web-mobile-question-expand" viewBox="0 0 16 16" fill="none" aria-hidden="true">','<path d="M6 2H2v4M10 2h4v4M6 14H2v-4M10 14h4v-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',"</svg>",'<svg class="dsh-web-mobile-question-collapse" viewBox="0 0 16 16" fill="none" aria-hidden="true">','<path d="M2 6h4V2M14 6h-4V2M2 10h4v4M14 10h-4v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',"</svg>"].join(""),ci=e=>{let t=document.documentElement.style.getPropertyValue(e).trim(),a=Number.parseFloat(t);return Number.isFinite(a)?a:Number.NaN};function pi(e){let t=e.locale.bind($);F(e,"dsh-web-mobile: question fullscreen",()=>{let a=!1,n=!1,o=null,i=null,r="",c=0,h=null,p=null,s=m=>(h!==null&&h.isConnected&&m.contains(h)||(h=m.querySelector(di)),h),d=()=>{let m=z();if(m===null)return null;let A=s(m)??m;return p!==null&&p.isConnected&&A.contains(p)||(p=A.querySelector(yl)),p},u=()=>t(n?"questionCollapse":"questionExpand"),f=()=>{if(o===null)return;let m=u();o.getAttribute("aria-label")!==m&&(o.setAttribute("aria-label",m),o.title=m);let l=n?"true":"false";o.getAttribute("aria-expanded")!==l&&o.setAttribute("aria-expanded",l)},w=()=>{a=!1,n=!1,c!==0&&(cancelAnimationFrame(c),c=0);let m=z();m!==null&&m.hasAttribute(mt)&&m.removeAttribute(mt),i?.style.removeProperty(Ia),i=null,r="",f()},y=()=>{let m=document.activeElement;if(!(m instanceof HTMLElement)||!m.matches(El))return;let l=m.closest(_l),A=m.closest(li),T=l!==null&&l.scrollHeight>l.clientHeight+1?l:A;if(T===null)return;let M=T===l?l.querySelector(":scope > "+Tl):null,O=m.getBoundingClientRect(),I=T.getBoundingClientRect(),N=M?.getBoundingClientRect().top??Number.NaN,H={top:I.top,bottom:Number.isFinite(N)?Math.min(I.bottom,N):I.bottom},W=window.visualViewport,G=W?.offsetTop??Number.NaN,te=W==null?Number.NaN:W.offsetTop+W.height,de=si({fieldTop:O.top,fieldBottom:O.bottom,bodyTop:H.top,bodyBottom:H.bottom,scrollTop:T.scrollTop,scrollHeight:T.scrollHeight,clientHeight:T.clientHeight,visibleTop:G,visibleBottom:te});Math.abs(de-T.scrollTop)>=1&&(T.scrollTop=de)},k=()=>{c=0;let m=z(),l=d();if(m===null||l===null){w();return}let A=m.querySelector(di),T=l.getBoundingClientRect(),M=A?.getBoundingClientRect()??null,L=getComputedStyle(l),O=ci(Sl),I=oi({visibleHeight:O,headerHeight:ci(Cl),frameBottom:T.bottom,seatBottom:M===null?Number.NaN:M.bottom,framePadding:Number.parseFloat(L.paddingTop)+Number.parseFloat(L.paddingBottom)}),N=ri(n,a,I.bandPx,ii(O)),H=`${Math.round(I.reservePx)}px`;i!==l&&(i?.style.removeProperty(Ia),i=l,r=""),r!==H&&(r=H,l.style.setProperty(Ia,H)),N!==m.hasAttribute(mt)&&(N?m.setAttribute(mt,""):m.removeAttribute(mt)),n=N,f(),n||(a=!1)},x=()=>{c===0&&(c=requestAnimationFrame(()=>{c=0,y(),a&&k()}))},C=()=>{a=!n,c!==0&&(cancelAnimationFrame(c),c=0),k(),n||(a=!1)},_=m=>{let l=m.querySelector(kl);if(l!==null){if(o===null){let A=document.createElement("button");A.type="button",A.dataset.mobileNav=xl,A.innerHTML=Al,A.addEventListener("click",C),o=A}o.parentElement!==l&&l.insertBefore(o,l.lastElementChild),f()}},E=Q({name:"question-fullscreen",scopes:["*"],ensure:()=>{let m=d();if(m===null){w();return}if(m.querySelector(li)===null){o?.remove(),w();return}_(m),a&&x()},dispose:()=>{w(),o!==null&&(o.removeEventListener("click",C),o.remove(),o=null)}});return window.addEventListener("resize",x),window.addEventListener("orientationchange",x),window.visualViewport?.addEventListener("resize",x),document.addEventListener("focusin",x,!0),document.addEventListener("focusout",x,!0),document.addEventListener(ht,x),x(),()=>{window.removeEventListener("resize",x),window.removeEventListener("orientationchange",x),window.visualViewport?.removeEventListener("resize",x),document.removeEventListener("focusin",x,!0),document.removeEventListener("focusout",x,!0),document.removeEventListener(ht,x),E()}})}var Ha='[class*="_add"]',Ll="[data-trigger-menu]",ui="[data-composer-input]",Ml=e=>{let t=e.getBoundingClientRect();return t.width>0&&t.height>0&&e.getClientRects().length>0},Fa=()=>{for(let e of document.querySelectorAll(Ll))if(Ml(e))return e;return null},mi=()=>{let e=document.querySelector(ui);return e instanceof HTMLElement?e:null},hi=()=>{let e=mi();e!==null&&document.activeElement===e&&e.blur()},Rl=()=>{let e=mi();e!==null&&e.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",keyCode:27,which:27,bubbles:!0,cancelable:!0}))};function fi(e){F(e,"dsh-web-mobile: composer plus toggle",()=>{let t=!1,a=[],n=()=>{for(let h of a)window.clearTimeout(h);a=[]},o=h=>{let p=h.target;t=p instanceof Element&&p.closest(Ha)!==null&&Fa()!==null},i=h=>{let p=h.target;p instanceof Element&&p.closest(Ha)!==null&&hi()},r=h=>{let p=t;t=!1;let s=h.target;if(!(!(s instanceof Element)||s.closest(Ha)===null)){p&&Fa()!==null&&Rl(),n();for(let d of[120,320,640])a.push(window.setTimeout(()=>{Fa()!==null&&hi()},d))}},c=h=>{let p=h.target;p instanceof Element&&p.closest(ui)!==null&&n()};return document.addEventListener("pointerdown",i,!0),document.addEventListener("pointerdown",c,!0),document.addEventListener("click",o,!0),document.addEventListener("click",r,!1),()=>{n(),document.removeEventListener("pointerdown",i,!0),document.removeEventListener("pointerdown",c,!0),document.removeEventListener("click",o,!0),document.removeEventListener("click",r,!1)}})}var Ol='[class*="heroWorkspaceRow"] > button[aria-haspopup="menu"]',Pl='[role="menu"]';function bi(e){F(e,"dsh-web-mobile: workspace chip toggle",()=>{let t=null,a=i=>i instanceof Element?i.closest(Ol):null,n=i=>{t=null;let r=a(i.target);r!==null&&r.getAttribute("aria-expanded")==="true"&&document.querySelector(Pl)!==null&&(t=r)},o=i=>{let r=t;t=null,!(r===null||a(i.target)!==r)&&i.stopPropagation()};return document.addEventListener("pointerdown",n,!0),document.addEventListener("click",o,!0),()=>{t=null,document.removeEventListener("pointerdown",n,!0),document.removeEventListener("click",o,!0)}})}var Nl="[data-team-action]",Il='[data-team-action] > button[aria-haspopup="dialog"]',Hl="[data-team-panel]";function gi(e){F(e,"dsh-web-mobile: team chip toggle",()=>{let t=null,a=i=>i instanceof Element?i.closest(Il):null,n=i=>{t=null;let r=a(i.target);r!==null&&r.getAttribute("aria-expanded")==="true"&&document.querySelector(Nl)!==null&&document.querySelector(Hl)!==null&&(t=r)},o=i=>{let r=t;t=null,!(r===null||a(i.target)!==r)&&(document.body.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0})),i.stopPropagation())};return document.addEventListener("pointerdown",n,!0),document.addEventListener("click",o,!0),()=>{t=null,document.removeEventListener("pointerdown",n,!0),document.removeEventListener("click",o,!0)}},_t)}var wi='[class*="_7KE1Ra_trigger"]',vi='[class*="_7KE1Ra_menu"]',Fl="[data-composer-card]",It=8,xi=[0,60,200];function yi(e){F(e,"dsh-web-mobile: model menu anchor",()=>{let t=0,a=null,n=null,o=[],i=null,r=null,c=null,h=null,p=()=>{let l=h;h=null,l!==null&&l.el.style.left===l.value&&(l.el.style.left=l.original)},s=l=>{if(l===null)return null;let A=n?.get(l);if(A!==void 0)return A;let T=l.getBoundingClientRect(),M=T.width>0&&T.height>0?T:null;return n?.set(l,M),M},d=()=>{for(let l of document.querySelectorAll(vi))if(s(l)!==null)return l;return null},u=l=>{let A=s(l);if(A===null)return;let T=A.width,M=document.documentElement.clientWidth,L=Math.max(It,M-T-It),O=s(r),I=s(c),N=O===null?null:O.right-T,H;if(N!==null&&N>=It&&N<=L)H=N;else if(I!==null)H=I.left+(I.width-T)/2;else return;let W=`${Math.round(Math.min(Math.max(H,It),L))}px`;h!==null&&h.el!==l&&p(),h===null?h={el:l,value:W,original:l.style.left}:h.value=W,l.style.left!==W&&(l.style.left=W)},f=()=>{i=d(),r=i===null?null:document.querySelector(wi),c=i===null?null:document.querySelector(Fl),i!==null&&u(i)},w=()=>{if(i!==null){if(s(i)===null){p(),i=null,r=null,c=null;return}u(i)}},y=l=>{a=l,t===0&&(t=window.requestAnimationFrame(()=>{t=0;let A=a;a=null,n=new Map;try{A!==null&&A()}finally{n=null}}))},k=()=>{y(f);for(let l of xi)o.push(window.setTimeout(()=>y(f),l));for(;o.length>xi.length*2;){let l=o.shift();l!==void 0&&window.clearTimeout(l)}},x=l=>{let A=l.target;return A instanceof Element?A.closest(wi)!==null||A.closest(vi)!==null:!1},C=l=>{x(l)&&k()},_=l=>{x(l)&&k()},b=l=>{x(l)&&k()},E=l=>{x(l)&&k()},m=()=>{y(w)};return document.addEventListener("pointerdown",C,!0),document.addEventListener("keydown",_,!0),document.addEventListener("focusin",b,!0),document.addEventListener("click",E,!0),window.addEventListener("resize",m),document.addEventListener("scroll",m,!0),()=>{document.removeEventListener("pointerdown",C,!0),document.removeEventListener("keydown",_,!0),document.removeEventListener("focusin",b,!0),document.removeEventListener("click",E,!0),window.removeEventListener("resize",m),document.removeEventListener("scroll",m,!0),t!==0&&window.cancelAnimationFrame(t),a=null,n=null;for(let l of o)window.clearTimeout(l);o.length=0,p(),i=null,r=null,c=null}})}var Ht=new Set,Ft=null;function zt(e){if(Ft===null){let a=HTMLInputElement.prototype,n=Object.getOwnPropertyDescriptor(a,"focus"),o=a.focus;if(typeof o!="function"||n?.configurable===!1||!n&&!Object.isExtensible(a))return()=>{};let i=function(c){for(let h of Ht)if(h.shouldSkip(this))return;o.call(this,c)};try{Object.defineProperty(a,"focus",{configurable:!0,writable:!0,enumerable:n?.enumerable??!1,value:i})}catch{return()=>{}}Ft=()=>{if(Object.getOwnPropertyDescriptor(a,"focus")?.value===i)try{n?Object.defineProperty(a,"focus",n):delete a.focus}catch{}}}let t={shouldSkip:e};return Ht.add(t),()=>{if(Ht.delete(t)&&Ht.size===0){let a=Ft;Ft=null,a?.()}}}var ki='[data-shortcut-modal="shortcuts"] [data-modal-autofocus]';function Ei(e){F(e,"dsh-web-mobile: shortcut modal keyboard guard",()=>{let t=new WeakSet(document.querySelectorAll(ki)),a=new WeakSet,n=zt(o=>{if(o.matches(ki)){if(!t.has(o)&&o.hasAttribute("data-dsh-automatic-focus")){if(!a.has(o)){a.add(o),Promise.resolve().then(()=>t.add(o));let i=o.closest('[role="dialog"][aria-modal="true"]');i!==null&&!i.contains(document.activeElement)&&i.focus({preventScroll:!0})}return!0}t.add(o)}return!1});return()=>n()})}var zl='[data-menu-material], [class*="_7KE1Ra_menu"]',ql='[data-menu-material] input[role="searchbox"], input[role="searchbox"][aria-controls$="-models"]',Dl=2e3;function _i(e){F(e,"dsh-web-mobile: model menu keyboard guard",()=>{let t=null,a=0,n=()=>{t===null&&(t=zt(r=>r.matches(ql)))},o=()=>{t?.(),t=null},i=()=>{n(),window.clearTimeout(a),a=window.setTimeout(()=>{document.querySelector(zl)===null&&o()},Dl)};return document.addEventListener("pointerdown",i,!0),()=>{document.removeEventListener("pointerdown",i,!0),window.clearTimeout(a),o()}})}function Ti(e){return e.insideOpen||e.onInteractive?"ignore":"open"}var Bl="li[data-plugin-package], li[data-plugin-row], li[data-plugin-item]",Wl='button[class*="_cardOpen"], button[class*="_rowOpen"]',Vl='button, a, input, select, textarea, [role="switch"], [role="button"], [role="tab"], [contenteditable="true"]';function Si(e){F(e,"dsh-web-mobile: plugin card tap",()=>{let t=a=>{let n=a.target;if(!(n instanceof Element))return;let o=n.closest(Bl);if(o===null)return;let i=o.querySelector(Wl);!(i instanceof HTMLButtonElement)||Ti({insideOpen:i.contains(n),onInteractive:n.closest(Vl)!==null})==="ignore"||(a.preventDefault(),i.click())};return document.addEventListener("click",t,!0),()=>document.removeEventListener("click",t,!0)})}function Ci(e,t){let a=0,n=!1;return{schedule(o){n||(n=!0,a=e(()=>{n=!1,o()}))},cancel(){n&&(t(a),n=!1)}}}function Ai(e){e.effect(()=>{let t=window.matchMedia(Re),a='[class*="irow"]:not([class*="irowActions"]):not([class*="irowTrailing"])',n={"white-space":"nowrap",overflow:"hidden","text-overflow":"ellipsis","max-width":"100%"},o=[{pick:x=>x,props:{"flex-wrap":"wrap","align-items":"center",gap:"4px 10px"}},{pick:x=>x.children[0]??null,props:{flex:"1 1 100%","max-width":"100%","min-width":"0"}},{pick:x=>x.querySelector('[class*="spec"]'),props:n},{pick:x=>x.querySelector('[class*="nm"]'),props:n}],i=new WeakMap,r=(x,C)=>{let _=i.get(x);_===void 0&&i.set(x,_=new Map);for(let[b,E]of Object.entries(C)){let m="important",l=x.style.getPropertyValue(b),A=x.style.getPropertyPriority(b);if(l===E&&A===m)continue;let T=_.get(b),M=T!==void 0&&T.value===l&&T.priority===A;_.set(b,M?{...T,value:E,priority:m}:{value:E,priority:m,before:l,beforePriority:A}),x.style.setProperty(b,E,m)}},c=x=>{let C=i.get(x);if(C!==void 0){for(let[_,b]of C)C.delete(_),!(x.style.getPropertyValue(_)!==b.value||x.style.getPropertyPriority(_)!==b.priority)&&(b.before===""?x.style.removeProperty(_):x.style.setProperty(_,b.before,b.beforePriority));C.size===0&&i.delete(x)}},h=()=>{document.querySelectorAll(a).forEach(x=>{for(let C of o){let _=C.pick(x);_&&c(_)}})},p=null,s='[data-dsh-market-root], [role="dialog"]',d="[data-dsh-market-root]",u=()=>{let x=p;if(x!==null&&x.isConnected)return x;let C=document.querySelector(s);return C===null?(p=null,null):(p=C.matches(d)?C:document.querySelector(d)??C,p)},f=()=>{let x=u();if(x===null)return;let C=x.querySelectorAll(a);C.length===0&&!x.matches(d)&&(C=document.querySelectorAll(a)),C.forEach(_=>{for(let b of o){let E=b.pick(_);E&&r(E,b.props)}})},w=()=>{h(),t.matches&&f()};w();let y=Ci(x=>window.requestAnimationFrame(x),x=>window.cancelAnimationFrame(x)),k=new MutationObserver((x=[])=>{let C=x.length===0;for(let _ of x)if((_.target instanceof Element?_.target:_.target.parentElement)?.closest("[data-chat-flow]")==null){C=!0;break}C&&t.matches&&y.schedule(()=>{t.matches&&f()})});return k.observe(document.documentElement,{childList:!0,subtree:!0}),t.addEventListener("change",w),()=>{y.cancel(),k.disconnect(),t.removeEventListener("change",w),h(),p=null}},"dsh-web-mobile: installed-list-inline-styles")}function Li(e){F(e,"tablet-quick-settings",()=>{let t=St(e);t.ensure();let a=!1,n=()=>{a=!1;try{t.ensure()}catch(i){console.error("[dsh-web-mobile] tablet-quick-settings",i)}},o=new MutationObserver(()=>{a||(a=!0,requestAnimationFrame(n))});return o.observe(document.documentElement,{childList:!0,subtree:!0}),()=>{o.disconnect(),t.dispose()}},Pn)}var jl=800,qt="[data-composer-input]",Mi="data-mobile-panel-exit",Ri="dsh-mobile-panel-exit";function Oi(e){F(e,"dsh-web-mobile: session focus guard",()=>{let t=e.sessions.list,a=se(t.getSnapshot()),n=0,o=!1,i=()=>{window.clearTimeout(n),n=0,o=!1,h.disconnect();let y=document.querySelector(`[${_e}]`);if(y===null)return;y.removeAttribute(_e);let k=y;Object.prototype.hasOwnProperty.call(y,"focus")&&delete k.focus},r=y=>{y.hasAttribute(_e)||(y.setAttribute(_e,""),Object.defineProperty(y,"focus",{configurable:!0,writable:!0,value:function(){}}))},c=()=>document.querySelector(`[data-mobile-nav="frame"][${Mi}]`)!==null,h=new MutationObserver(()=>{if(!o)return;let y=document.querySelector(qt);y!==null&&r(y)}),p=()=>{i(),o=!0;let y=document.querySelector(qt);y!==null&&r(y),h.observe(document.documentElement,{childList:!0,subtree:!0}),n=window.setTimeout(i,jl)},s=new MutationObserver(()=>{!o&&c()&&p()}),d=y=>{if(!o)return;let k=y.target;k instanceof Element&&k.closest(qt)!==null&&i()},u=y=>{if(!o)return;let k=y.target;k instanceof HTMLElement&&k.closest(qt)!==null&&k.blur()},f=t.subscribe(()=>{let y=se(t.getSnapshot());y!==a&&(a=y,p())}),w=()=>{o||p()};return s.observe(document.documentElement,{attributes:!0,subtree:!0,attributeFilter:[Mi]}),document.addEventListener(Ri,w),document.addEventListener("pointerdown",d,!0),document.addEventListener("focusin",u,!0),()=>{f(),s.disconnect(),document.removeEventListener(Ri,w),document.removeEventListener("pointerdown",d,!0),document.removeEventListener("focusin",u,!0),i()}})}var Ul="[data-composer-input]";function Gl(e){if(!e.isTrusted||e.defaultPrevented||e.inputType!=="insertText")return!1;let t=e.data;return typeof t!="string"||t===`
`||t==="\r"?!1:t.includes(`
`)||t.includes("\r")}function Kl(e){if(typeof DataTransfer!="function"||typeof ClipboardEvent!="function")return null;try{let t=new DataTransfer;t.setData("text/plain",e);let a=new ClipboardEvent("paste",{clipboardData:t,bubbles:!0,cancelable:!0});return a.clipboardData?.getData("text/plain")!==e?null:a}catch{return null}}function Pi(e){F(e,"dsh-web-mobile: composer paste guard",()=>{let t=a=>{if(!(a instanceof InputEvent)||!Gl(a))return;let n=a.target;if(!(n instanceof Element))return;let o=n.closest(Ul);if(o===null)return;let i=Kl(a.data??"");i!==null&&(a.preventDefault(),a.stopPropagation(),o.dispatchEvent(i))};return document.addEventListener("beforeinput",t,!0),()=>{document.removeEventListener("beforeinput",t,!0)}})}var $l='[data-mobile-nav="file-upload"]',Xl="[data-composer-card]",Zl="input[type=file]",qe=null;function Yl(e){return e==="image"?"image/*":""}function Ql(e){return typeof e?.pickFile=="function"?e.pickFile.bind(e):void 0}function Ii(e){return Array.isArray(e)?e.filter(t=>typeof File<"u"&&t instanceof File):[]}function Jl(e,t){return t?"fallback":e==null?"cancelled":Array.isArray(e)?e.length===0?"cancelled":Ii(e).length>0?"files":"fallback":"fallback"}function za(){let e=document.querySelector(Xl);return e===null?null:e.querySelector(Zl)}function ed(e,t){if(t===null)return!1;try{let a=new DataTransfer;for(let n of e)a.items.add(n);t.files=a.files}catch{return!1}return t.dispatchEvent(new Event("change",{bubbles:!0})),!0}var td='<svg viewBox="0 0 20 20" fill="none" aria-hidden="true" width="20" height="20"><rect x="2.5" y="3.5" width="15" height="13" rx="2.5" stroke="currentColor" stroke-width="1.5"/><circle cx="7.2" cy="8" r="1.4" fill="currentColor"/><path d="M4.2 14.6l3.6-3.4 2.6 2.4 2.3-2.3 3.1 3.3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',ad='<svg viewBox="0 0 20 20" fill="none" aria-hidden="true" width="20" height="20"><path d="M12.6 3.2H6.4A1.9 1.9 0 0 0 4.5 5.1v9.8a1.9 1.9 0 0 0 1.9 1.9h7.2a1.9 1.9 0 0 0 1.9-1.9V6.6l-2.9-3.4z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M12.4 3.4v3.3h3.1" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';function qa(e,t=za()){if(t===null)return;let a=Yl(e),n=t.hasAttribute("accept"),o=t.getAttribute("accept");a!==""&&t.setAttribute("accept",a);try{t.click()}finally{a!==""&&(n?t.setAttribute("accept",o??""):t.removeAttribute("accept"))}}async function nd(e,t){let a=window.DSHA,n=Ql(a);if(n===void 0){qa("file");return}let o=za(),i=t?.()??null,r=null,c=!1;try{r=await n({accept:[],multiple:!0,title:e("fileUploadAttachment")})}catch{c=!0}if(o===null||za()!==o||i!==null&&(t?.()??null)!==i)return;let h=Jl(r,c);h!=="cancelled"&&(h==="files"&&ed(Ii(r),o)||qa("file",o))}var Ni=8,ft=8;function od(e,t,a){let n=e.top-Ni-t.height;n<a.top+ft&&(n=Math.min(e.bottom+Ni,a.bottom-t.height-ft));let o=Math.max(a.left+ft,Math.min(e.left,a.right-t.width-ft));return{top:Math.round(Math.max(a.top+ft,n)),left:Math.round(o)}}function id(){let e=window.visualViewport;return e!=null?{top:e.offsetTop,bottom:e.offsetTop+e.height,left:e.offsetLeft,right:e.offsetLeft+e.width}:{top:0,bottom:window.innerHeight,left:0,right:window.innerWidth}}function rd(e,t,a){qe?.(),qe=null;let n=document.createElement("div");n.dataset.mobileNav="file-picker-backdrop";let o=document.createElement("div");o.dataset.mobileNav="file-picker",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-label",e("fileUploadAttachment"));let i=[{kind:"image",icon:td,label:e("fileUploadImage")},{kind:"file",icon:ad,label:e("fileUploadAttachment")}],r=[],c=()=>{qe===c&&(qe=null);for(let _ of r.splice(0))_();n.remove()};qe=c;let h=_=>{_.key==="Escape"&&c()};for(let _ of i){let b=document.createElement("button");b.type="button",b.dataset.mobileNav="file-picker-option",b.dataset.kind=_.kind;let E=document.createElement("span");E.dataset.mobileNav="file-picker-icon",E.innerHTML=_.icon;let m=document.createElement("span");m.textContent=_.label,b.append(E,m),b.addEventListener("click",()=>{c(),_.kind==="file"?nd(e,a):qa(_.kind)}),o.append(b)}n.addEventListener("click",_=>{_.target===n&&c()}),document.addEventListener("keydown",h,!0),r.push(()=>document.removeEventListener("keydown",h,!0)),n.append(o),document.body.append(n),o.style.visibility="hidden";let p=!1,s=()=>{p||(p=!0,o.style.visibility="")},d="",u=0,f=window.setTimeout(s,400);r.push(()=>window.clearTimeout(f));let w=()=>{if(!t.isConnected){c();return}let _=t.getBoundingClientRect(),b=o.getBoundingClientRect(),E=od(_,b,id()),m=`${E.top}px`,l=`${E.left}px`;o.style.top!==m&&(o.style.top=m),o.style.left!==l&&(o.style.left=l);let A=`${E.top}:${E.left}`;A===d?u+=1:(d=A,u=0),u>=2&&s()};w();let y=!0,k=()=>{y||w()};window.addEventListener("resize",k),window.addEventListener("orientationchange",k),window.visualViewport?.addEventListener("resize",k),window.visualViewport?.addEventListener("scroll",k),r.push(()=>window.removeEventListener("resize",k)),r.push(()=>window.removeEventListener("orientationchange",k)),r.push(()=>window.visualViewport?.removeEventListener("resize",k)),r.push(()=>window.visualViewport?.removeEventListener("scroll",k));let x=0,C=requestAnimationFrame(function _(){if(w(),!o.isConnected){y=!1;return}++x<12?C=requestAnimationFrame(_):(y=!1,s())});r.push(()=>cancelAnimationFrame(C))}function Hi(e){F(e,"dsh-web-mobile: composer file picker",()=>{let t=e.locale.bind($),a=()=>se(e.sessions.list.getSnapshot())??null,n=o=>{let i=o.target;if(!(i instanceof Element))return;let r=i.closest($l);r===null||r.hasAttribute("disabled")||(o.preventDefault(),o.stopPropagation(),rd(t,r,a))};return document.addEventListener("click",n,!0),()=>{document.removeEventListener("click",n,!0),qe?.(),qe=null,document.querySelector('[data-mobile-nav="file-picker-backdrop"]')?.remove()}})}var Dt="mobile-nav-attachments";function Xe(e){return typeof e=="object"&&e!==null}function Fi(e){return Xe(e)?(Array.isArray(e.attachmentIds)?e.attachmentIds:Array.isArray(e.imageIds)?e.imageIds:[]).filter(a=>typeof a=="string"):[]}function zi(e,t){if(!Array.isArray(e))return[];let a=[];for(let n of e){if(!Xe(n)||typeof n.id!="string")continue;let o=n.kind==="image"||n.kind==="file"?n.kind:void 0;if(o===void 0)continue;let i=Xe(n.file)?n.file:void 0,r=typeof i?.name=="string"?i.name:"",c=typeof i?.size=="number"&&Number.isFinite(i.size)?i.size:void 0,h=Xe(t)&&Xe(t[n.id])?t[n.id]:void 0,p=h?.status==="uploading"||h?.status==="ready"||h?.status==="error"?h.status:void 0;a.push({id:n.id,kind:o,name:r,...c===void 0?{}:{bytes:c},...o==="file"&&p!==void 0?{status:p}:{}})}return a}function sd(e){if(e<1024)return`${e} B`;let t=["KB","MB","GB"],a=e/1024,n=0;for(;a>=1024&&n<t.length-1;)a/=1024,n+=1;return`${a>=10?Math.round(a):Math.round(a*10)/10} ${t[n]}`}function ld(e){let t=new Map;for(let a of e)t.set(a.name,(t.get(a.name)??0)+1);return e.map((a,n)=>({v:1,id:a.id,kind:a.kind,name:a.name,ordinal:n+1,ambiguous:a.name===""||(t.get(a.name)??0)>1}))}function qi(e,t){return e.name===""?t.unnamed(e.ordinal):e.name}function dd(e,t,a){if(a||t.includes("/"))return!1;let n=t.trim().toLowerCase();return n===""||e.toLowerCase().includes(n)}function Di(e,t,a,n){let o=t.trim().toLowerCase(),i=[];for(let[r,c]of ld(e).entries()){let h=e[r];if(h===void 0)continue;let p=qi(c,n);if(!dd(p,t,a))continue;let s=[h.kind==="image"?n.kindImage:n.kindFile];h.bytes!==void 0&&s.push(sd(h.bytes)),h.status==="uploading"?s.push(n.uploading):h.status==="error"&&s.push(n.failed),i.push({rank:o!==""&&p.toLowerCase().startsWith(o)?0:1,index:r,row:{name:p,description:s.join(" · "),icon:"file",section:n.section,value:JSON.stringify(c)}})}return i.sort((r,c)=>r.rank-c.rank||r.index-c.index),i.map(r=>r.row)}function Bi(e){if(typeof e!="string")return;let t;try{t=JSON.parse(e)}catch{return}if(!Xe(t)||t.v!==1)return;let{id:a,kind:n,name:o,ordinal:i,ambiguous:r}=t;if(!(typeof a!="string"||n!=="file"&&n!=="image"||typeof o!="string")&&!(typeof i!="number"||!Number.isInteger(i)||i<1||typeof r!="boolean"))return{v:1,id:a,kind:n,name:o,ordinal:i,ambiguous:r}}function cd(e,t){return`@${t.mention}:${e.name===""?`#${e.ordinal}`:e.name}`}function Da(e,t){let a=Bi(e);if(a!==void 0)return{source:Dt,ref:JSON.stringify(a),label:qi(a,t),appearance:"file",clipboardText:cd(a,t)}}function Wi(e){let t=Bi(e);if(t===void 0)throw new Error(`${Dt}: unrecognized attachment reference`);let a=t.kind==="image"?"Image":"File",n=t.name===""?a:`${a} ${JSON.stringify(t.name)}`;return t.ambiguous?`[attachment #${t.ordinal}: ${n}]`:`[attachment: ${n}]`}var Vi="pocketMobileNav.attachments",hd={section:"本次附件","kind.file":"文件","kind.image":"图片","status.uploading":"上传中","status.failed":"上传失败",unnamed:"附件 {n}",mention:"附件"},ud={section:"Attachments in this message","kind.file":"File","kind.image":"Image","status.uploading":"Uploading","status.failed":"Upload failed",unnamed:"Attachment {n}",mention:"attachment"};function md(e,t){let a=e.get("sessions"),n=e.get("conversation"),o=a?.scope?.(t);if(o===void 0||n?.input?.for===void 0)return[];let i=Fi(n.input.for(o)?.state?.getSnapshot());if(i.length===0)return[];let r=typeof n.resolveDraftAttachments=="function"?n.resolveDraftAttachments(i):typeof n.draftImages=="function"?n.draftImages(i):void 0;return zi(r,n.fileUploads?.getSnapshot())}function Ba(e){let t=e.locale.bind(Vi);return{section:t("section"),kindFile:t("kind.file"),kindImage:t("kind.image"),uploading:t("status.uploading"),failed:t("status.failed"),unnamed:a=>t("unnamed",{n:a}),mention:t("mention")}}function fd(e){return{trigger:"@",name:Dt,order:-10,showGroupTitle:!1,candidates(t,a){if(a.signal.aborted)return Promise.resolve([]);try{return Promise.resolve(Di(md(e,t.sessionId),a.query,a.drilled===!0,Ba(e)))}catch{return Promise.resolve([])}},onPick({candidate:t}){let a=Da(t.value,Ba(e));return a===void 0?void 0:{insert:a}},codec:{clipboardText:t=>Da(t,Ba(e))?.clipboardText??"",serialize:t=>{try{return Promise.resolve(Wi(t))}catch(a){return Promise.reject(a)}}}}}function ji(e){e.effect(()=>e.locale.register(Vi,{zh:hd,en:ud}),"dsh-web-mobile: attachment mention dictionaries"),e.inject(["inputTriggers"],t=>{F(t,"dsh-web-mobile: attachment mention source",()=>{let a=t.get("inputTriggers");if(typeof a?.registerSource=="function")return a.registerSource(fd(t))})})}var Bt="pocketMobileNavFileShare",Ui={share:"分享",shareFile:"分享「{name}」",downloadFile:"下载「{name}」",sharing:"正在准备文件…",downloadedUnsupported:"当前环境不支持直接分享；已开始下载，请在系统保存位置确认",downloadedTooLarge:"文件超过 50 MB；已开始下载，请在系统保存位置确认",downloadedShareFailed:"分享未能完成；已开始下载，请在系统保存位置确认",errorTooLarge:"文件太大（超过 200 MB），无法在手机端分享或下载",errorNotFound:"文件不存在或已被移动",errorGeneric:"分享失败：{message}"},Gi={share:"Share",shareFile:'Share "{name}"',downloadFile:'Download "{name}"',sharing:"Preparing file…",downloadedUnsupported:"Direct sharing is unavailable here; a download has started — confirm it at the location your system shows",downloadedTooLarge:"The file is over 50 MB; a download has started — confirm it at the location your system shows",downloadedShareFailed:"Sharing did not finish; a download has started — confirm it at the location your system shows",errorTooLarge:"The file is too large (over 200 MB) to share or download on mobile",errorNotFound:"The file no longer exists or was moved",errorGeneric:"Share failed: {message}"};var X=require("react"),vd=la(require("@deepseek-ai/dsh-client-ui-primitives"),1);var ge=class extends Error{code;constructor(t,a){super(a),this.code=t,this.name="FileShareError"}};function bd(e){let t=e.code??"";return t==="workspace-file/too-large"?new ge("too-large",e.message??t):t==="workspace-file/not-found"||t==="workspace-file/not-regular-file"?new ge("not-found",e.message??t):new ge("read-failed",e.message??(t||"read failed"))}async function Ki(e,t,a,n=1048576,o=209715200){let i=[],r=0;for(;;){a.throwIfAborted();let c=await e(t,{offset:r,length:n},a);if(a.throwIfAborted(),!c.ok)throw bd(c.error);let{data:h,eof:p,bytes:s}=c.value;if(s!==void 0&&s>o)throw new ge("too-large",`${t}: ${s} bytes exceed the ${o} byte share cap`);if(i.push(new Uint8Array(h)),r+=h.length,r>o)throw new ge("too-large",`${t}: more than ${o} bytes`);if(p||h.length===0)break}return{parts:i,size:r}}function gd(e){return typeof e=="object"&&e!==null&&e.name==="AbortError"}function Wt(e){return e.share!==void 0&&e.canShare!==void 0}async function $i(e,t){if(e.size>(t.shareMax??52428800))return t.download(e),{kind:"downloaded",reason:"too-large"};let a=t.share;if(a===void 0)return t.download(e),{kind:"downloaded",reason:"unsupported"};let n=!1;try{n=t.canShare?.({files:[e]})===!0}catch{n=!1}if(!n)return t.download(e),{kind:"downloaded",reason:"unsupported"};try{return await a({files:[e],title:e.name}),{kind:"shared"}}catch(o){return gd(o)?{kind:"cancelled"}:(t.download(e),{kind:"downloaded",reason:"share-failed"})}}var wd={txt:"text/plain",log:"text/plain",md:"text/markdown",markdown:"text/markdown",csv:"text/csv",tsv:"text/tab-separated-values",json:"application/json",xml:"application/xml",yaml:"text/yaml",yml:"text/yaml",html:"text/html",htm:"text/html",css:"text/css",js:"text/javascript",mjs:"text/javascript",ts:"text/plain",tsx:"text/plain",py:"text/plain",sh:"text/plain",svg:"image/svg+xml",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",bmp:"image/bmp",heic:"image/heic",avif:"image/avif",mp3:"audio/mpeg",wav:"audio/wav",m4a:"audio/mp4",ogg:"audio/ogg",mp4:"video/mp4",mov:"video/quicktime",webm:"video/webm",pdf:"application/pdf",zip:"application/zip",gz:"application/gzip",tar:"application/x-tar",doc:"application/msword",docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",xls:"application/vnd.ms-excel",xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",ppt:"application/vnd.ms-powerpoint",pptx:"application/vnd.openxmlformats-officedocument.presentationml.presentation"};function Vt(e){return e.split(/[/\\]+/).filter(Boolean).at(-1)??e}function Xi(e){let t=e.lastIndexOf(".");return t<=0?"application/octet-stream":wd[e.slice(t+1).toLowerCase()]??"application/octet-stream"}var Ut=vd,Zi=["IconShareOutlineRegular","IconShareOutline16"].map(e=>Ut[e]).find(e=>typeof e=="function"),Yi=["IconWarningOutlineRegular","IconWarningOutline16"].map(e=>Ut[e]).find(e=>typeof e=="function"),Wa=typeof Ut.Toast=="function"?Ut.Toast:void 0,Qi='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M8 1.5v8.5M8 1.5 5 4.5M8 1.5l3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 7H4a1.5 1.5 0 0 0-1.5 1.5v4A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5v-4A1.5 1.5 0 0 0 12 7h-1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',Ji='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M8 1.5v8.5M8 10 5 7M8 10l3-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12.5H4A1.5 1.5 0 0 0 2.5 14v.5h11V14A1.5 1.5 0 0 0 12 12.5h-1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';function xd(){return React.createElement("span",{"aria-hidden":"true",dangerouslySetInnerHTML:{__html:Ji}})}function yd(){return Zi!==void 0?React.createElement(Zi,{size:16}):React.createElement("span",{"aria-hidden":"true",dangerouslySetInnerHTML:{__html:Qi}})}function kd(e){document.querySelector('[data-mobile-nav="file-share-toast"]')?.remove();let t=document.createElement("div");t.dataset.mobileNav="file-share-toast",t.setAttribute("role","status"),t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),3e3)}function er(e,t){return Wt(Gt())?e("shareFile",{name:t}):e("downloadFile",{name:t})}function Ed(e,t){return e.kind!=="downloaded"?null:e.reason==="too-large"?t("downloadedTooLarge"):e.reason==="share-failed"?t("downloadedShareFailed"):t("downloadedUnsupported")}function _d(e,t){if(e instanceof ge){if(e.code==="too-large")return t("errorTooLarge");if(e.code==="not-found")return t("errorNotFound")}return t("errorGeneric",{message:e instanceof Error?e.message:String(e)})}function Td(e){let t=URL.createObjectURL(e),a=document.createElement("a");a.href=t,a.download=e.name,a.rel="noopener",a.style.display="none",document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(t),3e4)}function Gt(){let e=navigator,t=window.DSHA;return{canShare:typeof t?.canShareFile=="function"?a=>a.files.length===1&&t.canShareFile(a.files[0]):typeof e.canShare=="function"?a=>e.canShare(a):void 0,share:typeof t?.shareFile=="function"?a=>t.shareFile(a.files[0]):typeof e.share=="function"?a=>e.share(a):void 0,download:Td}}function tr(e,t,a){let[n,o]=(0,X.useState)(null),[i,r]=(0,X.useState)(null),c=(0,X.useRef)(null),h=(0,X.useRef)(0),p=(0,X.useRef)({sessionId:e,readFileRange:t,t:a});p.current={sessionId:e,readFileRange:t,t:a},(0,X.useEffect)(()=>()=>c.current?.abort(),[]);let s=(0,X.useCallback)(f=>{if(Wa===void 0){kd(f);return}h.current+=1,r({seq:h.current,text:f})},[]),d=(0,X.useCallback)(f=>{if(c.current!==null)return;let w=new AbortController;c.current=w,o(f);let{sessionId:y,readFileRange:k,t:x}=p.current;(async()=>{let{parts:_}=await Ki((A,T,M)=>k(y,A,T,M),f,w.signal),b=Vt(f),E=new File(_,b,{type:Xi(b)}),m=await $i(E,Gt()),l=Ed(m,x);l!==null&&s(l)})().catch(_=>{w.signal.aborted||(console.warn("[dsh-web-mobile] file share failed:",_),s(_d(_,x)))}).finally(()=>{c.current===w&&(c.current=null),w.signal.aborted||o(null)})},[s]),u=i===null||Wa===void 0?null:React.createElement(Wa,{key:i.seq,text:i.text,...Yi===void 0?{}:{icon:React.createElement(Sd,null)},onDone:()=>r(null)});return{busyPath:n,share:d,toast:u}}function Sd(){let e=Yi;return e===void 0?null:React.createElement(e,null)}function ar({absolutePath:e,sessionId:t,readFileRange:a,t:n}){let{busyPath:o,share:i,toast:r}=tr(t,a,n),c=o!==null;return React.createElement(React.Fragment,null,React.createElement("button",{type:"button","data-mobile-nav":"file-share-preview","aria-label":c?n("sharing"):er(n,Vt(e)),"aria-busy":c,disabled:c,onClick:()=>i(e)},Wt(Gt())?React.createElement(yd,null):React.createElement(xd,null)),r)}var jt="file-share-row";function nr({sessionId:e,readFileRange:t,t:a}){let{busyPath:n,share:o,toast:i}=tr(e,t,a),r=(0,X.useRef)(null),c=(0,X.useRef)({busyPath:n,share:o,t:a});c.current={busyPath:n,share:o,t:a};let h=(0,X.useRef)(null);return(0,X.useEffect)(()=>{let s=(r.current?.closest('[data-files-state="tree"]')??null)?.querySelector("[data-files-body]")??null;if(s===null)return;let d=k=>{k.preventDefault(),k.stopPropagation();let C=k.currentTarget.parentElement?.getAttribute("data-files-path");C&&c.current.share(C)},u=()=>{let{busyPath:k,t:x}=c.current;for(let C of s.querySelectorAll(`[data-mobile-nav="${jt}"]`))C.parentElement?.getAttribute("data-files-entry")!=="file"&&C.remove();for(let C of s.querySelectorAll('li[data-files-entry="file"]')){let _=C.querySelector(`:scope > [data-mobile-nav="${jt}"]`);_===null&&(_=document.createElement("button"),_.type="button",_.dataset.mobileNav=jt,_.innerHTML=Wt(Gt())?Qi:Ji,_.addEventListener("click",d),C.appendChild(_));let b=C.getAttribute("data-files-path")??"",E=k!==null&&k===b,m=E?x("sharing"):er(x,Vt(b)),l=k!==null;_.getAttribute("aria-label")!==m&&_.setAttribute("aria-label",m),_.disabled!==l&&(_.disabled=l),E?_.setAttribute("aria-busy","true"):_.removeAttribute("aria-busy")}};h.current=u;let f=0,w=()=>{f===0&&(f=requestAnimationFrame(()=>{f=0,u()}))},y=new MutationObserver(w);return y.observe(s,{childList:!0,subtree:!0}),u(),()=>{y.disconnect(),f!==0&&cancelAnimationFrame(f),h.current=null;for(let k of s.querySelectorAll(`[data-mobile-nav="${jt}"]`))k.removeEventListener("click",d),k.remove()}},[]),(0,X.useEffect)(()=>{h.current?.()},[n,a]),React.createElement(React.Fragment,null,React.createElement("span",{hidden:!0,"data-mobile-nav":"file-share-anchor",ref:r}),i)}function or(e){e.inject(["slots","locale","remote","remote.workspaceFiles"],t=>{t.effect(()=>t.locale.register(Bt,{zh:Ui,en:Gi}),"dsh-web-mobile: file-share dictionaries");let a=t.remote,n=()=>({readFileRange:(o,i,r,c)=>a.workspaceFiles.readBytes(o,i,{range:r},c)});F(t,"dsh-web-mobile: file share",()=>{let o=[t.slots.inject("sidebar.right.tab.document.actions",()=>t.slots.register({name:"sidebar.right.tab.document.actions",id:"mobile-nav-file-share",order:100,locale:Bt,inject:n},ar)),t.slots.inject("sidebar.right.tab.files.actions",()=>t.slots.register({name:"sidebar.right.tab.files.actions",id:"mobile-nav-file-share-rows",order:100,locale:Bt,inject:n},nr))];return()=>{for(let i of o)i()}})})}function ir(e){if(typeof e!="object"||e===null)return null;let t=e.selectPanel;return typeof t!="function"?null:()=>{t.call(e,null)}}var rr='[class*="panelRow"][aria-current="page"]',Ga=!1,Va=null,ja=null;function Kt(){let e=ja;return e!==null&&e.isConnected&&e.matches(rr)?!0:(ja=document.querySelector(rr),ja!==null)}function Ua(){return!Ga&&Kt()}var sr="data-mobile-panel-exit",Cd="dsh-mobile-panel-exit",Ad=2e3,Ld="panel-ghost",Md=280,Rd='[data-mobile-nav="frame"] [class*="_centerCol"] > * > *',Od='section[data-plugin-panel] button[class*="_moreBack"],section[data-plugin-panel] [data-plugin-detail] button[class*="_crumb"],section[data-plugin-panel] [data-plugin-item-detail] button[class*="_crumb"],section[data-plugin-panel] [data-plugin-row-detail] button[class*="_crumb"]';function lr(e){let t=ir(e),a=t!==null,n=!1,o=!1,i=null,r=0,c=null,h=null,p=null,s=Symbol("panel-exit");function d(){let m=z();if(m===null)return[];let l=[];for(let A of m.querySelectorAll('[class*="_centerCol"]')){let T=A.firstElementChild?.firstElementChild;if(T instanceof HTMLElement)for(let M of T.getAnimations())M.playState!=="idle"&&l.push(M)}return l}function u(){if(n){if(i!==null&&(window.clearTimeout(i),i=null),r!==0&&(cancelAnimationFrame(r),r=0),Va===s){let m=z();m!==null&&m.removeAttribute(sr),Ga=!1,Va=null}n=!1}}function f(){h!==null&&(window.clearTimeout(h),h=null);let m=c;c=null,m!==null&&(p!==null&&m.removeEventListener("animationend",p,!0),p=null,m.remove())}function w(m){if(o||!n)return;let l=d();if(l.length===0){if(m<2){r=requestAnimationFrame(()=>{r=0,w(m+1)});return}u();return}let A=0;for(let T of l){let M=T.effect?.getTiming(),L=typeof M?.delay=="number"?M.delay:0,O=typeof M?.duration=="number"?M.duration:0,I=typeof M?.iterations=="number"?M.iterations:1;A=Math.max(A,L+O*I),T.finished.then(()=>u(),()=>u())}i=window.setTimeout(u,Math.min(Ad,Math.max(250,A+200)))}function y(){if(!Kt())return null;let m=document.querySelector(Rd);return m instanceof HTMLElement?m:null}function k(){if(!Kt())return null;let m=document.querySelector(Od);return m instanceof HTMLElement?m:null}function x(){return k()!==null}function C(m){f();let l=document.createElement("div");return l.dataset.mobileNav=Ld,l.setAttribute("aria-hidden","true"),l.append(m.cloneNode(!0)),document.body.append(l),l}let _=()=>{if(o||!a||n)return;n=!0,Ga=!0,Va=s;let m=z();m!==null&&m.setAttribute(sr,""),document.dispatchEvent(new CustomEvent(Cd));let l=y();c=l===null?null:C(l);try{t()}finally{if(r=requestAnimationFrame(()=>{r=0,w(0)}),c!==null){let A=c;p=T=>{T.animationName==="dsh-web-mobile-panel-ghost-out"&&f()},A.addEventListener("animationend",p,!0),h=window.setTimeout(f,Md+120)}}},b=()=>{if(o||!a||n)return;let m=k();if(m!==null){m.click();return}_()};function E(){o=!0,u(),f()}return{exit:_,back:b,supported:a,panelOpen:Kt,subpageOpen:x,task:Pd(_,a,b,k),dispose:E}}function Pd(e,t,a,n){let o=!1,i=0,r=null,c=!1,h=!1,p=!1,s=null;function d(){p=!1,s!==null&&(window.clearTimeout(s),s=null)}function u(){p=!0,s!==null&&window.clearTimeout(s),s=window.setTimeout(d,1200);try{history.back()}catch{d()}}function f(){try{return history.pushState({mobilePanelExit:!0},""),!0}catch{return!1}}function w(){!t||o||f()&&(o=!0)}function y(){t&&f()&&(i+=1)}function k(b){return b===null?0:b.className.includes("_moreBack")?1:2}function x(){if(p){d();return}if(i>0)i-=1;else if(o)o=!1;else return;if(Ua()&&n()!==null){c=!0,a();return}Ua()&&e()}function C(){h||(window.addEventListener("popstate",x),h=!0)}function _(){h&&(window.removeEventListener("popstate",x),h=!1)}return{name:"panel-back-exit",scopes:["*"],ensure:()=>{if(!t)return;if(C(),!Ua()){o&&(o=!1,u()),r=null,c=!1;return}w();let b=n(),E=k(r),m=k(b);if(m===E)return;let l=c;if(c=!1,r=b,m>E){l||y();return}!l&&i>0&&(i-=1,u())},dispose:()=>{_(),d(),o&&(o=!1,u())}}}function dr(e,t){F(e,"dsh-web-mobile: panel row returns to conversation",()=>{let a=n=>{let o=n.target;if(!(o instanceof Element)||typeof o.closest!="function")return;let i=o.closest('[class*="panelRow"]');i!==null&&i.getAttribute("aria-current")==="page"&&(n.preventDefault(),n.stopPropagation(),t())};return document.addEventListener("click",a,!0),()=>document.removeEventListener("click",a,!0)})}var Nd=/[?,]dsh-web-mobile\/client\.js/;function Id(e){if(typeof e!="string"||e==="")return null;try{let t=new URL(e,"http://x").searchParams.get("rev");return t===null||t===""?null:t}catch{return null}}function Hd(){for(let e of document.head.querySelectorAll('script[src], link[rel="preload"]')){let t=e.getAttribute("src")??e.getAttribute("href");if(t!==null&&Nd.test(t))return Id(t)}return null}function cr(e){e.effect(()=>{let t=new URLSearchParams(location.search);if(!t.has("mobile-nav-debug"))return()=>{};let a=[],n=k=>a.push(`ERR ${k.message.slice(0,120)}`),o=k=>a.push(`REJ ${String(k.reason).slice(0,120)}`);window.addEventListener("error",n),window.addEventListener("unhandledrejection",o);let i=document.createElement("div");i.style.cssText=["position:fixed","top:40px","right:6px","z-index:2147483000","background:rgba(0,0,0,.82)","color:#fff","font:11px/1.5 ui-monospace,monospace","padding:8px 10px","border-radius:8px","max-width:94vw","max-height:70vh","overflow:auto","white-space:pre-wrap","pointer-events:none"].join(";");let r=()=>{let k=E=>!!document.querySelector(E),x=E=>{let m=document.querySelector(E);return m===null?"absent":getComputedStyle(m).visibility},C=document.querySelector('[data-mobile-nav="frame"]'),_=()=>{let E=document.querySelector("[data-sidebar-right-panel]");if(E===null)return"absent";let m=E.getBoundingClientRect();return`${E.getAttribute("data-sidebar-right-panel")} pad ${getComputedStyle(E).paddingTop} rect ${Math.round(m.top)},${Math.round(m.left)} ${Math.round(m.width)}x${Math.round(m.height)}`};return[`build rev ${Hd()??"?"} (diag chips)`,`URL ${location.pathname}${location.search}`,`W ${innerWidth} x ${innerHeight} dpr ${devicePixelRatio}`,`mq≤1023 ${matchMedia(Re).matches}  mq≥1024 ${matchMedia(On).matches}`,`safeTop framePad ${C===null?"n/a":getComputedStyle(C).paddingTop}  rightPanel ${_()}`,`css ${k('style[data-plugin-css*="mobile"]')}  frame ${!!C}`,`previewCol ${x("[data-aionui-preview-col]")}  explorerCol ${x("[data-aionui-explorer-col]")}`,`previewOpen ${C?.hasAttribute("data-aionui-preview-open")??"?"}  explorerOpen ${C?.hasAttribute("data-aionui-explorer-open")??"?"}  previewFull ${C?.hasAttribute("data-mobile-preview-full")??"?"}`,`header ${x("[data-phase] header")}  composer ${k("textarea, [data-composer-input]")}`,`genui cards ${document.querySelectorAll("[data-genui]").length}  panel ${k("[data-genui-panel]")}`,`phase ${document.querySelector("[data-phase]")?.getAttribute("data-phase")??"?"}`,`errs ${a.slice(-5).join(" | ")||"none"}`].join(`
`)},c=()=>{i.textContent=r()};c();let h=0,p=()=>{h===0&&(h=requestAnimationFrame(()=>{h=0,c()}))},s=new MutationObserver(k=>{for(let x of k)if(!(x.target===i||i.contains(x.target))){p();return}});s.observe(document.body,{childList:!0,subtree:!0,attributes:!0});let d=setInterval(c,1500);document.body.appendChild(i);let u=k=>{let x=document.querySelector(k);if(x===null)return"absent";let C=x.getBoundingClientRect();return`${Math.round(C.x)},${Math.round(C.y)} ${Math.round(C.width)}x${Math.round(C.height)}`},f=()=>[r(),`rects toggle ${u('[data-mobile-nav="toggle"]')} files ${u('[data-mobile-nav="files"]')} header ${u("[data-phase] header")} titleCluster ${u('[class*="_titleCluster"]')}`,`chips crea ${u('[class*="SVAs4q_"]')} team ${u("[data-team-action]")} model ${u('[class*="_7KE1Ra_trigger"]')} crumbs ${u('[class*="_crumbs"]')} crumbCurrent ${u('[class*="_crumbCurrent"]')}`,`ua ${navigator.userAgent}`,`screen ${screen.width}x${screen.height} standalone ${matchMedia("(display-mode: standalone)").matches}`,`vv ${visualViewport===null?"n/a":`${Math.round(visualViewport.width)}x${Math.round(visualViewport.height)}@${Math.round(visualViewport.offsetTop)}`}`].join(`
`),w=t.get("beacon"),y=w===null||w===""?0:setInterval(()=>{fetch(w,{method:"POST",mode:"no-cors",body:f()}).catch(()=>{})},2e3);return()=>{window.removeEventListener("error",n),window.removeEventListener("unhandledrejection",o),s.disconnect(),clearInterval(d),clearInterval(y),h!==0&&cancelAnimationFrame(h),i.remove()}},"dsh-web-mobile: debug badge")}var Ka=1e4,bt=window,$t=bt.__dshaMobileScrollState instanceof WeakMap?bt.__dshaMobileScrollState:bt.__dshaMobileScrollState=new WeakMap;function pr(){return[...document.querySelectorAll('[data-mobile-nav="frame"] [class*="scrollBody"]')]}function Fd(){for(let e of pr())if(e.scrollTop>0){let t={top:e.scrollTop,savedAt:Date.now(),url:location.href};$t.set(e,t),bt.__dshaMobileLastScroll=t}else $t.delete(e)}function zd(){for(let n of pr()){let o=$t.get(n);$t.delete(n),!(!o||Date.now()-o.savedAt>Ka||o.url!==location.href)&&requestAnimationFrame(()=>{n.isConnected&&o.url===location.href&&Date.now()-o.savedAt<=Ka&&n.scrollTop===0&&(n.scrollTop=o.top)})}let e=bt.__dshaMobileLastScroll;if(e===void 0)return;let t=0,a=()=>{if(t+=1,e.url!==location.href||Date.now()-e.savedAt>Ka)return;let n=document.querySelector('[class*="scrollBody"]');if(n!==null&&n.scrollTop===0&&n.scrollHeight>=e.top+n.clientHeight){n.scrollTop=e.top;return}t<30&&requestAnimationFrame(a)};requestAnimationFrame(a)}function hr(e){e.effect(()=>e.locale.register($,{zh:Dn,en:Bn}),"dsh-web-mobile: dictionaries"),e.effect(()=>{for(let n of document.querySelectorAll('style[data-plugin-css="dsh-web-mobile/mobile.css"]'))n.remove();let a=document.createElement("style");return a.dataset.plugin="dsh-web-mobile",a.dataset.pluginCss="dsh-web-mobile/mobile.css",a.textContent=Rn,document.head.appendChild(a),setTimeout(()=>{a.isConnected&&document.head.appendChild(a)},0),zd(),()=>{Fd(),a.remove()}},"dsh-web-mobile: styles"),Ai(e),Li(e);let t=lr(e.layout);e.effect(()=>{let a=[Vo(),Io(e),Ho(e,t),()=>t.dispose()];return()=>{for(let n of a)n()}},"dsh-web-mobile: reconciler infrastructure"),Uo(e),No(e),dr(e,t.exit),Oo(e,kt),$o(e),Xo(e),ti(e),ai(e),pi(e),fi(e),bi(e),gi(e),yi(e),Ei(e),_i(e),Si(e),Oi(e),Pi(e),Hi(e),ji(e),jo(e),Wn(e),or(e),cr(e),e.slots.inject("conversation.session.header.actions",()=>e.slots.register({name:"conversation.session.header.actions",id:"mobile-nav-toggle",order:10,locale:$,inject:()=>({toggleSidebar:()=>e.layout.toggleSidebar()})},Tn)),e.slots.inject("conversation.input.left",()=>e.slots.register({name:"conversation.input.left",id:"mobile-nav-file-upload",order:10,locale:$,inject:()=>({})},Sn))}function qd(e){return typeof e=="string"&&e.trim()!==""}function Dd(e){return e instanceof Set?e:Array.isArray(e)?new Set(e):e!==null&&typeof e=="object"&&typeof e[Symbol.iterator]=="function"?new Set(e):null}function ur(e,t){let a=Dd(e);return a!==null&&a.has(t)}function mr(e={}){let{touch:t,displayTitle:a,archived:n}=e;return t===!0&&qd(a)&&n!==!0}function Xt(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Bd(){return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia(_t).matches}function fr(e){return e.get("workspaces")}function Wd(e){return fr(e)?.list?.getSnapshot?.()?.archivedSessionIds}function Vd(e,t){return ur(Wd(e),t)}function jd(e){let t=e.locale.bind($),a=null,n=null,o=0,i=()=>{n!==null&&(document.removeEventListener("keydown",n,!0),n=null),a!==null&&(a.backdrop.remove(),a.card.remove(),a=null)};return{open:(c,h)=>{i();let p=document.createElement("div");p.dataset.mobileNav="delete-dialog-backdrop";let s=document.createElement("div");s.dataset.mobileNav="delete-dialog",s.setAttribute("role","dialog"),s.setAttribute("aria-modal","true"),s.innerHTML=`
      <div data-mobile-nav="delete-confirm-title">${Xt(t("deleteConfirmTitle"))}</div>
      <div data-mobile-nav="delete-confirm-desc">${Xt(t("deleteConfirmDesc",{title:h}))}</div>
      <div data-mobile-nav="delete-confirm-actions">
        <button type="button" data-mobile-nav="delete-confirm-no">${Xt(t("deleteConfirmNo"))}</button>
        <button type="button" data-mobile-nav="delete-confirm-yes">${Xt(t("deleteConfirmYes"))}</button>
      </div>
      <div data-mobile-nav="delete-error" role="alert" hidden></div>`;let d=s.querySelector('[data-mobile-nav="delete-confirm-no"]'),u=s.querySelector('[data-mobile-nav="delete-confirm-yes"]'),f=s.querySelector('[data-mobile-nav="delete-error"]');d?.addEventListener("click",i),p.addEventListener("click",C=>{C.target===p&&i()});let w=C=>{C.key==="Escape"&&i()};document.addEventListener("keydown",w,!0),n=w;let y=()=>{u!==null&&(u.disabled=!1,u.textContent=t("deleteConfirmYes")),d!==null&&(d.disabled=!1)},k=C=>{f!==null&&(f.textContent=C,f.hidden=!1),y()},x=(C,_)=>{let b=C?.error?.code;if(b==="session-not-found")return t("deleteErrorNotFound");if(b==="session-busy")return t("deleteErrorBusy");let E=C?.error?.message??(_ instanceof Error?_.message:String(_));return t("deleteErrorGeneric",{message:E})};u?.addEventListener("click",async()=>{u.disabled=!0,d!==null&&(d.disabled=!0),u.textContent=t("deletePending"),f!==null&&(f.hidden=!0);let C=++o;try{let m=await fetch("/api/mobile-nav.session.delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sessionId:c})}),l=await m.json().catch(()=>null);if(!m.ok||l===null||l.ok!==!0){k(x(l,new Error(`HTTP ${m.status}`)));return}}catch(m){let l=!1;try{l=await eo({listed:()=>e.sessions.list.getSnapshot()?.byId?.[c]!==void 0,refresh:async()=>{await e.sessions.refresh?.()},sleep:A=>new Promise(T=>{window.setTimeout(()=>{T()},A)})})}catch{l=!1}if(!l){k(x(null,m));return}}let _=se(e.sessions.list.getSnapshot())===c;if(C!==o)return;i(),_&&Qn(e.sessions)&&e.sessions.clear();let b=e.sessions;try{await b.refresh?.()}catch(m){console.warn("[dsh-pocket] session list refresh after delete failed:",m)}let E=z();E===null||E.hasAttribute("data-sidebar-collapsed")||_&&window.matchMedia(Re).matches&&pt(e)}),document.body.appendChild(p),p.appendChild(s),a={backdrop:p,card:s}},dispose:i}}function br(e){let t=jd(e);e.effect(()=>()=>{t.dispose()},"dsh-pocket: session delete dialog");let a=e.contextMenus;if(a===void 0||typeof a.register!="function")throw new Error("dsh-pocket: ctx.contextMenus is unavailable — dsh-pocket requires DSH >= 0.2.2-rc.1");let n=e.locale.bind($);e.effect(()=>a.register({id:"pocket.session-delete",target:"session",order:700,observe:()=>{let o=fr(e);return o?.list===void 0?[]:[o.list]},resolve:o=>mr({touch:Bd(),displayTitle:o.displayTitle,archived:Vd(e,o.sessionId)})?[{id:"delete",label:n("deleteSession"),danger:!0,separatorBefore:!0,afterContent:!0,run:()=>{t.open(o.sessionId,o.displayTitle)}}]:[]}),"dsh-pocket: session delete menu (contextMenus)")}var Ud=["添加工作区","添加工作区…","Add workspace","Add workspace…"],gr='[role="tab"], [role="treeitem"], [role="menuitem"], [role="menu"]';function wr(e){let t=(e??"").trim();return t.length<3||t.length>320||/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(t)&&!/^file:\/\//i.test(t)?!1:!!(/^(\/|~\/|\.\.?\/|[A-Za-z]:\\)/.test(t)||/\/[\w.\-]+\.\w{1,12}$/.test(t))}async function Gd(e){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(e),!0}catch{}try{let t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.top="-9999px",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select();let a=document.execCommand("copy");return t.remove(),a}catch{return!1}}function vr(e,t){let a=!1,n=(b,E)=>{let m=t(b);if(E!==void 0)for(let[l,A]of Object.entries(E))m=m.split(`{${l}}`).join(String(A));return m},o=null,i=null,r=b=>{o===null&&(o=document.createElement("div"),o.setAttribute("data-mobile-nav","file-guard-toast"),Object.assign(o.style,{position:"fixed",left:"50%",bottom:"calc(64px + var(--dshp-kb, 0px))",transform:"translateX(-50%)",maxWidth:"84vw",zIndex:"9999",padding:"10px 14px",borderRadius:"10px",background:"rgba(20,22,28,.92)",color:"#fff",fontSize:"13px",lineHeight:"1.4",textAlign:"center",fontFamily:"inherit",boxShadow:"0 4px 16px rgba(0,0,0,.28)",pointerEvents:"none",opacity:"0",transition:"opacity .18s ease"}),document.body.appendChild(o)),o.textContent=b,requestAnimationFrame(()=>{o!==null&&(o.style.opacity="1")}),i!==null&&window.clearTimeout(i),i=window.setTimeout(()=>{o!==null&&(o.style.opacity="0")},2600)},c=null,h=b=>{document.activeElement?.blur(),c?.remove();let m=b.length>65536?`${b.slice(0,65536)}
${t("fileTruncated")}`:b,l=document.createElement("div");l.setAttribute("data-mobile-nav","file-guard-fallback"),Object.assign(l.style,{position:"fixed",left:"max(8px, env(safe-area-inset-left, 0px))",right:"max(8px, env(safe-area-inset-right, 0px))",bottom:"calc(16px + env(safe-area-inset-bottom, 0px) + var(--dshp-kb, 0px))",maxHeight:"45vh",overflow:"auto",zIndex:"10000",padding:"10px 12px",borderRadius:"10px",background:"rgba(20,22,28,.96)",color:"#eee",boxShadow:"0 6px 24px rgba(0,0,0,.4)",WebkitOverflowScrolling:"touch"});let A=document.createElement("div");Object.assign(A.style,{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"12px",color:"#9aa0a8",marginBottom:"6px"});let T=document.createElement("span");T.textContent=t("fileFallbackTitle");let M=document.createElement("button");M.type="button",M.textContent=t("fileFallbackClose"),Object.assign(M.style,{border:"1px solid #444a52",background:"transparent",color:"#eee",borderRadius:"6px",padding:"2px 10px",fontSize:"12px",cursor:"pointer"}),M.addEventListener("click",()=>{l.remove()});let L=document.createElement("pre");L.textContent=m,Object.assign(L.style,{margin:"0",whiteSpace:"pre-wrap",wordBreak:"break-all",userSelect:"text",WebkitUserSelect:"text",fontSize:"12px",lineHeight:"1.5",fontFamily:"inherit"}),A.append(T,M),l.append(A,L),document.body.appendChild(l),c=l},p=b=>{let E=b.target;if(E===null)return;let m=E.closest("button, a");m!==null&&m.closest("[data-phase]")!==null&&m.closest(gr)===null&&wr(m.textContent)&&(b.preventDefault(),b.stopImmediatePropagation(),r(t("fileGuardMsg")))};document.addEventListener("click",p,!0);let s=0,d=(b=document)=>{let E=b.querySelectorAll("button, a");(b instanceof Element&&b.matches("button, a")?[b,...E]:E).forEach(l=>{if(l.getAttribute("data-mobile-nav-copy")==="1"||l.closest("[data-phase]")===null||l.closest(gr)!==null)return;let A=(l.textContent??"").trim();if(!wr(A))return;l.setAttribute("data-mobile-nav-copy","1");let T=String(++s);l.setAttribute("data-mobile-nav-copy-id",T);let M=l.parentElement;if(M!==null)for(let O of Array.from(M.querySelectorAll(':scope > [data-mobile-nav="copy-file"]')))O.previousElementSibling?.getAttribute("data-mobile-nav-copy-id")!==O.getAttribute("data-mobile-nav-copy-for")&&O.remove();let L=document.createElement("button");L.type="button",L.setAttribute("data-mobile-nav","copy-file"),L.setAttribute("data-mobile-nav-copy-for",T),L.textContent=t("fileCopy"),L.addEventListener("click",async O=>{O.preventDefault(),O.stopPropagation();let I=(l.textContent??"").trim().replace(/^file:\/\//i,"");L.disabled=!0,L.textContent="…";try{let N=await e(I);if(a)return;if(!N?.ok){r(N?.error?.message??t("fileCopyFailed"));return}let H=N.value?.content??"",W=N.value?.size??H.length;if(W>2097152){r(n("fileTooLarge",{size:(W/(1024*1024)).toFixed(1)}));return}let G=await Gd(H);if(a)return;if(G){let te=Math.max(1,Math.round(W/1024));r(n("fileCopyDone",{kb:te}))}else r(t("fileCopyFailedFallback")),h(H)}catch(N){a||r(N instanceof Error?N.message:t("fileCopyFailed"))}finally{L.isConnected&&(L.disabled=!1,L.textContent=t("fileCopy"))}}),l.parentElement?.insertBefore(L,l.nextSibling)})},u=new Map,f='[role="menuitem"],[role="option"],li,button,a',w=b=>{let E=(b.getAttribute("aria-label")||""||b.textContent||"").trim();if(Ud.includes(E)){let m=b;u.has(b)||u.set(b,m.style.display),m.style.display="none",b.setAttribute("data-mobile-nav-hide","add-workspace")}},y=b=>{b instanceof Element&&b.matches(f)&&w(b),b.querySelectorAll(f).forEach(w)},k=new Set,x=0,C=()=>{x=0;for(let b of k)b.isConnected&&(d(b),y(b));k.clear();for(let b of u.keys())b.isConnected||u.delete(b)};d(),y(document);let _=new MutationObserver(b=>{for(let E of b){if(E.type==="characterData"){let m=E.target.parentElement;m!==null&&m.childElementCount>0&&k.add(m);continue}E.addedNodes.forEach(m=>{m.nodeType===1?k.add(m):m.nodeType===3&&m.parentElement!==null&&k.add(m.parentElement)})}k.size>0&&x===0&&(x=requestAnimationFrame(C))});return _.observe(document.body,{childList:!0,subtree:!0,characterData:!0}),()=>{a=!0,document.removeEventListener("click",p,!0),_.disconnect(),x!==0&&cancelAnimationFrame(x),k.clear(),i!==null&&window.clearTimeout(i),o?.remove(),o=null,c?.remove(),c=null,document.querySelectorAll('[data-mobile-nav="copy-file"]').forEach(b=>b.remove()),document.querySelectorAll('[data-mobile-nav-copy="1"]').forEach(b=>b.removeAttribute("data-mobile-nav-copy")),document.querySelectorAll('[data-mobile-nav-hide="add-workspace"]').forEach(b=>{let E=b,m=u.get(b);m!==void 0?E.style.display=m:E.style.removeProperty("display"),u.delete(b),b.removeAttribute("data-mobile-nav-hide")}),u.clear()}}var Zt="dsh-pocket.layout";function xr({urlValue:e,stored:t,narrowMatch:a}){let n=String(e??"").trim().toLowerCase();return n==="desktop"?"desktop":n==="mobile"?"mobile":n==="auto"?a?"mobile":"desktop":t==="desktop"||t==="mobile"?t:a?"mobile":"desktop"}function yr(e){try{if(typeof localStorage>"u")return"";if(e==null)return Kd();let t=String(e).trim().toLowerCase();try{t==="desktop"||t==="mobile"?localStorage.setItem(Zt,t):(t==="auto"||t==="")&&localStorage.removeItem(Zt)}catch{}let a=localStorage.getItem(Zt);return a==="desktop"||a==="mobile"?a:""}catch{return""}}function Kd(){try{if(typeof localStorage>"u")return"";let e=localStorage.getItem(Zt);return e==="desktop"||e==="mobile"?e:""}catch{return""}}function $a(e){let{hasGeneration:t,generation:a,state:n}=e??{};if(t===!0){let i=a!=null;return{down:!i,usable:i}}let o=n==="disconnected"||n==="connecting";return{down:o,usable:!o}}function kr({staleMs:e=2500,hardStuckMs:t=8e3,maxRepairAttempts:a=3}={}){let n=new Map,o=new Map,i=Number.NEGATIVE_INFINITY,r=Number.NEGATIVE_INFINITY,c=0,h=!1,p=(C,_)=>{if(C.down){h=!0;return}h&&(h=!1,c+=1,i=_)},s=C=>{r=C,c+=1,h=!1,o.clear()},d=(C,_)=>n.has(C)?!1:(n.set(C,_),!0),u=C=>{n.delete(C),o.delete(C)},f=(C,_,b={})=>{let E=n.get(C);if(E===void 0)return w;if((o.get(C)??0)>=a)return{waiting:!1,stale:!0,repair:!1,reconnect:!1};let m=b.openState==="loading";if(m&&b.openPromise==="gone")return k(C,{reconnect:!1});let l=b.openState!=="open"&&b.openState!=="cold";if(r>E){let A=_-r;return A<e?{waiting:!0,stale:!1,repair:!1,reconnect:!1,remainingMs:e-A}:l?k(C,{reconnect:!0}):y}if(c>0&&i>E){let A=_-Math.max(E,i);return A<e?{waiting:!0,stale:!1,repair:!1,reconnect:!1,remainingMs:e-A}:l?k(C,{reconnect:!1}):y}if(m&&_-E>=t)return k(C,{reconnect:!0});if(b.openState==="open"){let A=e-(_-E);return A>0?{waiting:!0,stale:!1,repair:!1,reconnect:!1,remainingMs:A}:y}if(b.openState===void 0){let A=t-(_-E);return A>0?{waiting:!0,stale:!1,repair:!1,reconnect:!1,remainingMs:A}:y}return m?{waiting:!0,stale:!1,repair:!1,reconnect:!1,remainingMs:Math.max(0,t-(_-E))}:w},w={waiting:!1,stale:!1,repair:!1,reconnect:!1},y={waiting:!1,stale:!0,repair:!1,reconnect:!1},k=(C,{reconnect:_})=>(o.set(C,(o.get(C)??0)+1),{waiting:!1,stale:!0,repair:!0,reconnect:_});return{noteLink:p,noteResume:s,observe:d,release:u,decide:f,reset:()=>{n.clear(),o.clear(),h=!1,c=0,i=Number.NEGATIVE_INFINITY,r=Number.NEGATIVE_INFINITY}}}function Er({gapMs:e=5e3,intervalMs:t=1e3}={}){let a=null;return{tick:i=>{if(a===null)return a=i,!1;let r=i-a;return a=i,r>Math.max(e,t*2)},reset:()=>{a=null},intervalMs:t}}var $d="[data-chat-flow]";function Tr(e){return e!==null&&typeof e=="object"&&e.nodeType===1}function Sr(e){return e===null||typeof e!="object"||typeof e.closest!="function"?!1:e.closest($d)!==null}function _r(e,t){return Tr(e)?typeof e.matches=="function"&&e.matches(t)?!0:typeof e.querySelector=="function"&&e.querySelector(t)!==null:!1}function Yt(e,t){if(e==null)return!1;for(let a=0;a<e.length;a+=1)if(t(e[a]))return!0;return!1}function Xa(e,t,a={}){let n=a.skipChatFlow!==!1;for(let o of e??[])if(!(o===null||typeof o!="object")&&o.type==="childList"&&!(n&&Sr(o.target))&&(Yt(o.addedNodes,i=>_r(i,t))||Yt(o.removedNodes,i=>_r(i,t))))return!0;return!1}function Cr(e,t={}){let a=t.elementChangesOnly!==!1;for(let n of e??[]){if(n===null||typeof n!="object"||n.type!=="childList"||Sr(n.target))continue;let o=a?i=>Tr(i):i=>i!==null&&typeof i=="object";if(Yt(n.addedNodes,o)||Yt(n.removedNodes,o))return!0}return!1}var gt="pocket",Za={section:"手机访问",title:"📱 手机访问",subtitle:"手机扫码打开的就是电脑上的这个界面，实时同步",developer:"开发者：大哈",starAsk:"⭐ 顺手留颗 Star，大哈能高兴一整天",starCta:"好，这就去 Star",restarted:"已重启",reloadFailed:"自动刷新没成功（新进程可能还在启动）",reloadNow:"刷新页面",ok:"知道了",loadingStatus:"正在读取状态…",offlineHint:"暂时连不上宿主（可能正在重启），恢复后会自动刷新状态",updateFailedTitle:"更新失败",later:"稍后",bgHint:"进程在后台运行（不挂终端）。如需停止：{cmd}",updatedRestart:"已更新 v{ver}，重启生效",updateAutoRestarting:"已更新 v{ver}，正在自动重启…",updatedOk:"已更新 v{ver}",updateAvailable:"新版本 v{ver}",updating:"更新中…",updateTo:"更新到 v{ver}",restartingNow:"正在重启生效…",restarting:"重启中…",restartNow:"🔄 重启 dsh web 生效",updatingDetail:"⏳ 更新中（通常 1-2 分钟）· 已等待 {s} 秒",restartingDetail:"⏳ 正在重启生效（通常 10-30 秒）· 已等待 {s} 秒",updatedAutoDetail:"已更新，正在自动重启生效，请稍候刷新",updatedRestartDetail:"已更新，重启 dsh web 生效",updateFailed:"失败：{err}（手动更新：dsh plugin --profile web update dsh-pocket --latest -w）",versionRange:"当前 v{cur} → 最新 v{latest}",wanAccess:"公网访问",publicConfig:"公网配置",publicSetupHint:"固定域名模式需要你自己的 Cloudflare 域名与 Tunnel Token；也可以切回「随机域名（免账号）」零配置使用。",publicConfigure:"配置公网访问",pinLabel:"访问密码",advAddress:"高级 · 手动选地址",wanOffHint:"公网已关闭。开启后可通过自配固定域名从任何网络访问（每次开启需确认免责声明）",resetFactory:"🧹 恢复出厂设置",resetGo:"恢复",resetIntro:"设置搞出问题时的临时兜底：清空本机配置并重设随机密码（DSH 的会话、模型、插件配置不受影响）",resetTitle:"⚠️ 确认恢复出厂设置？",resetBody:`将清空并恢复默认：
① 开关：局域网访问=开、访问密码=开、手机端右边栏=开、局域网地址=自动
② 公网：关闭公网访问，清空 Tunnel Token、固定域名与自动恢复标记；重新配置前保持关闭
③ 密码：公网和局域网都换成新的随机 8 位密码（旧密码立即作废，手机需重新输入）

DSH 自身的会话、模型、插件配置不受影响；此操作不可撤销。`,resetConfirm:"确认恢复",resetDone:"✅ 已恢复出厂设置：设置已清空，密码已换新（手机需重新输入）",resetFailed:"❌ 恢复失败，请重试",resetPartial:"⚠️ 重置不完整：部分设置或密码没能写入磁盘，详情见下方提示",pinSaveMemoryOnly:"⚠️ 密码只在本次运行有效：写入磁盘失败，重启后会失效",lanTitle:"📶 局域网（同一 WiFi）",lanHint:"手机连接同一 WiFi 后扫码即可打开",lanAccess:"局域网访问",lanDisabledHint:"局域网访问已关闭：手机扫码/链接均不可用（公网不受影响）。点「开」恢复。",lanToggleTitleOff:"关闭局域网访问",lanToggleBodyOff:"关闭后，同一 WiFi 下的手机将无法扫码访问（局域网二维码/链接立即失效）。公网访问不受影响。确定关闭？",lanToggleTitleOn:"开启局域网访问",lanToggleBodyOn:"开启后，同一 WiFi 的手机扫码即可访问（默认需输入局域网密码）。确定开启？",confirm:"确定",lanAddress:"局域网地址",lanAddressAuto:"自动（推荐）",lanPin:"局域网访问密码",on:"开",off:"关",lanPinValue:"🔐 访问密码：{pin}（手机打开需输入；与公网密码分开）",lanPinCustomValue:"🔐 访问密码：{pin}（自定义；手机打开需输入）",refresh:"刷新",customize:"自定义",customizing:"新密码（8–64 位，英文字母或数字）：",save:"保存",cancel:"取消",pinInvalid:"密码必须是 8–64 位英文字母或数字",pinCharsFiltered:"只保留英文字母和数字，其他字符已被忽略",pinCustomHint:"自定义密码不会自动换新；泄露后请主动修改",lanPinOff:"🔓 密码已关闭：扫码直连，无需密码（仅同一局域网设备可访问；公网仍要密码）",lanPinRemoteHint:"为避免公网访客拿到局域网密码，这里只在本机/局域网内显示；需要查看请改用局域网地址打开设置。",lanPinUnavailable:"暂时读不到局域网访问密码，请刷新页面重试。",lanLocalOnly:"局域网入口的开/关与地址只允许在本机或局域网内修改；你现在是通过公网隧道访问的。",wanLocalOnly:"公网隧道的开启/停止与配置只允许在本机或局域网内操作；通过隧道访问时只能查看状态。",resetLocalOnly:"恢复出厂设置只允许在本机或局域网内执行。",lanStarting:"代理未就绪…",mobileRightbar:"手机端右边栏",mobileRightbarHint:"显示原生右边栏入口；普通手机可按需关闭，折叠屏展开后使用更方便",prefsTitle:"手机端偏好",prefsHint:"这些开关只影响手机上的显示，桌面端不受影响",statusOn:"已开启",statusOff:"已关闭",statusConnected:"已连接",mobilePinchZoom:"手机端两指捏合缩放",mobilePinchZoomHint:"默认关闭：两指捏合禁用、页面锁定 1x；开启后恢复捏合，页面意外被放大时可用它还原",mobileFontSize:"手机端字号",mobileFontSizeHint:"默认「跟随桌面」，桌面改字号时手机同步变化；选择具体字号后仅手机会话正文独立变化，不影响桌面设置",mobileFontFollow:"跟随桌面",wanTitle:"🌐 公网（人在外面）",wanHint:"默认随机域名（免 Cloudflare 账号）；也可配置固定域名让地址重启不变",tunnelModeLabel:"公网模式",modeQuick:"随机域名（免账号）",modeNamed:"固定域名",quickWanHint:"零配置：开启后由 cloudflared 分配临时随机域名，不需要 Cloudflare 账号",quickHow:"点击「开启公网访问」后，cloudflared 会分配一个临时的 trycloudflare.com 地址；关闭或重启后旧地址即失效，重启时若之前开着会自动恢复并换新地址。无需登录 Cloudflare。",quickSecurity:"随机域名会被 Cloudflare 回收并可能分给他人：请勿收藏链接，用完立即关闭。每次开启会轮换访问密码（自定义密码除外）。",quickRunningHint:"随机临时域名（Cloudflare Quick Tunnel）——重启后会自动恢复并换新地址；关闭公网后不恢复",quickOffHint:"零配置临时公网：开启后获得随机 trycloudflare.com 地址；无需 Cloudflare 账号。",modeSwitchHint:"切换模式会停止正在运行的公网隧道；请重新开启以应用新模式。",modeFormPending:"请先保存或取消固定域名配置",configStopped:"配置已保存，正在运行的公网隧道已停止；请重新开启以应用新配置。",wanPin:"🔐 访问密码：{pin}（随机域名每次开启会换新；固定域名不自动换新；手机打开链接需输入）",wanPinCustom:"🔐 访问密码：{pin}（自定义；随机域名与固定域名都不自动换新）",stopTunnel:"关闭公网",enable:"开启公网访问",opening:"开启中…",namedSummary:"固定域名：{host} · Token {token}",namedTokenSet:"已配置",namedTokenMissing:"未配置",namedEdit:"修改",namedHostnameLabel:"固定域名：",namedTokenLabel:"Tunnel Token（留空 = 保持不变）：",namedHow:"请用自己的 Cloudflare 账号和域名，在 Zero Trust → Networks → Tunnels 创建命名隧道并复制 Token；自行添加 Public Hostname 路由，将 Service 指向本机实际代理端口（通常为 http://127.0.0.1:3081，改过端口请相应修改）。保存配置不会自动开启公网。",namedSecurity:"固定域名长期可被发现、更易被扫描。请设置自定义强密码并用完即关；公网密码不会随启停或重启自动换新，泄露后请主动修改。",namedNeedCfg:"请先填写自己的 Cloudflare 固定域名与 Tunnel Token",namedRunningHint:"自配固定域名（Cloudflare 命名隧道）——地址不随重启变化",namedWanHint:"使用你自己的 Cloudflare 固定域名与 Tunnel Token，地址不随重启变化",namedTakeEffect:"配置已保存，不会自动开启公网；保存会自动停止正在运行/连接中的旧隧道，需重新开启后生效",disclaimerTitle:"⚠️ 安全免责声明",disclaimerBody:"开启公网 = 把本机 DSH（能执行代码）暴露到互联网。任何人拿到公网链接和密码，都能访问甚至操作你的电脑。请确认：① 使用自定义强密码或妥善保管自动密码；② 用完立即「关闭公网」；③ 公司/涉密网络请先确认合规。",disclaimerAgree:"我已知情，同意开启",disclaimerHint:"请勾选「我已知情」后再开启公网",downloading:"⏳ 下载 cloudflared（首次约 20-50MB，通常 1-2 分钟；之后秒开）· 已等待 {s} 秒",connecting:"⏳ 连接 Cloudflare 边缘（通常 5-30 秒）· 已等待 {s} 秒{suffix}",slowHint:" — 有点久？检查是否开着代理/VPN（Clash TUN 等）",error:"❌ 开启失败：{detail}（可重试；若是代理/VPN 问题见 README 排障）",unknownError:"未知错误",feedback:"有问题？欢迎到 GitHub Issues 反馈 🙏",fileGuardMsg:"手机上无法直接打开电脑上的文件",fileCopy:"复制",fileCopyDone:"已复制文件内容（{kb} KB）",fileCopyFailed:"复制失败",fileCopyFailedFallback:"复制失败，下方可长按选择",fileFallbackTitle:"复制失败，长按下方文本选择",fileFallbackClose:"关闭",fileTooLarge:"文件过大（{size}MB），已跳过复制",fileTruncated:"…已截断",copyLink:"复制链接",copied:"✅ 已复制地址",copyFailed:"复制失败，请长按地址手动复制",pinShow:"显示",pinHide:"隐藏"},Ar={section:"Phone access",title:"📱 Phone access",subtitle:"The phone shows this exact screen, live",developer:"Developer: daha1216 (大哈)",starAsk:"⭐ Drop a Star if it helped — it makes daha1216’s day",starCta:"★ Star it on GitHub",restarted:"Restarted",reloadFailed:"Auto-reload did not go through (the new process may still be starting)",reloadNow:"Reload",ok:"Got it",loadingStatus:"Loading status…",offlineHint:"Cannot reach the host right now (it may be restarting); status refreshes automatically once it is back",updateFailedTitle:"Update failed",later:"Later",bgHint:"Running in the background (not attached to a terminal). To stop: {cmd}",updatedRestart:"Updated to v{ver} — restart to apply",updateAutoRestarting:"Updated to v{ver} — auto-restarting…",updatedOk:"Updated to v{ver}",updateAvailable:"Update available: v{ver}",updating:"Updating…",updateTo:"Update to v{ver}",restartingNow:"Restarting to apply…",restarting:"Restarting…",restartNow:"🔄 Restart dsh web now",updatingDetail:"⏳ Updating (usually 1-2 min) · {s}s elapsed",restartingDetail:"⏳ Restarting to apply (usually 10-30s) · {s}s elapsed",updatedAutoDetail:"Updated — auto-restarting in progress, refresh shortly",updatedRestartDetail:"Updated — restart dsh web to apply",updateFailed:"Failed: {err} (manual update: dsh plugin --profile web update dsh-pocket --latest -w)",versionRange:"Current v{cur} → latest v{latest}",wanAccess:"Public access",publicConfig:"Public configuration",publicSetupHint:'Fixed-domain mode needs your own Cloudflare hostname and Tunnel Token; switch back to "Random URL (no account)" for zero-config access.',publicConfigure:"Configure public access",pinLabel:"Access PIN",advAddress:"Advanced · Pick address",wanOffHint:"Public access is off. Enable it to use your configured hostname from any network (accept the disclaimer on each enable).",resetFactory:"🧹 Factory reset",resetGo:"Reset",resetIntro:"Temporary fallback when settings break: clear local config and re-roll random PINs (DSH sessions, models and plugin config are untouched)",resetTitle:"⚠️ Confirm factory reset?",resetBody:`This clears and restores defaults:
① Switches: LAN access on, access PIN on, mobile right sidebar on, LAN address auto
② Public: access stopped; Tunnel Token, fixed hostname and auto-restore marker cleared. Public access stays off until configured again
③ PINs: both public and LAN become new random 8-character PINs (old ones stop working; the phone must re-enter)

Your DSH sessions, models and plugin config are untouched. This cannot be undone.`,resetConfirm:"Reset",resetDone:"✅ Factory reset done: settings cleared and PINs re-rolled (re-enter the PIN on your phone)",resetFailed:"❌ Reset failed — please retry",resetPartial:"⚠️ Reset incomplete: some settings or PINs could not be written to disk — see the hint below",pinSaveMemoryOnly:"⚠️ PIN is only valid for this run: writing to disk failed, so it reverts after a restart",lanTitle:"📶 LAN (same Wi-Fi)",lanHint:"Scan to open once your phone is on the same Wi-Fi",lanAccess:"LAN access",lanDisabledHint:'LAN access is off — the QR code and link are unavailable (public access is unaffected). Tap "On" to restore.',lanToggleTitleOff:"Turn off LAN access",lanToggleBodyOff:"Once off, phones on the same Wi-Fi can no longer scan to connect (the LAN QR code and link stop working immediately). Public access is unaffected. Turn it off?",lanToggleTitleOn:"Turn on LAN access",lanToggleBodyOn:"Once on, phones on the same Wi-Fi can scan to connect (a LAN PIN is required by default). Turn it on?",confirm:"Confirm",lanAddress:"LAN address",lanAddressAuto:"Auto (recommended)",lanPin:"LAN access PIN",on:"On",off:"Off",lanPinValue:"🔐 PIN: {pin} (required on the phone; separate from the public PIN)",lanPinCustomValue:"🔐 PIN: {pin} (custom; required on the phone)",refresh:"Refresh",customize:"Customize",customizing:"New PIN (8–64 chars, letters/digits): ",save:"Save",cancel:"Cancel",pinInvalid:"PIN must be 8–64 characters (letters and digits only)",pinCharsFiltered:"Only letters and digits are kept; other characters were ignored",pinCustomHint:"Custom PINs do not rotate automatically; change yours if it leaks.",lanPinOff:"🔓 PIN off — scan & go, no PIN (LAN devices only; public still requires PIN)",lanPinRemoteHint:"Hidden over the tunnel so public visitors cannot read the LAN PIN. Open Settings via the LAN address to view it.",lanPinUnavailable:"Couldn't read the LAN PIN; refresh the page and try again.",lanLocalOnly:"LAN access can only be toggled or re-addressed from the host or the local network; you are visiting through the public tunnel.",wanLocalOnly:"Starting, stopping and configuring the public tunnel is local-only; over the tunnel you can only view its status.",resetLocalOnly:"Factory reset can only be run from the host or the local network.",lanStarting:"Proxy starting…",mobileRightbar:"Mobile right sidebar",mobileRightbarHint:"Show the native right-sidebar entry; disable it for a compact phone header or keep it on for an unfolded display",prefsTitle:"Mobile preferences",prefsHint:"These options only affect the phone layout; the desktop is untouched",statusOn:"On",statusOff:"Off",statusConnected:"Connected",mobilePinchZoom:"Mobile pinch zoom",mobilePinchZoomHint:"Off by default: two-finger pinch disabled, page locked at 1x; turn on to restore pinch for recovering from accidental zoom",mobileFontSize:"Mobile font size",mobileFontSizeHint:'Defaults to "Follow desktop", so desktop font changes also affect the phone. Choose a specific size for independent mobile conversation text without changing the desktop setting.',mobileFontFollow:"Follow desktop",wanTitle:"🌐 Anywhere (public)",wanHint:"Random URL by default (no Cloudflare account); configure a fixed domain to keep the address stable across restarts.",tunnelModeLabel:"Public mode",modeQuick:"Random URL (no account)",modeNamed:"Fixed domain",quickWanHint:"Zero config: cloudflared assigns an ephemeral random URL; no Cloudflare account needed",quickHow:'Click "Enable anywhere" and cloudflared assigns a temporary trycloudflare.com address; the old address stops working when you turn public access off or restart, and a restart auto-restores it with a new address if it was on. No Cloudflare login needed.',quickSecurity:"Cloudflare recycles random subdomains and may hand them to others: do not bookmark the URL, and turn public access off when done. The PIN rotates on every start unless you set a custom one.",quickRunningHint:"Ephemeral random URL (Cloudflare Quick Tunnel) — auto-restores with a new address after a restart; stopping public access disables restore",quickOffHint:"Zero-config public access: get a random trycloudflare.com address; no Cloudflare account required.",modeSwitchHint:"Switching modes stops the running public tunnel; enable it again to apply the new mode.",modeFormPending:"Save or cancel the fixed-domain configuration first",configStopped:"Configuration saved. The running public tunnel was stopped; enable it again to apply the new configuration.",wanPin:"🔐 PIN: {pin} (rotated on every Quick Tunnel start; not for fixed domains; required on the phone)",wanPinCustom:"🔐 PIN: {pin} (custom; not rotated for either mode)",stopTunnel:"Stop",enable:"Enable anywhere",opening:"Enabling…",namedSummary:"Fixed domain: {host} · Token {token}",namedTokenSet:"configured",namedTokenMissing:"not set",namedEdit:"Edit",namedHostnameLabel:"Fixed domain:",namedTokenLabel:"Tunnel Token (blank = keep current):",namedHow:"Use your own Cloudflare account and domain. Create a named tunnel in Zero Trust → Networks → Tunnels, copy its Token, and add a Public Hostname route yourself. Point its Service to the actual local proxy port (usually http://127.0.0.1:3081; adjust if changed). Saving does not start public access.",namedSecurity:"A fixed hostname remains discoverable and is easier to scan. Use a strong custom PIN and turn access off when done. The public PIN does not rotate on stop/start or restart; change it yourself if it leaks.",namedNeedCfg:"Set your own Cloudflare fixed hostname and Tunnel Token first",namedRunningHint:"Your configured hostname (Cloudflare named tunnel) — unchanged on restart",namedWanHint:"Uses your own Cloudflare fixed hostname and Tunnel Token; the address stays stable across restarts.",namedTakeEffect:"Configuration saved; public access is not started automatically. Saving stops any running/connecting old tunnel; enable it again to apply changes.",disclaimerTitle:"⚠️ Security disclaimer",disclaimerBody:"Enabling public access exposes this computer’s DSH (which can execute code) to the internet. Anyone with the public link and PIN can reach — and operate — your computer. Please confirm: ① use a strong custom PIN or keep the auto-generated one safe; ② turn public access OFF as soon as you’re done; ③ on a corporate/classified network, confirm compliance first.",disclaimerAgree:"I understand and agree",disclaimerHint:'Check "I understand" before enabling public access',downloading:"⏳ Downloading cloudflared (first run ~20-50MB, usually 1-2 min; instant afterward) · {s}s elapsed",connecting:"⏳ Connecting to Cloudflare edge (usually 5-30s) · {s}s elapsed{suffix}",slowHint:" — taking long? Check for a proxy/VPN (e.g., Clash TUN)",error:"❌ Failed to enable: {detail} (you can retry; for proxy/VPN issues see the README)",unknownError:"unknown error",feedback:"🙏 Questions? Open an issue on GitHub",fileGuardMsg:"Cannot open a file stored on your computer directly from the phone",fileCopy:"Copy",fileCopyDone:"File content copied ({kb} KB)",fileCopyFailed:"Copy failed",fileCopyFailedFallback:"Copy failed — long-press below to select instead",fileFallbackTitle:"Copy failed — long-press the text below to select it",fileFallbackClose:"Close",fileTooLarge:"File too large ({size}MB), copy skipped",fileTruncated:"… truncated",copyLink:"Copy link",copied:"✅ Address copied",copyFailed:"Copy failed — long-press the address to copy it manually",pinShow:"Show",pinHide:"Hide"};var Xd=`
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
  body[data-dsh-pocket-layout="mobile"] [data-mobile-nav="frame"] [data-phase] header:has([data-conversation-tabs]) {
    overflow: hidden !important;
  }
  @supports (overflow: clip) {
    body[data-dsh-pocket-layout="mobile"] [data-mobile-nav="frame"] [data-phase] header:has([data-conversation-tabs]) {
      overflow-x: clip !important;
      overflow-y: visible !important;
    }
  }
  body[data-dsh-pocket-layout="mobile"] [data-slot="conversation.session.header"] > div:has(> [data-conversation-tabs]) {
    min-width: 660px !important;
  }
  body[data-dsh-pocket-layout="mobile"] [data-slot="conversation.session.header"] > div:has(> [data-conversation-tabs]) > [data-conversation-tabs] {
    max-width: calc(100vw - 66px) !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    touch-action: pan-x;
    scrollbar-width: none;
  }
  body[data-dsh-pocket-layout="mobile"] [data-slot="conversation.session.header"] > div:has(> [data-conversation-tabs]) > [data-conversation-tabs]::-webkit-scrollbar {
    display: none;
  }
  html body[data-dsh-pocket-layout="mobile"] [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]):has([class*="viewsMoreAnchor"]):has([data-conversation-tabs]) [data-subagent-action]:not([class*="_switcherRoot"]) {
    right: 34px !important;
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
}`;function Mr(e){let t=new URL(window.location.href).searchParams.get("dsh-layout"),a=t??"",n=window.matchMedia("(max-width: 1023px) and (pointer: coarse)"),o=yr(t),i=xr({urlValue:a,stored:o,narrowMatch:n.matches});if(document.body?.setAttribute("data-dsh-pocket-layout",i),i==="desktop")return;let r=n;i==="mobile"&&(r={matches:!0,addEventListener:()=>{},removeEventListener:()=>{}});let c=a.trim().toLowerCase();c==="desktop"||c==="mobile"||c!=="auto"&&(o==="desktop"||o==="mobile")||e.effect(()=>{let s=()=>{document.body?.setAttribute("data-dsh-pocket-layout",n.matches?"mobile":"desktop")};return n.addEventListener("change",s),()=>{n.removeEventListener("change",s)}},"dsh-pocket: auto layout attribute sync on breakpoint change");let p=(s,d)=>{e.effect(()=>{let u,f=()=>{u?.(),u=r.matches?d():void 0};return f(),r.addEventListener?.("change",f),()=>{r.removeEventListener?.("change",f),u?.()}},s)};hr(e),br(e),e.effect(()=>{let s=!0,d=w=>{document.body?.setAttribute(et,w?"on":"off")},u=w=>{d(w.detail?.enabled===!0)},f=async()=>{try{let w=await e.connection.rpc.call(Ae,U.status,{});s&&d(w?.ok===!0?w.value?.mobileRightbarEnabled!==!1:!0)}catch{s&&d(!0)}};return window.addEventListener(tt,u),f(),()=>{s=!1,window.removeEventListener(tt,u),document.body?.removeAttribute(et)}},"dsh-mobile-nav: optional right sidebar"),e.effect(()=>{let s=!0,d=w=>{document.body?.setAttribute(De,w?"on":"off")},u=w=>{d(w.detail?.enabled===!0)},f=async()=>{try{let w=await e.connection.rpc.call(Ae,U.status,{});s&&d(w?.ok===!0?w.value?.mobilePinchZoomEnabled===!0:!1)}catch{s&&d(!1)}};return window.addEventListener(at,u),f(),()=>{s=!1,window.removeEventListener(at,u),document.body?.removeAttribute(De)}},"dsh-pocket: pinch-zoom setting"),e.effect(()=>{let s=!0,d=w=>{let y=document.body;if(!y)return;let k=Number(w);Number.isInteger(k)&&k>=12&&k<=22?(y.style.setProperty(Me,`${k}px`),y.setAttribute(Le,String(k))):(y.style.removeProperty(Me),y.removeAttribute(Le))},u=w=>{d(Number(w.detail?.size)||0)},f=async()=>{try{let w=await e.connection.rpc.call(Ae,U.status,{});s&&d(w?.ok===!0&&Number(w.value?.mobileFontSize)||0)}catch{s&&d(0)}};return window.addEventListener(nt,u),f(),()=>{s=!1,window.removeEventListener(nt,u),document.body?.style.removeProperty(Me),document.body?.removeAttribute(Le)}},"dsh-pocket: mobile font size"),p("dsh-pocket: mobile zoom lock",()=>{let s=0,d=()=>{s=window.visualViewport?.scale??0},u=w=>{let y=w.scale,k=typeof y=="number"&&Number.isFinite(y)&&y<1;if(document.body?.getAttribute(De)!=="on"){if(s>1.0001&&k)return;w.preventDefault();return}s>0&&s*y<=s||w.preventDefault()},f=()=>{s=0};return document.addEventListener("gesturestart",d,{passive:!1}),document.addEventListener("gesturechange",u,{passive:!1}),document.addEventListener("gestureend",f,{passive:!1}),()=>{document.removeEventListener("gesturestart",d),document.removeEventListener("gesturechange",u),document.removeEventListener("gestureend",f)}}),p("dsh-pocket: dialog focus containment",()=>{let s='[role="dialog"][aria-modal="true"]',d='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',u=[],f=l=>l.hasAttribute("data-mobile-nav")||l.parentElement?.hasAttribute("data-mobile-nav")===!0,w=l=>Array.from(l.querySelectorAll(d)).filter(A=>A.getClientRects().length>0),y=l=>!l.closest('[aria-hidden="true"], [inert]')&&l.getClientRects().length>0,k=()=>{let l=Array.from(document.querySelectorAll(s)).filter(A=>f(A)&&y(A));return l.length>0?l[l.length-1]:null},x=null,C=l=>{if(x===null||!x.isConnected||l.key!=="Tab")return;let A=w(x);if(A.length===0){l.preventDefault(),document.activeElement!==x&&x.focus({preventScroll:!0});return}let T=A[0],M=A[A.length-1],L=document.activeElement;l.shiftKey&&(L===T||!x.contains(L))?(l.preventDefault(),M.focus({preventScroll:!0})):!l.shiftKey&&(L===M||!x.contains(L))&&(l.preventDefault(),T.focus({preventScroll:!0}))};document.addEventListener("keydown",C,!0);let _=()=>{let l=k();if(l===x)return;if(x!==null&&l!==null){x=l,l.hasAttribute("tabindex")||l.setAttribute("tabindex","-1"),(w(l)[0]??l).focus({preventScroll:!0});return}if(x!==null){let M=u.pop();x=null,M!==void 0&&M.isConnected&&M.focus({preventScroll:!0});return}if(x=l,l===null)return;let A=document.activeElement;A!==null&&A!==document.body&&!l.contains(A)&&u.push(A),l.hasAttribute("tabindex")||l.setAttribute("tabindex","-1"),(w(l)[0]??l).focus({preventScroll:!0})},b=0,E=()=>{b===0&&(b=requestAnimationFrame(()=>{b=0,_()}))};_();let m=new MutationObserver(l=>{Xa(l,s)&&E()});return m.observe(document.body,{childList:!0,subtree:!0}),()=>{document.removeEventListener("keydown",C,!0),m.disconnect(),b!==0&&cancelAnimationFrame(b),x?.removeAttribute("tabindex"),x=null,u.length=0}}),p("dsh-pocket: explorer availability (issue #48)",()=>{let s=()=>document.querySelector('[data-mobile-nav="frame"]'),d=0,u=()=>{d=0;let k=document.querySelector("[data-aionui-explorer-col]")!==null?"1":"0",x=s();x!==null&&x.getAttribute("data-mobile-nav-explorer")!==k&&x.setAttribute("data-mobile-nav-explorer",k)};u();let f=window.setTimeout(u,1500),w=()=>{d===0&&(d=requestAnimationFrame(u))},y=new MutationObserver(k=>{Cr(k)&&w()});return y.observe(document.body,{childList:!0,subtree:!0}),()=>{window.clearTimeout(f),d!==0&&cancelAnimationFrame(d),y.disconnect(),s()?.removeAttribute("data-mobile-nav-explorer")}}),e.effect(()=>{let s=document.createElement("style");return s.dataset.plugin="dsh-pocket",s.dataset.pluginCss="dsh-pocket/mobile-extras.css",s.textContent=Xd,document.head.appendChild(s),()=>{s.remove()}},"dsh-pocket: mobile extra styles (issue #17/#48)"),p("dsh-pocket: settling watchdog (host reconnect leaves composer hidden)",()=>{let s="data-dshp-settling-stale",d=kr(),u=Er(),f=new Map,w=0,y=0,k=!1,x=()=>performance.now(),C=()=>{let P=e.connection,q=typeof P?.generation?.getSnapshot=="function";return $a({hasGeneration:q,generation:q?P.generation?.getSnapshot?.():void 0,state:q?void 0:P?.state?.getSnapshot?.()})},_=()=>{try{let P=e.sessions?.list?.getSnapshot?.();if(P===null||typeof P!="object")return;if(typeof P.current=="string")return P.current;for(let q in P.byId){let B=P.byId[q];if(B===void 0)continue;let ae=B.retainedBy?.mainView;if(typeof ae=="number"&&ae>0&&typeof B.id=="string")return B.id}}catch{}},b=P=>{if(P===void 0)return{};try{let q=e.sessions?.manager?.get?.(P);if(q===void 0)return{};let B=q.getSnapshot?.()?.openState;if(typeof B!="string")return{};let ae="openPromise"in q?q.openPromise===null||q.openPromise===void 0?"gone":"live":"unknown";return{openState:B,openPromise:ae}}catch{return{}}},E=()=>{try{let P=e.connection;typeof P?.reconnect=="function"&&P.reconnect()}catch{}},m=P=>{let q=P.getAttribute("data-conversation-session");if(typeof q=="string"&&q!=="")return q;let ae=P.querySelector("[data-conversation-session]")?.getAttribute("data-conversation-session");return typeof ae=="string"&&ae!==""?ae:void 0},l=(P,q)=>{P&&E();try{let B=(q===void 0?void 0:m(q))??_();if(B===void 0)return;let ae=e.sessions?.manager?.get?.(B);if(typeof ae?.resync!="function")return;ae.resync()}catch{}},A=P=>{let q=f.get(P);q!==void 0&&(window.clearTimeout(q),f.delete(P))},T=P=>P.getAttribute("data-phase")==="settling"?"data-phase":P.getAttribute("data-content-phase")==="settling"?"data-content-phase":null,M=P=>{if(k||!P.isConnected||T(P)===null)return;let q=m(P)??_(),B=d.decide(P,x(),b(q));if(B.repair&&l(B.reconnect,P),!B.stale){B.waiting&&L(P,B.remainingMs??2500);return}P.getAttribute(s)===null&&P.setAttribute(s,"")},L=(P,q=2500)=>{f.has(P)||f.set(P,window.setTimeout(()=>{f.delete(P),M(P)},Math.max(0,q)))},O='[data-phase="settling"],[data-content-phase="settling"]',I='[data-phase="settling"],[data-content-phase="settling"],[data-dshp-settling-stale]',N=()=>{if(w=0,k)return;let P=x(),q=document.querySelectorAll(O);for(let B of Array.from(document.querySelectorAll(`[${s}]`)))T(B)===null&&(B.removeAttribute(s),d.release(B));for(let B of Array.from(q))d.observe(B,P),L(B);for(let B of Array.from(f.keys()))(!B.isConnected||T(B)===null)&&(A(B),d.release(B))},H=()=>{w===0&&!k&&(w=requestAnimationFrame(N))},W=new MutationObserver(P=>{for(let q of P)if(q.type==="attributes"){H();return}Xa(P,I,{skipChatFlow:!1})&&H()});W.observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-phase","data-content-phase"]});let G=()=>{d.noteLink(C(),x());for(let P of Array.from(f.keys()))A(P);H()},te=[];for(let P of["generation","state"])try{let q=e.connection[P];typeof q?.subscribe=="function"&&te.push(q.subscribe(G))}catch{}let de=()=>{d.noteResume(x());for(let P of Array.from(f.keys()))A(P);H()},le=()=>{document.visibilityState==="visible"&&de()},ce=P=>{P.persisted&&de()};return document.addEventListener("visibilitychange",le),window.addEventListener("pageshow",ce),y=window.setInterval(()=>{u.tick(x())&&de()},u.intervalMs),N(),()=>{k=!0,W.disconnect();for(let P of te)P();document.removeEventListener("visibilitychange",le),window.removeEventListener("pageshow",ce),y!==0&&window.clearInterval(y),u.reset(),w!==0&&cancelAnimationFrame(w);for(let P of f.values())window.clearTimeout(P);f.clear(),d.reset();for(let P of Array.from(document.querySelectorAll(`[${s}]`)))P.removeAttribute(s)}},"dsh-pocket: settling watchdog (host reconnect leaves composer hidden)"),p("dsh-pocket: link watchdog (silent disconnect never recovers)",()=>{let u=[6e3,12e3,24e3,6e4],f=0,w=0,y=Number.NEGATIVE_INFINITY,k=!1,x=()=>performance.now(),C=()=>{try{let l=e.connection,A=typeof l?.generation?.getSnapshot=="function";return $a({hasGeneration:A,generation:A?l.generation?.getSnapshot?.():void 0,state:A?void 0:l?.state?.getSnapshot?.()}).down}catch{return!1}},_=()=>{try{let l=e.connection;typeof l?.reconnect=="function"&&l.reconnect()}catch{}},b=()=>{if(k)return;let l=x();if(!C()){f=0,w=0,y=Number.NEGATIVE_INFINITY;return}if(f===0){f=l;return}if(l-f<12e3||document.visibilityState!=="visible")return;let A=u[Math.min(w,u.length-1)];l-y<A||(w+=1,y=l,_())},E=window.setInterval(b,4e3),m=()=>{document.visibilityState==="visible"&&b()};return document.addEventListener("visibilitychange",m),b(),()=>{k=!0,window.clearInterval(E),document.removeEventListener("visibilitychange",m)}},"dsh-pocket: link watchdog (silent disconnect never recovers)"),p("dsh-pocket: keyboard height css var (--dshp-kb)",()=>{let s=window.visualViewport;if(s==null)return()=>{};let d=document.documentElement,u=0,f="",w=0,y=!1,k=null,x=()=>(k!==null&&k.isConnected&&k.matches("[data-composer-seat]")&&k.getClientRects().length>0||(k=Array.from(document.querySelectorAll("[data-composer-seat]")).find(b=>b.getClientRects().length>0)??null),k),C=()=>{u=0;let b=Math.max(0,window.innerHeight-s.height-s.offsetTop),E=0;if(Math.abs(s.scale-1)<.01){let A=x();if(A!==null){let T=A.getBoundingClientRect().bottom+(y?w:0);E=Math.max(0,T-s.height)}}let m=Math.min(Math.max(b,E),Math.round(window.innerHeight*.6));w=m,y=m>0;let l=`${Math.round(m)}px`;l!==f&&(f=l,d.style.setProperty("--dshp-kb",l),m>0?d.setAttribute("data-dshp-kb","open"):d.removeAttribute("data-dshp-kb"))},_=()=>{u===0&&(u=requestAnimationFrame(C))};return s.addEventListener("resize",_),s.addEventListener("scroll",_),C(),()=>{s.removeEventListener("resize",_),s.removeEventListener("scroll",_),u!==0&&cancelAnimationFrame(u),k=null,d.style.removeProperty("--dshp-kb"),d.removeAttribute("data-dshp-kb")}}),p("dsh-pocket: standalone viewport guard (scroll residue / short layout viewport)",()=>{let s=window.visualViewport;if(s==null)return()=>{};let d=document.documentElement,u=0,f=0,w=!1,y=null,k=0,x=new URLSearchParams(window.location.search).has("dshp-diag"),C=E=>{y===null&&(y=document.createElement("div"),y.dataset.dshPocketDiag="1",y.style.cssText="position:fixed;top:calc(env(safe-area-inset-top, 0px) + 2px);left:2px;z-index:2147483647;font:10px/1.4 ui-monospace,Menlo,Consolas,monospace;background:rgba(0,0,0,.65);color:#4ade80;padding:2px 6px;border-radius:4px;pointer-events:none;white-space:normal;width:calc(100vw - 8px);word-break:break-all",document.body.appendChild(y));let m=Array.from(document.querySelectorAll("[data-composer-seat]")).find(N=>N.getClientRects().length>0)??null,l=m?.closest("[data-conversation-scroll]")??null,A=l?.querySelector('[class*="_viewArea"]')??null,T=" va=-/col=-/nz=-";if(A!==null){T=` va=${Math.round(A.getBoundingClientRect().height)}/col=-/nz=-`;let N=A;for(let H=0;H<6&&N!==null;H+=1){if(N.children.length>10){let W=Array.from(N.children).filter(G=>G.offsetHeight>0).length;T=` va=${Math.round(A.getBoundingClientRect().height)} col=${Math.round(N.getBoundingClientRect().height)} nz=${W}/${N.children.length}`;break}N=N.firstElementChild}}let M=l===null?"":` sb=${l.clientHeight}/${l.scrollHeight}@${Math.round(l.scrollTop)}`,L=m===null?"":` seatB=${Math.round(m.getBoundingClientRect().bottom)}`,O=getComputedStyle(d).getPropertyValue("--dshp-kb").trim()||"0px",I=d.hasAttribute("data-dshp-kb")?1:0;y.textContent=`tag=1014.3 ih=${window.innerHeight} vv=${Math.round(s.height)} off=${Math.round(s.offsetTop)} sc=${s.scale.toFixed(2)} sy=${window.scrollY}${M}${L}${T} kbc=${O}/f=${I}`,E&&(window.clearTimeout(k),k=window.setTimeout(()=>{y?.remove(),y=null},8e3))},_=()=>{u=0;let E=s.height>=window.innerHeight-8;if(Math.abs(s.scale-1)<.01&&s.height-window.innerHeight>8){if(f===0&&(f=performance.now()),!w&&performance.now()-f>600){w=!0,d.style.setProperty("--dshp-frame-h",`${Math.round(s.height)}px`),d.style.setProperty("--dshp-vh-diff",`${Math.round(s.height-window.innerHeight)}px`),d.setAttribute("data-dsh-pocket-full-height","");let l=Array.from(document.querySelectorAll("[data-conversation-scroll]")).find(A=>A.getClientRects().length>0)??null;l!==null&&l.scrollHeight-l.scrollTop-l.clientHeight<=8&&requestAnimationFrame(()=>{w&&l.isConnected&&(l.scrollTop=l.scrollHeight)}),C(!0)}}else f=0,w&&(w=!1,d.style.removeProperty("--dshp-frame-h"),d.style.removeProperty("--dshp-vh-diff"),d.removeAttribute("data-dsh-pocket-full-height"));!w&&E&&(window.scrollY>1||s.offsetTop>1)&&window.scrollTo(0,0),x&&C(!1)},b=()=>{u===0&&(u=requestAnimationFrame(_))};return s.addEventListener("resize",b),s.addEventListener("scroll",b),window.addEventListener("focusout",b),window.addEventListener("pageshow",b),_(),()=>{s.removeEventListener("resize",b),s.removeEventListener("scroll",b),window.removeEventListener("focusout",b),window.removeEventListener("pageshow",b),u!==0&&cancelAnimationFrame(u),window.clearTimeout(k),y?.remove(),d.style.removeProperty("--dshp-frame-h"),d.style.removeProperty("--dshp-vh-diff"),d.removeAttribute("data-dsh-pocket-full-height")}}),p("dsh-pocket: file open guard + copy button + hide add-workspace (issue #17)",()=>{let s=()=>{try{let w=e.sessions?.list?.getSnapshot?.();if(w===null||typeof w!="object")return;if(typeof w.current=="string")return w.current;for(let y in w.byId){let k=w.byId[y];if(k===void 0)continue;let x=k.retainedBy?.mainView;if(typeof x=="number"&&x>0&&typeof k.id=="string")return k.id}}catch{}},d=()=>{try{let y=(e.get?.("workspaces")??e.workspaces)?.list,k=Array.isArray(y)?y:y&&typeof y=="object"&&"value"in y?y.value:null;if(Array.isArray(k))for(let x of k){let C=x?.cwd??x?.root;if(typeof C=="string"&&C)return C}}catch{}return""},u=w=>{let y=s();return e.connection.rpc.call(Ae,U.fileRead,{path:w,cwd:d(),...y===void 0?{}:{sessionId:y}})},f=e.locale.bind(gt);return vr(u,f)})}var Rr="dsh-pocket:session-list-cache-refreshed",Zd=[120,1200],Or="__dshPocketSessionListCache",Ya=()=>{};function Yd(e){if(e&&e.window)return e.window;if(typeof window<"u")return window;if(typeof globalThis<"u"&&globalThis.window)return globalThis.window}function Pr(e,t={}){let a=Yd(t);if(!a||typeof a.addEventListener!="function"||!e||typeof e.refresh!="function")return Ya;let n=Array.isArray(t.delays)&&t.delays.length>0?t.delays.filter(f=>Number.isFinite(f)&&f>=0):Zd;if(n.length===0)return Ya;let o=!1,i=[],r=0,c=()=>{for(let f of i)clearTimeout(f);i=[]},h=()=>{if(!o)try{let f=e.refresh.call(e);f&&typeof f.catch=="function"&&f.catch(Ya)}catch{}},p=f=>{if(!o&&!(!Number.isFinite(f)||f<=0)&&!(f<=r)){r=f,c();for(let w of n)i.push(setTimeout(h,w))}},s=f=>{let w=f&&f.detail&&f.detail.generation;if(Number.isFinite(w)&&w>0)return w;let y=a[Or];return y&&Number.isFinite(y.generation)?y.generation:0},d=f=>p(s(f));a.addEventListener(Rr,d);let u=a[Or];return u&&Number.isFinite(u.generation)&&u.generation>0&&p(u.generation),()=>{if(!o){o=!0,c();try{a.removeEventListener(Rr,d)}catch{}}}}var Jd="dsh-pocket",ec=["slots","connection","layout","locale","sessionLogDownload","sessions","contextMenus"];function oe(e,t,a){let n=e(t);if(a)for(let[o,i]of Object.entries(a))n=String(n).split(`{${o}}`).join(String(i));return n}async function tc(e,t,a){if(typeof AbortSignal<"u"&&typeof AbortSignal.timeout=="function")return fetch(e,{...t,signal:AbortSignal.timeout(a)});let n=new AbortController,o=setTimeout(()=>n.abort(),a);try{return await fetch(e,{...t,signal:n.signal})}finally{clearTimeout(o)}}function ac(e,t){return new Promise(a=>{if(t?.aborted){a();return}let n=()=>{clearTimeout(o),t?.removeEventListener?.("abort",n),a()},o=setTimeout(n,e);t?.addEventListener?.("abort",n,{once:!0})})}function Qa(e){let t=e!==!1;document.body?.setAttribute(et,t?"on":"off"),window.dispatchEvent(new CustomEvent(tt,{detail:{enabled:t}}))}function Ja(e){let t=e===!0;document.body?.setAttribute(De,t?"on":"off"),window.dispatchEvent(new CustomEvent(at,{detail:{enabled:t}}))}var nc=[0,...Array.from({length:11},(e,t)=>12+t)];function en(e){let t=Number(e),a=Number.isInteger(t)&&t>=12&&t<=22;a?(document.body?.style.setProperty(Me,`${t}px`),document.body?.setAttribute(Le,String(t))):(document.body?.style.removeProperty(Me),document.body?.removeAttribute(Le)),window.dispatchEvent(new CustomEvent(nt,{detail:{size:a?t:0}}))}async function oc(e){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(e),!0}catch{}try{let t=document.createElement("textarea");t.value=e,t.style.cssText="position:fixed;top:0;left:0;opacity:0",document.body.appendChild(t),t.select();let a=document.execCommand("copy");return t.remove(),a===!0}catch{return!1}}var ie=e=>{let t=Qd??{};for(let a of e)if(typeof t[a]=="function")return t[a];return()=>null},K={settings:ie(["IconSettingsOutlineRegular","IconSettingsOutline16"]),lan:ie(["IconLinkOutlineRegular","IconLinkOutline16"]),wan:ie(["IconGlobeOutlineRegular","IconGlobeOutline16"]),pin:ie(["IconShieldOutlineRegular","IconShieldOutline16"]),sliders:ie(["IconSlidersTwoOutlineRegular","IconSlidersTwoOutline16"]),trash:ie(["IconTrashOutlineRegular","IconTrashOutline16"]),copy:ie(["IconCopyOutlineRegular","IconCopyOutline16"]),refresh:ie(["IconRefreshOutlineRegular","IconRefreshOutline16"]),download:ie(["IconDownloadOutlineRegular","IconDownloadOutline16"]),warn:ie(["IconWarningOutlineRegular","IconWarningOutline16"]),info:ie(["IconInfoOutlineRegular","IconInfoOutline16"]),check:ie(["IconCheckCircleOutlineRegular","IconCheckCircleOutline16"]),chevron:ie(["IconChevronDownOutlineRegular","IconChevronDownOutline16"])},Nr=`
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
`;function ic({rpcCall:e,t}){let[a,n]=(0,v.useState)(null),[o,i]=(0,v.useState)(null),[r,c]=(0,v.useState)(null),[h,p]=(0,v.useState)(!1),[s,d]=(0,v.useState)(null),[u,f]=(0,v.useState)(!1),[w,y]=(0,v.useState)(Date.now()),[k,x]=(0,v.useState)({}),[C,_]=(0,v.useState)(!1),[b,E]=(0,v.useState)({}),[m,l]=(0,v.useState)(!1),A=(0,v.useRef)(0),T=(0,v.useRef)(0),M=(0,v.useRef)(0),L=g=>n(S=>S&&{...S,...g}),O=(0,v.useRef)({}),I=async(g,S)=>{T.current=Date.now();let R=O.current;R[g]=(R[g]??0)+1,E(D=>D[g]===!0?D:{...D,[g]:!0});try{return await S()}finally{R[g]=Math.max(0,(R[g]??1)-1),R[g]===0&&(delete R[g],E(D=>{if(D[g]!==!0)return D;let j={...D};return delete j[g],j}))}};(0,v.useEffect)(()=>{let g="dshp-settings-css",S=document.getElementById(g);S&&S.tagName!=="STYLE"&&(S=null),S||(S=document.createElement("style"),S.id=g,document.head.appendChild(S)),S.textContent!==Nr&&(S.textContent=Nr)},[]),(0,v.useEffect)(()=>{if(!(!!((s?.updating||s?.restarting)&&s?.startedAt)||!!(r?.startedAt&&["downloading","starting","registering"].includes(r?.phase??""))))return;let S=setInterval(()=>y(Date.now()),1e3);return()=>clearInterval(S)},[s,r]);let N=g=>g?Math.max(0,Math.floor((w-g)/1e3)):0,H=async(g,S)=>{let R=await e(g,S,typeof AbortSignal<"u"&&typeof AbortSignal.timeout=="function"?AbortSignal.timeout(3e4):void 0);if(!R?.ok)throw new Error(R?.error?.message??"RPC failed");return R.value},W=(0,v.useRef)(null);(0,v.useEffect)(()=>()=>{W.current?.abort()},[]);let G=async()=>{W.current?.abort();let g=new AbortController;W.current=g;let S=Date.now()+3e4;for(;Date.now()<S&&!g.signal.aborted;){try{if((await tc(location.href,{method:"GET",cache:"no-store"},3e3)).ok){g.signal.aborted||location.reload();return}}catch{}await ac(1e3,g.signal)}g.signal.aborted||_(!0)},te=async()=>{let g=Date.now(),S=++M.current;try{let R=await H(U.status,{});if(S!==M.current)return;if(T.current>g){l(!1),A.current=0;return}A.current=0,l(!1),n(R),Qa(R.mobileRightbarEnabled),Ja(R.mobilePinchZoomEnabled),en(R.mobileFontSize),c(R.tunnelState??null),R.desktop&&f(!0),R.restartNotice&&(p(!0),d(null),sessionStorage.getItem("dshp-auto-reloaded")||(sessionStorage.setItem("dshp-auto-reloaded","1"),G()))}catch{if(S!==M.current)return;A.current+=1,A.current>=2&&l(!0)}};(0,v.useEffect)(()=>{te();let g=()=>{document.hidden||te()};document.addEventListener("visibilitychange",g);let S=setInterval(()=>{document.hidden||te()},1e4);return()=>{clearInterval(S),document.removeEventListener("visibilitychange",g),M.current+=1}},[]),(0,v.useEffect)(()=>{try{sessionStorage.removeItem("dshp-auto-reloaded")}catch{}},[]),(0,v.useEffect)(()=>{if(u)return;let g=!0,S=async()=>{if(!document.hidden)try{let j=await H(U.version,{}),re=await(await fetch("https://registry.npmjs.org/dsh-pocket/latest",{cache:"no-store"})).json();if(!g)return;let Ce=typeof re?.version=="string"?re.version:null,sa=typeof re?.repository=="string"?re.repository:re?.repository?.url??null;vn(j.repository??null,sa)&&Ce&&j.current&&da(Ce,j.current)>0?d({current:j.current,latest:Ce,updating:!1,result:null}):j.current&&j.loaded&&da(j.current,j.loaded)>0&&d({current:j.current,latest:j.current,updating:!1,result:"ok",updated:!0})}catch{}},R=()=>{document.hidden||S()};document.addEventListener("visibilitychange",R),S();let D=setInterval(S,900*1e3);return()=>{g=!1,clearInterval(D),document.removeEventListener("visibilitychange",R)}},[u]);let de=async()=>{d(g=>({...g??{},restarting:!0,startedAt:Date.now()}));try{await Promise.race([H(U.restart,{}),new Promise((g,S)=>setTimeout(()=>S(new Error("restart requested (no reply within 3s)")),3e3))]),d(g=>({...g??{},restarting:!0,result:"ok"}))}catch(g){let S=String(g?.message??"");if(/connection|socket|fetch|network|abort|cancelled|ECONN|disconnect|closed|timeout/i.test(S)){d(R=>({...R??{},restarting:!0,result:"ok"}));return}d(R=>({...R??{},restarting:!1,result:"fail",output:g.message}))}},le=async()=>{d(g=>({...g??{},updating:!0,result:null,startedAt:Date.now()}));try{let g=await H(U.update,{});d(S=>({...S??{},updating:!1,result:g.ok?"ok":"fail",autoRestart:g.autoRestart===!0,output:g.output??g.error}))}catch(g){d(S=>({...S??{},updating:!1,result:"fail",output:g.message}))}},[ce,P]=(0,v.useState)(!1),[q,B]=(0,v.useState)(!1),ae=async()=>{if(Z){he(t("modeFormPending"));return}let g=a?.tunnelConfig;if(g?.mode==="named"&&(!g.hostname||!g.tokenSet)){J({hostname:g.hostname??"",token:"",err:t("namedNeedCfg")});return}i(null),c({phase:"starting",detail:"正在开启…",startedAt:Date.now()}),await I("wan",async()=>{try{let S=await H(U.tunnelStart,{disclaimer:!0});n(S),c(S.tunnelState??null)}catch(S){i(S.message),c(null)}})},tn=()=>{if(Z){he(t("modeFormPending"));return}let g=a?.tunnelConfig;if(g?.mode==="named"&&(!g.hostname||!g.tokenSet)){J({hostname:g.hostname??"",token:"",err:null});return}B(!1),P(!0)},Ir=()=>{q&&(P(!1),ae())},Hr=()=>I("wan",async()=>{try{let g=await H(U.tunnelStop,{});n(g),c(g.tunnelState??null),g.stopWarning&&i(g.stopWarning)}catch(g){i(g.message)}}),[Z,J]=(0,v.useState)(null),Fr=g=>I("mode",async()=>{let S=a?.tunnelConfig?.mode==="named"?"named":"quick";if(g===S)return;if(g==="named"&&!(a?.tunnelConfig?.hostname&&a?.tunnelConfig?.tokenSet)){J({hostname:a?.tunnelConfig?.hostname??"",token:"",err:null});return}let R=!!a?.tunnelUrl||["downloading","starting","registering"].includes(a?.tunnelState?.phase);try{let D=await H(U.tunnelSetConfig,{mode:g});n(D),J(null),D.stopWarning&&i(D.stopWarning),he(t(R?"configStopped":"modeSwitchHint"))}catch(D){i(D.message)}}),Jt=()=>I("saveNamed",async()=>{let g=!!a?.tunnelUrl||["downloading","starting","registering"].includes(a?.tunnelState?.phase);try{let S=await H(U.tunnelSetConfig,{mode:"named",hostname:Z?.hostname??"",token:Z?.token||void 0});n(S),J(null),S.stopWarning&&i(S.stopWarning),g&&he(t("configStopped"))}catch(S){J(R=>({...R??{},err:S.message}))}}),[vt,Ze]=(0,v.useState)(!1),zr=async()=>{Ze(!1),i(null),await I("reset",async()=>{try{let g=await H(U.pocketReset,{confirm:!0});n(g),Qa(g.mobileRightbarEnabled),Ja(g.mobilePinchZoomEnabled),en(g.mobileFontSize),J(null),ve(null),fn(!1),x({}),Array.isArray(g?.resetWarnings)&&g.resetWarnings.length>0?(i(g.resetWarnings.join("；")),he(t("resetPartial"))):he(t("resetDone"))}catch(g){i(g.message),he(t("resetFailed"))}})},qr=()=>I("refreshPin",async()=>{try{let g=await H(U.lanTokenRefresh,{});n(S=>S&&{...S,lanToken:g.lanToken}),x(S=>({...S,lan:!1}))}catch(g){i(g.message)}}),Dr=g=>I("lanAuth",async()=>{try{let S=await H(U.lanAuthSetEnabled,{on:g});n(R=>R&&{...R,lanAuthEnabled:S.lanAuthEnabled})}catch(S){i(S.message)}}),Br=g=>I("prefs",async()=>{try{let R=(await H(U.mobileRightbarSetEnabled,{on:g})).mobileRightbarEnabled===!0;L({mobileRightbarEnabled:R}),Qa(R)}catch(S){i(S.message)}}),Wr=g=>I("prefs",async()=>{try{let R=(await H(U.mobilePinchZoomSetEnabled,{on:g})).mobilePinchZoomEnabled===!0;L({mobilePinchZoomEnabled:R}),Ja(R)}catch(S){i(S.message)}}),Vr=g=>I("prefs",async()=>{try{let S=await H(U.mobileFontSetSize,{size:g}),R=Number(S.mobileFontSize)||0;L({mobileFontSize:R}),en(R)}catch(S){i(S.message)}}),[we,Ye]=(0,v.useState)(null),an=g=>Ye(g),jr=()=>{let g=we;if(Ye(null),g!==null)return I("lanToggle",async()=>{try{let S=await H(U.lanSetEnabled,{on:g});n(R=>R&&{...R,lanEnabled:S.lanEnabled})}catch(S){i(S.message)}})},Ur=g=>I("lanAddr",async()=>{try{n(await H(U.lanSetOverride,{ip:g}))}catch(S){i(S.message)}}),[Te,ve]=(0,v.useState)(null),nn=g=>I("savePin",async()=>{if(String(Te?.value??"").length<8){ve(S=>({...S??{},err:t("pinInvalid")}));return}try{let S=await H(U.pinSetCustom,{which:g,value:Te?.value??""});n(R=>R&&{...R,accessToken:g==="public"?S.pin:R.accessToken,lanToken:g==="lan"?S.pin:R.lanToken,publicPinCustom:g==="public"?!0:R.publicPinCustom,lanPinCustom:g==="lan"?!0:R.lanPinCustom}),ve(null),S&&S.persisted===!1&&he(t("pinSaveMemoryOnly"))}catch(S){ve(R=>({...R??{},err:S.message}))}}),on=a?.lanUrl,ne=a?.tunnelUrl,Se=a?.origin==="public",ea=r?.phase??"idle",rn=["downloading","starting","registering"].includes(ea),Gr=r?.detail??"",ta=r?.startedAt??null,pe=a?.tunnelConfig??{mode:"quick",hostname:"",tokenSet:!1},ee=pe.mode==="named",aa=!!(ee&&pe.hostname&&pe.tokenSet),Kr=()=>J({hostname:pe.hostname??"",token:"",err:null}),$r=!!(ne&&(ee?ne!==`https://${pe.hostname}`:!(g=>/^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/i.test(String(g??"")))(ne))),Qe=g=>{let S=String(g??""),R=S.indexOf(" | ");return R<0?S:(t("ok")===Za.ok?S.slice(0,R):S.slice(R+3)).trim()},[sn,ln]=(0,v.useState)(null),na=(0,v.useRef)(null),he=g=>{ln(g),clearTimeout(na.current),na.current=setTimeout(()=>ln(null),2600)};(0,v.useEffect)(()=>()=>clearTimeout(na.current),[]);let oa=(0,v.useRef)(null),dn=ce||we!==null||vt;(0,v.useEffect)(()=>{if(!dn)return;oa.current=document.activeElement;let g=S=>{if(S.key==="Escape"){if(S.preventDefault(),S.stopPropagation(),ce){P(!1);return}if(we!==null){Ye(null);return}vt&&Ze(!1)}};return window.addEventListener("keydown",g),()=>{window.removeEventListener("keydown",g);let S=oa.current;oa.current=null,S&&typeof S.focus=="function"&&S.isConnected&&S.focus()}},[dn,ce,we,vt]);let Je=(g,S,R,D=null)=>(0,v.createElement)("button",{role:"switch",type:"button","aria-checked":!!g,disabled:R===!0,"aria-label":D??void 0,className:"dshp-switch",onClick:R===!0?void 0:S},(0,v.createElement)("span",{className:"dshp-switch-thumb"})),V=(g,...S)=>{let{variant:R="ghost",mini:D=!1,icon:j=null,children:re,...Ce}=g??{},sa=S.length>0?S:re;return(0,v.createElement)("button",{type:"button",...Ce,className:`dshp-btn is-${R}${D?" is-mini":""}`},j?(0,v.createElement)(j,{size:D?12:14}):null,sa)},cn=({on:g,children:S})=>(0,v.createElement)("span",{className:`dshp-chip${g?" is-on":""}`},(0,v.createElement)("span",{className:"dshp-chip-dot"}),S),xt=({icon:g,title:S,sub:R,right:D,children:j,danger:re=!1,key:Ce})=>(0,v.createElement)("section",{className:`dshp-card${re?" is-danger":""}`,"data-dshp-section":Ce??""},(0,v.createElement)("div",{className:"dshp-card-head"},g?(0,v.createElement)("span",{className:"dshp-card-icon"},(0,v.createElement)(g,{size:16})):null,(0,v.createElement)("div",{className:"dshp-card-text"},(0,v.createElement)("div",{className:"dshp-card-title"},S),R?(0,v.createElement)("div",{className:"dshp-card-sub"},R):null),D??null),j?(0,v.createElement)("div",{className:"dshp-card-body"},j):null),xe=({label:g,desc:S,control:R,extra:D,stack:j=!1})=>(0,v.createElement)("div",{className:`dshp-row${j?" is-stack":""}`},(0,v.createElement)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,rowGap:8,flexWrap:"wrap",minWidth:0,width:"100%"}},(0,v.createElement)("div",{style:{minWidth:0}},(0,v.createElement)("div",{className:"dshp-row-label"},g),S?(0,v.createElement)("div",{className:"dshp-row-desc"},S):null),R??null),D??null),ue=({kind:g="info",icon:S=null,children:R,title:D=null,extra:j=null})=>(0,v.createElement)("div",{className:`dshp-alert is-${g}`},S?(0,v.createElement)("span",{className:"dshp-alert-icon"},(0,v.createElement)(S,{size:14})):null,(0,v.createElement)("div",{className:"dshp-alert-body"},D?(0,v.createElement)("div",{className:"dshp-alert-title"},D):null,R,j??null)),ia=({src:g,url:S,hint:R})=>(0,v.createElement)("div",{className:"dshp-qr"},(0,v.createElement)("div",{className:"dshp-qr-frame"},g?(0,v.createElement)("img",{src:g,alt:"QR"}):null),(0,v.createElement)("div",{className:"dshp-qr-main"},(0,v.createElement)("div",{className:"dshp-url"},S),R?(0,v.createElement)("div",{className:"dshp-qr-hint"},R):null,(0,v.createElement)("div",{className:"dshp-qr-actions"},V({variant:"ghost",mini:!0,icon:K.copy,onClick:async()=>he(await oc(S)?t("copied"):t("copyFailed"))},t("copyLink"))))),pn=(g,S,R)=>(0,v.createElement)("div",{className:"dshp-pinbox"},(0,v.createElement)("span",{className:"dshp-pin-value","data-dshp-pin":g},k[g]?S:"••••••••"),V({variant:"ghost",mini:!0,onClick:()=>x(D=>({...D,[g]:!D[g]}))},k[g]?t("pinHide"):t("pinShow")),...R??[]),hn=g=>(0,v.createElement)("div",{className:"dshp-adv"},(0,v.createElement)("div",{className:"dshp-custom"},(0,v.createElement)("span",null,t("customizing")),(0,v.createElement)("input",{className:"dshp-input is-mono",style:{width:150,textAlign:"center"},type:"password",minLength:8,maxLength:64,name:"dsh-pocket-pin",autoComplete:"new-password",spellCheck:!1,value:Te?.value??"",autoFocus:!0,onChange:S=>{let R=S.target.value,D=R.replace(/[^a-zA-Z0-9]/g,"");ve(j=>({...j,value:D,err:D.length===R.length?null:t("pinCharsFiltered")}))},onKeyDown:S=>{S.key==="Enter"&&nn(g),S.key==="Escape"&&ve(null)}}),V({variant:"primary",mini:!0,onClick:()=>nn(g),disabled:b.savePin===!0},t("save")),V({variant:"ghost",mini:!0,onClick:()=>ve(null),disabled:b.savePin===!0},t("cancel"))),Te?.err?(0,v.createElement)("div",{className:"dshp-err-text"},Qe(Te.err)):null),un=g=>V({variant:"ghost",mini:!0,onClick:()=>ve({which:g,value:"",err:null})},t("customize")),ra=({title:g,tone:S="warn",children:R,actions:D,onClose:j})=>(0,v.createElement)("div",{className:"dshp-modal-backdrop",onClick:re=>{re.target===re.currentTarget&&j?.()}},(0,v.createElement)("div",{className:"dshp-modal",role:"dialog","aria-modal":"true","aria-label":g},(0,v.createElement)("div",{className:`dshp-modal-title is-${S}`},g),R,(0,v.createElement)("div",{className:"dshp-modal-actions"},D))),[mn,fn]=(0,v.useState)(!1),Xr=rn?ue({kind:"info",icon:K.info,children:ea==="downloading"?oe(t,"downloading",{s:N(ta)}):oe(t,"connecting",{s:N(ta),suffix:N(ta)>30?t("slowHint"):""})}):ea==="error"?ue({kind:"error",icon:K.warn,children:oe(t,"error",{detail:Qe(Gr)||t("unknownError")})}):!ne&&!Z&&(aa||!ee)?ue({kind:"info",icon:K.info,children:t(ee?"wanOffHint":"quickOffHint"),extra:(0,v.createElement)("div",{style:{marginTop:8}},V({variant:"primary",onClick:tn,disabled:b.wan===!0||b.saveNamed===!0||b.mode===!0},t("enable")))}):null,Zr=ee&&aa&&!Z?(0,v.createElement)("div",{className:"dshp-panel"},(0,v.createElement)("div",{style:{display:"flex",alignItems:"flex-start",gap:10}},(0,v.createElement)("div",{style:{flex:1,minWidth:0}},(0,v.createElement)("div",{className:"dshp-panel-title"},pe.hostname||"—"),(0,v.createElement)("div",{className:"dshp-hint",style:{marginTop:2}},pe.tokenSet?t("namedTokenSet"):t("namedTokenMissing"))),V({variant:"ghost",mini:!0,onClick:()=>J({hostname:pe.hostname??"",token:"",err:null})},t("namedEdit"))),(0,v.createElement)("div",{className:"dshp-hint",style:{marginTop:8,lineHeight:1.65}},t("namedHow")),!pe.tokenSet||!pe.hostname?(0,v.createElement)("div",{className:"dshp-err-text"},t("namedNeedCfg")):null):null,Yr=Z?(0,v.createElement)("div",{className:"dshp-form"},(0,v.createElement)("label",{className:"dshp-field"},t("namedHostnameLabel"),(0,v.createElement)("input",{className:"dshp-input",placeholder:"pocket.example.com",value:Z.hostname??"",autoFocus:!0,onChange:g=>J(S=>({...S,hostname:g.target.value.trim(),err:null})),onKeyDown:g=>{g.key==="Enter"&&Jt(),g.key==="Escape"&&J(null)}})),(0,v.createElement)("label",{className:"dshp-field"},t("namedTokenLabel"),(0,v.createElement)("input",{className:"dshp-input is-mono",type:"password",name:"dsh-pocket-tunnel-token",autoComplete:"off",spellCheck:!1,value:Z.token??"",onChange:g=>J(S=>({...S,token:g.target.value.trim(),err:null})),onKeyDown:g=>{g.key==="Enter"&&Jt(),g.key==="Escape"&&J(null)}})),(0,v.createElement)("div",{className:"dshp-inline"},V({variant:"primary",mini:!0,onClick:Jt,disabled:b.saveNamed===!0},t("save")),V({variant:"ghost",mini:!0,onClick:()=>J(null),disabled:b.saveNamed===!0},t("cancel"))),(0,v.createElement)("div",{className:"dshp-hint"},t("namedHow")),(0,v.createElement)("div",{className:"dshp-warn-text"},t("namedSecurity")),Z.err?(0,v.createElement)("div",{className:"dshp-err-text"},Qe(Z.err)):null):null,bn=(g,S)=>V({variant:(ee?"named":"quick")===g?"primary":"ghost",mini:!0,onClick:()=>Fr(g),disabled:b.mode===!0||b.saveNamed===!0||b.wan===!0||!!Z},S),Qr=xe({label:t("tunnelModeLabel"),desc:t("modeSwitchHint"),control:(0,v.createElement)("div",{className:"dshp-inline"},bn("quick",t("modeQuick")),bn("named",t("modeNamed")))}),Jr=!ee&&!Z?(0,v.createElement)("div",{className:"dshp-panel"},(0,v.createElement)("div",{className:"dshp-hint",style:{marginTop:2,lineHeight:1.65}},t("quickHow")),(0,v.createElement)("div",{className:"dshp-warn-text"},t("quickSecurity"))):null,es=(0,v.createElement)("div",{className:"dshp-adv"},Qr,$r?(0,v.createElement)("div",{className:"dshp-warn-text"},t("namedTakeEffect")):null,Jr,ee&&!aa&&!Z?ue({kind:"info",icon:K.info,children:t("publicSetupHint"),extra:(0,v.createElement)("div",{style:{marginTop:8}},V({variant:"primary",onClick:Kr},t("publicConfigure")))}):null,ee?Zr:null,ee||Z?Yr:null),ts=a?.accessToken?xe({label:t("pinLabel"),stack:!0,extra:Te?.which==="public"?hn("public"):(0,v.createElement)("div",null,pn("public",a.accessToken,[un("public")]),(0,v.createElement)("div",{className:"dshp-warn-text"},t(ee?"namedSecurity":"quickSecurity")))}):null,as=(0,v.createElement)("div",null,ne?ia({src:a.tunnelQr,url:ne,hint:t(ee?"namedRunningHint":"quickRunningHint")}):null,xe({label:t("publicConfig"),stack:!0,extra:es}),ts);return(0,v.createElement)("div",{className:"dshp-page","data-dshp-ui":"v3"},(0,v.createElement)("header",{className:"dshp-head"},(0,v.createElement)("span",{className:"dshp-badge"},(0,v.createElement)(K.settings,{size:19})),(0,v.createElement)("div",{className:"dshp-head-main"},(0,v.createElement)("div",{className:"dshp-title"},t("section")),(0,v.createElement)("div",{className:"dshp-sub"},t("subtitle")))),(0,v.createElement)("div",{className:"dshp-chips"},a?[cn({on:a.lanEnabled!==!1,children:`${t("lanAccess")} · ${a.lanEnabled!==!1?t("statusOn"):t("statusOff")}`}),cn({on:!!ne,children:`${t("wanAccess")} · ${t(ne?"statusConnected":"statusOff")}`})]:(0,v.createElement)("span",{className:"dshp-hint",style:{marginTop:0}},t("loadingStatus"))),o?ue({kind:"error",icon:K.warn,children:Qe(o),extra:(0,v.createElement)("div",{className:"dshp-inline",style:{marginTop:8}},V({variant:"ghost",mini:!0,onClick:()=>i(null)},t("ok")))}):null,m?ue({kind:"warn",icon:K.warn,children:t("offlineHint")}):null,!u&&h?ue({kind:"info",icon:K.refresh,title:t("restarted"),children:(0,v.createElement)("div",{className:"dshp-hint",style:{wordBreak:"break-all",marginTop:2}},oe(t,"bgHint",{cmd:a?.killHint??`lsof -ti :${a?.dshPort??3080} | xargs kill -9`})),extra:(0,v.createElement)("div",{className:"dshp-inline",style:{marginTop:8}},C?V({variant:"ghost",mini:!0,icon:K.refresh,onClick:()=>{_(!1),G()}},t("reloadNow")):null,C?(0,v.createElement)("span",{className:"dshp-hint",style:{marginTop:0}},t("reloadFailed")):null,V({variant:"quiet",mini:!0,onClick:()=>p(!1)},t("ok")))}):null,!u&&!Se&&s?ue({kind:"warn",icon:K.download,title:s.updated?oe(t,"updatedRestart",{ver:s.current}):s.result==="ok"?s.autoRestart?oe(t,"updateAutoRestarting",{ver:s.latest}):oe(t,"updatedOk",{ver:s.latest}):s.result==="fail"?t("updateFailedTitle"):oe(t,"updateAvailable",{ver:s.latest}),children:(0,v.createElement)("div",{className:"dshp-hint",style:{marginTop:2}},s.updating?oe(t,"updatingDetail",{s:N(s.startedAt)}):s.restarting?oe(t,"restartingDetail",{s:N(s.startedAt)}):s.result==="ok"?s.autoRestart?t("updatedAutoDetail"):t("updatedRestartDetail"):s.result==="fail"?oe(t,"updateFailed",{err:Qe(s.output)||t("unknownError")}):oe(t,"versionRange",{cur:s.current,latest:s.latest})),extra:(0,v.createElement)("div",{className:"dshp-inline",style:{marginTop:8}},s.result!=="ok"?V({variant:"primary",mini:!0,icon:K.download,onClick:le,disabled:s.updating},s.updating?t("updating"):oe(t,"updateTo",{ver:s.latest})):s.autoRestart?V({variant:"ghost",mini:!0,disabled:!0},t("restartingNow")):V({variant:"primary",mini:!0,icon:K.refresh,onClick:de,disabled:s.restarting},s.restarting?t("restarting"):t("restartNow")),!s.updating&&!s.restarting?V({variant:"ghost",mini:!0,onClick:()=>d(null)},t("later")):null)}):null,xt({key:"lan",icon:K.lan,title:t("lanAccess"),sub:t("lanHint"),right:Je(a?.lanEnabled!==!1,()=>an(a?.lanEnabled===!1),!a||b.lanToggle===!0||Se,t("lanAccess")),children:Se?(0,v.createElement)("div",{className:"dshp-hint"},t("lanLocalOnly")):a?a.lanEnabled===!1?ue({kind:"info",icon:K.info,children:t("lanDisabledHint"),extra:(0,v.createElement)("div",{style:{marginTop:8}},V({variant:"primary",onClick:()=>an(!0),disabled:b.lanToggle===!0},t("lanToggleTitleOn")))}):on?(0,v.createElement)("div",null,ia({src:a.lanQr,url:on,hint:null}),xe({label:t("lanPin"),desc:a?.lanAuthEnabled===!1?t("lanPinOff"):null,control:Je(a?.lanAuthEnabled!==!1,()=>Dr(a?.lanAuthEnabled===!1),b.lanAuth===!0,t("lanPin"))}),a?.lanAuthEnabled===!1?null:Te?.which==="lan"?hn("lan"):a.lanToken?(0,v.createElement)("div",null,pn("lan",a.lanToken,[V({variant:"ghost",mini:!0,icon:K.refresh,onClick:qr,disabled:b.refreshPin===!0},t("refresh")),un("lan")]),a.lanPinCustom?(0,v.createElement)("div",{className:"dshp-warn-text"},t("pinCustomHint")):null):(0,v.createElement)("div",{className:"dshp-hint"},t(Se?"lanPinRemoteHint":"lanPinUnavailable")),xe({label:t("advAddress"),control:V({variant:"ghost",mini:!0,onClick:()=>fn(g=>!g)},(a.lanIpOverride||t("lanAddressAuto"))+(mn?" ‹":" ›")),extra:mn?(0,v.createElement)("div",{className:"dshp-adv"},(0,v.createElement)("label",{className:"dshp-field"},t("lanAddress"),(0,v.createElement)("select",{className:"dshp-select",value:a.lanIpOverride||"",disabled:b.lanAddr===!0,onChange:g=>Ur(g.target.value)},(0,v.createElement)("option",{value:""},t("lanAddressAuto")),(a.lanCandidates||[]).map(g=>(0,v.createElement)("option",{key:g,value:g},g))))):null})):(0,v.createElement)("div",{className:"dshp-hint"},t("lanStarting")):(0,v.createElement)("div",{className:"dshp-loading"},t("loadingStatus"))}),xt({key:"wan",icon:K.wan,title:t("wanAccess"),sub:t(ee?"namedWanHint":"quickWanHint"),right:Je(!!ne,()=>ne?Hr():tn(),rn||b.wan===!0||b.saveNamed===!0||b.mode===!0||!a||Se||!ne&&!!Z,t("wanAccess")),children:Se?(0,v.createElement)("div",null,ne?ia({src:a?.tunnelQr,url:ne,hint:t(ee?"namedRunningHint":"quickRunningHint")}):null,(0,v.createElement)("div",{className:"dshp-hint"},t("wanLocalOnly"))):a?(0,v.createElement)("div",null,Xr,as):(0,v.createElement)("div",{className:"dshp-loading"},t("loadingStatus"))}),xt({key:"prefs",icon:K.sliders,title:t("prefsTitle"),sub:t("prefsHint"),children:a?(0,v.createElement)("div",null,xe({label:t("mobileRightbar"),desc:t("mobileRightbarHint"),control:Je(a.mobileRightbarEnabled!==!1,()=>Br(a.mobileRightbarEnabled===!1),b.prefs===!0,t("mobileRightbar"))}),xe({label:t("mobilePinchZoom"),desc:t("mobilePinchZoomHint"),control:Je(a.mobilePinchZoomEnabled===!0,()=>Wr(a.mobilePinchZoomEnabled!==!0),b.prefs===!0,t("mobilePinchZoom"))}),xe({label:t("mobileFontSize"),desc:t("mobileFontSizeHint"),control:(0,v.createElement)("select",{className:"dshp-select",value:String(Number(a.mobileFontSize)||0),disabled:b.prefs===!0,onChange:g=>Vr(Number(g.target.value))},nc.map(g=>(0,v.createElement)("option",{key:g,value:String(g)},g===0?t("mobileFontFollow"):`${g} px`)))})):(0,v.createElement)("div",{className:"dshp-loading"},t("loadingStatus"))}),xt({key:"reset",icon:K.trash,title:t("resetFactory"),sub:t("resetIntro"),danger:!0,right:Se?(0,v.createElement)("div",{className:"dshp-hint"},t("resetLocalOnly")):V({variant:"danger",mini:!0,onClick:()=>Ze(!0),disabled:b.reset===!0},t("resetGo"))}),(0,v.createElement)("footer",{className:"dshp-footer"},(0,v.createElement)("span",null,t("developer")),(0,v.createElement)("span",null,"·"),(0,v.createElement)("a",{href:"https://github.com/daha1216/dsh-pocket",target:"_blank",rel:"noreferrer",title:t("starAsk")},t("starCta")),(0,v.createElement)("span",null,"·"),(0,v.createElement)("a",{href:"https://github.com/daha1216/dsh-pocket/issues",target:"_blank",rel:"noreferrer"},t("feedback"))),vt?ra({title:t("resetTitle"),tone:"danger",onClose:()=>Ze(!1),children:(0,v.createElement)("div",{className:"dshp-modal-body"},t("resetBody")),actions:(0,v.createElement)("div",{className:"dshp-inline"},V({variant:"ghost",mini:!0,autoFocus:!0,onClick:()=>Ze(!1)},t("cancel")),V({variant:"danger",mini:!0,onClick:zr,disabled:b.reset===!0},t("resetConfirm")))}):null,we!==null?ra({title:t(we?"lanToggleTitleOn":"lanToggleTitleOff"),tone:we?"brand":"warn",onClose:()=>Ye(null),children:(0,v.createElement)("div",{className:"dshp-modal-body"},t(we?"lanToggleBodyOn":"lanToggleBodyOff")),actions:(0,v.createElement)("div",{className:"dshp-inline"},V({variant:"ghost",mini:!0,autoFocus:!0,onClick:()=>Ye(null)},t("cancel")),V({variant:"primary",mini:!0,onClick:jr},t("confirm")))}):null,ce?ra({title:t("disclaimerTitle"),tone:"warn",onClose:()=>P(!1),children:(0,v.createElement)("div",null,(0,v.createElement)("div",{className:"dshp-modal-body"},t("disclaimerBody")),(0,v.createElement)("label",{className:"dshp-check"},(0,v.createElement)("input",{type:"checkbox",checked:q,onChange:g=>B(g.target.checked)}),t("disclaimerAgree")),q?null:(0,v.createElement)("div",{className:"dshp-err-text",style:{marginTop:8}},t("disclaimerHint"))),actions:(0,v.createElement)("div",{className:"dshp-inline"},V({variant:"ghost",mini:!0,autoFocus:!0,onClick:()=>P(!1)},t("cancel")),V({variant:"primary",mini:!0,disabled:!q,onClick:Ir},t("disclaimerAgree")))}):null,sn?(0,v.createElement)("div",{className:"dshp-toast",role:"status","aria-live":"polite"},sn):null)}function rc(e){if(e?.connection)try{Object.defineProperty(e.connection,"isLoopback",{value:!0,writable:!0,configurable:!0})}catch{try{e.connection.isLoopback=!0}catch{}}let t=e.locale.bind(gt);e.effect(()=>e.locale.register(gt,{zh:Za,en:Ar}),"dsh-pocket: pocket locale dictionaries"),Mr(e),e.effect(()=>Pr(e.sessions),"dsh-pocket: session list warm-start refresh");let a=(n,o,i)=>e.connection.rpc.call(Ae,n,o,i);e.slots.inject("settings.section",()=>e.slots.register({name:"settings.section",id:"pocket",order:1,label:()=>t("section"),inject:()=>({rpcCall:a,t})},ic))}

    return module.exports;
  }
});
