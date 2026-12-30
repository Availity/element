import{j as p}from"./iframe-_V_tPNbu.js";import{i as n}from"./index-CqY_srnR.js";import{Q as a}from"./suspense-D7dDXZ0h.js";import{A as e}from"./AsyncAutocomplete-DfbY1ChU.js";import{Q as s}from"./queryClient-BI7xUBvJ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQWpFByb.js";import"./___vite-browser-external_commonjs-proxy-BxA17uP2.js";import"./index-CY8VLdQ2.js";import"./useInfiniteQuery-C5zqMMtu.js";import"./useBaseQuery-BNFI7hp2.js";import"./Autocomplete-BWplNTkT.js";import"./index-Bf-p55Xm.js";import"./index-C256TptO.js";import"./index-MVgG_W0q.js";import"./index-68H6Ox86.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-y-AU92L8.js";import"./memoTheme-CsHmMPUE.js";import"./styled-BH-daXV_.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-Dc02vfgU.js";import"./IconButton-fLRJFJQt.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-CVpEpMG8.js";import"./useTimeout-DYSSCi7u.js";import"./TransitionGroupContext-fJVsnzoj.js";import"./useForkRef-DXb_IRe8.js";import"./useEventCallback-CtuUkkIn.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-Ws0NZtD9.js";import"./Tooltip-CvZjbELS.js";import"./useTheme-CQICXBr8.js";import"./useSlot-B6UVnGSk.js";import"./mergeSlotProps-BfGnA3L-.js";import"./useControlled-y3onKYkc.js";import"./getReactElementRef-BWC7vJWY.js";import"./Portal-BMA4MY9e.js";import"./utils-C1fWSyf-.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BfaVqLJV.js";import"./Button-2sGgSvHd.js";import"./index-CXnbNapK.js";import"./Box-CagGKdFO.js";import"./Grid-mEkKdiO4.js";import"./isMuiElement-BPOjIxBP.js";import"./styled-C-pQrIdW.js";import"./Stack-DCZjGrgH.js";import"./Container-Bxcd6BfG.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-DIT7KZXj.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-D3vcr6yG.js";import"./Select-QjfFqoJr.js";import"./SelectFocusSourceContext-Yly3GgD5.js";import"./Popover-XU6umHAl.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-mtrGLWUd.js";import"./debounce-Be36O1Ab.js";import"./Modal-ripFwBpw.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-ChCntnQY.js";import"./Fade-SEoU5HN8.js";import"./Paper-CnaATFIE.js";import"./List-BZ5l733g.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-C6pKBq18.js";import"./OutlinedInput-CWxEmwUr.js";import"./FormHelperText-D2A6uXWa.js";import"./FormControlLabel-D7o1uwOu.js";import"./Typography-CYtYx1x6.js";import"./Switch-BRAJS3TR.js";import"./SwitchBase-BdVBsELJ.js";import"./Radio-8proz1A_.js";import"./RadioGroup-B5ASkAwc.js";import"./FormGroup-BaK67PBi.js";import"./Divider-CssF3LLD.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-Cgr__Gm2.js";import"./FormControl-DbNt5xqF.js";import"./Autocomplete-c_cdCXw2.js";import"./Close-CtQ6fw8m.js";import"./usePreviousProps-C6PUhslW.js";import"./Chip-CcxLLrwW.js";import"./ListSubheader-BxtO3FjU.js";const Nt={title:"Form Components/Uncontrolled Fields/AsyncAutocomplete",component:e,tags:["autodocs"],args:{id:"example"}},l=new n({name:"example"}),c=async(t,o)=>{const r=await l.post({offset:t,limit:o},{params:{}});return{totalCount:r.data.totalCount,offset:t,limit:o,options:r.data.options,count:r.data.count}},d=async(t,o)=>{const{options:r,totalCount:m}=await c(t,o);return{options:r,hasMore:t+o<m,offset:t}},u=new s({defaultOptions:{queries:{refetchOnWindowFocus:!1}}}),i={render:t=>p.jsx(a,{client:u,children:p.jsx(e,{...t})}),decorators:[],parameters:{controls:{exclude:/loading(?!Text)|options/}},args:{FieldProps:{label:"Async Select",helperText:"Helper Text",fullWidth:!1},getOptionLabel:t=>t.label,loadOptions:d,limit:10,queryKey:"example"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
