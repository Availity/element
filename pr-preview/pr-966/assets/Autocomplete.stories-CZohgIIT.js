import{j as t}from"./iframe-BIOp2dsK.js";import{C as e}from"./Autocomplete-DH4d8QAP.js";import{B as i}from"./index-BXc7-dA2.js";import{P as s}from"./index-ByDZf2qv.js";import{T as a}from"./index-DC_NQxqk.js";import{G as l}from"./index-CB8Tq9H5.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-B8mADhtJ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BF5W0mhJ.js";import"./index-DvYf_hQY.js";import"./index-Dc6zm9ly.js";import"./index-MVgG_W0q.js";import"./index-CWc4Dg8c.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Bi4QIm5M.js";import"./memoTheme-CIUgEW7X.js";import"./styled-bIfWbF-p.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-CwPKEN0e.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-BpbyXN4I.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-DgYovzjR.js";import"./SelectFocusSourceContext-DIQWIet3.js";import"./useSlot-DluasTt1.js";import"./mergeSlotProps-XIpxx79H.js";import"./useForkRef-DRGlE2H1.js";import"./useSlotProps-DcORjga3.js";import"./Popover-Csq9NBzw.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-DGkKN7kN.js";import"./useTheme-aLpOF3G1.js";import"./utils-cVqIgSov.js";import"./TransitionGroupContext-TpA76NWh.js";import"./useTimeout-DZuqKdld.js";import"./getReactElementRef-DZWBURwe.js";import"./mergeSlotProps-Cg9OdGOE.js";import"./debounce-Be36O1Ab.js";import"./Modal-DDp94so4.js";import"./useEventCallback-BRz9cIOj.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-D0HPDMIF.js";import"./Fade-BG_jMIIq.js";import"./Paper-Bq4nlleA.js";import"./List-9lShcC5d.js";import"./utils-DoM3o7-Q.js";import"./useControlled-Cycg5H0R.js";import"./createSvgIcon-DuQBhNCY.js";import"./OutlinedInput-C73ibgrU.js";import"./FormHelperText-mJ-3toDP.js";import"./FormControlLabel-CEDi6Zuk.js";import"./Typography-VWOwYhPD.js";import"./Switch-B3d0Tk1P.js";import"./SwitchBase-BHZZK0I9.js";import"./ButtonBase-DoXjLN1v.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-B9sq09hK.js";import"./RadioGroup-siErTLiB.js";import"./FormGroup-BclAxZOi.js";import"./Stack-yBBiVX6L.js";import"./styled-BctHn2Gd.js";import"./Box-DeNope5w.js";import"./Divider-wvKG7bpV.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-pTFnXNui.js";import"./FormControl-CyYROSdi.js";import"./isMuiElement-B1dJuP25.js";import"./Grid-wlyrueWT.js";import"./useInfiniteQuery-DPM7JUiX.js";import"./suspense-CtZIYZQ6.js";import"./useBaseQuery-CnDFOgXX.js";import"./index-BmODjGJw.js";import"./index-KakESUTr.js";import"./___vite-browser-external_commonjs-proxy-5dlLOo1y.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-S4UwPb8f.js";import"./Close-CLSgsGlR.js";import"./usePreviousProps-DHGX3zFr.js";import"./Tooltip-pZ3UPOiC.js";import"./Chip-BqTEChCF.js";import"./IconButton-C5Z6Iwld.js";import"./CircularProgress-TGz2B6c2.js";import"./ListSubheader-Dd2Pw4I3.js";import"./Button-w4lN1K1W.js";import"./Container-CsR7zARQ.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
