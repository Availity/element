import{j as p}from"./iframe-SJQ6Y9Dh.js";import{i as n}from"./index-CtzlxxUk.js";import{Q as a}from"./suspense-DI0GnLi5.js";import{A as e}from"./AsyncAutocomplete-DaDz0m6r.js";import{Q as s}from"./queryClient-IYQvl6k5.js";import"./preload-helper-PPVm8Dsz.js";import"./index-n5iAjpvj.js";import"./___vite-browser-external_commonjs-proxy-B52aszlE.js";import"./index-CY8VLdQ2.js";import"./useInfiniteQuery-CCBZBM5u.js";import"./useBaseQuery-SS7awlzH.js";import"./Autocomplete-BuyThpPL.js";import"./index-DGGnBggS.js";import"./index-BK0sDuFW.js";import"./index-MVgG_W0q.js";import"./index-B2OizG19.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-9_xZ9h0C.js";import"./memoTheme-CoBKQtLZ.js";import"./styled-B0GV7rzD.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-BGTSn0nv.js";import"./IconButton-XDYe2lcj.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-CQDtJEfj.js";import"./useTimeout-CZ4mTec5.js";import"./TransitionGroupContext-C9oUDMrP.js";import"./useForkRef-Ddmm4oue.js";import"./useEventCallback-B3NVY_QE.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-D_I6sBxJ.js";import"./Tooltip-aVg46L90.js";import"./useTheme-B4s9SW2M.js";import"./useSlot-BlnQAdvn.js";import"./mergeSlotProps-Cr_Nm17I.js";import"./useControlled-Dkd2B2B9.js";import"./getReactElementRef-BailgHSH.js";import"./Portal-B2qG-P6_.js";import"./utils-g4Wolpao.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BkJxzfK_.js";import"./Button-BoJOtpds.js";import"./index-rKZfAc4l.js";import"./Box-DjH9n2oW.js";import"./Grid-B20-p7Ho.js";import"./isMuiElement-DYehtzUv.js";import"./styled-Dwmav77D.js";import"./Stack-CAeT3NaX.js";import"./Container-CdeZXidD.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-LJrknFwU.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DT4WKKua.js";import"./Select-DlCjWH9Z.js";import"./SelectFocusSourceContext-8xCpZ4zC.js";import"./Popover-BgtX10eU.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-7fE_Rg_u.js";import"./debounce-Be36O1Ab.js";import"./Modal-Ctj-234A.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-Bx7vb7FH.js";import"./Fade-DwNNF2Gi.js";import"./Paper-HZfeyB_d.js";import"./List-CJvVa9BE.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-DpK9xm01.js";import"./OutlinedInput-BUfsVBBF.js";import"./FormHelperText-BQcTCbig.js";import"./FormControlLabel-BX_LkErB.js";import"./Typography-BxRv51-4.js";import"./Switch-DM7A6xua.js";import"./SwitchBase-D8SgHbG6.js";import"./Radio-CvCJl2gS.js";import"./RadioGroup-B1pfAD7N.js";import"./FormGroup-DGVqYa7F.js";import"./Divider-CSkhzN4H.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-YmQQsIf2.js";import"./FormControl-DxIytvxs.js";import"./Autocomplete-Dp3lKje8.js";import"./Close-CVoMaMQ3.js";import"./usePreviousProps-h3nJtDfL.js";import"./Chip-Dz2ofD0y.js";import"./ListSubheader-Dl0yt6gn.js";const Nt={title:"Form Components/Uncontrolled Fields/AsyncAutocomplete",component:e,tags:["autodocs"],args:{id:"example"}},l=new n({name:"example"}),c=async(t,o)=>{const r=await l.post({offset:t,limit:o},{params:{}});return{totalCount:r.data.totalCount,offset:t,limit:o,options:r.data.options,count:r.data.count}},d=async(t,o)=>{const{options:r,totalCount:m}=await c(t,o);return{options:r,hasMore:t+o<m,offset:t}},u=new s({defaultOptions:{queries:{refetchOnWindowFocus:!1}}}),i={render:t=>p.jsx(a,{client:u,children:p.jsx(e,{...t})}),decorators:[],parameters:{controls:{exclude:/loading(?!Text)|options/}},args:{FieldProps:{label:"Async Select",helperText:"Helper Text",fullWidth:!1},getOptionLabel:t=>t.label,loadOptions:d,limit:10,queryKey:"example"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
