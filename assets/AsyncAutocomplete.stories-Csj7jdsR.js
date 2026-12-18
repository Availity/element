import{j as p}from"./iframe-DPIDBWck.js";import{i as n}from"./index-y6YzfKuP.js";import{Q as a}from"./suspense-Dz2817jD.js";import{A as e}from"./AsyncAutocomplete-BgcesyOq.js";import{Q as s}from"./queryClient-MI1-RJO8.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DI44QaaG.js";import"./___vite-browser-external_commonjs-proxy-DQ2ClMai.js";import"./index-CY8VLdQ2.js";import"./useInfiniteQuery-DBHFL89E.js";import"./useBaseQuery-7QS1mZtD.js";import"./Autocomplete-RSQ8Cjhw.js";import"./index-66qPdI1K.js";import"./index-CdpkDYk8.js";import"./index-MVgG_W0q.js";import"./index-DTOgLFp5.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Ba4eDOO_.js";import"./memoTheme-DBsPLnub.js";import"./styled-CdpRYkrV.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-CNxBg9jV.js";import"./IconButton-Cb32zzHX.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-CNUxOkgm.js";import"./useTimeout-Ce_hDtSe.js";import"./TransitionGroupContext-sGITzTat.js";import"./useForkRef-CjOgD4uQ.js";import"./useEventCallback-Cvcn2nIi.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BUxW8qxJ.js";import"./Tooltip-DJPXIvPn.js";import"./useTheme-BOBtT2jy.js";import"./useSlot-BZY-O9bF.js";import"./mergeSlotProps-ClqQSdZP.js";import"./useControlled-bGz3rx1x.js";import"./getReactElementRef-Bu5ztPH_.js";import"./Portal-BnIuM8fI.js";import"./utils-BfQMhbrI.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BxoN6Ngi.js";import"./Button-C0W4qkW3.js";import"./index-CpPYvARE.js";import"./Box-C-laOXss.js";import"./Grid-H3BbQIAa.js";import"./isMuiElement-DmQ9ksBX.js";import"./styled-CFcWM8GC.js";import"./Stack-CGeqqk3E.js";import"./Container-CKDHRnu-.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-h3SNShN9.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-CTm-DLMZ.js";import"./Select-BLJa4uF-.js";import"./SelectFocusSourceContext-CkEzQQuS.js";import"./Popover-BMqsxUWf.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-D3ysGMzd.js";import"./debounce-Be36O1Ab.js";import"./Modal-BLm5jJSA.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-d2KdaIXW.js";import"./Fade-DSnDEZAS.js";import"./Paper-DItThqQR.js";import"./List-BkbC1Jtw.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-DmMIJ1cz.js";import"./OutlinedInput-Dhw18OvR.js";import"./FormHelperText-QQ30NCrd.js";import"./FormControlLabel-7-GNWYbP.js";import"./Typography-Cf-IzA9C.js";import"./Switch-Hx6cVbaz.js";import"./SwitchBase-Dg3Sp_XB.js";import"./Radio-EOTy38PV.js";import"./RadioGroup-BYYGdiel.js";import"./FormGroup-DVjPfqDb.js";import"./Divider-DLJKMQ6T.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-Db_hWieI.js";import"./FormControl-Fh7JzbpJ.js";import"./Autocomplete-D3TUnhkb.js";import"./Close-zRE-eBJv.js";import"./usePreviousProps-Df2jLAZy.js";import"./Chip-Cvj238b1.js";import"./ListSubheader-Dl_WU-p_.js";const Nt={title:"Form Components/Uncontrolled Fields/AsyncAutocomplete",component:e,tags:["autodocs"],args:{id:"example"}},l=new n({name:"example"}),c=async(t,o)=>{const r=await l.post({offset:t,limit:o},{params:{}});return{totalCount:r.data.totalCount,offset:t,limit:o,options:r.data.options,count:r.data.count}},d=async(t,o)=>{const{options:r,totalCount:m}=await c(t,o);return{options:r,hasMore:t+o<m,offset:t}},u=new s({defaultOptions:{queries:{refetchOnWindowFocus:!1}}}),i={render:t=>p.jsx(a,{client:u,children:p.jsx(e,{...t})}),decorators:[],parameters:{controls:{exclude:/loading(?!Text)|options/}},args:{FieldProps:{label:"Async Select",helperText:"Helper Text",fullWidth:!1},getOptionLabel:t=>t.label,loadOptions:d,limit:10,queryKey:"example"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
