import{j as n,r as s}from"./iframe-DPIDBWck.js";import{b as m}from"./index-DCgVg5en.js";import{F as d}from"./Fade-DSnDEZAS.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CNxBg9jV.js";import"./IconButton-Cb32zzHX.js";import"./memoTheme-DBsPLnub.js";import"./styled-CdpRYkrV.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./ButtonBase-CNUxOkgm.js";import"./useTimeout-Ce_hDtSe.js";import"./TransitionGroupContext-sGITzTat.js";import"./useForkRef-CjOgD4uQ.js";import"./useEventCallback-Cvcn2nIi.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BUxW8qxJ.js";import"./Tooltip-DJPXIvPn.js";import"./useTheme-BOBtT2jy.js";import"./useSlot-BZY-O9bF.js";import"./mergeSlotProps-ClqQSdZP.js";import"./useControlled-bGz3rx1x.js";import"./getReactElementRef-Bu5ztPH_.js";import"./Portal-BnIuM8fI.js";import"./utils-BfQMhbrI.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BxoN6Ngi.js";import"./Button-C0W4qkW3.js";import"./index-DTOgLFp5.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Ba4eDOO_.js";import"./Alert-Biv4yd78.js";import"./createSvgIcon-DmMIJ1cz.js";import"./Close-zRE-eBJv.js";import"./Paper-DItThqQR.js";import"./AlertTitle-m80r1b8m.js";import"./Typography-Cf-IzA9C.js";const i=e=>n.jsx(d,{...e});try{i.displayName="Fade",i.__docgenInfo={description:"",displayName:"Fade",props:{appear:{defaultValue:{value:"true"},description:"Perform the enter transition when it first mounts if `in` is also `true`.\nSet this to `false` to disable this behavior.",name:"appear",required:!1,type:{name:"boolean | undefined"}},children:{defaultValue:null,description:"A single child content element.",name:"children",required:!0,type:{name:"ReactElement<unknown, any>"}},easing:{defaultValue:null,description:`The transition timing function.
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
