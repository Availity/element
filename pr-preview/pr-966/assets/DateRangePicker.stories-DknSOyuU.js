import{j as a,r as s,d,i as ke}from"./iframe-DyHeT_5q.js";import{B as h,S as X,G as ee}from"./index-qewlvbN7.js";import{P as Ce}from"./index-DhrVei1g.js";import{P as Pe}from"./Tooltip-Dc26Ns7d.js";import{D as ne}from"./Datepicker-CRH2fR0n.js";import{k as je,T as re,f as se,N as Me}from"./index-BWblzynr.js";import{T as le}from"./index-CevLvXbS.js";import{D as Ye}from"./index-9MwuED53.js";import{Y as oe,a as de,P as ie}from"./DatePicker-DVfvlEDi.js";import{B as ue}from"./index-Dt-aR_ii.js";import{F as ve}from"./Fade-D0cDXVDS.js";import{C as Ee}from"./ClickAwayListener-DlV0JyFK.js";import"./preload-helper-PPVm8Dsz.js";import"./Box-CnuGyfXC.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./generateUtilityClass-BtcU_pBl.js";import"./Grid-DbuDv3C7.js";import"./useTheme-D1vd7knm.js";import"./isMuiElement-D982bV0K.js";import"./styled-BJ75IswZ.js";import"./styled-Cet-vI6o.js";import"./Stack-Dc_V6M9Q.js";import"./Container-xwG6gPBp.js";import"./Paper-B-fczD7D.js";import"./memoTheme-Dnt2HRvC.js";import"./useSlot-B6gUFe8V.js";import"./mergeSlotProps-C-PbtIAS.js";import"./useForkRef-BMjc2BkJ.js";import"./useTimeout-IiCYoRGw.js";import"./useControlled-C4mubeow.js";import"./useEventCallback-BjsNc7TO.js";import"./getReactElementRef-Ccp5kOJx.js";import"./Portal-CdmX6u-j.js";import"./utils-DwlMNNjj.js";import"./TransitionGroupContext-CHrxNh6U.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-CII2xttG.js";import"./isFocusVisible-B8k4qzLc.js";import"./PickersTextField-BZAGdOYB.js";import"./index-i1A7idDC.js";import"./index-MVgG_W0q.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-B_RC2Gt8.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-CIDeM0OO.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-IfXORtmh.js";import"./SelectFocusSourceContext-BCIq02yE.js";import"./Popover-CERp8-iM.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-CMKSVCFD.js";import"./debounce-Be36O1Ab.js";import"./Modal-D4uXPdH7.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-CcTKlqVD.js";import"./List-Qte_xbU5.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-C12TXkzE.js";import"./SvgIcon-DTdM0dj6.js";import"./OutlinedInput-DodLaQ8M.js";import"./FormHelperText-CKWJ9eqL.js";import"./FormControlLabel-C9kxjcYu.js";import"./Typography-oKlEE0mt.js";import"./Switch-CfJM33eX.js";import"./SwitchBase-aRufeXd9.js";import"./ButtonBase-bTp5jAxp.js";import"./Radio-BnB-UaTZ.js";import"./RadioGroup-hHocvOI4.js";import"./FormGroup-DdjuaLRJ.js";import"./Divider-DsHb_Z5k.js";import"./dividerClasses-qU9lkgJy.js";import"./useMobilePicker-DJGQl2OX.js";import"./index-CgR6fCLO.js";import"./TextField-C08lmrfp.js";import"./FormControl-Cm_vHcsi.js";import"./InputAdornment-DbECzGT8.js";import"./IconButton-CMXTykzE.js";import"./CircularProgress-Do18LOcg.js";import"./Dialog-BRi0u6DX.js";import"./DialogContext-DuYkRHe2.js";import"./DialogContent-aj_C77vf.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./Button-dzKcbPLY.js";import"./DialogActions-Cr2x0NQW.js";import"./ListItem-CVWK3gRt.js";import"./Chip-Du8rc65U.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";var Re=({children:t,...e})=>a.jsx(Pe,{...e,children:t});const we=t=>{const{day:e,startDate:r,endDate:o,selected:i,outsideCurrentMonth:c,...g}=t;if(c)return a.jsx(ie,{...g,day:e,outsideCurrentMonth:c,selected:!1});const b=r!=null&&e.isSame(r,"day"),p=o!=null&&e.isSame(o,"day"),x=r!=null&&o!=null&&(e.isAfter(r,"day")||e.isSame(r,"day"))&&(e.isBefore(o,"day")||e.isSame(o,"day")),m=x&&!b&&!p,f=e.day(),D=f===0,S=f===6,O="action.selected",C="primary.main",y="50%",T=()=>{if(b&&p)return y;if(b)return`${y} 0 0 ${y}`;if(p)return`0 ${y} ${y} 0`;if(m){const E=D?y:"0",R=S?y:"0";return`${E} ${R} ${R} ${E}`}return"0"};return a.jsx(h,{sx:{position:"relative",...x&&{backgroundColor:O,borderRadius:T()}},children:a.jsx(ie,{...g,day:e,outsideCurrentMonth:!1,selected:b||p,sx:{...b||p?{"&.Mui-selected":{backgroundColor:C,color:"primary.contrastText","&:hover":{backgroundColor:"primary.dark"},"&:focus":{backgroundColor:C}}}:{}}})})},ce=()=>null,te=({startDate:t,endDate:e,onStartDateChange:r,onEndDateChange:o,minDate:i,maxDate:c,disableFuture:g=!1,disablePast:b=!1,activeField:p,onActiveFieldChange:x})=>{const[m,f]=s.useState(()=>p==="end"&&e?e.subtract(1,"month").startOf("month"):t?t.startOf("month"):d().startOf("month")),[D,S]=s.useState(()=>p==="end"&&e?e.startOf("month"):t?t.add(1,"month").startOf("month"):d().add(1,"month").startOf("month")),[O,C]=s.useState("none"),y=s.useRef(p);s.useEffect(()=>{if(y.current!==p){if(y.current=p,p==="end"&&e){const n=e.startOf("month");!n.isSame(m,"month")&&!n.isSame(D,"month")&&(S(n),f(n.subtract(1,"month")))}else if(p==="start"&&t){const n=t.startOf("month");!n.isSame(m,"month")&&!n.isSame(D,"month")&&(f(n),S(n.add(1,"month")))}}},[p,t,e,m,D]);const T=s.useCallback(()=>{f(n=>n.subtract(1,"month")),S(n=>n.subtract(1,"month"))},[]),E=s.useCallback(()=>{f(n=>n.add(1,"month")),S(n=>n.add(1,"month"))},[]),R=s.useCallback(()=>{C(n=>n==="left"?"none":"left")},[]),V=s.useCallback(()=>{C(n=>n==="right"?"none":"right")},[]),Z=s.useCallback(n=>{f(F=>{const u=F.year(n.year()).startOf("month");return S(u.add(1,"month")),u}),C("none")},[]),Q=s.useCallback(n=>{S(F=>{const u=F.year(n.year()).startOf("month");return f(u.subtract(1,"month")),u}),C("none")},[]),q=s.useCallback(n=>{n&&(p==="start"?(r(n),e&&n.isAfter(e,"day")&&o(null),x("end")):t&&n.isBefore(t,"day")?(r(n),o(null),x("end")):o(n))},[p,t,e,r,o,x]),_={width:"310px","& .MuiDayCalendar-header":{paddingBottom:"12px"}},H={width:"310px"},P=s.useCallback(n=>a.jsx(we,{...n,startDate:t,endDate:e}),[t,e]),J=O==="left",j=O==="right",K={display:"inline-flex",alignItems:"center",gap:.5,border:"none",background:"none",cursor:"pointer",borderRadius:1,px:.5,py:.25};return a.jsxs(h,{children:[a.jsxs(X,{direction:"row",alignItems:"center",sx:{pt:2,px:1},children:[a.jsx(h,{component:"button",onClick:T,"aria-label":"Previous month",sx:{display:"inline-flex",alignItems:"center",border:"none",background:"none",cursor:"pointer",p:.5},children:a.jsx(je,{sx:{color:"secondary.main",width:16,height:16}})}),a.jsx(h,{sx:{flex:1,display:"flex",justifyContent:"center"},children:a.jsxs(h,{component:"button",onClick:R,"aria-label":`${m.format("MMMM YYYY")}, click to select year`,sx:K,children:[a.jsx(le,{variant:"subtitle1",component:"span",sx:{fontWeight:400,fontFamily:"Arial, sans-serif",fontSize:"16px",color:"#000000DE"},children:m.format("MMMM YYYY")}),J?a.jsx(re,{fontSize:"xsmall"}):a.jsx(se,{fontSize:"xsmall"})]})}),a.jsx(h,{sx:{flex:1,display:"flex",justifyContent:"center"},children:a.jsxs(h,{component:"button",onClick:V,"aria-label":`${D.format("MMMM YYYY")}, click to select year`,sx:K,children:[a.jsx(le,{variant:"subtitle1",component:"span",sx:{fontWeight:400,fontFamily:"Arial, sans-serif",fontSize:"16px",color:"#000000DE"},children:D.format("MMMM YYYY")}),j?a.jsx(re,{fontSize:"xsmall"}):a.jsx(se,{fontSize:"xsmall"})]})}),a.jsx(h,{component:"button",onClick:E,"aria-label":"Next month",sx:{display:"inline-flex",alignItems:"center",border:"none",background:"none",cursor:"pointer",p:.5},children:a.jsx(Me,{sx:{color:"secondary.main",width:16,height:16}})})]}),a.jsxs(X,{direction:"row",spacing:1,sx:{px:1,pb:2},children:[J?a.jsx(oe,{value:m,onChange:Z,minDate:i,maxDate:c,disableFuture:g,disablePast:b,sx:H}):a.jsx(de,{value:null,onChange:q,referenceDate:m,onMonthChange:n=>{f(n),S(n.add(1,"month"))},minDate:i,maxDate:c,disableFuture:g,disablePast:b,slots:{day:P,calendarHeader:ce},sx:_,dayOfWeekFormatter:n=>n.format("dd"),views:["day"]},m.format("YYYY-MM")),a.jsx(Ye,{orientation:"vertical",flexItem:!0}),j?a.jsx(oe,{value:D,onChange:Q,minDate:i,maxDate:c,disableFuture:g,disablePast:b,sx:H}):a.jsx(de,{value:null,onChange:q,referenceDate:D,onMonthChange:n=>{S(n),f(n.subtract(1,"month"))},minDate:i,maxDate:c,disableFuture:g,disablePast:b,slots:{day:P,calendarHeader:ce},sx:_,dayOfWeekFormatter:n=>n.format("dd"),views:["day"]},D.format("YYYY-MM"))]})]})};try{te.displayName="DualCalendar",te.__docgenInfo={description:"",displayName:"DualCalendar",props:{startDate:{defaultValue:null,description:"The current start date.",name:"startDate",required:!0,type:{name:"Dayjs | null"}},endDate:{defaultValue:null,description:"The current end date.",name:"endDate",required:!0,type:{name:"Dayjs | null"}},onStartDateChange:{defaultValue:null,description:"Callback fired when the start date changes.",name:"onStartDateChange",required:!0,type:{name:"(date: Dayjs | null) => void"}},onEndDateChange:{defaultValue:null,description:"Callback fired when the end date changes.",name:"onEndDateChange",required:!0,type:{name:"(date: Dayjs | null) => void"}},minDate:{defaultValue:null,description:"Minimum selectable date.",name:"minDate",required:!1,type:{name:"Dayjs | undefined"}},maxDate:{defaultValue:null,description:"Maximum selectable date.",name:"maxDate",required:!1,type:{name:"Dayjs | undefined"}},disableFuture:{defaultValue:{value:"false"},description:"If `true`, dates after today are disabled.",name:"disableFuture",required:!1,type:{name:"boolean | undefined"}},disablePast:{defaultValue:{value:"false"},description:"If `true`, dates before today are disabled.",name:"disablePast",required:!1,type:{name:"boolean | undefined"}},activeField:{defaultValue:null,description:"Which field is currently being edited — drives which date gets updated on calendar click.",name:"activeField",required:!0,type:{name:'"end" | "start"'}},onActiveFieldChange:{defaultValue:null,description:"Callback fired when the active field changes.",name:"onActiveFieldChange",required:!0,type:{name:'(field: "end" | "start") => void'}}}}}catch{}const ae=({shortcuts:t,onShortcutSelect:e,onReset:r,resetLabel:o="Reset",resetDisabled:i=!1})=>a.jsxs(X,{spacing:1,sx:{minWidth:"140px",padding:2},role:"group","aria-label":"Date range shortcuts",children:[t.map(c=>a.jsx(ue,{color:"tertiary",size:"medium",onClick:()=>e(c.getValue()),sx:{justifyContent:"center",whiteSpace:"nowrap",border:"1px solid",borderColor:"secondary.main",color:"secondary.main",fontFamily:"Arial, sans-serif",fontWeight:700,fontSize:"14px"},children:c.label},c.label)),a.jsx(ue,{color:"primary",size:"medium",onClick:r,disabled:i,"aria-label":o,sx:{mt:1,textTransform:"none","&.Mui-disabled":{backgroundColor:"action.disabledBackground",color:"action.disabled"}},children:o})]});try{ae.displayName="DateRangeShortcuts",ae.__docgenInfo={description:"",displayName:"DateRangeShortcuts",props:{shortcuts:{defaultValue:null,description:"Array of shortcut definitions to display.",name:"shortcuts",required:!0,type:{name:"DateRangeShortcut[]"}},onShortcutSelect:{defaultValue:null,description:"Callback fired when a shortcut is selected.",name:"onShortcutSelect",required:!0,type:{name:"(range: DateRange) => void"}},onReset:{defaultValue:null,description:"Callback fired when the reset action is triggered.",name:"onReset",required:!0,type:{name:"() => void"}},resetLabel:{defaultValue:{value:"Reset"},description:"Label for the reset action.",name:"resetLabel",required:!1,type:{name:"string | undefined"}},resetDisabled:{defaultValue:{value:"false"},description:"If `true`, the reset button is disabled (e.g. when no dates are selected).",name:"resetDisabled",required:!1,type:{name:"boolean | undefined"}}}}}catch{}d.extend(ke);const Oe=["MM/DD/YYYY","M/D/YYYY","MM/DD/YY","M/D/YY","MM-DD-YYYY","M-D-YYYY","MM-DD-YY","M-D-YY","YYYY-MM-DD","MMDDYYYY","MMDDYY"],pe=t=>{const e=t.trim();if(!e)return{valid:!1,error:"No date value provided."};for(const r of Oe){const o=d(e,r,!0);if(o.isValid())return o.year()<=0?{valid:!1,error:"Invalid year. Year must be greater than 0."}:{valid:!0,date:o}}return/\b0000\b/.test(e)?{valid:!1,error:"Invalid year. Year must be greater than 0."}:{valid:!1,error:"Unable to interpret the pasted date. Use MM/DD/YYYY format."}},G=(t,e)=>{if(!t)return null;if(!t.isValid())return"Enter a valid date.";const r=t.year();return r<=0?"Invalid year. Year must be greater than 0.":r<1e3?"Enter a valid 4-digit year.":e?.disableFuture&&t.isAfter(d(),"day")?"Date cannot be in the future.":e?.disablePast&&t.isBefore(d(),"day")?"Date cannot be in the past.":e?.minDate&&t.isBefore(e.minDate,"day")?`Date must be on or after ${e.minDate.format("MM/DD/YYYY")}.`:e?.maxDate&&t.isAfter(e.maxDate,"day")?`Date must be on or before ${e.maxDate.format("MM/DD/YYYY")}.`:null},Ve=(t,e)=>!t||!e?null:e.isBefore(t,"day")?"End date must be on or after start date.":null,Y=({startDate:t,endDate:e,onStartDateChange:r,onEndDateChange:o,onChange:i,startFieldProps:c,endFieldProps:g,shortcuts:b,resetLabel:p="Reset",minDate:x,maxDate:m,disableFuture:f=!1,disablePast:D=!1,clearable:S=!1,onReset:O,disabled:C=!1,readOnly:y=!1,validateRange:T=!0,rangeErrorMessage:E})=>{const[R,V]=s.useState(!1),[Z,Q]=s.useState("start"),q=s.useRef(null),_=s.useRef(null),[H,P]=s.useState(null),[J,j]=s.useState(null),K=s.useMemo(()=>{if(!T)return null;const l=Ve(t,e);return l&&E?E:l},[t,e,T,E]),n=H??null,F=J??K??null,u=s.useCallback(l=>{i?.(l)},[i]),w=s.useMemo(()=>({minDate:x,maxDate:m,disableFuture:f,disablePast:D}),[x,m,f,D]),me=s.useCallback(l=>{if(l&&!l.isValid()){P(null);return}const k=G(l,w);P(k),k||(r(l),u({startDate:l,endDate:e}))},[r,e,u,w]),he=s.useCallback(l=>{if(l&&!l.isValid()){j(null);return}const k=G(l,w);j(k),k||(o(l),u({startDate:t,endDate:l}))},[o,t,u,w]),fe=s.useCallback(()=>{r(null),o(null),P(null),j(null),u({startDate:null,endDate:null}),O?.()},[r,o,u,O]),De=s.useCallback(l=>{r(l.startDate),o(l.endDate),P(null),j(null),u(l),V(!1)},[r,o,u]),ye=s.useCallback(l=>{P(null),r(l),u({startDate:l,endDate:e})},[r,e,u]),ge=s.useCallback(l=>{j(null),o(l),u({startDate:t,endDate:l}),l&&V(!1)},[o,t,u]),be=s.useCallback(l=>{const k=l.clipboardData.getData("text");if(!k)return;l.preventDefault(),l.stopPropagation();const M=pe(k);if(M.valid){const B=G(M.date,{...w,maxDate:e??m});B?P(B):(P(null),r(M.date),u({startDate:M.date,endDate:e}))}else P(M.error)},[r,e,m,u,w]),xe=s.useCallback(l=>{const k=l.clipboardData.getData("text");if(!k)return;l.preventDefault(),l.stopPropagation();const M=pe(k);if(M.valid){const B=G(M.date,{...w,minDate:t??x});B?j(B):(j(null),o(M.date),u({startDate:t,endDate:M.date}))}else j(M.error)},[o,t,x,u,w]),U=s.useCallback(l=>{C||y||(Q(l),V(!0))},[C,y]),Se=s.useCallback(l=>{q.current?.contains(l.target)||V(!1)},[]);return s.useEffect(()=>{const l=k=>{k.key==="Escape"&&R&&V(!1)};return document.addEventListener("keydown",l),()=>document.removeEventListener("keydown",l)},[R]),a.jsxs(h,{ref:q,children:[a.jsxs(ee,{container:!0,spacing:2,ref:_,children:[a.jsx(ee,{size:{xs:12,sm:6},children:a.jsx("div",{onPasteCapture:be,children:a.jsx(ne,{value:t,onChange:me,FieldProps:{label:"Start Date",...c,error:!!n||c?.error,helperText:n??c?.helperText,inputProps:{...c?.inputProps,onFocus:()=>U("start"),"aria-label":c?.inputProps?.["aria-label"]??c?.label?.toString()??"Start Date"}},minDate:x,maxDate:e&&t&&!e.isBefore(t,"day")?e:m??void 0,disableFuture:f,disablePast:D,clearable:S,disabled:C,readOnly:y,open:!1,onOpen:()=>U("start"),onClose:()=>{}})})}),a.jsx(ee,{size:{xs:12,sm:6},children:a.jsx("div",{onPasteCapture:xe,children:a.jsx(ne,{value:e,onChange:he,FieldProps:{label:"End Date",...g,error:!!F||g?.error,helperText:F??g?.helperText,inputProps:{...g?.inputProps,onFocus:()=>U("end"),"aria-label":g?.inputProps?.["aria-label"]??g?.label?.toString()??"End Date"}},minDate:t?.startOf("day")??x??void 0,maxDate:m,disableFuture:f,disablePast:D,clearable:S,disabled:C,readOnly:y,open:!1,onOpen:()=>U("end"),onClose:()=>{}})})})]}),a.jsx(Re,{open:R,anchorEl:_.current,placement:"bottom-start",transition:!0,sx:{zIndex:"modal"},role:"dialog","aria-label":"Date range calendar",children:({TransitionProps:l})=>a.jsx(ve,{...l,timeout:200,children:a.jsx("div",{children:a.jsx(Ee,{onClickAway:Se,children:a.jsx(Ce,{elevation:0,sx:{marginTop:"4px",overflow:"hidden",border:"none",boxShadow:"0px 5px 5px -3px #00000033, 0px 8px 10px 1px #00000033, 0px 3px 14px 2px #0000001F"},children:a.jsxs(X,{direction:"row",children:[b&&b.length>0&&a.jsx(ae,{shortcuts:b,onShortcutSelect:De,onReset:fe,resetLabel:p,resetDisabled:t==null&&e==null}),a.jsx(te,{startDate:t,endDate:e,onStartDateChange:ye,onEndDateChange:ge,minDate:x,maxDate:m,disableFuture:f,disablePast:D,activeField:Z,onActiveFieldChange:Q})]})})})})})})]})};try{Y.displayName="DateRangePicker",Y.__docgenInfo={description:"",displayName:"DateRangePicker",props:{startDate:{defaultValue:null,description:"The current start date value.",name:"startDate",required:!0,type:{name:"Dayjs | null"}},endDate:{defaultValue:null,description:"The current end date value.",name:"endDate",required:!0,type:{name:"Dayjs | null"}},onStartDateChange:{defaultValue:null,description:"Callback fired when the start date changes.",name:"onStartDateChange",required:!0,type:{name:"(date: Dayjs | null) => void"}},onEndDateChange:{defaultValue:null,description:"Callback fired when the end date changes.",name:"onEndDateChange",required:!0,type:{name:"(date: Dayjs | null) => void"}},onChange:{defaultValue:null,description:"Callback fired when any date in the range changes. Provides the full range.",name:"onChange",required:!1,type:{name:"((range: DateRange) => void) | undefined"}},startFieldProps:{defaultValue:null,description:"Props applied to the Start Date `Datepicker` text field.",name:"startFieldProps",required:!1,type:{name:'((SlotComponentPropsFromProps<Omit<TextFieldProps, "onKeyDown"> | PickersTextFieldProps, {}, FieldOwnerState> | undefined) & AvTextFieldAdditionalProps) | undefined'}},endFieldProps:{defaultValue:null,description:"Props applied to the End Date `Datepicker` text field.",name:"endFieldProps",required:!1,type:{name:'((SlotComponentPropsFromProps<Omit<TextFieldProps, "onKeyDown"> | PickersTextFieldProps, {}, FieldOwnerState> | undefined) & AvTextFieldAdditionalProps) | undefined'}},shortcuts:{defaultValue:null,description:`Configurable quick-select shortcuts displayed alongside the calendars.
Applications determine which presets are appropriate.
When omitted, no shortcuts panel is shown.`,name:"shortcuts",required:!1,type:{name:"DateRangeShortcut[] | undefined"}},resetLabel:{defaultValue:{value:"Reset"},description:"Label for the reset/clear all action in the shortcuts panel.",name:"resetLabel",required:!1,type:{name:"string | undefined"}},minDate:{defaultValue:null,description:"Minimum selectable date. Applied to both start and end fields.",name:"minDate",required:!1,type:{name:"Dayjs | undefined"}},maxDate:{defaultValue:null,description:"Maximum selectable date. Applied to both start and end fields.",name:"maxDate",required:!1,type:{name:"Dayjs | undefined"}},disableFuture:{defaultValue:{value:"false"},description:"If `true`, dates after today are disabled.",name:"disableFuture",required:!1,type:{name:"boolean | undefined"}},disablePast:{defaultValue:{value:"false"},description:"If `true`, dates before today are disabled.",name:"disablePast",required:!1,type:{name:"boolean | undefined"}},clearable:{defaultValue:{value:"false"},description:"If `true`, shows a clear button on each date field.",name:"clearable",required:!1,type:{name:"boolean | undefined"}},onReset:{defaultValue:null,description:"Callback fired when the Reset action is triggered, clearing both dates.",name:"onReset",required:!1,type:{name:"(() => void) | undefined"}},disabled:{defaultValue:{value:"false"},description:"If `true`, the component is disabled.",name:"disabled",required:!1,type:{name:"boolean | undefined"}},readOnly:{defaultValue:{value:"false"},description:"If `true`, the component is read only.",name:"readOnly",required:!1,type:{name:"boolean | undefined"}},validateRange:{defaultValue:{value:"true"},description:"If `true`, enables built-in range validation that shows an error when\nend date is before start date.",name:"validateRange",required:!1,type:{name:"boolean | undefined"}},rangeErrorMessage:{defaultValue:{value:'"End date must be on or after start date."'},description:"Custom error message for invalid range. Only used when `validateRange` is true.",name:"rangeErrorMessage",required:!1,type:{name:"string | undefined"}}}}}catch{}const v={thisWeek:{label:"This Week",getValue:()=>({startDate:d().startOf("week"),endDate:d().endOf("week")})},lastWeek:{label:"Last Week",getValue:()=>({startDate:d().subtract(1,"week").startOf("week"),endDate:d().subtract(1,"week").endOf("week")})},last7Days:{label:"Last 7 Days",getValue:()=>({startDate:d().subtract(6,"day"),endDate:d()})},last30Days:{label:"Last 30 Days",getValue:()=>({startDate:d().subtract(29,"day"),endDate:d()})},last90Days:{label:"Last 90 Days",getValue:()=>({startDate:d().subtract(89,"day"),endDate:d()})},currentMonth:{label:"Current Month",getValue:()=>({startDate:d().startOf("month"),endDate:d().endOf("month")})},nextMonth:{label:"Next Month",getValue:()=>({startDate:d().add(1,"month").startOf("month"),endDate:d().add(1,"month").endOf("month")})},yearToDate:{label:"Year to Date",getValue:()=>({startDate:d().startOf("year"),endDate:d()})}},fa={title:"Form Components/Uncontrolled Fields/DateRangePicker",component:Y,tags:["autodocs"],argTypes:{startDate:{description:"The current start date value.",control:!1},endDate:{description:"The current end date value.",control:!1},onStartDateChange:{description:"Callback fired when the start date changes.",control:!1},onEndDateChange:{description:"Callback fired when the end date changes.",control:!1},onChange:{description:"Callback fired when any date in the range changes. Provides the full range.",control:!1},startFieldProps:{description:"Props applied to the Start Date Datepicker text field."},endFieldProps:{description:"Props applied to the End Date Datepicker text field."},shortcuts:{description:"Configurable quick-select shortcuts displayed alongside the calendars.",control:!1},resetLabel:{description:"Label for the reset/clear all action in the shortcuts panel.",control:"text",table:{defaultValue:{summary:"Reset"}}},minDate:{description:"Minimum selectable date. Applied to both start and end fields.",control:!1},maxDate:{description:"Maximum selectable date. Applied to both start and end fields.",control:!1},disableFuture:{description:"If true, dates after today are disabled.",control:"boolean",table:{defaultValue:{summary:"false"}}},disablePast:{description:"If true, dates before today are disabled.",control:"boolean",table:{defaultValue:{summary:"false"}}},clearable:{description:"If true, shows a clear button on each date field.",control:"boolean",table:{defaultValue:{summary:"false"}}},onReset:{description:"Callback fired when the Reset action is triggered, clearing both dates.",control:!1},disabled:{description:"If true, the component is disabled.",control:"boolean",table:{defaultValue:{summary:"false"}}},readOnly:{description:"If true, the component is read only.",control:"boolean",table:{defaultValue:{summary:"false"}}}}},I={render:t=>{const[e,r]=s.useState(null),[o,i]=s.useState(null);return a.jsx(h,{sx:{padding:2},children:a.jsx(Y,{...t,startDate:e,endDate:o,onStartDateChange:r,onEndDateChange:i})})},args:{startFieldProps:{label:"Start Date",helperText:"Select start date"},endFieldProps:{label:"End Date",helperText:"Select end date"}}},W={render:t=>{const[e,r]=s.useState(null),[o,i]=s.useState(null);return a.jsx(h,{sx:{padding:2},children:a.jsx(Y,{...t,startDate:e,endDate:o,onStartDateChange:r,onEndDateChange:i})})},args:{startFieldProps:{label:"Start Date",helperText:"Select start date"},endFieldProps:{label:"End Date",helperText:"Select end date"},shortcuts:[v.thisWeek,v.lastWeek,v.last7Days,v.currentMonth,v.nextMonth]}},A={render:t=>{const[e,r]=s.useState(null),[o,i]=s.useState(null);return a.jsx(h,{sx:{padding:2},children:a.jsx(Y,{...t,startDate:e,endDate:o,onStartDateChange:r,onEndDateChange:i})})},args:{startFieldProps:{label:"Start Date",helperText:"Select start date"},endFieldProps:{label:"End Date",helperText:"Select end date"},shortcuts:[{label:"Last Quarter",getValue:()=>{const t=d().subtract(3,"month").startOf("month"),e=Math.floor(t.month()/3)*3,r=t.month(e).startOf("month");return{startDate:r,endDate:r.add(2,"month").endOf("month")}}},{label:"This Quarter",getValue:()=>{const t=d(),e=Math.floor(t.month()/3)*3,r=t.month(e).startOf("month");return{startDate:r,endDate:r.add(2,"month").endOf("month")}}},{label:"Last 6 Months",getValue:()=>({startDate:d().subtract(6,"month").startOf("month"),endDate:d()})},{label:"This Year",getValue:()=>({startDate:d().startOf("year"),endDate:d().endOf("year")})},{label:"Last Year",getValue:()=>({startDate:d().subtract(1,"year").startOf("year"),endDate:d().subtract(1,"year").endOf("year")})}]}},L={render:t=>{const[e,r]=s.useState(null),[o,i]=s.useState(null);return a.jsx(h,{sx:{padding:2},children:a.jsx(Y,{...t,startDate:e,endDate:o,onStartDateChange:r,onEndDateChange:i})})},args:{disableFuture:!0,startFieldProps:{label:"Start Date",helperText:"Past dates only"},endFieldProps:{label:"End Date",helperText:"Past dates only"},shortcuts:[v.last7Days,v.last30Days,v.last90Days,v.yearToDate]}},N={render:t=>{const[e,r]=s.useState(null),[o,i]=s.useState(null);return a.jsx(h,{sx:{padding:2},children:a.jsx(Y,{...t,startDate:e,endDate:o,onStartDateChange:r,onEndDateChange:i})})},args:{minDate:d().subtract(1,"year"),maxDate:d().add(1,"year"),startFieldProps:{label:"Start Date",helperText:"Within the last year to next year"},endFieldProps:{label:"End Date",helperText:"Within the last year to next year"}}},$={render:t=>{const[e,r]=s.useState(d()),[o,i]=s.useState(d().add(7,"day"));return a.jsx(h,{sx:{padding:2},children:a.jsx(Y,{...t,startDate:e,endDate:o,onStartDateChange:r,onEndDateChange:i})})},args:{clearable:!0,startFieldProps:{label:"Start Date"},endFieldProps:{label:"End Date"}}},z={render:()=>{const t=d(),e=d().add(7,"day");return a.jsxs(h,{sx:{padding:2},children:[a.jsx(h,{sx:{mb:4},children:a.jsx(Y,{startDate:t,endDate:e,onStartDateChange:()=>{},onEndDateChange:()=>{},startFieldProps:{label:"Disabled Start"},endFieldProps:{label:"Disabled End"},disabled:!0})}),a.jsx(h,{children:a.jsx(Y,{startDate:t,endDate:e,onStartDateChange:()=>{},onEndDateChange:()=>{},startFieldProps:{label:"Read-Only Start"},endFieldProps:{label:"Read-Only End"},readOnly:!0})})]})}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: (args: DateRangePickerProps) => {
    const [startDate, setStartDate] = useState<Dayjs | null>(null);
    const [endDate, setEndDate] = useState<Dayjs | null>(null);
    return <Box sx={{
      padding: 2
    }}>
        <DateRangePicker {...args} startDate={startDate} endDate={endDate} onStartDateChange={setStartDate} onEndDateChange={setEndDate} />
      </Box>;
  },
  args: {
    startFieldProps: {
      label: 'Start Date',
      helperText: 'Select start date'
    },
    endFieldProps: {
      label: 'End Date',
      helperText: 'Select end date'
    }
  }
}`,...I.parameters?.docs?.source},description:{story:"Basic DateRangePicker with two independent date fields and a shared dual calendar.",...I.parameters?.docs?.description}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: (args: DateRangePickerProps) => {
    const [startDate, setStartDate] = useState<Dayjs | null>(null);
    const [endDate, setEndDate] = useState<Dayjs | null>(null);
    return <Box sx={{
      padding: 2
    }}>
        <DateRangePicker {...args} startDate={startDate} endDate={endDate} onStartDateChange={setStartDate} onEndDateChange={setEndDate} />
      </Box>;
  },
  args: {
    startFieldProps: {
      label: 'Start Date',
      helperText: 'Select start date'
    },
    endFieldProps: {
      label: 'End Date',
      helperText: 'Select end date'
    },
    shortcuts: [presets.thisWeek, presets.lastWeek, presets.last7Days, presets.currentMonth, presets.nextMonth]
  }
}`,...W.parameters?.docs?.source},description:{story:"DateRangePicker with configurable quick-select shortcuts alongside the calendars.",...W.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: (args: DateRangePickerProps) => {
    const [startDate, setStartDate] = useState<Dayjs | null>(null);
    const [endDate, setEndDate] = useState<Dayjs | null>(null);
    return <Box sx={{
      padding: 2
    }}>
        <DateRangePicker {...args} startDate={startDate} endDate={endDate} onStartDateChange={setStartDate} onEndDateChange={setEndDate} />
      </Box>;
  },
  args: {
    startFieldProps: {
      label: 'Start Date',
      helperText: 'Select start date'
    },
    endFieldProps: {
      label: 'End Date',
      helperText: 'Select end date'
    },
    shortcuts: [{
      label: 'Last Quarter',
      getValue: () => {
        const quarterStart = dayjs().subtract(3, 'month').startOf('month');
        // Align to calendar quarter: Q1=Jan-Mar, Q2=Apr-Jun, Q3=Jul-Sep, Q4=Oct-Dec
        const qMonth = Math.floor(quarterStart.month() / 3) * 3;
        const start = quarterStart.month(qMonth).startOf('month');
        return {
          startDate: start,
          endDate: start.add(2, 'month').endOf('month')
        };
      }
    }, {
      label: 'This Quarter',
      getValue: () => {
        const now = dayjs();
        const qMonth = Math.floor(now.month() / 3) * 3;
        const start = now.month(qMonth).startOf('month');
        return {
          startDate: start,
          endDate: start.add(2, 'month').endOf('month')
        };
      }
    }, {
      label: 'Last 6 Months',
      getValue: () => ({
        startDate: dayjs().subtract(6, 'month').startOf('month'),
        endDate: dayjs()
      })
    }, {
      label: 'This Year',
      getValue: () => ({
        startDate: dayjs().startOf('year'),
        endDate: dayjs().endOf('year')
      })
    }, {
      label: 'Last Year',
      getValue: () => ({
        startDate: dayjs().subtract(1, 'year').startOf('year'),
        endDate: dayjs().subtract(1, 'year').endOf('year')
      })
    }]
  }
}`,...A.parameters?.docs?.source},description:{story:"DateRangePicker with custom application-defined presets. Applications can create any shortcut\nusing the `DateRangeShortcut` type — they are not limited to the built-in presets.",...A.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: (args: DateRangePickerProps) => {
    const [startDate, setStartDate] = useState<Dayjs | null>(null);
    const [endDate, setEndDate] = useState<Dayjs | null>(null);
    return <Box sx={{
      padding: 2
    }}>
        <DateRangePicker {...args} startDate={startDate} endDate={endDate} onStartDateChange={setStartDate} onEndDateChange={setEndDate} />
      </Box>;
  },
  args: {
    disableFuture: true,
    startFieldProps: {
      label: 'Start Date',
      helperText: 'Past dates only'
    },
    endFieldProps: {
      label: 'End Date',
      helperText: 'Past dates only'
    },
    shortcuts: [presets.last7Days, presets.last30Days, presets.last90Days, presets.yearToDate]
  }
}`,...L.parameters?.docs?.source},description:{story:"DateRangePicker with future dates disabled — only past dates are selectable.",...L.parameters?.docs?.description}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: (args: DateRangePickerProps) => {
    const [startDate, setStartDate] = useState<Dayjs | null>(null);
    const [endDate, setEndDate] = useState<Dayjs | null>(null);
    return <Box sx={{
      padding: 2
    }}>
        <DateRangePicker {...args} startDate={startDate} endDate={endDate} onStartDateChange={setStartDate} onEndDateChange={setEndDate} />
      </Box>;
  },
  args: {
    minDate: dayjs().subtract(1, 'year'),
    maxDate: dayjs().add(1, 'year'),
    startFieldProps: {
      label: 'Start Date',
      helperText: 'Within the last year to next year'
    },
    endFieldProps: {
      label: 'End Date',
      helperText: 'Within the last year to next year'
    }
  }
}`,...N.parameters?.docs?.source},description:{story:"DateRangePicker with min/max date constraints.",...N.parameters?.docs?.description}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: (args: DateRangePickerProps) => {
    const [startDate, setStartDate] = useState<Dayjs | null>(dayjs());
    const [endDate, setEndDate] = useState<Dayjs | null>(dayjs().add(7, 'day'));
    return <Box sx={{
      padding: 2
    }}>
        <DateRangePicker {...args} startDate={startDate} endDate={endDate} onStartDateChange={setStartDate} onEndDateChange={setEndDate} />
      </Box>;
  },
  args: {
    clearable: true,
    startFieldProps: {
      label: 'Start Date'
    },
    endFieldProps: {
      label: 'End Date'
    }
  }
}`,...$.parameters?.docs?.source},description:{story:"DateRangePicker with clearable fields.",...$.parameters?.docs?.description}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => {
    const today = dayjs();
    const nextWeek = dayjs().add(7, 'day');
    return <Box sx={{
      padding: 2
    }}>
        <Box sx={{
        mb: 4
      }}>
          <DateRangePicker startDate={today} endDate={nextWeek} onStartDateChange={() => {}} onEndDateChange={() => {}} startFieldProps={{
          label: 'Disabled Start'
        }} endFieldProps={{
          label: 'Disabled End'
        }} disabled />
        </Box>
        <Box>
          <DateRangePicker startDate={today} endDate={nextWeek} onStartDateChange={() => {}} onEndDateChange={() => {}} startFieldProps={{
          label: 'Read-Only Start'
        }} endFieldProps={{
          label: 'Read-Only End'
        }} readOnly />
        </Box>
      </Box>;
  }
}`,...z.parameters?.docs?.source},description:{story:"Shows disabled and read-only states.",...z.parameters?.docs?.description}}};const Da=["_DateRangePicker","_WithShortcuts","_CustomPresets","_PastDatesOnly","_WithMinMaxDates","_Clearable","_States"];export{$ as _Clearable,A as _CustomPresets,I as _DateRangePicker,L as _PastDatesOnly,z as _States,N as _WithMinMaxDates,W as _WithShortcuts,Da as __namedExportsOrder,fa as default};
