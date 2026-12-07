import{j as p}from"./iframe-CjYVgOKQ.js";import{i as n}from"./index-BenXQbm5.js";import{Q as a}from"./suspense-D_HkyHV4.js";import{A as e}from"./AsyncAutocomplete-Bt3yZ_kP.js";import{Q as s}from"./queryClient-DdKP6qqb.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CjjaFTkK.js";import"./___vite-browser-external_commonjs-proxy-D1m3cdm1.js";import"./index-CY8VLdQ2.js";import"./useInfiniteQuery-C1fsY0J9.js";import"./useBaseQuery-B52TLiQN.js";import"./Autocomplete-DvbeDTZC.js";import"./index-D-7joZfn.js";import"./index-CFX-FHIG.js";import"./index-MVgG_W0q.js";import"./index-BWfOziND.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-CU-JQjQx.js";import"./memoTheme-DXDbR1Ob.js";import"./styled-1ZXil9aj.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-CZwQdxRP.js";import"./IconButton-CFogPSUv.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-Ir5SGJsO.js";import"./useTimeout-jLKso5Bg.js";import"./TransitionGroupContext-DsUR_LNg.js";import"./useForkRef-D9KCI3Zz.js";import"./useEventCallback-DacZV53I.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BWOMZEOb.js";import"./Tooltip-CUqNkbjo.js";import"./useTheme-DEUnZF1R.js";import"./useSlot-CniDgRfQ.js";import"./mergeSlotProps-wAEdJYg4.js";import"./useControlled-BOyp7n4s.js";import"./getReactElementRef-BwOAlnri.js";import"./Portal-DwzLTAwH.js";import"./utils-VSzR6mJa.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-By21_Xj5.js";import"./Button-Bvrql1s5.js";import"./index-xan-Fk2j.js";import"./Box-DZWtj9Ce.js";import"./Grid-DHiHyyxl.js";import"./isMuiElement-CeT7eBh4.js";import"./styled-E0bSmdYt.js";import"./Stack-ANgzKhd0.js";import"./Container-CW8dvNop.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-CrPjWl28.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-BpqUPWxF.js";import"./Select-CF8yFXRE.js";import"./SelectFocusSourceContext-sJjSz7pl.js";import"./Popover-DYaqiDia.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-DKfggrKv.js";import"./debounce-Be36O1Ab.js";import"./Modal-CLlrglUS.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-CJnYk4As.js";import"./Fade-nNkK7IyM.js";import"./Paper-VseMKZWB.js";import"./List-CJqocMSl.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-COjD8Sl0.js";import"./OutlinedInput-fzL98-UW.js";import"./FormHelperText-ByzFR5zb.js";import"./FormControlLabel-CmMd1tos.js";import"./Typography-BAZEBjqZ.js";import"./Switch-pWb000rK.js";import"./SwitchBase-Ou20M6iJ.js";import"./Radio-BwbgkKZb.js";import"./RadioGroup-PUqiRDxF.js";import"./FormGroup-cduQdokT.js";import"./Divider-CrRzqAGC.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-CFIaEZxo.js";import"./FormControl-DDsPFzfN.js";import"./Autocomplete-BoebnAGf.js";import"./Close-DaYXoail.js";import"./usePreviousProps-CjiNfOKm.js";import"./Chip-BewV4K-x.js";import"./ListSubheader-DippTijv.js";const Nt={title:"Form Components/Uncontrolled Fields/AsyncAutocomplete",component:e,tags:["autodocs"],args:{id:"example"}},l=new n({name:"example"}),c=async(t,o)=>{const r=await l.post({offset:t,limit:o},{params:{}});return{totalCount:r.data.totalCount,offset:t,limit:o,options:r.data.options,count:r.data.count}},d=async(t,o)=>{const{options:r,totalCount:m}=await c(t,o);return{options:r,hasMore:t+o<m,offset:t}},u=new s({defaultOptions:{queries:{refetchOnWindowFocus:!1}}}),i={render:t=>p.jsx(a,{client:u,children:p.jsx(e,{...t})}),decorators:[],parameters:{controls:{exclude:/loading(?!Text)|options/}},args:{FieldProps:{label:"Async Select",helperText:"Helper Text",fullWidth:!1},getOptionLabel:t=>t.label,loadOptions:d,limit:10,queryKey:"example"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
