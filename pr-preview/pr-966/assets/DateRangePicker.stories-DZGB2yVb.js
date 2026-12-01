import{j as a,r,d as o,i as Se}from"./iframe-CgWeiHbC.js";import{B as c,S as G,G as Z}from"./index-D8p15u05.js";import{D as ne}from"./index-LL0mkPfK.js";import{P as ke}from"./index-CL4KbuhF.js";import{P as Ce}from"./Tooltip-CbJ6Du2u.js";import{k as Pe,T as re,f as se,N as je}from"./index-CiFcexdB.js";import{T as le}from"./index-1fHdsz6T.js";import{D as ve}from"./index-CwgcY_BW.js";import{Y as oe,a as de,P as ie}from"./DatePicker-Shfsiu63.js";import{B as Me}from"./index-DdrKUElO.js";import{B as Ee}from"./ButtonBase-wisSss3G.js";import{F as Re}from"./Fade-CG3VH1Dz.js";import{C as Ye}from"./ClickAwayListener-DyhIHRix.js";import"./preload-helper-PPVm8Dsz.js";import"./Box-HFFTLo3V.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./generateUtilityClass-BtcU_pBl.js";import"./Grid-Dmi2dGso.js";import"./useTheme-X5UaMtsQ.js";import"./isMuiElement-BmJOXm9M.js";import"./styled-CHpFePm4.js";import"./styled-DmfqcmCP.js";import"./Stack-CrVJ2ImG.js";import"./Container-CTmYZ_kq.js";import"./TimePicker-DrV22GqY.js";import"./useMobilePicker-BL6ngzX5.js";import"./index-CS0XFroX.js";import"./Typography-zQJFoIRd.js";import"./memoTheme-BtMtmLbU.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Portal-BjozSVMb.js";import"./utils-Cv1TDHU1.js";import"./TransitionGroupContext-rbrUiv46.js";import"./useTimeout-BFEmfHkj.js";import"./useForkRef-Dvphpy-p.js";import"./getReactElementRef-D5o7pnjc.js";import"./Modal-8YCnMRD_.js";import"./getActiveElement-CvEHRBc8.js";import"./ownerDocument-DW-IO8s5.js";import"./useEventCallback-C0nkACXQ.js";import"./createChainedFunction-BO_9K8Jh.js";import"./mergeSlotProps-BhCmTjH5.js";import"./useSlot-CfnrwJ4U.js";import"./contains-DSD8CO72.js";import"./Backdrop-zi02Jfa7.js";import"./Paper-C8rTIiY9.js";import"./TextField-TMiRMrGm.js";import"./OutlinedInput-Bcai2vME.js";import"./useFormControl-DTNbrzfK.js";import"./formControlState-Dq1zat_P.js";import"./utils-DoM3o7-Q.js";import"./debounce-Be36O1Ab.js";import"./Select-kwXXw_ub.js";import"./SelectFocusSourceContext-B0ZvNLoq.js";import"./useSlotProps-6fSc2y7s.js";import"./Popover-fubFAev1.js";import"./mergeSlotProps-B6haWt8A.js";import"./List-CaX3lKM0.js";import"./useControlled-CZMR7u1a.js";import"./createSvgIcon-DmsrPrJX.js";import"./SvgIcon-ZWAP-fM8.js";import"./FormLabel-C4n7HVZE.js";import"./FormHelperText-pNG7de0r.js";import"./FormControl-CU7F1MK2.js";import"./InputAdornment-DV0gOYZQ.js";import"./IconButton-_fxSwIqW.js";import"./CircularProgress-BmnuVq1G.js";import"./Dialog-BroOlnOh.js";import"./DialogContext-BAK84Gq2.js";import"./DialogContent-Cgm3ZuTc.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./Button-D0Ms8rr7.js";import"./DialogActions-tM_mDuI1.js";import"./ListItem-DzAOaMa8.js";import"./Chip-BXk7_yAH.js";import"./MenuItem-DJw2dNCM.js";import"./listItemIconClasses-BWL98Y3T.js";import"./listItemTextClasses-D_J2aVaO.js";import"./dividerClasses-qU9lkgJy.js";import"./isFocusVisible-B8k4qzLc.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Divider-BChgMu3Y.js";var we=({children:t,...e})=>a.jsx(Ce,{...e,children:t});const Fe=t=>{const{day:e,startDate:n,endDate:s,selected:i,outsideCurrentMonth:u,...m}=t;if(u)return a.jsx(ie,{...m,day:e,outsideCurrentMonth:u,selected:!1});const h=n!=null&&e.isSame(n,"day"),P=s!=null&&e.isSame(s,"day"),f=n!=null&&s!=null&&(e.isAfter(n,"day")||e.isSame(n,"day"))&&(e.isBefore(s,"day")||e.isSame(s,"day")),D=f&&!h&&!P,g=e.day(),x=g===0,E=g===6,F="action.selected",S="primary.main",y="50%",O=()=>{if(h&&P)return y;if(h)return`${y} 0 0 ${y}`;if(P)return`0 ${y} ${y} 0`;if(D){const R=x?y:"0",Y=E?y:"0";return`${R} ${Y} ${Y} ${R}`}return"0"};return a.jsx(c,{sx:{position:"relative",...f&&{backgroundColor:F,borderRadius:O()}},children:a.jsx(ie,{...m,day:e,outsideCurrentMonth:!1,selected:h||P,sx:{...h||P?{"&.Mui-selected":{backgroundColor:S,color:"primary.contrastText","&:hover":{backgroundColor:"primary.dark"},"&:focus":{backgroundColor:S}}}:{}}})})},ce=()=>null,ee=({startDate:t,endDate:e,onStartDateChange:n,onEndDateChange:s,minDate:i,maxDate:u,disableFuture:m=!1,disablePast:h=!1,activeField:P,onActiveFieldChange:f})=>{const[D,g]=r.useState(()=>t?t.startOf("month"):o().startOf("month")),[x,E]=r.useState(()=>t?t.add(1,"month").startOf("month"):o().add(1,"month").startOf("month")),[F,S]=r.useState("none"),y=r.useCallback(()=>{g(d=>d.subtract(1,"month")),E(d=>d.subtract(1,"month"))},[]),O=r.useCallback(()=>{g(d=>d.add(1,"month")),E(d=>d.add(1,"month"))},[]),R=r.useCallback(()=>{S(d=>d==="left"?"none":"left")},[]),Y=r.useCallback(()=>{S(d=>d==="right"?"none":"right")},[]),V=r.useCallback(d=>{g(T=>T.year(d.year())),S("none")},[]),X=r.useCallback(d=>{E(T=>T.year(d.year())),S("none")},[]),q=r.useCallback(d=>{d&&(P==="start"?(n(d),e&&d.isAfter(e,"day")&&s(null),f("end")):t&&d.isBefore(t,"day")?(n(d),s(null),f("end")):s(d))},[P,t,e,n,s,f]),_={width:"310px","& .MuiDayCalendar-header":{paddingBottom:"12px"}},B={width:"310px"},H=r.useCallback(d=>a.jsx(Fe,{...d,startDate:t,endDate:e}),[t,e]),j=F==="left",J=F==="right",v={display:"inline-flex",alignItems:"center",gap:.5,border:"none",background:"none",cursor:"pointer",borderRadius:1,px:.5,py:.25};return a.jsxs(c,{children:[a.jsxs(G,{direction:"row",alignItems:"center",sx:{pt:2,px:1},children:[a.jsx(c,{component:"button",onClick:y,"aria-label":"Previous month",sx:{display:"inline-flex",alignItems:"center",border:"none",background:"none",cursor:"pointer",p:.5},children:a.jsx(Pe,{sx:{color:"secondary.main",width:16,height:16}})}),a.jsx(c,{sx:{flex:1,display:"flex",justifyContent:"center"},children:a.jsxs(c,{component:"button",onClick:R,"aria-label":`${D.format("MMMM YYYY")}, click to select year`,sx:v,children:[a.jsx(le,{variant:"subtitle1",component:"span",sx:{fontWeight:400,fontFamily:"Arial, sans-serif",fontSize:"16px",color:"#000000DE"},children:D.format("MMMM YYYY")}),j?a.jsx(re,{fontSize:"xsmall"}):a.jsx(se,{fontSize:"xsmall"})]})}),a.jsx(c,{sx:{flex:1,display:"flex",justifyContent:"center"},children:a.jsxs(c,{component:"button",onClick:Y,"aria-label":`${x.format("MMMM YYYY")}, click to select year`,sx:v,children:[a.jsx(le,{variant:"subtitle1",component:"span",sx:{fontWeight:400,fontFamily:"Arial, sans-serif",fontSize:"16px",color:"#000000DE"},children:x.format("MMMM YYYY")}),J?a.jsx(re,{fontSize:"xsmall"}):a.jsx(se,{fontSize:"xsmall"})]})}),a.jsx(c,{component:"button",onClick:O,"aria-label":"Next month",sx:{display:"inline-flex",alignItems:"center",border:"none",background:"none",cursor:"pointer",p:.5},children:a.jsx(je,{sx:{color:"secondary.main",width:16,height:16}})})]}),a.jsxs(G,{direction:"row",spacing:1,sx:{px:1,pb:2},children:[j?a.jsx(oe,{value:D,onChange:V,minDate:i,maxDate:u,disableFuture:m,disablePast:h,sx:B}):a.jsx(de,{value:null,onChange:q,referenceDate:D,onMonthChange:d=>g(d),minDate:i,maxDate:u,disableFuture:m,disablePast:h,slots:{day:H,calendarHeader:ce},sx:_,dayOfWeekFormatter:d=>d.format("dd"),views:["day"]}),a.jsx(ve,{orientation:"vertical",flexItem:!0}),J?a.jsx(oe,{value:x,onChange:X,minDate:i,maxDate:u,disableFuture:m,disablePast:h,sx:B}):a.jsx(de,{value:null,onChange:q,referenceDate:x,minDate:i,maxDate:u,disableFuture:m,disablePast:h,slots:{day:H,calendarHeader:ce},sx:_,dayOfWeekFormatter:d=>d.format("dd"),views:["day"]})]})]})};try{ee.displayName="DualCalendar",ee.__docgenInfo={description:"",displayName:"DualCalendar",props:{startDate:{defaultValue:null,description:"The current start date.",name:"startDate",required:!0,type:{name:"Dayjs | null"}},endDate:{defaultValue:null,description:"The current end date.",name:"endDate",required:!0,type:{name:"Dayjs | null"}},onStartDateChange:{defaultValue:null,description:"Callback fired when the start date changes.",name:"onStartDateChange",required:!0,type:{name:"(date: Dayjs | null) => void"}},onEndDateChange:{defaultValue:null,description:"Callback fired when the end date changes.",name:"onEndDateChange",required:!0,type:{name:"(date: Dayjs | null) => void"}},minDate:{defaultValue:null,description:"Minimum selectable date.",name:"minDate",required:!1,type:{name:"Dayjs | undefined"}},maxDate:{defaultValue:null,description:"Maximum selectable date.",name:"maxDate",required:!1,type:{name:"Dayjs | undefined"}},disableFuture:{defaultValue:{value:"false"},description:"If `true`, dates after today are disabled.",name:"disableFuture",required:!1,type:{name:"boolean | undefined"}},disablePast:{defaultValue:{value:"false"},description:"If `true`, dates before today are disabled.",name:"disablePast",required:!1,type:{name:"boolean | undefined"}},activeField:{defaultValue:null,description:"Which field is currently being edited — drives which date gets updated on calendar click.",name:"activeField",required:!0,type:{name:'"end" | "start"'}},onActiveFieldChange:{defaultValue:null,description:"Callback fired when the active field changes.",name:"onActiveFieldChange",required:!0,type:{name:'(field: "end" | "start") => void'}}}}}catch{}const te=({shortcuts:t,onShortcutSelect:e,onReset:n,resetLabel:s="Reset",resetDisabled:i=!1})=>a.jsxs(G,{spacing:1,sx:{minWidth:"140px",padding:2},role:"group","aria-label":"Date range shortcuts",children:[t.map(u=>a.jsx(Me,{color:"tertiary",size:"medium",onClick:()=>e(u.getValue()),sx:{justifyContent:"center",whiteSpace:"nowrap",border:"1px solid",borderColor:"secondary.main",color:"secondary.main",fontFamily:"Arial, sans-serif",fontWeight:700,fontSize:"14px"},children:u.label},u.label)),a.jsx(c,{sx:{textAlign:"center",mt:1},children:a.jsx(Ee,{onClick:n,disabled:i,"aria-label":s,sx:{width:"100%",fontFamily:"Arial, sans-serif",fontWeight:700,fontSize:"16px",color:"primary.main",backgroundColor:"transparent",border:"none",borderRadius:1,px:2,py:.75,cursor:"pointer","&:hover":{backgroundColor:"action.hover"},"&.Mui-disabled":{backgroundColor:"action.disabledBackground",color:"action.disabled",cursor:"default"}},children:s})})]});try{te.displayName="DateRangeShortcuts",te.__docgenInfo={description:"",displayName:"DateRangeShortcuts",props:{shortcuts:{defaultValue:null,description:"Array of shortcut definitions to display.",name:"shortcuts",required:!0,type:{name:"DateRangeShortcut[]"}},onShortcutSelect:{defaultValue:null,description:"Callback fired when a shortcut is selected.",name:"onShortcutSelect",required:!0,type:{name:"(range: DateRange) => void"}},onReset:{defaultValue:null,description:"Callback fired when the reset action is triggered.",name:"onReset",required:!0,type:{name:"() => void"}},resetLabel:{defaultValue:{value:"Reset"},description:"Label for the reset action.",name:"resetLabel",required:!1,type:{name:"string | undefined"}},resetDisabled:{defaultValue:{value:"false"},description:"If `true`, the reset button is disabled (e.g. when no dates are selected).",name:"resetDisabled",required:!1,type:{name:"boolean | undefined"}}}}}catch{}o.extend(Se);const Oe=["MM/DD/YYYY","M/D/YYYY","MM/DD/YY","M/D/YY","MM-DD-YYYY","M-D-YYYY","MM-DD-YY","M-D-YY","YYYY-MM-DD"],ue=t=>{const e=t.trim();if(!e)return{valid:!1,error:"No date value provided."};for(const n of Oe){const s=o(e,n,!0);if(s.isValid())return s.year()<=0?{valid:!1,error:"Invalid year. Year must be greater than 0."}:{valid:!0,date:s}}return/\b0000\b/.test(e)?{valid:!1,error:"Invalid year. Year must be greater than 0."}:{valid:!1,error:"Unable to interpret the pasted date. Use MM/DD/YYYY format."}},U=(t,e)=>t?t.isValid()?t.year()<=0?"Invalid year. Year must be greater than 0.":e?.disableFuture&&t.isAfter(o(),"day")?"Date cannot be in the future.":e?.disablePast&&t.isBefore(o(),"day")?"Date cannot be in the past.":e?.minDate&&t.isBefore(e.minDate,"day")?`Date must be on or after ${e.minDate.format("MM/DD/YYYY")}.`:e?.maxDate&&t.isAfter(e.maxDate,"day")?`Date must be on or before ${e.maxDate.format("MM/DD/YYYY")}.`:null:"Enter a valid date.":null,Ve=(t,e)=>!t||!e?null:e.isBefore(t,"day")?"End date must be on or after start date.":null,C=({startDate:t,endDate:e,onStartDateChange:n,onEndDateChange:s,onChange:i,startFieldProps:u,endFieldProps:m,shortcuts:h,resetLabel:P="Reset",minDate:f,maxDate:D,disableFuture:g=!1,disablePast:x=!1,clearable:E=!1,onReset:F,disabled:S=!1,readOnly:y=!1,validateRange:O=!0,rangeErrorMessage:R})=>{const[Y,V]=r.useState(!1),[X,q]=r.useState("start"),_=r.useRef(null),B=r.useRef(null),[H,j]=r.useState(null),[J,v]=r.useState(null),d=r.useMemo(()=>{if(!O)return null;const l=Ve(t,e);return l&&R?R:l},[t,e,O,R]),T=H??null,ae=J??d??null,p=r.useCallback(l=>{i?.(l)},[i]),w=r.useMemo(()=>({minDate:f,maxDate:D,disableFuture:g,disablePast:x}),[f,D,g,x]),pe=r.useCallback(l=>{const b=U(l,w);j(b),b||(n(l),p({startDate:l,endDate:e}))},[n,e,p,w]),me=r.useCallback(l=>{const b=U(l,w);v(b),b||(s(l),p({startDate:t,endDate:l}))},[s,t,p,w]),he=r.useCallback(()=>{n(null),s(null),j(null),v(null),p({startDate:null,endDate:null}),F?.()},[n,s,p,F]),fe=r.useCallback(l=>{n(l.startDate),s(l.endDate),j(null),v(null),p(l),V(!1)},[n,s,p]),De=r.useCallback(l=>{j(null),n(l),p({startDate:l,endDate:e})},[n,e,p]),ye=r.useCallback(l=>{v(null),s(l),p({startDate:t,endDate:l})},[s,t,p]),ge=r.useCallback(l=>{const b=l.clipboardData.getData("text");if(!b)return;l.preventDefault();const k=ue(b);if(k.valid){const I=U(k.date,{...w,maxDate:e??D});I?j(I):(j(null),n(k.date),p({startDate:k.date,endDate:e}))}else j(k.error)},[n,e,D,p,w]),be=r.useCallback(l=>{const b=l.clipboardData.getData("text");if(!b)return;l.preventDefault();const k=ue(b);if(k.valid){const I=U(k.date,{...w,minDate:t??f});I?v(I):(v(null),s(k.date),p({startDate:t,endDate:k.date}))}else v(k.error)},[s,t,f,p,w]),K=r.useCallback(l=>{S||y||(q(l),V(!0))},[S,y]),xe=r.useCallback(l=>{_.current?.contains(l.target)||V(!1)},[]);return r.useEffect(()=>{const l=b=>{b.key==="Escape"&&Y&&V(!1)};return document.addEventListener("keydown",l),()=>document.removeEventListener("keydown",l)},[Y]),a.jsxs(c,{ref:_,children:[a.jsxs(Z,{container:!0,spacing:2,ref:B,children:[a.jsx(Z,{size:{xs:12,sm:6},children:a.jsx("div",{onPaste:ge,children:a.jsx(ne,{value:t,onChange:pe,FieldProps:{label:"Start Date",...u,error:!!T||u?.error,helperText:T??u?.helperText,inputProps:{...u?.inputProps,onFocus:()=>K("start"),"aria-label":u?.inputProps?.["aria-label"]??u?.label?.toString()??"Start Date"}},minDate:f,maxDate:e??D??void 0,disableFuture:g,disablePast:x,clearable:E,disabled:S,readOnly:y,open:!1,onOpen:()=>K("start"),onClose:()=>{}})})}),a.jsx(Z,{size:{xs:12,sm:6},children:a.jsx("div",{onPaste:be,children:a.jsx(ne,{value:e,onChange:me,FieldProps:{label:"End Date",...m,error:!!ae||m?.error,helperText:ae??m?.helperText,inputProps:{...m?.inputProps,onFocus:()=>K("end"),"aria-label":m?.inputProps?.["aria-label"]??m?.label?.toString()??"End Date"}},minDate:t??f??void 0,maxDate:D,disableFuture:g,disablePast:x,clearable:E,disabled:S,readOnly:y,open:!1,onOpen:()=>K("end"),onClose:()=>{}})})})]}),a.jsx(we,{open:Y,anchorEl:B.current,placement:"bottom-start",transition:!0,sx:{zIndex:"modal"},role:"dialog","aria-label":"Date range calendar",children:({TransitionProps:l})=>a.jsx(Re,{...l,timeout:200,children:a.jsx("div",{children:a.jsx(Ye,{onClickAway:xe,children:a.jsx(ke,{elevation:0,sx:{marginTop:"4px",overflow:"hidden",border:"none",boxShadow:"0px 5px 5px -3px #00000033, 0px 8px 10px 1px #00000033, 0px 3px 14px 2px #0000001F"},children:a.jsxs(G,{direction:"row",children:[h&&h.length>0&&a.jsx(te,{shortcuts:h,onShortcutSelect:fe,onReset:he,resetLabel:P,resetDisabled:t==null&&e==null}),a.jsx(ee,{startDate:t,endDate:e,onStartDateChange:De,onEndDateChange:ye,minDate:f,maxDate:D,disableFuture:g,disablePast:x,activeField:X,onActiveFieldChange:q})]})})})})})})]})};try{C.displayName="DateRangePicker",C.__docgenInfo={description:"",displayName:"DateRangePicker",props:{startDate:{defaultValue:null,description:"The current start date value.",name:"startDate",required:!0,type:{name:"Dayjs | null"}},endDate:{defaultValue:null,description:"The current end date value.",name:"endDate",required:!0,type:{name:"Dayjs | null"}},onStartDateChange:{defaultValue:null,description:"Callback fired when the start date changes.",name:"onStartDateChange",required:!0,type:{name:"(date: Dayjs | null) => void"}},onEndDateChange:{defaultValue:null,description:"Callback fired when the end date changes.",name:"onEndDateChange",required:!0,type:{name:"(date: Dayjs | null) => void"}},onChange:{defaultValue:null,description:"Callback fired when any date in the range changes. Provides the full range.",name:"onChange",required:!1,type:{name:"((range: DateRange) => void) | undefined"}},startFieldProps:{defaultValue:null,description:"Props applied to the Start Date `Datepicker` text field.",name:"startFieldProps",required:!1,type:{name:'((SlotComponentPropsFromProps<Omit<TextFieldProps, "onKeyDown"> | PickersTextFieldProps, {}, FieldOwnerState> | undefined) & AvTextFieldAdditionalProps) | undefined'}},endFieldProps:{defaultValue:null,description:"Props applied to the End Date `Datepicker` text field.",name:"endFieldProps",required:!1,type:{name:'((SlotComponentPropsFromProps<Omit<TextFieldProps, "onKeyDown"> | PickersTextFieldProps, {}, FieldOwnerState> | undefined) & AvTextFieldAdditionalProps) | undefined'}},shortcuts:{defaultValue:null,description:`Configurable quick-select shortcuts displayed alongside the calendars.
Applications determine which presets are appropriate.
When omitted, no shortcuts panel is shown.`,name:"shortcuts",required:!1,type:{name:"DateRangeShortcut[] | undefined"}},resetLabel:{defaultValue:{value:"Reset"},description:"Label for the reset/clear all action in the shortcuts panel.",name:"resetLabel",required:!1,type:{name:"string | undefined"}},minDate:{defaultValue:null,description:"Minimum selectable date. Applied to both start and end fields.",name:"minDate",required:!1,type:{name:"Dayjs | undefined"}},maxDate:{defaultValue:null,description:"Maximum selectable date. Applied to both start and end fields.",name:"maxDate",required:!1,type:{name:"Dayjs | undefined"}},disableFuture:{defaultValue:{value:"false"},description:"If `true`, dates after today are disabled.",name:"disableFuture",required:!1,type:{name:"boolean | undefined"}},disablePast:{defaultValue:{value:"false"},description:"If `true`, dates before today are disabled.",name:"disablePast",required:!1,type:{name:"boolean | undefined"}},clearable:{defaultValue:{value:"false"},description:"If `true`, shows a clear button on each date field.",name:"clearable",required:!1,type:{name:"boolean | undefined"}},onReset:{defaultValue:null,description:"Callback fired when the Reset action is triggered, clearing both dates.",name:"onReset",required:!1,type:{name:"(() => void) | undefined"}},disabled:{defaultValue:{value:"false"},description:"If `true`, the component is disabled.",name:"disabled",required:!1,type:{name:"boolean | undefined"}},readOnly:{defaultValue:{value:"false"},description:"If `true`, the component is read only.",name:"readOnly",required:!1,type:{name:"boolean | undefined"}},validateRange:{defaultValue:{value:"true"},description:"If `true`, enables built-in range validation that shows an error when\nend date is before start date.",name:"validateRange",required:!1,type:{name:"boolean | undefined"}},rangeErrorMessage:{defaultValue:{value:'"End date must be on or after start date."'},description:"Custom error message for invalid range. Only used when `validateRange` is true.",name:"rangeErrorMessage",required:!1,type:{name:"string | undefined"}}}}}catch{}const M={thisWeek:{label:"This Week",getValue:()=>({startDate:o().startOf("week"),endDate:o().endOf("week")})},lastWeek:{label:"Last Week",getValue:()=>({startDate:o().subtract(1,"week").startOf("week"),endDate:o().subtract(1,"week").endOf("week")})},last7Days:{label:"Last 7 Days",getValue:()=>({startDate:o().subtract(6,"day"),endDate:o()})},last30Days:{label:"Last 30 Days",getValue:()=>({startDate:o().subtract(29,"day"),endDate:o()})},last90Days:{label:"Last 90 Days",getValue:()=>({startDate:o().subtract(89,"day"),endDate:o()})},currentMonth:{label:"Current Month",getValue:()=>({startDate:o().startOf("month"),endDate:o().endOf("month")})},nextMonth:{label:"Next Month",getValue:()=>({startDate:o().add(1,"month").startOf("month"),endDate:o().add(1,"month").endOf("month")})},yearToDate:{label:"Year to Date",getValue:()=>({startDate:o().startOf("year"),endDate:o()})}},ca={title:"Form Components/Uncontrolled Fields/DateRangePicker",component:C,tags:["autodocs"],argTypes:{startDate:{description:"The current start date value.",control:!1},endDate:{description:"The current end date value.",control:!1},onStartDateChange:{description:"Callback fired when the start date changes.",control:!1},onEndDateChange:{description:"Callback fired when the end date changes.",control:!1},onChange:{description:"Callback fired when any date in the range changes. Provides the full range.",control:!1},startFieldProps:{description:"Props applied to the Start Date Datepicker text field."},endFieldProps:{description:"Props applied to the End Date Datepicker text field."},shortcuts:{description:"Configurable quick-select shortcuts displayed alongside the calendars.",control:!1},resetLabel:{description:"Label for the reset/clear all action in the shortcuts panel.",control:"text",table:{defaultValue:{summary:"Reset"}}},minDate:{description:"Minimum selectable date. Applied to both start and end fields.",control:!1},maxDate:{description:"Maximum selectable date. Applied to both start and end fields.",control:!1},disableFuture:{description:"If true, dates after today are disabled.",control:"boolean",table:{defaultValue:{summary:"false"}}},disablePast:{description:"If true, dates before today are disabled.",control:"boolean",table:{defaultValue:{summary:"false"}}},clearable:{description:"If true, shows a clear button on each date field.",control:"boolean",table:{defaultValue:{summary:"false"}}},onReset:{description:"Callback fired when the Reset action is triggered, clearing both dates.",control:!1},disabled:{description:"If true, the component is disabled.",control:"boolean",table:{defaultValue:{summary:"false"}}},readOnly:{description:"If true, the component is read only.",control:"boolean",table:{defaultValue:{summary:"false"}}}}},W={render:t=>{const[e,n]=r.useState(null),[s,i]=r.useState(null);return a.jsx(c,{sx:{padding:2},children:a.jsx(C,{...t,startDate:e,endDate:s,onStartDateChange:n,onEndDateChange:i})})},args:{startFieldProps:{label:"Start Date",helperText:"Select start date"},endFieldProps:{label:"End Date",helperText:"Select end date"}}},A={render:t=>{const[e,n]=r.useState(null),[s,i]=r.useState(null);return a.jsx(c,{sx:{padding:2},children:a.jsx(C,{...t,startDate:e,endDate:s,onStartDateChange:n,onEndDateChange:i})})},args:{startFieldProps:{label:"Start Date",helperText:"Select start date"},endFieldProps:{label:"End Date",helperText:"Select end date"},shortcuts:[M.thisWeek,M.lastWeek,M.last7Days,M.currentMonth,M.nextMonth]}},L={render:t=>{const[e,n]=r.useState(null),[s,i]=r.useState(null);return a.jsx(c,{sx:{padding:2},children:a.jsx(C,{...t,startDate:e,endDate:s,onStartDateChange:n,onEndDateChange:i})})},args:{startFieldProps:{label:"Start Date",helperText:"Select start date"},endFieldProps:{label:"End Date",helperText:"Select end date"},shortcuts:[{label:"Last Quarter",getValue:()=>{const t=o().subtract(3,"month").startOf("month"),e=Math.floor(t.month()/3)*3,n=t.month(e).startOf("month");return{startDate:n,endDate:n.add(2,"month").endOf("month")}}},{label:"This Quarter",getValue:()=>{const t=o(),e=Math.floor(t.month()/3)*3,n=t.month(e).startOf("month");return{startDate:n,endDate:n.add(2,"month").endOf("month")}}},{label:"Last 6 Months",getValue:()=>({startDate:o().subtract(6,"month").startOf("month"),endDate:o()})},{label:"This Year",getValue:()=>({startDate:o().startOf("year"),endDate:o().endOf("year")})},{label:"Last Year",getValue:()=>({startDate:o().subtract(1,"year").startOf("year"),endDate:o().subtract(1,"year").endOf("year")})}]}},N={render:t=>{const[e,n]=r.useState(null),[s,i]=r.useState(null);return a.jsx(c,{sx:{padding:2},children:a.jsx(C,{...t,startDate:e,endDate:s,onStartDateChange:n,onEndDateChange:i})})},args:{disableFuture:!0,startFieldProps:{label:"Start Date",helperText:"Past dates only"},endFieldProps:{label:"End Date",helperText:"Past dates only"},shortcuts:[M.last7Days,M.last30Days,M.last90Days,M.yearToDate]}},$={render:t=>{const[e,n]=r.useState(null),[s,i]=r.useState(null);return a.jsx(c,{sx:{padding:2},children:a.jsx(C,{...t,startDate:e,endDate:s,onStartDateChange:n,onEndDateChange:i})})},args:{minDate:o().subtract(1,"year"),maxDate:o().add(1,"year"),startFieldProps:{label:"Start Date",helperText:"Within the last year to next year"},endFieldProps:{label:"End Date",helperText:"Within the last year to next year"}}},z={render:t=>{const[e,n]=r.useState(o()),[s,i]=r.useState(o().add(7,"day"));return a.jsx(c,{sx:{padding:2},children:a.jsx(C,{...t,startDate:e,endDate:s,onStartDateChange:n,onEndDateChange:i})})},args:{clearable:!0,startFieldProps:{label:"Start Date"},endFieldProps:{label:"End Date"}}},Q={render:()=>{const t=o(),e=o().add(7,"day");return a.jsxs(c,{sx:{padding:2},children:[a.jsx(c,{sx:{mb:4},children:a.jsx(C,{startDate:t,endDate:e,onStartDateChange:()=>{},onEndDateChange:()=>{},startFieldProps:{label:"Disabled Start"},endFieldProps:{label:"Disabled End"},disabled:!0})}),a.jsx(c,{children:a.jsx(C,{startDate:t,endDate:e,onStartDateChange:()=>{},onEndDateChange:()=>{},startFieldProps:{label:"Read-Only Start"},endFieldProps:{label:"Read-Only End"},readOnly:!0})})]})}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source},description:{story:"Basic DateRangePicker with two independent date fields and a shared dual calendar.",...W.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source},description:{story:"DateRangePicker with configurable quick-select shortcuts alongside the calendars.",...A.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source},description:{story:"DateRangePicker with custom application-defined presets. Applications can create any shortcut\nusing the `DateRangeShortcut` type — they are not limited to the built-in presets.",...L.parameters?.docs?.description}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source},description:{story:"DateRangePicker with future dates disabled — only past dates are selectable.",...N.parameters?.docs?.description}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:"DateRangePicker with min/max date constraints.",...$.parameters?.docs?.description}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source},description:{story:"DateRangePicker with clearable fields.",...z.parameters?.docs?.description}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source},description:{story:"Shows disabled and read-only states.",...Q.parameters?.docs?.description}}};const ua=["_DateRangePicker","_WithShortcuts","_CustomPresets","_PastDatesOnly","_WithMinMaxDates","_Clearable","_States"];export{z as _Clearable,L as _CustomPresets,W as _DateRangePicker,N as _PastDatesOnly,Q as _States,$ as _WithMinMaxDates,A as _WithShortcuts,ua as __namedExportsOrder,ca as default};
