import{j as p}from"./iframe-Akyif_kJ.js";import{i as n}from"./index-D_4g0L4G.js";import{Q as a}from"./suspense-BqOhJsHv.js";import{A as e}from"./AsyncAutocomplete-DQyC2Zbx.js";import{Q as s}from"./queryClient-Cf2kKo4N.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CLlj2l5N.js";import"./___vite-browser-external_commonjs-proxy-CetQTmsz.js";import"./index-CY8VLdQ2.js";import"./useInfiniteQuery-EEYAwjvD.js";import"./useBaseQuery-Dlhe7lri.js";import"./Autocomplete-CePxeYV6.js";import"./index-Cp7KzpX0.js";import"./index-zofblyTf.js";import"./index-MVgG_W0q.js";import"./index-mk8DV2VX.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-3tfi4tUo.js";import"./memoTheme-qmxIQ4vo.js";import"./styled-BZWw2CFZ.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-DZvU3Hu2.js";import"./IconButton-B31PN2aj.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-Q09GQk8h.js";import"./useTimeout-BtGpDnrK.js";import"./TransitionGroupContext-WkQj1cvZ.js";import"./useForkRef-DTT5PF9b.js";import"./useEventCallback-DfQMfYJx.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BVi2wpTV.js";import"./Tooltip-L3NiaF3l.js";import"./useTheme-CU-m3mq5.js";import"./useSlot-Drtt_zIu.js";import"./mergeSlotProps-C33r8Mqn.js";import"./useControlled-Ckn8xOEF.js";import"./getReactElementRef-pzpRJrnL.js";import"./Portal-DjC2crGS.js";import"./utils-CEepg3ir.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-J2hObZn_.js";import"./Button-BDDhK6_u.js";import"./index-C9AslKut.js";import"./Box-D7_P3ttj.js";import"./Grid-DveAs5KW.js";import"./isMuiElement-DKkcxK9i.js";import"./styled-DvPHQ18W.js";import"./Stack-CrsDj4tD.js";import"./Container-CGGhhqdu.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-C6kLYScR.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-Cqwu2H0L.js";import"./Select-W4THulFY.js";import"./SelectFocusSourceContext-CNbsO8QP.js";import"./Popover-BWBoi7D4.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-DmVl7F0Y.js";import"./debounce-Be36O1Ab.js";import"./Modal-BvzS5kuj.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-BhA8IW4H.js";import"./Fade-Cn2AzItT.js";import"./Paper-xQE2rAlv.js";import"./List-B55wK5h3.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-ChsBgcwG.js";import"./OutlinedInput-Bjw2rcy7.js";import"./FormHelperText-C2bpraZW.js";import"./FormControlLabel-puxzIniE.js";import"./Typography-FySsQQB0.js";import"./Switch-B-V6wr3h.js";import"./SwitchBase-CVgg4ph0.js";import"./Radio-ogE8CeGu.js";import"./RadioGroup-nA7bEaip.js";import"./FormGroup-C6qQA778.js";import"./Divider-CDgpM1yM.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-CIlXH0WV.js";import"./FormControl-evGbmKSY.js";import"./Autocomplete-B7pAc7A6.js";import"./Close-CyRvqq5R.js";import"./usePreviousProps-DKye4x6o.js";import"./Chip-xZv5J1gF.js";import"./ListSubheader-BrUZJ3cB.js";const Nt={title:"Form Components/Uncontrolled Fields/AsyncAutocomplete",component:e,tags:["autodocs"],args:{id:"example"}},l=new n({name:"example"}),c=async(t,o)=>{const r=await l.post({offset:t,limit:o},{params:{}});return{totalCount:r.data.totalCount,offset:t,limit:o,options:r.data.options,count:r.data.count}},d=async(t,o)=>{const{options:r,totalCount:m}=await c(t,o);return{options:r,hasMore:t+o<m,offset:t}},u=new s({defaultOptions:{queries:{refetchOnWindowFocus:!1}}}),i={render:t=>p.jsx(a,{client:u,children:p.jsx(e,{...t})}),decorators:[],parameters:{controls:{exclude:/loading(?!Text)|options/}},args:{FieldProps:{label:"Async Select",helperText:"Helper Text",fullWidth:!1},getOptionLabel:t=>t.label,loadOptions:d,limit:10,queryKey:"example"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
