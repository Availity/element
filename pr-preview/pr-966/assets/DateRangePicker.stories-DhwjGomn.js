import{j as a,r,d as o,i as ke}from"./iframe-SJQ6Y9Dh.js";import{B as u,S as G,G as Z}from"./index-rKZfAc4l.js";import{P as Ce}from"./index-CIiV7ups.js";import{P as Pe}from"./Tooltip-aVg46L90.js";import{D as ne}from"./Datepicker-DMzkbvJZ.js";import{k as je,T as re,f as se,N as ve}from"./index-B2OizG19.js";import{T as le}from"./index-D7XTPNLn.js";import{D as Me}from"./index-xjTigSj6.js";import{Y as oe,a as de,P as ie}from"./DatePicker-BcpCr_v8.js";import{B as ce}from"./index-BGTSn0nv.js";import{F as Ye}from"./Fade-DwNNF2Gi.js";import{C as Ee}from"./ClickAwayListener-Bcncrv_R.js";import"./preload-helper-PPVm8Dsz.js";import"./Box-DjH9n2oW.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./generateUtilityClass-BtcU_pBl.js";import"./Grid-B20-p7Ho.js";import"./useTheme-B4s9SW2M.js";import"./isMuiElement-DYehtzUv.js";import"./styled-Dwmav77D.js";import"./styled-B0GV7rzD.js";import"./Stack-CAeT3NaX.js";import"./Container-CdeZXidD.js";import"./Paper-HZfeyB_d.js";import"./memoTheme-CoBKQtLZ.js";import"./useSlot-BlnQAdvn.js";import"./mergeSlotProps-Cr_Nm17I.js";import"./useForkRef-Ddmm4oue.js";import"./useTimeout-CZ4mTec5.js";import"./useControlled-Dkd2B2B9.js";import"./useEventCallback-B3NVY_QE.js";import"./getReactElementRef-BailgHSH.js";import"./Portal-B2qG-P6_.js";import"./utils-g4Wolpao.js";import"./TransitionGroupContext-C9oUDMrP.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BkJxzfK_.js";import"./isFocusVisible-B8k4qzLc.js";import"./PickersTextField-BA-i4alU.js";import"./index-BK0sDuFW.js";import"./index-MVgG_W0q.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-LJrknFwU.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DT4WKKua.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-DlCjWH9Z.js";import"./SelectFocusSourceContext-8xCpZ4zC.js";import"./Popover-BgtX10eU.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-7fE_Rg_u.js";import"./debounce-Be36O1Ab.js";import"./Modal-Ctj-234A.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-Bx7vb7FH.js";import"./List-CJvVa9BE.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-DpK9xm01.js";import"./SvgIcon-9_xZ9h0C.js";import"./OutlinedInput-BUfsVBBF.js";import"./FormHelperText-BQcTCbig.js";import"./FormControlLabel-BX_LkErB.js";import"./Typography-BxRv51-4.js";import"./Switch-DM7A6xua.js";import"./SwitchBase-D8SgHbG6.js";import"./ButtonBase-CQDtJEfj.js";import"./Radio-CvCJl2gS.js";import"./RadioGroup-B1pfAD7N.js";import"./FormGroup-DGVqYa7F.js";import"./Divider-CSkhzN4H.js";import"./dividerClasses-qU9lkgJy.js";import"./useMobilePicker-Cie_Uvsy.js";import"./index-BOssz2Yf.js";import"./TextField-YmQQsIf2.js";import"./FormControl-DxIytvxs.js";import"./InputAdornment-DF_ZLlt5.js";import"./IconButton-XDYe2lcj.js";import"./CircularProgress-D_I6sBxJ.js";import"./Dialog-CATzv_UW.js";import"./DialogContext-Cboir6Yf.js";import"./DialogContent-ffpnn86X.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./Button-BoJOtpds.js";import"./DialogActions-Bunqlyzo.js";import"./ListItem-BIh94cQB.js";import"./Chip-Dz2ofD0y.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";var Re=({children:t,...e})=>a.jsx(Pe,{...e,children:t});const we=t=>{const{day:e,startDate:n,endDate:s,selected:i,outsideCurrentMonth:c,...h}=t;if(c)return a.jsx(ie,{...h,day:e,outsideCurrentMonth:c,selected:!1});const f=n!=null&&e.isSame(n,"day"),P=s!=null&&e.isSame(s,"day"),D=n!=null&&s!=null&&(e.isAfter(n,"day")||e.isSame(n,"day"))&&(e.isBefore(s,"day")||e.isSame(s,"day")),m=D&&!f&&!P,g=e.day(),b=g===0,M=g===6,F="action.selected",S="primary.main",y="50%",O=()=>{if(f&&P)return y;if(f)return`${y} 0 0 ${y}`;if(P)return`0 ${y} ${y} 0`;if(m){const E=b?y:"0",R=M?y:"0";return`${E} ${R} ${R} ${E}`}return"0"};return a.jsx(u,{sx:{position:"relative",...D&&{backgroundColor:F,borderRadius:O()}},children:a.jsx(ie,{...h,day:e,outsideCurrentMonth:!1,selected:f||P,sx:{...f||P?{"&.Mui-selected":{backgroundColor:S,color:"primary.contrastText","&:hover":{backgroundColor:"primary.dark"},"&:focus":{backgroundColor:S}}}:{}}})})},ue=()=>null,ee=({startDate:t,endDate:e,onStartDateChange:n,onEndDateChange:s,minDate:i,maxDate:c,disableFuture:h=!1,disablePast:f=!1,activeField:P,onActiveFieldChange:D})=>{const[m,g]=r.useState(()=>t?t.startOf("month"):o().startOf("month")),[b,M]=r.useState(()=>t?t.add(1,"month").startOf("month"):o().add(1,"month").startOf("month")),[F,S]=r.useState("none"),y=r.useCallback(()=>{g(d=>d.subtract(1,"month")),M(d=>d.subtract(1,"month"))},[]),O=r.useCallback(()=>{g(d=>d.add(1,"month")),M(d=>d.add(1,"month"))},[]),E=r.useCallback(()=>{S(d=>d==="left"?"none":"left")},[]),R=r.useCallback(()=>{S(d=>d==="right"?"none":"right")},[]),V=r.useCallback(d=>{g(T=>T.year(d.year())),S("none")},[]),X=r.useCallback(d=>{M(T=>T.year(d.year())),S("none")},[]),q=r.useCallback(d=>{d&&(P==="start"?(n(d),e&&d.isAfter(e,"day")&&s(null),D("end")):t&&d.isBefore(t,"day")?(n(d),s(null),D("end")):s(d))},[P,t,e,n,s,D]),_={width:"310px","& .MuiDayCalendar-header":{paddingBottom:"12px"}},B={width:"310px"},H=r.useCallback(d=>a.jsx(we,{...d,startDate:t,endDate:e}),[t,e]),j=F==="left",J=F==="right",v={display:"inline-flex",alignItems:"center",gap:.5,border:"none",background:"none",cursor:"pointer",borderRadius:1,px:.5,py:.25};return a.jsxs(u,{children:[a.jsxs(G,{direction:"row",alignItems:"center",sx:{pt:2,px:1},children:[a.jsx(u,{component:"button",onClick:y,"aria-label":"Previous month",sx:{display:"inline-flex",alignItems:"center",border:"none",background:"none",cursor:"pointer",p:.5},children:a.jsx(je,{sx:{color:"secondary.main",width:16,height:16}})}),a.jsx(u,{sx:{flex:1,display:"flex",justifyContent:"center"},children:a.jsxs(u,{component:"button",onClick:E,"aria-label":`${m.format("MMMM YYYY")}, click to select year`,sx:v,children:[a.jsx(le,{variant:"subtitle1",component:"span",sx:{fontWeight:400,fontFamily:"Arial, sans-serif",fontSize:"16px",color:"#000000DE"},children:m.format("MMMM YYYY")}),j?a.jsx(re,{fontSize:"xsmall"}):a.jsx(se,{fontSize:"xsmall"})]})}),a.jsx(u,{sx:{flex:1,display:"flex",justifyContent:"center"},children:a.jsxs(u,{component:"button",onClick:R,"aria-label":`${b.format("MMMM YYYY")}, click to select year`,sx:v,children:[a.jsx(le,{variant:"subtitle1",component:"span",sx:{fontWeight:400,fontFamily:"Arial, sans-serif",fontSize:"16px",color:"#000000DE"},children:b.format("MMMM YYYY")}),J?a.jsx(re,{fontSize:"xsmall"}):a.jsx(se,{fontSize:"xsmall"})]})}),a.jsx(u,{component:"button",onClick:O,"aria-label":"Next month",sx:{display:"inline-flex",alignItems:"center",border:"none",background:"none",cursor:"pointer",p:.5},children:a.jsx(ve,{sx:{color:"secondary.main",width:16,height:16}})})]}),a.jsxs(G,{direction:"row",spacing:1,sx:{px:1,pb:2},children:[j?a.jsx(oe,{value:m,onChange:V,minDate:i,maxDate:c,disableFuture:h,disablePast:f,sx:B}):a.jsx(de,{value:null,onChange:q,referenceDate:m,onMonthChange:d=>g(d),minDate:i,maxDate:c,disableFuture:h,disablePast:f,slots:{day:H,calendarHeader:ue},sx:_,dayOfWeekFormatter:d=>d.format("dd"),views:["day"]},m.format("YYYY-MM")),a.jsx(Me,{orientation:"vertical",flexItem:!0}),J?a.jsx(oe,{value:b,onChange:X,minDate:i,maxDate:c,disableFuture:h,disablePast:f,sx:B}):a.jsx(de,{value:null,onChange:q,referenceDate:b,onMonthChange:d=>M(d),minDate:i,maxDate:c,disableFuture:h,disablePast:f,slots:{day:H,calendarHeader:ue},sx:_,dayOfWeekFormatter:d=>d.format("dd"),views:["day"]},b.format("YYYY-MM"))]})]})};try{ee.displayName="DualCalendar",ee.__docgenInfo={description:"",displayName:"DualCalendar",props:{startDate:{defaultValue:null,description:"The current start date.",name:"startDate",required:!0,type:{name:"Dayjs | null"}},endDate:{defaultValue:null,description:"The current end date.",name:"endDate",required:!0,type:{name:"Dayjs | null"}},onStartDateChange:{defaultValue:null,description:"Callback fired when the start date changes.",name:"onStartDateChange",required:!0,type:{name:"(date: Dayjs | null) => void"}},onEndDateChange:{defaultValue:null,description:"Callback fired when the end date changes.",name:"onEndDateChange",required:!0,type:{name:"(date: Dayjs | null) => void"}},minDate:{defaultValue:null,description:"Minimum selectable date.",name:"minDate",required:!1,type:{name:"Dayjs | undefined"}},maxDate:{defaultValue:null,description:"Maximum selectable date.",name:"maxDate",required:!1,type:{name:"Dayjs | undefined"}},disableFuture:{defaultValue:{value:"false"},description:"If `true`, dates after today are disabled.",name:"disableFuture",required:!1,type:{name:"boolean | undefined"}},disablePast:{defaultValue:{value:"false"},description:"If `true`, dates before today are disabled.",name:"disablePast",required:!1,type:{name:"boolean | undefined"}},activeField:{defaultValue:null,description:"Which field is currently being edited — drives which date gets updated on calendar click.",name:"activeField",required:!0,type:{name:'"end" | "start"'}},onActiveFieldChange:{defaultValue:null,description:"Callback fired when the active field changes.",name:"onActiveFieldChange",required:!0,type:{name:'(field: "end" | "start") => void'}}}}}catch{}const te=({shortcuts:t,onShortcutSelect:e,onReset:n,resetLabel:s="Reset",resetDisabled:i=!1})=>a.jsxs(G,{spacing:1,sx:{minWidth:"140px",padding:2},role:"group","aria-label":"Date range shortcuts",children:[t.map(c=>a.jsx(ce,{color:"tertiary",size:"medium",onClick:()=>e(c.getValue()),sx:{justifyContent:"center",whiteSpace:"nowrap",border:"1px solid",borderColor:"secondary.main",color:"secondary.main",fontFamily:"Arial, sans-serif",fontWeight:700,fontSize:"14px"},children:c.label},c.label)),a.jsx(ce,{color:"primary",size:"medium",onClick:n,disabled:i,"aria-label":s,sx:{mt:1,textTransform:"none","&.Mui-disabled":{backgroundColor:"action.disabledBackground",color:"action.disabled"}},children:s})]});try{te.displayName="DateRangeShortcuts",te.__docgenInfo={description:"",displayName:"DateRangeShortcuts",props:{shortcuts:{defaultValue:null,description:"Array of shortcut definitions to display.",name:"shortcuts",required:!0,type:{name:"DateRangeShortcut[]"}},onShortcutSelect:{defaultValue:null,description:"Callback fired when a shortcut is selected.",name:"onShortcutSelect",required:!0,type:{name:"(range: DateRange) => void"}},onReset:{defaultValue:null,description:"Callback fired when the reset action is triggered.",name:"onReset",required:!0,type:{name:"() => void"}},resetLabel:{defaultValue:{value:"Reset"},description:"Label for the reset action.",name:"resetLabel",required:!1,type:{name:"string | undefined"}},resetDisabled:{defaultValue:{value:"false"},description:"If `true`, the reset button is disabled (e.g. when no dates are selected).",name:"resetDisabled",required:!1,type:{name:"boolean | undefined"}}}}}catch{}o.extend(ke);const Fe=["MM/DD/YYYY","M/D/YYYY","MM/DD/YY","M/D/YY","MM-DD-YYYY","M-D-YYYY","MM-DD-YY","M-D-YY","YYYY-MM-DD"],pe=t=>{const e=t.trim();if(!e)return{valid:!1,error:"No date value provided."};for(const n of Fe){const s=o(e,n,!0);if(s.isValid())return s.year()<=0?{valid:!1,error:"Invalid year. Year must be greater than 0."}:{valid:!0,date:s}}return/\b0000\b/.test(e)?{valid:!1,error:"Invalid year. Year must be greater than 0."}:{valid:!1,error:"Unable to interpret the pasted date. Use MM/DD/YYYY format."}},U=(t,e)=>t?t.isValid()?t.year()<=0?"Invalid year. Year must be greater than 0.":e?.disableFuture&&t.isAfter(o(),"day")?"Date cannot be in the future.":e?.disablePast&&t.isBefore(o(),"day")?"Date cannot be in the past.":e?.minDate&&t.isBefore(e.minDate,"day")?`Date must be on or after ${e.minDate.format("MM/DD/YYYY")}.`:e?.maxDate&&t.isAfter(e.maxDate,"day")?`Date must be on or before ${e.maxDate.format("MM/DD/YYYY")}.`:null:"Enter a valid date.":null,Oe=(t,e)=>!t||!e?null:e.isBefore(t,"day")?"End date must be on or after start date.":null,C=({startDate:t,endDate:e,onStartDateChange:n,onEndDateChange:s,onChange:i,startFieldProps:c,endFieldProps:h,shortcuts:f,resetLabel:P="Reset",minDate:D,maxDate:m,disableFuture:g=!1,disablePast:b=!1,clearable:M=!1,onReset:F,disabled:S=!1,readOnly:y=!1,validateRange:O=!0,rangeErrorMessage:E})=>{const[R,V]=r.useState(!1),[X,q]=r.useState("start"),_=r.useRef(null),B=r.useRef(null),[H,j]=r.useState(null),[J,v]=r.useState(null),d=r.useMemo(()=>{if(!O)return null;const l=Oe(t,e);return l&&E?E:l},[t,e,O,E]),T=H??null,ae=J??d??null,p=r.useCallback(l=>{i?.(l)},[i]),w=r.useMemo(()=>({minDate:D,maxDate:m,disableFuture:g,disablePast:b}),[D,m,g,b]),me=r.useCallback(l=>{const x=U(l,w);j(x),x||(n(l),p({startDate:l,endDate:e}))},[n,e,p,w]),he=r.useCallback(l=>{const x=U(l,w);v(x),x||(s(l),p({startDate:t,endDate:l}))},[s,t,p,w]),fe=r.useCallback(()=>{n(null),s(null),j(null),v(null),p({startDate:null,endDate:null}),F?.()},[n,s,p,F]),De=r.useCallback(l=>{n(l.startDate),s(l.endDate),j(null),v(null),p(l),V(!1)},[n,s,p]),ye=r.useCallback(l=>{j(null),n(l),p({startDate:l,endDate:e})},[n,e,p]),ge=r.useCallback(l=>{v(null),s(l),p({startDate:t,endDate:l})},[s,t,p]),be=r.useCallback(l=>{const x=l.clipboardData.getData("text");if(!x)return;l.preventDefault();const k=pe(x);if(k.valid){const I=U(k.date,{...w,maxDate:e??m});I?j(I):(j(null),n(k.date),p({startDate:k.date,endDate:e}))}else j(k.error)},[n,e,m,p,w]),xe=r.useCallback(l=>{const x=l.clipboardData.getData("text");if(!x)return;l.preventDefault();const k=pe(x);if(k.valid){const I=U(k.date,{...w,minDate:t??D});I?v(I):(v(null),s(k.date),p({startDate:t,endDate:k.date}))}else v(k.error)},[s,t,D,p,w]),K=r.useCallback(l=>{S||y||(q(l),V(!0))},[S,y]),Se=r.useCallback(l=>{_.current?.contains(l.target)||V(!1)},[]);return r.useEffect(()=>{const l=x=>{x.key==="Escape"&&R&&V(!1)};return document.addEventListener("keydown",l),()=>document.removeEventListener("keydown",l)},[R]),a.jsxs(u,{ref:_,children:[a.jsxs(Z,{container:!0,spacing:2,ref:B,children:[a.jsx(Z,{size:{xs:12,sm:6},children:a.jsx("div",{onPaste:be,children:a.jsx(ne,{value:t,onChange:me,FieldProps:{label:"Start Date",...c,error:!!T||c?.error,helperText:T??c?.helperText,inputProps:{...c?.inputProps,onFocus:()=>K("start"),"aria-label":c?.inputProps?.["aria-label"]??c?.label?.toString()??"Start Date"}},minDate:D,maxDate:e??m??void 0,disableFuture:g,disablePast:b,clearable:M,disabled:S,readOnly:y,open:!1,onOpen:()=>K("start"),onClose:()=>{}})})}),a.jsx(Z,{size:{xs:12,sm:6},children:a.jsx("div",{onPaste:xe,children:a.jsx(ne,{value:e,onChange:he,FieldProps:{label:"End Date",...h,error:!!ae||h?.error,helperText:ae??h?.helperText,inputProps:{...h?.inputProps,onFocus:()=>K("end"),"aria-label":h?.inputProps?.["aria-label"]??h?.label?.toString()??"End Date"}},minDate:t??D??void 0,maxDate:m,disableFuture:g,disablePast:b,clearable:M,disabled:S,readOnly:y,open:!1,onOpen:()=>K("end"),onClose:()=>{}})})})]}),a.jsx(Re,{open:R,anchorEl:B.current,placement:"bottom-start",transition:!0,sx:{zIndex:"modal"},role:"dialog","aria-label":"Date range calendar",children:({TransitionProps:l})=>a.jsx(Ye,{...l,timeout:200,children:a.jsx("div",{children:a.jsx(Ee,{onClickAway:Se,children:a.jsx(Ce,{elevation:0,sx:{marginTop:"4px",overflow:"hidden",border:"none",boxShadow:"0px 5px 5px -3px #00000033, 0px 8px 10px 1px #00000033, 0px 3px 14px 2px #0000001F"},children:a.jsxs(G,{direction:"row",children:[f&&f.length>0&&a.jsx(te,{shortcuts:f,onShortcutSelect:De,onReset:fe,resetLabel:P,resetDisabled:t==null&&e==null}),a.jsx(ee,{startDate:t,endDate:e,onStartDateChange:ye,onEndDateChange:ge,minDate:D,maxDate:m,disableFuture:g,disablePast:b,activeField:X,onActiveFieldChange:q})]})})})})})})]})};try{C.displayName="DateRangePicker",C.__docgenInfo={description:"",displayName:"DateRangePicker",props:{startDate:{defaultValue:null,description:"The current start date value.",name:"startDate",required:!0,type:{name:"Dayjs | null"}},endDate:{defaultValue:null,description:"The current end date value.",name:"endDate",required:!0,type:{name:"Dayjs | null"}},onStartDateChange:{defaultValue:null,description:"Callback fired when the start date changes.",name:"onStartDateChange",required:!0,type:{name:"(date: Dayjs | null) => void"}},onEndDateChange:{defaultValue:null,description:"Callback fired when the end date changes.",name:"onEndDateChange",required:!0,type:{name:"(date: Dayjs | null) => void"}},onChange:{defaultValue:null,description:"Callback fired when any date in the range changes. Provides the full range.",name:"onChange",required:!1,type:{name:"((range: DateRange) => void) | undefined"}},startFieldProps:{defaultValue:null,description:"Props applied to the Start Date `Datepicker` text field.",name:"startFieldProps",required:!1,type:{name:'((SlotComponentPropsFromProps<Omit<TextFieldProps, "onKeyDown"> | PickersTextFieldProps, {}, FieldOwnerState> | undefined) & AvTextFieldAdditionalProps) | undefined'}},endFieldProps:{defaultValue:null,description:"Props applied to the End Date `Datepicker` text field.",name:"endFieldProps",required:!1,type:{name:'((SlotComponentPropsFromProps<Omit<TextFieldProps, "onKeyDown"> | PickersTextFieldProps, {}, FieldOwnerState> | undefined) & AvTextFieldAdditionalProps) | undefined'}},shortcuts:{defaultValue:null,description:`Configurable quick-select shortcuts displayed alongside the calendars.
Applications determine which presets are appropriate.
When omitted, no shortcuts panel is shown.`,name:"shortcuts",required:!1,type:{name:"DateRangeShortcut[] | undefined"}},resetLabel:{defaultValue:{value:"Reset"},description:"Label for the reset/clear all action in the shortcuts panel.",name:"resetLabel",required:!1,type:{name:"string | undefined"}},minDate:{defaultValue:null,description:"Minimum selectable date. Applied to both start and end fields.",name:"minDate",required:!1,type:{name:"Dayjs | undefined"}},maxDate:{defaultValue:null,description:"Maximum selectable date. Applied to both start and end fields.",name:"maxDate",required:!1,type:{name:"Dayjs | undefined"}},disableFuture:{defaultValue:{value:"false"},description:"If `true`, dates after today are disabled.",name:"disableFuture",required:!1,type:{name:"boolean | undefined"}},disablePast:{defaultValue:{value:"false"},description:"If `true`, dates before today are disabled.",name:"disablePast",required:!1,type:{name:"boolean | undefined"}},clearable:{defaultValue:{value:"false"},description:"If `true`, shows a clear button on each date field.",name:"clearable",required:!1,type:{name:"boolean | undefined"}},onReset:{defaultValue:null,description:"Callback fired when the Reset action is triggered, clearing both dates.",name:"onReset",required:!1,type:{name:"(() => void) | undefined"}},disabled:{defaultValue:{value:"false"},description:"If `true`, the component is disabled.",name:"disabled",required:!1,type:{name:"boolean | undefined"}},readOnly:{defaultValue:{value:"false"},description:"If `true`, the component is read only.",name:"readOnly",required:!1,type:{name:"boolean | undefined"}},validateRange:{defaultValue:{value:"true"},description:"If `true`, enables built-in range validation that shows an error when\nend date is before start date.",name:"validateRange",required:!1,type:{name:"boolean | undefined"}},rangeErrorMessage:{defaultValue:{value:'"End date must be on or after start date."'},description:"Custom error message for invalid range. Only used when `validateRange` is true.",name:"rangeErrorMessage",required:!1,type:{name:"string | undefined"}}}}}catch{}const Y={thisWeek:{label:"This Week",getValue:()=>({startDate:o().startOf("week"),endDate:o().endOf("week")})},lastWeek:{label:"Last Week",getValue:()=>({startDate:o().subtract(1,"week").startOf("week"),endDate:o().subtract(1,"week").endOf("week")})},last7Days:{label:"Last 7 Days",getValue:()=>({startDate:o().subtract(6,"day"),endDate:o()})},last30Days:{label:"Last 30 Days",getValue:()=>({startDate:o().subtract(29,"day"),endDate:o()})},last90Days:{label:"Last 90 Days",getValue:()=>({startDate:o().subtract(89,"day"),endDate:o()})},currentMonth:{label:"Current Month",getValue:()=>({startDate:o().startOf("month"),endDate:o().endOf("month")})},nextMonth:{label:"Next Month",getValue:()=>({startDate:o().add(1,"month").startOf("month"),endDate:o().add(1,"month").endOf("month")})},yearToDate:{label:"Year to Date",getValue:()=>({startDate:o().startOf("year"),endDate:o()})}},fa={title:"Form Components/Uncontrolled Fields/DateRangePicker",component:C,tags:["autodocs"],argTypes:{startDate:{description:"The current start date value.",control:!1},endDate:{description:"The current end date value.",control:!1},onStartDateChange:{description:"Callback fired when the start date changes.",control:!1},onEndDateChange:{description:"Callback fired when the end date changes.",control:!1},onChange:{description:"Callback fired when any date in the range changes. Provides the full range.",control:!1},startFieldProps:{description:"Props applied to the Start Date Datepicker text field."},endFieldProps:{description:"Props applied to the End Date Datepicker text field."},shortcuts:{description:"Configurable quick-select shortcuts displayed alongside the calendars.",control:!1},resetLabel:{description:"Label for the reset/clear all action in the shortcuts panel.",control:"text",table:{defaultValue:{summary:"Reset"}}},minDate:{description:"Minimum selectable date. Applied to both start and end fields.",control:!1},maxDate:{description:"Maximum selectable date. Applied to both start and end fields.",control:!1},disableFuture:{description:"If true, dates after today are disabled.",control:"boolean",table:{defaultValue:{summary:"false"}}},disablePast:{description:"If true, dates before today are disabled.",control:"boolean",table:{defaultValue:{summary:"false"}}},clearable:{description:"If true, shows a clear button on each date field.",control:"boolean",table:{defaultValue:{summary:"false"}}},onReset:{description:"Callback fired when the Reset action is triggered, clearing both dates.",control:!1},disabled:{description:"If true, the component is disabled.",control:"boolean",table:{defaultValue:{summary:"false"}}},readOnly:{description:"If true, the component is read only.",control:"boolean",table:{defaultValue:{summary:"false"}}}}},W={render:t=>{const[e,n]=r.useState(null),[s,i]=r.useState(null);return a.jsx(u,{sx:{padding:2},children:a.jsx(C,{...t,startDate:e,endDate:s,onStartDateChange:n,onEndDateChange:i})})},args:{startFieldProps:{label:"Start Date",helperText:"Select start date"},endFieldProps:{label:"End Date",helperText:"Select end date"}}},A={render:t=>{const[e,n]=r.useState(null),[s,i]=r.useState(null);return a.jsx(u,{sx:{padding:2},children:a.jsx(C,{...t,startDate:e,endDate:s,onStartDateChange:n,onEndDateChange:i})})},args:{startFieldProps:{label:"Start Date",helperText:"Select start date"},endFieldProps:{label:"End Date",helperText:"Select end date"},shortcuts:[Y.thisWeek,Y.lastWeek,Y.last7Days,Y.currentMonth,Y.nextMonth]}},L={render:t=>{const[e,n]=r.useState(null),[s,i]=r.useState(null);return a.jsx(u,{sx:{padding:2},children:a.jsx(C,{...t,startDate:e,endDate:s,onStartDateChange:n,onEndDateChange:i})})},args:{startFieldProps:{label:"Start Date",helperText:"Select start date"},endFieldProps:{label:"End Date",helperText:"Select end date"},shortcuts:[{label:"Last Quarter",getValue:()=>{const t=o().subtract(3,"month").startOf("month"),e=Math.floor(t.month()/3)*3,n=t.month(e).startOf("month");return{startDate:n,endDate:n.add(2,"month").endOf("month")}}},{label:"This Quarter",getValue:()=>{const t=o(),e=Math.floor(t.month()/3)*3,n=t.month(e).startOf("month");return{startDate:n,endDate:n.add(2,"month").endOf("month")}}},{label:"Last 6 Months",getValue:()=>({startDate:o().subtract(6,"month").startOf("month"),endDate:o()})},{label:"This Year",getValue:()=>({startDate:o().startOf("year"),endDate:o().endOf("year")})},{label:"Last Year",getValue:()=>({startDate:o().subtract(1,"year").startOf("year"),endDate:o().subtract(1,"year").endOf("year")})}]}},N={render:t=>{const[e,n]=r.useState(null),[s,i]=r.useState(null);return a.jsx(u,{sx:{padding:2},children:a.jsx(C,{...t,startDate:e,endDate:s,onStartDateChange:n,onEndDateChange:i})})},args:{disableFuture:!0,startFieldProps:{label:"Start Date",helperText:"Past dates only"},endFieldProps:{label:"End Date",helperText:"Past dates only"},shortcuts:[Y.last7Days,Y.last30Days,Y.last90Days,Y.yearToDate]}},$={render:t=>{const[e,n]=r.useState(null),[s,i]=r.useState(null);return a.jsx(u,{sx:{padding:2},children:a.jsx(C,{...t,startDate:e,endDate:s,onStartDateChange:n,onEndDateChange:i})})},args:{minDate:o().subtract(1,"year"),maxDate:o().add(1,"year"),startFieldProps:{label:"Start Date",helperText:"Within the last year to next year"},endFieldProps:{label:"End Date",helperText:"Within the last year to next year"}}},z={render:t=>{const[e,n]=r.useState(o()),[s,i]=r.useState(o().add(7,"day"));return a.jsx(u,{sx:{padding:2},children:a.jsx(C,{...t,startDate:e,endDate:s,onStartDateChange:n,onEndDateChange:i})})},args:{clearable:!0,startFieldProps:{label:"Start Date"},endFieldProps:{label:"End Date"}}},Q={render:()=>{const t=o(),e=o().add(7,"day");return a.jsxs(u,{sx:{padding:2},children:[a.jsx(u,{sx:{mb:4},children:a.jsx(C,{startDate:t,endDate:e,onStartDateChange:()=>{},onEndDateChange:()=>{},startFieldProps:{label:"Disabled Start"},endFieldProps:{label:"Disabled End"},disabled:!0})}),a.jsx(u,{children:a.jsx(C,{startDate:t,endDate:e,onStartDateChange:()=>{},onEndDateChange:()=>{},startFieldProps:{label:"Read-Only Start"},endFieldProps:{label:"Read-Only End"},readOnly:!0})})]})}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source},description:{story:"Shows disabled and read-only states.",...Q.parameters?.docs?.description}}};const Da=["_DateRangePicker","_WithShortcuts","_CustomPresets","_PastDatesOnly","_WithMinMaxDates","_Clearable","_States"];export{z as _Clearable,L as _CustomPresets,W as _DateRangePicker,N as _PastDatesOnly,Q as _States,$ as _WithMinMaxDates,A as _WithShortcuts,Da as __namedExportsOrder,fa as default};
