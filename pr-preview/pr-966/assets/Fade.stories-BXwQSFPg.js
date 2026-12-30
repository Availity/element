import{j as n,r as s}from"./iframe-_V_tPNbu.js";import{b as m}from"./index-BZi_tREQ.js";import{F as d}from"./Fade-SEoU5HN8.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Dc02vfgU.js";import"./IconButton-fLRJFJQt.js";import"./memoTheme-CsHmMPUE.js";import"./styled-BH-daXV_.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./ButtonBase-CVpEpMG8.js";import"./useTimeout-DYSSCi7u.js";import"./TransitionGroupContext-fJVsnzoj.js";import"./useForkRef-DXb_IRe8.js";import"./useEventCallback-CtuUkkIn.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-Ws0NZtD9.js";import"./Tooltip-CvZjbELS.js";import"./useTheme-CQICXBr8.js";import"./useSlot-B6UVnGSk.js";import"./mergeSlotProps-BfGnA3L-.js";import"./useControlled-y3onKYkc.js";import"./getReactElementRef-BWC7vJWY.js";import"./Portal-BMA4MY9e.js";import"./utils-C1fWSyf-.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BfaVqLJV.js";import"./Button-2sGgSvHd.js";import"./index-68H6Ox86.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-y-AU92L8.js";import"./Alert-Dg_R_eTZ.js";import"./createSvgIcon-C6pKBq18.js";import"./Close-CtQ6fw8m.js";import"./Paper-CnaATFIE.js";import"./AlertTitle-PdN-k_i7.js";import"./Typography-CYtYx1x6.js";const i=e=>n.jsx(d,{...e});try{i.displayName="Fade",i.__docgenInfo={description:"",displayName:"Fade",props:{appear:{defaultValue:{value:"true"},description:"Perform the enter transition when it first mounts if `in` is also `true`.\nSet this to `false` to disable this behavior.",name:"appear",required:!1,type:{name:"boolean | undefined"}},children:{defaultValue:null,description:"A single child content element.",name:"children",required:!0,type:{name:"ReactElement<unknown, any>"}},easing:{defaultValue:null,description:`The transition timing function.
You may specify a single easing or a object containing enter and exit values.`,name:"easing",required:!1,type:{name:"string | { enter?: string | undefined; exit?: string | undefined; } | undefined"}},in:{defaultValue:null,description:"If `true`, the component will transition in.",name:"in",required:!1,type:{name:"boolean | undefined"}},ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<unknown> | undefined"}},timeout:{defaultValue:{value:`{
enter: theme.transitions.duration.enteringScreen,
exit: theme.transitions.duration.leavingScreen,
}`},description:`The duration for the transition, in milliseconds.
You may specify a single timeout for all transitions, or individually with an object.`,name:"timeout",required:!1,type:{name:"number | { appear?: number | undefined; enter?: number | undefined; exit?: number | undefined; } | { appear?: number | undefined; enter?: number | undefined; exit?: number | undefined; } | undefined"}}}}}catch{}const Q={title:"Components/Transitions/Fade",component:i,tags:["autodocs"],parameters:{docs:{description:{component:"Expand from the start edge of the child element."}}}},t={render:e=>{const[o,r]=s.useState(!0),a=()=>{r(!1),setTimeout(()=>r(!0),1e3)};return n.jsx(i,{in:o,...e,children:n.jsx("div",{children:n.jsx(m,{onClose:a,children:"Dismissable Alert"})})})}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: (args: FadeProps) => {
    const [visible, setVisible] = useState(true);
    const onClose = () => {
      setVisible(false);
      setTimeout(() => setVisible(true), 1000);
    };
    return <Fade in={visible} {...args}>
        <div>
          <Alert onClose={onClose}>Dismissable Alert</Alert>
        </div>
      </Fade>;
  }
}`,...t.parameters?.docs?.source}}};const U=["_Fade"];export{t as _Fade,U as __namedExportsOrder,Q as default};
