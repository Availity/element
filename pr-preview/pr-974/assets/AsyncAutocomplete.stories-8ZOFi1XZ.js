import{j as p}from"./iframe-Dh-fWUF0.js";import{i as n}from"./index-L__zs6PH.js";import{Q as a}from"./suspense-F1sdf638.js";import{A as e}from"./AsyncAutocomplete-Dx1YuiQL.js";import{Q as s}from"./queryClient-CPIz6Nva.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B6UHy8FL.js";import"./___vite-browser-external_commonjs-proxy-BB1WJuxE.js";import"./index-CY8VLdQ2.js";import"./useInfiniteQuery-Bc25vp0Z.js";import"./useBaseQuery-BvdyHSMw.js";import"./Autocomplete-USQfOfaS.js";import"./index-9fWfUZcK.js";import"./index-DQhyS6Hi.js";import"./index-MVgG_W0q.js";import"./index-C6aZe7L5.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BspBx8IX.js";import"./memoTheme-DgWccMyk.js";import"./styled-9B1cU4XM.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-BrccoWah.js";import"./IconButton-C7r_oq2w.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-B0jv5Pta.js";import"./useTimeout-DF4ULUML.js";import"./TransitionGroupContext-k3inM1uA.js";import"./useForkRef-D9qWmPFT.js";import"./useEventCallback-DY14pRI-.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-FmV9bqU3.js";import"./Tooltip-3GV-OqDu.js";import"./useTheme-BGx6lwNS.js";import"./useSlot-BZgQaZ9n.js";import"./mergeSlotProps-DPC_DWPO.js";import"./useControlled-B-RQaxia.js";import"./getReactElementRef-DcjYD0D8.js";import"./Portal-Bsmgd8p8.js";import"./utils-Dqt_a_8a.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BBxvGbmM.js";import"./Button-DueTLnw-.js";import"./index-TOGz-bBL.js";import"./Box-ftCmHUD3.js";import"./Grid-CzYK_i4-.js";import"./isMuiElement-CyTE-oyx.js";import"./styled-Cx3W2MIp.js";import"./Stack-ho7kIQCq.js";import"./Container-FznuqRp4.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-DRZXfwSY.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DrSymo2o.js";import"./Select-CS4KuzwQ.js";import"./SelectFocusSourceContext-YWY6rCG-.js";import"./Popover-D1wS_O0H.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-DSChS5Cf.js";import"./debounce-Be36O1Ab.js";import"./Modal-6MisMrV-.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-5-8SV1Ir.js";import"./Fade-bghSl7pS.js";import"./Paper-Dbew9Luy.js";import"./List-CUpbkGSB.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-B_BC655n.js";import"./OutlinedInput-DSFziOJ4.js";import"./FormHelperText-BR2fJJAV.js";import"./FormControlLabel-DwsfVjFd.js";import"./Typography-6GhpU__1.js";import"./Switch-BTeognSJ.js";import"./SwitchBase-DX7BnGFx.js";import"./Radio-BCaNSY_6.js";import"./RadioGroup-BzZk8Kc3.js";import"./FormGroup-BOyg3uxs.js";import"./Divider-CLY1TkCl.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-BVlfPjHx.js";import"./FormControl-XrQuSnhM.js";import"./Autocomplete-DwH8NmMX.js";import"./Close-dnXVB0qR.js";import"./usePreviousProps-CE8LrejD.js";import"./Chip-CDIiYAch.js";import"./ListSubheader-CbMgmRjw.js";const Nt={title:"Form Components/Uncontrolled Fields/AsyncAutocomplete",component:e,tags:["autodocs"],args:{id:"example"}},l=new n({name:"example"}),c=async(t,o)=>{const r=await l.post({offset:t,limit:o},{params:{}});return{totalCount:r.data.totalCount,offset:t,limit:o,options:r.data.options,count:r.data.count}},d=async(t,o)=>{const{options:r,totalCount:m}=await c(t,o);return{options:r,hasMore:t+o<m,offset:t}},u=new s({defaultOptions:{queries:{refetchOnWindowFocus:!1}}}),i={render:t=>p.jsx(a,{client:u,children:p.jsx(e,{...t})}),decorators:[],parameters:{controls:{exclude:/loading(?!Text)|options/}},args:{FieldProps:{label:"Async Select",helperText:"Helper Text",fullWidth:!1},getOptionLabel:t=>t.label,loadOptions:d,limit:10,queryKey:"example"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
