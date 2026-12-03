import{j as p}from"./iframe-_h4UCIgr.js";import{i as n}from"./index-BbZgZWaL.js";import{Q as a}from"./suspense-BnWWugJL.js";import{A as e}from"./AsyncAutocomplete-BGxbLeXI.js";import{Q as s}from"./queryClient-iPqkZQYk.js";import"./preload-helper-PPVm8Dsz.js";import"./index-D6XejrLB.js";import"./___vite-browser-external_commonjs-proxy-DRewTnjg.js";import"./index-CY8VLdQ2.js";import"./useInfiniteQuery-yHweE7VX.js";import"./useBaseQuery-CKvVpDyD.js";import"./Autocomplete-CeyZFgFK.js";import"./index-BCpbgk8y.js";import"./index-D6VynLpM.js";import"./index-MVgG_W0q.js";import"./index-Bgy1MwaD.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Dk_gpPxC.js";import"./memoTheme-BD6Yn4VQ.js";import"./styled-DZbfOPv9.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-D-yUpN2g.js";import"./IconButton-Dw_BmK3O.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-DL3Kve9w.js";import"./useTimeout-BdgxDSP8.js";import"./TransitionGroupContext-DlfeGn8z.js";import"./useForkRef-2QeDU_dE.js";import"./useEventCallback-CU7DVWsw.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-Dv7A-qUx.js";import"./Tooltip-C7-F6_H2.js";import"./useTheme-CBpG4Gx9.js";import"./useSlot-D9D4tPR_.js";import"./mergeSlotProps-tY6kx6fR.js";import"./useControlled-CcrEast9.js";import"./getReactElementRef-DK_0n32d.js";import"./Portal-qbAv1iFA.js";import"./utils-DZI2lf7B.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-B2rNVdN1.js";import"./Button-DCmWI0DZ.js";import"./index-ByWVzfB6.js";import"./Box-CxCfH9qQ.js";import"./Grid-CDmw0e0k.js";import"./isMuiElement-BQmmrQBM.js";import"./styled-DQCR9wc6.js";import"./Stack-BtGw86or.js";import"./Container-Dfv_4Z8E.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-Cf6d0mXG.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DO8Twx-8.js";import"./Select-ihIxzxE0.js";import"./SelectFocusSourceContext-D09jXkxa.js";import"./Popover-DxvAPaXN.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-DOybaUUv.js";import"./debounce-Be36O1Ab.js";import"./Modal-JOn6X412.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-1W2d4H_3.js";import"./Fade-Q9408SFh.js";import"./Paper-Cgz6UfOU.js";import"./List-BSIjM6yE.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-CwizsPk9.js";import"./OutlinedInput-BZWAAId9.js";import"./FormHelperText-vymuTF-R.js";import"./FormControlLabel-BPvSAD3q.js";import"./Typography-Bahmrjwa.js";import"./Switch-BOMpNOgC.js";import"./SwitchBase-D9P-EiZF.js";import"./Radio-BUJub7n3.js";import"./RadioGroup-2GeVnAlH.js";import"./FormGroup-c7cTvNXd.js";import"./Divider-BGuQ5Jd7.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-BZSeXo_0.js";import"./FormControl-BQ6__mW5.js";import"./Autocomplete-BhQgweOE.js";import"./Close-Ct-vCxPV.js";import"./usePreviousProps-DS-mruP3.js";import"./Chip-BMtlOJUZ.js";import"./ListSubheader-CerxidTI.js";const Nt={title:"Form Components/Uncontrolled Fields/AsyncAutocomplete",component:e,tags:["autodocs"],args:{id:"example"}},l=new n({name:"example"}),c=async(t,o)=>{const r=await l.post({offset:t,limit:o},{params:{}});return{totalCount:r.data.totalCount,offset:t,limit:o,options:r.data.options,count:r.data.count}},d=async(t,o)=>{const{options:r,totalCount:m}=await c(t,o);return{options:r,hasMore:t+o<m,offset:t}},u=new s({defaultOptions:{queries:{refetchOnWindowFocus:!1}}}),i={render:t=>p.jsx(a,{client:u,children:p.jsx(e,{...t})}),decorators:[],parameters:{controls:{exclude:/loading(?!Text)|options/}},args:{FieldProps:{label:"Async Select",helperText:"Helper Text",fullWidth:!1},getOptionLabel:t=>t.label,loadOptions:d,limit:10,queryKey:"example"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
