import{j as n,r as s}from"./iframe-Dh-fWUF0.js";import{b as m}from"./index-BnQernQb.js";import{F as d}from"./Fade-bghSl7pS.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BrccoWah.js";import"./IconButton-C7r_oq2w.js";import"./memoTheme-DgWccMyk.js";import"./styled-9B1cU4XM.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./ButtonBase-B0jv5Pta.js";import"./useTimeout-DF4ULUML.js";import"./TransitionGroupContext-k3inM1uA.js";import"./useForkRef-D9qWmPFT.js";import"./useEventCallback-DY14pRI-.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-FmV9bqU3.js";import"./Tooltip-3GV-OqDu.js";import"./useTheme-BGx6lwNS.js";import"./useSlot-BZgQaZ9n.js";import"./mergeSlotProps-DPC_DWPO.js";import"./useControlled-B-RQaxia.js";import"./getReactElementRef-DcjYD0D8.js";import"./Portal-Bsmgd8p8.js";import"./utils-Dqt_a_8a.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BBxvGbmM.js";import"./Button-DueTLnw-.js";import"./index-C6aZe7L5.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BspBx8IX.js";import"./Alert-19kVXtDk.js";import"./createSvgIcon-B_BC655n.js";import"./Close-dnXVB0qR.js";import"./Paper-Dbew9Luy.js";import"./AlertTitle-BjWGzeep.js";import"./Typography-6GhpU__1.js";const i=e=>n.jsx(d,{...e});try{i.displayName="Fade",i.__docgenInfo={description:"",displayName:"Fade",props:{appear:{defaultValue:{value:"true"},description:"Perform the enter transition when it first mounts if `in` is also `true`.\nSet this to `false` to disable this behavior.",name:"appear",required:!1,type:{name:"boolean | undefined"}},children:{defaultValue:null,description:"A single child content element.",name:"children",required:!0,type:{name:"ReactElement<unknown, any>"}},easing:{defaultValue:null,description:`The transition timing function.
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
