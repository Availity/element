import{j as t}from"./iframe-DPIDBWck.js";import{C as e}from"./Autocomplete-Df11yXmk.js";import{B as i}from"./index-CNxBg9jV.js";import{P as s}from"./index-2fdj7Jec.js";import{T as a}from"./index-CxnRf0hl.js";import{G as l}from"./index-CpPYvARE.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-r3b3wRZM.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BMXyhMVk.js";import"./index-66qPdI1K.js";import"./index-CdpkDYk8.js";import"./index-MVgG_W0q.js";import"./index-DTOgLFp5.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Ba4eDOO_.js";import"./memoTheme-DBsPLnub.js";import"./styled-CdpRYkrV.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-h3SNShN9.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-CTm-DLMZ.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-BLJa4uF-.js";import"./SelectFocusSourceContext-CkEzQQuS.js";import"./useSlot-BZY-O9bF.js";import"./mergeSlotProps-ClqQSdZP.js";import"./useForkRef-CjOgD4uQ.js";import"./useSlotProps-BxoN6Ngi.js";import"./Popover-BMqsxUWf.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-BnIuM8fI.js";import"./useTheme-BOBtT2jy.js";import"./utils-BfQMhbrI.js";import"./TransitionGroupContext-sGITzTat.js";import"./useTimeout-Ce_hDtSe.js";import"./getReactElementRef-Bu5ztPH_.js";import"./mergeSlotProps-D3ysGMzd.js";import"./debounce-Be36O1Ab.js";import"./Modal-BLm5jJSA.js";import"./useEventCallback-Cvcn2nIi.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-d2KdaIXW.js";import"./Fade-DSnDEZAS.js";import"./Paper-DItThqQR.js";import"./List-BkbC1Jtw.js";import"./utils-DoM3o7-Q.js";import"./useControlled-bGz3rx1x.js";import"./createSvgIcon-DmMIJ1cz.js";import"./OutlinedInput-Dhw18OvR.js";import"./FormHelperText-QQ30NCrd.js";import"./FormControlLabel-7-GNWYbP.js";import"./Typography-Cf-IzA9C.js";import"./Switch-Hx6cVbaz.js";import"./SwitchBase-Dg3Sp_XB.js";import"./ButtonBase-CNUxOkgm.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-EOTy38PV.js";import"./RadioGroup-BYYGdiel.js";import"./FormGroup-DVjPfqDb.js";import"./Stack-CGeqqk3E.js";import"./styled-CFcWM8GC.js";import"./Box-C-laOXss.js";import"./Divider-DLJKMQ6T.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-Db_hWieI.js";import"./FormControl-Fh7JzbpJ.js";import"./isMuiElement-DmQ9ksBX.js";import"./Grid-H3BbQIAa.js";import"./useInfiniteQuery-DBHFL89E.js";import"./suspense-Dz2817jD.js";import"./useBaseQuery-7QS1mZtD.js";import"./index-y6YzfKuP.js";import"./index-DI44QaaG.js";import"./___vite-browser-external_commonjs-proxy-DQ2ClMai.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-D3TUnhkb.js";import"./Close-zRE-eBJv.js";import"./usePreviousProps-Df2jLAZy.js";import"./Tooltip-DJPXIvPn.js";import"./Chip-Cvj238b1.js";import"./IconButton-Cb32zzHX.js";import"./CircularProgress-BUxW8qxJ.js";import"./ListSubheader-Dl_WU-p_.js";import"./Button-C0W4qkW3.js";import"./Container-CKDHRnu-.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
