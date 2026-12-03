import{j as t}from"./iframe-_h4UCIgr.js";import{C as e}from"./Autocomplete-mdT1qn9n.js";import{B as i}from"./index-D-yUpN2g.js";import{P as s}from"./index-DwFE963i.js";import{T as a}from"./index-DEiZajU4.js";import{G as l}from"./index-ByWVzfB6.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-jib6r7fC.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BclxZrpm.js";import"./index-BCpbgk8y.js";import"./index-D6VynLpM.js";import"./index-MVgG_W0q.js";import"./index-Bgy1MwaD.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Dk_gpPxC.js";import"./memoTheme-BD6Yn4VQ.js";import"./styled-DZbfOPv9.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-Cf6d0mXG.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DO8Twx-8.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-ihIxzxE0.js";import"./SelectFocusSourceContext-D09jXkxa.js";import"./useSlot-D9D4tPR_.js";import"./mergeSlotProps-tY6kx6fR.js";import"./useForkRef-2QeDU_dE.js";import"./useSlotProps-B2rNVdN1.js";import"./Popover-DxvAPaXN.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-qbAv1iFA.js";import"./useTheme-CBpG4Gx9.js";import"./utils-DZI2lf7B.js";import"./TransitionGroupContext-DlfeGn8z.js";import"./useTimeout-BdgxDSP8.js";import"./getReactElementRef-DK_0n32d.js";import"./mergeSlotProps-DOybaUUv.js";import"./debounce-Be36O1Ab.js";import"./Modal-JOn6X412.js";import"./useEventCallback-CU7DVWsw.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-1W2d4H_3.js";import"./Fade-Q9408SFh.js";import"./Paper-Cgz6UfOU.js";import"./List-BSIjM6yE.js";import"./utils-DoM3o7-Q.js";import"./useControlled-CcrEast9.js";import"./createSvgIcon-CwizsPk9.js";import"./OutlinedInput-BZWAAId9.js";import"./FormHelperText-vymuTF-R.js";import"./FormControlLabel-BPvSAD3q.js";import"./Typography-Bahmrjwa.js";import"./Switch-BOMpNOgC.js";import"./SwitchBase-D9P-EiZF.js";import"./ButtonBase-DL3Kve9w.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-BUJub7n3.js";import"./RadioGroup-2GeVnAlH.js";import"./FormGroup-c7cTvNXd.js";import"./Stack-BtGw86or.js";import"./styled-DQCR9wc6.js";import"./Box-CxCfH9qQ.js";import"./Divider-BGuQ5Jd7.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-BZSeXo_0.js";import"./FormControl-BQ6__mW5.js";import"./isMuiElement-BQmmrQBM.js";import"./Grid-CDmw0e0k.js";import"./useInfiniteQuery-yHweE7VX.js";import"./suspense-BnWWugJL.js";import"./useBaseQuery-CKvVpDyD.js";import"./index-BbZgZWaL.js";import"./index-D6XejrLB.js";import"./___vite-browser-external_commonjs-proxy-DRewTnjg.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-BhQgweOE.js";import"./Close-Ct-vCxPV.js";import"./usePreviousProps-DS-mruP3.js";import"./Tooltip-C7-F6_H2.js";import"./Chip-BMtlOJUZ.js";import"./IconButton-Dw_BmK3O.js";import"./CircularProgress-Dv7A-qUx.js";import"./ListSubheader-CerxidTI.js";import"./Button-DCmWI0DZ.js";import"./Container-Dfv_4Z8E.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
