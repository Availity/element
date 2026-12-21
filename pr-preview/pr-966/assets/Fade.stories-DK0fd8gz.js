import{j as n,r as s}from"./iframe-Ck8A6HX2.js";import{b as m}from"./index-DwghSOR-.js";import{F as d}from"./Fade-DMuQn-N0.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BxPUIkPp.js";import"./IconButton-5J08Mj8n.js";import"./memoTheme-BWeR59qY.js";import"./styled-DhfmUvp6.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./ButtonBase-DTT-tqm8.js";import"./useTimeout-CTUA0El3.js";import"./TransitionGroupContext-Bdb3tNhS.js";import"./useForkRef-aEE3WoD_.js";import"./useEventCallback-BVhMiPD1.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-D4quAWhU.js";import"./Tooltip-CA3rWo6c.js";import"./useTheme-B_L7pxW8.js";import"./useSlot-Y8JeHAnr.js";import"./mergeSlotProps-DJg9jxAN.js";import"./useControlled-BqgD9Bkf.js";import"./getReactElementRef-BqhwdeVp.js";import"./Portal-CYaS5XGM.js";import"./utils-DmAOCkep.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-DnnyyIE9.js";import"./Button-CaTIQj5d.js";import"./index-CS72TZ3_.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Di9kDAUc.js";import"./Alert-Crj2NXgr.js";import"./createSvgIcon-CUYFey3A.js";import"./Close-DheI5qlh.js";import"./Paper-oqRYs48d.js";import"./AlertTitle-D8t2LINF.js";import"./Typography-BzHr2_c_.js";const i=e=>n.jsx(d,{...e});try{i.displayName="Fade",i.__docgenInfo={description:"",displayName:"Fade",props:{appear:{defaultValue:{value:"true"},description:"Perform the enter transition when it first mounts if `in` is also `true`.\nSet this to `false` to disable this behavior.",name:"appear",required:!1,type:{name:"boolean | undefined"}},children:{defaultValue:null,description:"A single child content element.",name:"children",required:!0,type:{name:"ReactElement<unknown, any>"}},easing:{defaultValue:null,description:`The transition timing function.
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
