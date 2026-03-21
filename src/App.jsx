import { useState, useEffect, useRef, useCallback } from "react";
import Papa from "papaparse";
import { SpeedInsights } from "@vercel/speed-insights/react";

/* ═══════════════════════════════════════════════════════════
   CSS
═══════════════════════════════════════════════════════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
  --bg:#0E1118;--bg2:#151C2A;--bg3:#1C2438;--bg4:#232D44;--bg5:#2B3650;
  --bdr:#2C3756;--bdr2:#3D4E70;
  --gold:#D4A843;--gold2:#F0C060;--gdim:rgba(212,168,67,.13);
  --txt:#E8EAF2;--txt2:#9BA3BF;--txt3:#6B759A;
  --grn:#22C55E;--red:#EF4444;--blue:#3B82F6;--pur:#8B5CF6;--teal:#14B8A6;--amber:#F59E0B;
  --r:10px;--rs:7px;--rl:14px;
  --ff:'Outfit',sans-serif;--ffd:'Playfair Display',Georgia,serif;--ffm:'JetBrains Mono',monospace;
}
body{font-family:var(--ff);background:var(--bg);color:var(--txt);overflow-x:hidden;}
::-webkit-scrollbar{width:5px;}::-webkit-scrollbar-track{background:var(--bg2);}::-webkit-scrollbar-thumb{background:var(--bg4);border-radius:3px;}
.app{display:flex;min-height:100vh;}
.sidebar{width:238px;min-width:238px;background:var(--bg2);border-right:1px solid var(--bdr);display:flex;flex-direction:column;position:sticky;top:0;height:100vh;overflow:hidden;}
.main{flex:1;display:flex;flex-direction:column;min-width:0;}
.topbar{height:50px;background:var(--bg2);border-bottom:1px solid var(--bdr);display:flex;align-items:center;justify-content:space-between;padding:0 22px;flex-shrink:0;gap:10px;}
.scroll{flex:1;overflow-y:auto;padding:22px;}
.content{max-width:920px;width:100%;}
.slogo{padding:16px 14px 12px;border-bottom:1px solid var(--bdr);}
.slogorow{display:flex;align-items:center;gap:8px;}
.sico{width:30px;height:30px;background:linear-gradient(135deg,var(--gold),var(--gold2));border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0;}
.sname{font-family:var(--ffd);font-size:15px;font-weight:700;color:var(--txt);}
.ssub{font-size:8.5px;color:var(--txt3);letter-spacing:.07em;text-transform:uppercase;margin-top:1px;}
.snav{flex:1;padding:10px 7px;overflow-y:auto;}
.nsec{font-size:8.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--txt3);padding:6px 8px 3px;margin-top:7px;}
.nbtn{display:flex;align-items:center;gap:7px;padding:6px 8px;border-radius:6px;cursor:pointer;color:var(--txt3);font-size:12px;font-weight:500;transition:all .15s;margin-bottom:1px;border:1px solid transparent;background:none;width:100%;text-align:left;}
.nbtn:hover{color:var(--txt);background:var(--bg3);}
.nbtn.active{color:var(--gold2);background:var(--gdim);border-color:rgba(212,168,67,.22);}
.nico{font-size:12px;width:14px;text-align:center;flex-shrink:0;}
.nbadge{margin-left:auto;font-size:8.5px;background:var(--gold);color:#0E1118;padding:1px 5px;border-radius:10px;font-weight:700;}
.nbadge.red{background:var(--red);}
.sfooter{padding:9px 7px;border-top:1px solid var(--bdr);}
.apistat{display:flex;align-items:center;gap:5px;padding:4px 8px;border-radius:5px;background:var(--bg3);font-size:10px;color:var(--txt3);margin-bottom:3px;}
.dot{width:5px;height:5px;border-radius:50%;background:var(--red);flex-shrink:0;}
.dot.on{background:var(--grn);}
.dot.warn{background:var(--amber);}
/* buttons */
.btn{display:inline-flex;align-items:center;gap:4px;padding:6px 14px;border-radius:var(--rs);font-family:var(--ff);font-size:12px;font-weight:500;cursor:pointer;transition:all .15s;border:none;line-height:1;white-space:nowrap;}
.btn-g{background:linear-gradient(135deg,var(--gold),var(--gold2));color:#0E1118;box-shadow:0 2px 8px rgba(212,168,67,.28);}
.btn-g:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 4px 14px rgba(212,168,67,.38);}
.btn-g:disabled{opacity:.38;cursor:not-allowed;transform:none;}
.btn-o{background:transparent;color:var(--txt2);border:1px solid var(--bdr2);}
.btn-o:hover{border-color:var(--gold);color:var(--gold);background:var(--gdim);}
.btn-gh{background:transparent;color:var(--txt3);padding:5px 9px;}
.btn-gh:hover{color:var(--txt);background:var(--bg4);}
.btn-ok{background:rgba(34,197,94,.09);color:#4ADE80;border:1px solid rgba(34,197,94,.22);}
.btn-ok:hover{background:rgba(34,197,94,.18);}
.btn-del{background:rgba(239,68,68,.08);color:#FCA5A5;border:1px solid rgba(239,68,68,.2);}
.btn-blue{background:rgba(59,130,246,.09);color:#93C5FD;border:1px solid rgba(59,130,246,.22);}
.btn-pur{background:rgba(139,92,246,.09);color:#C4B5FD;border:1px solid rgba(139,92,246,.22);}
.btn-sm{padding:3px 9px;font-size:11px;}
.btn-lg{padding:8px 18px;font-size:13px;}
.btn-xs{padding:2px 7px;font-size:10.5px;}
/* cards */
.card{background:var(--bg2);border:1px solid var(--bdr);border-radius:var(--rl);padding:18px;margin-bottom:13px;}
.ctitle{font-family:var(--ffd);font-size:17px;font-weight:600;color:var(--txt);margin-bottom:3px;letter-spacing:-.01em;}
.csub{font-size:11.5px;color:var(--txt3);margin-bottom:13px;line-height:1.5;}
/* forms */
.fg{display:flex;flex-direction:column;gap:3px;margin-bottom:10px;}
.fgrow{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.fg3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;}
.fgfull{grid-column:1/-1;}
.lbl{font-size:9.5px;font-weight:700;color:var(--txt2);letter-spacing:.05em;text-transform:uppercase;display:flex;align-items:center;gap:4px;}
.inp,.sel,.txa{padding:6px 10px;border-radius:var(--rs);border:1px solid var(--bdr2);font-family:var(--ff);font-size:12px;color:var(--txt);background:var(--bg3);transition:border-color .15s,box-shadow .15s;width:100%;}
.inp:focus,.sel:focus,.txa:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 2px rgba(212,168,67,.09);}
.txa{resize:vertical;min-height:64px;line-height:1.5;}
.hint{font-size:9.5px;color:var(--txt3);margin-top:2px;}
.sel option{background:var(--bg3);}
.inp.extracted,.sel.extracted,.txa.extracted{border-color:rgba(20,184,166,.38);background:rgba(20,184,166,.04);}
.src-badge{font-size:8.5px;padding:1px 5px;border-radius:10px;background:rgba(20,184,166,.1);color:#5EEAD4;border:1px solid rgba(20,184,166,.2);font-weight:700;font-family:var(--ffm);}
/* page header */
.ph{margin-bottom:18px;}
.pheye{font-size:9px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);margin-bottom:4px;}
.phtitle{font-family:var(--ffd);font-size:24px;font-weight:700;color:var(--txt);letter-spacing:-.02em;line-height:1.15;margin-bottom:4px;}
.phdesc{font-size:12px;color:var(--txt3);line-height:1.55;max-width:500px;}
/* chips */
.chip{display:inline-flex;align-items:center;gap:3px;padding:2px 7px;border-radius:20px;font-size:10px;font-weight:500;border:1px solid transparent;}
.cg{background:rgba(212,168,67,.1);color:var(--gold2);border-color:rgba(212,168,67,.2);}
.cgr{background:rgba(34,197,94,.08);color:#4ADE80;border-color:rgba(34,197,94,.2);}
.cr{background:rgba(239,68,68,.08);color:#FCA5A5;border-color:rgba(239,68,68,.2);}
.cb{background:rgba(59,130,246,.08);color:#93C5FD;border-color:rgba(59,130,246,.2);}
.cp{background:rgba(139,92,246,.08);color:#C4B5FD;border-color:rgba(139,92,246,.2);}
.ct{background:rgba(20,184,166,.08);color:#5EEAD4;border-color:rgba(20,184,166,.2);}
.ca{background:rgba(245,158,11,.08);color:#FCD34D;border-color:rgba(245,158,11,.2);}
.cgy{background:var(--bg4);color:var(--txt2);border-color:var(--bdr);}
/* alerts */
.alert{padding:8px 12px;border-radius:var(--rs);font-size:11px;display:flex;gap:7px;align-items:flex-start;border:1px solid;margin-bottom:10px;line-height:1.45;}
.aw{background:rgba(212,168,67,.07);border-color:rgba(212,168,67,.26);color:#F0C060;}
.ai{background:rgba(59,130,246,.07);border-color:rgba(59,130,246,.26);color:#93C5FD;}
.as{background:rgba(34,197,94,.07);border-color:rgba(34,197,94,.26);color:#4ADE80;}
.ae{background:rgba(239,68,68,.07);border-color:rgba(239,68,68,.26);color:#FCA5A5;}
.apur{background:rgba(139,92,246,.07);border-color:rgba(139,92,246,.26);color:#C4B5FD;}
/* tabs */
.modetabs{display:grid;gap:0;background:var(--bg3);border:1px solid var(--bdr);border-radius:var(--r);overflow:hidden;margin-bottom:16px;}
.modetab{padding:10px 14px;font-size:12px;font-weight:600;cursor:pointer;color:var(--txt3);transition:all .2s;border:none;background:transparent;font-family:var(--ff);display:flex;align-items:center;justify-content:center;gap:6px;}
.modetab:hover{color:var(--txt2);}
.modetab.on{background:var(--bg2);color:var(--gold2);box-shadow:inset 0 0 0 1px rgba(212,168,67,.22);}
.vtabs{display:flex;background:var(--bg3);border:1px solid var(--bdr);border-radius:var(--rs);padding:3px;gap:2px;margin-bottom:12px;}
.vtab{flex:1;padding:5px 8px;border-radius:5px;font-size:11px;font-weight:600;cursor:pointer;color:var(--txt3);transition:all .15s;border:none;background:none;font-family:var(--ff);text-align:center;}
.vtab:hover{color:var(--txt2);}
.vtab.on{background:var(--bg2);color:var(--gold2);box-shadow:0 1px 4px rgba(0,0,0,.22);border:1px solid rgba(212,168,67,.18);}
/* upload zone */
.dropzone{border:2px dashed var(--bdr2);border-radius:var(--rl);padding:32px 20px;text-align:center;cursor:pointer;transition:all .2s;background:var(--bg3);}
.dropzone:hover,.dropzone.drag{border-color:var(--gold);background:rgba(212,168,67,.03);}
.drop-icon{font-size:36px;margin-bottom:10px;display:block;}
.drop-title{font-size:14px;font-weight:600;color:var(--txt);margin-bottom:4px;}
.drop-sub{font-size:11.5px;color:var(--txt3);line-height:1.5;}
.drop-types{display:flex;justify-content:center;gap:5px;margin-top:10px;flex-wrap:wrap;}
.drop-type{font-size:9.5px;padding:2px 7px;border-radius:4px;background:var(--bg4);color:var(--txt3);font-family:var(--ffm);}
.file-list{display:flex;flex-direction:column;gap:6px;margin-top:12px;}
.file-item{display:flex;align-items:center;gap:9px;padding:8px 12px;background:var(--bg3);border:1px solid var(--bdr);border-radius:var(--rs);}
.file-item.done{border-color:rgba(34,197,94,.22);background:rgba(34,197,94,.03);}
.file-item.error{border-color:rgba(239,68,68,.22);background:rgba(239,68,68,.03);}
.file-ico{width:30px;height:30px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;background:var(--bg4);}
.file-name{font-size:12px;font-weight:600;color:var(--txt);flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.file-size{font-size:10px;color:var(--txt3);font-family:var(--ffm);flex-shrink:0;}
/* info blocks */
.info-blocks{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:13px;}
.info-block{background:var(--bg3);border:1px solid var(--bdr);border-radius:var(--r);padding:12px 13px;transition:all .2s;position:relative;}
.info-block.selected{border-color:rgba(212,168,67,.45);background:rgba(212,168,67,.04);}
.info-block.deselected{opacity:.42;}
.ib-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;}
.ib-label{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--txt3);}
.ib-conf{font-size:8.5px;padding:1px 5px;border-radius:10px;font-weight:700;}
.ib-conf.high{background:rgba(34,197,94,.11);color:#4ADE80;}
.ib-conf.medium{background:rgba(212,168,67,.11);color:var(--gold2);}
.ib-conf.low{background:rgba(239,68,68,.11);color:#FCA5A5;}
.ib-edit{width:100%;border:none;outline:none;font-family:var(--ff);font-size:12px;line-height:1.45;color:var(--txt);background:transparent;resize:none;}
.ib-edit:focus{color:var(--gold2);}
.ib-toggle{position:absolute;top:9px;right:9px;width:17px;height:17px;border-radius:50%;border:1.5px solid var(--bdr2);background:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:8px;transition:all .15s;}
.ib-toggle.on{background:var(--gold);border-color:var(--gold);color:#0E1118;}
.ib-toggle.off{color:var(--txt3);}
.kp-chip{display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:20px;font-size:10.5px;cursor:pointer;transition:all .15s;border:1px solid var(--bdr2);background:var(--bg3);color:var(--txt2);margin-bottom:5px;margin-right:5px;}
.kp-chip.on{border-color:var(--teal);background:rgba(20,184,166,.07);color:#5EEAD4;}
.doc-summary{padding:11px 13px;background:var(--bg4);border-radius:var(--rs);font-size:11.5px;line-height:1.6;color:var(--txt2);border-left:3px solid var(--teal);margin-bottom:13px;}
/* section editor */
.sectabs{display:flex;flex-wrap:wrap;gap:2px;background:var(--bg3);padding:3px;border-radius:var(--rs);margin-bottom:11px;border:1px solid var(--bdr);}
.sectab{padding:4px 9px;border-radius:5px;font-size:10.5px;font-weight:500;cursor:pointer;color:var(--txt3);transition:all .15s;border:none;background:none;font-family:var(--ff);}
.sectab:hover{color:var(--txt2);}
.sectab.on{background:var(--bg2);color:var(--gold2);box-shadow:0 1px 3px rgba(0,0,0,.28);border:1px solid rgba(212,168,67,.18);}
.edwrap{background:var(--bg3);border:1px solid var(--bdr);border-radius:var(--r);overflow:hidden;}
.edtbar{display:flex;align-items:center;gap:4px;padding:7px 11px;border-bottom:1px solid var(--bdr);background:var(--bg4);flex-wrap:wrap;}
.edarea textarea{width:100%;border:none;outline:none;font-family:var(--ff);font-size:12px;line-height:1.75;color:var(--txt);background:var(--bg3);resize:none;min-height:180px;padding:11px;}
.edftr{display:flex;align-items:center;gap:6px;padding:6px 11px;border-top:1px solid var(--bdr);background:var(--bg4);}
.wc{font-size:9.5px;color:var(--txt3);font-family:var(--ffm);}
/* section manager */
.secmgr-item{display:flex;align-items:center;gap:8px;padding:7px 10px;background:var(--bg3);border:1px solid var(--bdr);border-radius:var(--rs);margin-bottom:5px;}
.secmgr-handle{color:var(--txt3);font-size:12px;cursor:grab;}
.secmgr-icon{font-size:13px;flex-shrink:0;}
.secmgr-name{flex:1;font-size:12px;font-weight:600;color:var(--txt);}
.secmgr-name input{background:transparent;border:none;outline:none;font-family:var(--ff);font-size:12px;font-weight:600;color:var(--txt);width:100%;}
/* ai panel */
.aipanel{background:rgba(212,168,67,.03);border:1px solid rgba(212,168,67,.14);border-radius:var(--r);padding:12px;margin-top:10px;}
.aiptitle{font-size:10px;font-weight:700;color:var(--gold);letter-spacing:.07em;text-transform:uppercase;margin-bottom:7px;display:flex;align-items:center;gap:4px;}
.aiactions{display:grid;grid-template-columns:1fr 1fr;gap:4px;}
.aiabtn{display:flex;align-items:center;gap:5px;padding:6px 9px;border-radius:var(--rs);background:var(--bg4);border:1px solid var(--bdr);cursor:pointer;transition:all .15s;font-size:10.5px;color:var(--txt2);font-family:var(--ff);text-align:left;}
.aiabtn:hover:not(:disabled){border-color:var(--gold);color:var(--gold);background:var(--gdim);}
.aiabtn:disabled{opacity:.38;cursor:not-allowed;}
.aisugg{margin-top:9px;padding:10px;background:var(--bg2);border:1px solid rgba(212,168,67,.13);border-radius:var(--rs);}
/* budget table */
.btable{width:100%;border-collapse:collapse;font-size:11.5px;}
.btable th{padding:6px 9px;background:var(--bg4);border:1px solid var(--bdr);text-align:left;font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:var(--txt3);white-space:nowrap;}
.btable td{padding:4px 6px;border:1px solid var(--bdr);vertical-align:middle;background:var(--bg3);}
.btable tr:hover td{background:var(--bg4);}
.btable .total-row td{background:rgba(212,168,67,.07);font-weight:700;color:var(--gold2);}
.btable .cat-row td{background:var(--bg4);font-weight:700;color:var(--txt);font-size:11px;}
.btable input,.btable select{background:transparent;border:none;outline:none;font-family:var(--ff);font-size:11.5px;color:var(--txt);width:100%;min-width:0;}
.btable input:focus,.btable select:focus{background:rgba(212,168,67,.05);}
.btable select option{background:var(--bg3);}
.btable .num{text-align:right;}
.btable .num input{text-align:right;}
/* RBF table */
.rbf-table{width:100%;border-collapse:collapse;font-size:11px;}
.rbf-table th{padding:6px 8px;background:var(--bg4);border:1px solid var(--bdr);text-align:left;font-size:8.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--txt3);}
.rbf-table td{padding:4px 6px;border:1px solid var(--bdr);vertical-align:top;background:var(--bg3);}
.rbf-table textarea{background:transparent;border:none;outline:none;font-family:var(--ff);font-size:11px;color:var(--txt);width:100%;resize:none;min-height:38px;line-height:1.4;}
.rbf-table textarea:focus{background:rgba(212,168,67,.04);}
.rbf-lvl-goal td:first-child{border-left:3px solid #8B5CF6;}
.rbf-lvl-purpose td:first-child{border-left:3px solid #3B82F6;}
.rbf-lvl-output td:first-child{border-left:3px solid #14B8A6;}
.rbf-lvl-activity td:first-child{border-left:3px solid #D4A843;}
.rbf-lv-badge{display:inline-flex;align-items:center;gap:3px;padding:2px 7px;border-radius:4px;font-size:9px;font-weight:700;white-space:nowrap;}
/* version panel */
.vpanel{position:fixed;top:0;right:0;bottom:0;width:360px;background:var(--bg2);border-left:1px solid var(--bdr);z-index:100;display:flex;flex-direction:column;transform:translateX(100%);transition:transform .25s ease;box-shadow:-8px 0 32px rgba(0,0,0,.5);}
.vpanel.open{transform:translateX(0);}
.vpanel-head{display:flex;align-items:center;justify-content:space-between;padding:16px 18px;border-bottom:1px solid var(--bdr);}
.vpanel-scroll{flex:1;overflow-y:auto;padding:14px;}
.ver-item{padding:11px 13px;background:var(--bg3);border:1px solid var(--bdr);border-radius:var(--rs);margin-bottom:7px;}
.ver-item.current{border-color:var(--gold);}
.ver-label{font-size:12.5px;font-weight:700;color:var(--txt);}
.ver-meta{font-size:10.5px;color:var(--txt3);margin-top:2px;}
/* template */
.tmplfilters{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:12px;}
.tmplfilter{padding:3px 11px;border-radius:20px;font-size:10.5px;font-weight:500;cursor:pointer;border:1px solid var(--bdr2);color:var(--txt3);background:transparent;transition:all .15s;font-family:var(--ff);}
.tmplfilter:hover{border-color:var(--gold);color:var(--gold);}
.tmplfilter.on{background:var(--gdim);border-color:var(--gold);color:var(--gold2);}
.tmplgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;}
.tmplcard{border:2px solid var(--bdr);border-radius:var(--r);overflow:hidden;cursor:pointer;transition:all .2s;background:var(--bg2);}
.tmplcard:hover{border-color:rgba(212,168,67,.4);transform:translateY(-2px);}
.tmplcard.on{border-color:var(--gold);box-shadow:0 0 0 3px rgba(212,168,67,.09);}
.tmplprev{height:100px;position:relative;overflow:hidden;}
.tmplover{position:absolute;inset:0;background:rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .2s;}
.tmplcard:hover .tmplover{opacity:1;}
.tmplmeta{padding:8px 10px;border-top:1px solid var(--bdr);}
.tmplname{font-size:11px;font-weight:600;color:var(--txt);}
.tmplcat{font-size:9.5px;color:var(--txt3);margin-top:1px;}
.tmplchk{position:absolute;top:5px;right:5px;width:17px;height:17px;border-radius:50%;background:var(--gold);display:flex;align-items:center;justify-content:center;font-size:8px;color:#0E1118;font-weight:700;}
/* preview */
.prevshell{background:#E8E8E8;border:1px solid #C0C0C0;border-radius:var(--rl);padding:13px;margin-bottom:13px;}
.prevshell-title{font-size:9.5px;font-weight:700;color:#666;letter-spacing:.08em;text-transform:uppercase;margin-bottom:9px;display:flex;align-items:center;justify-content:space-between;}
.prevdoc{background:#FFF!important;color:#1A1A2E!important;border-radius:8px;overflow:hidden;box-shadow:0 2px 14px rgba(0,0,0,.16);font-family:'Outfit',sans-serif!important;}
.prevdoc *{font-family:'Outfit',sans-serif;}
.prevcover{padding:32px 28px;position:relative;overflow:hidden;min-height:160px;}
.prevbody{background:#FFF!important;color:#1A1A2E!important;padding:20px 28px;}
.pvsec{margin-bottom:15px;padding-bottom:15px;border-bottom:1px solid #F0F0F0;background:#FFF!important;}
.pvsec:last-child{border:none;margin-bottom:0;padding-bottom:0;}
.pvtitle{display:flex;align-items:center;gap:7px;font-family:'Playfair Display',serif!important;font-size:14px;font-weight:700;color:#1A1A2E!important;margin-bottom:6px;}
.pvbar{width:3px;height:14px;border-radius:2px;flex-shrink:0;}
.pvtxt{font-size:12px;line-height:1.7;color:#374151!important;white-space:pre-wrap;background:#FFF!important;}
/* export */
.expgrid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:9px;margin-bottom:13px;}
.expcard{background:var(--bg3);border:1px solid var(--bdr);border-radius:var(--r);padding:13px;cursor:pointer;transition:all .2s;}
.expcard:hover{border-color:var(--gold);background:rgba(212,168,67,.04);}
.expcard.on{border-color:var(--gold);background:rgba(212,168,67,.07);}
.expico{width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:16px;margin-bottom:7px;}
.expname{font-size:12px;font-weight:700;color:var(--txt);margin-bottom:3px;}
.expdesc{font-size:10.5px;color:var(--txt3);line-height:1.4;}
/* gen list */
.genlist{display:flex;flex-direction:column;gap:4px;}
.genitem{display:flex;align-items:flex-start;gap:8px;padding:7px 11px;border-radius:var(--rs);background:var(--bg3);border:1px solid var(--bdr);transition:all .3s;}
.genitem.running{background:rgba(212,168,67,.04);border-color:rgba(212,168,67,.2);}
.genitem.done{background:rgba(34,197,94,.03);border-color:rgba(34,197,94,.16);}
.genitem.error{background:rgba(239,68,68,.04);border-color:rgba(239,68,68,.16);}
.genic{width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:9px;background:var(--bg4);color:var(--txt3);flex-shrink:0;margin-top:1px;}
.genitem.running .genic{background:rgba(212,168,67,.17);color:var(--gold);}
.genitem.done .genic{background:rgba(34,197,94,.13);color:var(--grn);}
.genitem.error .genic{background:rgba(239,68,68,.13);color:var(--red);}
/* misc */
.divider{height:1px;background:var(--bdr);margin:13px 0;}
.row{display:flex;align-items:center;gap:5px;}
.rowsb{justify-content:space-between;}
.pb{height:4px;background:var(--bg4);border-radius:4px;overflow:hidden;margin-bottom:10px;}
.pbfill{height:100%;background:linear-gradient(90deg,var(--gold),var(--gold2));border-radius:4px;transition:width .4s ease;}
.statrow{display:flex;gap:8px;margin-bottom:13px;}
.statbox{flex:1;background:var(--bg3);border:1px solid var(--bdr);border-radius:var(--rs);padding:10px 12px;}
.statval{font-family:var(--ffd);font-size:20px;font-weight:700;color:var(--txt);line-height:1;}
.statlbl{font-size:10px;color:var(--txt3);margin-top:3px;}
.kwrap{position:relative;}
.kwrap .inp{padding-right:32px;font-family:var(--ffm);font-size:11px;}
.keye{position:absolute;right:7px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;color:var(--txt3);font-size:11px;padding:2px;}
.apigrid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:12px;}
.apicard{border:2px solid var(--bdr);border-radius:var(--rs);padding:10px 12px;cursor:pointer;transition:all .15s;display:flex;align-items:center;gap:9px;background:var(--bg3);}
.apicard:hover{border-color:rgba(212,168,67,.3);}
.apicard.on{border-color:var(--gold);background:var(--gdim);}
.savelist{display:flex;flex-direction:column;gap:5px;}
.saveitem{background:var(--bg3);border:1px solid var(--bdr);border-radius:var(--rs);padding:10px 12px;display:flex;align-items:center;gap:9px;}
.saveico{width:30px;height:30px;border-radius:6px;background:var(--gdim);display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0;}
.saveinfo{flex:1;min-width:0;}
.savename{font-size:12px;font-weight:600;color:var(--txt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.savemeta{font-size:10px;color:var(--txt3);margin-top:2px;}
/* overlay */
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:99;}
@keyframes fadeUp{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
.fin{animation:fadeUp .25s ease forwards;}
.spin{animation:spin .7s linear infinite;display:inline-block;}
.pls{animation:pulse 1.1s ease-in-out infinite;}
`;

/* ═══════════════════════════════════════════════
   CONSTANTS
═══════════════════════════════════════════════ */
const WRITING_APIS=[
  {id:"claude",name:"Anthropic Claude",icon:"🤖",desc:"Sonnet · Built-in"},
  {id:"openai",name:"OpenAI GPT-4o",icon:"⚡",desc:"GPT-4o"},
  {id:"gemini",name:"Google Gemini",icon:"✨",desc:"Gemini 1.5"},
  {id:"mistral",name:"Mistral Large",icon:"🌀",desc:"Fast"},
  {id:"cohere",name:"Cohere Command",icon:"🔮",desc:"Command R+"},
  {id:"deepseek",name:"DeepSeek V3",icon:"🔍",desc:"Cost-effective"},
];
const TMPL_CATS=["All","Corporate","Technology","Creative","Consulting","Healthcare","Finance","Startup","Nonprofit","Legal","Real Estate"];
const TEMPLATES=[
  {id:"c1",name:"Boardroom Classic",cat:"Corporate",c:["#0D1117","#1E2435","#C9A84C"],feats:["Cover","TOC"]},
  {id:"c2",name:"Executive Suite",cat:"Corporate",c:["#1A1A2E","#16213E","#E94560"],feats:["Charts"]},
  {id:"c3",name:"Marble & Gold",cat:"Corporate",c:["#2C1810","#4A2C1A","#D4A843"],feats:["Brand kit"]},
  {id:"c4",name:"Prestige Dark",cat:"Corporate",c:["#0A0A0F","#1A1A2E","#9B8B6E"],feats:["Luxury"]},
  {id:"c5",name:"Clean Formal",cat:"Corporate",c:["#1F2937","#374151","#D1D5DB"],feats:["Print-ready"]},
  {id:"t1",name:"Midnight SaaS",cat:"Technology",c:["#0A0E1A","#0D1527","#00D4FF"],feats:["Metrics"]},
  {id:"t2",name:"Clean Code",cat:"Technology",c:["#1E3A5F","#2D5A8E","#60A5FA"],feats:["Tables"]},
  {id:"t3",name:"Neural Grid",cat:"Technology",c:["#09090B","#18181B","#8B5CF6"],feats:["AI"]},
  {id:"t4",name:"Product Launch",cat:"Technology",c:["#1E3A5F","#2D5A8E","#FF6B35"],feats:["CTAs"]},
  {id:"cr1",name:"Agency Bold",cat:"Creative",c:["#1A0033","#3A0CA3","#FFBE0B"],feats:["Typography"]},
  {id:"cr2",name:"Studio Minimal",cat:"Creative",c:["#1A1A1A","#2A2A2A","#E8C547"],feats:["Editorial"]},
  {id:"cr3",name:"Neon Canvas",cat:"Creative",c:["#000000","#0D0D0D","#39FF14"],feats:["Glow"]},
  {id:"co1",name:"Strategy Deck",cat:"Consulting",c:["#003087","#004DB2","#FFCC00"],feats:["Charts"]},
  {id:"co2",name:"Advisory Clean",cat:"Consulting",c:["#2D3748","#4A5568","#68D391"],feats:["Data"]},
  {id:"h1",name:"Clinical Trust",cat:"Healthcare",c:["#0077B6","#023E8A","#90E0EF"],feats:["Compliance"]},
  {id:"h2",name:"Wellness Modern",cat:"Healthcare",c:["#1B4332","#2D6A4F","#B7E4C7"],feats:["Icons"]},
  {id:"f1",name:"Investment Grade",cat:"Finance",c:["#1C1C1E","#2C2C2E","#FFD700"],feats:["ROI"]},
  {id:"f2",name:"Banking Clean",cat:"Finance",c:["#003366","#004080","#C8A951"],feats:["Tables"]},
  {id:"s1",name:"Startup Pitch",cat:"Startup",c:["#0F0F23","#1A1A3E","#FF4081"],feats:["Traction"]},
  {id:"s2",name:"VC Ready",cat:"Startup",c:["#18181B","#27272A","#FF6600"],feats:["Metrics"]},
  {id:"n1",name:"Impact Report",cat:"Nonprofit",c:["#B45309","#92400E","#FCD34D"],feats:["Stories"]},
  {id:"l1",name:"Legal Brief",cat:"Legal",c:["#1F2937","#374151","#9CA3AF"],feats:["Citations"]},
  {id:"r1",name:"Property Pro",cat:"Real Estate",c:["#1B4332","#2D6A4F","#B7E4C7"],feats:["Photos"]},
];

const DEFAULT_SECTIONS=[
  {id:"executive",label:"Executive Summary",icon:"📋",removable:false},
  {id:"problem",label:"Problem Statement",icon:"🎯",removable:true},
  {id:"solution",label:"Proposed Solution",icon:"💡",removable:true},
  {id:"scope",label:"Scope of Work",icon:"📐",removable:true},
  {id:"timeline",label:"Timeline & Milestones",icon:"📅",removable:true},
  {id:"team",label:"Team & Organization",icon:"👥",removable:true},
  {id:"pricing",label:"Budget Summary",icon:"💰",removable:true},
  {id:"rbf",label:"Results Framework",icon:"📊",removable:true},
  {id:"cta",label:"Call to Action",icon:"🚀",removable:false},
];

const BUDGET_CATS=["Personnel / Staff","Consultants / Experts","Equipment & Supplies","Travel & Transport","Training & Workshops","Subcontracts","Communications","Indirect / Overhead","Contingency","Other Direct Costs"];
const CURRENCIES=["USD","EUR","GBP","JPY","CAD","AUD","SGD","AED","CHF","INR","NGN","KES","ZAR","BRL","MXN"];
const RBF_LEVELS=[
  {id:"goal",label:"Goal / Impact",color:"#8B5CF6",bg:"rgba(139,92,246,.09)",desc:"Long-term development objective"},
  {id:"purpose",label:"Purpose / Outcome",color:"#3B82F6",bg:"rgba(59,130,246,.09)",desc:"End-of-project results"},
  {id:"output",label:"Output",color:"#14B8A6",bg:"rgba(20,184,166,.09)",desc:"Tangible deliverables"},
  {id:"activity",label:"Activity",color:"#D4A843",bg:"rgba(212,168,67,.09)",desc:"Tasks to produce outputs"},
];
const AI_ACTS=[
  {id:"expand",icon:"📝",label:"Expand",tip:"More detail",prompt:"Expand with more detail and supporting evidence. Keep the same tone."},
  {id:"condense",icon:"✂️",label:"Condense",tip:"Shorten 40%",prompt:"Condense to 40% shorter, keeping the most impactful points."},
  {id:"formal",icon:"🎩",label:"Formal",tip:"Authoritative",prompt:"Rewrite in a more formal, authoritative business tone."},
  {id:"friendly",icon:"😊",label:"Friendly",tip:"Warmer",prompt:"Rewrite in a warmer, more approachable tone."},
  {id:"stats",icon:"📊",label:"Add Data",tip:"Statistics",prompt:"Weave in relevant industry statistics and data points for credibility."},
  {id:"bullets",icon:"📌",label:"Bulletize",tip:"List format",prompt:"Reformat key points as clear, impactful bullet points."},
  {id:"persuade",icon:"💪",label:"Persuasive",tip:"Stronger",prompt:"Rewrite with more persuasive, action-driving language."},
  {id:"regen",icon:"🔄",label:"Rewrite",tip:"Fresh",prompt:"Completely rewrite with a fresh perspective and new wording."},
];

const INDUSTRY_OPTIONS=["Healthcare","Technology / SaaS","Finance & Banking","Retail & E-commerce","Manufacturing","Real Estate","Education","Marketing & Advertising","Legal Services","Non-profit","Hospitality","Energy & Utilities","Media & Entertainment","Logistics","Government","Construction","Other"];

/* ═══════════════════════════════════════════════
   UTILITIES
═══════════════════════════════════════════════ */
const wc=t=>(t||"").split(/\s+/).filter(Boolean).length;
const fmtSize=b=>b>1e6?`${(b/1e6).toFixed(1)}MB`:b>1e3?`${(b/1e3).toFixed(0)}KB`:`${b}B`;
const uid=()=>Math.random().toString(36).slice(2,8);
const fmtCurrency=(n,cur="USD")=>{try{return new Intl.NumberFormat("en-US",{style:"currency",currency:cur,minimumFractionDigits:2}).format(n||0);}catch{return`${cur} ${(n||0).toFixed(2)}`;}};
const FILE_ICONS={pdf:"📄",txt:"📃",doc:"📝",docx:"📝",png:"🖼️",jpg:"🖼️",jpeg:"🖼️",webp:"🖼️",csv:"📊",xlsx:"📊",xls:"📊",default:"📎"};
const fileIcon=name=>FILE_ICONS[(name||"").split(".").pop()?.toLowerCase()]||FILE_ICONS.default;

async function callClaude(sys,msg,docs=[]){
  const content=[...docs,{type:"text",text:msg}];
  const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:2000,system:sys,messages:[{role:"user",content}]})});
  const d=await res.json();
  if(d.error)throw new Error(d.error.message);
  return d.content?.map(b=>b.text||"").join("")||"";
}

async function readFileFull(file){
  return new Promise((res,rej)=>{
    const ext=file.name.split(".").pop()?.toLowerCase();
    const isText=["txt","md","csv","html"].includes(ext);
    const r=new FileReader();
    if(isText){r.onload=e=>res({type:"text",data:e.target.result,name:file.name});r.onerror=rej;r.readAsText(file);}
    else{r.onload=e=>{const b64=e.target.result.split(",")[1];const imgT={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",gif:"image/gif"};if(ext==="pdf")res({type:"pdf",data:b64,name:file.name});else if(imgT[ext])res({type:"image",data:b64,mediaType:imgT[ext],name:file.name});else res({type:"b64",data:b64,name:file.name});};r.onerror=rej;r.readAsDataURL(file);}
  });
}

function fileToBlock(fd){
  if(fd.type==="text")return{type:"text",text:`[Document: ${fd.name}]\n${fd.data.slice(0,8000)}`};
  if(fd.type==="pdf")return{type:"document",source:{type:"base64",media_type:"application/pdf",data:fd.data}};
  if(fd.type==="image")return{type:"image",source:{type:"base64",media_type:fd.mediaType,data:fd.data}};
  return{type:"text",text:`[Binary file: ${fd.name}]`};
}

async function extractFromDocs(fileDataList,fileNames){
  const blocks=fileDataList.map(fileToBlock);
  const sys=`You are an expert RFP analyst. Analyze uploaded documents and extract all proposal-relevant information. Return ONLY valid JSON, no markdown.`;
  const prompt=`Analyze the attached documents (${fileNames.join(", ")}) and extract all relevant proposal information.
Return ONLY a valid JSON object:
{"documentType":"RFP|SOW|Brief|Tender|Contract|Other","clientName":"exact org name","clientContact":"contact person+title","clientAddress":"full address if found","clientEmail":"email if found","industry":"sector","projectTitle":"official title","projectScope":"2-3 sentence summary","budget":"amount or range or Not specified","timeline":"duration or deadline","submissionDeadline":"response deadline if found","tone":"formal|professional|conversational","requirements":"key technical/compliance requirements paragraph","evaluationCriteria":"how proposals evaluated","keyAreas":"strategic focus areas","summary":"2-sentence doc overview","confidence":{"clientName":"high|medium|low","industry":"high|medium|low","projectScope":"high|medium|low","budget":"high|medium|low","timeline":"high|medium|low","requirements":"high|medium|low"},"keyPoints":[{"label":"point","value":"value","category":"deadline|contact|requirement|budget|technical|compliance|scope|other"}]}
Use "Not specified" for missing fields. keyPoints: up to 12 important facts.`;
  const raw=await callClaude(sys,prompt,blocks);
  return JSON.parse(raw.replace(/```json|```/g,"").trim());
}

async function generateAll(fd,bidder,company,onUpd){
  const ctx=`Client: ${fd.clientName}|Industry: ${fd.industry}|Project: ${fd.projectScope}|Budget: ${fd.budget}|Timeline: ${fd.timeline}|Firm: ${bidder?.orgName||company||"Our firm"}|Notes: ${fd.requirements||"none"}`;
  const tone=fd.tone==="formal"?"formal & authoritative":fd.tone==="conversational"?"conversational":"professional & warm";
  const sys=`You are an expert business proposal writer. Write compelling, specific, client-tailored content. Tone: ${tone}. Be concrete, never generic. Return only section text.`;
  const P={
    executive:`Write a compelling 2-paragraph Executive Summary. Context: ${ctx}`,
    problem:`Write a 2-paragraph Problem Statement articulating the client's key challenges. Context: ${ctx}`,
    solution:`Write a 3-paragraph Proposed Solution showing your approach and differentiation. Context: ${ctx}`,
    scope:`Write a Scope of Work with 5-6 specific deliverables, clearly structured. Context: ${ctx}`,
    timeline:`Write a Timeline with 4-5 project phases and milestone descriptions. Context: ${ctx}`,
    team:`Write a Team Overview (2 paragraphs) highlighting expertise and key personnel. Firm: ${bidder?.orgName||company}. Context: ${ctx}`,
    pricing:`Write a Budget Summary justifying the investment (${fd.budget}), what is included and why it provides value. Context: ${ctx}`,
    rbf:`Write a Results Framework narrative (2 paragraphs) explaining the results chain from activities to impact. Context: ${ctx}`,
    cta:`Write a compelling 1-paragraph Call to Action to close the proposal. Context: ${ctx}`,
  };
  const secs={};
  for(const s of DEFAULT_SECTIONS){
    onUpd(s.id,"running");
    try{const t=await callClaude(sys,P[s.id]||`Write the ${s.label} section for this proposal. Context: ${ctx}`);secs[s.id]=t;onUpd(s.id,"done",t);}
    catch(e){secs[s.id]="Generation failed — use 🔄 Rewrite.";onUpd(s.id,"error");}
  }
  return secs;
}

function matchIndustry(raw=""){return INDUSTRY_OPTIONS.find(o=>raw.toLowerCase().includes(o.toLowerCase().split(" ")[0].toLowerCase()))||"Other";}

/* ═══════════════════════════════════════════════
   EXPORT BUILDERS
═══════════════════════════════════════════════ */
function buildSectionHTML(label,content,acc="#D4A843"){
  return`<div class="section"><h2>${label}</h2><div class="body-text">${(content||"").replace(/\n/g,"<br>")}</div></div>`;
}

function buildBudgetHTML(budgetRows,currency){
  if(!budgetRows?.length)return"";
  const bycat={};
  budgetRows.forEach(r=>{if(!bycat[r.category])bycat[r.category]=[];bycat[r.category].push(r);});
  let grand=0;
  let rows=Object.entries(bycat).map(([cat,items])=>{
    const catTotal=items.reduce((s,r)=>s+(parseFloat(r.qty)||1)*(parseFloat(r.unitCost)||0),0);
    grand+=catTotal;
    const itemRows=items.map(r=>{const t=(parseFloat(r.qty)||1)*(parseFloat(r.unitCost)||0);return`<tr><td style="padding-left:20px">${r.description||""}</td><td>${r.unit||""}</td><td style="text-align:right">${r.qty||""}</td><td style="text-align:right">${fmtCurrency(r.unitCost,currency)}</td><td style="text-align:right;font-weight:600">${fmtCurrency(t,currency)}</td><td>${r.notes||""}</td></tr>`;}).join("");
    return`<tr style="background:#F3F4F6"><td colspan="4" style="font-weight:700;padding:6px 8px">${cat}</td><td style="text-align:right;font-weight:700;padding:6px 8px">${fmtCurrency(catTotal,currency)}</td><td></td></tr>${itemRows}`;
  }).join("");
  return`<div class="section"><h2>Budget Breakdown</h2><table style="width:100%;border-collapse:collapse;font-size:12px"><thead><tr style="background:#E5E7EB"><th style="padding:6px 8px;text-align:left">Description</th><th style="padding:6px 8px">Unit</th><th style="padding:6px 8px;text-align:right">Qty</th><th style="padding:6px 8px;text-align:right">Unit Cost</th><th style="padding:6px 8px;text-align:right">Total</th><th style="padding:6px 8px">Notes</th></tr></thead><tbody>${rows}<tr style="background:#D4A84322"><td colspan="4" style="font-weight:800;padding:8px;font-size:13px">GRAND TOTAL</td><td style="text-align:right;font-weight:800;padding:8px;font-size:13px">${fmtCurrency(grand,currency)}</td><td></td></tr></tbody></table></div>`;
}

function buildRBFHTML(rbfRows){
  if(!rbfRows?.length)return"";
  const LMAP={goal:{color:"#8B5CF6",label:"Goal"},purpose:{color:"#3B82F6",label:"Purpose"},output:{color:"#14B8A6",label:"Output"},activity:{color:"#D4A843",label:"Activity"}};
  const rows=rbfRows.map(r=>{const l=LMAP[r.level]||{color:"#9CA3AF",label:r.level};return`<tr><td style="border-left:3px solid ${l.color};padding-left:10px"><span style="background:${l.color}22;color:${l.color};font-size:9px;font-weight:700;padding:2px 6px;border-radius:4px">${l.label}</span></td><td style="padding:6px 8px">${r.description||""}</td><td style="padding:6px 8px">${r.indicator||""}</td><td style="padding:6px 8px">${r.baseline||""}</td><td style="padding:6px 8px">${r.target||""}</td><td style="padding:6px 8px">${r.mov||""}</td><td style="padding:6px 8px">${r.assumptions||""}</td></tr>`;}).join("");
  return`<div class="section"><h2>Results-Based Framework (LogFrame)</h2><table style="width:100%;border-collapse:collapse;font-size:11px"><thead><tr style="background:#E5E7EB"><th style="padding:5px 8px;text-align:left">Level</th><th>Description/Narrative</th><th>Indicator</th><th>Baseline</th><th>Target</th><th>Means of Verification</th><th>Assumptions/Risks</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function buildBidderHTML(b){
  if(!b||!b.orgName)return"";
  return`<div class="section"><h2>Bidder Profile</h2><table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:10px"><tbody>${[["Organization",b.orgName],["Registration No.",b.regNumber],["Address",b.address],["Contact Person",b.contactPerson],["Email",b.email],["Phone",b.phone],["Years in Operation",b.yearsOp],["Team Size",b.teamSize],["Legal Status",b.legalStatus]].filter(([,v])=>v).map(([k,v])=>`<tr><td style="padding:4px 8px;font-weight:700;width:180px;background:#F9FAFB">${k}</td><td style="padding:4px 8px">${v}</td></tr>`).join("")}</tbody></table>${b.certifications?`<p style="font-size:12px"><strong>Certifications:</strong> ${b.certifications}</p>`:""} ${b.pastPerformance?`<p style="font-size:12px;margin-top:8px"><strong>Past Performance:</strong> ${b.pastPerformance}</p>`:""}</div>`;
}

function buildFullHTML(proposal,tmpl,opts={}){
  const sections=proposal.sections||{};
  const customSections=proposal.customSections||[];
  const template=proposal.template||"c1";
  const fd=proposal.formData||{};
  const b=proposal.bidderInfo||{};
  const budgetRows=proposal.budgetRows||[];
  const rbfRows=proposal.rbfRows||[];
  const currency=proposal.currency||"USD";
  const t=TEMPLATES.find(x=>x.id===template)||TEMPLATES[0];
  const[bg,,acc]=t.c;
  const date=new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});
  const allSections=[...DEFAULT_SECTIONS,...customSections];
  const sectionOrder=proposal.sectionOrder||allSections.map(s=>s.id);
  const orderedSecs=sectionOrder.map(id=>allSections.find(s=>s.id===id)).filter(Boolean);

  // Track what's already been rendered so we don't duplicate
  let budgetRendered=false,rbfRendered=false;

  const coverPage=`<div class="cover"><div class="clabel">Business Proposal</div>
  <div class="ctitle">${(fd.projectScope||"Strategic Proposal").replace(/</g,"&lt;")}</div>
  <div class="csub">Prepared for <strong>${(fd.clientName||"").replace(/</g,"&lt;")}</strong></div>
  <div class="cmeta">
    <div><div class="ml">By</div><div class="mv">${(b?.orgName||opts.company||"Our Firm").replace(/</g,"&lt;")}</div></div>
    <div><div class="ml">Industry</div><div class="mv">${fd.industry||""}</div></div>
    <div><div class="ml">Budget</div><div class="mv">${fd.budget||""}</div></div>
    <div><div class="ml">Timeline</div><div class="mv">${fd.timeline||""}</div></div>
    <div><div class="ml">Date</div><div class="mv">${date}</div></div>
    ${proposal.versions?.length?`<div><div class="ml">Version</div><div class="mv">${proposal.versions[proposal.versions.length-1]?.label||""}</div></div>`:""}
  </div></div>`;

  const bodyContent=orderedSecs.map(s=>{
    if(s.id==="budget_table"){budgetRendered=true;return buildBudgetHTML(budgetRows,currency);}
    if(s.id==="rbf_table"){rbfRendered=true;return buildRBFHTML(rbfRows);}
    if(s.id==="bidder")return buildBidderHTML(b);
    // For pricing section, include budget table inline
    if(s.id==="pricing"){
      const txt=buildSectionHTML(s.label,sections[s.id],acc);
      if(budgetRows.length&&!budgetRendered){budgetRendered=true;return txt+buildBudgetHTML(budgetRows,currency);}
      return txt;
    }
    // For rbf section, include logframe inline
    if(s.id==="rbf"){
      const txt=buildSectionHTML(s.label,sections[s.id],acc);
      if(rbfRows.length&&!rbfRendered){rbfRendered=true;return txt+buildRBFHTML(rbfRows);}
      return txt;
    }
    return buildSectionHTML(s.label,sections[s.id],acc);
  }).join("\n");

  // Append any not yet rendered
  const extras=(budgetRows.length&&!budgetRendered?buildBudgetHTML(budgetRows,currency):"")+(rbfRows.length&&!rbfRendered?buildRBFHTML(rbfRows):"")+(b?.orgName?buildBidderHTML(b):"");

  const baseStyle=`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Outfit:wght@400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}body{font-family:'Outfit',sans-serif;background:#fff;color:#1a1a2e;}
.cover{background:${bg};color:#fff;padding:52px 44px;position:relative;overflow:hidden;}
.cover::after{content:'';position:absolute;top:-40px;right:-40px;width:160px;height:160px;background:radial-gradient(circle,${acc}28 0%,transparent 70%);}
.clabel{font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;color:${acc};margin-bottom:10px;font-weight:700;}
.ctitle{font-family:'Playfair Display',serif;font-size:30px;font-weight:700;color:#fff;line-height:1.2;margin-bottom:7px;}
.csub{font-size:13px;color:rgba(255,255,255,.5);margin-bottom:22px;}
.cmeta{display:flex;gap:20px;flex-wrap:wrap;}
.ml{font-size:8.5px;text-transform:uppercase;letter-spacing:.1em;color:rgba(255,255,255,.38);}
.mv{font-size:11.5px;color:#fff;font-weight:500;margin-top:2px;}
.body{padding:40px 44px;}
.section{margin-bottom:28px;padding-bottom:28px;border-bottom:1px solid #F0F0F0;}
.section:last-child{border:none;}
.section h2{font-family:'Playfair Display',serif;font-size:17px;font-weight:700;color:#1a1a2e;margin-bottom:8px;display:flex;align-items:center;gap:7px;}
.section h2::before{content:'';width:4px;height:17px;background:${acc};border-radius:2px;flex-shrink:0;}
.body-text{font-size:13px;line-height:1.8;color:#374151;}
table{border-collapse:collapse;width:100%;}table th,table td{border:1px solid #E5E7EB;padding:5px 8px;}
.footer{text-align:center;padding:18px;background:#F9FAFB;border-top:1px solid #E5E7EB;font-size:10.5px;color:#9CA3AF;}
@media print{body{print-color-adjust:exact;-webkit-print-color-adjust:exact;}}`;

  return`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Proposal — ${fd.clientName||""}</title><style>${baseStyle}</style></head><body>${coverPage}<div class="body">${bodyContent}${extras}</div><div class="footer">Confidential · ${fd.clientName||""} · ${date}</div></body></html>`;
}

function buildWordDoc(proposal,opts={}){
  // Word-compatible HTML (.doc)
  const{formData:fd={},bidderInfo:b={},budgetRows=[],rbfRows=[],currency="USD"}=proposal;
  const t=TEMPLATES.find(x=>x.id===proposal.template)||TEMPLATES[0];
  const[bg,,acc]=t.c;
  const date=new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});
  const allSections=[...DEFAULT_SECTIONS,...(proposal.customSections||[])];
  const sectionOrder=proposal.sectionOrder||allSections.map(s=>s.id);
  const sections=proposal.sections||{};
  const bodyHTML=sectionOrder.map(id=>{const s=allSections.find(x=>x.id===id);if(!s)return"";const content=sections[id]||"";return`<h2>${s.label}</h2><p style="margin-bottom:12pt;line-height:1.8">${content.replace(/\n/g,"</p><p style='margin-bottom:12pt;line-height:1.8'>")}</p>`;}).join("<hr/>")+buildBudgetHTML(budgetRows,currency).replace(/class="section"/g,"").replace(/<h2>/g,"<h2 style='font-size:14pt;margin-top:16pt'>")+(rbfRows.length?buildRBFHTML(rbfRows):"")+(b?.orgName?buildBidderHTML(b):"");
  return`<html xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="UTF-8"><style>
@page{margin:2cm;}body{font-family:Calibri,sans-serif;font-size:11pt;color:#1a1a2e;}
h1{font-size:22pt;font-family:'Times New Roman',serif;color:#1a1a2e;page-break-before:always;}
h2{font-size:14pt;font-family:'Times New Roman',serif;color:${acc||"#D4A843"};margin-top:16pt;margin-bottom:6pt;border-left:4pt solid ${acc||"#D4A843"};padding-left:8pt;}
p{margin-bottom:9pt;line-height:1.6;font-size:11pt;}table{border-collapse:collapse;width:100%;font-size:10pt;}
th,td{border:1pt solid #D1D5DB;padding:5pt 8pt;}th{background:#F3F4F6;font-weight:bold;}
.cover{background:${bg};color:white;padding:2cm;margin-bottom:1cm;}
</style></head><body>
<div class="cover"><h1 style="color:white;page-break-before:avoid;border:none;padding:0">${fd.projectScope||"Proposal"}</h1>
<p style="color:rgba(255,255,255,.7)">Prepared for <strong style="color:white">${fd.clientName||""}</strong></p>
<table style="width:auto;border:none;margin-top:1cm"><tr><td style="border:none;color:rgba(255,255,255,.5);font-size:8pt">BY</td><td style="border:none;color:white;font-weight:bold">${b?.orgName||opts.company||"Our Firm"}</td></tr>
<tr><td style="border:none;color:rgba(255,255,255,.5);font-size:8pt">DATE</td><td style="border:none;color:white">${date}</td></tr></table></div>
${bodyHTML}
<p style="text-align:center;color:#9CA3AF;font-size:9pt;margin-top:2cm">Confidential · ${fd.clientName||""} · ${date}</p>
</body></html>`;
}

function doDownload(content,filename,mime="text/html"){
  try{
    const blob=content instanceof Blob?content:new Blob([content],{type:mime});
    const u=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=u;a.download=filename;document.body.appendChild(a);a.click();
    document.body.removeChild(a);setTimeout(()=>URL.revokeObjectURL(u),1500);
    return true;
  }catch(e){return false;}
}
function openInTab(htmlContent){
  try{
    const blob=new Blob([htmlContent],{type:"text/html"});
    const u=URL.createObjectURL(blob);
    const w=window.open(u,"_blank");
    if(!w){const enc=encodeURIComponent(htmlContent);window.open("data:text/html;charset=utf-8,"+enc,"_blank");}
    setTimeout(()=>URL.revokeObjectURL(u),3000);
  }catch(e){console.error("openInTab:",e);}
}

async function getJSZip(){
  if(window.JSZip)return window.JSZip;
  return new Promise((res,rej)=>{const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";s.onload=()=>res(window.JSZip);s.onerror=rej;document.head.appendChild(s);});
}

async function exportAnnexes(proposal,format,company){
  const allSections=[...DEFAULT_SECTIONS,...(proposal.customSections||[])];
  const sectionOrder=proposal.sectionOrder||allSections.map(s=>s.id);
  const sections=proposal.sections||{};
  const t=TEMPLATES.find(x=>x.id===proposal.template)||TEMPLATES[0];
  const[bg,,acc]=t.c;
  const client=(proposal.formData?.clientName||"Proposal").replace(/\s+/g,"-");
  const JSZip=await getJSZip();
  const zip=new JSZip();
  const date=new Date().toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"});
  const styleBase=`body{font-family:'Outfit',sans-serif,Calibri;background:#fff;color:#1a1a2e;padding:40px;max-width:800px;margin:0 auto;}h1{font-family:'Playfair Display',serif;font-size:22px;color:${acc};border-left:4px solid ${acc};padding-left:10px;margin-bottom:14px;}p{font-size:13px;line-height:1.8;color:#374151;margin-bottom:10px;}`;
  sectionOrder.forEach((id,i)=>{
    const sec=allSections.find(s=>s.id===id);if(!sec)return;
    const content=sections[id]||"";if(!content.trim())return;
    const num=String(i+1).padStart(2,"0");
    const html=`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Annex ${num} — ${sec.label}</title><style>${styleBase}</style></head><body><div style="font-size:9px;color:#9CA3AF;margin-bottom:20px">ANNEX ${num} · ${client.replace(/-/g," ")} · ${date}</div><h1>${sec.label}</h1><div>${content.replace(/\n/g,"</p><p>")}</div></body></html>`;
    zip.file(`Annex_${num}_${sec.label.replace(/\s+/g,"_")}.html`,html);
  });
  // Add budget annex
  if(proposal.budgetRows?.length){
    const bhtml=`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Budget</title><style>${styleBase}table{width:100%;border-collapse:collapse}th,td{border:1px solid #E5E7EB;padding:5px 8px;font-size:11px}th{background:#F3F4F6;font-weight:700}</style></head><body><h1>Budget Breakdown</h1>${buildBudgetHTML(proposal.budgetRows,proposal.currency)}</body></html>`;
    zip.file("Annex_Budget.html",bhtml);
  }
  if(proposal.rbfRows?.length){
    const rhtml=`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Results Framework</title><style>${styleBase}table{width:100%;border-collapse:collapse}th,td{border:1px solid #E5E7EB;padding:5px 8px;font-size:10px}th{background:#F3F4F6;font-weight:700}</style></head><body><h1>Results-Based Framework</h1>${buildRBFHTML(proposal.rbfRows)}</body></html>`;
    zip.file("Annex_Results_Framework.html",rhtml);
  }
  const blob=await zip.generateAsync({type:"blob"});
  doDownload(blob,`${client}_Annexes.zip`,"application/zip");
}

/* ═══════════════════════════════════════════════
   STORAGE + VERSION CONTROL
═══════════════════════════════════════════════ */
async function dbLoad(k){try{const r=await window.storage.get(k);return r?JSON.parse(r.value):null;}catch{return null;}}
async function dbSave(k,v){try{await window.storage.set(k,JSON.stringify(v));}catch{}}

function createSnapshot(proposal){
  return{
    formData:{...proposal.formData},
    bidderInfo:{...proposal.bidderInfo},
    sections:{...proposal.sections},
    customSections:[...(proposal.customSections||[])],
    sectionOrder:[...(proposal.sectionOrder||[])],
    budgetRows:[...(proposal.budgetRows||[])],
    rbfRows:[...(proposal.rbfRows||[])],
    template:proposal.template,
    currency:proposal.currency,
  };
}
function createVersion(proposal,label){
  return{id:Date.now(),timestamp:new Date().toISOString(),label:label||`v${(proposal.versions||[]).length+1}.0`,snapshot:createSnapshot(proposal)};
}

/* ═══════════════════════════════════════════════
   PROPOSAL PREVIEW
═══════════════════════════════════════════════ */
function ProposalPreview({proposal,compact=false}){
  const t=TEMPLATES.find(x=>x.id===proposal.template)||TEMPLATES[0];
  const[bg,,acc]=t.c;
  const date=new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});
  const fd=proposal.formData||{};
  const b=proposal.bidderInfo||{};
  const secs=proposal.sections||{};
  const allS=[...DEFAULT_SECTIONS,...(proposal.customSections||[])];
  const vis=compact?allS.slice(0,3):allS;
  return(
    <div className="prevdoc">
      <div className="prevcover" style={{background:bg}}>
        <div style={{position:"absolute",top:-30,right:-30,width:150,height:150,background:`radial-gradient(circle,${acc}20 0%,transparent 70%)`,pointerEvents:"none"}}/>
        <div style={{position:"absolute",left:0,top:0,bottom:0,width:4,background:acc,opacity:.7}}/>
        <div style={{position:"relative",zIndex:1,paddingLeft:8}}>
          <div style={{fontSize:8.5,letterSpacing:".18em",textTransform:"uppercase",color:acc,marginBottom:10,fontWeight:700}}>Business Proposal</div>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:"#fff",lineHeight:1.2,marginBottom:5}}>{(fd.projectScope||"Strategic Proposal").slice(0,55)}</div>
          <div style={{fontSize:11.5,color:"rgba(255,255,255,.5)",marginBottom:16}}>Prepared for <strong style={{color:"rgba(255,255,255,.88)"}}>{fd.clientName||"Client"}</strong></div>
          <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
            {[["By",b.orgName||"Our Firm"],["Industry",fd.industry||"—"],["Budget",fd.budget||"—"],["Timeline",fd.timeline||"—"],["Date",date]].map(([l,v])=>(
              <div key={l}><div style={{fontSize:8,textTransform:"uppercase",letterSpacing:".1em",color:"rgba(255,255,255,.35)"}}>{l}</div><div style={{fontSize:11,color:"#fff",fontWeight:500,marginTop:2}}>{v}</div></div>
            ))}
          </div>
        </div>
      </div>
      <div className="prevbody">
        {vis.map(s=>(
          <div className="pvsec" key={s.id}>
            <div className="pvtitle"><div className="pvbar" style={{background:acc}}/><span style={{color:"#1A1A2E",fontFamily:"'Playfair Display',serif"}}>{s.label}</span></div>
            <div className="pvtxt" style={{color:"#374151"}}>{compact?(secs[s.id]||"Content will appear after generation.").slice(0,200)+((secs[s.id]||"").length>200?"…":""):(secs[s.id]||"Content will appear after generation.")}</div>
          </div>
        ))}
        {compact&&<div style={{textAlign:"center",padding:"7px 0",fontSize:10.5,color:"#9CA3AF",borderTop:"1px solid #F0F0F0",marginTop:4}}>+ {allS.length-3} more sections</div>}
        <div style={{marginTop:14,paddingTop:10,borderTop:"1px solid #F0F0F0",textAlign:"center",fontSize:10,color:"#9CA3AF"}}>Confidential · {fd.clientName||"Client"} · {date}</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   KEY INPUT + TEMPLATE PREVIEW
═══════════════════════════════════════════════ */
function KeyInput({value,onChange,placeholder}){
  const[show,setShow]=useState(false);
  return(<div className="kwrap"><input className="inp" type={show?"text":"password"} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder||"sk-..."} autoComplete="off"/><button className="keye" onClick={()=>setShow(!show)} type="button">{show?"🙈":"👁️"}</button></div>);
}
function TmplPreview({t,size="normal"}){
  const[bg,bg2,acc]=t.c;
  const h=size==="large"?160:100;
  const CAT_ICON={Corporate:"🏛️",Technology:"⚡",Creative:"🎨",Consulting:"📊",Healthcare:"🏥",Finance:"💼",Startup:"🚀",Nonprofit:"🌱",Legal:"⚖️","Real Estate":"🏠"};
  return(
    <div style={{position:"relative",height:h,background:bg,overflow:"hidden",borderRadius:size==="large"?"8px 8px 0 0":0}}>
      {/* Gradient overlay */}
      <div style={{position:"absolute",inset:0,background:`linear-gradient(135deg,${bg}ff,${bg2}99)`}}/>
      {/* Accent glow */}
      <div style={{position:"absolute",top:-20,right:-20,width:80,height:80,background:`radial-gradient(circle,${acc}44,transparent 70%)`}}/>
      {/* Left accent bar */}
      <div style={{position:"absolute",left:0,top:0,bottom:0,width:3,background:acc,opacity:.9}}/>
      {/* Mock content */}
      <div style={{position:"relative",padding:size==="large"?"14px 16px":"8px 10px",zIndex:1}}>
        <div style={{fontSize:size==="large"?7.5:6,letterSpacing:".14em",textTransform:"uppercase",color:acc,marginBottom:4,fontWeight:700,opacity:.9}}>BUSINESS PROPOSAL</div>
        <div style={{width:size==="large"?"55%":"52%",height:size==="large"?5:3.5,background:"#ffffff",borderRadius:2,marginBottom:3,opacity:.9}}/>
        <div style={{width:size==="large"?"38%":"35%",height:size==="large"?3:2.5,background:acc,borderRadius:2,marginBottom:size==="large"?12:7,opacity:.6}}/>
        <div style={{display:"flex",gap:size==="large"?6:4,marginBottom:size==="large"?10:6}}>
          {[42,28,35].map((w,i)=>(
            <div key={i} style={{flex:0}}>
              <div style={{width:w,height:size==="large"?1.5:1,background:"rgba(255,255,255,.25)",borderRadius:1,marginBottom:2}}/>
              <div style={{width:w-8,height:size==="large"?2.5:2,background:"rgba(255,255,255,.7)",borderRadius:1}}/>
            </div>
          ))}
        </div>
        <div style={{display:"flex",gap:size==="large"?5:3}}>
          {[1,2,3].map(i=>(
            <div key={i} style={{flex:1,height:size==="large"?22:14,borderRadius:3,background:acc,opacity:.1,border:`1px solid ${acc}44`}}/>
          ))}
        </div>
        {size==="large"&&<div style={{marginTop:10,display:"flex",flexDirection:"column",gap:3}}>
          {[70,85,55].map((w,i)=><div key={i} style={{width:`${w}%`,height:1.5,background:"rgba(255,255,255,.15)",borderRadius:1}}/>)}
        </div>}
      </div>
      {/* Category badge */}
      <div style={{position:"absolute",top:size==="large"?10:5,right:size==="large"?10:6,fontSize:size==="large"?16:12,opacity:.5}}>{CAT_ICON[t.cat]||"📄"}</div>
      {/* Accent feature pills */}
      {size==="large"&&<div style={{position:"absolute",bottom:10,left:12,display:"flex",gap:4}}>
        {(t.feats||[]).map(f=><div key={f} style={{fontSize:7.5,padding:"2px 6px",borderRadius:10,background:acc+"22",color:acc,border:`1px solid ${acc}44`,fontWeight:700,letterSpacing:".05em"}}>{f}</div>)}
      </div>}
    </div>
  );
}

function TemplatePreviewModal({template,proposal,onSelect,onClose}){
  const t=TEMPLATES.find(x=>x.id===template);
  if(!t)return null;
  const[bg,,acc]=t.c;
  const fd=proposal?.formData||{};
  const b=proposal?.bidderInfo||{};
  const secs=proposal?.sections||{};
  const date=new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});
  // Similar templates (same category)
  const similar=TEMPLATES.filter(x=>x.cat===t.cat&&x.id!==t.id).slice(0,3);
  return(
    <>
      <div className="overlay" onClick={onClose} style={{zIndex:300}}/>
      <div style={{position:"fixed",top:"50%",left:"50%",transform:"translate(-50%,-50%)",zIndex:301,width:"min(760px,95vw)",maxHeight:"90vh",background:"var(--bg2)",border:"1px solid var(--bdr)",borderRadius:14,display:"flex",flexDirection:"column",overflow:"hidden",boxShadow:"0 24px 80px rgba(0,0,0,.7)"}}>
        {/* Header */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 18px",borderBottom:"1px solid var(--bdr)",background:"var(--bg3)"}}>
          <div>
            <div style={{fontFamily:"var(--ffd)",fontSize:17,fontWeight:700,color:"var(--txt)"}}>{t.name}</div>
            <div style={{fontSize:10.5,color:"var(--txt3)",marginTop:2}}>
              <span className={`chip cg`} style={{fontSize:9}}>{t.cat}</span>
              {(t.feats||[]).map(f=><span key={f} className="chip cgy" style={{fontSize:9,marginLeft:4}}>{f}</span>)}
            </div>
          </div>
          <div className="row" style={{gap:7}}>
            <button type="button" className="btn btn-g" onClick={()=>{onSelect(t.id);onClose();}}>✓ Use This Template</button>
            <button type="button" className="btn btn-gh btn-sm" onClick={onClose}>✕</button>
          </div>
        </div>

        <div style={{flex:1,overflowY:"auto",display:"flex",gap:0}}>
          {/* Left: Full live preview */}
          <div style={{flex:1,padding:"16px",borderRight:"1px solid var(--bdr)",minWidth:0}}>
            <div style={{fontSize:9.5,fontWeight:700,color:"var(--txt3)",textTransform:"uppercase",letterSpacing:".08em",marginBottom:8}}>Live Preview with Your Content</div>
            {/* Simulated document */}
            <div style={{background:"#FFF",borderRadius:8,overflow:"hidden",boxShadow:"0 4px 20px rgba(0,0,0,.2)"}}>
              {/* Cover */}
              <div style={{background:bg,padding:"20px 22px",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:-15,right:-15,width:80,height:80,background:`radial-gradient(circle,${acc}22,transparent 70%)`}}/>
                <div style={{position:"absolute",left:0,top:0,bottom:0,width:3,background:acc}}/>
                <div style={{paddingLeft:8,position:"relative"}}>
                  <div style={{fontSize:7.5,letterSpacing:".16em",textTransform:"uppercase",color:acc,fontWeight:700,marginBottom:7}}>BUSINESS PROPOSAL</div>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:"#fff",lineHeight:1.2,marginBottom:4}}>{(fd.projectScope||"Strategic Proposal to Maximize Growth").slice(0,48)}</div>
                  <div style={{fontSize:10,color:"rgba(255,255,255,.5)",marginBottom:12}}>Prepared for <strong style={{color:"rgba(255,255,255,.85)"}}>{fd.clientName||"Your Client"}</strong></div>
                  <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
                    {[["By",b.orgName||"Your Firm"],["Budget",fd.budget||"TBD"],["Timeline",fd.timeline||"TBD"],["Date",date]].map(([l,v])=>(
                      <div key={l}><div style={{fontSize:7,color:"rgba(255,255,255,.35)",textTransform:"uppercase"}}>{l}</div><div style={{fontSize:9.5,color:"#fff",fontWeight:500,marginTop:1}}>{v}</div></div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Body */}
              <div style={{padding:"16px 20px",background:"#fff"}}>
                {DEFAULT_SECTIONS.slice(0,4).map(s=>(
                  <div key={s.id} style={{marginBottom:12,paddingBottom:12,borderBottom:"1px solid #F5F5F5"}}>
                    <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:5}}>
                      <div style={{width:3,height:12,background:acc,borderRadius:1,flexShrink:0}}/>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:11,fontWeight:700,color:"#1A1A2E"}}>{s.label}</div>
                    </div>
                    <div style={{fontSize:10,lineHeight:1.7,color:"#6B7280"}}>
                      {secs[s.id]?(secs[s.id].slice(0,110)+"…"):`${s.label} content will appear here after generation.`}
                    </div>
                  </div>
                ))}
                <div style={{textAlign:"center",fontSize:9,color:"#D1D5DB",marginTop:4}}>+ {DEFAULT_SECTIONS.length-4} more sections…</div>
              </div>
              {/* Footer */}
              <div style={{background:"#F9FAFB",padding:"8px 20px",textAlign:"center",fontSize:8.5,color:"#9CA3AF",borderTop:"1px solid #E5E7EB"}}>
                Confidential · {fd.clientName||"Client"} · {date}
              </div>
            </div>
          </div>

          {/* Right: Template info + similar */}
          <div style={{width:220,padding:"16px",flexShrink:0}}>
            <div style={{fontSize:9.5,fontWeight:700,color:"var(--txt3)",textTransform:"uppercase",letterSpacing:".08em",marginBottom:10}}>Template Info</div>
            <TmplPreview t={t} size="large"/>
            <div style={{marginTop:10}}>
              <div style={{display:"flex",flexDirection:"column",gap:5}}>
                {[["Category",t.cat],["Accent",<div style={{display:"inline-flex",alignItems:"center",gap:5}}><div style={{width:12,height:12,background:acc,borderRadius:2}}/>{acc}</div>],["Features",(t.feats||[]).join(", ")],["Style",t.id.startsWith("c")?"Dark & Premium":t.id.startsWith("t")?"Modern Tech":t.id.startsWith("cr")?"Editorial":t.id.startsWith("co")?"Data-driven":t.id.startsWith("h")?"Clean & Clinical":t.id.startsWith("f")?"Finance-grade":t.id.startsWith("s")?"Bold & Energetic":"Professional"]].map(([k,v])=>(
                  <div key={k} style={{display:"flex",justifyContent:"space-between",gap:8,padding:"5px 0",borderBottom:"1px solid var(--bdr)"}}>
                    <div style={{fontSize:10,color:"var(--txt3)",flexShrink:0}}>{k}</div>
                    <div style={{fontSize:10,color:"var(--txt)",textAlign:"right"}}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
            {similar.length>0&&(
              <div style={{marginTop:14}}>
                <div style={{fontSize:9.5,fontWeight:700,color:"var(--txt3)",textTransform:"uppercase",letterSpacing:".08em",marginBottom:8}}>Similar Templates</div>
                {similar.map(st=>(
                  <div key={st.id} style={{marginBottom:7,border:"1px solid var(--bdr)",borderRadius:7,overflow:"hidden",cursor:"pointer"}} onClick={()=>{onSelect(st.id);onClose();}}>
                    <TmplPreview t={st} size="normal"/>
                    <div style={{padding:"6px 8px",background:"var(--bg3)"}}>
                      <div style={{fontSize:11,fontWeight:600,color:"var(--txt)"}}>{st.name}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════
   VERSION PANEL
═══════════════════════════════════════════════ */
function versionDiff(a,b){
  // Returns a summary of what changed between two snapshots
  if(!a||!b)return[];
  const changes=[];
  const secA=a.sections||{};const secB=b.sections||{};
  const wcA=Object.values(secA).join(" ").split(/\s+/).filter(Boolean).length;
  const wcB=Object.values(secB).join(" ").split(/\s+/).filter(Boolean).length;
  const wdiff=wcB-wcA;
  if(Math.abs(wdiff)>20)changes.push({icon:wdiff>0?"📝+":"✂️",label:`${Math.abs(wdiff)} words ${wdiff>0?"added":"removed"}`,color:wdiff>0?"cgr":"ca"});
  const bdgA=(a.budgetRows||[]).length;const bdgB=(b.budgetRows||[]).length;
  if(bdgB!==bdgA)changes.push({icon:"💰",label:`Budget: ${bdgA}→${bdgB} items`,color:"cg"});
  const rbfA=(a.rbfRows||[]).length;const rbfB=(b.rbfRows||[]).length;
  if(rbfB!==rbfA)changes.push({icon:"📊",label:`RBF: ${rbfA}→${rbfB} rows`,color:"cp"});
  const tmplA=a.template;const tmplB=b.template;
  if(tmplA&&tmplB&&tmplA!==tmplB)changes.push({icon:"🎨",label:`Template changed`,color:"ct"});
  const fdA=a.formData||{};const fdB=b.formData||{};
  if(fdA.clientName!==fdB.clientName&&fdB.clientName)changes.push({icon:"🏢",label:`Client updated`,color:"cb"});
  if(fdA.budget!==fdB.budget&&fdB.budget)changes.push({icon:"💵",label:`Budget range updated`,color:"cg"});
  const secCountA=(a.sectionOrder||[]).length;const secCountB=(b.sectionOrder||[]).length;
  if(secCountB!==secCountA)changes.push({icon:"📋",label:`${Math.abs(secCountB-secCountA)} section${Math.abs(secCountB-secCountA)!==1?"s":""} ${secCountB>secCountA?"added":"removed"}`,color:"cb"});
  if(!changes.length)changes.push({icon:"✏️",label:"Minor edits",color:"cgy"});
  return changes;
}

function VersionPanel({open,onClose,versions=[],onRestore,onDelete,onSave,proposalTitle,currentSections}){
  const[label,setLabel]=useState("");
  const[expandId,setExpandId]=useState(null);
  const[confirmDel,setConfirmDel]=useState(null);
  const reversed=[...versions].reverse();
  const totalWC=Object.values(currentSections||{}).join(" ").split(/\s+/).filter(Boolean).length;
  return(
    <>
      {open&&<div className="overlay" onClick={onClose}/>}
      <div className={`vpanel${open?" open":""}`}>
        <div className="vpanel-head">
          <div>
            <div style={{fontFamily:"var(--ffd)",fontSize:15,fontWeight:700,color:"var(--txt)"}}>🕐 Version History</div>
            <div style={{fontSize:10,color:"var(--txt3)",marginTop:2}}>{proposalTitle} · {versions.length} version{versions.length!==1?"s":""} · {totalWC} words now</div>
          </div>
          <button type="button" className="btn btn-gh btn-sm" onClick={onClose}>✕</button>
        </div>

        {/* Save new version */}
        <div style={{padding:"11px 15px",borderBottom:"1px solid var(--bdr)",background:"var(--bg3)"}}>
          <div style={{fontSize:10,fontWeight:700,color:"var(--txt2)",marginBottom:6,textTransform:"uppercase",letterSpacing:".06em"}}>💾 Save Current State</div>
          <div className="row" style={{gap:6}}>
            <input className="inp" value={label} onChange={e=>setLabel(e.target.value)} placeholder={`Label (e.g. v${versions.length+1}.0 — revised budget)`} style={{flex:1,fontSize:11}} onKeyDown={e=>e.key==="Enter"&&label.trim()&&(onSave(label),setLabel(""))}/>
            <button type="button" className="btn btn-g btn-sm" disabled={!label.trim()} onClick={()=>{onSave(label);setLabel("");}}>Save</button>
          </div>
          <div style={{fontSize:9.5,color:"var(--txt3)",marginTop:4}}>Tip: Label with purpose (e.g. "Pre-client review", "Final budget draft")</div>
        </div>

        <div className="vpanel-scroll">
          {versions.length===0&&(
            <div style={{textAlign:"center",padding:"32px 16px",color:"var(--txt3)"}}>
              <div style={{fontSize:28,marginBottom:8}}>📭</div>
              <div style={{fontSize:13,fontWeight:600,color:"var(--txt2)",marginBottom:4}}>No versions yet</div>
              <div style={{fontSize:11,lineHeight:1.5}}>Save your first version to start tracking changes. Use labels like "Initial draft", "Post-review", or version numbers.</div>
            </div>
          )}

          {reversed.map((v,i)=>{
            const prevSnap=i<reversed.length-1?reversed[i+1].snapshot:null;
            const changes=versionDiff(prevSnap,v.snapshot);
            const secWC=Object.values(v.snapshot?.sections||{}).join(" ").split(/\s+/).filter(Boolean).length;
            const isExpanded=expandId===v.id;
            const isConfirming=confirmDel===v.id;
            return(
              <div key={v.id} className={`ver-item${i===0?" current":""}`} style={{marginBottom:8}}>
                {/* Header row */}
                <div className="row rowsb" style={{marginBottom:5}}>
                  <div style={{flex:1,minWidth:0}}>
                    <div className="ver-label" style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
                      <span style={{fontSize:12.5,fontWeight:700,color:"var(--txt)"}}>{v.label}</span>
                      {i===0&&<span className="chip cgr" style={{fontSize:8}}>Latest</span>}
                      {i===reversed.length-1&&versions.length>1&&<span className="chip cgy" style={{fontSize:8}}>First</span>}
                    </div>
                    <div className="ver-meta" style={{marginTop:2,fontSize:10,color:"var(--txt3)"}}>
                      {new Date(v.timestamp).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",hour:"2-digit",minute:"2-digit"})}
                      {" · "}<span style={{color:"var(--txt2)"}}>{secWC} words</span>
                      {" · "}{Object.keys(v.snapshot?.sections||{}).length} sections
                    </div>
                  </div>
                  <div className="row" style={{gap:3,flexShrink:0}}>
                    <button type="button" className="btn btn-gh btn-xs" title="Expand details" onClick={()=>setExpandId(isExpanded?null:v.id)} style={{fontSize:10,padding:"3px 7px"}}>{isExpanded?"▲":"▼"}</button>
                    <button type="button" className="btn btn-o btn-xs" onClick={()=>onRestore(v)}>↺ Restore</button>
                    <button type="button" className="btn btn-del btn-xs" onClick={()=>setConfirmDel(isConfirming?null:v.id)}>🗑</button>
                  </div>
                </div>

                {/* Confirm delete */}
                {isConfirming&&(
                  <div style={{padding:"7px 9px",background:"rgba(239,68,68,.08)",border:"1px solid rgba(239,68,68,.22)",borderRadius:6,marginBottom:6}}>
                    <div style={{fontSize:11,color:"#FCA5A5",marginBottom:6}}>Delete "{v.label}"? This cannot be undone.</div>
                    <div className="row" style={{gap:5}}>
                      <button type="button" className="btn btn-del btn-sm" onClick={()=>{onDelete(v.id);setConfirmDel(null);}}>Yes, delete</button>
                      <button type="button" className="btn btn-gh btn-sm" onClick={()=>setConfirmDel(null)}>Cancel</button>
                    </div>
                  </div>
                )}

                {/* Change summary chips */}
                <div style={{display:"flex",flexWrap:"wrap",gap:3,marginBottom:4}}>
                  {changes.map((c,ci)=>(
                    <span key={ci} className={`chip ${c.color}`} style={{fontSize:9,padding:"1px 6px"}}>{c.icon} {c.label}</span>
                  ))}
                </div>

                {/* Expanded details */}
                {isExpanded&&v.snapshot&&(
                  <div style={{marginTop:7,padding:"9px 11px",background:"var(--bg4)",borderRadius:6,fontSize:10.5,color:"var(--txt3)",lineHeight:1.7}}>
                    <div style={{fontWeight:700,color:"var(--txt2)",marginBottom:5,fontSize:10,textTransform:"uppercase",letterSpacing:".06em"}}>Snapshot Details</div>
                    <div>Client: <span style={{color:"var(--txt)"}}>{v.snapshot.formData?.clientName||"—"}</span></div>
                    <div>Industry: <span style={{color:"var(--txt)"}}>{v.snapshot.formData?.industry||"—"}</span></div>
                    <div>Budget: <span style={{color:"var(--txt)"}}>{v.snapshot.formData?.budget||"—"}</span></div>
                    <div>Timeline: <span style={{color:"var(--txt)"}}>{v.snapshot.formData?.timeline||"—"}</span></div>
                    <div>Template: <span style={{color:"var(--txt)"}}>{TEMPLATES.find(x=>x.id===v.snapshot.template)?.name||v.snapshot.template||"—"}</span></div>
                    <div>Budget rows: <span style={{color:"var(--txt)"}}>{(v.snapshot.budgetRows||[]).length}</span></div>
                    <div>RBF rows: <span style={{color:"var(--txt)"}}>{(v.snapshot.rbfRows||[]).length}</span></div>
                    <div>Sections: <span style={{color:"var(--txt)"}}>{(v.snapshot.sectionOrder||[]).length}</span></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {versions.length>0&&(
          <div style={{padding:"9px 15px",borderTop:"1px solid var(--bdr)",background:"var(--bg3)"}}>
            <button type="button" className="btn btn-del btn-sm" style={{width:"100%",justifyContent:"center"}} onClick={()=>{if(window.confirm("Delete ALL version history? This cannot be undone."))onDelete("ALL");}}>
              🗑 Clear All History ({versions.length} versions)
            </button>
          </div>
        )}
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════
   RFP UPLOAD COMPONENT
═══════════════════════════════════════════════ */
function RFPUpload({onApply}){
  const[files,setFiles]=useState([]);
  const[extracting,setExtracting]=useState(false);
  const[extracted,setExtracted]=useState(null);
  const[selBlocks,setSelBlocks]=useState({});
  const[editVals,setEditVals]=useState({});
  const[selKPs,setSelKPs]=useState({});
  const[dragging,setDragging]=useState(false);
  const fileRef=useRef();
  const ACCEPTED=".pdf,.txt,.md,.png,.jpg,.jpeg,.webp,.docx,.doc";
  const FIELDS=[{id:"clientName",label:"Client / Organization",icon:"🏢"},{id:"clientAddress",label:"Client Address",icon:"📍"},{id:"clientEmail",label:"Client Email",icon:"📧"},{id:"industry",label:"Industry",icon:"🏭"},{id:"projectScope",label:"Project Scope",icon:"📐"},{id:"budget",label:"Budget",icon:"💰"},{id:"timeline",label:"Timeline",icon:"📅"},{id:"requirements",label:"Key Requirements",icon:"📋"}];
  const addFiles=useCallback(nf=>{const l=Array.from(nf).slice(0,5);setFiles(p=>{const ex=new Set(p.map(f=>f.file.name));return[...p,...l.filter(f=>!ex.has(f.name)).map(f=>({file:f,status:"ready"}))];});},[]);
  const doExtract=async()=>{
    if(!files.length)return;setExtracting(true);setExtracted(null);
    const loaded=[];const upd=[...files];
    for(let i=0;i<files.length;i++){upd[i]={...upd[i],status:"processing"};setFiles([...upd]);try{const fd=await readFileFull(files[i].file);loaded.push(fd);upd[i]={...upd[i],status:"read"};}catch{upd[i]={...upd[i],status:"error"};}setFiles([...upd]);}
    try{const r=await extractFromDocs(loaded.filter(Boolean),files.map(f=>f.file.name));setExtracted(r);
      const sb={};FIELDS.forEach(f=>{sb[f.id]=true;});setSelBlocks(sb);
      const ev={};FIELDS.forEach(f=>{ev[f.id]=r[f.id]||"";});setEditVals(ev);
      const skp={};(r.keyPoints||[]).forEach((_,i)=>{skp[i]=true;});setSelKPs(skp);
      setFiles(p=>p.map(f=>({...f,status:"done"})));}
    catch(e){setFiles(p=>p.map(f=>({...f,status:f.status==="read"?{...f,status:"error"}:f})));}
    setExtracting(false);
  };
  const apply=()=>{
    if(!extracted)return;
    const kpTxt=Object.entries(selKPs).filter(([,v])=>v).map(([i])=>(extracted.keyPoints||[])[parseInt(i)]).filter(Boolean).map(kp=>`${kp.label}: ${kp.value}`).join("\n");
    const vals={clientName:selBlocks.clientName?(editVals.clientName||""):"",clientAddress:selBlocks.clientAddress?(editVals.clientAddress||""):"",clientEmail:selBlocks.clientEmail?(editVals.clientEmail||""):"",industry:selBlocks.industry?matchIndustry(editVals.industry||""):"",projectScope:selBlocks.projectScope?(editVals.projectScope||""):"",budget:selBlocks.budget?(editVals.budget||""):"",timeline:selBlocks.timeline?(editVals.timeline||""):"",requirements:(selBlocks.requirements?(editVals.requirements||""):""+(kpTxt?"\n\nKey Points:\n"+kpTxt:"")),tone:extracted.tone||"formal",evaluationCriteria:extracted.evaluationCriteria||""};
    onApply(vals,extracted);
  };
  const cc=c=>c==="high"?"high":c==="medium"?"medium":"low";
  const kpcat=cat=>({deadline:"cr",contact:"cp",requirement:"cb",budget:"cg",technical:"ct",compliance:"cr"}[cat]||"cgy");
  return(
    <div>
      {!files.length?(
        <div className={`dropzone${dragging?" drag":""}`} onDrop={e=>{e.preventDefault();setDragging(false);addFiles(e.dataTransfer.files);}} onDragOver={e=>{e.preventDefault();setDragging(true);}} onDragLeave={()=>setDragging(false)} onClick={()=>fileRef.current?.click()}>
          <input ref={fileRef} type="file" multiple accept={ACCEPTED} style={{display:"none"}} onChange={e=>addFiles(e.target.files)}/>
          <span className="drop-icon">📂</span>
          <div className="drop-title">Drop RFP / Supporting Documents</div>
          <div className="drop-sub">PDF, Word, images — AI extracts all proposal fields automatically</div>
          <div className="drop-types">{["PDF","DOCX","TXT","PNG","JPG"].map(t=><span key={t} className="drop-type">.{t.toLowerCase()}</span>)}</div>
        </div>
      ):(
        <div>
          <div className="dropzone" style={{padding:"12px 16px",cursor:"default"}} onDrop={e=>{e.preventDefault();addFiles(e.dataTransfer.files);}} onDragOver={e=>e.preventDefault()}>
            <input ref={fileRef} type="file" multiple accept={ACCEPTED} style={{display:"none"}} onChange={e=>addFiles(e.target.files)}/>
            <div className="row rowsb"><div style={{fontSize:11.5,fontWeight:600,color:"var(--txt2)"}}>📎 {files.length} file{files.length!==1?"s":""}</div><button type="button" className="btn btn-o btn-xs" onClick={()=>fileRef.current?.click()}>+ Add</button></div>
            <div className="file-list">{files.map((f,i)=>(<div key={i} className={`file-item${f.status==="done"?" done":f.status==="error"?" error":""}`}><div className="file-ico">{fileIcon(f.file.name)}</div><div className="file-name">{f.file.name}</div><div className="file-size">{fmtSize(f.file.size)}</div>{f.status==="processing"&&<span className="spin pls" style={{fontSize:12,color:"var(--gold)"}}>⟳</span>}{f.status==="done"&&<span style={{color:"var(--grn)"}}>✓</span>}{(f.status==="ready"||f.status==="error")&&<button type="button" className="btn btn-del btn-xs" onClick={()=>setFiles(p=>p.filter((_,j)=>j!==i))}>✕</button>}</div>))}</div>
          </div>
          {!extracted&&<div className="row" style={{justifyContent:"center",marginTop:12}}>
            <button type="button" className="btn btn-g btn-lg" disabled={extracting} onClick={doExtract}>{extracting?<><span className="spin">⟳</span> Extracting…</>:"🤖 Extract with AI →"}</button>
            <button type="button" className="btn btn-del btn-sm" onClick={()=>setFiles([])}>Clear</button>
          </div>}
        </div>
      )}
      {extracted&&(
        <div className="fin" style={{marginTop:14}}>
          {extracted.summary&&<div className="doc-summary"><strong style={{color:"#5EEAD4",fontSize:9.5,letterSpacing:".07em",textTransform:"uppercase"}}>📄 {extracted.documentType||"Document"}</strong><div style={{marginTop:4}}>{extracted.summary}</div><div style={{display:"flex",gap:5,marginTop:6,flexWrap:"wrap"}}>{extracted.documentType&&<span className="chip ct">{extracted.documentType}</span>}{extracted.submissionDeadline&&extracted.submissionDeadline!=="Not specified"&&<span className="chip cr">⏰ {extracted.submissionDeadline}</span>}{extracted.clientContact&&extracted.clientContact!=="Not specified"&&<span className="chip cp">👤 {extracted.clientContact.slice(0,35)}</span>}</div></div>}
          <div className="row rowsb" style={{marginBottom:9}}><div style={{fontSize:12,fontWeight:700,color:"var(--txt)"}}>🧩 Extracted Fields</div><div className="row" style={{gap:4}}><button type="button" className="btn btn-gh btn-xs" onClick={()=>setSelBlocks(Object.fromEntries(FIELDS.map(f=>[f.id,true])))}>All</button><button type="button" className="btn btn-gh btn-xs" onClick={()=>setSelBlocks({})}>None</button></div></div>
          <div className="info-blocks">
            {FIELDS.map(bf=>{const raw=extracted[bf.id]||"";const conf=(extracted.confidence||{})[bf.id]||"medium";const sel=selBlocks[bf.id]!==false;const val=editVals[bf.id]??raw;return(
              <div key={bf.id} className={`info-block${sel?" selected":" deselected"}`}>
                <div className="ib-header"><div className="ib-label">{bf.icon} {bf.label}</div><div className="row" style={{gap:4}}><span className={`ib-conf ${cc(conf)}`}>{conf}</span><button type="button" className={`ib-toggle${sel?" on":" off"}`} onClick={()=>setSelBlocks(p=>({...p,[bf.id]:!sel}))}>{sel?"✓":"○"}</button></div></div>
                {(bf.id==="projectScope"||bf.id==="requirements")?(
                  <textarea className="ib-edit" value={val} rows={2} onChange={e=>setEditVals(p=>({...p,[bf.id]:e.target.value}))} style={{minHeight:48}}/>
                ):(
                  <input className="ib-edit" value={val} onChange={e=>setEditVals(p=>({...p,[bf.id]:e.target.value}))}/>
                )}
              </div>);
            })}
          </div>
          {(extracted.keyPoints||[]).length>0&&<div style={{marginBottom:12}}><div className="row rowsb" style={{marginBottom:7}}><div style={{fontSize:10.5,fontWeight:700,color:"var(--txt2)",textTransform:"uppercase",letterSpacing:".07em"}}>📌 Key Points</div><div className="row" style={{gap:4}}><button type="button" className="btn btn-gh btn-xs" onClick={()=>setSelKPs(Object.fromEntries((extracted.keyPoints||[]).map((_,i)=>[i,true])))}>All</button><button type="button" className="btn btn-gh btn-xs" onClick={()=>setSelKPs({})}>None</button></div></div><div>{(extracted.keyPoints||[]).map((kp,i)=>(<div key={i} className={`kp-chip${selKPs[i]?" on":""}`} onClick={()=>setSelKPs(p=>({...p,[i]:!p[i]}))}><span className={`chip ${kpcat(kp.category)}`} style={{padding:"1px 4px",fontSize:8.5}}>{kp.category}</span><strong>{kp.label}:</strong>{kp.value.slice(0,50)}{kp.value.length>50?"…":""}</div>))}</div></div>}
          {extracted.evaluationCriteria&&extracted.evaluationCriteria!=="Not specified"&&<div style={{padding:"9px 12px",background:"rgba(139,92,246,.07)",border:"1px solid rgba(139,92,246,.2)",borderRadius:7,fontSize:11.5,color:"#C4B5FD",marginBottom:12}}><strong style={{fontSize:9,letterSpacing:".07em",textTransform:"uppercase",display:"block",marginBottom:3}}>📊 Evaluation Criteria</strong>{extracted.evaluationCriteria}</div>}
          <div className="row rowsb"><button type="button" className="btn btn-del btn-sm" onClick={()=>{setExtracted(null);setFiles([]);}}>↺ Re-upload</button><div className="row" style={{gap:7}}><div style={{fontSize:10.5,color:"var(--txt3)"}}>{Object.values(selBlocks).filter(Boolean).length} fields selected</div><button type="button" className="btn btn-g btn-lg" onClick={apply}>✦ Apply to Form →</button></div></div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   BIDDER INFO PANEL
═══════════════════════════════════════════════ */
function BidderInfoPanel({bidderInfo,onChange}){
  const B=bidderInfo||{};
  const set=k=>e=>onChange({...B,[k]:e.target.value});
  return(
    <div>
      <div className="alert apur" style={{marginBottom:14}}><span>👤</span><div><strong>Bidder / Applicant Profile</strong> — Your organization's information. Populates proposal cover pages, team sections, and official submission headers.</div></div>
      <div className="fgrow">
        <div className="fg"><label className="lbl">Organization / Company Name *</label><input className="inp" value={B.orgName||""} onChange={set("orgName")} placeholder="e.g., Meridian Consulting Ltd."/></div>
        <div className="fg"><label className="lbl">Registration / License No.</label><input className="inp" value={B.regNumber||""} onChange={set("regNumber")} placeholder="e.g., RC-1234567"/></div>
        <div className="fg"><label className="lbl">Legal Status / Entity Type</label><select className="sel inp" value={B.legalStatus||""} onChange={set("legalStatus")}><option value="">Select…</option>{["LLC / Limited Company","Partnership","Sole Proprietor","Non-Profit / NGO","Government Agency","Consortium","Joint Venture","Other"].map(v=><option key={v}>{v}</option>)}</select></div>
        <div className="fg"><label className="lbl">Years in Operation</label><input className="inp" value={B.yearsOp||""} onChange={set("yearsOp")} placeholder="e.g., 12 years"/></div>
        <div className="fg"><label className="lbl">Team Size</label><input className="inp" value={B.teamSize||""} onChange={set("teamSize")} placeholder="e.g., 45 full-time staff"/></div>
        <div className="fg"><label className="lbl">Country of Registration</label><input className="inp" value={B.country||""} onChange={set("country")} placeholder="e.g., United States"/></div>
        <div className="fg fgfull"><label className="lbl">Registered Address</label><input className="inp" value={B.address||""} onChange={set("address")} placeholder="Full legal address"/></div>
        <div className="fg"><label className="lbl">Contact Person *</label><input className="inp" value={B.contactPerson||""} onChange={set("contactPerson")} placeholder="Full name & title"/></div>
        <div className="fg"><label className="lbl">Email</label><input className="inp" type="email" value={B.email||""} onChange={set("email")} placeholder="proposals@yourfirm.com"/></div>
        <div className="fg"><label className="lbl">Phone</label><input className="inp" value={B.phone||""} onChange={set("phone")} placeholder="+1 555 000 0000"/></div>
        <div className="fg"><label className="lbl">Website</label><input className="inp" value={B.website||""} onChange={set("website")} placeholder="https://www.yourfirm.com"/></div>
        <div className="fg"><label className="lbl">Tax / VAT ID</label><input className="inp" value={B.taxId||""} onChange={set("taxId")} placeholder="e.g., 12-3456789"/></div>
        <div className="fg fgfull"><label className="lbl">Certifications & Accreditations</label><textarea className="txa" rows={2} value={B.certifications||""} onChange={set("certifications")} placeholder="ISO 9001:2015, USAID-registered, UN Global Compact signatory…"/></div>
        <div className="fg fgfull"><label className="lbl">Past Performance / Track Record</label><textarea className="txa" rows={3} value={B.pastPerformance||""} onChange={set("pastPerformance")} placeholder="Key projects, clients, and outcomes that demonstrate qualifications for this bid…"/></div>
        <div className="fg fgfull"><label className="lbl">Unique Value Proposition</label><textarea className="txa" rows={2} value={B.valueProposition||""} onChange={set("valueProposition")} placeholder="What sets your organization apart from competitors for this proposal…"/></div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   BUDGET BUILDER
═══════════════════════════════════════════════ */
function BudgetBuilder({budgetRows,onChange,currency,onCurrencyChange}){
  const rows=budgetRows||[];
  const addRow=cat=>{onChange([...rows,{id:uid(),category:cat||BUDGET_CATS[0],description:"",unit:"Each",qty:1,unitCost:0,notes:""}]);};
  const updRow=(id,k,v)=>onChange(rows.map(r=>r.id===id?{...r,[k]:k==="qty"||k==="unitCost"?parseFloat(v)||0:v}:r));
  const delRow=id=>onChange(rows.filter(r=>r.id!==id));
  const bycat={};rows.forEach(r=>{if(!bycat[r.category])bycat[r.category]=[];bycat[r.category].push(r);});
  const grand=rows.reduce((s,r)=>s+(parseFloat(r.qty)||1)*(parseFloat(r.unitCost)||0),0);
  const fileRef=useRef();
  const handleCSV=e=>{
    const file=e.target.files?.[0];if(!file)return;
    Papa.parse(file,{header:true,skipEmptyLines:true,complete:res=>{
      const mapped=res.data.map(row=>({id:uid(),category:row.category||row.Category||BUDGET_CATS[0],description:row.description||row.Description||row.item||"",unit:row.unit||row.Unit||"Each",qty:parseFloat(row.qty||row.Qty||row.quantity||1)||1,unitCost:parseFloat((row.unitCost||row["Unit Cost"]||row.cost||"0").replace(/[,$]/g,""))||0,notes:row.notes||row.Notes||""}));
      onChange([...rows,...mapped]);
    }});
    e.target.value="";
  };
  return(
    <div>
      <div className="row rowsb" style={{marginBottom:12}}>
        <div className="row" style={{gap:7}}>
          <div className="fg" style={{marginBottom:0}}><label className="lbl">Currency</label><select className="sel inp" value={currency||"USD"} onChange={e=>onCurrencyChange(e.target.value)} style={{width:90}}>{CURRENCIES.map(c=><option key={c}>{c}</option>)}</select></div>
          <div style={{fontSize:12.5,fontWeight:700,color:"var(--gold2)",alignSelf:"flex-end",paddingBottom:2}}>Total: {fmtCurrency(grand,currency||"USD")}</div>
        </div>
        <div className="row" style={{gap:5}}>
          <input ref={fileRef} type="file" accept=".csv" style={{display:"none"}} onChange={handleCSV}/>
          <button type="button" className="btn btn-blue btn-sm" onClick={()=>fileRef.current?.click()}>📊 Import CSV</button>
          <select className="sel inp" style={{width:180,fontSize:11.5}} onChange={e=>{if(e.target.value){addRow(e.target.value);e.target.value="";}}}><option value="">+ Add Line Item…</option>{BUDGET_CATS.map(c=><option key={c} value={c}>{c}</option>)}</select>
        </div>
      </div>
      <div style={{overflowX:"auto"}}>
        <table className="btable" style={{minWidth:700}}>
          <thead><tr><th>Category</th><th style={{minWidth:180}}>Description</th><th>Unit</th><th style={{width:60}}>Qty</th><th style={{width:110}}>Unit Cost</th><th style={{width:100}}>Total</th><th style={{minWidth:100}}>Notes</th><th style={{width:30}}></th></tr></thead>
          <tbody>
            {Object.entries(bycat).map(([cat,items])=>(
              <>
                <tr key={`cat-${cat}`} className="cat-row"><td colSpan={5}>{cat}</td><td className="num">{fmtCurrency(items.reduce((s,r)=>s+(r.qty||1)*(r.unitCost||0),0),currency||"USD")}</td><td/><td/></tr>
                {items.map(r=>(
                  <tr key={r.id}>
                    <td><select value={r.category} onChange={e=>updRow(r.id,"category",e.target.value)} style={{fontSize:10.5,width:130}}>{BUDGET_CATS.map(c=><option key={c}>{c}</option>)}</select></td>
                    <td><input value={r.description} onChange={e=>updRow(r.id,"description",e.target.value)} placeholder="Description…"/></td>
                    <td><input value={r.unit} onChange={e=>updRow(r.id,"unit",e.target.value)} style={{width:60}}/></td>
                    <td className="num"><input value={r.qty} onChange={e=>updRow(r.id,"qty",e.target.value)} type="number" min={0} style={{width:50}}/></td>
                    <td className="num"><input value={r.unitCost} onChange={e=>updRow(r.id,"unitCost",e.target.value)} type="number" min={0} style={{width:90}}/></td>
                    <td className="num" style={{color:"var(--gold2)",fontWeight:600}}>{fmtCurrency((r.qty||1)*(r.unitCost||0),currency||"USD")}</td>
                    <td><input value={r.notes||""} onChange={e=>updRow(r.id,"notes",e.target.value)} placeholder="Notes…"/></td>
                    <td><button type="button" className="btn btn-del btn-xs" onClick={()=>delRow(r.id)}>✕</button></td>
                  </tr>
                ))}
              </>
            ))}
            {rows.length===0&&<tr><td colSpan={8} style={{textAlign:"center",padding:"22px",color:"var(--txt3)",fontSize:12}}>No line items yet — add a category or import CSV to get started.</td></tr>}
            {rows.length>0&&<tr className="total-row"><td colSpan={5} style={{textAlign:"right",padding:"8px",fontWeight:800,fontSize:13}}>GRAND TOTAL</td><td className="num" style={{fontWeight:800,fontSize:13}}>{fmtCurrency(grand,currency||"USD")}</td><td colSpan={2}/></tr>}
          </tbody>
        </table>
      </div>
      <div style={{fontSize:10,color:"var(--txt3)",marginTop:8}}>💡 CSV format: category, description, unit, qty, unitCost, notes — Import from Excel by saving as CSV first</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   RBF EDITOR (LogFrame)
═══════════════════════════════════════════════ */
function RBFEditor({rbfRows,onChange}){
  const rows=rbfRows||[];
  const addRow=level=>{onChange([...rows,{id:uid(),level,description:"",indicator:"",baseline:"",target:"",mov:"",assumptions:"",responsible:""}]);};
  const updRow=(id,k,v)=>onChange(rows.map(r=>r.id===id?{...r,[k]:v}:r));
  const delRow=id=>onChange(rows.filter(r=>r.id!==id));
  const moveRow=(i,dir)=>{const n=[...rows];const j=i+dir;if(j<0||j>=n.length)return;[n[i],n[j]]=[n[j],n[i]];onChange(n);};
  const LMAP=Object.fromEntries(RBF_LEVELS.map(l=>[l.id,l]));
  return(
    <div>
      <div className="alert apur" style={{marginBottom:12}}><span>📊</span><div><strong>Results-Based Framework (LogFrame Matrix)</strong> — Links your activities to outputs, outcomes, and goals. Each row traces the results chain with measurable indicators and verification methods.</div></div>
      <div className="row" style={{gap:6,marginBottom:12,flexWrap:"wrap"}}>
        {RBF_LEVELS.map(l=>(
          <button key={l.id} type="button" className="btn btn-o btn-sm" onClick={()=>addRow(l.id)} style={{borderColor:l.color,color:l.color}}>+ {l.label}</button>
        ))}
        <button type="button" className="btn btn-pur btn-sm" onClick={async()=>{
          if(!rows.length)return;
          const sys="You are an M&E specialist. Suggest improvements to the results framework. Return JSON array only.";
          const prompt=`Review this LogFrame and suggest 2-3 additional rows to strengthen it:\n${JSON.stringify(rows.slice(0,5))}\nReturn JSON array: [{"level":"goal|purpose|output|activity","description":"...","indicator":"...","baseline":"","target":"...","mov":"...","assumptions":"...","responsible":""}]`;
          try{const r=await callClaude(sys,prompt);const sug=JSON.parse(r.replace(/```json|```/g,"").trim());onChange([...rows,...sug.map(s=>({...s,id:uid()}))]);
          }catch{}
        }}>🤖 AI Suggest Rows</button>
      </div>
      <div style={{overflowX:"auto"}}>
        <table className="rbf-table" style={{minWidth:900}}>
          <thead><tr><th style={{width:110}}>Level</th><th style={{minWidth:160}}>Description / Narrative</th><th style={{minWidth:130}}>Indicator</th><th style={{width:80}}>Baseline</th><th style={{width:80}}>Target</th><th style={{minWidth:120}}>Means of Verification</th><th style={{minWidth:120}}>Assumptions / Risks</th><th style={{width:90}}>Responsible</th><th style={{width:50}}></th></tr></thead>
          <tbody>
            {rows.map((r,i)=>{const L=LMAP[r.level]||{color:"#9CA3AF",label:r.level,bg:"var(--bg3)"};return(
              <tr key={r.id} className={`rbf-lvl-${r.level}`} style={{background:L.bg}}>
                <td><div style={{display:"flex",alignItems:"center",gap:5,marginBottom:5}}><span style={{fontSize:8.5,fontWeight:700,padding:"2px 6px",borderRadius:4,background:L.color+"22",color:L.color}}>{L.label}</span></div><select value={r.level} onChange={e=>updRow(r.id,"level",e.target.value)} style={{background:"transparent",border:"none",outline:"none",fontFamily:"var(--ff)",fontSize:10.5,color:"var(--txt3)",width:"100%"}}>{RBF_LEVELS.map(l=><option key={l.id} value={l.id}>{l.label}</option>)}</select></td>
                <td><textarea value={r.description} onChange={e=>updRow(r.id,"description",e.target.value)} placeholder="Describe the result…"/></td>
                <td><textarea value={r.indicator} onChange={e=>updRow(r.id,"indicator",e.target.value)} placeholder="SMART indicator…"/></td>
                <td><textarea value={r.baseline} onChange={e=>updRow(r.id,"baseline",e.target.value)} placeholder="Baseline value"/></td>
                <td><textarea value={r.target} onChange={e=>updRow(r.id,"target",e.target.value)} placeholder="Target value"/></td>
                <td><textarea value={r.mov} onChange={e=>updRow(r.id,"mov",e.target.value)} placeholder="Data source, method…"/></td>
                <td><textarea value={r.assumptions} onChange={e=>updRow(r.id,"assumptions",e.target.value)} placeholder="Key assumptions, risks…"/></td>
                <td><textarea value={r.responsible||""} onChange={e=>updRow(r.id,"responsible",e.target.value)} placeholder="Who"/></td>
                <td>
                  <div style={{display:"flex",flexDirection:"column",gap:2}}>
                    <button type="button" className="btn btn-gh btn-xs" onClick={()=>moveRow(i,-1)} disabled={i===0}>↑</button>
                    <button type="button" className="btn btn-gh btn-xs" onClick={()=>moveRow(i,1)} disabled={i===rows.length-1}>↓</button>
                    <button type="button" className="btn btn-del btn-xs" onClick={()=>delRow(r.id)}>✕</button>
                  </div>
                </td>
              </tr>
            );})}
            {rows.length===0&&<tr><td colSpan={9} style={{textAlign:"center",padding:"22px",color:"var(--txt3)",fontSize:12}}>No rows yet — click + Goal, + Output, etc. to build your LogFrame.</td></tr>}
          </tbody>
        </table>
      </div>
      {rows.length>0&&<div style={{marginTop:9,padding:"8px 12px",background:"var(--bg4)",borderRadius:7,fontSize:10.5,color:"var(--txt3)"}}>
        {RBF_LEVELS.map(l=>{const n=rows.filter(r=>r.level===l.id).length;return n>0?<span key={l.id} style={{marginRight:12}}><span style={{color:l.color,fontWeight:700}}>{n}</span> {l.label}{n!==1?"s":""}</span>:null;})}
      </div>}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   SECTION MANAGER
═══════════════════════════════════════════════ */
function SectionManager({customSections,sectionOrder,onChange}){
  const[newLabel,setNewLabel]=useState("");
  const[newIcon,setNewIcon]=useState("📝");
  const allSecs=[...DEFAULT_SECTIONS,...customSections];
  const orderedIds=sectionOrder||allSecs.map(s=>s.id);
  const orderedSecs=orderedIds.map(id=>allSecs.find(s=>s.id===id)).filter(Boolean);
  const move=(id,dir)=>{const i=orderedIds.indexOf(id);const n=[...orderedIds];const j=i+dir;if(j<0||j>=n.length)return;[n[i],n[j]]=[n[j],n[i]];onChange({sectionOrder:n,customSections});};
  const remove=id=>{const nc=customSections.filter(s=>s.id!==id);const no=orderedIds.filter(x=>x!==id);onChange({sectionOrder:no,customSections:nc});};
  const addCustom=()=>{if(!newLabel.trim())return;const id=`custom_${uid()}`;const nc=[...customSections,{id,label:newLabel.trim(),icon:newIcon,removable:true}];const no=[...orderedIds.slice(0,-1),id,orderedIds[orderedIds.length-1]];onChange({sectionOrder:no,customSections:nc});setNewLabel("");};
  const ICONS=["📝","📌","📊","🔍","⚙️","💼","🌐","🏆","🤝","📎","✅","🔑","💡","📢"];
  return(
    <div>
      <div className="alert ai" style={{marginBottom:12}}><span>ℹ️</span><div>Drag handles (⠿) show order. Use ↑↓ to reorder. Default sections <span className="chip cb" style={{fontSize:9}}>locked</span> cannot be removed. Add unlimited custom sections.</div></div>
      <div style={{marginBottom:12}}>
        {orderedSecs.map((s,i)=>(
          <div key={s.id} className="secmgr-item">
            <span className="secmgr-handle">⠿</span>
            <span className="secmgr-icon">{s.icon}</span>
            <span className="secmgr-name">{s.label}</span>
            {s.removable===false&&<span className="chip cb" style={{fontSize:9}}>locked</span>}
            {s.id.startsWith("custom_")&&<span className="chip cg" style={{fontSize:9}}>custom</span>}
            <div className="row" style={{gap:3,marginLeft:"auto"}}>
              <button type="button" className="btn btn-gh btn-xs" onClick={()=>move(s.id,-1)} disabled={i===0}>↑</button>
              <button type="button" className="btn btn-gh btn-xs" onClick={()=>move(s.id,1)} disabled={i===orderedSecs.length-1}>↓</button>
              {s.removable!==false&&<button type="button" className="btn btn-del btn-xs" onClick={()=>remove(s.id)}>✕</button>}
            </div>
          </div>
        ))}
      </div>
      <div className="card" style={{padding:"13px"}}>
        <div style={{fontSize:11.5,fontWeight:700,color:"var(--txt2)",marginBottom:9}}>+ Add Custom Section</div>
        <div className="row" style={{gap:7,flexWrap:"wrap"}}>
          <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>{ICONS.map(ic=><button key={ic} type="button" onClick={()=>setNewIcon(ic)} style={{width:26,height:26,borderRadius:5,border:ic===newIcon?"2px solid var(--gold)":"1px solid var(--bdr)",background:"var(--bg4)",cursor:"pointer",fontSize:13}}>{ic}</button>)}</div>
          <input className="inp" value={newLabel} onChange={e=>setNewLabel(e.target.value)} placeholder="Section name…" style={{flex:1}} onKeyDown={e=>e.key==="Enter"&&addCustom()}/>
          <button type="button" className="btn btn-g btn-sm" onClick={addCustom} disabled={!newLabel.trim()}>Add Section</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   CONTENT EDITOR PANEL
═══════════════════════════════════════════════ */
function ContentPanel({proposal,onUpdate,onGenerate,isGenerating,genStatus,onShowSections}){
  const[curSec,setCurSec]=useState("executive");
  const[viewMode,setViewMode]=useState("edit");
  const[aiLoading,setAiLoading]=useState(false);
  const[aiSugg,setAiSugg]=useState(null);
  const[toast,setToast]=useState("");
  const showToast=(m,t=2200)=>{setToast(m);setTimeout(()=>setToast(""),t);};
  const secs=proposal.sections||{};
  const allSections=[...DEFAULT_SECTIONS,...(proposal.customSections||[])];
  const orderedIds=proposal.sectionOrder||allSections.map(s=>s.id);
  const orderedSecs=orderedIds.map(id=>allSections.find(s=>s.id===id)).filter(Boolean);
  const doAiAction=async act=>{
    setAiLoading(true);setAiSugg(null);
    const secLabel=allSections.find(s=>s.id===curSec)?.label||curSec;
    const sys="You are an expert proposal writer. Apply the requested transformation. Return only the rewritten text.";
    try{const r=await callClaude(sys,`${act.prompt}\n\nSection: "${secLabel}"\n\nText:\n${secs[curSec]||"(empty)"}`);setAiSugg(r);}
    catch{setAiSugg("AI action failed.");}
    setAiLoading(false);
  };
  const progPct=(Object.values(genStatus).filter(g=>g?.status==="done").length/DEFAULT_SECTIONS.length)*100;
  return(
    <div>
      {toast&&<div className="alert as" style={{position:"sticky",top:2,zIndex:10}}><span>✦</span><span>{toast}</span></div>}
      <div className="vtabs">
        <button type="button" className={`vtab${viewMode==="edit"?" on":""}`} onClick={()=>setViewMode("edit")}>✏️ Edit Sections</button>
        <button type="button" className={`vtab${viewMode==="generate"?" on":""}`} onClick={()=>setViewMode("generate")}>🤖 AI Generate</button>
        <button type="button" className={`vtab${viewMode==="manage"?" on":""}`} onClick={()=>setViewMode("manage")}>⚙️ Manage Sections</button>
        <button type="button" className={`vtab${viewMode==="preview"?" on":""}`} onClick={()=>setViewMode("preview")}>👁 Preview</button>
      </div>

      {viewMode==="edit"&&(
        <div>
          <div className="sectabs">
            {orderedSecs.map(s=>(
              <button type="button" key={s.id} className={`sectab${curSec===s.id?" on":""}`} onClick={()=>{setCurSec(s.id);setAiSugg(null);}}>
                {s.icon} {s.label}
              </button>
            ))}
          </div>
          <div className="edwrap">
            <div className="edtbar">
              <span style={{fontSize:9.5,color:"var(--txt3)",fontWeight:700,textTransform:"uppercase",letterSpacing:".06em"}}>Editing:</span>
              <span className="chip cg" style={{fontSize:9.5}}>{allSections.find(s=>s.id===curSec)?.label}</span>
              <div style={{marginLeft:"auto",display:"flex",gap:3}}>
                <button className="btn btn-gh btn-xs" type="button" onClick={()=>{try{navigator.clipboard.writeText(secs[curSec]||"");showToast("Copied!");}catch{}}}>📋</button>
                <button className="btn btn-gh btn-xs" type="button" onClick={()=>{const o=genStatus[curSec]?.content;if(o){onUpdate({sections:{...secs,[curSec]:o}});showToast("Restored original");}}}>↺</button>
              </div>
            </div>
            <div className="edarea"><textarea key={curSec} value={secs[curSec]||""} onChange={e=>onUpdate({sections:{...secs,[curSec]:e.target.value}})} rows={11} placeholder={`Write your ${allSections.find(s=>s.id===curSec)?.label||curSec}…`}/></div>
            <div className="edftr"><span className="wc">{wc(secs[curSec])} words · {(secs[curSec]||"").length} chars</span></div>
          </div>
          <div className="aipanel">
            <div className="aiptitle">🤖 AI Suggestions {aiLoading&&<span className="spin" style={{fontSize:9}}>⟳</span>}</div>
            <div className="aiactions">
              {AI_ACTS.map(a=>(
                <button key={a.id} type="button" className="aiabtn" disabled={aiLoading} onClick={()=>doAiAction(a)}>
                  <span style={{fontSize:11,flexShrink:0}}>{a.icon}</span>
                  <div><div style={{fontWeight:700,fontSize:10.5}}>{a.label}</div><div style={{fontSize:9.5,color:"var(--txt3)",marginTop:1}}>{a.tip}</div></div>
                </button>
              ))}
            </div>
            {aiSugg&&(
              <div className="aisugg">
                <div style={{fontSize:9,fontWeight:700,color:"var(--gold)",letterSpacing:".07em",textTransform:"uppercase",marginBottom:5}}>✦ Suggestion</div>
                <div style={{fontSize:11.5,color:"var(--txt2)",lineHeight:1.6}}>{aiSugg.slice(0,500)}{aiSugg.length>500?"…":""}</div>
                <div className="row" style={{gap:4,marginTop:7}}>
                  <button type="button" className="btn btn-g btn-sm" onClick={()=>{onUpdate({sections:{...secs,[curSec]:aiSugg}});setAiSugg(null);showToast("✓ Applied");}}>✓ Apply</button>
                  <button type="button" className="btn btn-gh btn-sm" onClick={()=>{onUpdate({sections:{...secs,[curSec]:(secs[curSec]||"")+"\n\n"+aiSugg}});setAiSugg(null);}}>+ Append</button>
                  <button type="button" className="btn btn-gh btn-sm" onClick={()=>setAiSugg(null)}>✗ Dismiss</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {viewMode==="generate"&&(
        <div className="card">
          <div className="ctitle">{isGenerating?"🤖 Generating…":"AI Content Generation"}</div>
          <div className="csub">{isGenerating?"Writing all proposal sections with AI…":"Generate all sections at once, or click individual ↻ to regenerate one section."}</div>
          {isGenerating&&<div className="pb"><div className="pbfill" style={{width:`${progPct}%`}}/></div>}
          <div className="row" style={{gap:7,marginBottom:12}}>
            <button type="button" className="btn btn-g btn-lg" disabled={isGenerating||!proposal.formData?.clientName} onClick={onGenerate}>{isGenerating?<><span className="spin">⟳</span> Generating…</>:"✦ Generate All Sections"}</button>
            {!proposal.formData?.clientName&&<span className="chip cr" style={{fontSize:10}}>Fill in RFP/Project info first</span>}
          </div>
          <div className="genlist">
            {DEFAULT_SECTIONS.map(s=>{const g=genStatus[s.id];return(
              <div key={s.id} className={`genitem${g?.status?" "+g.status:""}`}>
                <div className="genic">{g?.status==="running"?<span className="spin pls">⟳</span>:g?.status==="done"?"✓":g?.status==="error"?"✗":"○"}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:12,fontWeight:600,color:"var(--txt)"}}>{s.icon} {s.label}</div>
                  {g?.status==="done"&&<div style={{fontSize:10,color:"var(--txt3)",marginTop:1}}>{(g.content||"").slice(0,70)}…</div>}
                  {g?.status==="error"&&<div style={{fontSize:10,color:"var(--red)",marginTop:1}}>Failed — try regenerating</div>}
                </div>
                {g?.status==="done"&&<span className="chip cgr" style={{fontSize:9}}>Done</span>}
              </div>
            );})}
          </div>
        </div>
      )}

      {viewMode==="manage"&&(
        <div className="card">
          <div className="ctitle">Manage Sections</div>
          <div className="csub">Add custom sections, reorder, or remove optional sections. Changes apply to the document immediately.</div>
          <SectionManager customSections={proposal.customSections||[]} sectionOrder={proposal.sectionOrder||DEFAULT_SECTIONS.map(s=>s.id)} onChange={({sectionOrder,customSections})=>onUpdate({sectionOrder,customSections})}/>
        </div>
      )}

      {viewMode==="preview"&&(
        <div className="prevshell">
          <div className="prevshell-title"><span>Live Preview · {TEMPLATES.find(x=>x.id===proposal.template)?.name||"Template"}</span><span className="chip cg">Compact</span></div>
          <ProposalPreview proposal={proposal} compact={true}/>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   EXPORT PANEL
═══════════════════════════════════════════════ */
function ExportPanel({proposal,company}){
  const[format,setFormat]=useState("html");
  const[mode,setMode]=useState("merged");
  const[exporting,setExporting]=useState(false);
  const[toast,setToast]=useState({msg:"",type:"s"});
  const showToast=(msg,type="s",t=4500)=>{setToast({msg,type});setTimeout(()=>setToast({msg:"",type:"s"}),t);};
  const fn=(proposal.formData?.clientName||"Proposal").replace(/[^a-zA-Z0-9]/g,"-").replace(/-+/g,"-");
  const sectionCount=Object.values(proposal.sections||{}).filter(v=>v&&v.length>20).length;

  const doExport=async()=>{
    setExporting(true);
    try{
      if(mode==="annexes"){
        await exportAnnexes(proposal,format,company);
        showToast("📦 Annexes ZIP downloaded — each section is a separate file.","s");
      } else {
        if(format==="html"){
          const html=buildFullHTML(proposal,proposal.template,{company});
          const ok=doDownload(html,`${fn}_Proposal.html`,"text/html");
          if(ok)showToast("⬇ HTML file downloaded!","s");
          else{openInTab(html);showToast("📂 Opened in new tab (download blocked). Use File → Save Page As.","i",6000);}
        } else if(format==="pdf"){
          const html=buildFullHTML(proposal,proposal.template,{company});
          openInTab(html);
          showToast("📄 Opened in new tab → Press Ctrl+P (Cmd+P on Mac) → choose 'Save as PDF'","i",7000);
        } else if(format==="docx"){
          const doc=buildWordDoc(proposal,{company});
          const ok=doDownload(doc,`${fn}_Proposal.doc`,"application/msword");
          if(ok)showToast("📝 Word document downloaded (.doc) — open in Word or Google Docs and Save As .docx","i",5000);
          else{openInTab(doc);showToast("📝 Opened in browser — copy text into Word to save as .docx","i",6000);}
        }
      }
    }catch(e){showToast(`Export error: ${e.message}`,"e");}
    setExporting(false);
  };

  const copyText=()=>{
    const allSections=[...DEFAULT_SECTIONS,...(proposal.customSections||[])];
    const orderedIds=proposal.sectionOrder||allSections.map(s=>s.id);
    const t=orderedIds.map(id=>{const s=allSections.find(x=>x.id===id);if(!s)return"";const content=(proposal.sections||{})[id]||"";return`${s.label.toUpperCase()}\n${"─".repeat(40)}\n${content}`;}).filter(Boolean).join("\n\n");
    try{navigator.clipboard.writeText(t);showToast("📋 Full proposal text copied to clipboard","s");}
    catch{showToast("Copy blocked by browser — try Ctrl+A inside the text area","e");}
  };

  const FORMATS=[
    {id:"html",icon:"🌐",label:"HTML",desc:"Styled web file. Best for sharing via link or email. Opens in any browser.",color:"rgba(59,130,246,.12)"},
    {id:"pdf",icon:"📄",label:"PDF",desc:"Opens in new tab → Print → Save as PDF. Perfect print quality.",color:"rgba(239,68,68,.12)"},
    {id:"docx",icon:"📝",label:"Word / DOCX",desc:"Word-compatible .doc file. Open in MS Word, Google Docs, or LibreOffice.",color:"rgba(34,197,94,.12)"},
  ];
  const MODES=[
    {id:"merged",icon:"📋",label:"Merged Document",desc:"All sections combined in one file. Standard proposal format for submission."},
    {id:"annexes",icon:"📦",label:"Separate Annexes (ZIP)",desc:"Each section as its own file. Attach individually as proposal annexes."},
  ];

  const grand=(proposal.budgetRows||[]).reduce((s,r)=>s+(parseFloat(r.qty)||1)*(parseFloat(r.unitCost)||0),0);
  const cur=proposal.currency||"USD";

  return(
    <div>
      {toast.msg&&<div className={`alert ${toast.type==="e"?"ae":toast.type==="i"?"ai":"as"}`} style={{marginBottom:12,position:"sticky",top:0,zIndex:10}}><span>{toast.type==="e"?"⚠️":toast.type==="i"?"ℹ️":"✅"}</span><span style={{flex:1}}>{toast.msg}</span></div>}

      {/* Stats summary */}
      <div className="statrow" style={{marginBottom:13}}>
        {[{v:sectionCount,l:"Sections ready"},{v:(proposal.budgetRows||[]).length>0?fmtCurrency(grand,cur):"—",l:"Budget total"},{v:(proposal.rbfRows||[]).length||"—",l:"RBF rows"},{v:(proposal.versions||[]).length,l:"Versions"}].map(s=>(
          <div className="statbox" key={s.l}><div className="statval" style={{fontSize:16}}>{s.v}</div><div className="statlbl">{s.l}</div></div>
        ))}
      </div>

      {sectionCount<3&&<div className="alert aw" style={{marginBottom:13}}><span>⚠️</span><div>Only {sectionCount} section{sectionCount!==1?"s have":" has"} content. Go to <strong>Content → AI Generate</strong> to fill all sections before exporting.</div></div>}

      {/* Live preview */}
      <div className="prevshell" style={{marginBottom:13}}>
        <div className="prevshell-title"><span>Full Document Preview</span><span className="chip cg">{TEMPLATES.find(x=>x.id===proposal.template)?.name||"Template"}</span></div>
        <ProposalPreview proposal={proposal} compact={false}/>
      </div>

      {/* Format */}
      <div className="card">
        <div className="ctitle">1. Choose Format</div>
        <div className="expgrid">
          {FORMATS.map(f=>(
            <div key={f.id} className={`expcard${format===f.id?" on":""}`} onClick={()=>setFormat(f.id)}>
              <div className="expico" style={{background:f.color}}>{f.icon}</div>
              <div className="expname">{f.label} {format===f.id&&<span className="chip cgr" style={{fontSize:8.5}}>✓</span>}</div>
              <div className="expdesc">{f.desc}</div>
            </div>
          ))}
        </div>
        {format==="pdf"&&<div className="alert ai" style={{marginTop:8,marginBottom:0}}><span>💡</span><div>PDF is generated by opening the styled HTML in a new tab. Use your browser's <strong>Print</strong> function (Ctrl+P / Cmd+P) → Destination: <strong>Save as PDF</strong> → disable headers/footers for cleanest output.</div></div>}
      </div>

      {/* Mode */}
      <div className="card">
        <div className="ctitle">2. Choose Output Mode</div>
        <div className="expgrid" style={{gridTemplateColumns:"1fr 1fr"}}>
          {MODES.map(m=>(
            <div key={m.id} className={`expcard${mode===m.id?" on":""}`} onClick={()=>setMode(m.id)}>
              <div className="expico" style={{background:m.id==="merged"?"rgba(212,168,67,.12)":"rgba(139,92,246,.12)"}}>{m.icon}</div>
              <div className="expname">{m.label} {mode===m.id&&<span className="chip cgr" style={{fontSize:8.5}}>✓</span>}</div>
              <div className="expdesc">{m.desc}</div>
            </div>
          ))}
        </div>
        {mode==="annexes"&&<div className="alert apur" style={{marginTop:8,marginBottom:0}}><span>📦</span><div>ZIP contains: {(proposal.sectionOrder||DEFAULT_SECTIONS.map(s=>s.id)).length} section files{(proposal.budgetRows||[]).length>0?" + Budget annex":""}{(proposal.rbfRows||[]).length>0?" + RBF annex":""}. Each is a standalone HTML file.</div></div>}
      </div>

      {/* Export actions */}
      <div className="card" style={{background:"linear-gradient(135deg,rgba(212,168,67,.05),var(--bg2))"}}>
        <div className="ctitle">3. Export</div>
        <div className="row" style={{gap:9,flexWrap:"wrap",marginBottom:9}}>
          <button type="button" className="btn btn-g btn-lg" disabled={exporting} onClick={doExport} style={{minWidth:220}}>
            {exporting?<><span className="spin">⟳</span> Exporting…</>:`${format==="pdf"?"📄":format==="docx"?"📝":"🌐"} Export ${format.toUpperCase()}${mode==="annexes"?" · Annexes ZIP":""}`}
          </button>
          <button type="button" className="btn btn-blue" onClick={copyText}>📋 Copy All Text</button>
        </div>
        <div className="row" style={{gap:7,flexWrap:"wrap"}}>
          <button type="button" className="btn btn-o btn-sm" onClick={()=>window.open(`https://www.canva.com/create/business-proposals/`,"_blank")}>🎨 Open in Canva</button>
          <button type="button" className="btn btn-o btn-sm" onClick={()=>{const fd2=proposal.formData||{};const s=encodeURIComponent(`Business Proposal: ${fd2.projectScope||"Our Services"}`);const b2=encodeURIComponent(`Dear ${fd2.clientName||""} Team,\n\nPlease find attached our proposal.\n\n${((proposal.sections||{}).executive||"").slice(0,300)}\n\nKind regards`);window.open(`mailto:?subject=${s}&body=${b2}`,"_blank");}}>✉ Email Draft</button>
          <button type="button" className="btn btn-o btn-sm" onClick={()=>{const html=buildFullHTML(proposal,proposal.template,{company});openInTab(html);}}>👁 Preview in Tab</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   SETTINGS SCREEN
═══════════════════════════════════════════════ */
function SettingsScreen({config,setConfig}){
  const[local,setLocal]=useState({canvaKey:"",canvaTeamId:"",writingApi:"claude",writingApiKey:"",companyName:"",authorName:"",tagline:"",...config});
  const[saved,setSaved]=useState(false);
  const save=async()=>{setConfig(local);await dbSave("pf_config",local);setSaved(true);setTimeout(()=>setSaved(false),2200);};
  return(
    <div className="content fin">
      <div className="ph"><div className="pheye">Configuration</div><div className="phtitle">Settings</div></div>
      <div className="alert ai"><span>🔒</span><span>Keys stored locally only. Never sent anywhere except their own APIs.</span></div>
      <div className="card">
        <div className="ctitle">Canva Design API</div>
        <div className="fgrow">
          <div className="fg fgfull"><label className="lbl">Canva API Key</label><KeyInput value={local.canvaKey||""} onChange={v=>setLocal(p=>({...p,canvaKey:v}))} placeholder="canva_pat_..."/></div>
          <div className="fg"><label className="lbl">Team / Brand ID</label><input className="inp" value={local.canvaTeamId||""} onChange={e=>setLocal(p=>({...p,canvaTeamId:e.target.value}))} placeholder="team_..."/></div>
        </div>
      </div>
      <div className="card">
        <div className="ctitle">Writing AI Provider</div>
        <div className="apigrid">
          {WRITING_APIS.map(a=>(
            <div key={a.id} className={`apicard${local.writingApi===a.id?" on":""}`} onClick={()=>setLocal(p=>({...p,writingApi:a.id}))}>
              <div style={{width:30,height:30,borderRadius:6,background:"var(--bg4)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,flexShrink:0}}>{a.icon}</div>
              <div><div style={{fontSize:11.5,fontWeight:600,color:"var(--txt)"}}>{a.name}</div><div style={{fontSize:9.5,color:"var(--txt3)"}}>{a.desc}</div></div>
              {local.writingApi===a.id&&<span style={{color:"var(--gold)",marginLeft:"auto",fontSize:12}}>✓</span>}
            </div>
          ))}
        </div>
        <div className="fg"><label className="lbl">{WRITING_APIS.find(a=>a.id===local.writingApi)?.name} API Key</label><KeyInput value={local.writingApiKey||""} onChange={v=>setLocal(p=>({...p,writingApiKey:v}))} placeholder={local.writingApi==="claude"?"sk-ant-... (optional, built-in available)":"API key..."}/></div>
      </div>
      <div className="card">
        <div className="ctitle">Your Organization</div>
        <div className="fgrow">
          <div className="fg"><label className="lbl">Company Name</label><input className="inp" value={local.companyName||""} onChange={e=>setLocal(p=>({...p,companyName:e.target.value}))} placeholder="Acme Consulting LLC"/></div>
          <div className="fg"><label className="lbl">Your Name & Role</label><input className="inp" value={local.authorName||""} onChange={e=>setLocal(p=>({...p,authorName:e.target.value}))} placeholder="Jane Smith · Director"/></div>
          <div className="fg fgfull"><label className="lbl">Value Proposition</label><input className="inp" value={local.tagline||""} onChange={e=>setLocal(p=>({...p,tagline:e.target.value}))} placeholder="We deliver measurable impact through innovative solutions."/></div>
        </div>
      </div>
      <div className="row"><button className="btn btn-g btn-lg" onClick={save}>{saved?"✓ Saved!":"💾 Save Settings"}</button><button className="btn btn-o" onClick={()=>setLocal({...config})}>Reset</button></div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   DASHBOARD
═══════════════════════════════════════════════ */
function DashboardScreen({proposals,onNew,onLoad}){
  return(
    <div className="content fin">
      <div className="ph"><div className="pheye">Overview</div><div className="phtitle">ProposalForge</div><div className="phdesc">AI-powered proposals with version control, budget development, results frameworks, and multi-format export.</div></div>
      <div className="statrow">
        {[{v:proposals.length||"0",l:"Proposals"},{v:"8+",l:"Sections"},{v:"23",l:"Templates"},{v:"3",l:"Export Formats"}].map(s=>(<div className="statbox" key={s.l}><div className="statval">{s.v}</div><div className="statlbl">{s.l}</div></div>))}
      </div>
      <div className="card" style={{borderLeft:"3px solid var(--gold)",background:"linear-gradient(135deg,rgba(212,168,67,.04),var(--bg2))"}}>
        <div className="row rowsb">
          <div><div className="ctitle" style={{marginBottom:3}}>Start a New Proposal</div><div style={{fontSize:11.5,color:"var(--txt3)",maxWidth:420}}>Upload your RFP for AI extraction, or fill details manually. Build budget, results framework, and export in any format.</div></div>
          <button className="btn btn-g btn-lg" onClick={onNew} style={{flexShrink:0}}>✦ New Proposal</button>
        </div>
      </div>
      {proposals.length>0&&<div className="card"><div className="row rowsb" style={{marginBottom:9}}><div className="ctitle" style={{marginBottom:0}}>Recent Proposals</div><span className="chip cg">{proposals.length} saved</span></div>
        <div className="savelist">{proposals.slice(0,6).map(p=>(<div className="saveitem" key={p.id}>
          <div className="saveico">{p.source==="rfp"?"📂":"📄"}</div>
          <div className="saveinfo"><div className="savename">{p.formData?.clientName||"Untitled"} — {(p.formData?.projectScope||"").slice(0,45)}</div><div className="savemeta">{p.formData?.industry} · v{(p.versions||[]).length} versions · {p.savedAt}{p.source==="rfp"?" · 📂 From RFP":""}</div></div>
          <button className="btn btn-g btn-sm" onClick={()=>onLoad(p)}>Open</button>
          <span className={`chip ${p.status==="final"?"cgr":"cg"}`}>{p.status==="final"?"Final":"Draft"}</span>
        </div>))}</div>
      </div>}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   PROPOSALS LIBRARY
═══════════════════════════════════════════════ */
function ProposalsScreen({proposals,onLoad,onDelete}){
  return(
    <div className="content fin">
      <div className="ph"><div className="pheye">Library</div><div className="phtitle">Saved Proposals</div></div>
      {proposals.length===0?<div className="card" style={{textAlign:"center",padding:"44px 20px"}}><div style={{fontSize:38,marginBottom:9}}>📁</div><div style={{fontFamily:"var(--ffd)",fontSize:17,fontWeight:700,marginBottom:4,color:"var(--txt)"}}>No proposals yet</div><div style={{color:"var(--txt3)",fontSize:12}}>Create your first proposal to see it here</div></div>:proposals.map(p=>(
      <div className="card" key={p.id} style={{display:"flex",alignItems:"center",gap:12,padding:"14px 16px",marginBottom:9}}>
        <div style={{width:40,height:40,borderRadius:8,background:"linear-gradient(135deg,var(--gold),var(--gold2))",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,flexShrink:0}}>{p.source==="rfp"?"📂":"📄"}</div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontFamily:"var(--ffd)",fontSize:14,fontWeight:700,color:"var(--txt)"}}>{p.formData?.clientName||"Untitled"}</div>
          <div style={{fontSize:11,color:"var(--txt3)",marginTop:2}}>{(p.formData?.projectScope||"").slice(0,60)}</div>
          <div style={{display:"flex",gap:5,marginTop:4,flexWrap:"wrap"}}>
            <span className="chip cg">{p.formData?.industry||"—"}</span>
            <span className="chip cgy">{p.formData?.budget||"—"}</span>
            <span className="chip cgy">{(p.versions||[]).length} versions</span>
            {p.source==="rfp"&&<span className="chip ct">📂 RFP</span>}
            <span className={`chip ${p.status==="final"?"cgr":"cg"}`}>{p.status==="final"?"Final":"Draft"}</span>
          </div>
        </div>
        <div className="row" style={{gap:5,flexShrink:0}}>
          <button type="button" className="btn btn-g btn-sm" onClick={()=>onLoad(p)}>Open</button>
          <button type="button" className="btn btn-del btn-sm" onClick={()=>onDelete(p.id)}>Delete</button>
        </div>
      </div>))}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   PROPOSAL WORKSPACE (replaces step wizard)
═══════════════════════════════════════════════ */
function ProposalWorkspace({proposal:initProposal,config,onSave,onClose}){
  const[proposal,setProposal]=useState(initProposal||{id:Date.now(),status:"draft",source:"manual",createdAt:new Date().toISOString(),formData:{clientName:"",industry:"",projectScope:"",budget:"",timeline:"",tone:"formal",requirements:""},bidderInfo:{},sections:{},customSections:[],sectionOrder:DEFAULT_SECTIONS.map(s=>s.id),budgetRows:[],rbfRows:[],currency:"USD",template:"c1",versions:[]});
  const[panel,setPanel]=useState("setup");
  const[setupTab,setSetupTab]=useState("rfp"); // rfp | bidder
  const[extractedMeta,setExtractedMeta]=useState(null);
  const[extractedFields,setExtractedFields]=useState({});
  const[isGenerating,setIsGenerating]=useState(false);
  const[genStatus,setGenStatus]=useState({});
  const[tmplCat,setTmplCat]=useState("All");
  const[tmplPreview,setTmplPreview]=useState(null); // template id being previewed
  const[versionOpen,setVersionOpen]=useState(false);
  const[toast,setToast]=useState("");
  const[saving,setSaving]=useState(false);
  const showToast=(m,t=2200)=>{setToast(m);setTimeout(()=>setToast(""),t);};

  const update=useCallback((patch)=>{setProposal(p=>({...p,...patch,updatedAt:new Date().toISOString()}));},[]);

  const saveVersion=useCallback(async(label)=>{
    setProposal(p=>{
      const v=createVersion(p,label||`v${(p.versions||[]).length+1}.0`);
      const versions=[...(p.versions||[]).slice(-14),v];
      const updated={...p,versions,savedAt:new Date().toLocaleDateString()};
      onSave(updated);
      return updated;
    });
    showToast("✓ Version saved");
  },[onSave]);

  const quickSave=useCallback(async()=>{
    setSaving(true);
    setProposal(p=>{const updated={...p,savedAt:new Date().toLocaleDateString()};onSave(updated);return updated;});
    setTimeout(()=>setSaving(false),800);
    showToast("✓ Saved");
  },[onSave]);

  const restoreVersion=useCallback((ver)=>{
    setProposal(p=>({...p,...ver.snapshot,id:p.id,versions:p.versions,status:p.status,source:p.source,createdAt:p.createdAt,restoredFrom:ver.label,updatedAt:new Date().toISOString()}));
    setVersionOpen(false);
    showToast(`↺ Restored to ${ver.label}`);
  },[]);

  const deleteVersion=useCallback((vid)=>{
    setProposal(p=>{
      const versions=vid==="ALL"?[]:(p.versions||[]).filter(v=>v.id!==vid);
      const updated={...p,versions,updatedAt:new Date().toISOString()};
      onSave(updated);return updated;
    });
    showToast(vid==="ALL"?"🗑 All versions cleared":"🗑 Version deleted");
  },[onSave]);

  const doGenerate=useCallback(async()=>{
    setIsGenerating(true);
    setGenStatus({});
    const upd=(id,status,content)=>{setGenStatus(p=>({...p,[id]:{status,content}}));if(content)setProposal(p=>({...p,sections:{...p.sections,[id]:content},updatedAt:new Date().toISOString()}));};
    await generateAll(proposal.formData,proposal.bidderInfo,config?.companyName,upd);
    setIsGenerating(false);
    setPanel("content");
    showToast("✓ All sections generated");
  },[proposal.formData,proposal.bidderInfo,config?.companyName]);

  const applyRFP=(vals,meta)=>{
    update({formData:{...proposal.formData,...vals}});
    setExtractedMeta(meta);
    const ef={};Object.keys(vals).forEach(k=>{if(vals[k])ef[k]=true;});
    setExtractedFields(ef);
    setSetupTab("bidder");
    showToast("✓ RFP data applied — review Bidder Info next");
  };

  const fd=proposal.formData||{};
  const valid=fd.clientName&&fd.industry&&fd.projectScope&&fd.budget&&fd.timeline;
  const filtered=tmplCat==="All"?TEMPLATES:TEMPLATES.filter(t=>t.cat===tmplCat);

  const PANELS=[
    {id:"setup",icon:"📋",label:"Setup",desc:"RFP & Project"},
    {id:"content",icon:"✏️",label:"Content",desc:"Sections & AI"},
    {id:"budget",icon:"💰",label:"Budget",desc:"Line items & costs"},
    {id:"rbf",icon:"📊",label:"Results",desc:"LogFrame matrix"},
    {id:"template",icon:"🎨",label:"Template",desc:"Design"},
    {id:"export",icon:"📤",label:"Export",desc:"PDF, DOCX, HTML"},
  ];

  const versionCount=(proposal.versions||[]).length;

  return(
    <div style={{display:"flex",height:"100vh",overflow:"hidden",position:"fixed",inset:0,zIndex:50,background:"var(--bg)"}}>
      {/* Sidebar */}
      <div style={{width:238,minWidth:238,background:"var(--bg2)",borderRight:"1px solid var(--bdr)",display:"flex",flexDirection:"column",height:"100vh",overflow:"hidden"}}>
        <div style={{padding:"14px 13px 10px",borderBottom:"1px solid var(--bdr)"}}>
          <div className="row rowsb">
            <div style={{fontFamily:"var(--ffd)",fontSize:14,fontWeight:700,color:"var(--txt)"}}>✦ ProposalForge</div>
            <button type="button" className="btn btn-gh btn-xs" onClick={onClose} title="Back to dashboard">✕</button>
          </div>
          <div style={{fontSize:10,color:"var(--txt3)",marginTop:4,lineHeight:1.4}}>{fd.clientName||"New Proposal"} {proposal.restoredFrom&&<span className="chip ca" style={{fontSize:8.5}}>↺ {proposal.restoredFrom}</span>}</div>
        </div>
        <div style={{flex:1,padding:"8px 7px",overflowY:"auto"}}>
          <div className="nsec">Proposal Sections</div>
          {PANELS.map(p=>(
            <button key={p.id} type="button" className={`nbtn${panel===p.id?" active":""}`} onClick={()=>setPanel(p.id)}>
              <span className="nico">{p.icon}</span>
              <div style={{flex:1}}><div>{p.label}</div><div style={{fontSize:9.5,color:"var(--txt3)",fontWeight:400,lineHeight:1.2}}>{p.desc}</div></div>
              {p.id==="budget"&&(proposal.budgetRows||[]).length>0&&<span className="nbadge">{(proposal.budgetRows||[]).length}</span>}
              {p.id==="rbf"&&(proposal.rbfRows||[]).length>0&&<span className="nbadge">{(proposal.rbfRows||[]).length}</span>}
            </button>
          ))}
          <div className="nsec" style={{marginTop:12}}>Proposal</div>
          <button type="button" className="nbtn" onClick={()=>setVersionOpen(true)}>
            <span className="nico">🕐</span>Version History
            {versionCount>0&&<span className="nbadge">{versionCount}</span>}
          </button>
          <div style={{padding:"9px 9px",background:"var(--bg3)",borderRadius:7,margin:"7px 1px",fontSize:10.5}}>
            <div style={{fontWeight:700,color:"var(--txt2)",marginBottom:4}}>Status</div>
            <div className="row" style={{gap:5,flexWrap:"wrap"}}>
              {["draft","final"].map(s=><button key={s} type="button" className={`btn btn-sm${proposal.status===s?" btn-ok":" btn-o"}`} onClick={()=>update({status:s})}>{s==="final"?"✓ Final":"📝 Draft"}</button>)}
            </div>
          </div>
        </div>
        <div style={{padding:"9px 7px",borderTop:"1px solid var(--bdr)",display:"flex",flexDirection:"column",gap:4}}>
          <button type="button" className="btn btn-g" style={{width:"100%"}} onClick={()=>saveVersion()}>💾 Save Version</button>
          <button type="button" className="btn btn-o btn-sm" style={{width:"100%"}} onClick={quickSave}>{saving?"✓ Saved!":"Quick Save"}</button>
        </div>
      </div>

      {/* Main */}
      <div style={{flex:1,display:"flex",flexDirection:"column",minWidth:0}}>
        {/* Topbar */}
        <div style={{height:50,background:"var(--bg2)",borderBottom:"1px solid var(--bdr)",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 20px",flexShrink:0,gap:10}}>
          <div className="row" style={{gap:8,flex:1,minWidth:0}}>
            <div style={{fontSize:13,fontWeight:600,color:"var(--txt2)",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
              {PANELS.find(p=>p.id===panel)?.icon} {PANELS.find(p=>p.id===panel)?.label}
              {fd.clientName&&<span style={{color:"var(--txt3)",fontWeight:400}}> — {fd.clientName}</span>}
            </div>
            {proposal.updatedAt&&<span style={{fontSize:10,color:"var(--txt3)"}}>Saved {new Date(proposal.updatedAt).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}</span>}
          </div>
          <div className="row" style={{gap:6,flexShrink:0}}>
            <span className={`chip ${proposal.status==="final"?"cgr":"ca"}`}>{proposal.status==="final"?"Final":"Draft"}</span>
            {versionCount>0&&<span className="chip cb">{versionCount} ver.</span>}
            <button type="button" className="btn btn-o btn-sm" onClick={()=>setVersionOpen(true)}>🕐 Versions</button>
            <button type="button" className="btn btn-g btn-sm" onClick={()=>saveVersion()}>💾 Save</button>
          </div>
        </div>

        {/* Toast */}
        {toast&&<div className="alert as" style={{position:"absolute",top:58,left:"50%",transform:"translateX(-50%)",zIndex:40,minWidth:280,textAlign:"center"}}><span>✦</span><span>{toast}</span></div>}

        {/* Content */}
        <div style={{flex:1,overflowY:"auto",padding:"20px"}}>
          <div style={{maxWidth:940,width:"100%"}}>

            {/* SETUP PANEL */}
            {panel==="setup"&&(
              <div className="fin">
                <div className="ph"><div className="pheye">Step 1</div><div className="phtitle">Project Setup</div><div className="phdesc">Upload your RFP for AI extraction, or enter details manually. Bidder profile fills proposal headers and team sections.</div></div>
                <div className="card">
                  <div className="modetabs" style={{gridTemplateColumns:"1fr 1fr"}}>
                    <button type="button" className={`modetab${setupTab==="rfp"?" on":""}`} onClick={()=>setSetupTab("rfp")}>
                      <span>📂</span> RFP / Project Info {extractedMeta&&<span className="chip ct" style={{fontSize:8.5}}>✓ Extracted</span>}
                    </button>
                    <button type="button" className={`modetab${setupTab==="bidder"?" on":""}`} onClick={()=>setSetupTab("bidder")}>
                      <span>👤</span> Bidder Profile {(proposal.bidderInfo?.orgName)&&<span className="chip cgr" style={{fontSize:8.5}}>✓</span>}
                    </button>
                  </div>

                  {setupTab==="rfp"&&(
                    <div>
                      <div className="vtabs">
                        <button type="button" className="vtab on">📂 Upload Documents</button>
                        <button type="button" className="vtab" onClick={()=>{/* handled inline */}}>✏️ Manual Entry</button>
                      </div>
                      {/* Always show manual form, with upload above */}
                      <RFPUpload onApply={applyRFP}/>
                      <div className="divider"/>
                      <div style={{fontSize:11,fontWeight:700,color:"var(--txt2)",marginBottom:10,textTransform:"uppercase",letterSpacing:".07em"}}>✏️ Project Details Form{Object.keys(extractedFields).length>0&&<span className="src-badge" style={{marginLeft:7}}>Pre-filled from RFP</span>}</div>
                      {extractedMeta&&<div className="alert as" style={{marginBottom:12}}><span>🤖</span><div>Fields marked <span className="src-badge">AI</span> were extracted from your document. Review and edit as needed.</div></div>}
                      <div className="fgrow">
                        <div className="fg"><label className="lbl">Client / Organization *{extractedFields.clientName&&<span className="src-badge">AI</span>}</label><input className={`inp${extractedFields.clientName?" extracted":""}`} value={fd.clientName||""} onChange={e=>update({formData:{...fd,clientName:e.target.value}})} placeholder="e.g., Meridian Healthcare Group"/></div>
                        <div className="fg"><label className="lbl">Industry *{extractedFields.industry&&<span className="src-badge">AI</span>}</label><select className={`sel inp${extractedFields.industry?" extracted":""}`} value={fd.industry||""} onChange={e=>update({formData:{...fd,industry:e.target.value}})}><option value="">Select…</option>{INDUSTRY_OPTIONS.map(i=><option key={i}>{i}</option>)}</select></div>
                        <div className="fg fgfull"><label className="lbl">Project Scope *{extractedFields.projectScope&&<span className="src-badge">AI</span>}</label><textarea className={`txa${extractedFields.projectScope?" extracted":""}`} rows={3} value={fd.projectScope||""} onChange={e=>update({formData:{...fd,projectScope:e.target.value}})} placeholder="Describe what you are proposing: goals, deliverables, success criteria."/></div>
                        <div className="fg"><label className="lbl">Budget *{extractedFields.budget&&<span className="src-badge">AI</span>}</label><select className={`sel inp${extractedFields.budget?" extracted":""}`} value={fd.budget||""} onChange={e=>update({formData:{...fd,budget:e.target.value}})}><option value="">Select…</option>{["Under $5,000","$5,000–$15,000","$15,000–$50,000","$50,000–$100,000","$100,000–$250,000","$250,000–$500,000","$500,000+","To be discussed","TBD"].map(b=><option key={b}>{b}</option>)}</select></div>
                        <div className="fg"><label className="lbl">Timeline *{extractedFields.timeline&&<span className="src-badge">AI</span>}</label><select className={`sel inp${extractedFields.timeline?" extracted":""}`} value={fd.timeline||""} onChange={e=>update({formData:{...fd,timeline:e.target.value}})}><option value="">Select…</option>{["2 weeks","1 month","6 weeks","2 months","3 months","6 months","9 months","12 months","18+ months","Ongoing retainer"].map(t=><option key={t}>{t}</option>)}</select></div>
                        <div className="fg"><label className="lbl">Tone</label><select className="sel inp" value={fd.tone||"formal"} onChange={e=>update({formData:{...fd,tone:e.target.value}})}><option value="formal">Formal & Authoritative</option><option value="professional">Professional & Warm</option><option value="conversational">Conversational</option></select></div>
                        <div className="fg fgfull"><label className="lbl">Notes & Requirements{extractedFields.requirements&&<span className="src-badge">AI</span>}</label><textarea className={`txa${extractedFields.requirements?" extracted":""}`} rows={3} value={fd.requirements||""} onChange={e=>update({formData:{...fd,requirements:e.target.value}})} placeholder="Pain points, compliance needs, technical specs, evaluation criteria…"/></div>
                      </div>
                      <div className="row" style={{justifyContent:"flex-end",gap:7}}>
                        <button type="button" className="btn btn-o" onClick={()=>setSetupTab("bidder")}>Bidder Info →</button>
                        <button type="button" className="btn btn-g btn-lg" disabled={!valid||isGenerating} onClick={doGenerate}>{isGenerating?<><span className="spin">⟳</span> Generating…</>:"✦ Generate All Sections →"}</button>
                      </div>
                    </div>
                  )}

                  {setupTab==="bidder"&&(
                    <div>
                      <BidderInfoPanel bidderInfo={proposal.bidderInfo||{}} onChange={b=>update({bidderInfo:b})}/>
                      <div className="row" style={{justifyContent:"flex-end",gap:7,marginTop:12}}>
                        <button type="button" className="btn btn-o" onClick={()=>setSetupTab("rfp")}>← Project Info</button>
                        <button type="button" className="btn btn-g btn-lg" disabled={!valid||isGenerating} onClick={doGenerate}>{isGenerating?<><span className="spin">⟳</span> Generating…</>:"✦ Generate All Sections →"}</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* CONTENT PANEL */}
            {panel==="content"&&(
              <div className="fin">
                <div className="ph"><div className="pheye">Step 2</div><div className="phtitle">Content</div></div>
                <ContentPanel proposal={proposal} onUpdate={update} onGenerate={doGenerate} isGenerating={isGenerating} genStatus={genStatus}/>
              </div>
            )}

            {/* BUDGET PANEL */}
            {panel==="budget"&&(
              <div className="fin">
                <div className="ph"><div className="pheye">Step 3</div><div className="phtitle">Budget Development</div><div className="phdesc">Build a detailed budget with line items by category. Import from CSV/Excel, or enter manually. Auto-calculates totals.</div></div>
                <div className="card">
                  <BudgetBuilder budgetRows={proposal.budgetRows||[]} onChange={rows=>update({budgetRows:rows})} currency={proposal.currency||"USD"} onCurrencyChange={c=>update({currency:c})}/>
                </div>
              </div>
            )}

            {/* RBF PANEL */}
            {panel==="rbf"&&(
              <div className="fin">
                <div className="ph"><div className="pheye">Step 4</div><div className="phtitle">Results-Based Framework</div><div className="phdesc">Define your results chain from activities to impact. Each row links deliverables to measurable indicators with verification methods.</div></div>
                <div className="card">
                  <RBFEditor rbfRows={proposal.rbfRows||[]} onChange={rows=>update({rbfRows:rows})}/>
                </div>
              </div>
            )}

            {/* TEMPLATE PANEL */}
            {panel==="template"&&(
              <div className="fin">
                <div className="ph"><div className="pheye">Step 5</div><div className="phtitle">Design Template</div><div className="phdesc">Select a template. Click <strong>Preview</strong> on any card to see a live render with your proposal content.</div></div>
                <div className="card">
                  <div className="tmplfilters">{TMPL_CATS.map(cat=>(<button key={cat} type="button" className={`tmplfilter${tmplCat===cat?" on":""}`} onClick={()=>setTmplCat(cat)}>{cat}</button>))}</div>
                  <div style={{fontSize:10.5,color:"var(--txt3)",marginBottom:9}}>{filtered.length} templates · Click a card to select · Click Preview to see live render</div>
                  <div className="tmplgrid">
                    {filtered.map(tp=>(
                      <div key={tp.id} className={`tmplcard${proposal.template===tp.id?" on":""}`} onClick={()=>update({template:tp.id})}>
                        <div style={{position:"relative"}}>
                          <TmplPreview t={tp}/>
                          {proposal.template===tp.id&&<div className="tmplchk">✓</div>}
                          {/* Hover overlay with two actions */}
                          <div className="tmplover" style={{flexDirection:"column",gap:5}}>
                            <button type="button" className="btn btn-g btn-sm" onClick={e=>{e.stopPropagation();update({template:tp.id});}}>✓ Select</button>
                            <button type="button" className="btn btn-o btn-sm" style={{background:"rgba(0,0,0,.55)",border:"1px solid rgba(255,255,255,.25)",color:"#fff"}} onClick={e=>{e.stopPropagation();setTmplPreview(tp.id);}}>👁 Preview</button>
                          </div>
                        </div>
                        <div className="tmplmeta">
                          <div className="tmplname">{tp.name}</div>
                          <div className="tmplcat">{tp.cat} · {(tp.feats||[]).join(" · ")}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {proposal.template&&(
                    <div style={{marginTop:10,padding:"10px 13px",background:"var(--bg4)",borderRadius:7,display:"flex",alignItems:"center",gap:9}}>
                      <TmplPreview t={TEMPLATES.find(x=>x.id===proposal.template)||TEMPLATES[0]}/>
                      <div style={{flex:1}}>
                        <div style={{fontSize:12,fontWeight:700,color:"var(--txt)"}}>{TEMPLATES.find(x=>x.id===proposal.template)?.name}</div>
                        <div style={{fontSize:10.5,color:"var(--txt3)"}}>Selected template · {TEMPLATES.find(x=>x.id===proposal.template)?.cat}</div>
                      </div>
                      <button type="button" className="btn btn-o btn-sm" onClick={()=>setTmplPreview(proposal.template)}>👁 Full Preview</button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* EXPORT PANEL */}
            {panel==="export"&&(
              <div className="fin">
                <div className="ph"><div className="pheye">Step 6</div><div className="phtitle">Export</div></div>
                <ExportPanel proposal={proposal} company={config?.companyName||proposal.bidderInfo?.orgName||""}/>
              </div>
            )}

          </div>
        </div>
      </div>

      <VersionPanel open={versionOpen} onClose={()=>setVersionOpen(false)} versions={proposal.versions||[]} onRestore={restoreVersion} onDelete={deleteVersion} onSave={saveVersion} proposalTitle={fd.clientName||"Untitled"} currentSections={proposal.sections}/>
      {tmplPreview&&<TemplatePreviewModal template={tmplPreview} proposal={proposal} onSelect={id=>update({template:id})} onClose={()=>setTmplPreview(null)}/>}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════════ */
export default function App(){
  const[nav,setNav]=useState("dashboard");
  const[proposals,setProposals]=useState([]);
  const[config,setConfig]=useState({canvaKey:"",canvaTeamId:"",writingApi:"claude",writingApiKey:"",companyName:"",authorName:"",tagline:""});
  const[activeProposal,setActiveProposal]=useState(null);

  useEffect(()=>{(async()=>{const s=await dbLoad("pf_proposals");const c=await dbLoad("pf_config");if(s)setProposals(s);if(c)setConfig(x=>({...x,...c}));})();},[]);

  const saveProposal=useCallback(p=>{setProposals(prev=>{const idx=prev.findIndex(x=>x.id===p.id);const next=idx>=0?prev.map((x,i)=>i===idx?p:x):[p,...prev];dbSave("pf_proposals",next);return next;});},[]);
  const deleteProposal=id=>{setProposals(prev=>{const next=prev.filter(p=>p.id!==id);dbSave("pf_proposals",next);return next;});};
  const openProposal=p=>{setActiveProposal(p);};
  const newProposal=()=>{setActiveProposal(null);setTimeout(()=>setActiveProposal({id:Date.now(),status:"draft",source:"manual",createdAt:new Date().toISOString(),formData:{clientName:"",industry:"",projectScope:"",budget:"",timeline:"",tone:"formal",requirements:""},bidderInfo:{},sections:{},customSections:[],sectionOrder:DEFAULT_SECTIONS.map(s=>s.id),budgetRows:[],rbfRows:[],currency:"USD",template:"c1",versions:[]}),50);};

  const apiName=WRITING_APIS.find(a=>a.id===(config.writingApi||"claude"))?.name||"Claude";

  if(activeProposal){
    return(<><style>{CSS}</style><ProposalWorkspace proposal={activeProposal} config={config} onSave={saveProposal} onClose={()=>setActiveProposal(null)}/><SpeedInsights /></>);
  }

  return(
    <>
      <style>{CSS}</style>
      <div className="app">
        <div className="sidebar">
          <div className="slogo"><div className="slogorow"><div className="sico">✦</div><div><div className="sname">ProposalForge</div><div className="ssub">Business Proposal Builder</div></div></div></div>
          <div className="snav">
            <div className="nsec">Navigation</div>
            {[{id:"dashboard",icon:"🏠",label:"Dashboard"},{id:"proposals",icon:"📁",label:"Proposals",badge:proposals.length||null},{id:"settings",icon:"⚙️",label:"Settings"}].map(item=>(
              <button key={item.id} type="button" className={`nbtn${nav===item.id?" active":""}`} onClick={()=>setNav(item.id)}>
                <span className="nico">{item.icon}</span>{item.label}
                {item.badge&&<span className="nbadge">{item.badge}</span>}
              </button>
            ))}
            <button type="button" className="nbtn" style={{marginTop:8,background:"var(--gdim)",borderColor:"rgba(212,168,67,.22)",color:"var(--gold2)"}} onClick={newProposal}>
              <span className="nico">✦</span>New Proposal
            </button>
          </div>
          <div className="sfooter">
            <div className="apistat"><div className={`dot${config.canvaKey?.length>3?" on":""}`}/><span>{config.canvaKey?.length>3?"Canva connected":"No Canva key"}</span></div>
            <div className="apistat"><div className="dot on"/><span>{apiName} · Active</span></div>
          </div>
        </div>
        <div className="main">
          <div className="topbar">
            <div style={{fontSize:13,fontWeight:600,color:"var(--txt2)"}}>{nav==="dashboard"?"Dashboard":nav==="proposals"?"Proposals":"Settings"}</div>
            <div className="row"><span className="chip cg" style={{fontSize:9.5}}>RFP Extract · Budget · RBF · v-control</span><button type="button" className="btn btn-g btn-sm" onClick={newProposal}>✦ New Proposal</button></div>
          </div>
          <div className="scroll">
            {nav==="dashboard"&&<DashboardScreen proposals={proposals} onNew={newProposal} onLoad={openProposal}/>}
            {nav==="proposals"&&<ProposalsScreen proposals={proposals} onLoad={openProposal} onDelete={deleteProposal}/>}
            {nav==="settings"&&<SettingsScreen config={config} setConfig={setConfig}/>}
          </div>
        </div>
      </div>
    <SpeedInsights /></>
  );
}
