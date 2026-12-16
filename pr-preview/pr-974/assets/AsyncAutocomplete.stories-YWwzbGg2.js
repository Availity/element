import{j as p}from"./iframe-B384aPez.js";import{i as n}from"./index-Bum0lGnL.js";import{Q as a}from"./suspense-CzEckiku.js";import{A as e}from"./AsyncAutocomplete-CizSoO7H.js";import{Q as s}from"./queryClient-iCSJtImR.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CIf0fwmd.js";import"./___vite-browser-external_commonjs-proxy-nfWvPirE.js";import"./index-CY8VLdQ2.js";import"./useInfiniteQuery-DMgo9oOD.js";import"./useBaseQuery-Bqx11eej.js";import"./Autocomplete-Dx78AQIK.js";import"./index-Drhk0M_a.js";import"./index-NQcJqDu6.js";import"./index-MVgG_W0q.js";import"./index-eIAed0hV.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BNDI0jxQ.js";import"./memoTheme-CcMT2Bsm.js";import"./styled-BJ9zdqdj.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-BSgWfHIy.js";import"./IconButton-Dckbvkm0.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-DgeXloZi.js";import"./useTimeout-CtiSBrQy.js";import"./TransitionGroupContext-Byup8raJ.js";import"./useForkRef-DyLv1rkU.js";import"./useEventCallback-BADunhPx.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BrPoROwM.js";import"./Tooltip-BpIyHHMH.js";import"./useTheme-ww1U2TY_.js";import"./useSlot-Byh22vPl.js";import"./mergeSlotProps-DrlQcDyE.js";import"./useControlled-BI7nF9xB.js";import"./getReactElementRef-CYknutzo.js";import"./Portal-DPDutv59.js";import"./utils-CYWGzmHR.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-CTuL-zkT.js";import"./Button-DCvkBzCO.js";import"./index-DzxUvaL6.js";import"./Box-Bbz5TbDq.js";import"./Grid-CL3Td84G.js";import"./isMuiElement-DqgVtJFE.js";import"./styled-CMtRWN-Q.js";import"./Stack-CF1xKPh8.js";import"./Container-ChE1aILn.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-LI1C2qyQ.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DSKynERT.js";import"./Select-ClbUQzd-.js";import"./SelectFocusSourceContext-CoP4xxWT.js";import"./Popover-B1VrT_Y6.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-DMUcmqIT.js";import"./debounce-Be36O1Ab.js";import"./Modal-Ch8SZg7K.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-Dar7RSE6.js";import"./Fade-BU0hCqrn.js";import"./Paper-BkjVUc9U.js";import"./List-06DRYawv.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-j9GN7y5f.js";import"./OutlinedInput-BWn67iEV.js";import"./FormHelperText-BwbuBPed.js";import"./FormControlLabel-DE4bWPPB.js";import"./Typography-DtKovb68.js";import"./Switch-pwgdLWSq.js";import"./SwitchBase-BemqEY2S.js";import"./Radio-1jy8e7Nh.js";import"./RadioGroup-DCZofUsT.js";import"./FormGroup-CpGh1Ijl.js";import"./Divider-BmYk4NJ3.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-GAuHSMv_.js";import"./FormControl-g0tqDzAs.js";import"./Autocomplete-BOH85Zko.js";import"./Close-Bfdu64sD.js";import"./usePreviousProps-CgEu9ODc.js";import"./Chip-BLiYheXv.js";import"./ListSubheader-Bx2cvubY.js";const Nt={title:"Form Components/Uncontrolled Fields/AsyncAutocomplete",component:e,tags:["autodocs"],args:{id:"example"}},l=new n({name:"example"}),c=async(t,o)=>{const r=await l.post({offset:t,limit:o},{params:{}});return{totalCount:r.data.totalCount,offset:t,limit:o,options:r.data.options,count:r.data.count}},d=async(t,o)=>{const{options:r,totalCount:m}=await c(t,o);return{options:r,hasMore:t+o<m,offset:t}},u=new s({defaultOptions:{queries:{refetchOnWindowFocus:!1}}}),i={render:t=>p.jsx(a,{client:u,children:p.jsx(e,{...t})}),decorators:[],parameters:{controls:{exclude:/loading(?!Text)|options/}},args:{FieldProps:{label:"Async Select",helperText:"Helper Text",fullWidth:!1},getOptionLabel:t=>t.label,loadOptions:d,limit:10,queryKey:"example"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
