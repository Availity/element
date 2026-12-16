import{j as p}from"./iframe-DIuMWNsk.js";import{i as n}from"./index-9OLlK9Fj.js";import{Q as a}from"./suspense-BSwlaZR7.js";import{A as e}from"./AsyncAutocomplete-BLC26lxd.js";import{Q as s}from"./queryClient-B_WIn9BA.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DSbo1Fx8.js";import"./___vite-browser-external_commonjs-proxy-DcHydskj.js";import"./index-CY8VLdQ2.js";import"./useInfiniteQuery-CTsofSFM.js";import"./useBaseQuery-B5GnrwIk.js";import"./Autocomplete-h-M6oe6b.js";import"./index-DiYMvr22.js";import"./index-B-DbRqTa.js";import"./index-MVgG_W0q.js";import"./index-BqcHTYyq.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-DxD84p0n.js";import"./memoTheme-BQyud-Lb.js";import"./styled-Cl5tDPc_.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-NCGrCUlk.js";import"./IconButton-BF8RiAiP.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-C2Z2UXF_.js";import"./useTimeout-DeEsdBaK.js";import"./TransitionGroupContext-C_y3Si3m.js";import"./useForkRef-VbJRJuDm.js";import"./useEventCallback-C_YGY0Ny.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-DUUXCTwb.js";import"./Tooltip-Dega6Rjl.js";import"./useTheme-C8HpTMJA.js";import"./useSlot-CK7B-QrU.js";import"./mergeSlotProps-CO4LClqx.js";import"./useControlled-xfmJL83u.js";import"./getReactElementRef-BAanBZOj.js";import"./Portal-DSmt0nxq.js";import"./utils-CC9yEPcX.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-ECY4T5nA.js";import"./Button-BNSiTbqS.js";import"./index-CQEdZrII.js";import"./Box-CwqCrppQ.js";import"./Grid-Cfcl0n7K.js";import"./isMuiElement-D9PmcuQn.js";import"./styled-CuEXrvZp.js";import"./Stack-CW04SMyr.js";import"./Container-C-ShaENB.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-D39We4vg.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-pC6FUnVu.js";import"./Select-B-BCcp5Q.js";import"./SelectFocusSourceContext-BJE2eBPW.js";import"./Popover-Cw7B2lSe.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-QHux2rq9.js";import"./debounce-Be36O1Ab.js";import"./Modal-CJakuted.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-DTXt6NWO.js";import"./Fade-DQuG7bi3.js";import"./Paper-BALVjJTi.js";import"./List-CKr2SV6G.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-BESXs-lC.js";import"./OutlinedInput-Ct3s-yyh.js";import"./FormHelperText-D7JayVf4.js";import"./FormControlLabel-pSZ4dRku.js";import"./Typography-Dh8bQSUH.js";import"./Switch-D_0Pby0B.js";import"./SwitchBase-BOqKdfZa.js";import"./Radio-DzB9EhDg.js";import"./RadioGroup-zwZMIC-3.js";import"./FormGroup-DDMDWw_O.js";import"./Divider-DFMN3o3C.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-CSY6nrfB.js";import"./FormControl-Gvn_uARp.js";import"./Autocomplete-C7b1D_lV.js";import"./Close-apz_5l6O.js";import"./usePreviousProps-BJtz7-FJ.js";import"./Chip-C_B4qE6J.js";import"./ListSubheader-DOOwG6-Y.js";const Nt={title:"Form Components/Uncontrolled Fields/AsyncAutocomplete",component:e,tags:["autodocs"],args:{id:"example"}},l=new n({name:"example"}),c=async(t,o)=>{const r=await l.post({offset:t,limit:o},{params:{}});return{totalCount:r.data.totalCount,offset:t,limit:o,options:r.data.options,count:r.data.count}},d=async(t,o)=>{const{options:r,totalCount:m}=await c(t,o);return{options:r,hasMore:t+o<m,offset:t}},u=new s({defaultOptions:{queries:{refetchOnWindowFocus:!1}}}),i={render:t=>p.jsx(a,{client:u,children:p.jsx(e,{...t})}),decorators:[],parameters:{controls:{exclude:/loading(?!Text)|options/}},args:{FieldProps:{label:"Async Select",helperText:"Helper Text",fullWidth:!1},getOptionLabel:t=>t.label,loadOptions:d,limit:10,queryKey:"example"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
