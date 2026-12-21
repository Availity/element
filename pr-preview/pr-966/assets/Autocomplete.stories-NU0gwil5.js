import{j as t}from"./iframe-SJQ6Y9Dh.js";import{C as e}from"./Autocomplete-BN4gGMEo.js";import{B as i}from"./index-BGTSn0nv.js";import{P as s}from"./index-CIiV7ups.js";import{T as a}from"./index-D7XTPNLn.js";import{G as l}from"./index-rKZfAc4l.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-BWM2lk71.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BbiQL7xn.js";import"./index-DGGnBggS.js";import"./index-BK0sDuFW.js";import"./index-MVgG_W0q.js";import"./index-B2OizG19.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-9_xZ9h0C.js";import"./memoTheme-CoBKQtLZ.js";import"./styled-B0GV7rzD.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-LJrknFwU.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DT4WKKua.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-DlCjWH9Z.js";import"./SelectFocusSourceContext-8xCpZ4zC.js";import"./useSlot-BlnQAdvn.js";import"./mergeSlotProps-Cr_Nm17I.js";import"./useForkRef-Ddmm4oue.js";import"./useSlotProps-BkJxzfK_.js";import"./Popover-BgtX10eU.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-B2qG-P6_.js";import"./useTheme-B4s9SW2M.js";import"./utils-g4Wolpao.js";import"./TransitionGroupContext-C9oUDMrP.js";import"./useTimeout-CZ4mTec5.js";import"./getReactElementRef-BailgHSH.js";import"./mergeSlotProps-7fE_Rg_u.js";import"./debounce-Be36O1Ab.js";import"./Modal-Ctj-234A.js";import"./useEventCallback-B3NVY_QE.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-Bx7vb7FH.js";import"./Fade-DwNNF2Gi.js";import"./Paper-HZfeyB_d.js";import"./List-CJvVa9BE.js";import"./utils-DoM3o7-Q.js";import"./useControlled-Dkd2B2B9.js";import"./createSvgIcon-DpK9xm01.js";import"./OutlinedInput-BUfsVBBF.js";import"./FormHelperText-BQcTCbig.js";import"./FormControlLabel-BX_LkErB.js";import"./Typography-BxRv51-4.js";import"./Switch-DM7A6xua.js";import"./SwitchBase-D8SgHbG6.js";import"./ButtonBase-CQDtJEfj.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-CvCJl2gS.js";import"./RadioGroup-B1pfAD7N.js";import"./FormGroup-DGVqYa7F.js";import"./Stack-CAeT3NaX.js";import"./styled-Dwmav77D.js";import"./Box-DjH9n2oW.js";import"./Divider-CSkhzN4H.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-YmQQsIf2.js";import"./FormControl-DxIytvxs.js";import"./isMuiElement-DYehtzUv.js";import"./Grid-B20-p7Ho.js";import"./useInfiniteQuery-CCBZBM5u.js";import"./suspense-DI0GnLi5.js";import"./useBaseQuery-SS7awlzH.js";import"./index-CtzlxxUk.js";import"./index-n5iAjpvj.js";import"./___vite-browser-external_commonjs-proxy-B52aszlE.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-Dp3lKje8.js";import"./Close-CVoMaMQ3.js";import"./usePreviousProps-h3nJtDfL.js";import"./Tooltip-aVg46L90.js";import"./Chip-Dz2ofD0y.js";import"./IconButton-XDYe2lcj.js";import"./CircularProgress-D_I6sBxJ.js";import"./ListSubheader-Dl0yt6gn.js";import"./Button-BoJOtpds.js";import"./Container-CdeZXidD.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledAutocomplete {...args} />
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledAutocomplete',
    options: ['Option 1', 'Option 2'],
    rules: {
      required: 'This is required.'
    },
    FieldProps: {
      label: 'Autocomplete Label'
    }
  }
}`,...r.parameters?.docs?.source}}};const Zt=["_ControlledAutoComplete"];export{r as _ControlledAutoComplete,Zt as __namedExportsOrder,Yt as default};
