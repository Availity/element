import{j as t}from"./iframe-_V_tPNbu.js";import{C as e}from"./Autocomplete-CJsm702f.js";import{B as i}from"./index-Dc02vfgU.js";import{P as s}from"./index-BIfpKuHF.js";import{T as a}from"./index-CFYeYpbK.js";import{G as l}from"./index-CXnbNapK.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-CqatpeOe.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Bah_5W4K.js";import"./index-Bf-p55Xm.js";import"./index-C256TptO.js";import"./index-MVgG_W0q.js";import"./index-68H6Ox86.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-y-AU92L8.js";import"./memoTheme-CsHmMPUE.js";import"./styled-BH-daXV_.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-DIT7KZXj.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-D3vcr6yG.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-QjfFqoJr.js";import"./SelectFocusSourceContext-Yly3GgD5.js";import"./useSlot-B6UVnGSk.js";import"./mergeSlotProps-BfGnA3L-.js";import"./useForkRef-DXb_IRe8.js";import"./useSlotProps-BfaVqLJV.js";import"./Popover-XU6umHAl.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-BMA4MY9e.js";import"./useTheme-CQICXBr8.js";import"./utils-C1fWSyf-.js";import"./TransitionGroupContext-fJVsnzoj.js";import"./useTimeout-DYSSCi7u.js";import"./getReactElementRef-BWC7vJWY.js";import"./mergeSlotProps-mtrGLWUd.js";import"./debounce-Be36O1Ab.js";import"./Modal-ripFwBpw.js";import"./useEventCallback-CtuUkkIn.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-ChCntnQY.js";import"./Fade-SEoU5HN8.js";import"./Paper-CnaATFIE.js";import"./List-BZ5l733g.js";import"./utils-DoM3o7-Q.js";import"./useControlled-y3onKYkc.js";import"./createSvgIcon-C6pKBq18.js";import"./OutlinedInput-CWxEmwUr.js";import"./FormHelperText-D2A6uXWa.js";import"./FormControlLabel-D7o1uwOu.js";import"./Typography-CYtYx1x6.js";import"./Switch-BRAJS3TR.js";import"./SwitchBase-BdVBsELJ.js";import"./ButtonBase-CVpEpMG8.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-8proz1A_.js";import"./RadioGroup-B5ASkAwc.js";import"./FormGroup-BaK67PBi.js";import"./Stack-DCZjGrgH.js";import"./styled-C-pQrIdW.js";import"./Box-CagGKdFO.js";import"./Divider-CssF3LLD.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-Cgr__Gm2.js";import"./FormControl-DbNt5xqF.js";import"./isMuiElement-BPOjIxBP.js";import"./Grid-mEkKdiO4.js";import"./useInfiniteQuery-C5zqMMtu.js";import"./suspense-D7dDXZ0h.js";import"./useBaseQuery-BNFI7hp2.js";import"./index-CqY_srnR.js";import"./index-BQWpFByb.js";import"./___vite-browser-external_commonjs-proxy-BxA17uP2.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-c_cdCXw2.js";import"./Close-CtQ6fw8m.js";import"./usePreviousProps-C6PUhslW.js";import"./Tooltip-CvZjbELS.js";import"./Chip-CcxLLrwW.js";import"./IconButton-fLRJFJQt.js";import"./CircularProgress-Ws0NZtD9.js";import"./ListSubheader-BxtO3FjU.js";import"./Button-2sGgSvHd.js";import"./Container-Bxcd6BfG.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
