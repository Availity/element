import{j as p}from"./iframe-CgWeiHbC.js";import{i as n}from"./index-O_0p_wTk.js";import{Q as a}from"./suspense-C3OJWh64.js";import{A as e}from"./AsyncAutocomplete-DWIpSoj6.js";import{Q as s}from"./queryClient-dvxrenje.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CjcBglt7.js";import"./___vite-browser-external_commonjs-proxy-BehG4ZU-.js";import"./index-CY8VLdQ2.js";import"./useInfiniteQuery-BNVLV8u1.js";import"./useBaseQuery-Cj4uC3Xd.js";import"./Autocomplete-c_WrlL8-.js";import"./index-qeorsfaf.js";import"./index-CnYlYpan.js";import"./index-MVgG_W0q.js";import"./index-CiFcexdB.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-ZWAP-fM8.js";import"./memoTheme-BtMtmLbU.js";import"./styled-DmfqcmCP.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-DdrKUElO.js";import"./IconButton-_fxSwIqW.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-wisSss3G.js";import"./useTimeout-BFEmfHkj.js";import"./TransitionGroupContext-rbrUiv46.js";import"./useForkRef-Dvphpy-p.js";import"./useEventCallback-C0nkACXQ.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BmnuVq1G.js";import"./Tooltip-CbJ6Du2u.js";import"./useTheme-X5UaMtsQ.js";import"./useSlot-CfnrwJ4U.js";import"./mergeSlotProps-BhCmTjH5.js";import"./useControlled-CZMR7u1a.js";import"./getReactElementRef-D5o7pnjc.js";import"./Portal-BjozSVMb.js";import"./utils-Cv1TDHU1.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-6fSc2y7s.js";import"./Button-D0Ms8rr7.js";import"./index-D8p15u05.js";import"./Box-HFFTLo3V.js";import"./Grid-Dmi2dGso.js";import"./isMuiElement-BmJOXm9M.js";import"./styled-CHpFePm4.js";import"./Stack-CrVJ2ImG.js";import"./Container-CTmYZ_kq.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-C4n7HVZE.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DTNbrzfK.js";import"./Select-kwXXw_ub.js";import"./SelectFocusSourceContext-B0ZvNLoq.js";import"./Popover-fubFAev1.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-B6haWt8A.js";import"./debounce-Be36O1Ab.js";import"./Modal-8YCnMRD_.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-zi02Jfa7.js";import"./Fade-CG3VH1Dz.js";import"./Paper-C8rTIiY9.js";import"./List-CaX3lKM0.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-DmsrPrJX.js";import"./OutlinedInput-Bcai2vME.js";import"./FormHelperText-pNG7de0r.js";import"./FormControlLabel-CZPWlXse.js";import"./Typography-zQJFoIRd.js";import"./Switch-DnEzYeXx.js";import"./SwitchBase-DhZkWLPq.js";import"./Radio-DT-bNFge.js";import"./RadioGroup-DD5Rw4Xr.js";import"./FormGroup-BZaDMcfC.js";import"./Divider-BChgMu3Y.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-TMiRMrGm.js";import"./FormControl-CU7F1MK2.js";import"./Autocomplete-BzaCcZvu.js";import"./Close-Dqp7exV-.js";import"./usePreviousProps-Dn2AhxUb.js";import"./Chip-BXk7_yAH.js";import"./ListSubheader-l15Bbv2_.js";const Nt={title:"Form Components/Uncontrolled Fields/AsyncAutocomplete",component:e,tags:["autodocs"],args:{id:"example"}},l=new n({name:"example"}),c=async(t,o)=>{const r=await l.post({offset:t,limit:o},{params:{}});return{totalCount:r.data.totalCount,offset:t,limit:o,options:r.data.options,count:r.data.count}},d=async(t,o)=>{const{options:r,totalCount:m}=await c(t,o);return{options:r,hasMore:t+o<m,offset:t}},u=new s({defaultOptions:{queries:{refetchOnWindowFocus:!1}}}),i={render:t=>p.jsx(a,{client:u,children:p.jsx(e,{...t})}),decorators:[],parameters:{controls:{exclude:/loading(?!Text)|options/}},args:{FieldProps:{label:"Async Select",helperText:"Helper Text",fullWidth:!1},getOptionLabel:t=>t.label,loadOptions:d,limit:10,queryKey:"example"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
