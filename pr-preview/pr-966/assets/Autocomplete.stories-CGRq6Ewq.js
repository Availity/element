import{j as t}from"./iframe-DIuMWNsk.js";import{C as e}from"./Autocomplete-8oLltQfV.js";import{B as i}from"./index-NCGrCUlk.js";import{P as s}from"./index-hG7uxqCB.js";import{T as a}from"./index-DKjuxSaC.js";import{G as l}from"./index-CQEdZrII.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-C3mcOpNw.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DzRvBkSt.js";import"./index-DiYMvr22.js";import"./index-B-DbRqTa.js";import"./index-MVgG_W0q.js";import"./index-BqcHTYyq.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-DxD84p0n.js";import"./memoTheme-BQyud-Lb.js";import"./styled-Cl5tDPc_.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-D39We4vg.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-pC6FUnVu.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-B-BCcp5Q.js";import"./SelectFocusSourceContext-BJE2eBPW.js";import"./useSlot-CK7B-QrU.js";import"./mergeSlotProps-CO4LClqx.js";import"./useForkRef-VbJRJuDm.js";import"./useSlotProps-ECY4T5nA.js";import"./Popover-Cw7B2lSe.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-DSmt0nxq.js";import"./useTheme-C8HpTMJA.js";import"./utils-CC9yEPcX.js";import"./TransitionGroupContext-C_y3Si3m.js";import"./useTimeout-DeEsdBaK.js";import"./getReactElementRef-BAanBZOj.js";import"./mergeSlotProps-QHux2rq9.js";import"./debounce-Be36O1Ab.js";import"./Modal-CJakuted.js";import"./useEventCallback-C_YGY0Ny.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-DTXt6NWO.js";import"./Fade-DQuG7bi3.js";import"./Paper-BALVjJTi.js";import"./List-CKr2SV6G.js";import"./utils-DoM3o7-Q.js";import"./useControlled-xfmJL83u.js";import"./createSvgIcon-BESXs-lC.js";import"./OutlinedInput-Ct3s-yyh.js";import"./FormHelperText-D7JayVf4.js";import"./FormControlLabel-pSZ4dRku.js";import"./Typography-Dh8bQSUH.js";import"./Switch-D_0Pby0B.js";import"./SwitchBase-BOqKdfZa.js";import"./ButtonBase-C2Z2UXF_.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-DzB9EhDg.js";import"./RadioGroup-zwZMIC-3.js";import"./FormGroup-DDMDWw_O.js";import"./Stack-CW04SMyr.js";import"./styled-CuEXrvZp.js";import"./Box-CwqCrppQ.js";import"./Divider-DFMN3o3C.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-CSY6nrfB.js";import"./FormControl-Gvn_uARp.js";import"./isMuiElement-D9PmcuQn.js";import"./Grid-Cfcl0n7K.js";import"./useInfiniteQuery-CTsofSFM.js";import"./suspense-BSwlaZR7.js";import"./useBaseQuery-B5GnrwIk.js";import"./index-9OLlK9Fj.js";import"./index-DSbo1Fx8.js";import"./___vite-browser-external_commonjs-proxy-DcHydskj.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-C7b1D_lV.js";import"./Close-apz_5l6O.js";import"./usePreviousProps-BJtz7-FJ.js";import"./Tooltip-Dega6Rjl.js";import"./Chip-C_B4qE6J.js";import"./IconButton-BF8RiAiP.js";import"./CircularProgress-DUUXCTwb.js";import"./ListSubheader-DOOwG6-Y.js";import"./Button-BNSiTbqS.js";import"./Container-C-ShaENB.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
