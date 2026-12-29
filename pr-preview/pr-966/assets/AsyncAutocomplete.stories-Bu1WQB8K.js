import{j as p}from"./iframe-BIOp2dsK.js";import{i as n}from"./index-BmODjGJw.js";import{Q as a}from"./suspense-CtZIYZQ6.js";import{A as e}from"./AsyncAutocomplete-CCg2P8EX.js";import{Q as s}from"./queryClient-DHL2MEYZ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-KakESUTr.js";import"./___vite-browser-external_commonjs-proxy-5dlLOo1y.js";import"./index-CY8VLdQ2.js";import"./useInfiniteQuery-DPM7JUiX.js";import"./useBaseQuery-CnDFOgXX.js";import"./Autocomplete-_qImYp3T.js";import"./index-DvYf_hQY.js";import"./index-Dc6zm9ly.js";import"./index-MVgG_W0q.js";import"./index-CWc4Dg8c.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Bi4QIm5M.js";import"./memoTheme-CIUgEW7X.js";import"./styled-bIfWbF-p.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-BXc7-dA2.js";import"./IconButton-C5Z6Iwld.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-DoXjLN1v.js";import"./useTimeout-DZuqKdld.js";import"./TransitionGroupContext-TpA76NWh.js";import"./useForkRef-DRGlE2H1.js";import"./useEventCallback-BRz9cIOj.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-TGz2B6c2.js";import"./Tooltip-pZ3UPOiC.js";import"./useTheme-aLpOF3G1.js";import"./useSlot-DluasTt1.js";import"./mergeSlotProps-XIpxx79H.js";import"./useControlled-Cycg5H0R.js";import"./getReactElementRef-DZWBURwe.js";import"./Portal-DGkKN7kN.js";import"./utils-cVqIgSov.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-DcORjga3.js";import"./Button-w4lN1K1W.js";import"./index-CB8Tq9H5.js";import"./Box-DeNope5w.js";import"./Grid-wlyrueWT.js";import"./isMuiElement-B1dJuP25.js";import"./styled-BctHn2Gd.js";import"./Stack-yBBiVX6L.js";import"./Container-CsR7zARQ.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-CwPKEN0e.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-BpbyXN4I.js";import"./Select-DgYovzjR.js";import"./SelectFocusSourceContext-DIQWIet3.js";import"./Popover-Csq9NBzw.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-Cg9OdGOE.js";import"./debounce-Be36O1Ab.js";import"./Modal-DDp94so4.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-D0HPDMIF.js";import"./Fade-BG_jMIIq.js";import"./Paper-Bq4nlleA.js";import"./List-9lShcC5d.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-DuQBhNCY.js";import"./OutlinedInput-C73ibgrU.js";import"./FormHelperText-mJ-3toDP.js";import"./FormControlLabel-CEDi6Zuk.js";import"./Typography-VWOwYhPD.js";import"./Switch-B3d0Tk1P.js";import"./SwitchBase-BHZZK0I9.js";import"./Radio-B9sq09hK.js";import"./RadioGroup-siErTLiB.js";import"./FormGroup-BclAxZOi.js";import"./Divider-wvKG7bpV.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-pTFnXNui.js";import"./FormControl-CyYROSdi.js";import"./Autocomplete-S4UwPb8f.js";import"./Close-CLSgsGlR.js";import"./usePreviousProps-DHGX3zFr.js";import"./Chip-BqTEChCF.js";import"./ListSubheader-Dd2Pw4I3.js";const Nt={title:"Form Components/Uncontrolled Fields/AsyncAutocomplete",component:e,tags:["autodocs"],args:{id:"example"}},l=new n({name:"example"}),c=async(t,o)=>{const r=await l.post({offset:t,limit:o},{params:{}});return{totalCount:r.data.totalCount,offset:t,limit:o,options:r.data.options,count:r.data.count}},d=async(t,o)=>{const{options:r,totalCount:m}=await c(t,o);return{options:r,hasMore:t+o<m,offset:t}},u=new s({defaultOptions:{queries:{refetchOnWindowFocus:!1}}}),i={render:t=>p.jsx(a,{client:u,children:p.jsx(e,{...t})}),decorators:[],parameters:{controls:{exclude:/loading(?!Text)|options/}},args:{FieldProps:{label:"Async Select",helperText:"Helper Text",fullWidth:!1},getOptionLabel:t=>t.label,loadOptions:d,limit:10,queryKey:"example"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
