import{j as p}from"./iframe-DEwNl1IT.js";import{i as n}from"./index-DiJrXzbI.js";import{Q as a}from"./suspense-Q4md8sKC.js";import{A as e}from"./AsyncAutocomplete-aNc4JICo.js";import{Q as s}from"./queryClient-8fYqkNtt.js";import"./preload-helper-PPVm8Dsz.js";import"./index-D8wyTVxl.js";import"./___vite-browser-external_commonjs-proxy-B7E2piVq.js";import"./index-CY8VLdQ2.js";import"./useInfiniteQuery-B10tFZkF.js";import"./useBaseQuery-DJXJukmg.js";import"./Autocomplete-KPAwZdXU.js";import"./index-quWjb0qH.js";import"./index-hKJYi9i0.js";import"./index-MVgG_W0q.js";import"./index-Bmk50wQa.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BmZDOV7P.js";import"./memoTheme-C6aXkHSj.js";import"./styled-DdHYw6NL.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-DTc40CnK.js";import"./IconButton-RkphIPYI.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-QS9N4iZe.js";import"./useTimeout-Bqzidk-z.js";import"./TransitionGroupContext-r6ENrZua.js";import"./useForkRef-a_yXsRRH.js";import"./useEventCallback-D7_boqTZ.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-De-WjXIH.js";import"./Tooltip-BeL3erH5.js";import"./useTheme-CeJBKDgs.js";import"./useSlot-XIS2BuMi.js";import"./mergeSlotProps-GV2bM70s.js";import"./useControlled-Cb-TnRBP.js";import"./getReactElementRef-CWyjPX9r.js";import"./Portal-1f_d1lX5.js";import"./utils-DNZV8bY7.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BhFa_Mle.js";import"./Button-CMbTLkUB.js";import"./index-AiP6uNAS.js";import"./Box-DQU2eVjh.js";import"./Grid-CNNmiLPu.js";import"./isMuiElement-DQNYUH2B.js";import"./styled-CvUbM0bz.js";import"./Stack-BdH_g2KO.js";import"./Container-CH-DVXBq.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-C45lTTAU.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-M5_Rt5a-.js";import"./Select-CygdYZME.js";import"./SelectFocusSourceContext-BPAMHTrr.js";import"./Popover-B2QNnhfQ.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-Cp_hEXnt.js";import"./debounce-Be36O1Ab.js";import"./Modal-B5Ho5yv3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-HkbMVcKW.js";import"./Fade-BsxdgwrO.js";import"./Paper-BocgvzFt.js";import"./List-BnXEh5U5.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon--xgfodYY.js";import"./OutlinedInput-xh7SGWO0.js";import"./FormHelperText-KGtu49wu.js";import"./FormControlLabel-DzJdfFif.js";import"./Typography-CyI4pVrr.js";import"./Switch-DK0mbo1d.js";import"./SwitchBase-CtwR39a7.js";import"./Radio-DI3GyzGD.js";import"./RadioGroup-CzcE3jJL.js";import"./FormGroup-Cytd0jkc.js";import"./Divider-DcUUqedo.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-CDl9wuss.js";import"./FormControl-Cqejuh5Y.js";import"./Autocomplete-DsNs6Okt.js";import"./Close-DYa2SG8U.js";import"./usePreviousProps-DMWLqZtr.js";import"./Chip-B4cfShyt.js";import"./ListSubheader-CugAJNE9.js";const Nt={title:"Form Components/Uncontrolled Fields/AsyncAutocomplete",component:e,tags:["autodocs"],args:{id:"example"}},l=new n({name:"example"}),c=async(t,o)=>{const r=await l.post({offset:t,limit:o},{params:{}});return{totalCount:r.data.totalCount,offset:t,limit:o,options:r.data.options,count:r.data.count}},d=async(t,o)=>{const{options:r,totalCount:m}=await c(t,o);return{options:r,hasMore:t+o<m,offset:t}},u=new s({defaultOptions:{queries:{refetchOnWindowFocus:!1}}}),i={render:t=>p.jsx(a,{client:u,children:p.jsx(e,{...t})}),decorators:[],parameters:{controls:{exclude:/loading(?!Text)|options/}},args:{FieldProps:{label:"Async Select",helperText:"Helper Text",fullWidth:!1},getOptionLabel:t=>t.label,loadOptions:d,limit:10,queryKey:"example"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
