import{j as p}from"./iframe-BkU53T4l.js";import{i as n}from"./index-D430yYsB.js";import{Q as a}from"./suspense-BhiNiZDv.js";import{A as e}from"./AsyncAutocomplete-CDFQ95z4.js";import{Q as s}from"./queryClient-BXrFUdy4.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DOOEyGwd.js";import"./___vite-browser-external_commonjs-proxy-CY5tF8j7.js";import"./index-CY8VLdQ2.js";import"./useInfiniteQuery-BZCbcxOb.js";import"./useBaseQuery-DaMZuty_.js";import"./Autocomplete-D3kGEO3l.js";import"./index-BBgpi9p5.js";import"./index-BFNa6pY7.js";import"./index-MVgG_W0q.js";import"./index-DWUdtruP.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-C69MZahl.js";import"./memoTheme-Cd9-de7r.js";import"./styled-99esNAQw.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-CnfOWSdq.js";import"./IconButton-inatZj9F.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-Dj7FOKxw.js";import"./useTimeout-Bc3sD9XT.js";import"./TransitionGroupContext-BUU_X3zo.js";import"./useForkRef-ZxxzX6XQ.js";import"./useEventCallback-Cw--V-7I.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-DhT-3VKf.js";import"./Tooltip-gAIzOL7L.js";import"./useTheme-Bog8EVdq.js";import"./useSlot-BeKmRYat.js";import"./mergeSlotProps-CmYC7_5y.js";import"./useControlled-Bjt8x-CI.js";import"./getReactElementRef-B7Cihi_P.js";import"./Portal-BwdJxTtw.js";import"./utils-32PDFaga.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BW3xkgL9.js";import"./Button-BhmiHksV.js";import"./index-ohe2PDl2.js";import"./Box-B96LI_0l.js";import"./Grid-BLS0YqIg.js";import"./isMuiElement-DIX3yyPf.js";import"./styled-DWLxreUg.js";import"./Stack-D_M7tJ1g.js";import"./Container-B1P3NTXt.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-CMEW-4OJ.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-BGp3QLtr.js";import"./Select-CNsow6nl.js";import"./SelectFocusSourceContext-B1F6-rqN.js";import"./Popover-DkScQWaS.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-ByUZQGmu.js";import"./debounce-Be36O1Ab.js";import"./Modal-DKgks7LR.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-BZ1rlJSg.js";import"./Fade-D_Yjrfap.js";import"./Paper-D6-M7E2V.js";import"./List-BN27mwA2.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-CK2F1zku.js";import"./OutlinedInput-C5aG71vY.js";import"./FormHelperText-9t9vGiU9.js";import"./FormControlLabel-XAqmJ4E7.js";import"./Typography-bszYh8SQ.js";import"./Switch-DJ_a3kpi.js";import"./SwitchBase-CLViKF_8.js";import"./Radio-Bi6EJwV4.js";import"./RadioGroup-DyyovL-4.js";import"./FormGroup-C0b62G4_.js";import"./Divider-B3ft_z72.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-BJuagyWg.js";import"./FormControl-pdxDc4py.js";import"./Autocomplete-Cev7VBls.js";import"./Close-B3Ofzpxc.js";import"./usePreviousProps-Vof4074v.js";import"./Chip-DknHjU8Q.js";import"./ListSubheader-DZ02-fj1.js";const Nt={title:"Form Components/Uncontrolled Fields/AsyncAutocomplete",component:e,tags:["autodocs"],args:{id:"example"}},l=new n({name:"example"}),c=async(t,o)=>{const r=await l.post({offset:t,limit:o},{params:{}});return{totalCount:r.data.totalCount,offset:t,limit:o,options:r.data.options,count:r.data.count}},d=async(t,o)=>{const{options:r,totalCount:m}=await c(t,o);return{options:r,hasMore:t+o<m,offset:t}},u=new s({defaultOptions:{queries:{refetchOnWindowFocus:!1}}}),i={render:t=>p.jsx(a,{client:u,children:p.jsx(e,{...t})}),decorators:[],parameters:{controls:{exclude:/loading(?!Text)|options/}},args:{FieldProps:{label:"Async Select",helperText:"Helper Text",fullWidth:!1},getOptionLabel:t=>t.label,loadOptions:d,limit:10,queryKey:"example"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
