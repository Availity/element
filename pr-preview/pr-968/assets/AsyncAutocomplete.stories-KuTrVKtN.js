import{j as p}from"./iframe-CrcGLVvk.js";import{i as n}from"./index-BSCwalfK.js";import{Q as a}from"./suspense-llEOAKtJ.js";import{A as e}from"./AsyncAutocomplete-CD58OOiC.js";import{Q as s}from"./queryClient-B9meOQGS.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Q4uRW9PH.js";import"./___vite-browser-external_commonjs-proxy-DvhErLNY.js";import"./index-CY8VLdQ2.js";import"./useInfiniteQuery-DCPXs1QW.js";import"./useBaseQuery-C-S6tUmT.js";import"./Autocomplete-BA2e-9cb.js";import"./index-DrRiigZ2.js";import"./index-BuQgW8Z7.js";import"./index-MVgG_W0q.js";import"./index-DkQayJH2.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-D5X2RMUi.js";import"./memoTheme-B7DToaOQ.js";import"./styled-CAv6Cwvf.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-CdhoJlJC.js";import"./IconButton-QAJW_pwM.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-D4z_Oc5J.js";import"./useTimeout-CFB_-B2l.js";import"./TransitionGroupContext-CM4pCI8B.js";import"./useForkRef-BK-zK7i-.js";import"./useEventCallback-BZJsM_5Q.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-D0l-C9lG.js";import"./Tooltip-B7iTFHJu.js";import"./useTheme-CpHUuxFr.js";import"./useSlot-CMbV7PNb.js";import"./mergeSlotProps-U7hTfiyJ.js";import"./useControlled-D92KEtLh.js";import"./getReactElementRef-V9_q86je.js";import"./Portal-BjmOH2BQ.js";import"./utils-D1FK6Wct.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BTZ5wTmc.js";import"./Button-Bh9og0C_.js";import"./index-P_K2z3wz.js";import"./Box-BwSR6p7D.js";import"./Grid-_VTgVqaI.js";import"./isMuiElement-s4bY2oQx.js";import"./styled-C-WwLZ0Z.js";import"./Stack-UR4xro09.js";import"./Container-DAQ5mtxY.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-CzE8Birq.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-Co_2tVHi.js";import"./Select-D9Dzlke9.js";import"./SelectFocusSourceContext-DnFZWP0A.js";import"./Popover-CD5sinpU.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-0nXrt5Qa.js";import"./debounce-Be36O1Ab.js";import"./Modal-5SrtvBJc.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-CX5TK3OU.js";import"./Fade-Bnf7Hwk7.js";import"./Paper-CxZRHQuE.js";import"./List-xpgiDFGx.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-BxrC3rSt.js";import"./OutlinedInput-Cy8ZyYzp.js";import"./FormHelperText-DIu9jgUG.js";import"./FormControlLabel-Cu2YUAmL.js";import"./Typography-CunPPS84.js";import"./Switch-DK27W0ed.js";import"./SwitchBase-Cjn8Lo81.js";import"./Radio-BmkdriOO.js";import"./RadioGroup-DzyR2pih.js";import"./FormGroup-BnfjG82B.js";import"./Divider-aNxStzAR.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-BSeDAGlk.js";import"./FormControl-CPqMbIOZ.js";import"./Autocomplete-DYSNfmou.js";import"./Close-DQ6lImOb.js";import"./usePreviousProps-D6vqhYcb.js";import"./Chip-DUYGPJ3y.js";import"./ListSubheader-BVS_vplS.js";const Nt={title:"Form Components/Uncontrolled Fields/AsyncAutocomplete",component:e,tags:["autodocs"],args:{id:"example"}},l=new n({name:"example"}),c=async(t,o)=>{const r=await l.post({offset:t,limit:o},{params:{}});return{totalCount:r.data.totalCount,offset:t,limit:o,options:r.data.options,count:r.data.count}},d=async(t,o)=>{const{options:r,totalCount:m}=await c(t,o);return{options:r,hasMore:t+o<m,offset:t}},u=new s({defaultOptions:{queries:{refetchOnWindowFocus:!1}}}),i={render:t=>p.jsx(a,{client:u,children:p.jsx(e,{...t})}),decorators:[],parameters:{controls:{exclude:/loading(?!Text)|options/}},args:{FieldProps:{label:"Async Select",helperText:"Helper Text",fullWidth:!1},getOptionLabel:t=>t.label,loadOptions:d,limit:10,queryKey:"example"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => {
    return <QueryClientProvider client={client}>
        <AsyncAutocomplete {...args} />
      </QueryClientProvider>;
  },
  decorators: [],
  parameters: {
    controls: {
      exclude: /loading(?!Text)|options/
    }
  },
  args: {
    FieldProps: {
      label: 'Async Select',
      helperText: 'Helper Text',
      fullWidth: false
    },
    getOptionLabel: (val: Option) => val.label,
    loadOptions,
    limit: 10,
    queryKey: 'example'
  }
}`,...i.parameters?.docs?.source}}};const Vt=["_Async"];export{i as _Async,Vt as __namedExportsOrder,Nt as default};
