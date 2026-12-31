import{j as p}from"./iframe-DyHeT_5q.js";import{i as n}from"./index-BxsuzyxT.js";import{Q as a}from"./suspense-D-jUA3Ph.js";import{A as e}from"./AsyncAutocomplete-B9aoMhgf.js";import{Q as s}from"./queryClient-ClSsUTsh.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CjGcYQqX.js";import"./___vite-browser-external_commonjs-proxy-CJ7A2lSr.js";import"./index-CY8VLdQ2.js";import"./useInfiniteQuery-Rg3XT5RM.js";import"./useBaseQuery-kK2SFXm2.js";import"./Autocomplete-DQWFwihl.js";import"./index-DW65wgMj.js";import"./index-i1A7idDC.js";import"./index-MVgG_W0q.js";import"./index-BWblzynr.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-DTdM0dj6.js";import"./memoTheme-Dnt2HRvC.js";import"./styled-Cet-vI6o.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-Dt-aR_ii.js";import"./IconButton-CMXTykzE.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-bTp5jAxp.js";import"./useTimeout-IiCYoRGw.js";import"./TransitionGroupContext-CHrxNh6U.js";import"./useForkRef-BMjc2BkJ.js";import"./useEventCallback-BjsNc7TO.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-Do18LOcg.js";import"./Tooltip-Dc26Ns7d.js";import"./useTheme-D1vd7knm.js";import"./useSlot-B6gUFe8V.js";import"./mergeSlotProps-C-PbtIAS.js";import"./useControlled-C4mubeow.js";import"./getReactElementRef-Ccp5kOJx.js";import"./Portal-CdmX6u-j.js";import"./utils-DwlMNNjj.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-CII2xttG.js";import"./Button-dzKcbPLY.js";import"./index-qewlvbN7.js";import"./Box-CnuGyfXC.js";import"./Grid-DbuDv3C7.js";import"./isMuiElement-D982bV0K.js";import"./styled-BJ75IswZ.js";import"./Stack-Dc_V6M9Q.js";import"./Container-xwG6gPBp.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-B_RC2Gt8.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-CIDeM0OO.js";import"./Select-IfXORtmh.js";import"./SelectFocusSourceContext-BCIq02yE.js";import"./Popover-CERp8-iM.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-CMKSVCFD.js";import"./debounce-Be36O1Ab.js";import"./Modal-D4uXPdH7.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-CcTKlqVD.js";import"./Fade-D0cDXVDS.js";import"./Paper-B-fczD7D.js";import"./List-Qte_xbU5.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-C12TXkzE.js";import"./OutlinedInput-DodLaQ8M.js";import"./FormHelperText-CKWJ9eqL.js";import"./FormControlLabel-C9kxjcYu.js";import"./Typography-oKlEE0mt.js";import"./Switch-CfJM33eX.js";import"./SwitchBase-aRufeXd9.js";import"./Radio-BnB-UaTZ.js";import"./RadioGroup-hHocvOI4.js";import"./FormGroup-DdjuaLRJ.js";import"./Divider-DsHb_Z5k.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-C08lmrfp.js";import"./FormControl-Cm_vHcsi.js";import"./Autocomplete-Bnfaxvam.js";import"./Close-BCjclyK9.js";import"./usePreviousProps-kjIvIb4h.js";import"./Chip-Du8rc65U.js";import"./ListSubheader-DPfrWctV.js";const Nt={title:"Form Components/Uncontrolled Fields/AsyncAutocomplete",component:e,tags:["autodocs"],args:{id:"example"}},l=new n({name:"example"}),c=async(t,o)=>{const r=await l.post({offset:t,limit:o},{params:{}});return{totalCount:r.data.totalCount,offset:t,limit:o,options:r.data.options,count:r.data.count}},d=async(t,o)=>{const{options:r,totalCount:m}=await c(t,o);return{options:r,hasMore:t+o<m,offset:t}},u=new s({defaultOptions:{queries:{refetchOnWindowFocus:!1}}}),i={render:t=>p.jsx(a,{client:u,children:p.jsx(e,{...t})}),decorators:[],parameters:{controls:{exclude:/loading(?!Text)|options/}},args:{FieldProps:{label:"Async Select",helperText:"Helper Text",fullWidth:!1},getOptionLabel:t=>t.label,loadOptions:d,limit:10,queryKey:"example"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
